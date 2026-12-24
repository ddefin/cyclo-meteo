// Paysage lointain : 400 × 400 km autour des tuiles, jusqu'à l'horizon (tools/relief/lointain.py).
// Une seule image et une seule grille, resserrées au centre : le pixel u (-1…1) montre le point situé à T·tan(K·u) km.
import { BufferAttribute, BufferGeometry, Mesh, MeshStandardNodeMaterial, SRGBColorSpace, Texture } from "three/webgpu";
import { Fn, If, attribute, varying, normalize, normalWorldGeometry, positionWorld, vec2, vec3, vec4, float, atan, texture, luminance, smoothstep, mix, max, length, dFdx, dFdy } from "three/tsl";
import { semis } from "./lampes.js";

// parcours très long : tout s'étend dans la même proportion (long)
export function makeLointain({ fin, reflets, light, W, D, cx, cz, hy, photo, saison, couvert, uCouvert, uShare, uWet, uFrost, uNuit, neige, long = 1 }) {
  const R = 200 * long, T = 45 * long, K = Math.atan(R / T);
  // une image d'un pixel en attendant la vraie : le matériau du sol est déjà prêt à s'y fondre
  const vide = document.createElement("canvas"); vide.width = vide.height = 1; { const g = vide.getContext("2d"); g.fillStyle = "#5a5f45"; g.fillRect(0, 0, 1, 1); }
  const t0 = new Texture(vide); t0.colorSpace = SRGBColorSpace; t0.needsUpdate = true;
  const nPhoto = texture(t0);
  const uvDe = xz => vec2(atan(xz.x.add(cx).div(T)).div(2 * K).add(0.5), float(0.5).sub(atan(xz.y.add(cz).div(T)).div(2 * K)));
  // couleur du paysage lointain au point xz (km, repère de la scène), sans la lumière
  const couleur = (xz, lue) => {
    const c = photo((lue || nPhoto.sample(uvDe(xz))).rgb), l = luminance(c);
    // forêts : vert sombre sur la photo ; l'hiver, elles virent au gris-brun comme celles des tuiles
    const bois = smoothstep(0, 0.012, c.g.sub(c.r.mul(0.95))).mul(smoothstep(0.02, 0.07, l).oneMinus()).mul(smoothstep(0, 0.004, c.g.sub(c.b)));
    const sol = mix(saison.couleurChamps(c, l, xz), saison.couleurBois(c, l, xz).mul(0.9), bois);
    return mix(sol, vec3(0.8, 0.84, 0.9), max(uFrost.mul(0.7), neige(normalWorldGeometry.y).mul(mix(0.95, 0.5, bois))).mul(smoothstep(0.01, 0.03, c.r))).mul(uWet.mul(0.28).oneMinus());
  };

  // fondu d'une couleur vers celle du paysage lointain, calculée seulement là où il commence (bord des tuiles)
  const couleurSi = (col, xz, k) => Fn(() => {
    const r = vec3(col).toVar(), u = uvDe(xz).toVar(), dx = u.dFdx().toVar(), dy = u.dFdy().toVar();
    If(k.greaterThan(0.002), () => { r.assign(mix(r, couleur(xz, nPhoto.sample(u).grad(dx, dy)), k)); });
    return r;
  })();

  let mesh = null, tex = t0;
  async function poser(lit) {
    const im = async (n, opt) => createImageBitmap(new Blob([lit(n)], fin ? {} : { type: "image/webp" }), { premultiplyAlpha: "none", colorSpaceConversion: "none", ...opt });
    const [ph, al] = await Promise.all([im("photo", { imageOrientation: "flipY" }), im("alti")]);
    const n = al.width, cv = document.createElement("canvas"); cv.width = cv.height = n;
    const g2 = cv.getContext("2d", { willReadFrequently: true }); g2.drawImage(al, 0, 0); const A = g2.getImageData(0, 0, n, n).data; al.close();
    // altitude (m) au point (u, v) de l'image, lissée entre les pixels
    const alt = (u, v) => {
      const x = Math.max(0, Math.min(n - 1.001, (u + 1) / 2 * n - 0.5)), y = Math.max(0, Math.min(n - 1.001, (v + 1) / 2 * n - 0.5)), i = x | 0, j = y | 0, a = x - i, b = y - j;
      const p = fin ? (j, i) => (A[(j * n + i) * 4] * 256 + A[(j * n + i) * 4 + 1]) / 4 : (j, i) => A[(j * n + i) * 4] * 2;
      return (p(j, i) * (1 - a) + p(j, i + 1) * a) * (1 - b) + (p(j + 1, i) * (1 - a) + p(j + 1, i + 1) * a) * b;
    };
    const N = fin ? light ? 150 : 330 : light ? 110 : 210, pos = new Float32Array((N + 1) * (N + 1) * 3), idx = [], dedans = new Uint8Array((N + 1) * (N + 1));
    for (let j = 0, k = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) {
      const u = i / N * 2 - 1, v = j / N * 2 - 1, x = T * Math.tan(K * u) - cx, z = T * Math.tan(K * v) - cz;
      // sous les tuiles : juste en dessous, pour ne jamais les percer
      const b = Math.min(W / 2 - Math.abs(x), D / 2 - Math.abs(z)); dedans[k] = b > 0.4 ? 1 : 0;
      pos.set([x, hy(alt(u, v)) - (b > 0 ? 0.3 : 0.03), z], k * 3);
      if (i && j) { const a = k - N - 2, c = k - N - 1, d = k - 1; idx.push(a, d, c, c, d, k); }
    }
    const mer = fin ? new Float32Array((N + 1) * (N + 1)) : null; if (mer) for (let j = 0, k = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) mer[k] = alt(i / N * 2 - 1, j / N * 2 - 1) < 0.4 ? 1 : 0;
    const garde = []; for (let q = 0; q < idx.length; q += 3) if (!(dedans[idx[q]] && dedans[idx[q + 1]] && dedans[idx[q + 2]])) garde.push(idx[q], idx[q + 1], idx[q + 2]);
    const geo = new BufferGeometry(); geo.setAttribute("position", new BufferAttribute(pos, 3)); geo.setIndex(garde); if (mer) geo.setAttribute("mer", new BufferAttribute(mer, 1)); geo.computeVertexNormals();
    const t = new Texture(ph); t.colorSpace = SRGBColorSpace; t.flipY = false; t.anisotropy = light ? 4 : 8; t.needsUpdate = true;
    tex.dispose(); tex = t; nPhoto.value = t;
    const m = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0 });
    const w = positionWorld;
    const kMer = fin ? smoothstep(0.35, 0.8, varying(attribute("mer", "float"))) : float(0);
    if (fin) m.roughnessNode = mix(1, 0.32, kMer);
    m.colorNode = vec4((fin ? mix(couleur(w.xz), vec3(0.016, 0.026, 0.021), kMer) : couleur(w.xz)).mul(mix(1, uCouvert.mul(couvert(w.xz)).oneMinus(), uShare)), 1);
    // la nuit, Paris, Meaux et les autres villes (gris de la photo) s'allument à l'horizon
    const p = nPhoto.sample(uvDe(w.xz)).rgb, l = luminance(p), bv = p.b.div(max(p.g, 1e-3)), br = p.b.div(max(p.r, 1e-3));
    const ville = smoothstep(0.86, 1, bv).mul(smoothstep(0.72, 0.9, br)).mul(smoothstep(1.3, 1.6, br).oneMinus()).mul(smoothstep(0.045, 0.09, l)).mul(smoothstep(0.35, 0.5, l).oneMinus());
    m.emissiveNode = (fin ? reflets(normalize(mix(normalWorldGeometry, vec3(0, 1, 0), kMer)), w, kMer, float(1)) : vec3(0)).add(semis(w.xz, 9, max(length(dFdx(w.xz)), length(dFdy(w.xz)))).mul(1.3).add(vec3(0.03, 0.017, 0.007)).mul(ville).mul(uNuit));
    mesh = new Mesh(geo, m); mesh.frustumCulled = false; mesh.layers.set(1);          // hors de l'occlusion ambiante
    return mesh;
  }
  return { couleurSi, poser, mesh: () => mesh, dispose: () => tex.dispose() };
}
