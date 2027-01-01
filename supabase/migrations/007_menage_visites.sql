-- Visites : effacées après 13 mois ; clé des empreintes : chaque nuit. Essais de connexion : 1 jour. Partages : 30 jours après leur fin.
select cron.schedule('menage-visites', '37 3 * * *', $$
  delete from prive.visites_cle where jour < (now() at time zone 'Europe/Paris')::date;
  delete from prive.visites where quand < now() - interval '13 months';
  delete from prive.admin_essais where quand < now() - interval '1 day';
  delete from prive.admin_sessions where expire_a < now();
  delete from public.t1000e_partage where expire_a < now() - interval '30 days';
$$);
