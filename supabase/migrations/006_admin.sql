-- Espace admin (admin.html) : connexion, liens de partage du suivi, visites du site.
-- Tout est dans le schéma prive ; l'API publique ne voit que les fonctions ci-dessous.

create table if not exists prive.admin (
  seul boolean primary key default true check (seul),
  mdp text,                                  -- bcrypt
  code_init text, code_expire timestamptz    -- empreinte du lien de création du mot de passe, à usage unique
);
create table if not exists prive.admin_sessions (
  empreinte text primary key, cree_a timestamptz not null default now(), expire_a timestamptz not null
);
create table if not exists prive.admin_essais (visiteur text, quand timestamptz not null default now());
create table if not exists prive.visites (
  id bigint generated always as identity primary key,
  quand timestamptz not null default now(),
  visiteur text, pays text, page text not null, provenance text, appareil text
);
create index if not exists visites_quand on prive.visites (quand desc);
create index if not exists visites_visiteur on prive.visites (visiteur, quand desc);
-- Clé du jour des empreintes de visiteurs : celle de la veille est effacée, plus rien ne relie alors une empreinte à une adresse.
create table if not exists prive.visites_cle (jour date primary key, cle bytea not null);
alter table prive.visites_cle enable row level security;
alter table prive.admin enable row level security;
alter table prive.admin_sessions enable row level security;
alter table prive.admin_essais enable row level security;
alter table prive.visites enable row level security;

alter table public.t1000e_partage add column if not exists id bigint generated always as identity;
alter table public.t1000e_partage add column if not exists nom text;
alter table public.t1000e_partage add column if not exists expire_a timestamptz;
alter table public.t1000e_partage add column if not exists vu_a timestamptz;
alter table public.t1000e_partage add column if not exists ouvertures int not null default 0;

create or replace function prive.empreinte(t text) returns text language sql immutable set search_path = '' as
$$ select encode(sha256(convert_to(t, 'UTF8')), 'hex') $$;
-- Visiteur unique du jour : empreinte de la connexion avec la clé du jour. L'adresse IP n'est jamais enregistrée.
create or replace function prive.entete(nom text) returns text language sql stable set search_path = '' as
$$ select nullif(current_setting('request.headers', true), '')::json ->> nom $$;
create or replace function prive.visiteur() returns text language plpgsql set search_path = '' as $fn$
declare j date := (now() at time zone 'Europe/Paris')::date; c bytea;
begin
  select cle into c from prive.visites_cle where jour = j;
  if c is null then
    insert into prive.visites_cle values (j, extensions.gen_random_bytes(32)) on conflict do nothing;
    delete from prive.visites_cle where jour < j;
    select cle into c from prive.visites_cle where jour = j;
  end if;
  return left(encode(sha256(c || convert_to(coalesce(prive.entete('cf-connecting-ip'), prive.entete('x-forwarded-for'), '')
    || '|' || coalesce(prive.entete('user-agent'), ''), 'UTF8')), 'hex'), 24);
end $fn$;

-- Toutes les fonctions admin commencent par là.
create or replace function prive.verifier(jeton text) returns void language plpgsql set search_path = '' as $fn$
begin
  update prive.admin_sessions set expire_a = now() + interval '30 days'
   where empreinte = prive.empreinte(jeton) and expire_a > now();
  if not found then raise exception 'session' using errcode = '28000'; end if;
end $fn$;
create or replace function prive.ouvrir() returns text language plpgsql set search_path = '' as $fn$
declare j text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from prive.admin_sessions where expire_a < now();
  insert into prive.admin_sessions (empreinte, expire_a) values (prive.empreinte(j), now() + interval '30 days');
  return j;
end $fn$;
create or replace function prive.trop_d_essais() returns boolean language sql set search_path = '' as $fn$
  select (select count(*) from prive.admin_essais where quand > now() - interval '15 minutes' and visiteur = m.v) >= 5
      or (select count(*) from prive.admin_essais where quand > now() - interval '15 minutes') >= 50
    from (select prive.visiteur() v) m
$fn$;

