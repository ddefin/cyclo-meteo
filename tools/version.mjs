// Ajoute une empreinte du contenu (?v=…) aux fichiers 3D, pour que les navigateurs et les caches
// ne servent jamais une ancienne version après un déploiement :
// les paquets de tuiles dans js/relief/tuiles.json, recopié ensuite dans index.html avec l'empreinte du script,
// et recopie la feuille de style et les scripts communs (css/site.css, js/site.js, js/vigilance.js, js/chaussee.js, js/parcours.js, js/montagne.js, js/revetement.js) dans chaque page.
// Enfin la liste PRECACHE et la VERSION du service worker (sw.js) de l'application installée.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const h = f => createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 10);
const man = JSON.parse(readFileSync("js/relief/tuiles.json", "utf8"));
const VARIANTES = ["bureau", "mobile"], empreinte = n => `${n}?v=${h("js/relief/" + n)}`;
man.fichiers = Object.fromEntries(VARIANTES.map(v => [v, empreinte(man.apercu.replace("%s", v))]));
for (const t of man.tuiles) t.fichiers = { ...Object.fromEntries(VARIANTES.map(v => [v, empreinte(t.paquet.replace("%s", v))])), bati: empreinte(t.bati) };
man.lointain = { paquet: "lointain-%s.bin", fichiers: Object.fromEntries(VARIANTES.map(v => [v, empreinte(`lointain-${v}.bin`)])) };
writeFileSync("js/relief/tuiles.json", JSON.stringify(man, null, 1) + "\n");
let html = readFileSync("index.html", "utf8");
const re = /js\/relief3d\.js\?v=[0-9a-f]+/g;
if (!re.test(html)) throw new Error("js/relief3d.js?v=… absent de index.html");
html = html.replace(re, `js/relief3d.js?v=${h("js/relief3d.js")}`);
// cyclistes et arbres modelés dans Blender (blender/modeles.py)
const reM = /js\/relief\/modeles\.bin\?v=[0-9a-f]+/g, modeles = `js/relief/modeles.bin?v=${h("js/relief/modeles.bin")}`;
if (!html.match(reM)) throw new Error("js/relief/modeles.bin?v=… absent de index.html");
html = html.replace(reM, modeles);
// pluie prévue de la carte radar
const reP = /js\/pluie-prevue\.js\?v=[0-9a-f]+/g;
if (!html.match(reP)) throw new Error("js/pluie-prevue.js?v=… absent de index.html");
html = html.replace(reP, `js/pluie-prevue.js?v=${h("js/pluie-prevue.js")}`);
// le manifeste est recopié dans la page : un aller-retour de moins avec le serveur
const bm = /\/\*<tuiles>\*\/[\s\S]*?\/\*<\/tuiles>\*\//;
if (!bm.test(html)) throw new Error("bloc <tuiles> absent de index.html");
html = html.replace(bm, () => `/*<tuiles>*/${JSON.stringify(man)}/*</tuiles>*/`);
writeFileSync("index.html", html);
// vue 3D de l'analyse GPX : empreintes de ses deux scripts, que la page charge à la demande
let ana = readFileSync("analyse.html", "utf8");
for (const f of ["carte3d", "carte3d-calcul", "parcours3d", "parcours3d-calcul", "relief3d"]) {
  const x = new RegExp(`js/${f}\\.js\\?v=[0-9a-f]+`, "g");
  if (!ana.match(x)) throw new Error(f + ".js?v=… absent de analyse.html");
  ana = ana.replace(x, `js/${f}.js?v=${h("js/" + f + ".js")}`);
}
if (!ana.match(reM)) throw new Error("js/relief/modeles.bin?v=… absent de analyse.html");
writeFileSync("analyse.html", ana.replace(reM, modeles));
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
  "index.html":["js/i18n.js","css/site.css","js/site.js","js/vigilance.js","js/scenarios.js","js/chaussee.js","js/previsions.js","js/modeles.js","js/avis.js"],
  "analyse.html":["js/i18n.js","css/site.css","js/site.js","js/vigilance.js","js/scenarios.js","js/chaussee.js","js/previsions.js","js/modeles.js","js/parcours.js","js/montagne.js","js/revetement.js","js/arrets.js","js/alertes.js","js/avis.js"],
  "comparer.html":["js/i18n.js","css/site.css","js/site.js","js/chaussee.js","js/previsions.js","js/modeles.js","js/parcours.js"],
  "hors-ligne.html":["js/i18n.js","css/site.css"],
  "sorties.html":["js/i18n.js","css/site.css","js/site.js"],
  "mentions-legales.html":["js/i18n.js","css/site.css","js/site.js"]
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

// Le service d'alertes (Supabase) juge l'état de la route avec les mêmes règles que le site.
writeFileSync("supabase/functions/alertes/chaussee.js","// Copie de js/chaussee.js, faite par « node tools/version.mjs » : ne pas modifier ici.\nglobalThis.window ??= globalThis;\n"+readFileSync("js/chaussee.js","utf8"));
// il croise les deux modèles comme le site
writeFileSync("supabase/functions/alertes/modeles.js","// Copie de js/modeles.js, faite par « node tools/version.mjs » : ne pas modifier ici.\nglobalThis.window ??= globalThis;\n"+readFileSync("js/modeles.js","utf8").trim()+"\nexport const Modeles=window.Modeles;\n");
// et la météo des sommets avec les mêmes règles : js/montagne.js, avec les zones de js/parcours.js
const parcours=readFileSync("js/parcours.js","utf8"),zones=["function inFrance(","const MONTS=","const enEurope=","const partIcon="].map(d=>{
  const l=parcours.split("\n").filter(x=>x.startsWith(d));if(l.length!==1)throw new Error("« "+d+" » introuvable dans js/parcours.js");return l[0]});
writeFileSync("supabase/functions/alertes/montagne.js","// Copie de js/montagne.js et des zones de js/parcours.js, faite par « node tools/version.mjs » : ne pas modifier ici.\nglobalThis.window ??= globalThis;\n"
  +zones.join("\n")+"\n"+readFileSync("js/montagne.js","utf8").trim()+"\nconst Montagne=window.Montagne;\nexport {Montagne,inFrance,enEurope,partIcon,MONTS};\n");

// Application installée : liste des fichiers mis en cache à l'installation du service worker (sw.js),
// avec leur empreinte, et une VERSION qui change dès qu'une page ou un fichier commun change.
const COMMUNS=[...new Set(Object.values(PAGES).flat())];
const IMAGES=["icone-velo.svg","icone-velo-180.png","icones/icone-192.png","manifest.webmanifest"];
// les GPX du club et les mentions légales ne sont pas téléchargés d'avance : ils entrent en cache à la première visite
const PAGES_SW=Object.keys(PAGES).filter(f=>!["sorties.html","mentions-legales.html"].includes(f));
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
