-- Vérification toutes les 10 min (elle évite aussi la mise en pause du projet gratuit pour inactivité).
select cron.schedule('verifier-sorties', '*/10 * * * *', $$
  select net.http_post(
    url := 'https://yqnwmujxpljskdphzykc.supabase.co/functions/v1/alertes',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-secret-cron', (select valeur #>> '{}' from prive.reglages where cle = 'secret_cron')),
    body := '{}'::jsonb, timeout_milliseconds := 60000)
$$);
select cron.schedule('menage-journal', '17 3 * * *', $$ delete from cron.job_run_details where end_time < now() - interval '7 days' $$);
