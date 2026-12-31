// Vigilance Météo-France pendant une sortie : mêmes bulletins et mêmes règles que le site (js/vigilance.js).
// Seulement en France ; un bulletin couvre au plus le jour même et le lendemain.
const BULLETINS = "https://www.lameteoducyclo.fr/api/vigilance.php";
const VELO = new Set([1, 2, 3, 4, 5, 6, 10, 11, 12, 13]); // pas les avalanches, la mer ni les feux de forêt
const cle = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const lire = async u => { const r = await fetch(u, { signal: AbortSignal.timeout(10000) }); if (!r.ok) { await r.body?.cancel(); throw new Error("HTTP " + r.status); } return r.json(); };

// Niveau d'un département à l'instant t, par phénomène : le bulletin le plus récent l'emporte, un bulletin sans durée met fin aux précédents.
export function niveaux(infos, dep, t) {
  const k = cle(dep), par = {};
  for (const i of infos) {
    const on = Date.parse(i.on), ex = Date.parse(i.ex), s = Date.parse(i.s), fin = ex <= on;
    if (!VELO.has(i.t) || !i.z?.some(z => cle(z) === k) || on > t || (!fin && ex <= t)) continue;
    const l = fin ? 1 : i.l, c = par[i.t];
    if (!c || s > c.s || (s === c.s && l > c.l)) par[i.t] = { s, l };
  }
  return par;
}
// Les sommets sont laissés de côté : l'IGN n'y connaît souvent aucune adresse, donc aucun département.
const route = s => s.points.filter(p => !p.col);
// Pire niveau rencontré : vigi 1 à 4 (vert à rouge), tVigi (minutes depuis 0 h), quoiVigi (phénomène), ouVigi (département).
export function pireVigilance(s, deps, infos, depart) {
  const out = { vigi: 1, tVigi: null, quoiVigi: null, ouVigi: null };
  const points = route(s);
  for (let t = 0; t <= s.duree_min; t += 10) {
    let k = 0; points.forEach((p, i) => { if (Math.abs(p.t - t) < Math.abs(points[k].t - t)) k = i; });
    if (!deps[k]) continue;
    for (const [q, { l }] of Object.entries(niveaux(infos, deps[k], depart + t * 6e4)))
      if (l > out.vigi) Object.assign(out, { vigi: l, tVigi: s.depart_min + t, quoiVigi: +q, ouVigi: deps[k] });
  }
  return out;
}

let recu = null; // bulletins gardés 5 min : une seule lecture pour toutes les sorties d'un passage
function bulletins() {
  if (recu && Date.now() - recu.t < 3e5) return recu.p;
  const p = lire(BULLETINS).then(j => {
    if (!Array.isArray(j.infos) || !j.infos.length || !(Date.now() - Date.parse(j.maj) < 3 * 36e5)) throw new Error("bulletins absents ou trop vieux");
    return j.infos;
  });
  p.catch(() => { recu = null; }); recu = { p, t: Date.now() };
  return p;
}
// Départements des points (« » hors de France ou loin de toute adresse). Lus une fois par sortie, puis gardés dans le repère.
export async function departements(points) {
  const D = await Promise.all(points.map(async p => {
    const j = await lire(`https://data.geopf.fr/geocodage/reverse?lon=${p.lon}&lat=${p.lat}&limit=1&index=address`);
    return (j.features?.[0]?.properties?.context || "").split(",")[1]?.trim() || "";
  }));
  return D;
}
// { deps, vigi… } ou {} si on n'a rien pu savoir : l'alerte se passe alors de la vigilance.
export async function lireVigilance(s, deps, depart) {
  const out = {};
  try {
    out.deps = Array.isArray(deps) ? deps : await departements(route(s));
    if (out.deps.some(Boolean)) Object.assign(out, pireVigilance(s, out.deps, await bulletins(), depart));
  } catch (e) { console.warn("vigilance absente :", e.message); }
  return out;
}
