// Ajoute une empreinte du contenu (?v=…) aux fichiers 3D, pour que les navigateurs et les caches
// ne servent jamais une ancienne version après un déploiement :
// les tuiles dans js/relief/tuiles.json, puis le script et ce manifeste dans index.html,
// et la feuille de style et les scripts communs (css/site.css, js/site.js, js/vigilance.js, js/chaussee.js, js/parcours.js) dans chaque page.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const h = f => createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 10);
const man = JSON.parse(readFileSync("js/relief/tuiles.json", "utf8"));
const clean = f => f.split("?")[0];
for (const a of Object.values(man.alti)) a.fichier = `${clean(a.fichier)}?v=${h("js/relief/" + clean(a.fichier))}`;
for (const t of man.tuiles) for (const v of ["bureau", "mobile"]) t[v] = `${t.nom}-${v}.glb?v=${h(`js/relief/${t.nom}-${v}.glb`)}`;
writeFileSync("js/relief/tuiles.json", JSON.stringify(man, null, 1) + "\n");
let html = readFileSync("index.html", "utf8");
for (const f of ["js/relief3d.js", "js/relief/tuiles.json"]) {
  const re = new RegExp(f.replace(/[./]/g, m => "\\" + m) + "\\?v=[0-9a-f]+", "g");
  if (!re.test(html)) throw new Error(f + "?v=… absent de index.html");
  html = html.replace(re, `${f}?v=${h(f)}`);
}
writeFileSync("index.html", html);
// Feuille et scripts communs, page par page.
const PAGES={
  "index.html":["css/site.css","js/site.js","js/vigilance.js","js/chaussee.js"],
  "analyse.html":["css/site.css","js/site.js","js/vigilance.js","js/chaussee.js","js/parcours.js"],
  "comparer.html":["css/site.css","js/site.js","js/chaussee.js","js/parcours.js"]
};
for (const [page, files] of Object.entries(PAGES)) {
  let t = readFileSync(page, "utf8");
  for (const f of files) {
    const re = new RegExp(f.replace(/[./]/g, m => "\\" + m) + "\\?v=[0-9a-f]+", "g");
    if (!re.test(t)) throw new Error(f + "?v=… absent de " + page);
    t = t.replace(re, `${f}?v=${h(f)}`);
  }
  writeFileSync(page, t);
}
