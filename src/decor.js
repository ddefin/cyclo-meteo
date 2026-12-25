// Décor de la vue rapprochée, d'après la BD TOPO : routes en géométrie (bitume, lignes, passages piétons, bords
// herbeux), bien plus nettes que la photo aérienne, et repères du paysage à leur vraie place et à leur vraie hauteur
// (clochers, châteaux d'eau, pylônes et lignes électriques, antennes, cheminées). Le tracé de la sortie est un ruban
// posé sur la route, avec des chevrons qui avancent dans le sens de la marche.
import { zone } from "./osm.js";
import { lignes, genreChemin } from "./terrain.js";
import {
  BufferGeometry, BufferAttribute, Mesh, MeshStandardNodeMaterial, MeshBasicNodeMaterial, LineSegments, LineBasicNodeMaterial, Group, InstancedBufferGeometry, InstancedBufferAttribute, Box3, Sphere,
  Color, Vector3, BoxGeometry, ConeGeometry, CylinderGeometry, LatheGeometry, Vector2, DoubleSide, Matrix4, Quaternion
} from "three/webgpu";
import { attribute, vec2, vec3, vec4, float, Fn, If, floor, sin, uniform, mix, smoothstep, clamp, abs, max, fract, step, fwidth, pow, dot, length, texture3D, positionWorld, positionLocal, positionGeometry, transformNormalToView, cameraPosition, normalView, positionViewDirection, vertexColor, varying } from "three/tsl";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const V = (x, y, z) => new Vector3(x, y, z);
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

