// Avis après la sortie de « La météo du cyclo » (Supabase Edge Function).
// GET : bilan des 3 derniers mois, par zone d'un degré. POST : donner ou retirer un avis. Aucun nom, aucune adresse IP enregistrée.
import postgres from "npm:postgres@3.4.7";
import { Refus, lireAvis, estId, bilan } from "./regles.js";

const sql = postgres(Deno.env.get("SUPABASE_DB_URL"), { prepare: false, max: 3, idle_timeout: 20 });
const ORIGINES = ["https://www.lameteoducyclo.fr", "https://lameteoducyclo.fr"];
const MAX_PAR_HEURE = 300, MAX_PAR_ZONE_ET_JOUR = 60, MAX_TOTAL = 100000;

async function donner(c) {
  const a = lireAvis(c);
  const [q] = await sql`select (select count(*) from prive.avis)::int as total,
    (select count(*) from prive.avis where cree > now() - interval '1 hour')::int as heure,
    (select count(*) from prive.avis where jour = ${a.jour} and lat = ${a.lat} and lon = ${a.lon})::int as zone`;
  if (q.total >= MAX_TOTAL || q.heure >= MAX_PAR_HEURE || q.zone >= MAX_PAR_ZONE_ET_JOUR) throw new Refus(429, "trop d'avis");
  // un envoi répété (réseau coupé avant la réponse) ne compte qu'une fois
  await sql`insert into prive.avis ${sql(a)} on conflict (id) do update set pluie = excluded.pluie, vent = excluded.vent`;
  return { ok: true };
}

async function lireBilan() {
  return bilan(await sql`select floor(lat)::int as lat, floor(lon)::int as lon, count(*)::int as n,
      count(*) filter (where pluie = 'moins')::int as p_moins, count(*) filter (where pluie = 'juste')::int as p_juste, count(*) filter (where pluie = 'plus')::int as p_plus,
      count(*) filter (where vent = 'moins')::int as v_moins, count(*) filter (where vent = 'juste')::int as v_juste, count(*) filter (where vent = 'plus')::int as v_plus
    from prive.avis where jour > current_date - 90 group by grouping sets ((), (floor(lat)::int, floor(lon)::int))`);
}

Deno.serve(async req => {
  const origine = req.headers.get("origin") || "";
  const h = { "Content-Type": "application/json", "Cache-Control": "no-store", Vary: "Origin" };
  if (ORIGINES.includes(origine)) { h["Access-Control-Allow-Origin"] = origine; h["Access-Control-Allow-Headers"] = "content-type"; h["Access-Control-Allow-Methods"] = "GET, POST"; }
  const rep = (code, o) => new Response(JSON.stringify(o), { status: code, headers: h });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  try {
    if (req.method === "GET") { const b = await lireBilan(); h["Cache-Control"] = "public, max-age=900"; return rep(200, b); }
    if (req.method !== "POST") return rep(405, { erreur: "GET ou POST attendu" });
    const brut = await req.text(); if (brut.length > 2000) throw new Refus(400, "demande trop longue");
    let c; try { c = JSON.parse(brut); } catch { c = null; }
    if (!c || typeof c !== "object") throw new Refus(400, "demande illisible");
    if (c.action === "donner") return rep(200, await donner(c));
    if (c.action === "retirer") {
      if (!estId(c.id)) throw new Refus(400, "avis inconnu");
      await sql`delete from prive.avis where id = ${c.id}`; return rep(200, { ok: true });
    }
    throw new Refus(400, "action inconnue");
  } catch (e) {
    if (e instanceof Refus) return rep(e.code, { erreur: e.message });
    console.error(e); return rep(500, { erreur: "erreur interne" });
  }
});
