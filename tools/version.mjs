// Ajoute une empreinte du contenu (?v=…) aux fichiers 3D, pour que les navigateurs et les caches
// ne servent jamais une ancienne version après un déploiement :
// les tuiles dans js/relief/tuiles.json, puis le script et ce manifeste dans index.html,
// et recopie la feuille de style et les scripts communs (css/site.css, js/site.js, js/vigilance.js, js/chaussee.js, js/parcours.js, js/revetement.js) dans chaque page.
// Enfin la liste PRECACHE et la VERSION du service worker (sw.js) de l'application installée.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const h = f => createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 10);
const man = JSON.parse(readFileSync("js/relief/tuiles.json", "utf8"));
const clean = f => f.split("?")[0];
for (const a of Object.values(man.alti)) a.fichier = `${clean(a.fichier)}?v=${h("js/relief/" + clean(a.fichier))}`;
for (const t of man.tuiles) {
  delete t.bureau; delete t.mobile;
  t.fichiers = {};
  for (const v of ["bureau", "mobile"]) {
    t.fichiers[v] = {};
    for (const [k, f] of Object.entries(t.hd)) { const n = f.replace("%s", v); t.fichiers[v][k] = `${n}?v=${h("js/relief/" + n)}`; }
  }
}
writeFileSync("js/relief/tuiles.json", JSON.stringify(man, null, 1) + "\n");
let html = readFileSync("index.html", "utf8");
for (const f of ["js/relief3d.js", "js/relief/tuiles.json"]) {
  const re = new RegExp(f.replace(/[./]/g, m => "\\" + m) + "\\?v=[0-9a-f]+", "g");
  if (!re.test(html)) throw new Error(f + "?v=… absent de index.html");
  html = html.replace(re, `${f}?v=${h(f)}`);
}
writeFileSync("index.html", html);
// Langues : empreinte des dictionnaires (js/i18n/en.js, es.js) écrite dans js/i18n.js, qui les charge.
const LANGUES=["en","es"];
let i18n=readFileSync("js/i18n.js","utf8");
const bi=/\/\/ <dict-v>[\s\S]*?\/\/ <\/dict-v>/;
if(!bi.test(i18n))throw new Error("bloc <dict-v> absent de js/i18n.js");
i18n=i18n.replace(bi,`// <dict-v>\n  const DICT_V = ${JSON.stringify(Object.fromEntries(LANGUES.map(l=>[l,h(`js/i18n/${l}.js`)])))};\n  // </dict-v>`);
writeFileSync("js/i18n.js",i18n);
// Feuille et scripts communs, intégrés dans chaque page : l'hébergement laisse parfois un fichier sans réponse,
// et la page restait noire. On modifie css/ et js/, jamais les blocs <inclus> des pages.
const PAGES={
  "index.html":["js/i18n.js","css/site.css","js/site.js","js/vigilance.js","js/chaussee.js"],
  "analyse.html":["js/i18n.js","css/site.css","js/site.js","js/vigilance.js","js/chaussee.js","js/parcours.js","js/revetement.js"],
  "comparer.html":["js/i18n.js","css/site.css","js/site.js","js/chaussee.js","js/parcours.js"],
  "hors-ligne.html":["js/i18n.js","css/site.css"]
};
for (const [page, files] of Object.entries(PAGES)) {
  let t = readFileSync(page, "utf8");
  for (const f of files) {
    const re = new RegExp(`<!-- <inclus ${f.replace(/[./]/g, m => "\\" + m)}> -->[\\s\\S]*?<!-- </inclus> -->`, "g");
    if ((t.match(re) || []).length !== 1) throw new Error("bloc <inclus " + f + "> absent de " + page);
    const src = readFileSync(f, "utf8").trim(), b = f.endsWith(".css") ? "style" : "script";
    if (/<\/(script|style)|<!--/i.test(src)) throw new Error(f + " ne peut pas être intégré dans une page");
    t = t.replace(re, () => `<!-- <inclus ${f}> --><${b}>\n${src}\n</${b}><!-- </inclus> -->`);
  }
  writeFileSync(page, t);
}

// Application installée : liste des fichiers mis en cache à l'installation du service worker (sw.js),
// avec leur empreinte, et une VERSION qui change dès qu'une page ou un fichier commun change.
const COMMUNS=[...new Set(Object.values(PAGES).flat())];
const IMAGES=["icone-velo.svg","icone-velo-180.png","icones/icone-192.png","manifest.webmanifest"];
const PAGES_SW=Object.keys(PAGES);
const version=createHash("sha256").update([...PAGES_SW,...COMMUNS,...LANGUES.map(l=>`js/i18n/${l}.js`),...IMAGES].map(f=>readFileSync(f)).join("\n")).digest("hex").slice(0,10);
const precache=[
  "/", ...PAGES_SW.filter(f=>f!=="index.html").map(f=>"/"+f),
  ...LANGUES.map(l=>`/js/i18n/${l}.js?v=${h(`js/i18n/${l}.js`)}`),
  ...IMAGES.map(f=>"/"+f)
];
let sw=readFileSync("sw.js","utf8");
const bloc=/\/\/ <precache>[\s\S]*?\/\/ <\/precache>/;
if(!bloc.test(sw))throw new Error("bloc <precache> absent de sw.js");
sw=sw.replace(bloc,`// <precache>\nconst VERSION = "${version}";\nconst PRECACHE = ${JSON.stringify(precache,null,2)};\n// </precache>`);
writeFileSync("sw.js",sw);
