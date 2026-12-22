// Construit js/relief3d.js. Certains modules d'exemple de Three.js importent « three » (le moteur WebGL classique)
// alors que le reste du code utilise « three/webgpu » : sans cette redirection, les deux moteurs sont envoyés au visiteur.
import { build } from "esbuild";
await build({
  entryPoints: ["src/relief3d.js"], outfile: "js/relief3d.js",
  bundle: true, minify: true, format: "esm", target: "es2020", legalComments: "none", logLevel: "info",
  plugins: [{ name: "un-seul-three", setup(b) {
    b.onResolve({ filter: /^three$/ }, a => b.resolve("three/webgpu", { kind: a.kind, resolveDir: a.resolveDir }));
  } }]
});
