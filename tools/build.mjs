// Construit js/relief3d.js. Certains modules d'exemple de Three.js importent « three » (le moteur WebGL classique)
// alors que le reste du code utilise « three/webgpu » : sans cette redirection, les deux moteurs sont envoyés au visiteur.
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
await build({
  entryPoints: ["src/relief3d.js"], outfile: "js/relief3d.js",
  bundle: true, minify: true, format: "esm", target: "es2020", legalComments: "none", logLevel: "info",
  plugins: [{ name: "un-seul-three", setup(b) {
    b.onResolve({ filter: /^three$/ }, a => b.resolve("three/webgpu", { kind: a.kind, resolveDir: a.resolveDir }));
  } }]
});
// Vue 3D de l'analyse GPX : MapLibre et son script de calcul, téléchargés seulement à l'ouverture de cette vue.
const commun = { bundle: true, minify: true, format: "esm", target: "es2020", legalComments: "none", logLevel: "info" };
await build({ ...commun, entryPoints: ["src/carte3d.js"], outfile: "js/carte3d.js" });
// Même vue en France, dans le moteur de l'accueil (js/relief3d.js, déjà en cache pour qui vient de là) avec les données de l'IGN.
await build({ ...commun, entryPoints: ["src/parcours3d.js"], outfile: "js/parcours3d.js" });
await build({ ...commun, format: "iife", entryPoints: ["src/parcours3d-calcul.js"], outfile: "js/parcours3d-calcul.js" });
// le script de calcul est déjà réduit : le repasser dans esbuild casse les fonctions qu'il s'échange avec la page
writeFileSync("js/carte3d-calcul.js", readFileSync("node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs", "utf8").replace(/\n?\/\/# sourceMappingURL=.*/, ""));
