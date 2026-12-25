// Sous-bois de la vue rapprochée, autour du cycliste : fougères, ronces, herbes sèches et buissons sous les arbres, là où la
// carte montre un bois, jamais sur une route, un chemin ou une maison. Le sol est découpé en carrés de 20 m, semés un par un
// à mesure que le cycliste avance ; seules les plantes présentes partent à la carte graphique, en deux dessins.
import { BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, Mesh, MeshStandardNodeMaterial, DoubleSide, DynamicDrawUsage, Sphere, Vector3, Vector2 } from "three/webgpu";
import { attribute, uniform, texture, uv, vec2, vec3, vec4, mix, smoothstep, step, length, max, positionGeometry, transformNormalToView, varying } from "three/tsl";

const COTE = 0.02;                                 // côté d'un carré (km)
// hasard propre à chaque carré, sans alignement visible
const tirage = (i, j) => { let s = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ 0x5bd1e995; return () => { s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

export function makeTapis(E, { VS, cells, CLO, CLA, MS, arbre, branches, ESP }) {
  const { light, scene } = E, M = 1 / 1000, RAY = light ? 0.05 : 0.08, NB = light ? 34 : 80, NA = light ? 4 : 8, NM = 1024;
  const r = Math.ceil(RAY / COTE), voisins = [];
  for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const d = Math.hypot(i, j); if (d * COTE < RAY + COTE * 0.5) voisins.push([i, j, d]); }
  voisins.sort((a, b) => a[2] - b[2]);
  const MAX = Math.ceil(Math.PI * ((RAY + 0.045) / COTE) ** 2), poses = new Map(), uC = uniform(new Vector2());
  const { dir, v, t } = E.vent, y = positionGeometry.y, b = attribute("brin", "vec4");          // x, y, z du pied (km) ; taille (%, partie entière) et hasard
  const h1 = b.w.fract(), h2 = b.w.mul(17.31).fract(), h3 = b.w.mul(53.7).fract(), taille = b.w.floor().div(100);
  const loin = smoothstep(RAY * 0.65, RAY, length(b.xz.sub(uC))).oneMinus(), enneige = max(E.uFrost.mul(0.5), E.neige());
  const pousser = (m, k, l, vent) => {
    const a = h1.mul(6.283), c = a.cos(), n = a.sin(), p = positionGeometry, w = vent.mul(M).mul(k);
    m.positionNode = b.xyz.add(vec3(p.x.mul(c).sub(p.z.mul(n)).mul(l), y.mul(VS / M), p.x.mul(n).add(p.z.mul(c)).mul(l)).mul(M).mul(k)).add(vec3(dir.x.mul(w), 0, dir.y.mul(w)));
    m.normalNode = transformNormalToView(vec3(0, 1, 0)); return m;
  };
  function planche(geo, m, n) {
    const T = new Float32Array(MAX * n * 4), a = new InstancedBufferAttribute(T, 4); a.setUsage(DynamicDrawUsage); geo.setAttribute("brin", a); geo.instanceCount = 0; geo.boundingSphere = new Sphere(new Vector3(), 1e6);
    const o = new Mesh(geo, m); o.frustumCulled = false; o.receiveShadow = E.shadows; o.layers.set(1); o.visible = false; scene.add(o); return { geo, T, a, o };
  }
  // une touffe : des frondes en triangle qui partent du pied et retombent
  const g = new InstancedBufferGeometry(), gm = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0, side: DoubleSide });
  {
    const p = [], n = light ? 5 : 7, h = k => { const s = Math.sin(k * 127.1) * 43758.5453; return s - Math.floor(s); };
    for (let k = 0; k < n; k++) {
      const a = k * 2.4 + h(k), x = Math.cos(a), z = Math.sin(a), e = 0.1, m = 0.3 + 0.15 * h(k + 9), f = 0.62 + 0.4 * h(k + 3), q = 0.42 + 0.3 * h(k + 5);
      p.push(x * 0.04, 0, z * 0.04, x * m - z * e, q, z * m + x * e, x * m + z * e, q, z * m - x * e, x * m - z * e, q, z * m + x * e, x * f, q * 0.75, z * f, x * m + z * e, q, z * m - x * e);
    }
    g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(p.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
    const hiver = mix(mix(vec3(0.14, 0.074, 0.03), vec3(0.17, 0.125, 0.06), h2), mix(vec3(0.05, 0.075, 0.024), vec3(0.034, 0.06, 0.022), h2), step(0.6, h3)), ete = mix(vec3(0.05, 0.1, 0.022), vec3(0.1, 0.15, 0.035), h2);
    pousser(gm, loin.mul(taille).mul(mix(0.45, 1.25, h2.mul(h2))).mul(smoothstep(0.9, 0.4, E.neige())), 1, t.mul(3.4).add(h1.mul(9)).sin().mul(y).mul(v.div(40).min(1)).mul(0.12));
    gm.colorNode = vec4(mix(varying(mix(ete, hiver, E.uHiver)), vec3(0.75, 0.8, 0.85), enneige.mul(0.7)).mul(varying(y).mul(1.1).add(0.45)), 1);
  }
  // un buisson : la silhouette d'un arbre d'hiver, en petit
  const ga = new InstancedBufferGeometry(), am = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0, side: DoubleSide, alphaTest: 0.3 });
  {
    for (const k of ["position", "normal", "uv"]) ga.setAttribute(k, arbre.attributes[k]); if (arbre.index) ga.setIndex(arbre.index);
    const e = texture(branches, vec2(uv().x.add(varying(h3.mul(ESP).floor())).div(ESP), uv().y.mul(0.85).add(0.15)));             // sans le tronc
    pousser(am, loin.mul(taille).mul(mix(1.1, 2.6, h2.mul(h2))), mix(1.1, 1.7, h2), t.mul(3).add(h1.mul(9)).sin().mul(y).mul(v.div(40).min(1)).mul(0.05));
    am.colorNode = vec4(mix(e.rgb.mul(varying(mix(mix(vec3(0.07, 0.12, 0.035), vec3(0.055, 0.09, 0.03), h1), mix(vec3(0.21, 0.15, 0.1), vec3(0.12, 0.105, 0.075), h1), E.uHiver))), vec3(0.75, 0.8, 0.85), enneige.mul(0.3)), 1);
    am.opacityNode = e.a; am.alphaToCoverage = E.msaa;
  }
  const herbes = planche(g, gm, NB), buissons = planche(ga, am, NA);

  // chaussées, chemins et maisons d'une case, à 1,5 m près : rien n'y pousse
  function interdire(c) {
    const cv = document.createElement("canvas"); cv.width = cv.height = NM; const q = cv.getContext("2d", { willReadFrequently: true }), mpp = CLA * 111200 / NM; q.lineJoin = q.lineCap = "round";
    const P = p => [(p[0] - c.lo0) / CLO * NM, (c.la1 - p[1]) / CLA * NM];
    for (const f of c.axes) {
      const p = f.properties; if (!f.geometry || /^-/.test(p.position_par_rapport_au_sol || "")) continue;
      q.lineWidth = ((p.largeur_de_chaussee > 1 ? p.largeur_de_chaussee : /Sentier/.test(p.nature) ? 1.3 : /Chemin|empierrée/.test(p.nature) ? 2.6 : 4.2) + 3) / mpp; q.beginPath();
      for (const l of f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates) l.forEach((a, k) => q[k ? "lineTo" : "moveTo"](...P(a))); q.stroke();
    }
    q.beginPath(); for (const f of c.feats || []) if (f.geometry) for (const poly of f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) poly[0].forEach((a, k) => q[k ? "lineTo" : "moveTo"](...P(a))); q.fill("nonzero");
    const d = q.getImageData(0, 0, NM, NM).data, o = new Uint8Array(NM * NM); for (let i = 0; i < o.length; i++) o[i] = d[i * 4 + 3]; c.nu = o;
  }
  const caseDe = (x, z) => cells.get(Math.floor(E.toLon(x) / CLO) + "," + Math.floor(E.toLat(z) / CLA));
  function semer(i, j, n, rnd) {
    const T = [];
    for (let k = 0; k < n; k++) {
      const x = (i + rnd()) * COTE, z = (j + rnd()) * COTE, s = rnd(), w = rnd(), lon = E.toLon(x), lat = E.toLat(z), c = caseDe(x, z); if (!c || !c.nu) continue;
      const a = (lon - c.lo0) / CLO, b = (c.la1 - lat) / CLA, cls = (Math.min(MS - 1, b * MS | 0) * MS + Math.min(MS - 1, a * MS | 0)) * 4;
      if (!c.veg || c.veg[cls + 3] < 120 || Math.round(c.veg[cls] / 30) === 6 || c.nu[Math.min(NM - 1, b * NM | 0) * NM + Math.min(NM - 1, a * NM | 0)] > 40) continue;
      T.push(x, E.hy(E.elevXZ(x, z)) - 0.00003, z, 60 + Math.floor(80 * s) + Math.min(0.999, w));
    }
    return T;
  }
  const verser = (q, cle) => { let o = 0; for (const v of poses.values()) { q.T.set(v[cle], o); o += v[cle].length; } q.geo.instanceCount = o / 4; q.o.visible = o > 0; if (o) { q.a.clearUpdateRanges(); q.a.addUpdateRange(0, o); q.a.needsUpdate = true; } };

  let on = false, refaits = 0, der = "";
  function update(p, d) {
    if (!on) return;
    // surtout devant le cycliste : c'est là que regarde la caméra
    const cx = p.x + d.x * RAY * 0.45, cz = p.z + d.z * RAY * 0.45, ci = Math.floor(cx / COTE), cj = Math.floor(cz / COTE); uC.value.set(cx, cz);
    const ver = E.reposes() + refaits, etat = ci + "," + cj + "," + ver; if (etat === der) return;                     // rien de neuf
    let change = false, reste = light ? 2 : 4, fini = true;
    for (const [k, q] of poses) if (Math.hypot(q.i - ci, q.j - cj) * COTE > RAY + COTE * 1.5) { poses.delete(k); change = true; }
    for (const [i, j] of voisins) {
      const a = ci + i, b = cj + j, k = a + "," + b, q = poses.get(k); if (q && q.ver === ver) continue;
      const c = caseDe((a + 0.5) * COTE, (b + 0.5) * COTE); if (!c || !c.axes || !c.solPret || !c.veg) { fini = false; continue; }
      if (!c.nu || c.nuDe !== c.feats) { fini = false; interdire(c); c.nuDe = c.feats; refaits++; break; }                // une case à la fois
      const rnd = tirage(a, b); poses.set(k, { i: a, j: b, ver, g: semer(a, b, NB, rnd), a: semer(a, b, NA, rnd) }); change = true; if (!--reste) { fini = false; break; }
    }
    if (change) { verser(herbes, "g"); verser(buissons, "a"); }
    if (fini) der = etat;
  }
  function setOn(v) { on = v; der = ""; if (!v) { poses.clear(); herbes.o.visible = buissons.o.visible = false; } }
  return { update, setOn, voir: v => { herbes.o.visible = v && herbes.geo.instanceCount > 0; buissons.o.visible = v && buissons.geo.instanceCount > 0; } };
}
