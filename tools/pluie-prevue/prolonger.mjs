// Appelé par mesurer-radar.py : lit les images radar d'un cas, écrit le radar prolongé. node prolonger.mjs DOSSIER w h o e a b
import { build } from "esbuild";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const f = "node_modules/.prolonger-" + process.pid + ".mjs";
writeFileSync(f, (await build({ entryPoints: ["src/pluie-prevue.js"], bundle: true, format: "esm", platform: "node", write: false, external: ["@openmeteo/*"] })).outputFiles[0].text);
const M = await import("../../" + f), { unlinkSync } = await import("node:fs"); unlinkSync(f);
const [dos, ...x] = process.argv.slice(2), [w, h, o, e, a, b] = x.map(Number);
for (const c of readdirSync(dos).filter(n => n.endsWith(".radar"))) {
  const t = readFileSync(dos + "/" + c), I = [0, 1, 2, 3].map(k => ({ v: new Uint8Array(t.subarray(k * w * h, (k + 1) * w * h)), n: new Uint8Array(w * h), w, h, o, e, a, b }));
  const V = M.vitesse(I, [0, 600, 1200, 1800]), L = [15, 30, 45, 60, 75, 90, 120].flatMap(m => { const r = M.prolonger(I[3], V, m); return [r.v, r.c]; });
  writeFileSync(dos + "/" + c.replace(".radar", ".prol"), Buffer.concat(L));
}
