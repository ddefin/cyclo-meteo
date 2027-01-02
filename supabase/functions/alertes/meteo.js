// Météo d'une sortie surveillée : résumé pendant le passage, comparaison avec la dernière situation annoncée, texte.
// Mêmes sources et mêmes règles que le site (js/parcours.js, js/montagne.js, js/chaussee.js).
import "./chaussee.js";
import { Modeles } from "./modeles.js";
import { Montagne, inFrance as enFrance, enEurope, partIcon, MONTS } from "./montagne.js";
const Chaussee = globalThis.Chaussee;

const MF = "meteofrance_seamless", ICON = "icon_seamless", IFS = "ecmwf_ifs";
const plusJours = (jour, n) => new Date(Date.parse(jour + "T00:00Z") + n * 864e5).toISOString().slice(0, 10);

export function urlMeteo(s, maintenant = Date.now()) {
  const fin = plusJours(s.jour, Math.floor((s.depart_min + s.duree_min) / 1440 + 0.05));
  const dans = (Date.parse(fin + "T00:00Z") - maintenant) / 864e5;
  const u = new URL("https://api.open-meteo.com/v1/forecast");
  u.searchParams.set("latitude", s.points.map(p => p.lat.toFixed(4)).join(","));
  u.searchParams.set("longitude", s.points.map(p => p.lon.toFixed(4)).join(","));
  // Les sorties enregistrées avant la prise en compte de l'altitude n'en ont pas : pour elles, rien ne change.
  const haut = s.points.every(p => p.z != null), cols = s.points.filter(p => p.col);
  if (haut) u.searchParams.set("elevation", s.points.map(p => p.z).join(","));
  u.searchParams.set("hourly", ["temperature_2m,apparent_temperature,precipitation,weather_code,wind_gusts_10m,relative_humidity_2m,dew_point_2m,is_day,cape",
    "wind_speed_10m,wind_direction_10m", ...(cols.length ? [...Montagne.niveaux(cols.map(p => ({ ele: p.z }))).flatMap(n => [`wind_speed_${n}hPa`, `geopotential_height_${n}hPa`])] : [])].join(","));
  // Tous les modèles en une seule demande, pour ne jamais juger tantôt avec l'un, tantôt avec plusieurs : en France, Météo-France,
  // ICON et ECMWF jusqu'à 3 jours, ICON et les deux modèles d'ECMWF jusqu'à 6 ; dans les montagnes voisines, Météo-France et ICON ; ailleurs, le meilleur modèle.
  const fr = s.points.every(enFrance), monts = dans <= 3 && (haut && s.points.some(p => p.z >= MONTS) && s.points.every(enEurope));
  u.searchParams.set("models", (fr && dans <= 3 ? [MF, ICON, IFS] : fr && dans <= Modeles.JOURS ? [ICON, IFS, Modeles.AIFS] : monts ? [MF, ICON] : ["best_match"]).join(","));
  u.searchParams.set("timezone", "auto");
  u.searchParams.set("start_date", plusJours(s.jour, -1)); // la veille dit si la route est mouillée
  u.searchParams.set("end_date", plusJours(fin, 1));       // la pluie de 23 h à minuit est notée le lendemain
  return u;
}

// Météo-France sous-estime les orages et ne donne jamais de brouillard : on lit aussi le temps du meilleur modèle
// disponible, comme le site. null en cas d'échec.
export function urlCiel(u) {
  const o = new URL(u); o.searchParams.set("hourly", "weather_code"); o.searchParams.delete("models"); return o;
}
async function lireCiel(u) {
  try {
    const r = await fetch(urlCiel(u), { signal: AbortSignal.timeout(8000) });
    if (!r.ok) { await r.body?.cancel(); return null; }
    const j = await r.json();
    return Array.isArray(j) ? j : [j];
  } catch { return null; }
}
export function ajouterCiel(meteo, autre) {
  meteo.forEach((m, k) => { m.ciel = autre?.[k]?.hourly?.time?.[0] === m.hourly.time[0] ? autre[k].hourly.weather_code : null; });
  return meteo;
}

