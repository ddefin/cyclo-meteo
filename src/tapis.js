// Végétation basse de la vue rapprochée, autour du cycliste : touffes d'herbe dans les prés et les champs verts, fougères,
// ronces et rejets sous les arbres, buissons nus en lisière. La couleur est lue sur le sol déjà peint à la saison de la
// sortie : rien ne pousse sur un labour ni sur l'eau, l'herbe jaunit avec le champ qu'elle couvre. Le sol est découpé en
// carrés de 20 m, remplis un par un à mesure que le cycliste avance ; la carte graphique dessine le tout en une fois.
import { BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, Mesh, MeshStandardNodeMaterial, DoubleSide, DynamicDrawUsage, Sphere, Vector3, Vector4 } from "three/webgpu";
import { attribute, uniform, texture, uv, vec2, vec3, vec4, float, mix, smoothstep, step, length, max, positionGeometry, cameraPosition, transformNormalToView, varying } from "three/tsl";

const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const COTE = 0.02;                                 // côté d'un carré (km)

export function makeTapis(E, { VS, cells, CLO, CLA, arbre, branches, ESP }) {
  const { light, scene } = E, M = 1 / 1000, RAY = light ? 0.05 : 0.085, NB = light ? 110 : 260, NA = light ? 5 : 9, NM = light ? 768 : 1024;
  const r = Math.ceil(RAY / COTE), voisins = [];
  for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const d = Math.hypot(i, j); if (d * COTE < RAY + COTE * 0.5) voisins.push([i, j, d]); }
  voisins.sort((a, b) => a[2] - b[2]);
  const PL = voisins.length + 6, libres = Array.from({ length: PL }, (_, k) => PL - 1 - k), poses = new Map();       // carré → rangée du tampon
  const T = new Float32Array(PL * NB * 4), aT = new InstancedBufferAttribute(T, 4); aT.setUsage(DynamicDrawUsage);
  const A = new Float32Array(PL * NA * 4), aA = new InstancedBufferAttribute(A, 4); aA.setUsage(DynamicDrawUsage);

  // une touffe : des brins en triangle qui partent du pied et s'écartent
  const g = new InstancedBufferGeometry();
  {
    const p = [], n = light ? 5 : 7;
    for (let k = 0; k < n; k++) {
      const a = k * 2.4, q = 0.16 * hash(k, 1), x = Math.cos(a) * q, z = Math.sin(a) * q, h = 0.6 + 0.4 * hash(k, 2), o = a + 1.3, e = 0.055, f = q + 0.25 + 0.4 * hash(k, 3);
      p.push(x - Math.cos(o) * e, 0, z - Math.sin(o) * e, x + Math.cos(o) * e, 0, z + Math.sin(o) * e, Math.cos(a) * f, h, Math.sin(a) * f);
    }
    g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(p.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
    g.setAttribute("brin", aT); g.instanceCount = 0; g.boundingSphere = new Sphere(new Vector3(), 1e6);
  }
  // un buisson nu : la silhouette d'arbre d'hiver, en petit
  const ga = new InstancedBufferGeometry(); for (const k of ["position", "normal", "uv"]) ga.setAttribute(k, arbre.attributes[k]); if (arbre.index) ga.setIndex(arbre.index);
  ga.setAttribute("brin", aA); ga.instanceCount = 0; ga.boundingSphere = g.boundingSphere;
  const uC = uniform(new Vector3());
  // un matériau par dalle de photo, avec le même programme ; une touffe hors de la dalle est réduite à rien
  function commun(s) {
    const b = attribute("brin", "vec4"), y = positionGeometry.y, { dir, v, t } = E.vent;
    const cadre = uniform(new Vector4(s.x0, s.z1, 1 / (s.x1 - s.x0), 1 / (s.z1 - s.z0))), u = vec2(b.x.sub(cadre.x).mul(cadre.z), cadre.y.sub(b.z).mul(cadre.w));
    const f = texture(s.fond.texture, u).level(0), sol = f.rgb.mul(f.rgb), bois = smoothstep(0.6, 0.9, f.a), eau = step(f.a, 0.4), dans = step(0, u.x).mul(step(u.x, 0.99999)).mul(step(0, u.y)).mul(step(u.y, 0.99999));
    const h1 = b.w.fract(), h2 = b.w.mul(17.31).fract(), h3 = b.w.mul(53.7).fract(), taille = b.w.floor().div(100);
    // vert franc : herbe serrée ; paille : rase ; terre nue : rien
    return { b, y, dir, v, t, sol, bois, h1, h2, h3, loin: smoothstep(RAY * 0.6, RAY, length(b.xz.sub(uC.xz)).add(h1.mul(RAY * 0.25))).oneMinus().mul(dans).mul(eau.oneMinus()), taille };
  }
  const poser = (geo, m) => { const o = new Mesh(geo, m); o.frustumCulled = false; o.receiveShadow = E.shadows; o.layers.set(1); o.visible = false; scene.add(o); return o; };
  function touffes(s) {
    const m = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0, side: DoubleSide }), { b, y, dir, v, t, sol, bois, h1, h2, h3, loin, taille } = commun(s);
    const vert = smoothstep(0.92, 1.12, sol.g.div(max(sol.r, 1e-3))), pre = step(h3, vert.mul(0.9).add(0.1)).mul(mix(0.45, 1, vert)).mul(mix(0.24, 0.42, h2));
    // sous les arbres : une touffe sur deux, plus grande (fougères rousses, ronces encore vertes, herbes sèches)
    const sous = step(h3, 0.55).mul(mix(0.3, 0.95, h2.mul(h2)));
    const k = mix(pre, sous, bois).mul(taille).mul(loin).mul(smoothstep(0.85, 0.5, E.neige()));
    const a = h1.mul(6.283), c = a.cos(), n = a.sin(), haut = mix(float(1), float(0.8), bois);
    const q = vec3(positionGeometry.x.mul(c).sub(positionGeometry.z.mul(n)), y.mul(VS / M).mul(haut), positionGeometry.x.mul(n).add(positionGeometry.z.mul(c))).mul(M).mul(k);
    const houle = t.mul(3.8).sub(b.x.mul(dir.x).add(b.z.mul(dir.y)).mul(420)).add(h1.mul(2)).sin().mul(0.5).add(0.7).mul(y.mul(y)).mul(v.div(32).min(1.2)).mul(0.3 * M).mul(k);
    m.positionNode = b.xyz.add(q).add(vec3(dir.x.mul(houle), 0, dir.y.mul(houle)));
    m.normalNode = transformNormalToView(vec3(0, 1, 0));
    const roux = mix(mix(vec3(0.15, 0.085, 0.036), vec3(0.2, 0.15, 0.075), h2), mix(vec3(0.045, 0.07, 0.022), vec3(0.03, 0.055, 0.02), h2), step(0.55, h1));
    const brin = mix(sol.mul(vec3(1.06, 1.1, 0.92)).mul(h1.mul(0.5).add(0.85)), roux, bois);
    m.colorNode = vec4(mix(varying(brin), vec3(0.75, 0.8, 0.85), max(E.uFrost.mul(0.55), E.neige().mul(0.85))).mul(varying(y).mul(0.85).add(0.5)), 1);
    return poser(g, m);
  }
  function buissons(s) {
    const m = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0, side: DoubleSide, alphaTest: 0.3 }), { b, y, dir, v, t, bois, h1, h2, h3, loin, taille } = commun(s);
    const k = bois.mul(E.uHiver).mul(loin).mul(taille).mul(mix(0.9, 2.3, h2.mul(h2))), a = h1.mul(6.283), c = a.cos(), n = a.sin(), l = mix(1.1, 1.7, h3), p = positionGeometry;
    const vent = t.mul(3).add(h1.mul(9)).sin().mul(y).mul(v.div(40).min(1)).mul(0.05 * M).mul(k);
    m.positionNode = b.xyz.add(vec3(p.x.mul(c).sub(p.z.mul(n)).mul(l), y.mul(VS / M), p.x.mul(n).add(p.z.mul(c)).mul(l)).mul(M).mul(k)).add(vec3(dir.x.mul(vent), 0, dir.y.mul(vent)));
    const e = texture(branches, vec2(uv().x.add(varying(h3.mul(ESP).floor())).div(ESP), uv().y));
    m.normalNode = transformNormalToView(vec3(0, 1, 0));
    m.colorNode = vec4(mix(e.rgb.mul(varying(mix(vec3(0.3, 0.22, 0.15), vec3(0.2, 0.17, 0.1), h2))), vec3(0.75, 0.8, 0.85), max(E.uFrost.mul(0.4), E.neige().mul(0.35))), 1); m.opacityNode = e.a; m.alphaToCoverage = E.msaa;
    return poser(ga, m);
  }

  // chaussées, chemins et maisons d'une case, à 1,5 m près : rien n'y pousse
  function interdire(c) {
    const cv = document.createElement("canvas"); cv.width = cv.height = NM; const q = cv.getContext("2d", { willReadFrequently: true }), mpp = CLA * 111200 / NM; q.lineJoin = q.lineCap = "round";
    const P = p => [(p[0] - c.lo0) / CLO * NM, (c.la1 - p[1]) / CLA * NM];
    for (const f of c.axes) {
      const p = f.properties; if (!f.geometry || /^-/.test(p.position_par_rapport_au_sol || "")) continue;
      q.lineWidth = ((p.largeur_de_chaussee > 1 ? p.largeur_de_chaussee : /Sentier/.test(p.nature) ? 1.3 : /Chemin|empierrée/.test(p.nature) ? 2.6 : 4.2) + 1.6) / mpp; q.beginPath();
      for (const l of f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates) l.forEach((a, k) => q[k ? "lineTo" : "moveTo"](...P(a))); q.stroke();
    }
    q.beginPath(); for (const f of c.feats || []) if (f.geometry) for (const poly of f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) poly[0].forEach((a, k) => q[k ? "lineTo" : "moveTo"](...P(a))); q.fill("nonzero");
    const d = q.getImageData(0, 0, NM, NM).data, o = new Uint8Array(NM * NM); for (let i = 0; i < o.length; i++) o[i] = d[i * 4 + 3]; c.nu = o;
  }
  const pret = c => c && c.axes && c.solPret;
  const caseDe = (x, z) => cells.get(Math.floor(E.toLon(x) / CLO) + "," + Math.floor(E.toLat(z) / CLA));

  function semer(T, aT, NB, i, j, rang, g0) {
    let o = rang * NB * 4;
    for (let k = 0; k < NB; k++, o += 4) {
      const a = hash(i + k * 0.37 + g0, j - k * 0.71), b = hash(j + k * 0.53 + 9, i + k * 0.19), x = (i + a) * COTE, z = (j + b) * COTE, lon = E.toLon(x), lat = E.toLat(z), c = caseDe(x, z);
      const m = c && c.nu ? c.nu[Math.min(NM - 1, (c.la1 - lat) / CLA * NM | 0) * NM + Math.min(NM - 1, (lon - c.lo0) / CLO * NM | 0)] : 255;
      T[o] = x; T[o + 1] = E.hy(E.elevXZ(x, z)); T[o + 2] = z; T[o + 3] = m > 40 ? 0 : 60 + Math.floor(80 * hash(a, b)) + Math.min(0.999, hash(b, a));      // taille (%) et hasard
    }
    aT.addUpdateRange(rang * NB * 4, NB * 4);
  }

  let on = false, refaits = 0; const vus = new Map();
  function update(p, dir) {
    if (!on) return;
    // surtout devant le cycliste : c'est là que regarde la caméra
    const cx = p.x + dir.x * RAY * 0.45, cz = p.z + dir.z * RAY * 0.45, ci = Math.floor(cx / COTE), cj = Math.floor(cz / COTE); uC.value.set(cx, 0, cz);
    let change = false; const ver = E.reposes() + refaits;
    for (const [k, v] of poses) if (Math.hypot(v.i - ci, v.j - cj) * COTE > RAY + COTE * 1.2) { poses.delete(k); libres.push(v.rang); for (const [t, at, n] of [[T, aT, NB], [A, aA, NA]]) { t.fill(0, v.rang * n * 4, (v.rang + 1) * n * 4); at.addUpdateRange(v.rang * n * 4, n * 4); } change = true; }
    let reste = light ? 1 : 3;
    for (const [i, j] of voisins) {
      const a = ci + i, b = cj + j, k = a + "," + b, v = poses.get(k); if (v && v.relief === ver) continue;
      const c = caseDe((a + 0.5) * COTE, (b + 0.5) * COTE); if (!pret(c)) continue;
      if (!c.nu || c.nuDe !== c.feats) { if (reste < (light ? 1 : 3)) break; interdire(c); c.nuDe = c.feats; refaits++; break; }     // une case à la fois
      if (!v && !libres.length) break;
      const rang = v ? v.rang : libres.pop(); semer(T, aT, NB, a, b, rang, 0); semer(A, aA, NA, a, b, rang, 0.17); poses.set(k, { i: a, j: b, rang, relief: ver }); change = true; if (!--reste) break;
    }
    if (change) { aT.needsUpdate = aA.needsUpdate = true; g.instanceCount = PL * NB; ga.instanceCount = PL * NA; }
    for (const s of E.dalles()) {
      const ici = cx + RAY > s.x0 && cx - RAY < s.x1 && cz + RAY > s.z0 && cz - RAY < s.z1; let o = vus.get(s);
      if (ici && !o) vus.set(s, o = [touffes(s), buissons(s)]); if (o) o[0].visible = o[1].visible = ici && g.instanceCount > 0;
    }
  }
  function setOn(v) { on = v; if (!v) for (const o of vus.values()) o[0].visible = o[1].visible = false; }
  return { update, setOn };
}
