// Décodeur des fichiers .om d'Open-Meteo (WebAssembly), servi par le site sous js/pluie-prevue.wasm.
// Remplace « @openmeteo/file-format-wasm », qui cherche son fichier à un autre endroit (voir tools/build.mjs).
import { createModule } from "../node_modules/@openmeteo/file-format-wasm/runtime.js";
export default options => createModule(options, async () => {
  const u = new URL("pluie-prevue.wasm?v=" + VERSION_WASM, import.meta.url);
  // OVH laisse parfois un fichier sans réponse : délai, puis un second essai
  for (let essai = 0; ; essai++) {
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(12000) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.arrayBuffer();
    } catch (e) { if (essai) throw e; }
  }
});
