-- Alertes de sortie : tout est dans un schéma privé, invisible de l'API publique de Supabase.
-- Seule la fonction « alertes » (connexion directe) y accède.
create extension if not exists pg_cron;
create extension if not exists pg_net;

create schema if not exists prive;
revoke all on schema prive from public, anon, authenticated;

create table prive.reglages (cle text primary key, valeur jsonb not null);
alter table prive.reglages enable row level security;

create table prive.sorties (
  id uuid primary key default gen_random_uuid(),   -- sert aussi de jeton : seul le téléphone le connaît
  endpoint text not null, p256dh text not null, auth text not null,
  langue text not null default 'fr',
  titre text not null,
  jour date not null, depart_min int not null,     -- heure locale du parcours
  duree_min int not null,
  points jsonb not null,                           -- [{lat, lon, t}] : t = minutes après le départ
  depart timestamptz not null,
  repere jsonb,                                    -- dernière situation annoncée au cycliste
  dernier_envoi timestamptz,
  prochaine_verif timestamptz not null default now(),
  echecs int not null default 0,
  cree timestamptz not null default now()
);
alter table prive.sorties enable row level security;
create index on prive.sorties (prochaine_verif);
create index on prive.sorties (endpoint);

-- Secret partagé entre la tâche planifiée et la fonction ; il ne sort jamais de la base.
insert into prive.reglages values ('secret_cron', to_jsonb(encode(extensions.gen_random_bytes(32), 'hex')));
