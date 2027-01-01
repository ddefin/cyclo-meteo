-- Suivi du tracker GPS T1000-E (Meshtastic). Le relais (NAS) écrit par t1000e_envoi, avec sa clé secrète ;
-- seule son empreinte est ici. Tables illisibles par l'API publique. Appliquée le 1er janvier 2027.
create table if not exists public.t1000e_points (
  id bigint generated always as identity primary key,
  noeud text not null,
  pris_a timestamptz not null,
  recu_a timestamptz not null default now(),
  lat double precision not null check (lat between -90 and 90),
  lon double precision not null check (lon between -180 and 180),
  alt real,
  sats int,
  precision_bits int,
  unique (noeud, pris_a)
);
create table if not exists public.t1000e_etat (
  noeud text primary key,
  nom text,
  batterie int,
  tension real,
  temperature real,
  lux int,
  maj timestamptz not null default now()
);
create table if not exists public.t1000e_relais (
  empreinte text primary key check (empreinte ~ '^[0-9a-f]{64}$'),
  cree_a timestamptz not null default now(),
  vu_a timestamptz
);
alter table public.t1000e_points enable row level security;
alter table public.t1000e_etat enable row level security;
alter table public.t1000e_relais enable row level security;
revoke all on public.t1000e_points, public.t1000e_etat, public.t1000e_relais from anon, authenticated;

create or replace function public.t1000e_envoi(cle text, lot jsonb) returns int
language plpgsql security definer set search_path = '' as $fn$
declare l jsonb; n int := 0;
begin
  update public.t1000e_relais set vu_a = now()
   where empreinte = encode(sha256(convert_to(cle, 'UTF8')), 'hex');
  if not found then raise exception 'relais inconnu'; end if;
  if jsonb_typeof(lot) <> 'array' or jsonb_array_length(lot) > 500 then
    raise exception 'lot invalide';
  end if;
  for l in select * from jsonb_array_elements(lot) loop
    continue when coalesce(l->>'noeud', '') !~ '^![0-9a-f]{8}$';
    if l->>'type' = 'position' then
      insert into public.t1000e_points (noeud, pris_a, lat, lon, alt, sats, precision_bits)
      values (l->>'noeud', (l->>'t')::timestamptz, (l->>'lat')::float8, (l->>'lon')::float8,
              (l->>'alt')::real, (l->>'sats')::int, (l->>'precision')::int)
      on conflict (noeud, pris_a) do nothing;
    else
      insert into public.t1000e_etat as e (noeud, nom, batterie, tension, temperature, lux, maj)
      values (l->>'noeud', left(l->>'nom', 60), (l->>'batterie')::int, (l->>'tension')::real,
              (l->>'temperature')::real, (l->>'lux')::int, (l->>'t')::timestamptz)
      on conflict (noeud) do update set
        nom = coalesce(excluded.nom, e.nom),
        batterie = coalesce(excluded.batterie, e.batterie),
        tension = coalesce(excluded.tension, e.tension),
        temperature = coalesce(excluded.temperature, e.temperature),
        lux = coalesce(excluded.lux, e.lux),
        maj = greatest(excluded.maj, e.maj);
    end if;
    n := n + 1;
  end loop;
  return n;
end $fn$;
revoke all on function public.t1000e_envoi(text, jsonb) from public, authenticated;
grant execute on function public.t1000e_envoi(text, jsonb) to anon;
notify pgrst, 'reload schema';
