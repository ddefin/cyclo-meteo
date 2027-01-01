-- Zone privée : autour du domicile, t1000e_suivi ne renvoie aucune position, seulement « prive ».
-- Les coordonnées de la zone ne sont que dans la base, jamais dans ce dépôt (public). Son centre est décalé
-- au hasard du domicile, pour que les traces coupées net ne le désignent pas.
create table if not exists public.t1000e_zones (
  id bigint generated always as identity primary key,
  noeud text not null check (noeud ~ '^![0-9a-f]{8}$'),
  lat double precision not null, lon double precision not null,
  rayon_m int not null check (rayon_m between 100 and 5000)
);
alter table public.t1000e_zones enable row level security;
revoke all on public.t1000e_zones from public, anon, authenticated;

create or replace function public.t1000e_masque(n text, la double precision, lo double precision) returns boolean
language sql stable set search_path = '' as $fn$
  select exists (select 1 from public.t1000e_zones z where z.noeud = n
    and sqrt(power((la - z.lat) * 111195, 2) + power((lo - z.lon) * 111195 * cos(radians(z.lat)), 2)) < z.rayon_m)
$fn$;
revoke all on function public.t1000e_masque(text, double precision, double precision) from public, anon, authenticated;

create or replace function public.t1000e_suivi(code text, depuis bigint default 0) returns json
language plpgsql stable security definer set search_path = '' as $fn$
declare n text; j date; debut timestamptz; fin timestamptz;
begin
  select p.noeud into n from public.t1000e_partage p
   where p.empreinte = encode(sha256(convert_to(code, 'UTF8')), 'hex');
  if n is null then return json_build_object('acces', false); end if;
  select (max(pris_a) at time zone 'Europe/Paris')::date into j
    from public.t1000e_points where noeud = n and pris_a < now() + interval '1 hour';
  debut := j::timestamp at time zone 'Europe/Paris';
  fin := (j + 1)::timestamp at time zone 'Europe/Paris';
  return json_build_object('acces', true, 'jour', j,
    'prive', coalesce((select public.t1000e_masque(n, d.lat, d.lon) from public.t1000e_points d
                        where d.noeud = n and d.pris_a >= debut and d.pris_a < fin
                          and coalesce(d.precision_bits, 32) >= 20
                        order by d.pris_a desc limit 1), false),
    'batterie', (select json_build_array(e.batterie, extract(epoch from e.maj)::bigint)
                   from public.t1000e_etat e where e.noeud = n and e.batterie is not null),
    'points', coalesce((
      select json_agg(json_build_array(extract(epoch from q.pris_a)::bigint,
               round(q.lat::numeric, 5), round(q.lon::numeric, 5), q.alt) order by q.pris_a)
        from (select * from public.t1000e_points
               where noeud = n and pris_a >= debut and pris_a < fin
                 and pris_a > to_timestamp(depuis) and coalesce(precision_bits, 32) >= 20
                 and not public.t1000e_masque(n, lat, lon)
               order by pris_a desc limit 5000) q), '[]'::json));
end $fn$;
revoke all on function public.t1000e_suivi(text, bigint) from public, authenticated;
grant execute on function public.t1000e_suivi(text, bigint) to anon;
notify pgrst, 'reload schema';
