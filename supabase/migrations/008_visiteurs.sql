-- Visites regroupées par visiteur du jour ; matériel et navigateur à la place de « ordinateur ».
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
    case when appareil in ('téléphone', 'tablette', 'ordinateur')   -- anciennes pages encore en cache
      or appareil ~ '^(iPhone|iPad|Mac|PC Windows|PC Linux|Chromebook|Téléphone Android|Tablette Android|Autre) · (Safari|Chrome|Edge|Firefox|Opera|Samsung Internet|DuckDuckGo|Autre)( · appli)?$' then appareil end);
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
    -- un visiteur = une ligne, avec ses pages dans l'ordre (les 60 dernières)
    'visiteurs_liste', (select coalesce(json_agg(json_build_array(g.debut, g.fin, g.pays, g.appareil, g.provenance, g.n, g.pages) order by g.fin desc), '[]') from (
        select extract(epoch from min(quand))::bigint debut, extract(epoch from max(quand))::bigint fin, (array_agg(pays order by quand desc))[1] pays,
               (array_agg(appareil order by quand desc))[1] appareil, (array_agg(provenance order by quand) filter (where provenance is not null))[1] provenance,
               count(*) n, to_json((array_agg(json_build_array(extract(epoch from quand)::bigint, page) order by quand desc))[1:60]) pages
          from v group by visiteur order by max(quand) desc limit 200) g)) into r;
  return r;
end $fn$;
notify pgrst, 'reload schema';