-- Premier mot de passe, ou mot de passe oublié : avec le code à usage unique. Ferme les autres sessions.
create or replace function public.admin_init(code text, mdp text) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  if prive.trop_d_essais() then return json_build_object('erreur', 'attente'); end if;
  if length(mdp) < 12 or octet_length(mdp) > 72 then return json_build_object('erreur', 'longueur'); end if;
  update prive.admin set mdp = extensions.crypt(admin_init.mdp, extensions.gen_salt('bf', 11)), code_init = null, code_expire = null
   where code_init = prive.empreinte(code) and code_expire > now();
  if not found then
    insert into prive.admin_essais (visiteur) values (prive.visiteur());
    return json_build_object('erreur', 'code');
  end if;
  -- Supabase (safeupdate) refuse un delete sans where
  delete from prive.admin_sessions where empreinte is not null;
  return json_build_object('jeton', prive.ouvrir());
end $fn$;

create or replace function public.admin_connexion(mdp text) returns json
language plpgsql security definer set search_path = '' as $fn$
declare h text;
begin
  if prive.trop_d_essais() then return json_build_object('erreur', 'attente'); end if;
  select a.mdp into h from prive.admin a;
  if h is null or octet_length(mdp) > 72 or extensions.crypt(mdp, h) <> h then
    insert into prive.admin_essais (visiteur) values (prive.visiteur());
    return json_build_object('erreur', 'mdp');
  end if;
  return json_build_object('jeton', prive.ouvrir());
end $fn$;

create or replace function public.admin_sortie(jeton text) returns void
language sql security definer set search_path = '' as
$$ delete from prive.admin_sessions where empreinte = prive.empreinte(jeton) $$;

-- Visites : une ligne par page vue, envoyée par js/site.js. Ni cookie ni identifiant.
create or replace function public.visite(page text, provenance text default null, appareil text default null) returns void
language plpgsql security definer set search_path = '' as $fn$
declare v text;
begin
  if coalesce(prive.entete('origin'), '') !~ '^https://(www\.)?lameteoducyclo\.fr$' or page !~ '^/[A-Za-z0-9._/-]{0,80}$' then return; end if;
  v := prive.visiteur();
  if (select count(*) from prive.visites x where x.visiteur = v and x.quand > now() - interval '10 minutes') >= 60 then return; end if;
  insert into prive.visites (visiteur, pays, page, provenance, appareil) values (v,
    case when prive.entete('cf-ipcountry') ~ '^[A-Z]{2}$' and prive.entete('cf-ipcountry') <> 'XX' then prive.entete('cf-ipcountry') end,
    page, case when provenance ~ '^[a-z0-9.-]{3,80}$' then provenance end,
    case when appareil in ('téléphone', 'tablette', 'ordinateur') then appareil end);
end $fn$;

create or replace function public.admin_visites(jeton text, jours int default 7) returns json
language plpgsql security definer set search_path = '' as $fn$
declare d timestamptz; r json;
begin
  perform prive.verifier(jeton);
  jours := least(greatest(jours, 1), 365);
  d := case when jours = 1 then now() - interval '24 hours'
       else ((now() at time zone 'Europe/Paris')::date - (jours - 1))::timestamp at time zone 'Europe/Paris' end;
  with v as materialized (select * from prive.visites where quand >= d)
  select json_build_object(
    'pages_vues', (select count(*) from v), 'visiteurs', (select count(distinct visiteur) from v),
    'pays_n', (select count(distinct pays) from v),
    'temps', (select coalesce(json_agg(json_build_array(x.t, x.n, x.u) order by x.t), '[]') from (
        select case when jours = 1 then to_char(date_trunc('hour', quand at time zone 'Europe/Paris'), 'YYYY-MM-DD"T"HH24:00')
                    else to_char(quand at time zone 'Europe/Paris', 'YYYY-MM-DD') end t, count(*) n, count(distinct visiteur) u from v group by 1) x),
    'pages', (select coalesce(json_agg(json_build_array(x.page, x.n, x.u)), '[]') from (select page, count(*) n, count(distinct visiteur) u from v group by 1 order by 2 desc, 1 limit 20) x),
    'pays', (select coalesce(json_agg(json_build_array(x.pays, x.n, x.u)), '[]') from (select pays, count(*) n, count(distinct visiteur) u from v group by 1 order by 2 desc, 1 limit 30) x),
    'provenances', (select coalesce(json_agg(json_build_array(x.provenance, x.n, x.u)), '[]') from (select provenance, count(*) n, count(distinct visiteur) u from v group by 1 order by 2 desc, 1 limit 20) x),
    'appareils', (select coalesce(json_agg(json_build_array(x.appareil, x.n, x.u)), '[]') from (select appareil, count(*) n, count(distinct visiteur) u from v group by 1 order by 2 desc, 1) x),
    'dernieres', (select coalesce(json_agg(json_build_array(extract(epoch from x.quand)::bigint, x.pays, x.page, x.provenance, x.appareil) order by x.quand desc), '[]')
                    from (select * from v order by quand desc limit 200) x)) into r;
  return r;
