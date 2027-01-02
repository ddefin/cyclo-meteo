// Prévision de Météo-France croisée avec ICON et ECMWF.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const demandes = [], ctx = vm.createContext({ window: {}, URL, AbortController, setTimeout, clearTimeout, fetch: async u => { demandes.push(new URL(u)); return { ok: true, json: async () => ({ hourly: { time: ["x"], cape_icon_seamless: [1], cape_ecmwf_ifs: [2], cape_ecmwf_aifs025_single: [3] } }) }; } });
vm.runInContext(readFileSync(new URL("../../js/modeles.js", import.meta.url), "utf8"), ctx);
const M = ctx.window.Modeles, T = ["2027-01-02T10:00", "2027-01-02T11:00"], pres = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} au lieu de ${b}`);
const un = (x = {}) => ({ time: T, ...Object.fromEntries(Object.entries({ temperature_2m: 10, apparent_temperature: 8, precipitation: 0, weather_code: 1, wind_speed_10m: 20, wind_direction_10m: 0, wind_gusts_10m: 40, ...x }).map(([k, v]) => [k, [v, v]])) });
const c = (a, b, p) => { const o = M.croiser(un(a), { icon: un(b) }, p); return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v[0]])); };

test("moyennes, poids, vent et direction", () => {
  const o = c({ temperature_2m: 10, precipitation: 1 }, { temperature_2m: 13, precipitation: 2, wind_speed_10m: 10, wind_gusts_10m: 30 }, 2 / 3);
  pres(o.temperature_2m, 12); pres(o.precipitation, 1.67); pres(o.wind_speed_10m, 15 * 1.05); pres(o.wind_gusts_10m, 35 * 1.05);
  pres(c({ wind_direction_10m: 350 }, { wind_direction_10m: 10 }).wind_direction_10m % 360, 0, 1e-6); pres(c({ wind_direction_10m: 80 }, { wind_direction_10m: 100 }).wind_direction_10m, 90);
  assert.equal(c({ wind_direction_10m: 90 }, { wind_direction_10m: 270 }).wind_direction_10m, 90); // vents opposés : celui de Météo-France
});
test("un modèle muet, ou d'autres heures : on garde l'autre, sans moyenne", () => {
  const o = c({ temperature_2m: null, dew_point_2m: 9 }, { temperature_2m: 4, wind_speed_10m: null }); assert.equal(o.temperature_2m, 4); assert.equal(o.wind_speed_10m, 20); assert.equal(o.dew_point_2m, 4);
  const h = un(); assert.equal(M.croiser(h, null), h); assert.equal(M.croiser(h, { icon: { ...un(), time: ["2027-01-01T10:00"] } }), h);
});
test("le temps affiché suit la pluie retenue", () => {
  const t = (a, b) => c({ weather_code: a[0], precipitation: a[1] }, { weather_code: b[0], precipitation: b[1] }).weather_code;
  assert.equal(t([3, 0], [61, 1]), 61); assert.equal(t([73, 1], [61, 1]), 73); assert.equal(t([61, 0.1], [2, 0]), 2);
  assert.equal(t([1, 0], [95, 2]), 95); assert.equal(t([95, 2], [1, 0]), 95); assert.equal(t([1, 0], [45, 0]), 45); assert.equal(t([51, 0.4], [45, 0]), 51);
});
test("météo du moment : ICON interpolé, pluie et temps de Météo-France", () => {
  const b = un({ precipitation: 3, weather_code: 63 }); b.temperature_2m = [10, 14];
  const a = { time: "2027-01-02T10:30", temperature_2m: 10, wind_speed_10m: 20, wind_direction_10m: 0, wind_gusts_10m: 40, precipitation: 0, weather_code: 1 }, o = M.actuel(a, { icon: b });
  assert.equal(o.temperature_2m, 11); pres(o.wind_speed_10m, 21); assert.equal(o.precipitation, 0); assert.equal(o.weather_code, 1); assert.equal(M.actuel(a, { icon: { time: [] } }), a); assert.equal(M.actuel(a, null), a);
});
test("même demande, dans ICON et ECMWF", async () => {
  const [r] = await M.autres("https://api.open-meteo.com/v1/forecast?latitude=48&longitude=2&current=is_day&daily=sunrise&hourly=visibility&past_days=1&models=meteofrance_seamless", { forecast_days: "7" }); assert.equal(r.icon.cape[0], 1); assert.equal(r.ifs.cape[0], 2);
  const q = demandes[0].searchParams; assert.equal(q.get("models"), "icon_seamless,ecmwf_ifs"); assert.equal(q.get("forecast_days"), "7"); assert.ok(!q.has("current") && !q.has("daily")); assert.equal(q.get("past_days"), "1"); assert.match(q.get("hourly"), /wind_gusts_10m/); assert.ok(!("aifs" in r));
  const [l] = await M.autres("https://api.open-meteo.com/v1/forecast?latitude=48&longitude=2", {}, true); assert.equal(demandes[1].searchParams.get("models"), "icon_seamless,ecmwf_ifs,ecmwf_aifs025_single"); assert.equal(l.aifs.cape[0], 3);
});
test("de 4 à 6 jours : ICON, ECMWF et son modèle à intelligence artificielle, un tiers chacun ; absent, comme à deux", () => {
  const l = (x, loin = true) => Object.fromEntries(Object.entries(M.croiser(un({ temperature_2m: 99 }), { icon: un({ temperature_2m: 12 }), ifs: un({ temperature_2m: 15 }), aifs: un(x) }, 1 / 2, loin)).map(([k, v]) => [k, v[0]]));
  const a = l({ temperature_2m: 18, wind_gusts_10m: null, precipitation: 3, weather_code: 63 }); pres(a.temperature_2m, 15); pres(a.wind_gusts_10m, 42); pres(a.precipitation, 1); assert.equal(a.weather_code, 63);
  pres(l({ temperature_2m: null }).temperature_2m, 13.5); pres(l({ temperature_2m: 500 }, false).temperature_2m, 47.4);
});
const trois = (a, b, e, loin, p) => Object.fromEntries(Object.entries(M.croiser(un(a), { icon: un(b), ifs: un(e) }, p, loin)).map(([k, v]) => [k, v[1]]));
test("ECMWF : un cinquième jusqu'à 3 jours, la moitié ensuite si son second modèle manque, sans Météo-France ni le modèle de base", () => {
  const o = trois({ temperature_2m: 10, precipitation: 1, wind_speed_10m: 10 }, { temperature_2m: 12, precipitation: 2, wind_speed_10m: 20 }, { temperature_2m: 16, precipitation: 4, wind_speed_10m: 25 });
  pres(o.temperature_2m, 12); pres(o.precipitation, 2); pres(o.wind_speed_10m, 17 * 1.05);
  pres(trois({ temperature_2m: 10 }, { temperature_2m: 13 }, { temperature_2m: 20 }, false, 2 / 3).temperature_2m, 13.6);
  const l = trois({ temperature_2m: 99, weather_code: 95 }, { temperature_2m: 12, weather_code: 3 }, { temperature_2m: 16, weather_code: 61, precipitation: 2 }, true); pres(l.temperature_2m, 14); assert.equal(l.weather_code, 61); assert.equal(l.precipitation, 1);
  pres(trois({ temperature_2m: 10 }, { temperature_2m: 12 }, { temperature_2m: null }).temperature_2m, 11); // ECMWF muet : comme à deux
  assert.equal(trois({}, {}, { precipitation: 3, weather_code: 63 }).weather_code, 63); // pluie venue d'ECMWF seul
});
test("orage : air instable dans les 4 dernières heures et pluie, pas l'un sans l'autre", () => {
  const T6 = Array.from({ length: 6 }, (_, i) => `2027-07-02T1${i}:00`), h = (cape, eau) => ({ time: T6, precipitation: T6.map(() => eau), weather_code: T6.map(() => eau ? 61 : 1), cape: T6.map((_, i) => i ? 0 : cape) });
  const w = (c, e, p) => M.croiser(h(c, p), { icon: h(e, p), ifs: h(0, p) }).weather_code;
  assert.deepEqual([...w(500, 0, 1)], [95, 95, 95, 95, 61, 61]); assert.deepEqual([...w(0, 400, 1)].slice(0, 1), [95]);
  assert.ok(w(500, 500, 0).every(c => c === 1)); assert.ok(w(399, 300, 1).every(c => c === 61));
});
test("journées tirées des heures, seulement si elles sont complètes", () => {
  const time = Array.from({ length: 48 }, (_, i) => `2027-01-0${2 + (i >= 24)}T${String(i % 24).padStart(2, "0")}:00`), f = g => time.map((_, i) => g(i));
  const h = { time, temperature_2m: f(i => i % 24), apparent_temperature: f(i => i % 24 - 2), precipitation: f(i => i % 24 === 5 ? 1.24 : 0), weather_code: f(i => i % 24 === 5 ? 61 : 2), wind_speed_10m: f(() => 20), wind_gusts_10m: f(i => i), wind_direction_10m: f(i => i === 40 ? null : i % 2 ? 350 : 10) };
  const J = M.jours(h), j = J["2027-01-02"]; assert.deepEqual(Object.keys(J), ["2027-01-02"]); assert.equal(j.temperature_2m_max, 23); assert.equal(j.temperature_2m_min, 0); assert.equal(j.apparent_temperature_max, 21);
  assert.equal(j.precipitation_sum, 1.2); assert.equal(j.weather_code, 61); assert.equal(j.wind_gusts_10m_max, 23); pres(Math.min(j.wind_direction_10m_dominant, 360 - j.wind_direction_10m_dominant), 0, 1e-6);
});
