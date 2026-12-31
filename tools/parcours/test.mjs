// Boucle dans l'autre sens : chaque kilomètre doit garder la météo de l'endroit où l'on passe.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const ctx = vm.createContext({ window: {} });
vm.runInContext(readFileSync(new URL("../../js/parcours.js", import.meta.url), "utf8")
  + "\n;Object.assign(this,{prepare,rider,samplePoints,reverseRoute,reverseWeather,evaluate,wx});", ctx);

// boucle ronde d'environ 80 km ; au premier tiers du tracé : pluie et vent fort, ailleurs sec et calme
const N = 400, brut = Array.from({ length: N + 1 }, (_, i) => {
  const a = i / N * 2 * Math.PI; return { lat: 48.85 + 0.115 * Math.sin(a), lon: 2.79 + 0.174 * (1 - Math.cos(a)), ele: 100 };
});
const r = ctx.prepare(brut), C = v => Array(48).fill(v);
const meteo = p => { const w = p.lat > 48.9; return { h: { temperature_2m: C(12), apparent_temperature: C(12), precipitation: C(w ? 2 : 0),
  weather_code: C(w ? 61 : 1), wind_speed_10m: C(w ? 35 : 5), wind_direction_10m: C(270), wind_gusts_10m: C(w ? 60 : 10) }, road: null }; };
const prevision = x => Array.from(ctx.samplePoints(x), i => ({ idx: i, d: x.pts[i].d, ...meteo(x.pts[i]) }));
const M = ctx.rider(25, 80), sun = { rise: 360, set: 1260 }, W = prevision(r), inv = ctx.reverseRoute(r);

test("la météo lue dans l'autre sens est celle du lieu", () => {
  const R = ctx.reverseWeather(W, r.total);
  for (const p of inv.pts) assert.equal(ctx.wx(R, p.d, 600).ws, ctx.wx(W, r.total - p.d, 600).ws);
});
test("comparer les sens annonce le même résultat que l'analyse de la boucle retournée", () => {
  const annonce = ctx.evaluate(inv, M, 15, ctx.reverseWeather(W, r.total), 540, sun), vrai = ctx.evaluate(inv, M, 15, prevision(inv), 540, sun);
  for (const k of ["dur", "rain", "fk", "gustMax"]) assert.ok(Math.abs(annonce[k] - vrai[k]) <= 1e-6 * Math.max(1, Math.abs(vrai[k])), `${k} : ${annonce[k]} au lieu de ${vrai[k]}`);
  const faux = ctx.evaluate(inv, M, 15, W, 540, sun);
  assert.ok(Math.abs(faux.rain - vrai.rain) > 0.2 || Math.abs(faux.dur - vrai.dur) > 2, "l'essai doit distinguer l'ancienne erreur");
});

test("neige : comptée à part de la pluie, et elle pèse sur la note", () => {
  const avec = n => W.map(w => ({ ...w, h: { ...w.h, neige: C(n) } })), a = ctx.evaluate(r, M, 15, avec(false), 540, sun), b = ctx.evaluate(r, M, 15, avec(true), 540, sun);
  assert.equal(a.neige, 0); assert.equal(b.neige, b.wet); assert.ok(Math.abs(b.neigeMm - b.rain) < 1e-9); assert.ok(b.tNeige >= 540);
  assert.equal(a.rain, b.rain); assert.ok(b.score > a.score + 3);
  assert.equal(ctx.evaluate(r, M, 15, W, 540, sun).neige, 0); // prévision sans le détail de la neige
});

// Montagne : une montée de 20 km de 500 à 2 500 m, deux points de prévision seulement, l'un en bas, l'autre en haut
const mont = ctx.prepare(Array.from({ length: 201 }, (_, i) => ({ lat: 45 + i * 0.1 / 111.195, lon: 6, ele: 500 + 10 * i })));
const Z = d => mont.pts[Math.min(mont.pts.length - 1, Math.round(d / 100))].ele;
const point = (d, t, x = {}) => ({ d, z: Z, alt: Z(d), off: 0, road: C(null), h: { temperature_2m: C(t), apparent_temperature: C(t - 3), precipitation: C(1), weather_code: C(61), wind_speed_10m: C(10), wind_direction_10m: C(0), wind_gusts_10m: C(20), neige: C(false) }, ...x });
test("montagne : la température suit l'altitude du passage", () => {
  const w = ctx.wx([point(0, 10)], 10000, 600); assert.ok(Math.abs(w.temp - 3.5) < 0.1, w.temp); assert.ok(Math.abs(w.app - 0.5) < 0.1);
  // entre deux points : on garde le gradient réel mesuré par les deux (ici une inversion, moins froid en haut que prévu)
  const m = ctx.wx([point(0, 10), point(20000, 3)], 10000, 600); assert.ok(Math.abs(m.temp - 6.5) < 0.1, m.temp);
  assert.equal(ctx.wx([{ ...point(0, 10), z: null }], 10000, 600).temp, 10); // GPX sans altitude : rien ne change
});
test("montagne : la pluie devient neige en haut, et la neige redevient pluie en bas", () => {
  assert.equal(ctx.wx([point(0, 5)], 1000, 600).neige, false); assert.equal(ctx.wx([point(0, 5)], 15000, 600).neige, true);
  const haut = point(20000, -2); haut.h.neige = C(true); assert.equal(ctx.wx([haut], 19000, 600).neige, true); assert.equal(ctx.wx([haut], 2000, 600).neige, false);
});
test("montagne : même météo au même endroit dans l'autre sens", () => {
  const W = [point(0, 10), point(20000, 3)], R = ctx.reverseWeather(W, mont.total);
  for (const d of [0, 3000, 10000, 17000]) assert.ok(Math.abs(ctx.wx(R, mont.total - d, 600).temp - ctx.wx(W, d, 600).temp) < 1e-6);
});
test("montagne : verglas en altitude quand la vallée est seulement mouillée", () => {
  const c = vm.createContext({ window: {} }); vm.runInContext(readFileSync(new URL("../../js/chaussee.js", import.meta.url), "utf8") + ";this.Chaussee=window.Chaussee;", c);
  vm.runInContext(readFileSync(new URL("../../js/parcours.js", import.meta.url), "utf8") + ";this.wx=wx;", c);
  const p = point(0, 6), brut = { ...p.h, dew_point_2m: C(5), relative_humidity_2m: C(93), is_day: C(1) }; p.brut = brut; p.road = p.h.temperature_2m.map((_, i) => c.Chaussee.etat(brut, i));
  assert.equal(c.wx([p], 1000, 720).road.k, "mouillee"); assert.equal(c.wx([p], 15000, 720).road.k, "verglas");
});