end $fn$;

-- Partages : chaque lien est neuf, tiré au hasard (128 bits) et montré une seule fois.
create or replace function public.admin_partages(jeton text) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  return (select coalesce(json_agg(json_build_object('id', p.id, 'nom', p.nom, 'cree', extract(epoch from p.cree_a)::bigint,
      'expire', extract(epoch from p.expire_a)::bigint, 'vu', extract(epoch from p.vu_a)::bigint, 'ouvertures', p.ouvertures) order by p.cree_a desc), '[]')
    from public.t1000e_partage p);
end $fn$;
create or replace function public.admin_partager(jeton text, nom text, heures int default null) returns json
language plpgsql security definer set search_path = '' as $fn$
declare n text; c text := translate(encode(extensions.gen_random_bytes(16), 'base64'), '+/=', '-_');
begin
  perform prive.verifier(jeton);
  if (select count(*) from public.t1000e_partage) >= 200 then return json_build_object('erreur', 'trop'); end if;
  select noeud into n from public.t1000e_points order by pris_a desc limit 1;
  if n is null then return json_build_object('erreur', 'tracker'); end if;
  insert into public.t1000e_partage (empreinte, noeud, nom, expire_a) values (prive.empreinte(c), n,
    nullif(left(trim(admin_partager.nom), 60), ''), -- sans durée : null (greatest et least ignorent null)
    case when heures is not null then now() + make_interval(hours => least(greatest(heures, 1), 8784)) end);
  return json_build_object('code', c);
end $fn$;
create or replace function public.admin_couper(jeton text, id bigint) returns void
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  delete from public.t1000e_partage p where p.id = admin_couper.id;
end $fn$;

-- La dernière journée d'un tracker ; masquer : sans la zone privée.
create or replace function prive.journee(n text, depuis bigint, masquer boolean) returns json
language plpgsql stable set search_path = '' as $fn$
declare j date; debut timestamptz; fin timestamptz;
begin
  select (max(pris_a) at time zone 'Europe/Paris')::date into j
    from public.t1000e_points where noeud = n and pris_a < now() + interval '1 hour';
  debut := j::timestamp at time zone 'Europe/Paris';
  fin := (j + 1)::timestamp at time zone 'Europe/Paris';
  return json_build_object('acces', true, 'jour', j, 'admin', not masquer,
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
create or replace function public.t1000e_suivi(code text, depuis bigint default 0) returns json
language plpgsql volatile security definer set search_path = '' as $fn$
declare n text;
begin
  -- une ouverture = un retour après au moins 10 minutes de silence
  update public.t1000e_partage p set vu_a = now(),
      ouvertures = p.ouvertures + case when p.vu_a is null or p.vu_a < now() - interval '10 minutes' then 1 else 0 end
   where p.empreinte = prive.empreinte(code) and (p.expire_a is null or p.expire_a > now())
  returning p.noeud into n;
  if n is null then return json_build_object('acces', false); end if;
  return prive.journee(n, depuis, true);
end $fn$;
create or replace function public.admin_suivi(jeton text, depuis bigint default 0) returns json
language plpgsql security definer set search_path = '' as $fn$
begin
  perform prive.verifier(jeton);
  return prive.journee((select noeud from public.t1000e_points order by pris_a desc limit 1), depuis, false);
end $fn$;

revoke all on all functions in schema prive from public, anon, authenticated;
do $$ declare f text; begin
  foreach f in array array['admin_init(text,text)', 'admin_connexion(text)', 'admin_sortie(text)', 'visite(text,text,text)', 'admin_visites(text,int)',
    'admin_partages(text)', 'admin_partager(text,text,int)', 'admin_couper(text,bigint)', 't1000e_suivi(text,bigint)', 'admin_suivi(text,bigint)'] loop
    execute 'revoke all on function public.' || f || ' from public, authenticated';
    execute 'grant execute on function public.' || f || ' to anon';
  end loop;
end $$;
notify pgrst, 'reload schema';