export async function lireMeteo(s) {
  const u = urlMeteo(s), fr = u.searchParams.get("models").startsWith(MF) && s.points.every(enFrance), autre = fr ? lireCiel(u) : null;
  const m = marier(s, u, await lirePrevision(u));
  return fr ? ajouterCiel(m, await autre) : m;
}
// Plusieurs modèles demandés : H les garde tous (sommets), hourly devient la prévision du point, comme fetchPoints sur le site :
// en France, les modèles croisés (modeles.js) ; à l'étranger, ICON, avec température et ressenti moyens des deux.
export function marier(s, u, meteo) {
  const noms = u.searchParams.get("models").split(","), loin = noms[0] === ICON;
  if (noms.length < 2) return meteo;
  const haut = s.points.some(p => p.z >= MONTS), france = s.points.every(enFrance);
  meteo.forEach((m, k) => {
    const p = s.points[k], [a, b, c, d] = m.H = Montagne.parModele(m.hourly, noms), part = haut ? partIcon(p) : 1 / 2, [un, autre] = france ? [a, b] : [b, a], h = { time: m.hourly.time };
    if (france) { m.hourly = Modeles.croiser(a, { icon: loin ? a : b, ifs: c, aifs: d }, part, loin); return; }
    for (const v of Object.keys(un)) if (v !== "time") h[v] = un[v].map((x, i) => x ?? autre[v]?.[i] ?? null);
    for (const v of ["temperature_2m", "apparent_temperature"]) h[v] = h[v].map((x, i) => a[v]?.[i] == null || b[v]?.[i] == null ? x : a[v][i] * (1 - part) + b[v][i] * part);
    h.dew_point_2m = h.dew_point_2m.map((x, i) => x == null || h.temperature_2m[i] == null ? x : Math.min(x, h.temperature_2m[i]));
    m.hourly = h;
  });
  return meteo;
}
async function lirePrevision(u) {
  let err;
  for (let k = 0; k < 3; k++) {
    if (k) await new Promise(r => setTimeout(r, 1200 * k));
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(10000) });
      if (!r.ok) { await r.body?.cancel(); throw new Error("Open-Meteo " + r.status); }
      const j = await r.json();
      return Array.isArray(j) ? j : [j];
    } catch (e) { err = e; }
  }
  throw err;
}

