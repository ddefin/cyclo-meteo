-- Avis après la sortie : la prévision était-elle juste ? Même schéma privé que les alertes, invisible de l'API publique.
-- Seule la fonction « avis » (connexion directe) y accède.
create table prive.avis (
  id uuid primary key,                             -- tiré au hasard par l'appareil : sert à retirer l'avis, et à lui seul
  jour date not null, depart_h smallint not null,  -- jour et heure de départ, heure locale du parcours
  duree_h smallint not null,
  lat numeric(3, 1) not null, lon numeric(4, 1) not null, -- milieu du parcours, à 10 km près
  prevu_pluie numeric(4, 1) not null,              -- mm sur la sortie
  prevu_vent smallint not null, prevu_rafale smallint not null, -- km/h
  avance_h smallint not null,                      -- heures entre la prévision lue et le départ
  pluie text not null check (pluie in ('moins', 'juste', 'plus')),
  vent text not null check (vent in ('moins', 'juste', 'plus')),
  cree timestamptz not null default now()
);
alter table prive.avis enable row level security;
create index on prive.avis (jour);
create index on prive.avis (cree);

-- Un an, pour comparer les saisons, puis effacement.
select cron.schedule('menage-avis', '27 3 * * *', $$ delete from prive.avis where jour < current_date - 365 $$);
