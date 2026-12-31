// Cols et sommets : repérage, vent en altitude, ressenti en descente, alertes.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const lire = f => readFileSync(new URL("../../js/" + f, import.meta.url), "utf8");
const ctx = vm.createContext({ window: {}, URL });
vm.runInContext(lire("parcours.js") + "\n;Object.assign(this,{prepare,rider,timeline,PHY,reverseRoute});", ctx);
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
test("vent en altitude : premier niveau au-dessus du sommet, jamais un niveau sous le relief", () => {
  const m = M.lireA(galibier, 0, 2642); assert.equal(m.haut.ws, 50.5); assert.equal(m.haut.alt, 2854); assert.ok(m.neige);
  assert.equal(M.lireA(galibier, 30, 2642).temp, -3.95);
  const { geopotential_height_700hPa, geopotential_height_650hPa, ...sans } = galibier;
  assert.equal(M.lireA(sans, 0, 2642).haut, null); // niveaux absents : on n'affiche rien
  assert.equal(M.lireA({ ...galibier, temperature_2m: [null, null, null] }, 0, 2642), null);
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
  const m = x => ({ app: 10, gust: 20, neige: false, orage: false, haut: { ws: 20 }, ...x }), t = (x, d) => [...M.alertes(m(x), d)].map(a => a.t);
  assert.deepEqual(t({}, { res: 6 }), []); assert.deepEqual(t({}, { res: -1 }), ["froid"]); assert.deepEqual(t({}, { res: -12 }), ["très froid"]);
  assert.deepEqual(t({ haut: { ws: 67 } }, null), ["vent fort"]); assert.deepEqual(t({ gust: 75 }, null), ["vent très fort"]); assert.deepEqual(t({ neige: true, haut: null }, null), ["neige"]);
});
