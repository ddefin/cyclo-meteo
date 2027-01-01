-- Parcours prévu : choisi dans admin.html, montré sur suivi.html le jour dit (1 à 4 jours).
create table if not exists prive.parcours_prevu (
  noeud text primary key, jour date not null, jours int not null check (jours between 1 and 4),
  nom text not null, km real not null, pts jsonb not null,   -- [[lat, lon, km, altitude], …]
  maj timestamptz not null default now()
);
alter table prive.parcours_prevu enable row level security;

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
    'batterie', (select json_build_array(e.batterie, extract(epoch from e.maj)::bigint)
                   from public.t1000e_etat e where e.noeud = n and e.batterie is not null),
    'points', coalesce((
      select json_agg(json_build_array(extract(epoch from q.pris_a)::bigint,
               round(q.lat::numeric, 5), round(q.lon::numeric, 5), q.alt) order by q.pris_a)
        from (select * from public.t1000e_points
               where noeud = n and pris_a >= debut and pris_a < fin
                 and pris_a > to_timestamp(depuis) and coalesce(precision_bits, 32) >= 20
                 and not (masquer and public.t1000e_masque(n, lat, lon))
               order by pris_a desc limit 5000) q), '[]'::json));
end $fn$;

-- Le tracé, lu une fois par la page. Dans la zone privée, un point est remplacé par null.
create or replace function prive.parcours(n text, masquer boolean) returns json language sql stable set search_path = '' as $fn$
  select json_build_object('jour', p.jour, 'jours', p.jours, 'nom', p.nom, 'km', p.km, 'maj', extract(epoch from p.maj)::bigint,
      'pts', (select json_agg(case when masquer and public.t1000e_masque(n, (x.e->>0)::float8, (x.e->>1)::float8) then null else x.e end order by x.i)
                from jsonb_array_elements(p.pts) with ordinality x(e, i)))
    from prive.parcours_prevu p where p.noeud = n
$fn$;
create or replace function public.t1000e_parcours(code text) returns json
language plpgsql stable security definer set search_path = '' as $fn$
declare n text;
begin
  select p.noeud into n from public.t1000e_partage p
   where p.empreinte = prive.empreinte(code) and (p.expire_a is null or p.expire_a > now());
  return case when n is not null then prive.parcours(n, true) end;
end $fn$;
create or replace function public.admin_parcours(jeton text) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  return prive.parcours((select noeud from public.t1000e_points order by pris_a desc limit 1), false);
end $fn$;
-- pts null : retire le parcours prévu
create or replace function public.admin_prevoir(jeton text, jour date, jours int, nom text, km real, pts jsonb) returns json
language plpgsql security definer set search_path = '' as $fn$
declare n text;
begin
  perform prive.verifier(jeton);
  select noeud into n from public.t1000e_points order by pris_a desc limit 1;
  if n is null then return json_build_object('erreur', 'tracker'); end if;
  if pts is null or jsonb_typeof(pts) = 'null' then
    delete from prive.parcours_prevu p where p.noeud = n;
    return json_build_object('ok', true);
  end if;
  if jsonb_typeof(pts) <> 'array' or jsonb_array_length(pts) not between 2 and 2000 or jours not between 1 and 4 or not km between 0.1 and 2000
     or exists (select 1 from jsonb_array_elements(pts) e where jsonb_typeof(e) <> 'array' or jsonb_typeof(e->0) <> 'number' or jsonb_typeof(e->1) <> 'number'
       or jsonb_typeof(e->2) <> 'number' or abs((e->>0)::float8) > 90 or abs((e->>1)::float8) > 180) then
    return json_build_object('erreur', 'trace');
  end if;
  insert into prive.parcours_prevu values (n, jour, jours, left(coalesce(nullif(trim(nom), ''), 'Parcours prévu'), 80), km, pts, now())
  on conflict (noeud) do update set jour = excluded.jour, jours = excluded.jours, nom = excluded.nom, km = excluded.km, pts = excluded.pts, maj = excluded.maj;
  return json_build_object('ok', true);
end $fn$;

revoke all on all functions in schema prive from public, anon, authenticated;
do $$ declare f text; begin
  foreach f in array array['t1000e_parcours(text)', 'admin_parcours(text)', 'admin_prevoir(text,date,int,text,real,jsonb)'] loop
    execute 'revoke all on function public.' || f || ' from public, authenticated';
    execute 'grant execute on function public.' || f || ' to anon';
  end loop;
end $$;
notify pgrst, 'reload schema';
