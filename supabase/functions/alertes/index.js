// Alertes de sortie de « La météo du cyclo » (Supabase Edge Function).
// Le site enregistre une sortie ; la tâche planifiée revient toutes les 10 min, relit la prévision des sorties
// dont l'heure est venue et prévient le téléphone si la pluie, la neige, l'orage, le brouillard, le vent, la chaleur, le froid des sommets, le verglas ou la vigilance Météo-France changent la donne.
import postgres from "npm:postgres@3.4.7";
import { nouvellesCles, envoyer, serviceConnu, unb64 } from "./push.js";
import { lireMeteo, resumer, comparer, completer, suivant, messageAlerte, messageAccueil, prochaine, silence, instant, LANGUES } from "./meteo.js";
import { lireVigilance } from "./vigilance.js";

const sql = postgres(Deno.env.get("SUPABASE_DB_URL"), { prepare: false, max: 3, idle_timeout: 20 });
const SITE = "https://www.lameteoducyclo.fr";
const ORIGINES = [SITE, "https://lameteoducyclo.fr"];
const MAX_PAR_TELEPHONE = 10, MAX_TOTAL = 2000, MAX_PAR_HEURE = 200;

class Refus extends Error { constructor(code, m) { super(m); this.code = code; } }
const exiger = (ok, m) => { if (!ok) throw new Refus(400, m); };

async function reglage(cle) { const [r] = await sql`select valeur from prive.reglages where cle = ${cle}`; return r?.valeur; }
let cles;
async function clesVapid() {
  if (cles) return cles;
  cles = await reglage("vapid");
  if (!cles) { // première utilisation : la clé privée naît ici et ne sort pas de la base
    await sql`insert into prive.reglages values ('vapid', ${sql.json(await nouvellesCles())}) on conflict do nothing`;
    cles = await reglage("vapid");
  }
  return cles;
}

function lireAbonnement(a) {
  exiger(a && typeof a.endpoint === "string" && a.endpoint.length < 1000 && serviceConnu(a.endpoint), "abonnement refusé");
  let ok = false;
  try { ok = unb64(a.keys.p256dh).length === 65 && unb64(a.keys.auth).length === 16; } catch { /* clés illisibles */ }
  exiger(ok, "clés refusées");
  return { endpoint: a.endpoint, p256dh: a.keys.p256dh, auth: a.keys.auth };
}
const estId = x => typeof x === "string" && /^[0-9a-f-]{36}$/.test(x);

async function enregistrer(c) {
  const abo = lireAbonnement(c.abonnement), nombre = (x, a, b) => Number.isFinite(x) && x >= a && x <= b;
  exiger(/^20\d\d-\d\d-\d\d$/.test(c.jour) && !isNaN(Date.parse(c.jour)), "jour refusé");
  exiger(nombre(c.depart_min, 0, 1439) && nombre(c.duree_min, 10, 2880), "horaire refusé");
  exiger(Array.isArray(c.points) && c.points.length >= 1 && c.points.length <= 10 && c.points.some(p => p && !p.col) &&
    c.points.every(p => p && nombre(p.lat, -90, 90) && nombre(p.lon, -180, 180) && nombre(p.t, 0, 2880) && (p.z === undefined || nombre(p.z, -500, 6000)) && [undefined, 1, 2].includes(p.col) && !(p.col && p.z === undefined)), "parcours refusé");
  const s = {
    ...abo, langue: LANGUES.includes(c.langue) ? c.langue : "fr", titre: String(c.titre || "Sortie").replace(/\s+/g, " ").trim().slice(0, 60) || "Sortie",
    jour: c.jour, depart_min: Math.round(c.depart_min), duree_min: Math.round(c.duree_min),
    // 1 km près suffit à la prévision ; z : altitude du tracé ; col : sommet, suivi d'une descente (2) ou non (1)
    points: c.points.map(p => ({ lat: +p.lat.toFixed(2), lon: +p.lon.toFixed(2), t: Math.round(p.t), ...(p.z === undefined ? {} : { z: Math.round(p.z) }), ...(p.col ? { col: p.col } : {}) }))
  };
  const [q] = await sql`select count(*)::int as total, count(*) filter (where cree > now() - interval '1 hour')::int as heure,
    count(*) filter (where endpoint = ${s.endpoint})::int as tel from prive.sorties`;
  if (q.tel >= MAX_PAR_TELEPHONE) throw new Refus(429, "trop de sorties");
  if (q.total >= MAX_TOTAL || q.heure >= MAX_PAR_HEURE) throw new Refus(503, "service saturé");

  let etat = null, fuseau = "Europe/Paris";
  try { const m = await lireMeteo(s); fuseau = m[0].timezone || fuseau; etat = resumer(s, m); }
  catch (e) { console.warn("prévision absente à l'inscription :", e.message); } // la première vérification fixera le repère
  const depart = instant(s.jour, s.depart_min, fuseau);
  exiger(depart > Date.now() && depart < Date.now() + 16 * 864e5, "départ passé ou trop lointain");
  if (etat) Object.assign(etat, await lireVigilance(s, null, depart));
  const [{ id }] = await sql`insert into prive.sorties (endpoint, p256dh, auth, langue, titre, jour, depart_min, duree_min, points, depart, repere, prochaine_verif)
    values (${s.endpoint}, ${s.p256dh}, ${s.auth}, ${s.langue}, ${s.titre}, ${s.jour}, ${s.depart_min}, ${s.duree_min}, ${sql.json(s.points)},
      ${new Date(depart)}, ${etat ? sql.json(etat) : null}, ${new Date(etat ? prochaine(depart) : Date.now() + 6e5)}) returning id`;
  // Notification de confirmation : elle prouve que la chaîne marche jusqu'au téléphone.
  let recu;
  try { recu = await envoyer(s, messageAccueil({ ...s, id }, etat), await clesVapid(), SITE); } catch (e) { recu = { code: 0, texte: e.message }; }
  if (recu.code < 200 || recu.code > 299) {
    await sql`delete from prive.sorties where id = ${id}`;
    console.error("confirmation refusée", recu.code, recu.texte);
    throw new Refus(502, "notification refusée");
  }
  return { id, depart: new Date(depart).toISOString() };
}

