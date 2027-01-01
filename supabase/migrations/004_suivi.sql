-- Page suivi.html : la dernière journée du tracker, pour qui a le code du lien.
-- Un code = 128 bits tirés au hasard ; seule son empreinte est gardée. Effacer la ligne coupe le lien.
create table if not exists public.t1000e_partage (
  empreinte text primary key check (empreinte ~ '^[0-9a-f]{64}$'),
  noeud text not null check (noeud ~ '^![0-9a-f]{8}$'),
  cree_a timestamptz not null default now()
);
alter table public.t1000e_partage enable row level security;
revoke all on public.t1000e_partage from public, anon, authenticated;

-- depuis = heure (epoch) du dernier point déjà reçu : seuls les suivants sont renvoyés.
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
    'batterie', (select json_build_array(e.batterie, extract(epoch from e.maj)::bigint)
                   from public.t1000e_etat e where e.noeud = n and e.batterie is not null),
    'points', coalesce((
      select json_agg(json_build_array(extract(epoch from q.pris_a)::bigint,
               round(q.lat::numeric, 5), round(q.lon::numeric, 5), q.alt) order by q.pris_a)
        from (select * from public.t1000e_points
               where noeud = n and pris_a >= debut and pris_a < fin
                 and pris_a > to_timestamp(depuis) and coalesce(precision_bits, 32) >= 20
               order by pris_a desc limit 5000) q), '[]'::json));
end $fn$;
revoke all on function public.t1000e_suivi(text, bigint) from public, authenticated;
grant execute on function public.t1000e_suivi(text, bigint) to anon;
notify pgrst, 'reload schema';
