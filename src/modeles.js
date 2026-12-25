// Modèles de la vue rapprochée, faits dans Blender (blender/modeles.py → js/relief/modeles.bin) : cycliste et vélo, arbres.
// Un seul fichier, téléchargé au premier survol ; s'il manque, proche.js garde ses formes simples.
import { BufferGeometry, BufferAttribute, Color, Texture, SRGBColorSpace } from "three/webgpu";

export async function lireModeles(blob) {
  const b = await new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), n = new DataView(b).getUint32(0, true);
  const T = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), lit = k => b.slice(4 + n + T[k][0], 4 + n + T[k][0] + T[k][1]);
  const M = JSON.parse(new TextDecoder().decode(lit("meta")));
  // valeurs rangées par composante, chacune en écart à la précédente : l'inverse de delta() dans modeles.py
  const suite = (k, Type, c) => { const s = new Type(lit(k)), q = s.length / c, o = new Type(s.length); for (let j = 0; j < c; j++) for (let i = 0, a = 0; i < q; i++) o[i * c + j] = a += s[j * q + i]; return o; };
  const flot = (t, k) => Float32Array.from(t, v => v * k);
  // teintes : couleur des emplacements laissés libres par le modèle (maillot, cadre, casque, peau…)
  function maille(nom, teintes) {
    const d = M.mailles[nom], g = new BufferGeometry(), a = (k, t, c) => g.setAttribute(k, new BufferAttribute(t, c));
    a("position", flot(suite(nom + ".p", Int16Array, 3), d.e / 32767), 3); a("normal", flot(suite(nom + ".n", Int8Array, 3), 1 / 127), 3); g.setIndex(new BufferAttribute(suite(nom + ".i", Uint16Array, 1), 1));
    const ao = d.a && flot(suite(nom + ".a", Uint8Array, 1), 1 / 255);
    if (d.u) a("uv", flot(suite(nom + ".u", Uint16Array, 2), 1 / 65535), 2);
    if (d.m) {
      // couleur, avec l'ombre des creux déjà comprise ; aspect : rugosité et métal
      const m = suite(nom + ".m", Uint8Array, 1), col = new Float32Array(d.n * 3), asp = new Float32Array(d.n * 2), P = M.palette.map(([k, c, r, e]) => [new Color(teintes[k] ?? c ?? 0x888888), r, e]);
      for (let i = 0; i < d.n; i++) { const [c, r, e] = P[m[i]], o = 0.25 + 0.75 * ao[i]; col.set([c.r * o, c.g * o, c.b * o], i * 3); asp.set([r, e], i * 2); }
      a("color", col, 3); a("aspect", asp, 2);
    } else a("ombre", ao, 1);
    return g;
  }
  const im = await createImageBitmap(new Blob([lit("atlas")], { type: "image/webp" }), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const atlas = new Texture(im); atlas.colorSpace = SRGBColorSpace; atlas.flipY = false; atlas.anisotropy = 4; atlas.needsUpdate = true;
  return { maille, atlas, noms: Object.keys(M.mailles) };
}