// Instant UTC d'une heure locale « jour + minutes » dans un fuseau, changement d'heure compris.
export function instant(jour, min, fuseau) {
  const voulu = Date.parse(jour + "T00:00Z") + min * 6e4;
  const local = t => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: fuseau, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(t).map(x => [x.type, x.value]));
    return Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}Z`);
  };
  let t = voulu; for (let k = 0; k < 2; k++) t += voulu - local(t);
  return t;
}

const estBrume = c => c === 45 || c === 48;
const estNeige = c => (c >= 71 && c <= 77) || c === 85 || c === 86;
const PRESENT = 20; // minutes sur le parcours à partir desquelles un orage, du brouillard ou de la neige compte
// Cumul de pluie (neige fondue comprise), minutes d'orage, de brouillard et de neige (null si on n'a pas pu le savoir), rafale la plus forte, ressenti le plus chaud et pire état de la route, par pas de 10 min le long du parcours.
export function resumer(s, meteo) {
  const points = s.points.filter(p => !p.col); // les sommets, rangés à la fin, sont jugés à part
  let pluie = 0, rafale = 0, froid = 99, route = 0, manque = 0, n = 0, tPluie = null, tRafale = null, tRoute = null, chaud = null, tChaud = null, orage = 0, tOrage = null, brume = 0, tBrume = null, neige = 0, tNeige = null, doute = false, douteNeige = false;
  const debut = meteo[0].hourly.time.indexOf(s.jour + "T00:00");
  if (debut < 0) throw new Error("prévision incomplète");
  for (let t = 0; t < s.duree_min; t += 10) {
    let k = 0; points.forEach((p, i) => { if (Math.abs(p.t - t) < Math.abs(points[k].t - t)) k = i; });
    const h = meteo[k].hourly, i = debut + Math.floor((s.depart_min + t) / 60), quand = s.depart_min + t;
    n++;
    // Open-Meteo note à 15 h la pluie tombée entre 14 h et 15 h
    const p = h.precipitation[i + 1], g = h.wind_gusts_10m[i], T = h.temperature_2m[i];
    if (p == null || g == null || T == null) { manque++; continue; }
    const pas = Math.min(10, s.duree_min - t);
    pluie += p * pas / 60; if (p >= 0.1 && tPluie == null) tPluie = quand;
    // la neige se lit au même rang que la pluie : le code noté à 15 h décrit ce qui tombe entre 14 h et 15 h
    const f = h.weather_code?.[i + 1];
    if (f == null) douteNeige = true;
    else if (p >= 0.1 && estNeige(f)) { neige += pas; tNeige ??= quand; }
    if (g > rafale) { rafale = g; tRafale = quand; }
    froid = Math.min(froid, T);
    const R = h.apparent_temperature?.[i];
    if (R != null && (chaud == null || R > chaud)) { chaud = R; tChaud = quand; }
    const a = h.weather_code?.[i], b = meteo[k].ciel === undefined ? a : meteo[k].ciel?.[i];
    if (a == null || b == null) doute = true;
    if (a >= 95 || b >= 95) { orage += pas; tOrage ??= quand; }
    // une pluie ou une neige annoncée par Météo-France passe avant le brouillard de l'autre modèle
    else if (estBrume(b) && !(a >= 51)) { brume += pas; tBrume ??= quand; }
    const e = Chaussee.etat(h, i), r = e && e.l >= 3 ? e.l - 2 : 0; // 1 givre, 2 verglas
    if (r > route) { route = r; tRoute = quand; }
  }
  if (!n || manque > n / 4) throw new Error("prévision incomplète");
  // Sommets : prévision à leur altitude, à l'heure de passage. Le pire l'emporte, avec l'altitude (z…) du sommet concerné.
  let gel = null, tGel = null, zGel = null, zRafale = null, zRoute = null, zOrage = null, zNeige = null;
  s.points.forEach((c, k) => {
    if (!c.col) return;
    const quand = s.depart_min + c.t, t = debut * 60 + quand, H = meteo[k].H || [meteo[k].hourly], lire = x => Montagne.lireA(H, x, c.z, partIcon(c));
    const m = lire(t); if (!m) throw new Error("prévision incomplète au sommet");
    if (m.gust > rafale) { rafale = m.gust; tRafale = quand; zRafale = c.z; }
    // ressenti : à l'arrêt, ou en descendant à 35 km/h (vent relatif ramené à 10 m, vent de travers)
    const f = c.col === 2 ? Math.min(m.app, Montagne.refroidi(m.temp, Math.hypot(35 / 0.75, m.ws))) : m.app;
    if (gel == null || f < gel) { gel = f; tGel = quand; zGel = c.z; }
    const e = Chaussee.etat(meteo[k].hourly, Math.floor(t / 60)), r = e && e.l >= 3 ? e.l - 2 : 0;
    if (r > route) { route = r; tRoute = quand; zRoute = c.z; }
    // neige ou orage au passage : compte. À une heure près, ou neige infime : ni apparition ni disparition, pour ne pas osciller.
    const pres = [lire(Math.max(0, t - 60)), lire(t + 60)].filter(Boolean), force = (q, net) => net ? PRESENT : m[q] || pres.some(x => x[q]) ? PRESENT / 2 : 0;
    const n = force("neige", m.neige && m.eau >= 0.3), o = force("orage", m.orage);
    if (n > neige) { if (neige < PRESENT) { tNeige = quand; zNeige = c.z; } neige = n; }
    if (o > orage) { if (orage < PRESENT) { tOrage = quand; zOrage = c.z; } orage = o; }
  });
  return { ...(gel == null ? {} : { gel: Math.round(gel), tGel, zGel, zRafale, zRoute, zOrage, zNeige }), pluie: Math.round(pluie * 10) / 10, rafale: Math.round(rafale), froid: Math.round(froid), route, chaud: chaud == null ? null : Math.round(chaud), orage: doute && orage < PRESENT ? null : orage, tOrage, brume: doute && brume < PRESENT ? null : brume, tBrume, neige: douteNeige && neige < PRESENT ? null : neige, tNeige, tPluie, tRafale, tRoute, tChaud };
}

const palier = (v, seuils) => seuils.filter(x => v >= x).length;
// Un changement compte s'il franchit un palier ET s'il est assez net pour ne pas osciller autour du seuil.
export function comparer(avant, apres) {
  const out = [];
  const dp = apres.pluie - avant.pluie, np = palier(apres.pluie, [0.3, 2, 6]) - palier(avant.pluie, [0.3, 2, 6]);
  if (np && Math.abs(dp) >= 0.5) out.push({ quoi: "pluie", pire: dp > 0 });
  const dg = apres.rafale - avant.rafale, ng = palier(apres.rafale, [45, 60, 75]) - palier(avant.rafale, [45, 60, 75]);
  if (ng && Math.abs(dg) >= 8) out.push({ quoi: "vent", pire: dg > 0 });
  // une sortie enregistrée avant le suivi de la chaleur n'a pas de valeur : pas d'alerte (voir completer)
  if (avant.chaud != null && apres.chaud != null) {
    const dc = apres.chaud - avant.chaud, nc = palier(apres.chaud, [30, 35, 40]) - palier(avant.chaud, [30, 35, 40]);
    if (nc && Math.abs(dc) >= 2) out.push({ quoi: "chaleur", pire: dc > 0 });
  }
  // froid aux sommets : 0 et -10 °C ressentis, comme sur le site
  if (avant.gel != null && apres.gel != null) {
    const df = apres.gel - avant.gel, froids = v => (v <= 0) + (v <= -10);
    if (froids(apres.gel) !== froids(avant.gel) && Math.abs(df) >= 2) out.push({ quoi: "gel", pire: df < 0 });
  }
  // orage, brouillard et neige : apparaissent à partir de 20 min sur le parcours, ne disparaissent que s'il n'en reste rien
  for (const q of ["orage", "brume", "neige"]) if (avant[q] != null && apres[q] != null) {
    if (avant[q] < PRESENT && apres[q] >= PRESENT) out.push({ quoi: q, pire: true });
    else if (avant[q] >= PRESENT && !apres[q]) out.push({ quoi: q, pire: false });
  }
  if (apres.route !== avant.route) out.push({ quoi: "route", pire: apres.route > avant.route });
  // vigilance : seuls l'orange (3) et le rouge (4) comptent ; si on n'avait pas pu la lire avant, un orange s'annonce quand même
  const va = avant.vigi ?? 1, vb = apres.vigi;
  if (vb != null && Math.max(va, 2) !== Math.max(vb, 2)) out.push({ quoi: "vigi", pire: vb > va });
  return out;
}
// Valeurs qui peuvent manquer, avec ce qui les accompagne
const SUIVIS = { chaud: ["tChaud"], gel: ["tGel", "zGel"], orage: ["tOrage", "zOrage"], brume: ["tBrume"], neige: ["tNeige", "zNeige"], vigi: ["tVigi", "quoiVigi", "ouVigi"], deps: [] };
const reprendre = (r, de, sansOrange) => { let change = false; for (const v in SUIVIS) if (r[v] == null && de[v] != null && !(v === "vigi" && sansOrange && de.vigi >= 3)) { for (const x of [v, ...SUIVIS[v]]) r[x] = de[x]; change = true; } return change; };
// Repère d'une ancienne sortie : il prend la première valeur connue de chaleur, d'orage, de brouillard, de neige et de vigilance, sans rien annoncer (sauf une vigilance orange ou rouge, qui reste à annoncer). null si rien à changer.
export function completer(repere, apres) {
  const r = { ...repere };
  return reprendre(r, apres, true) ? r : null;
}
// Nouveau repère après un message : une valeur qu'on n'a pas pu lire cette fois garde la précédente.
export function suivant(repere, apres) {
  const r = { ...apres }; reprendre(r, repere);
  return r;
}

const T = {
  fr: {
    pire: "La météo se dégrade", mieux: "La météo s'améliore", change: "La météo change", ok: "Alertes activées",
    pluie: (a, b, h) => b < 0.3 ? `Pluie : plus rien d'annoncé (${nb(a, "fr")} mm avant).` : `Pluie : ${nb(b, "fr")} mm au lieu de ${nb(a, "fr")}${h ? `, dès ${h}` : ""}.`,
    vent: (a, b, h) => `Rafales : ${b} km/h au lieu de ${a}${h ? `, vers ${h}` : ""}.`,
    chaleur: (a, b, h) => b < 30 ? `Chaleur : ça redescend à ${b} °C ressentis (${a} avant).` : `Chaleur : ${b} °C ressentis au lieu de ${a}${h ? `, vers ${h}` : ""}.`,
    brume: (p, h) => p ? `Brouillard possible${h ? ` vers ${h}` : ""} : prenez vos feux.` : "Plus de brouillard prévu.",
    neige: (p, h) => p ? `Neige possible${h ? ` vers ${h}` : ""} : route glissante.` : "Plus de neige prévue.",
    gel: (a, b, h) => b > 0 ? `Froid au sommet : ça remonte à ${b} °C ressentis (${a} avant).` : `Froid : ${b} °C ressentis au lieu de ${a}${h ? `, vers ${h}` : ""}.`, sommet: z => ` (sommet à ${z} m)`,
    eau: "Pluie et neige",
    orage: (p, h) => p ? `Orage possible${h ? ` vers ${h}` : ""}.` : "Plus d'orage prévu.",
    route: (r, h) => r === 2 ? `Risque de verglas${h ? ` vers ${h}` : ""}.` : r === 1 ? `Givre possible${h ? ` vers ${h}` : ""}.` : "Plus de risque de verglas ni de givre.",
    etat: s => `${s.pluie < 0.3 ? "Au sec" : `${nb(s.pluie, "fr")} mm de ${s.neige >= PRESENT ? "pluie et neige" : "pluie"}`}${s.orage >= PRESENT ? ", orage possible" : ""}${s.brume >= PRESENT ? ", brouillard possible" : ""}, rafales ${s.rafale} km/h${s.chaud >= 30 ? `, ${s.chaud} °C ressentis` : ""}${s.neige >= PRESENT && s.pluie < 0.3 ? ", neige possible" : ""}${s.gel <= 0 ? `, ${s.gel} °C ressentis au sommet` : ""}${s.route === 2 ? ", risque de verglas" : s.route === 1 ? ", givre possible" : ""}. Vous serez prévenu si ça change.`,
    vigi: (n, q, h, ou) => q ? `Vigilance ${n} ${q}${h ? ` vers ${h}` : ""}${ou ? ` (${ou})` : ""}.` : "Plus de vigilance orange ni rouge pour la sortie.", niveaux: ["orange", "rouge"],
    risques: { 1: "vent violent", 2: "neige-verglas", 3: "orages", 4: "brouillard", 5: "canicule", 6: "grand froid", 10: "pluie", 11: "crues", 12: "crues", 13: "pluie-inondation" },
    attente: "Vous serez prévenu si la pluie, la neige, l'orage, le brouillard, le vent, la chaleur, le verglas ou la vigilance Météo-France changent la donne.", jour: "fr-FR", h: m => heure(m, " h ")
  },
  en: {
    pire: "The weather is getting worse", mieux: "The weather is improving", change: "The weather is changing", ok: "Alerts on",
    pluie: (a, b, h) => b < 0.3 ? `Rain: none forecast any more (was ${nb(a, "en")} mm).` : `Rain: ${nb(b, "en")} mm instead of ${nb(a, "en")}${h ? `, from ${h}` : ""}.`,
    vent: (a, b, h) => `Gusts: ${b} km/h instead of ${a}${h ? `, around ${h}` : ""}.`,
    chaleur: (a, b, h) => b < 30 ? `Heat: easing to a feels-like of ${b} °C (was ${a}).` : `Heat: feels like ${b} °C instead of ${a}${h ? `, around ${h}` : ""}.`,
    brume: (p, h) => p ? `Fog possible${h ? ` around ${h}` : ""}: take your lights.` : "No more fog forecast.",
    neige: (p, h) => p ? `Snow possible${h ? ` around ${h}` : ""}: slippery roads.` : "No more snow forecast.",
    gel: (a, b, h) => b > 0 ? `Cold at the summit: easing to a feels-like of ${b} °C (was ${a}).` : `Cold: feels like ${b} °C instead of ${a}${h ? `, around ${h}` : ""}.`, sommet: z => ` (summit at ${z} m)`,
    eau: "Rain and snow",
    orage: (p, h) => p ? `Thunderstorm possible${h ? ` around ${h}` : ""}.` : "No more thunderstorm forecast.",
    route: (r, h) => r === 2 ? `Risk of black ice${h ? ` around ${h}` : ""}.` : r === 1 ? `Frost possible${h ? ` around ${h}` : ""}.` : "No more risk of ice or frost.",
    etat: s => `${s.pluie < 0.3 ? "Dry" : `${nb(s.pluie, "en")} mm of ${s.neige >= PRESENT ? "rain and snow" : "rain"}`}${s.orage >= PRESENT ? ", thunderstorm possible" : ""}${s.brume >= PRESENT ? ", fog possible" : ""}, gusts ${s.rafale} km/h${s.chaud >= 30 ? `, feels like ${s.chaud} °C` : ""}${s.neige >= PRESENT && s.pluie < 0.3 ? ", snow possible" : ""}${s.gel <= 0 ? `, feels like ${s.gel} °C at the summit` : ""}${s.route === 2 ? ", risk of black ice" : s.route === 1 ? ", frost possible" : ""}. You will be told if this changes.`,
    vigi: (n, q, h, ou) => q ? `${n} warning: ${q}${h ? ` around ${h}` : ""}${ou ? ` (${ou})` : ""}.` : "No more orange or red warning for the ride.", niveaux: ["Orange", "Red"],
    risques: { 1: "strong wind", 2: "snow-ice", 3: "thunderstorms", 4: "fog", 5: "heatwave", 6: "extreme cold", 10: "rain", 11: "floods", 12: "floods", 13: "rain-flooding" },
    attente: "You will be told if rain, snow, thunderstorms, fog, wind, heat, ice or a Météo-France warning change the picture.", jour: "en-GB", h: m => heure(m, ":")
  },
  es: {
    pire: "El tiempo empeora", mieux: "El tiempo mejora", change: "El tiempo cambia", ok: "Alertas activadas",
    pluie: (a, b, h) => b < 0.3 ? `Lluvia: ya no se prevé (antes ${nb(a, "es")} mm).` : `Lluvia: ${nb(b, "es")} mm en lugar de ${nb(a, "es")}${h ? `, desde las ${h}` : ""}.`,
    vent: (a, b, h) => `Rachas: ${b} km/h en lugar de ${a}${h ? `, hacia las ${h}` : ""}.`,
    chaleur: (a, b, h) => b < 30 ? `Calor: la sensación baja a ${b} °C (antes ${a}).` : `Calor: sensación de ${b} °C en lugar de ${a}${h ? `, hacia las ${h}` : ""}.`,
    brume: (p, h) => p ? `Posible niebla${h ? ` hacia las ${h}` : ""}: lleva las luces.` : "Ya no se prevé niebla.",
    neige: (p, h) => p ? `Posible nieve${h ? ` hacia las ${h}` : ""}: calzada resbaladiza.` : "Ya no se prevé nieve.",
    gel: (a, b, h) => b > 0 ? `Frío en la cima: la sensación sube a ${b} °C (antes ${a}).` : `Frío: sensación de ${b} °C en lugar de ${a}${h ? `, hacia las ${h}` : ""}.`, sommet: z => ` (cima a ${z} m)`,
    eau: "Lluvia y nieve",
    orage: (p, h) => p ? `Posible tormenta${h ? ` hacia las ${h}` : ""}.` : "Ya no se prevé tormenta.",
    route: (r, h) => r === 2 ? `Riesgo de hielo${h ? ` hacia las ${h}` : ""}.` : r === 1 ? `Posible escarcha${h ? ` hacia las ${h}` : ""}.` : "Ya no hay riesgo de hielo ni escarcha.",
    etat: s => `${s.pluie < 0.3 ? "Seco" : `${nb(s.pluie, "es")} mm de ${s.neige >= PRESENT ? "lluvia y nieve" : "lluvia"}`}${s.orage >= PRESENT ? ", posible tormenta" : ""}${s.brume >= PRESENT ? ", posible niebla" : ""}, rachas ${s.rafale} km/h${s.chaud >= 30 ? `, sensación de ${s.chaud} °C` : ""}${s.neige >= PRESENT && s.pluie < 0.3 ? ", posible nieve" : ""}${s.gel <= 0 ? `, sensación de ${s.gel} °C en la cima` : ""}${s.route === 2 ? ", riesgo de hielo" : s.route === 1 ? ", posible escarcha" : ""}. Recibirás un aviso si cambia.`,
    vigi: (n, q, h, ou) => q ? `Aviso ${n}: ${q}${h ? ` hacia las ${h}` : ""}${ou ? ` (${ou})` : ""}.` : "Ya no hay aviso naranja ni rojo para la salida.", niveaux: ["naranja", "rojo"],
    risques: { 1: "viento fuerte", 2: "nieve-hielo", 3: "tormentas", 4: "niebla", 5: "ola de calor", 6: "frío extremo", 10: "lluvia", 11: "crecidas", 12: "crecidas", 13: "lluvia-inundación" },
    attente: "Recibirás un aviso si la lluvia, la nieve, la tormenta, la niebla, el viento, el calor, el hielo o los avisos de Météo-France cambian la situación.", jour: "es-ES", h: m => heure(m, ":")
  }
};
const nb = (x, l) => x.toLocaleString(l, { maximumFractionDigits: 1 });
const heure = (m, sep) => { m = ((m % 1440) + 1440) % 1440; return Math.floor(m / 60) + sep + String(m % 60).padStart(2, "0"); };
export const LANGUES = Object.keys(T);

