-- Sortie terminée : le tracker est revenu dans la zone privée après en être sorti d'au moins 500 m,
-- et il y est depuis 5 minutes (ou se tait depuis 20 minutes). Renvoie l'heure du retour, sinon null.
-- Les invités n'apprennent rien de plus : la fin de leur trace donne déjà cette heure, à une minute près.
create or replace function prive.rentre(n text, debut timestamptz, fin timestamptz) returns bigint language sql stable set search_path = '' as $fn$
  with q as materialized (select d.pris_a, d.lat, d.lon, public.t1000e_masque(n, d.lat, d.lon) m from public.t1000e_points d
             where d.noeud = n and d.pris_a >= debut and d.pris_a < fin and coalesce(d.precision_bits, 32) >= 20),
       e as (select min(pris_a) t, max(pris_a) d from q where m and pris_a > (select max(pris_a) from q where not m))
  select extract(epoch from e.t)::bigint from e
   where (e.d - e.t >= interval '5 minutes' or now() - e.t >= interval '20 minutes')
     and exists (select 1 from q where not q.m and not exists (select 1 from public.t1000e_zones z where z.noeud = n
       and sqrt(power((q.lat - z.lat) * 111195, 2) + power((q.lon - z.lon) * 111195 * cos(radians(z.lat)), 2)) < z.rayon_m + 500))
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
    'fin', prive.rentre(n, debut, fin),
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
