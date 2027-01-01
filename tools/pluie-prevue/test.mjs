// node tools/pluie-prevue/test.mjs            calculs seuls
// node tools/pluie-prevue/test.mjs --reseau   lit aussi le dernier calcul en ligne
import assert from "node:assert/strict";
import { build } from "esbuild";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
// même source que le site, avec le décodeur de Node
const r = await build({ entryPoints: ["src/pluie-prevue.js"], bundle: true, format: "esm", platform: "node", write: false, external: ["@openmeteo/*"] });
const f = join("node_modules", ".pluie-prevue-test.mjs"); writeFileSync(f, r.outputFiles[0].text);
const M = await import("../../" + f);

const H = 36e5, ref = Date.parse("2027-01-01T09:00Z");
const j = { reference_time: "2027-01-01T09:00:00Z", valid_times: Array.from({ length: 25 }, (_, i) => new Date(ref + i * H / 4).toISOString().slice(0, 16) + "Z") };
let p = M.lirePassage(j, ref + H, ref + H);
assert.equal(p.temps.length, 20); assert.equal(p.temps[0], ref + 1.25 * H);
assert.ok(p.url(p.temps[0]).endsWith("/2027/01/01/0900Z/2027-01-01T1015.om"));
assert.equal(M.lirePassage(j, 0, ref + H).temps[0], ref + H / 4, "la première image, sans pluie, est écartée");
assert.equal(M.lirePassage(j, ref, ref + 5.5 * H), null, "moins d'une heure devant soi : rien à montrer");

assert.equal(M.morceau(40, -75, 41, -73), null, "New York");
const m = M.morceau(48, 2, 49, 3); assert.ok(m.i0 <= 1050 && m.i1 > 1150 && m.j0 <= 1400 && m.j1 > 1500);

// une maille mouillée : le voile couvre 10 km autour, pas plus, et seulement dans l'heure
const ny = m.i1 - m.i0, nx = m.j1 - m.j0, q = Array.from({ length: 8 }, () => ({ q: new Uint8Array(ny * nx), f: new Uint8Array(ny * nx) }));
q[4].q[50 * nx + 50] = 2; q[4].q[0] = 255;
const z = M.possible(q, 4, m);
assert.equal(z[50 * nx + 50], 1); assert.equal(z[59 * nx + 50], 1); assert.equal(z[60 * nx + 50], 0); assert.equal(z[50 * nx + 64], 1); assert.equal(z[50 * nx + 65], 0);
assert.equal(z[0], 0, "donnée absente : pas de voile");
assert.ok(M.possible(q, 2, m).some(x => x)); assert.ok(!M.possible(q, 1, m).some(x => x)); assert.ok(M.possible(q, 5, m).some(x => x)); assert.ok(!M.possible(q, 6, m).some(x => x));

// couleurs du radar → intensité : 20 dBZ, 35 dBZ, écho faible (12 dBZ), neige à 20 dBZ, rien
const px = new Uint8ClampedArray([0, 163, 224, 255, 255, 238, 0, 255, 214, 200, 143, 170, 127, 191, 255, 255, 0, 0, 0, 0, 0, 163, 224, 255, 0, 163, 224, 255, 0, 163, 224, 255, 1, 162, 224, 255]);
const v = new Uint8Array(9), n = new Uint8Array(9); M.decoder(px, v, n, 3, 0, 0, 3);
assert.deepEqual([...v], [40, 70, 24, 40, 0, 40, 40, 40, 40]); assert.deepEqual([...n], [0, 0, 0, 255, 0, 0, 0, 0, 0]);
assert.deepEqual(M.tuiles(48, 2, 49, 3, 9), { z: 7, x0: 64, x1: 65, y0: 43, y1: 44 });

// une averse qui avance de 12 mailles vers l'est et 6 vers le nord est suivie
const W = 300, averse = (x0, y0) => { const a = { v: new Uint8Array(W * W), w: W, h: W, o: 0, e: 4, a: 0.34, b: 0.351 }; for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) a.v[y * W + x] = Math.max(0, 90 - 2 * Math.hypot((x - x0) * (1 + 0.3 * Math.sin(y / 9)), y - y0)); return a; };
const mv = M.mouvement(averse(140, 150), averse(152, 144), 15), c = (Math.floor(mv.bh / 2) * mv.bw + Math.floor(mv.bw / 2)) * 2;
assert.ok(Math.abs(mv.d[c] * W - 12) < 2.5 && Math.abs(mv.d[c + 1] * W + 6) < 2.5, `déplacement ${mv.d[c] * W}, ${mv.d[c + 1] * W}`);

// la même averse, prolongée d'après trois images, continue sur sa lancée ; hors de l'image ou de portée des radars, rien n'est affirmé
const suite = [0, 1, 2].map(k => ({ ...averse(120 + 8 * k, 150 - 4 * k), n: new Uint8Array(W * W) })), V = M.vitesse(suite, [0, 600, 1200]), e = M.prolonger(suite[2], V, 30);
let haut = 0; e.v.forEach((x, k) => { if (x > e.v[haut]) haut = k; });
assert.ok(Math.abs(haut % W - 160) < 5 && Math.abs((haut / W | 0) - 130) < 5, `averse en ${haut % W}, ${haut / W | 0}`);
assert.equal(e.c[150 * W], 0); assert.equal(e.c[150 * W + 150], 255);
assert.ok(M.prolonger({ ...suite[2], k: new Uint8Array(W * W) }, V, 30).c.every(x => x === 0));
assert.deepEqual([0, 60, 105, 150, 300].map(M.poids), [1, 1, 0.5, 0, 0]);
const P = { ...averse(40, 40), n: new Uint8Array(W * W), p: new Uint8Array(W * W) }, R = { t: 1200, A: suite[2], V };
const t30 = M.corriger(P, R, 1200 + 1800); assert.equal(t30.v[haut], e.v[haut]); assert.equal(t30.p[haut], 255); assert.ok(t30.v[40 * W + 60] < 10, "l'averse d'AROME que le radar ne voit pas disparaît");
assert.equal(M.corriger(P, R, 1200 + 9000), P, "au-delà de 2 h 30, AROME seul");

if (process.argv.includes("--reseau")) {
  const d = await M.passage(Date.now()); assert.ok(d, "calcul trop vieux");
  const a = (await M.image(d.url(d.temps[0]), m)).q, M2 = M.morceau(48.3, 2.3, 48.5, 2.6), b = (await M.image(d.url(d.temps[0]), M2)).q;
  assert.equal(a.length, ny * nx);
  for (let i = M2.i0; i < M2.i1; i++) for (let k = M2.j0; k < M2.j1; k++) assert.equal(b[(i - M2.i0) * (M2.j1 - M2.j0) + k - M2.j0], a[(i - m.i0) * nx + k - m.j0]);
  console.log("calcul de", new Date(d.ref).toISOString(), "·", d.temps.length, "images · pluie maxi", Math.max(...a.filter(x => x < 255)) / 10, "mm");
}
console.log("ok");