function entete(s, L) {
  const d = new Date(s.jour + "T12:00Z").toLocaleDateString(L.jour, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  return `${s.titre} · ${d}, ${L.h(s.depart_min)}`;
}
const lien = s => "/analyse.html#sortie=" + s.id;

const phraseVigi = (L, e) => L.vigi(L.niveaux[e.vigi - 3], e.vigi >= 3 && L.risques[e.quoiVigi], e.tVigi != null && L.h(e.tVigi), e.ouVigi);

export function messageAlerte(s, avant, apres, chg) {
  const L = T[s.langue] || T.fr, pire = chg.some(c => c.pire), mieux = chg.some(c => !c.pire);
  const ordre = [...chg].sort((a, b) => b.pire - a.pire);
  // le cumul mélange pluie et neige fondue : le message le dit dès qu'il neige avant ou après
  const flocons = avant.neige >= PRESENT || apres.neige >= PRESENT, eau = t => flocons ? t.replace(/^[^\s:]+/, L.eau) : t;
  const ou = (t, z) => t != null && L.h(t) + (z != null ? L.sommet(z) : ""); // heure, et sommet s'il s'agit de lui
  const txt = ordre.map(c => c.quoi === "pluie" ? eau(L.pluie(avant.pluie, apres.pluie, apres.tPluie != null && L.h(apres.tPluie)))
    : c.quoi === "vent" ? L.vent(avant.rafale, apres.rafale, ou(apres.tRafale, apres.zRafale))
      : c.quoi === "gel" ? L.gel(avant.gel, apres.gel, ou(apres.tGel, apres.zGel))
      : c.quoi === "orage" ? L.orage(c.pire, ou(apres.tOrage, apres.zOrage))
      : c.quoi === "vigi" ? phraseVigi(L, apres)
      : c.quoi === "neige" ? L.neige(c.pire, ou(apres.tNeige, apres.zNeige))
      : c.quoi === "brume" ? L.brume(c.pire, apres.tBrume != null && L.h(apres.tBrume))
      : c.quoi === "chaleur" ? L.chaleur(avant.chaud, apres.chaud, apres.tChaud != null && L.h(apres.tChaud))
      : L.route(apres.route, ou(apres.tRoute, apres.zRoute)));
  return { titre: pire && mieux ? L.change : pire ? L.pire : L.mieux, corps: entete(s, L) + "\n" + txt.join(" "), url: lien(s), tag: "sortie-" + s.id };
}
export function messageAccueil(s, etat) {
  const L = T[s.langue] || T.fr;
  return { titre: L.ok, corps: entete(s, L) + "\n" + (etat ? (etat.vigi >= 3 ? phraseVigi(L, etat) + " " : "") + L.etat(etat) : L.attente), url: lien(s), tag: "sortie-" + s.id };
}

// Prochaine vérification : de plus en plus souvent à l'approche du départ.
export function prochaine(depart, t = Date.now()) {
  const h = (depart - t) / 36e5;
  return t + (h > 24 ? 180 : h > 6 ? 60 : 30) * 6e4;
}
// La nuit (22 h à 6 h, heure du parcours), on attend le matin, sauf départ dans moins de 4 h.
export function silence(s, t = Date.now()) {
  const depart = +new Date(s.depart), avant = (depart - t) / 6e4;
  if (avant < 240) return false;
  const m = (((s.depart_min - avant) % 1440) + 1440) % 1440;
  return m >= 1320 || m < 360;
}
