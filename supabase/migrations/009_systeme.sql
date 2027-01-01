-- Visites : version du système, quand le navigateur la donne.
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
      or appareil ~ '^(iPhone|iPad|Mac|PC Windows|PC Linux|Chromebook|Téléphone Android|Tablette Android|Autre)( · (iOS|iPadOS|macOS|Windows|Android|ChromeOS) [0-9]{1,3}([.][0-9]{1,2})?)? · (Safari|Chrome|Edge|Firefox|Opera|Samsung Internet|DuckDuckGo|Autre)( · appli)?$' then appareil end);
end $fn$;