export function makeDecor(E, VS) {
  const M = 1 / 1000;                              // mètres → unités de la scène (à plat)
  const sol = (x, z) => E.hy(E.elevXZ(x, z));
  // altitude de la route pour qui avance dans la direction (dx, dz) : le tablier du pont s'il y en a un
  const route = (x, z, dx, dz) => { const h = E.terrain.tablier(x, z, dx, dz); return h == null ? sol(x, z) : E.hy(h); };

  // --- routes ---
  // rue : distance le long (m), écart à l'axe (m), demi-largeur (m), genre (0 bitume, 1 deux voies, 2 bord seul, 3 gravier, 4 sentier)
  // bout : distance au carrefour le plus proche (m, 99 si loin), passage piéton (0 ou 1)
  const rueMat = new MeshStandardNodeMaterial({ transparent: true, depthWrite: false, metalness: 0 });
  {
    const r = attribute("rue", "vec4"), b = attribute("bout", "vec2"), u = r.x, v = r.y, w = r.z, g = r.w;
    const pu = fwidth(u).mul(0.6).add(1e-3), pv = fwidth(v).mul(0.6).add(1e-3);
    const trait = (d, l, p) => smoothstep(p.negate(), p, float(l).sub(abs(d)));       // trait de demi-largeur l, lissé
    const est = k => step(k - 0.5, g).mul(step(g, k + 0.5));
    const n1 = texture3D(E.bruit, positionWorld.mul(330), 0).r, n2 = texture3D(E.bruit, positionWorld.mul(37), 0).r;
    const dur = step(g, 2.5), loin = smoothstep(0.25, 0.9, length(positionWorld.sub(cameraPosition))).oneMinus();
    // bitume : grain, traces de roues plus claires, bords plus sombres ; chemins : gravier ou terre avec bande d'herbe
    const roues = smoothstep(0.7, 0, abs(abs(v).sub(w.mul(0.5)))).mul(0.12);
    const bitume = vec3(0.118, 0.12, 0.124).mul(n1.sub(0.45).mul(0.5).mul(loin).add(n2.sub(0.45).mul(loin.mul(0.35).add(0.15))).add(roues).add(1));
    const terre = mix(vec3(0.3, 0.26, 0.2), vec3(0.17, 0.125, 0.08), step(3.5, g)).mul(n2.mul(0.7).add(0.7));
    let col = mix(terre, bitume, dur);
    // marquage, effacé près des carrefours et quand il devient plus fin qu'un pixel
    const libre = smoothstep(5, 9, b.x), usure = n2.mul(0.5).add(0.62), fin = pv.mul(1.7).max(0.09);
    const axe = est(1).mul(trait(v, fin, pv)).mul(smoothstep(pu.negate(), pu, float(3).sub(fract(u.div(9)).mul(9)))).mul(float(0.09).div(fin));
    const rive = step(0.5, g).mul(dur).mul(step(2.6, w)).mul(trait(abs(v).sub(w.sub(0.35)), fin, pv)).mul(float(0.075).div(fin));
    const pieton = b.y.mul(trait(b.x.sub(7.5), 1.4, fwidth(b.x).add(1e-3))).mul(smoothstep(0, pv.mul(2), abs(fract(v.sub(0.25)).sub(0.5)).sub(0.25))).mul(step(abs(v), w.sub(0.3)));
    const blanc = clamp(max(max(axe, rive).mul(libre).mul(step(b.y.mul(11), b.x)), pieton).mul(usure), 0, 0.9);
    col = mix(col, vec3(0.72, 0.72, 0.69), blanc);
    col = mix(col.mul(E.uWet.mul(0.4).oneMinus()), vec3(0.8, 0.83, 0.87), E.uFrost.mul(0.45).mul(n2.mul(0.8).add(0.5)));
    rueMat.colorNode = vec4(col, 1);
    // flaques : creux du bruit, lisses, où le ciel se reflète
    const flaque = smoothstep(0.52, 0.64, n2).mul(E.uWet).mul(dur);
    rueMat.roughnessNode = mix(mix(float(0.92), 0.42, E.uWet.mul(dur)), 0.06, flaque);
    // la pluie frappe la chaussée : à chaque impact, une couronne claire qui s'élargit et s'éteint en un huitième de seconde
    const gouttes = q0 => Fn(() => {
      const e = float(0).toVar();
      If(E.uPluie.greaterThan(0.05).and(loin.greaterThan(0.01)), () => {
        for (const [c, d] of [[0.42, 0], [0.31, 7.7]]) {
          const q = q0.div(c).add(d), k = floor(q), h = fract(sin(dot(k, vec2(127.1, 311.7))).mul(43758.55)), tps = E.vent.t.mul(1.6).add(h.mul(9)), n = floor(tps), f = fract(tps).mul(4.5);
          const h2 = fract(sin(dot(k.add(n.mul(0.37)), vec2(269.5, 183.3))).mul(43758.55)), h3 = fract(h2.mul(57.3)), h4 = fract(h2.mul(913.7));
          const r = length(fract(q).sub(vec2(h2, h3).mul(0.6).add(0.2))).mul(c), R = f.mul(0.05).add(0.015);
          e.addAssign(smoothstep(0.035, 0.008, abs(r.sub(R))).mul(smoothstep(1, 0.2, f)).mul(step(h4, E.uPluie.mul(0.22).add(0.12).min(0.95))));
        }
      });
      return e.mul(loin).mul(dur).mul(0.42);
    })();
    const fres = pow(clamp(dot(normalView, positionViewDirection), 0, 1).oneMinus(), 3);
    rueMat.emissiveNode = E.ciel.mul(fres.mul(0.7).add(0.04)).mul(flaque.mul(loin.mul(0.6).add(0.1)).add(E.uWet.mul(dur).mul(0.07))).add(E.ciel.mul(gouttes(vec2(u, v))));
    // le bord est mangé par l'herbe
    const bord = w.sub(abs(v)).sub(n1.mul(0.5)).add(0.1);
    // au loin, le relief est simplifié : la route se soulève un peu pour ne pas passer dessous
    rueMat.positionNode = positionLocal.add(vec3(0, length(positionLocal.sub(cameraPosition)).mul(0.0009), 0));
    rueMat.opacityNode = smoothstep(0, max(pv, 0.25), bord).mul(mix(mix(0.9, 0.6, step(3.5, g)), 1, dur));
  }

  // --- herbes hautes des bas-côtés, le long du tracé seulement ---
  const uHerbe = uniform(0.3), herbeGeo = new BufferGeometry(), herbeMat = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0, side: DoubleSide });
  {
    const p = [], n = [];                           // une touffe : quelques brins en triangle, penchés vers l'extérieur
    for (let k = 0; k < (E.light ? 5 : 6); k++) {
      const a = k * 2.4, r = 0.05 + 0.11 * hash(k, 1), x = Math.cos(a) * r, z = Math.sin(a) * r, h = 0.55 + 0.45 * hash(k, 2), o = a + 1.2, e = 0.022, f = 0.1 + 0.3 * hash(k, 3);
      p.push(x - Math.cos(o) * e, 0, z - Math.sin(o) * e, x + Math.cos(o) * e, 0, z + Math.sin(o) * e, x + Math.cos(a) * f, h, z + Math.sin(a) * f); for (let q = 0; q < 3; q++) n.push(0, 1, 0);
    }
    herbeGeo.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); herbeGeo.setAttribute("normal", new BufferAttribute(new Float32Array(n), 3));
    const t = attribute("touffe", "vec4"), th = attribute("teinteH", "vec2"), y = positionGeometry.y, { dir, v, t: tps } = E.vent;       // x, y, z du pied ; taille
    const d = length(t.xyz.sub(cameraPosition)), k = t.w.mul(smoothstep(uHerbe.mul(0.6), uHerbe, d).oneMinus()), a = th.x.mul(6.283), c = a.cos(), s = a.sin();
    const q = vec3(positionGeometry.x.mul(c).sub(positionGeometry.z.mul(s)), y.mul(VS / M), positionGeometry.x.mul(s).add(positionGeometry.z.mul(c))).mul(M).mul(k);
    const houle = tps.mul(4.2).sub(t.x.mul(dir.x).add(t.z.mul(dir.y)).mul(420)).add(th.x.mul(2)).sin().mul(0.5).add(0.7).mul(y.mul(y)).mul(v.div(32).min(1.2)).mul(0.42 * M).mul(k);
    herbeMat.positionNode = t.xyz.add(q).add(vec3(dir.x.mul(houle), 0, dir.y.mul(houle)));
    herbeMat.normalNode = transformNormalToView(vec3(0, 1, 0));
    const vert = mix(vec3(0.1, 0.15, 0.035), vec3(0.075, 0.12, 0.03), E.uHiver), paille = mix(vec3(0.34, 0.29, 0.14), vec3(0.25, 0.2, 0.12), E.uHiver);
    herbeMat.colorNode = vec4(mix(mix(vert, paille, th.y), vec3(0.75, 0.8, 0.85), max(E.uFrost.mul(0.5), E.neige().mul(0.9))).mul(varying(y).mul(0.75).add(0.45)), 1);
  }
  let pres = null;                                  // mailles de 40 m proches du tracé
  const maille = (x, z) => Math.floor(x * 25) + "," + Math.floor(z * 25);
  function voisinage() {
    if (!pres) {
      pres = new Set(); let a = null;
      for (const p of E.route || []) {
        const b = [E.toX(p[1]), E.toZ(p[0])], n = a ? Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.02) : 0;
        for (let k = 1; k <= n; k++) for (const dx of [-0.015, 0.015]) for (const dz of [-0.015, 0.015]) pres.add(maille(a[0] + (b[0] - a[0]) * k / n + dx, a[1] + (b[1] - a[1]) * k / n + dz));
        a = b;
      }
    }
    return pres;
  }
  function herbes(L) {
    voisinage();
    const G = new Map(), kg = (x, z) => Math.floor(x * 100) + "," + Math.floor(z * 100), T = [], C = [];       // axes des routes rangés par 10 m
    L.forEach((r, id) => { for (const q of r.pts) { const k = kg(q.x, q.z); (G.get(k) || G.set(k, []).get(k)).push([q.x, q.z, r.w, id]); } });
    const libre = (x, z, id) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of G.get(kg(x + i * 0.01, z + j * 0.01)) || []) if (q[3] !== id && Math.hypot(x - q[0], z - q[1]) * 1000 < Math.hypot(q[2] + 0.2, 2.5)) return false; return true; };
    L.forEach((r, id) => {
      if (r.p.urbain || r.chemin === 4 || r.pont) return;
      for (let i = 1; i < r.pts.length; i++) {
        const a = r.pts[i - 1], b = r.pts[i]; if (!pres.has(maille(a.x, a.z))) continue;
        const d = b.s - a.s, ux = (b.x - a.x) / d, uz = (b.z - a.z) / d;
        for (let s = 0; s < d; s += E.light ? 0.9 : 0.45) for (const e of [-1, 1]) {
          const h1 = hash(a.s + s + id, e), h2 = hash(a.s - s, e + id), o = e * (r.w - 0.05 + 0.25 + 3.2 * h1 * h1), m = s + h2 * 0.5, x = a.x + ux * m - uz * o, z = a.z + uz * m + ux * o;
          if (a.s + s < 7 || r.S - a.s - s < 7 || !libre(x, z, id)) continue;   // pas dans les carrefours
          T.push(x, sol(x, z), z, (0.45 + 0.75 * hash(h1, h2) ** 2) * (0.7 + 0.5 * h1)); C.push(h2, Math.min(1, hash(h2, h1) * hash(Math.floor((a.s + s) / 9), e) * 1.5));
        }
      }
    });
    if (!T.length) return null;
    const g = new InstancedBufferGeometry(); g.setAttribute("position", herbeGeo.attributes.position); g.setAttribute("normal", herbeGeo.attributes.normal);
    g.setAttribute("touffe", new InstancedBufferAttribute(new Float32Array(T), 4)); g.setAttribute("teinteH", new InstancedBufferAttribute(new Float32Array(C), 2)); g.instanceCount = T.length / 4;
    const bb = new Box3(); for (let i = 0; i < T.length; i += 4) bb.expandByPoint(V(T[i], T[i + 1], T[i + 2])); g.boundingSphere = bb.getBoundingSphere(new Sphere());
    const m = new Mesh(g, herbeMat); m.receiveShadow = E.shadows; m.layers.set(1); return m;
  }

  // --- ponts : dalle, garde-corps et piles ---
  const beton = new MeshStandardNodeMaterial({ roughness: 0.92, metalness: 0, side: DoubleSide });
  {
    const n = texture3D(E.bruit, positionWorld.mul(vec3(60, 25, 60)), 0).r, n2 = texture3D(E.bruit, positionWorld.mul(410), 0).r;
    beton.colorNode = vec4(mix(vec3(0.36, 0.35, 0.33).mul(n.mul(0.55).add(0.7)).mul(n2.mul(0.25).add(0.87)).mul(E.uWet.mul(0.3).oneMinus()), vec3(0.8, 0.83, 0.87), max(E.uFrost.mul(0.35), E.neige().mul(0.3))), 1);
  }
  function ouvrages(O, A) {
    if (!O.length) return null;
    const pos = [], libre = (x, z, soi, m, y) => A.every(r => r.pts === soi || r.pts.every((q, i) => {
      if (!i) return true;
      const p = r.pts[i - 1], ux = q.x - p.x, uz = q.z - p.z, t = Math.min(1, Math.max(0, ((x - p.x) * ux + (z - p.z) * uz) / (ux * ux + uz * uz || 1e-12)));
      return Math.hypot(p.x + ux * t - x, p.z + uz * t - z) * 1000 > r.w + m || (y != null && Math.abs((q.y ??= sol(q.x, q.z)) - y) > 2.5 * VS);
    }));
    const quad = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (const { pts, w } of O) {
      const W = w + 0.9; let av = null;
      pts.forEach((q, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b.x - a.x, b.z - a.z) || 1e-9, nx = -(b.z - a.z) / d * M, nz = (b.x - a.x) / d * M;
        const P = (o, h) => [q.x + nx * o, q.y + h * VS, q.z + nz * o];
        // pas de garde-corps là où une autre route rejoint le pont
        const g = [-1, 1].map(e => libre(q.x + nx * W * e, q.z + nz * W * e, pts, 0.2, q.y) ? 1 : 0.02);
        const T = [P(-W, g[0]), P(-W, -1.15), P(W, -1.15), P(W, g[1]), P(W - 0.25, g[1]), P(W - 0.25, 0.01), P(0.25 - W, 0.01), P(0.25 - W, g[0])];
        if (av) for (let k = 0; k < 8; k++) quad(av[k], T[k], T[(k + 1) % 8], av[(k + 1) % 8]);
        av = T;
      });
      // piles tous les 20 m environ, jamais sur la route du dessous
      const S = pts[pts.length - 1].s, n = Math.floor(S / 20);
      for (let k = 1; k <= n; k++) {
        const s = S * k / (n + 1), i = Math.max(1, pts.findIndex(q => q.s >= s)), a = pts[i - 1], b = pts[i], f = (s - a.s) / (b.s - a.s || 1), x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f, y = a.y + (b.y - a.y) * f - 1.1 * VS, bas = sol(x, z) - 1 * M;
        if (y - bas < 4 * M || !libre(x, z, pts, 1.2)) continue;
        const d = Math.hypot(b.x - a.x, b.z - a.z) || 1e-9, ux = (b.x - a.x) / d * 0.45 * M, uz = (b.z - a.z) / d * 0.45 * M, vx = -(b.z - a.z) / d * W * 0.62 * M, vz = (b.x - a.x) / d * W * 0.62 * M;
        const c = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([p, r]) => [x + ux * p + vx * r, z + uz * p + vz * r]);
        for (let j = 0; j < 4; j++) { const p = c[j], r = c[(j + 1) % 4]; quad([p[0], bas, p[1]], [r[0], bas, r[1]], [r[0], y, r[1]], [p[0], y, p[1]]); }
      }
    }
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.computeVertexNormals();
    const m = new Mesh(g, beton); m.castShadow = m.receiveShadow = E.shadows; return m;
  }
  // --- lacets serrés : la chaussée garde son profil, un mur de soutènement la porte au-dessus de l'autre bras ---
  const surMur = (x, z, dx, dz) => { const h = E.terrain.tablier(x, z, dx, dz, true); return h == null ? null : E.hy(h); };
  function murs(A) {
    const pos = [];
    for (const { pts, w } of A) for (const e of [-1, 1]) {
      let av = null;
      pts.forEach((q, i) => {
        if (q.mur == null) { av = null; return; }
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b.x - a.x, b.z - a.z) || 1e-9, nx = -(b.z - a.z) / d * M * e, nz = (b.x - a.x) / d * M * e;
        const x = q.x + nx * w, z = q.z + nz * w, y = q.mur + 0.05 * VS, bas = Math.min(sol(x, z), sol(q.x + nx * (w + 1.2), q.z + nz * (w + 1.2))), T = [x, z, y, bas - 0.4 * VS, y - bas > 0.25 * VS];
        if (av && (av[4] || T[4])) { const p = av, r = T; pos.push(p[0], p[3], p[1], r[0], r[3], r[1], r[0], r[2], r[1], p[0], p[3], p[1], r[0], r[2], r[1], p[0], p[2], p[1]); }
        av = T;
      });
    }
    if (!pos.length) return null;
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.computeVertexNormals();
    const m = new Mesh(g, beton); m.castShadow = m.receiveShadow = E.shadows; return m;
  }
  // le relief fin d'une case voisine vient d'arriver : les routes et les herbes qui y débordent se reposent dessus
  function reposer(c, cases) {
    const x0 = E.toX(c.lo0), x1 = E.toX(c.lo1), z0 = E.toZ(c.la1), z1 = E.toZ(c.la0), dans = (x, z) => x >= x0 && x <= x1 && z >= z0 && z <= z1;
    for (const v of cases) {
      if (v === c || !v.decor && !v.prov || Math.abs(v.ci - c.ci) > 1 || Math.abs(v.cj - c.cj) > 1) continue;
      for (const m of [...(v.decor ? v.decor.children : []), ...(v.prov ? v.prov.children : [])]) {
        const H = m.userData.haut, t = m.geometry && m.geometry.attributes.touffe, a = H ? m.geometry.attributes.position : t; if (!a) continue;
        const e = a.itemSize, A = a.array; let n = 0;
        for (let i = 0, k = 0; i < A.length; i += e, k++) if (dans(A[i], A[i + 2]) && !(H && H[k] !== H[k])) { const x = m.userData.axe, y = x && surMur(x[k * 4], x[k * 4 + 1], x[k * 4 + 2], x[k * 4 + 3]); A[i + 1] = (y ?? sol(A[i], A[i + 2])) + (H ? H[k] : 0); n++; }
        if (n) a.needsUpdate = true;
      }
    }
    poserRuban(dans);
  }

  function routes(c, feats) {
    const etr = zone(c) !== "fr";
    const pos = [], rue = [], bout = [], idx = [], nor = [], haut_ = [], axe = [], A = [], O = [];
    // nombre de tronçons à chaque extrémité : au-delà de deux, c'est un carrefour
    const cle = p => p[0].toFixed(6) + "," + p[1].toFixed(6), deg = new Map();
    const L = [];
    for (const f of feats) {
      const g = f.geometry, p = f.properties; if (!g) continue;
      if (/^-/.test(p.position_par_rapport_au_sol || "") || /Escalier|Bac|Fictif/.test(p.nature)) continue;
      for (const l of g.type === "LineString" ? [g.coordinates] : g.coordinates) {
        if (l.length < 2) continue;
        const chemin = /Sentier/.test(p.nature) ? 4 : /Chemin|empierrée/.test(p.nature) ? 3 : 0;
        if (chemin < 3) for (const q of [l[0], l[l.length - 1]]) deg.set(cle(q), (deg.get(cle(q)) || 0) + 1);
        if (l[0][0] < c.lo0 || l[0][0] >= c.lo1 || l[0][1] < c.la0 || l[0][1] >= c.la1) continue;      // prise par la case voisine
        L.push({ l, p, chemin });
      }
    }
    const imp = o => +o.p.importance || 6;
    L.sort((a, b) => b.chemin - a.chemin || imp(b) - imp(a));               // les grandes routes par-dessus les petites
    for (const { l, p, chemin } of L) {
      let lg = p.largeur_de_chaussee; if (!(lg > 1)) lg = chemin === 4 ? 1.3 : chemin === 3 ? 2.6 : 4.2;
      const w = lg / 2 + (chemin ? 0 : 0.35), sens = p.sens_de_circulation === "Double sens" || p.sens_de_circulation == null;
      const genre = chemin || (/Rond/.test(p.nature) || !sens ? 2 : lg >= 5 && imp({ p }) <= 5 ? 1 : 0);
      // points tous les 5 m au plus, à plat
      const pts = []; let S = 0;
      for (let i = 0; i < l.length; i++) {
        const x = E.toX(l[i][0]), z = E.toZ(l[i][1]);
        if (i) {
          const a = pts[pts.length - 1], d = Math.hypot(x - a.x, z - a.z) * 1000, n = Math.ceil(d / 5); if (d < 0.2) continue;
          for (let k = 1; k < n; k++) pts.push({ x: a.x + (x - a.x) * k / n, z: a.z + (z - a.z) * k / n, s: S + d * k / n });
          S += d;
        }
        pts.push({ x, z, s: S });
      }
      if (pts.length < 2) continue;
      // pont : le profil calculé avec le relief fin, et un ouvrage en béton sous la chaussée
      const pont = E.terrain.profil(c, l);
      if (pont) { let k = 1; const T = pont.pts; for (const q of pts) { while (k < T.length - 1 && T[k].s < q.s) k++; const a = T[k - 1], b = T[k]; q.y = E.hy(a.h + (b.h - a.h) * Math.min(1, Math.max(0, (q.s - a.s) / (b.s - a.s || 1)))); } O.push({ pts, w }); }
      A.push({ pts, w, p, chemin, S, pont });
      const c0 = (deg.get(cle(l[0])) || 0) > 2, c1 = (deg.get(cle(l[l.length - 1])) || 0) > 2;
      const zebre = !chemin && p.urbain && S > 26 && lg >= 4 && hash(l[0][0] * 1e4, l[0][1] * 1e4) > 0.45 ? 1 : 0;
      const haut = (0.16 + 0.03 * (6 - imp({ p }))) * M, o = pos.length / 3;
      pts.forEach((q, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b.x - a.x, b.z - a.z) || 1e-9;
        // aux angles, l'écartement compense la coupe en biais (plafonné)
        let k = 1;
        if (i && i < pts.length - 1) { const d1 = Math.hypot(q.x - a.x, q.z - a.z) || 1e-9, co = ((q.x - a.x) * (b.x - a.x) + (q.z - a.z) * (b.z - a.z)) / (d1 * d); k = Math.min(1.6, 1 / Math.max(0.5, co)); }
        const nx = -(b.z - a.z) / d * w * M * k, nz = (b.x - a.x) / d * w * M * k, dj = Math.min(c0 ? q.s : 99, c1 ? S - q.s : 99, 99);
        if (!pont && chemin < 3) q.mur = surMur(q.x, q.z, b.x - a.x, b.z - a.z);
        // le sol entre les deux bords peut être plus haut qu'eux (relief moins précis hors de France, lacets serrés) : la chaussée passe dessus
        let sup = 0;
        if (!pont && chemin < 3 && q.mur == null && (etr || voisinage().has(maille(q.x, q.z)))) {
          const yb = (sol(q.x + nx, q.z + nz) + sol(q.x - nx, q.z - nz)) / 2, f = b === q ? 0 : 0.5, xm = q.x + (b.x - q.x) * f, zm = q.z + (b.z - q.z) * f;
          for (const t of [-0.5, 0, 0.5]) sup = Math.max(sup, sol(q.x + nx * t, q.z + nz * t) - yb, sol(xm + nx * t, zm + nz * t) - (yb + (sol(b.x + nx, b.z + nz) + sol(b.x - nx, b.z - nz)) / 2) / 2);
          sup = Math.min(0.7 * VS, sup);
        }
        for (const e of [-1, 1]) {
          const x = q.x + nx * e, z = q.z + nz * e;
          axe.push(q.x, q.z, b.x - a.x, b.z - a.z);
          pos.push(x, (pont ? q.y : q.mur ?? sol(x, z)) + haut + sup, z); haut_.push(pont ? NaN : haut + sup); nor.push(0, 1, 0); rue.push(q.s, w * e, w, genre); bout.push(dj, zebre);
        }
        if (i) { const j = o + i * 2; idx.push(j - 2, j - 1, j, j - 1, j + 1, j); }
      });
    }
    if (!idx.length) return [];
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3));
    g.setAttribute("rue", new BufferAttribute(new Float32Array(rue), 4)); g.setAttribute("bout", new BufferAttribute(new Float32Array(bout), 2)); g.setIndex(idx);
    const m = new Mesh(g, rueMat); m.receiveShadow = E.shadows; m.renderOrder = 1; m.userData.haut = haut_; m.userData.axe = axe; return [m, herbes(A), ouvrages(O, A), murs(A)].filter(Boolean);
  }

  // --- repères du paysage ---
  const mat = new MeshStandardNodeMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, side: DoubleSide });
  const cable = new LineBasicNodeMaterial({ color: 0x1b1e22, transparent: true, opacity: 0.55 });
  const _m = new Matrix4(), _q = new Quaternion(), _up = V(0, 1, 0), _s = V(1, 1, 1);
  const teinter = (g, c) => {
    const G = g.index ? g.toNonIndexed() : g, n = G.attributes.position.count, a = new Float32Array(n * 3), k = new Color(c);
    for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3);
    G.setAttribute("color", new BufferAttribute(a, 3)); G.deleteAttribute("uv"); return G;
  };
  const boite = (w, h, d, x, y, z, c) => teinter(new BoxGeometry(w, h, d).translate(x, y + h / 2, z), c);
  const barre = (a, b, e, c) => { const d = b.clone().sub(a), l = d.length(); return teinter(new BoxGeometry(e, l, e).translate(0, l / 2, 0).applyMatrix4(_m.compose(a, _q.setFromUnitVectors(_up, d.normalize()), _s)), c); };
  // chaque modèle est construit en mètres, pied à l'origine
  function clocher(h) {
    const p = 0xbfb096, s = 0x3f444c, t = h * 0.56, w = 5.2;
    return [boite(w, t, w, 0, 0, 0, p), boite(w + 0.6, 0.5, w + 0.6, 0, t - 0.5, 0, 0xa89a80), boite(w + 0.4, 0.4, w + 0.4, 0, t * 0.62, 0, 0xa89a80),
      ...[0, 1, 2, 3].flatMap(k => { const a = k * Math.PI / 2, dx = Math.sin(a), dz = Math.cos(a), r = w / 2 + 0.05;   // abat-son des cloches, cadran
        return [-0.9, 0.9].map(e => boite(dx ? 0.12 : 1, 2.9, dz ? 0.12 : 1, dx * r + dz * e, t * 0.68, dz * r + dx * e, 0x2a2622)).concat(teinter(new CylinderGeometry(0.8, 0.8, 0.1, 14).rotateX(Math.PI / 2).rotateY(a).translate(dx * r, t * 0.5, dz * r), 0xe9e4d6)); }),
      teinter(new ConeGeometry(w * 0.74, h - t, 4).rotateY(Math.PI / 4).translate(0, t + (h - t) / 2, 0), s), barre(V(0, h - 0.3, 0), V(0, h + 1.6, 0), 0.12, 0x222222), barre(V(-0.5, h + 0.9, 0), V(0.5, h + 0.9, 0), 0.12, 0x222222)];
  }
  function chateauEau(h, r) {
    const b = 0xcfcabd, f = r * 0.42, P = [[0, 0], [f * 1.1, 0], [f, h * 0.1], [f * 0.92, h * 0.55], [r, h * 0.76], [r, h * 0.95], [r * 0.93, h], [0, h + r * 0.12]].map(q => new Vector2(...q));
    const g = [teinter(new LatheGeometry(P, 20), b), teinter(new CylinderGeometry(r * 1.02, r * 1.02, 0.5, 20, 1, true).translate(0, h * 0.94, 0), 0x9c978a), boite(1, 2.2, 0.2, 0, 0, f * 1.08, 0x3a4248)];
    return g;
  }
  function pylone(h, a) {
    const k = 0x8d949a, G = [], e = 0.22, b = h * 0.1, t = 0.7, H = [0, h * 0.2, h * 0.38, h * 0.54, h * 0.68, h * 0.82, h], rr = y => Math.max(t, b + (t - b) * Math.min(1, y / (h * 0.68)));
    for (let i = 1; i < H.length; i++) for (let s = 0; s < 4; s++) {
      const c = (j, y) => { const r = rr(y) / 1.4, q = (s + j) % 4; return V([1, 1, -1, -1][q] * r, y, [1, -1, -1, 1][q] * r); };
      G.push(barre(c(0, H[i - 1]), c(0, H[i]), e, k), barre(c(0, H[i - 1]), c(1, H[i]), e * 0.6, k), barre(c(1, H[i - 1]), c(0, H[i]), e * 0.6, k));
    }
    for (const [y, l] of BRAS(h)) for (const s of [-1, 1]) G.push(barre(V(0, y, 0), V(s * l, y + 0.3, 0), e, k), barre(V(0, y + h * 0.045, 0), V(s * l, y + 0.3, 0), e * 0.7, k), barre(V(s * l, y + 0.3, 0), V(s * l, y - 1.6, 0), 0.16, 0x5d4a3c));
    for (const g of G) g.rotateY(a);
    return G;
  }
  const BRAS = h => [[h * 0.68, h * 0.17], [h * 0.8, h * 0.22], [h * 0.92, h * 0.15]];
  function antenne(h) {
    const G = [];
    for (let i = 0; i < 6; i++) { const y0 = h * i / 6, y1 = h * (i + 1) / 6, c = i % 2 ? 0xe8e8e4 : 0xb8402c; for (let s = 0; s < 3; s++) { const a = s * 2.094, b = a + 2.094, r = 0.6; G.push(barre(V(Math.cos(a) * r, y0, Math.sin(a) * r), V(Math.cos(a) * r, y1, Math.sin(a) * r), 0.13, c), barre(V(Math.cos(a) * r, y0, Math.sin(a) * r), V(Math.cos(b) * r, y1, Math.sin(b) * r), 0.08, c)); } }
    for (let s = 0; s < 3; s++) { const a = s * 2.094; G.push(boite(0.4, 2.2, 0.4, Math.cos(a) * 1.1, h - 3, Math.sin(a) * 1.1, 0xdcdcd8)); }
    return G;
  }
  const cheminee = h => [teinter(new CylinderGeometry(h * 0.03 + 0.4, h * 0.045 + 0.7, h, 14).translate(0, h / 2, 0), 0x9a5f4a), teinter(new CylinderGeometry(h * 0.03 + 0.65, h * 0.03 + 0.65, 0.8, 14).translate(0, h - 0.6, 0), 0x7c4a3a)];

  function reperes(c, { ponct, res, pyl, lig }) {
    const G = [], C = [], dans = (lo, la) => lo >= c.lo0 && lo < c.lo1 && la >= c.la0 && la < c.la1;
    const poser = (gs, lo, la, y0) => { const x = E.toX(lo), z = E.toZ(la), g = mergeGeometries(gs); g.scale(M, VS, M).translate(x, y0 ?? sol(x, z) - 0.5 * M, z); G.push(g); };
    for (const f of ponct) {
      const [lo, la] = f.geometry.coordinates, n = f.properties.nature, h = f.properties.hauteur; if (!dans(lo, la)) continue;
      if (n === "Clocher") poser(clocher(h || 19 + 9 * hash(lo * 1e4, la * 1e4)), lo, la);
      else if (n === "Antenne") poser(antenne(Math.min(h || 30, 80)), lo, la);
      else if (n === "Cheminée") poser(cheminee(h || 25), lo, la);
    }
    for (const f of res) {
      if (f.properties.nature !== "Château d'eau") continue;
      const g = f.geometry, r = g.type === "Polygon" ? g.coordinates[0] : g.coordinates[0][0];
      const los = r.map(p => p[0]), las = r.map(p => p[1]), lo = (Math.min(...los) + Math.max(...los)) / 2, la = (Math.min(...las) + Math.max(...las)) / 2;
      if (dans(lo, la)) poser(chateauEau(Math.max(12, f.properties.hauteur || 26), Math.min(12, Math.max(3.5, (Math.max(...las) - Math.min(...las)) * 111200 / 2))), lo, la);
    }
    // lignes : direction de chaque pylône d'après la ligne qui y passe, câbles tendus d'un pylône au suivant
    const H = new Map(), k5 = p => p[0].toFixed(5) + "," + p[1].toFixed(5);
    for (const f of pyl) H.set(k5(f.geometry.coordinates), { p: f.geometry.coordinates, h: Math.min(f.properties.hauteur || 28, 65), a: null });
    for (const f of lig) for (const l of f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates) {
      const T = l.map((p, i) => {
        const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], x = E.toX(p[0]), z = E.toZ(p[1]), an = Math.atan2(-(E.toZ(b[1]) - E.toZ(a[1])), E.toX(b[0]) - E.toX(a[0])) + Math.PI / 2;
        const P = H.get(k5(p)); if (P && P.a == null) P.a = an;
        return { x, z, an, h: P ? P.h : 28, lo: p[0], la: p[1] };
      });
      for (let i = 1; i < T.length; i++) {
        const A = T[i - 1], B = T[i]; if (!dans(A.lo, A.la)) continue;
        const D = Math.hypot(B.x - A.x, B.z - A.z) * 1000, ya = sol(A.x, A.z), yb = sol(B.x, B.z), n = 10, ba = BRAS(A.h), bb = BRAS(B.h);
        for (let q = 0; q < 3; q++) for (const s of [-1, 1]) {
          const at = t => { const x = A.x + (B.x - A.x) * t, z = A.z + (B.z - A.z) * t, l = (ba[q][1] * (1 - t) + bb[q][1] * t) * s * M, an = A.an * (1 - t) + B.an * t;
            const h = (ba[q][0] - 1.6) * (1 - t) + (bb[q][0] - 1.6) * t - 4 * Math.min(9, D * 0.03) * t * (1 - t); return [x + Math.cos(an) * l, ya + (yb - ya) * t + h * VS, z - Math.sin(an) * l]; };
          for (let k = 0; k < n; k++) C.push(...at(k / n), ...at((k + 1) / n));
        }
      }
    }
    for (const P of H.values()) if (dans(P.p[0], P.p[1])) poser(pylone(P.h, P.a || 0), P.p[0], P.p[1]);
    const out = [];
    if (G.length) { const m = new Mesh(mergeGeometries(G), mat); m.castShadow = m.receiveShadow = E.shadows; out.push(m); }
    if (C.length) { const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(C), 3)); const m = new LineSegments(g, cable); m.renderOrder = 2; out.push(m); }
    return out;
  }

  // les repères sont peu nombreux : une seule demande par couche pour tout le parcours
  let tous = null;
  async function liste(wfs) {
    const lo = E.route.map(p => p[1]), la = E.route.map(p => p[0]), m = 0.06;
    const b = { lo0: Math.min(...lo) - m, lo1: Math.max(...lo) + m, la0: Math.min(...la) - m, la1: Math.max(...la) + m }, vide = () => [];
    const [ponct, res, pyl, lig] = await Promise.all([wfs("construction_ponctuelle", b, "geometrie,nature,hauteur"), wfs("reservoir", b, "geometrie,nature,hauteur"), wfs("pylone", b, "geometrie,hauteur"), wfs("ligne_electrique", b, "geometrie")].map(p => p.catch(vide)));
    return { ponct, res, pyl, lig };
  }
  // charge le décor d'une case ; wfs.ign ou wfs.osm(couche, case, champs) → liste d'objets
  async function charger(c, wfs, rues) {
    c.decor = new Group(); c.decor.visible = E.actif(); E.scene.add(c.decor);
    await Promise.all([
      rues.then(f => { if (c.dead) return; for (const m of routes(c, f)) c.decor.add(m); c.pose = true; retirer(c); E.kick(); }),
      zone(c) === "fr" ? null : wfs.osm("construction_ponctuelle", c).then(ponct => { if (c.dead) return; for (const m of reperes(c, { ponct, res: [], pyl: [], lig: [] })) c.decor.add(m); E.kick(); }),
      (tous ||= liste(wfs.ign)).then(t => { if (c.dead) return; for (const m of reperes(c, t)) c.decor.add(m); E.kick(); })
    ]).catch(x => { if (!c.dead) console.warn("Routes ou repères absents", c.ci, c.cj, x); });
  }
  // route tirée du tracé seul, le temps que la vraie carte des routes arrive
  function provisoire(c, f) { if (!f.length) return; retirer(c); c.prov = new Group(); c.prov.visible = E.actif(); E.scene.add(c.prov); for (const m of routes(c, f)) c.prov.add(m); E.kick(); }
  const jeter = g => { E.scene.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); };
  function retirer(c) { if (c.prov) { jeter(c.prov); c.prov = null; } }
  function oublier(c) { retirer(c); if (!c.decor) return; jeter(c.decor); c.decor = null; }

  // --- ruban du tracé ---
  const uT = uniform(0);
  let ruban = null;
  const rubMat = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide });
  {
    // au loin, le ruban s'élargit un peu pour rester lisible, et se soulève pour ne pas s'enfoncer dans le relief
    const cote = attribute("cote", "vec3"), s = attribute("dist", "float"), d = length(positionLocal.sub(cameraPosition)), lg = max(0.55 * M, d.mul(0.0016));
    rubMat.positionNode = positionLocal.add(vec3(cote.x, 0, cote.z).mul(lg)).add(vec3(0, d.mul(0.0012).add(0.42 * M), 0));
    const v = cote.y, dv = varying(d);
    const p = fwidth(v).add(1e-3), av = fract(s.div(9).sub(uT.mul(1.1)).add(abs(v).mul(0.16))), ap = fwidth(s).div(9).add(0.01);
    const chevron = smoothstep(0, ap, av).mul(smoothstep(0.3, float(0.3).add(ap), av).oneMinus()).mul(smoothstep(0.15, 0.5, dv).oneMinus());
    const rives = smoothstep(0.72, float(0.72).add(p), abs(v));
    rubMat.colorNode = vec4(mix(vertexColor().rgb, vec3(1), chevron.mul(0.8)), 1);
    rubMat.opacityNode = smoothstep(0, p.mul(1.5), abs(v).oneMinus()).mul(max(max(chevron.mul(0.95), rives.mul(0.9)), mix(0.42, 0.9, smoothstep(0.08, 0.4, dv))));
  }
  // couleur de chaque tronçon selon le vent (face, travers, dos), sur un cap lissé
  function colorer() {
    if (!ruban) return;
    const { pts, g } = ruban, a = g.attributes.color, wf = (E.windFrom() || 0) * Math.PI / 180, c = [0, 0, 0];
    const lisse = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[Math.max(0, i - 3)], q = pts[Math.min(pts.length - 1, i + 3)], h = Math.cos(wf - Math.atan2(q.x - p.x, -(q.z - p.z)));
      lisse.push(E.teinte ? E.teinte(i / (pts.length - 1)) : h > 0.4 ? E.colors.head : h < -0.4 ? E.colors.tail : E.colors.cross);
    }
    lisse.forEach((k, i) => { k.toArray(c); a.array.set(c, i * 6); a.array.set(c, i * 6 + 3); });
    a.needsUpdate = true;
  }
  function poserRuban(dans) {
    if (!ruban) return; const { pts, g } = ruban, a = g.attributes.position, e = g.attributes.cote, C = E.courbe; let n = 0;
    // le tracé a pu être calé sur la route depuis
    if (C.caler) pts.forEach(q => { if (!dans(q.x, q.z)) return; const p = C.getPointAt(q.s / (C.L * 1000)); q.x = p.x; q.z = p.z; });
    pts.forEach((q, i) => {
      if (!dans(q.x, q.z)) return; if (C.caler) { const p = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b.x - p.x, b.z - p.z) || 1e-9; for (const k of [0, 3]) { const v = k ? -1 : 1; a.array[i * 6 + k] = q.x; a.array[i * 6 + k + 2] = q.z; e.array[i * 6 + k] = v * (b.z - p.z) / d; e.array[i * 6 + k + 2] = -v * (b.x - p.x) / d; } e.needsUpdate = true; }
      const p = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      a.array[i * 6 + 1] = a.array[i * 6 + 4] = route(q.x, q.z, b.x - p.x, b.z - p.z); n++;
    });
    // un point qui tomberait seul du tablier entre deux points posés dessus
    for (let i = 1; n && i < pts.length - 1; i++) { if (!dans(pts[i].x, pts[i].z)) continue; const u = a.array[i * 6 - 5], v = a.array[i * 6 + 7]; if (a.array[i * 6 + 1] < Math.min(u, v) - 2 * VS) a.array[i * 6 + 1] = a.array[i * 6 + 4] = (u + v) / 2; }
    if (n) a.needsUpdate = true;
  }
  // cale le tracé sur les routes d'une case, dès qu'elles sont connues
  function caler(c, feats) {
    if (!E.courbe || !E.courbe.caler) return; const S = [];
    for (const f of feats) for (const l of lignes(f)) { const p = f.properties, k = genreChemin(p), s = p.sens_de_circulation, u = /inverse/i.test(s) ? -1 : /direct/i.test(s) ? 1 : 0; for (let i = 1; i < l.length; i++) { const a = l[u < 0 ? i : i - 1], b = l[u < 0 ? i - 1 : i]; S.push([E.toX(a[0]), E.toZ(a[1]), E.toX(b[0]), E.toZ(b[1]), k === 4 ? 2 : k ? 0.8 : 0, u]); } }
    const m = 0.03, b = [E.toX(c.lo0), E.toX(c.lo1), E.toZ(c.la1), E.toZ(c.la0)];
    if (E.courbe.caler(S, b)) poserRuban((x, z) => x > b[0] - m && x < b[1] + m && z > b[2] - m && z < b[3] + m);
  }
  function tracer() {
    if (ruban || !E.courbe) return;
    // la même courbe que celle du cycliste, un point tous les 6 m
    const C = E.courbe, pts = [], nb = Math.ceil(C.L * 1000 / 6);
    for (let k = 0; k <= nb; k++) { const p = C.getPointAt(k / nb); pts.push({ x: p.x, z: p.z, s: C.L * 1000 * k / nb }); }
    const n = pts.length, pos = new Float32Array(n * 6), cote = new Float32Array(n * 6), dist = new Float32Array(n * 2), idx = [];
    pts.forEach((q, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.z - a.z) || 1e-9, y = route(q.x, q.z, b.x - a.x, b.z - a.z);
      pos.set([q.x, y, q.z, q.x, y, q.z], i * 6); cote.set([(b.z - a.z) / d, -1, -(b.x - a.x) / d, -(b.z - a.z) / d, 1, (b.x - a.x) / d], i * 6); dist.set([q.s, q.s], i * 2);
      if (i) { const j = i * 2; idx.push(j - 2, j - 1, j, j - 1, j + 1, j); }
    });
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(pos, 3)); g.setAttribute("cote", new BufferAttribute(cote, 3)); g.setAttribute("dist", new BufferAttribute(dist, 1));
    g.setAttribute("color", new BufferAttribute(new Float32Array(n * 6), 3)); g.setIndex(idx);
    const m = new Mesh(g, rubMat); m.frustumCulled = false; m.renderOrder = 2; E.scene.add(m);
    ruban = { m, g, pts }; colorer();
  }
  return { charger, caler, provisoire, oublier, colorer, reposer, setOn(v) { if (v) tracer(); if (ruban) ruban.m.visible = v; }, temps(t) { uT.value = t; } };
}
