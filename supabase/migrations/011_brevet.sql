-- Brevet (BRM) : distance officielle, heure de départ et contrôles, joints au parcours prévu.
alter table prive.parcours_prevu add column if not exists brevet jsonb;   -- {distance, heure, controles: [[km, nom], …]}
alter table prive.parcours_prevu drop constraint if exists parcours_prevu_jours_check;
alter table prive.parcours_prevu add constraint parcours_prevu_jours_check check (jours between 1 and 5);

create or replace function prive.parcours(n text, masquer boolean) returns json language sql stable set search_path = '' as $fn$
  select json_build_object('jour', p.jour, 'jours', p.jours, 'nom', p.nom, 'km', p.km, 'maj', extract(epoch from p.maj)::bigint,
      'brevet', case when p.brevet is not null then p.brevet || jsonb_build_object('depart',
        extract(epoch from (p.jour + (p.brevet->>'heure')::time) at time zone 'Europe/Paris')::bigint) end,
      'pts', (select json_agg(case when masquer and public.t1000e_masque(n, (x.e->>0)::float8, (x.e->>1)::float8) then null else x.e end order by x.i)
                from jsonb_array_elements(p.pts) with ordinality x(e, i)))
    from prive.parcours_prevu p where p.noeud = n
$fn$;
-- pts null : retire le parcours prévu
drop function if exists public.admin_prevoir(text, date, int, text, real, jsonb);
create or replace function public.admin_prevoir(jeton text, jour date, jours int, nom text, km real, pts jsonb, brevet jsonb default null) returns json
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
  if jsonb_typeof(pts) <> 'array' or jsonb_array_length(pts) not between 2 and 2000 or jours not between 1 and 5 or not km between 0.1 and 2000
     or exists (select 1 from jsonb_array_elements(pts) e where jsonb_typeof(e) <> 'array' or jsonb_typeof(e->0) <> 'number' or jsonb_typeof(e->1) <> 'number'
       or jsonb_typeof(e->2) <> 'number' or abs((e->>0)::float8) > 90 or abs((e->>1)::float8) > 180) then
    return json_build_object('erreur', 'trace');
  end if;
  if jsonb_typeof(brevet) = 'null' then brevet := null; end if;
  if brevet is not null then
    if coalesce(brevet->>'distance', '') not in ('200', '300', '400', '600', '1000') or coalesce(brevet->>'heure', '') !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
       or coalesce(jsonb_typeof(brevet->'controles'), '') <> 'array' then return json_build_object('erreur', 'brevet'); end if;
    if jsonb_array_length(brevet->'controles') > 30
       or exists (select 1 from jsonb_array_elements(brevet->'controles') e where coalesce(jsonb_typeof(e), '') <> 'array'
         or coalesce(jsonb_typeof(e->0), '') <> 'number' or coalesce(jsonb_typeof(e->1), '') <> 'string') then return json_build_object('erreur', 'brevet'); end if;
    if exists (select 1 from jsonb_array_elements(brevet->'controles') e where not (e->>0)::float8 between 0 and km) then return json_build_object('erreur', 'brevet'); end if;
    brevet := jsonb_build_object('distance', (brevet->>'distance')::int, 'heure', brevet->>'heure', 'controles',
      coalesce((select jsonb_agg(jsonb_build_array(e->0, left(e->>1, 40)) order by (e->>0)::float8) from jsonb_array_elements(brevet->'controles') e), '[]'::jsonb));
  end if;
  insert into prive.parcours_prevu (noeud, jour, jours, nom, km, pts, maj, brevet)
    values (n, jour, jours, left(coalesce(nullif(trim(nom), ''), 'Parcours prévu'), 80), km, pts, now(), brevet)
  on conflict (noeud) do update set jour = excluded.jour, jours = excluded.jours, nom = excluded.nom, km = excluded.km, pts = excluded.pts, maj = excluded.maj, brevet = excluded.brevet;
  return json_build_object('ok', true);
end $fn$;

revoke all on function prive.parcours(text, boolean) from public, anon, authenticated;
revoke all on function public.admin_prevoir(text, date, int, text, real, jsonb, jsonb) from public, authenticated;
grant execute on function public.admin_prevoir(text, date, int, text, real, jsonb, jsonb) to anon;
notify pgrst, 'reload schema';
