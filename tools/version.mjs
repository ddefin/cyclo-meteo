// Ajoute à index.html une empreinte de chaque fichier 3D (?v=…), pour que les navigateurs
// et les caches ne servent jamais une ancienne version après un déploiement.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const files = ["js/relief3d.js", "js/relief-bureau.glb", "js/relief-mobile.glb"];
let html = readFileSync("index.html", "utf8");
for (const f of files) {
  const v = createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 10);
  const re = new RegExp(f.replace(/[.]/g, "\\.") + "(\\?v=[0-9a-f]+)?", "g");
  if (!re.test(html)) throw new Error(f + " absent de index.html");
  html = html.replace(re, `${f}?v=${v}`);
}
writeFileSync("index.html", html);
