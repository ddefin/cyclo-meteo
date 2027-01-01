-- Messages de David à ceux qui suivent, et étapes prévues (hébergement d'un brevet) : un arrêt là n'est pas une pause.
create table if not exists prive.messages (
  id bigint generated always as identity primary key, noeud text not null, texte text not null, quand timestamptz not null default now()
);
create table if not exists prive.etapes (
  id bigint generated always as identity primary key, noeud text not null, nom text not null, adresse text not null,
  lat float8 not null, lon float8 not null, reprise time, cree_a timestamptz not null default now()
);
alter table prive.messages enable row level security;
alter table prive.etapes enable row level security;

-- Étapes où le cycliste s'est arrêté : [nom, arrivée, départ ou null s'il y est encore, reprise prévue ou null].
-- L'adresse ne sort jamais d'ici, et rien n'est annoncé avant 10 minutes sur place (250 m autour).
-- Sans réception dans le logement, l'arrêt dure jusqu'au point suivant.
create or replace function prive.etapes_faites(n text, debut timestamptz, fin timestamptz, masquer boolean) returns json
language sql stable set search_path = '' as $fn$
  with d as (
    select e.id, e.nom, e.reprise, p.pris_a, lead(p.pris_a) over w suivant,
           sqrt(power((p.lat - e.lat) * 111195, 2) + power((p.lon - e.lon) * 111195 * cos(radians(e.lat)), 2)) < 250 dedans
      from prive.etapes e join public.t1000e_points p on p.noeud = e.noeud
     where e.noeud = n and p.pris_a >= debut and p.pris_a < fin and coalesce(p.precision_bits, 32) >= 20
       and not (masquer and public.t1000e_masque(n, e.lat, e.lon))
    window w as (partition by e.id order by p.pris_a)),
  g as (select *, count(*) filter (where not dedans) over (partition by id order by pris_a) bloc from d),
  s as (select id, nom, reprise, min(pris_a) a, max(pris_a) dernier, bool_or(suivant is null) encore, max(coalesce(suivant, now())) b
          from g where dedans group by id, nom, reprise, bloc)
  select coalesce(json_agg(json_build_array(s.nom, extract(epoch from s.a)::bigint,
      case when not s.encore then extract(epoch from s.b)::bigint end,
      case when s.reprise is not null then extract(epoch from ((l.a::date + s.reprise
        + case when s.reprise <= l.a::time then interval '1 day' else interval '0' end) at time zone 'Europe/Paris'))::bigint end) order by s.a), '[]'::json)
    from s cross join lateral (select s.a at time zone 'Europe/Paris' a) l where s.b - s.a >= interval '10 minutes'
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

create or replace function public.admin_messages(jeton text) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  return coalesce((select json_agg(json_build_object('id', m.id, 'texte', m.texte, 'quand', extract(epoch from m.quand)::bigint) order by m.quand desc)
    from (select * from prive.messages order by quand desc limit 10) m), '[]'::json);
end $fn$;
create or replace function public.admin_ecrire(jeton text, texte text) returns json
language plpgsql security definer set search_path = '' as $fn$
declare n text; x text := left(trim(coalesce(texte, '')), 280);
begin
  perform prive.verifier(jeton);
  select noeud into n from public.t1000e_points order by pris_a desc limit 1;
  if n is null or x = '' then return json_build_object('erreur', 'message'); end if;
  delete from prive.messages where quand < now() - interval '30 days';
  insert into prive.messages (noeud, texte) values (n, x);
  return json_build_object('ok', true);
end $fn$;
create or replace function public.admin_effacer_message(jeton text, id bigint) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  delete from prive.messages m where m.id = admin_effacer_message.id;
  return json_build_object('ok', true);
end $fn$;

create or replace function public.admin_etapes(jeton text) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  return coalesce((select json_agg(json_build_object('id', e.id, 'nom', e.nom, 'adresse', e.adresse, 'reprise', to_char(e.reprise, 'HH24:MI')) order by e.id)
    from prive.etapes e), '[]'::json);
end $fn$;
create or replace function public.admin_ajouter_etape(jeton text, nom text, adresse text, lat float8, lon float8, reprise text) returns json
language plpgsql security definer set search_path = '' as $fn$
declare n text;
begin
  perform prive.verifier(jeton);
  select noeud into n from public.t1000e_points order by pris_a desc limit 1;
  if n is null or lat is null or lon is null or abs(lat) > 85 or abs(lon) > 180
     or coalesce(reprise, '') !~ '^(([01][0-9]|2[0-3]):[0-5][0-9])?$' then return json_build_object('erreur', 'etape'); end if;
  delete from prive.etapes where cree_a < now() - interval '90 days';
  if (select count(*) from prive.etapes) >= 20 then return json_build_object('erreur', 'trop'); end if;
  insert into prive.etapes (noeud, nom, adresse, lat, lon, reprise)
    values (n, left(coalesce(nullif(trim(nom), ''), 'Étape'), 40), left(coalesce(adresse, ''), 160), lat, lon, nullif(reprise, '')::time);
  return json_build_object('ok', true);
end $fn$;
create or replace function public.admin_retirer_etape(jeton text, id bigint) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  delete from prive.etapes e where e.id = admin_retirer_etape.id;
  return json_build_object('ok', true);
end $fn$;

revoke all on all functions in schema prive from public, anon, authenticated;
do $$ declare f text; begin
  foreach f in array array['admin_messages(text)', 'admin_ecrire(text,text)', 'admin_effacer_message(text,bigint)', 'admin_etapes(text)',
    'admin_ajouter_etape(text,text,text,float8,float8,text)', 'admin_retirer_etape(text,bigint)'] loop
    execute 'revoke all on function public.' || f || ' from public, authenticated';
    execute 'grant execute on function public.' || f || ' to anon';
  end loop;
end $$;
notify pgrst, 'reload schema';
