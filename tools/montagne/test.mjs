// Cols et sommets : repérage, vent en altitude, ressenti en descente, alertes.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const lire = f => readFileSync(new URL("../../js/" + f, import.meta.url), "utf8");
const ctx = vm.createContext({ window: {}, URL });
vm.runInContext(lire("parcours.js") + "\n;Object.assign(this,{prepare,rider,timeline,PHY,reverseRoute});", ctx);
vm.runInContext(lire("modeles.js") + "\n;this.Modeles=window.Modeles;", ctx);
vm.runInContext(lire("montagne.js"), ctx);
const M = ctx.window.Montagne;

// tracé vers le nord : [km, altitude] reliés en ligne droite
const trace = L => { const p = [];
  for (let k = 1; k < L.length; k++) for (let x = L[k - 1][0]; x < L[k][0]; x += 0.1) p.push({ lat: 45 + x / 111.195, lon: 6, ele: L[k - 1][1] + (L[k][1] - L[k - 1][1]) * (x - L[k - 1][0]) / (L[k][0] - L[k - 1][0]) });
  const z = L.at(-1); p.push({ lat: 45 + z[0] / 111.195, lon: 6, ele: z[1] }); return ctx.prepare(p); };
const env = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} au lieu de ${b} (± ${e})`);

test("repère les cols, pas les replats ni les petites bosses", () => {
  // un col avec un replat descendant de 40 m, puis un second, puis une bosse de 100 m
  const S = M.sommets(trace([[0, 700], [10, 1300], [11, 1260], [20, 2000], [32, 900], [40, 1500], [50, 800], [52, 900], [55, 780]]));
  assert.equal(S.length, 2);
  env(S[0].ele, 2000, 25); env(S[0].d, 20000, 200); env(S[0].gain, 1300, 30);
  env(S[1].ele, 1500, 20); env(S[1].d, 40000, 200);
});
test("arrivée au sommet, départ d'un sommet, plaine, tracé sans altitude", () => {
  const S = M.sommets(trace([[0, 500], [15, 1900]])); assert.equal(S.length, 1); assert.equal(S[0].i, S[0].fin);
  assert.equal(M.sommets(trace([[0, 1900], [15, 500]])).length, 0);
  assert.equal(M.sommets(trace([[0, 100], [5, 350], [10, 100]])).length, 0); // 250 m de montée, mais à 350 m d'altitude
  assert.equal(M.sommets({ hasEle: false, pts: [] }).length, 0);
});
test("mêmes sommets dans l'autre sens", () => {
  const r = trace([[0, 700], [20, 2000], [32, 900], [40, 1500], [50, 700]]);
  const a = M.sommets(r).map(s => Math.round(r.total - s.d)).reverse(), b = M.sommets(ctx.reverseRoute(r)).map(s => Math.round(s.d));
  assert.deepEqual([...a], [...b]);
});
test("les plus hauts d'abord quand il y en a trop, dans l'ordre de passage", () => {
  const L = [[0, 700]]; for (let k = 0; k < 13; k++) L.push([10 * k + 5, 1000 + k * 50], [10 * k + 10, 700]);
  const S = M.sommets(trace(L)), G = M.garder(S);
  assert.equal(S.length, 13); assert.equal(G.length, M.MAX); assert.ok(G.every((s, k) => !k || s.d > G[k - 1].d)); assert.ok(G[0].ele > 1100);
});

// vraie réponse d'Open-Meteo (Galibier et Ventoux, 2 janvier 2027, 10 h à 12 h), réduite
const galibier = { time: ["2027-01-02T10:00", "2027-01-02T11:00", "2027-01-02T12:00"], temperature_2m: [-4, -3.9, -4.5], apparent_temperature: [-7.4, -7.4, -8.6],
  wind_speed_10m: [4.3, 4.7, 8.9], wind_direction_10m: [180, 180, 180], wind_gusts_10m: [14, 13, 34.9], weather_code: [75, 75, 75], precipitation: [1.9, 2.05, 1.25],
  geopotential_height_800hPa: [1797, 1795, 1792], wind_speed_800hPa: [16.9, 12.8, 14.6], geopotential_height_750hPa: [2311, 2309.75, 2306], wind_speed_750hPa: [17.5, 13.3, 14.7],
  geopotential_height_700hPa: [2854, 2852.75, 2849], wind_speed_700hPa: [50.5, 43.8, 48.8], geopotential_height_650hPa: [3431, 3429.75, 3424], wind_speed_650hPa: [66, 69, 75.2] };
const mf = "meteofrance_seamless", noms = [mf, "icon_seamless"], deux = (a, b) => Object.fromEntries([["time", a.time], ...Object.keys(a).filter(k => k !== "time").flatMap(k => [[k + "_" + mf, a[k]], [k + "_icon_seamless", (b[k] || a[k])]])]);
test("vent au sommet : vent libre interpolé à son altitude, ou vent à 10 m s'il est plus fort", () => {
  const m = M.lireA([galibier], 0, 2642); const libre = 17.5 + (50.5 - 17.5) * (2642 - 2311) / (2854 - 2311); env(m.ws, 4.3 + 0.8 * (libre - 4.3), 0.01); env(m.gust, 1.5 * libre, 0.01); assert.ok(m.neige);
  assert.equal(m.app, M.refroidi(-4, m.ws)); assert.ok(m.app < -7.4);
  const C = v => [v, v, v], fort = M.lireA([{ ...galibier, wind_speed_10m: C(60), wind_gusts_10m: C(110) }], 0, 2642); assert.equal(fort.ws, 60); assert.equal(fort.gust, 110); assert.ok(fort.app < -7.4);
  const sans = Object.fromEntries(Object.entries(galibier).filter(([k]) => !k.includes("hPa"))); assert.equal(M.lireA([sans], 0, 2642).ws, 4.3); assert.equal(M.lireA([sans], 0, 2642).app, -7.4);
  assert.equal(M.lireA([{ ...galibier, temperature_2m: [null, null, null] }], 0, 2642), null);
});
test("deux modèles : températures moyennées, un modèle muet est ignoré", () => {
  const C = v => [v, v, v], H = M.parModele(deux(galibier, { temperature_2m: C(-8), wind_gusts_10m: C(120) }), noms);
  assert.equal(H.length, 2); const m = M.lireA(H, 0, 2642); assert.equal(m.temp, -6);
  // rafales d'ICON bornées à 1,2 fois celles de Météo-France ou 1,5 fois le vent
  env(m.gust, 1.2 * M.lireA([galibier], 0, 2642).gust, 1e-9);
  const g = (a, b) => M.lireA(M.parModele(deux({ ...galibier, wind_gusts_10m: C(a) }, { wind_gusts_10m: C(b) }), noms), 0, 2642).gust;
  env(g(100, 144), 120, 1e-9); assert.equal(g(100, 110), 110); assert.equal(g(100, 60), 100);
  assert.equal(M.lireA(M.parModele(deux(galibier, { temperature_2m: C(null) }), noms), 0, 2642).temp, -4);
  assert.equal(M.parModele(galibier, ["best_match"]).length, 1);
});
test("niveaux demandés : ils encadrent le sommet", () => {
  assert.ok([700, 750].every(n => M.niveaux([{ ele: 2642 }]).includes(n)));
  for (let z = 600; z <= 4500; z += 50) assert.ok(M.niveaux([{ ele: z }]).some(n => [850, 700, 500].includes(n)), z + " m");
});
test("ressenti : refroidissement éolien, jamais plus chaud que l'air", () => {
  env(M.refroidi(5, 50), -1.3, 0.1); env(M.refroidi(-10, 30), -19.5, 0.2);
  for (let t = -20; t <= 35; t++) for (let v = 0; v <= 90; v += 10) assert.ok(M.refroidi(t, v) <= t + 1e-9);
});
test("descente : plus froid qu'à l'arrêt, et le vent de face refroidit davantage", () => {
  const r = trace([[0, 700], [20, 2000], [35, 900]]), T = ctx.timeline(r, ctx.rider(25, 85), 0, null, 0).T, s = M.sommets(r)[0];
  const m = wd => ({ temp: 5, app: 2, ws: 30, wd }), face = M.descente(r, T, s, m(0)), dos = M.descente(r, T, s, m(180));
  assert.ok(face.res < dos.res && dos.res <= 2, `${face.res} / ${dos.res}`); assert.ok(face.v > 30 && face.v <= 55.1, face.v);
  const h = trace([[0, 700], [20, 2000]]); assert.equal(M.descente(h, ctx.timeline(h, ctx.rider(25, 85), 0, null, 0).T, M.sommets(h)[0], m(0)), null);
});
test("alertes", () => {
  const m = x => ({ app: 10, gust: 20, neige: false, orage: false, ...x }), t = (x, d) => [...M.alertes(m(x), d)].map(a => a.t);
  assert.deepEqual(t({}, { res: 6 }), []); assert.deepEqual(t({}, { res: -1 }), ["froid"]); assert.deepEqual(t({}, { res: -12 }), ["très froid"]);
  assert.deepEqual(t({ gust: 55 }, null), ["vent fort"]); assert.deepEqual(t({ gust: 75 }, null), ["vent très fort"]); assert.deepEqual(t({ neige: true }, null), ["neige"]);
});
test("poids d'ICON, pluie moyenne, orage dans un seul modèle", () => {
  const C = v => [v, v, v], H = M.parModele(deux({ ...galibier, precipitation: C(0) }, { temperature_2m: C(-10), precipitation: C(2), weather_code: C(95) }), noms);
  env(M.lireA(H, 0, 2642, 2 / 3).temp, -8, 1e-9);
  assert.equal(M.lireA(H, 0, 2642).eau, 1); env(M.lireA(H, 0, 2642, 2 / 3).eau, 4 / 3, 1e-9);
  assert.ok(M.lireA(H, 0, 2642).orage);
  // Météo-France absent : ICON seul, sans changer d'échelle
  assert.equal(M.lireA(M.parModele(deux({ ...galibier, temperature_2m: C(null) }, { temperature_2m: C(-10) }), noms), 0, 2642, 2 / 3).temp, -10);
});
test("ECMWF en France : un cinquième de la pluie, moitié de tout de 4 à 6 jours, et orage par l'air instable", () => {
  const C = v => [v, v, v], G = (t, eau, cape = 0) => ({ ...galibier, temperature_2m: C(t), precipitation: C(eau), cape: C(cape), weather_code: C(61) });
  const m = M.lireA([G(-4, 0), G(-6, 1), G(-20, 5)], 0, 2642); assert.equal(m.temp, -5); env(m.eau, 1.4, 1e-9); assert.ok(!m.orage);
  const l = M.lireA([G(-4, 0), null, G(-8, 3)], 0, 2642); assert.equal(l.temp, -6); assert.equal(l.eau, 1.5); assert.equal(l.ws, M.lireA([galibier], 0, 2642).ws);
  assert.ok(M.lireA([G(5, 1, 450), G(5, 1), G(5, 1)], 0, 2642).orage); assert.ok(!M.lireA([G(5, 0, 450), G(5, 0), G(5, 0)], 0, 2642).orage);
  assert.ok(!M.lireA([G(5, 1, 450), G(5, 1)], 0, 2642).orage); // à l'étranger, règle non mesurée
  const H = M.parModele({ time: ["x"], cape_icon_seamless: [1], cape_ecmwf_ifs: [2] }, ["icon_seamless", "ecmwf_ifs"]); assert.equal(H[0].cape[0], 1); assert.equal(H[1], null); assert.equal(H[2].cape[0], 2);
});
test("neige : dès 1 °C au sommet s'il pleut, au-dessus si un modèle l'annonce, jamais par temps sec ou doux", () => {
  const C = v => [v, v, v], n = (t, eau, a, b) => M.lireA(M.parModele(deux({ ...galibier, temperature_2m: C(t), precipitation: C(eau), weather_code: C(a) }, { weather_code: C(b) }), noms), 0, 2642).neige;
  assert.ok(n(1, 1, 61, 61)); assert.ok(!n(2, 1, 61, 61)); assert.ok(n(2, 1, 61, 71)); assert.ok(n(2, 1, 85, 61)); assert.ok(!n(5, 1, 61, 71)); assert.ok(!n(-3, 0, 3, 3));
});
test("zone et poids par massif", () => {
  const f = vm.runInContext("({deuxModeles,partIcon,isoDay})", ctx), j = n => { const d = new Date(); d.setDate(d.getDate() + n); return f.isoDay(d); };
  const L = { stelvio: [46.53, 10.45, 2 / 3], pordoi: [46.49, 11.81, 2 / 3], galibier: [45.06, 6.41, 2 / 3], etna: [37.7, 15.0, 1 / 2], blockhaus: [42.15, 14.11, 1 / 2], veleta: [37.06, -3.37, 1 / 2], angliru: [43.22, -5.94, 1 / 2], tourmalet: [42.91, 0.15, 1 / 2], estrela: [40.32, -7.61, 1 / 2] };
  for (const [n, [lat, lon, w]] of Object.entries(L)) { assert.ok(f.deuxModeles([{ lat, lon }], j(3)), n); assert.equal(f.partIcon({ lat, lon }), w, n); }
  assert.ok(!f.deuxModeles([{ lat: 46.5, lon: 10.4 }], j(4)));
  assert.ok(!f.deuxModeles([{ lat: 46.5, lon: 10.4 }, { lat: 28.2, lon: -16.6 }], j(1))); // Teide
});
