-- Autonomie du tracker : historique des relevés de batterie (30 jours) et estimation des heures restantes.
create table if not exists prive.batterie (
  noeud text not null, quand timestamptz not null, niveau int not null, primary key (noeud, quand)
);
alter table prive.batterie enable row level security;

-- Un relevé = charge ou tension nouvelle ; un simple rappel du nom ne change ni l'une ni l'autre.
create or replace function prive.noter_batterie() returns trigger language plpgsql set search_path = '' as $fn$
begin
  if new.batterie is not null and (tg_op = 'INSERT' or (new.batterie, new.tension) is distinct from (old.batterie, old.tension)) then
    insert into prive.batterie (noeud, quand, niveau) values (new.noeud, new.maj, new.batterie) on conflict do nothing;
    delete from prive.batterie b where b.quand < now() - interval '30 days';
  end if;
  return null;
exception when others then return null; -- l'historique ne doit jamais bloquer la réception des positions
end $fn$;
drop trigger if exists noter_batterie on public.t1000e_etat;
create trigger noter_batterie after insert or update on public.t1000e_etat for each row execute function prive.noter_batterie();

-- Heures restantes à l'instant du dernier relevé. Consommation mesurée depuis le dernier débranchement (ou la dernière
-- recharge), dès qu'elle porte sur 1 h et 2 % ; avant, 3 % par heure, mesurés le 1er janvier 2027 (un envoi par minute).
create or replace function prive.autonomie(n text) returns table (heures real, mesuree boolean) language sql stable set search_path = '' as $fn$
  with r as (select b.quand, b.niveau, lag(b.niveau) over (order by b.quand) avant from prive.batterie b where b.noeud = n and b.quand > now() - interval '4 days'),
  debut as (select coalesce(max(r.quand) filter (where r.niveau > 100), '-infinity') secteur, coalesce(max(r.quand) filter (where r.avant <= 100 and r.niveau between r.avant + 3 and 100), '-infinity') recharge from r),
  s as (select r.* from r, debut d where r.niveau <= 100 and r.quand > d.secteur and r.quand >= d.recharge),
  m as (select (array_agg(s.niveau order by s.quand))[1] - (array_agg(s.niveau order by s.quand desc))[1] baisse,
               extract(epoch from max(s.quand) - min(s.quand)) / 3600 duree from s),
  v as (select coalesce(m.duree >= 1 and m.baisse >= 2, false) ok, m.baisse / nullif(m.duree, 0) pente from m)
  select (e.batterie / case when v.ok then least(greatest(v.pente, 0.5), 30) else 3 end)::real, v.ok
    from public.t1000e_etat e, v where e.noeud = n and e.batterie <= 100
$fn$;

create or replace function prive.journee(n text, depuis bigint, masquer boolean) returns json
language plpgsql stable set search_path = '' as $fn$
declare j date; debut timestamptz; fin timestamptz; p prive.parcours_prevu;
begin
  select (max(pris_a) at time zone 'Europe/Paris')::date into j
    from public.t1000e_points where noeud = n and pris_a < now() + interval '1 hour';
  select * into p from prive.parcours_prevu x where x.noeud = n;
  fin := (j + 1)::timestamp at time zone 'Europe/Paris';
  -- sortie prévue sur plusieurs jours : la trace commence au premier
  if p.jour is not null and j > p.jour and j < p.jour + p.jours then j := p.jour; end if;
  debut := j::timestamp at time zone 'Europe/Paris';
  return json_build_object('acces', true, 'jour', j, 'admin', not masquer,
    'parcours', case when p.jour = j or (now() at time zone 'Europe/Paris')::date between p.jour and p.jour + p.jours - 1
      then json_build_array(extract(epoch from p.maj)::bigint, p.jour) end,
    'prive', masquer and coalesce((select public.t1000e_masque(n, d.lat, d.lon) from public.t1000e_points d
                        where d.noeud = n and d.pris_a >= debut and d.pris_a < fin
                          and coalesce(d.precision_bits, 32) >= 20
                        order by d.pris_a desc limit 1), false),
    'contact', (select extract(epoch from max(r.vu_a))::bigint from public.t1000e_relais r),
    -- pour le cycliste seul : satellites, zone privée, encouragements reçus
    'tracker', case when not masquer then (select json_build_array(d.sats, public.t1000e_masque(n, d.lat, d.lon))
      from public.t1000e_points d where d.noeud = n order by d.pris_a desc limit 1) end,
    'encouragements', case when not masquer then coalesce((select json_agg(json_build_array(c.id, extract(epoch from c.quand)::bigint, c.prenom, c.texte, c.lien) order by c.quand desc)
      from (select e.*, s.nom lien from prive.encouragements e left join public.t1000e_partage s on s.empreinte = e.empreinte
             where e.noeud = n and e.quand > now() - interval '4 days' order by e.quand desc limit 30) c), '[]'::json) end,
    'batterie', (select json_build_array(e.batterie, extract(epoch from e.maj)::bigint, a.heures, a.mesuree)
                   from public.t1000e_etat e left join lateral prive.autonomie(n) a on true where e.noeud = n and e.batterie is not null),
    'messages', coalesce((select json_agg(json_build_array(extract(epoch from m.quand)::bigint, m.texte) order by m.quand desc)
      from (select * from prive.messages where noeud = n and quand > case when (now() at time zone 'Europe/Paris')::date between p.jour and p.jour + p.jours - 1
        then least(p.jour::timestamp at time zone 'Europe/Paris', now() - interval '24 hours') else now() - interval '24 hours' end order by quand desc limit 5) m), '[]'::json),
    'etapes', prive.etapes_faites(n, debut, fin, masquer),
    'points', coalesce((
      select json_agg(json_build_array(extract(epoch from q.pris_a)::bigint,
               round(q.lat::numeric, 5), round(q.lon::numeric, 5), q.alt) order by q.pris_a)
        from (select * from public.t1000e_points
               where noeud = n and pris_a >= debut and pris_a < fin
                 and pris_a > to_timestamp(depuis) and coalesce(precision_bits, 32) >= 20
                 and not (masquer and public.t1000e_masque(n, lat, lon))
               order by pris_a desc limit 5000) q), '[]'::json));
end $fn$;

revoke all on all functions in schema prive from public, anon, authenticated;
notify pgrst, 'reload schema';
