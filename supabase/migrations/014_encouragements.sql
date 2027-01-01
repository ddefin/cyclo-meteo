-- Encouragements : écrits par ceux qui ont un lien de suivi, lus par le cycliste seul (vue admin du suivi).
create table if not exists prive.encouragements (
  id bigint generated always as identity primary key, noeud text not null, empreinte text not null,
  prenom text not null, texte text not null, quand timestamptz not null default now()
);
alter table prive.encouragements enable row level security;
create index if not exists encouragements_quand on prive.encouragements (noeud, quand desc);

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
    'batterie', (select json_build_array(e.batterie, extract(epoch from e.maj)::bigint)
                   from public.t1000e_etat e where e.noeud = n and e.batterie is not null),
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

-- 10 par heure et par lien, 200 par jour en tout ; effacés après 30 jours
create or replace function public.t1000e_encourager(code text, prenom text, texte text) returns json
language plpgsql security definer set search_path = '' as $fn$
declare n text; e text := prive.empreinte(code);
  q text := left(trim(regexp_replace(coalesce(prenom, ''), '[[:cntrl:]]+', ' ', 'g')), 30);
  x text := left(trim(regexp_replace(coalesce(texte, ''), '[[:cntrl:]]+', ' ', 'g')), 200);
begin
  select p.noeud into n from public.t1000e_partage p where p.empreinte = e and (p.expire_a is null or p.expire_a > now());
  if n is null then return json_build_object('erreur', 'lien'); end if;
  if q = '' or x = '' then return json_build_object('erreur', 'vide'); end if;
  perform pg_advisory_xact_lock(hashtext('encouragements'));
  if (select count(*) from prive.encouragements c where c.empreinte = e and c.quand > now() - interval '1 hour') >= 10
     or (select count(*) from prive.encouragements c where c.quand > now() - interval '1 day') >= 200 then return json_build_object('erreur', 'trop'); end if;
  delete from prive.encouragements c where c.quand < now() - interval '30 days';
  insert into prive.encouragements (noeud, empreinte, prenom, texte) values (n, e, q, x);
  return json_build_object('ok', true);
end $fn$;
create or replace function public.admin_effacer_encouragement(jeton text, id bigint) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  delete from prive.encouragements c where c.id = admin_effacer_encouragement.id;
  return json_build_object('ok', true);
end $fn$;

revoke all on all functions in schema prive from public, anon, authenticated;
revoke all on function public.t1000e_encourager(text, text, text) from public, authenticated;
revoke all on function public.admin_effacer_encouragement(text, bigint) from public, authenticated;
grant execute on function public.t1000e_encourager(text, text, text) to anon;
grant execute on function public.admin_effacer_encouragement(text, bigint) to anon;
-- ménage quotidien, même si plus personne n'écrit
do $$ begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('menage_encouragements', '35 3 * * *', 'delete from prive.encouragements where quand < now() - interval ''30 days''');
  end if;
end $$;
notify pgrst, 'reload schema';
