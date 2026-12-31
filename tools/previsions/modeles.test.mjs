// Prévision de Météo-France croisée avec ICON.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const demandes = [], ctx = vm.createContext({ window: {}, URL, AbortController, setTimeout, clearTimeout, fetch: async u => { demandes.push(new URL(u)); return { ok: true, json: async () => ({ hourly: { time: ["x"] } }) }; } });
vm.runInContext(readFileSync(new URL("../../js/modeles.js", import.meta.url), "utf8"), ctx);
const M = ctx.window.Modeles, T = ["2027-01-02T10:00", "2027-01-02T11:00"], pres = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} au lieu de ${b}`);
const un = (x = {}) => ({ time: T, ...Object.fromEntries(Object.entries({ temperature_2m: 10, apparent_temperature: 8, precipitation: 0, weather_code: 1, wind_speed_10m: 20, wind_direction_10m: 0, wind_gusts_10m: 40, ...x }).map(([k, v]) => [k, [v, v]])) });
const c = (a, b, p) => { const o = M.croiser(un(a), un(b), p); return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v[0]])); };

test("moyennes, poids, vent et direction", () => {
  const o = c({ temperature_2m: 10, precipitation: 1 }, { temperature_2m: 13, precipitation: 2, wind_speed_10m: 10, wind_gusts_10m: 30 }, 2 / 3);
  pres(o.temperature_2m, 12); pres(o.precipitation, 1.67); pres(o.wind_speed_10m, 15 * 1.05); assert.equal(o.wind_gusts_10m, 35);
  pres(c({ wind_direction_10m: 350 }, { wind_direction_10m: 10 }).wind_direction_10m % 360, 0, 1e-6); pres(c({ wind_direction_10m: 80 }, { wind_direction_10m: 100 }).wind_direction_10m, 90);
  assert.equal(c({ wind_direction_10m: 90 }, { wind_direction_10m: 270 }).wind_direction_10m, 90); // vents opposés : celui de Météo-France
});
test("un modèle muet, ou d'autres heures : on garde l'autre, sans moyenne", () => {
  const o = c({ temperature_2m: null, dew_point_2m: 9 }, { temperature_2m: 4, wind_speed_10m: null }); assert.equal(o.temperature_2m, 4); assert.equal(o.wind_speed_10m, 20); assert.equal(o.dew_point_2m, 4);
  const h = un(); assert.equal(M.croiser(h, null), h); assert.equal(M.croiser(h, { ...un(), time: ["2027-01-01T10:00"] }), h);
});
test("le temps affiché suit la pluie retenue", () => {
  const t = (a, b) => c({ weather_code: a[0], precipitation: a[1] }, { weather_code: b[0], precipitation: b[1] }).weather_code;
  assert.equal(t([3, 0], [61, 1]), 61); assert.equal(t([73, 1], [61, 1]), 73); assert.equal(t([61, 0.1], [2, 0]), 2);
  assert.equal(t([1, 0], [95, 2]), 95); assert.equal(t([95, 2], [1, 0]), 95); assert.equal(t([1, 0], [45, 0]), 45); assert.equal(t([51, 0.4], [45, 0]), 51);
});
test("météo du moment : ICON interpolé, pluie et temps de Météo-France", () => {
  const b = un({ precipitation: 3, weather_code: 63 }); b.temperature_2m = [10, 14];
  const a = { time: "2027-01-02T10:30", temperature_2m: 10, wind_speed_10m: 20, wind_direction_10m: 0, wind_gusts_10m: 40, precipitation: 0, weather_code: 1 }, o = M.actuel(a, b);
  assert.equal(o.temperature_2m, 11); pres(o.wind_speed_10m, 21); assert.equal(o.precipitation, 0); assert.equal(o.weather_code, 1); assert.equal(M.actuel(a, { time: [] }), a);
});
test("même demande, dans ICON seul", async () => {
  await M.icon("https://api.open-meteo.com/v1/forecast?latitude=48&longitude=2&current=is_day&daily=sunrise&hourly=visibility&past_days=1&models=meteofrance_seamless");
  const q = demandes[0].searchParams; assert.equal(q.get("models"), "icon_seamless"); assert.ok(!q.has("current") && !q.has("daily")); assert.equal(q.get("past_days"), "1"); assert.match(q.get("hourly"), /wind_gusts_10m/);
});