async function verifierUne(s, bilan) {
  s.jour = s.jour_txt;
  const depart = +new Date(s.depart);
  try {
    const [m, v] = await Promise.all([lireMeteo(s), lireVigilance(s, s.repere?.deps, depart)]);
    const apres = { ...resumer(s, m), ...v };
    const suite = new Date(prochaine(depart));
    if (!s.repere) { await sql`update prive.sorties set repere = ${sql.json(apres)}, prochaine_verif = ${suite}, echecs = 0 where id = ${s.id}`; return; }
    const chg = comparer(s.repere, apres), complet = completer(s.repere, apres);
    if (complet) await sql`update prive.sorties set repere = ${sql.json(complet)} where id = ${s.id}`;
    // une bonne nouvelle attend 2 h après le dernier message, une mauvaise part tout de suite
    const recent = s.dernier_envoi && Date.now() - new Date(s.dernier_envoi) < 72e5;
    if (!chg.length || silence(s) || (recent && !chg.some(c => c.pire))) {
      await sql`update prive.sorties set prochaine_verif = ${suite}, echecs = 0 where id = ${s.id}`; return;
    }
    const ttl = Math.max(600, Math.min(6 * 3600, Math.round((depart - Date.now()) / 1000)));
    const r = await envoyer(s, messageAlerte(s, s.repere, apres, chg), await clesVapid(), SITE, ttl);
    if (r.code === 404 || r.code === 410) { await sql`delete from prive.sorties where endpoint = ${s.endpoint}`; bilan.supprimes++; return; }
    if (r.code < 200 || r.code > 299) throw new Error("envoi refusé " + r.code + " " + r.texte);
    await sql`update prive.sorties set repere = ${sql.json(suivant(s.repere, apres))}, dernier_envoi = now(), prochaine_verif = ${suite}, echecs = 0 where id = ${s.id}`;
    bilan.envoyes++;
  } catch (e) {
    bilan.echecs++; console.error("sortie", s.id, e.message);
    await sql`update prive.sorties set echecs = echecs + 1, prochaine_verif = now() + interval '10 minutes' where id = ${s.id}`;
  }
}

async function verifier() {
  const bilan = { vues: 0, envoyes: 0, supprimes: 0, echecs: 0 };
  // les données d'une sortie sont effacées dès le départ
  await sql`delete from prive.sorties where depart <= now()`;
  // réservées 10 min : deux passages simultanés ne traitent pas la même sortie
  const S = await sql`update prive.sorties set prochaine_verif = now() + interval '10 minutes' where id in (
    select id from prive.sorties where prochaine_verif <= now() order by depart limit 60 for update skip locked) returning *, jour::text as jour_txt`;
  bilan.vues = S.length;
  const file = [...S];
  await Promise.all([1, 2, 3].map(async () => { for (let s; (s = file.shift());) await verifierUne(s, bilan); }));
  return bilan;
}

Deno.serve(async req => {
  const origine = req.headers.get("origin") || "";
  const h = { "Content-Type": "application/json", "Cache-Control": "no-store", Vary: "Origin" };
  if (ORIGINES.includes(origine)) { h["Access-Control-Allow-Origin"] = origine; h["Access-Control-Allow-Headers"] = "content-type"; h["Access-Control-Allow-Methods"] = "POST"; }
  const rep = (code, o) => new Response(JSON.stringify(o), { status: code, headers: h });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  if (req.method !== "POST") return rep(405, { erreur: "POST attendu" });
  try {
    const secret = req.headers.get("x-secret-cron");
    if (secret) {
      if (secret !== await reglage("secret_cron")) return rep(403, { erreur: "refusé" });
      return rep(200, await verifier());
    }
    const brut = await req.text(); exiger(brut.length < 5000, "demande trop longue");
    let c; try { c = JSON.parse(brut); } catch { c = null; }
    exiger(c && typeof c === "object", "demande illisible");
    if (c.action === "cle") return rep(200, { cle: (await clesVapid()).publique });
    if (c.action === "enregistrer") return rep(200, await enregistrer(c));
    if (c.action === "supprimer") { exiger(estId(c.id), "sortie inconnue"); await sql`delete from prive.sorties where id = ${c.id}`; return rep(200, { ok: true }); }
    if (c.action === "reabonner") { // le téléphone a changé d'adresse de notification
      const a = lireAbonnement(c.abonnement); exiger(Array.isArray(c.ids) && c.ids.length <= MAX_PAR_TELEPHONE && c.ids.every(estId), "sorties inconnues");
      await sql`update prive.sorties set endpoint = ${a.endpoint}, p256dh = ${a.p256dh}, auth = ${a.auth} where id in ${sql(c.ids)}`;
      return rep(200, { ok: true });
    }
    return rep(400, { erreur: "action inconnue" });
  } catch (e) {
    if (e instanceof Refus) return rep(e.code, { erreur: e.message });
    console.error(e); return rep(500, { erreur: "erreur interne" });
  }
});
