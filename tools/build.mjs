// Construit js/relief3d.js. Certains modules d'exemple de Three.js importent « three » (le moteur WebGL classique)
// alors que le reste du code utilise « three/webgpu » : sans cette redirection, les deux moteurs sont envoyés au visiteur.
import { build } from "esbuild";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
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
// Pluie prévue de la carte radar : lecteur des fichiers .om d'Open-Meteo et son décodeur WebAssembly, chargés à l'approche de la carte.
copyFileSync("node_modules/@openmeteo/file-format-wasm/dist/om_file_format.wasm", "js/pluie-prevue.wasm");
await build({
  ...commun, entryPoints: ["src/pluie-prevue.js"], outfile: "js/pluie-prevue.js",
  banner: { js: "/* Lecteur .om : @openmeteo/file-reader, (c) 2026 info@open-meteo.com, licence MIT (github.com/open-meteo/typescript-omfiles) */" },
  define: { VERSION_WASM: JSON.stringify(createHash("sha256").update(readFileSync("js/pluie-prevue.wasm")).digest("hex").slice(0, 10)) },
  plugins: [{ name: "decodeur-om", setup(b) { b.onResolve({ filter: /^@openmeteo\/file-format-wasm$/ }, () => ({ path: resolve("src/om-wasm.js") })); } }]
});
