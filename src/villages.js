// Villages vus d'avion : chaque bâtiment de la BD TOPO (tools/relief/batiments.py) à sa place, à sa hauteur, avec son
// toit à pans ou plat et la couleur relevée sur la photo aérienne. Les fichiers (un par tuile) sont demandés au premier
// survol ; seules les cases proches de la caméra sont envoyées à la carte graphique.
import {
  BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, MeshStandardNodeMaterial, Sphere, Vector3
} from "three/webgpu";
import { Fn, attribute, cos, float, fract, luminance, length, max, mix, positionGeometry, positionWorld, sin, smoothstep, step, uniform, varying, vec3, vec4 } from "three/tsl";

const NC = 16;

export function makeVillages(E) {
  const { light, scene, kick } = E, { uNuit, uWet, uFrost } = E.roadU, HAUT = 1.25;     // hauteurs un peu exagérées, comme le relief
  const uR = uniform(light ? 2.6 : 6.5), uCam = uniform(new Vector3());
  // forme commune : x, z dans le rectangle (−½…½) ; y : 0 pied, 1 gouttière, 2 faîte ; « toit » : 1 pour les pans
  const pos = [], toit = [], face = (t, ...p) => { for (const k of p.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) { pos.push(...p[k]); toit.push(t); } };
  const h = 0.5;
  face(0, [-h, 0, h], [h, 0, h], [h, 1, h], [-h, 1, h]); face(0, [h, 0, -h], [-h, 0, -h], [-h, 1, -h], [h, 1, -h]);
  face(0, [h, 0, h], [h, 0, -h], [h, 1, -h], [h, 1, h]); face(0, [-h, 0, -h], [-h, 0, h], [-h, 1, h], [-h, 1, -h]);
  face(0, [-h, 1, h], [h, 1, h], [0, 2, h]); face(0, [h, 1, -h], [-h, 1, -h], [0, 2, -h]);
  face(1, [h, 1, h], [h, 1, -h], [0, 2, -h], [0, 2, h]); face(1, [-h, 1, -h], [-h, 1, h], [0, 2, h], [0, 2, -h]);
  const aPos = new BufferAttribute(new Float32Array(pos), 3), aToit = new BufferAttribute(new Float32Array(toit), 1);
  const aNor = new BufferAttribute(new Float32Array(pos.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3);

  const m = new MeshStandardNodeMaterial({ roughness: 0.92, metalness: 0, flatShading: true });
  const a = attribute("bat", "vec4"), b = attribute("bat2", "vec4"), c = attribute("coul", "vec4");   // x, z, largeur, longueur ; pied, hauteur, angle, faîte
  m.positionNode = Fn(() => {
    const p = positionGeometry, co = cos(b.z), si = sin(b.z), u = p.x.mul(a.z), v = p.z.mul(a.w);
    const x = a.x.add(u.mul(co)).sub(v.mul(si)), z = a.y.add(u.mul(si)).add(v.mul(co));
    // les maisons sortent du sol en entrant dans le rayon affiché
    const k = smoothstep(uR.mul(0.78), uR, length(vec3(a.x, uCam.y, a.y).sub(vec3(uCam.x, 0, uCam.z)))).oneMinus();
    const y = mix(float(-0.004), b.y, p.y.min(1)).add(b.w.mul(max(p.y.sub(1), 0)));
    return vec3(x, b.x.add(y.mul(k)).sub(k.oneMinus().mul(0.006)), z);
  })();
  const t = varying(attribute("toit", "float")), rgb = varying(c.rgb), g = varying(c.a), hy = varying(positionGeometry.y);
  const crepi = mix(mix(vec3(0.62, 0.55, 0.43), vec3(0.7, 0.66, 0.58), fract(g.mul(7.1))), vec3(0.42, 0.36, 0.29), step(0.8, fract(g.mul(3.7))));
  const lin = rgb.mul(rgb).mul(rgb.mul(0.2).add(0.8)), l = luminance(lin);
  let col = mix(crepi.mul(0.62).mul(smoothstep(0, 1, hy).mul(0.45).add(0.55)), max(mix(vec3(l), lin, 1.35), 0).mul(1.02), step(0.5, t));
  col = mix(col, vec3(0.86, 0.9, 0.95), max(uFrost.mul(0.7), E.neige().mul(0.95)).mul(t)).mul(uWet.mul(0.25).oneMinus());
  m.colorNode = vec4(E.ensoleiller(m, col, E.nuees(positionWorld).oneMinus(), true), 1);
  m.emissiveNode = vec3(1, 0.62, 0.28).mul(uNuit).mul(t.oneMinus()).mul(step(0.45, fract(g.mul(11.3)))).mul(0.5);

  const tuiles = new Map();
  async function charger(t) {
    if (tuiles.has(t.nom)) return;
    const T = { t, cases: null }; tuiles.set(t.nom, T);
    try {
      const lu = await E.lire(E.base + t.fichiers.bati), NC = t.nc || 16;
      const buf = E.direct ? await lu.arrayBuffer() : await new Response(lu.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), dv = new DataView(buf), n = dv.getUint32(0, true), pal = new Uint8Array(buf, 4, 768);
      let o = 4 + 768 + NC * NC * 4;
      const c16 = () => { const r = o; o += n * 2; return r; }, c8 = () => { const r = new Uint8Array(buf, o, n); o += n; return r; };
      T.n = n; T.dv = dv; T.pal = pal; T.x = c16(); T.z = c16(); T.w = c8(); T.l = c8(); T.an = c8(); T.h = c8(); T.c = c8(); T.cases = [];
      const ox = E.toX(t.lo0), oz = E.toZ(t.la1), sx = (E.toX(t.lo1) - ox) / NC, sz = (E.toZ(t.la0) - oz) / NC;
      for (let k = 0, d = 0; k < NC * NC; k++) { const nb = dv.getUint32(4 + 768 + k * 4, true); T.cases.push({ d, nb, x: ox + sx * (k % NC + 0.5), z: oz + sz * ((k / NC | 0) + 0.5), mesh: null }); d += nb; }
      T.boite = [ox, oz, sx * NC, sz * NC]; kick();
    } catch (e) { console.warn("Bâtiments absents", t.nom, e); }
  }
  // parcours chargé : blocs de ~4 km fabriqués à la demande, les plus proches de la caméra d'abord
  let attente = [], enCours = 0;
  const file = l => { if (!attente.length) attente = l.filter(t => !tuiles.has(t.nom)); };
  function suivants(x, z) {
    while (attente.length && enCours < 3) {
      let b = 0, m = 1e9; attente.forEach((t, k) => { const d = Math.hypot(E.toX((t.lo0 + t.lo1) / 2) - x, E.toZ((t.la0 + t.la1) / 2) - z); if (d < m) { m = d; b = k; } });
      enCours++; charger(attente.splice(b, 1)[0]).finally(() => { enCours--; });
    }
  }
  const cote = v => (v / 255) ** 2 * 0.22;                               // km
  function creer(T, q) {
    const A = new Float32Array(q.nb * 4), B = new Float32Array(q.nb * 4), C = new Uint8Array(q.nb * 4), [ox, oz, sx, sz] = T.boite; let y0 = 1e9;
    for (let i = 0; i < q.nb; i++) {
      const k = q.d + i, x = ox + T.dv.getUint16(T.x + k * 2, true) / 65535 * sx, z = oz + T.dv.getUint16(T.z + k * 2, true) / 65535 * sz, w = cote(T.w[k]), l = cote(T.l[k]);
      const y = E.hy(E.elevXZ(x, z)); y0 = Math.min(y0, y);
      A.set([x, z, w, l], i * 4);
      B.set([y, T.h[k] / 4000 * HAUT, (T.an[k] >> 1) / 128 * Math.PI, T.an[k] & 1 ? 0 : Math.min(w * 0.45, 0.0048) * HAUT], i * 4);
      const p = T.c[k] * 3; C.set([T.pal[p], T.pal[p + 1], T.pal[p + 2], (k * 97) & 255], i * 4);
    }
    const g = new InstancedBufferGeometry();
    g.setAttribute("position", aPos); g.setAttribute("normal", aNor); g.setAttribute("toit", aToit);
    g.setAttribute("bat", new InstancedBufferAttribute(A, 4)); g.setAttribute("bat2", new InstancedBufferAttribute(B, 4)); g.setAttribute("coul", new InstancedBufferAttribute(C, 4, true));
    g.instanceCount = q.nb; g.boundingSphere = new Sphere(new Vector3(q.x, y0, q.z), 1.25);
    q.mesh = new Mesh(g, m); q.mesh.receiveShadow = true; scene.add(q.mesh);
  }
  let actif = false, nb = 0;
  function maj(camera) {
    uCam.value.copy(camera.position); uCam.value.y = Math.max(0, camera.position.y - E.hy(E.elevXZ(camera.position.x, camera.position.z)));
    const R = uR.value, { x, y, z } = uCam.value; if (actif) suivants(x, z); let neuf = 0; nb = 0;
    for (const T of tuiles.values()) if (T.cases) for (const q of T.cases) {
      if (!q.nb) continue;
      const d = Math.hypot(Math.max(0, Math.abs(q.x - x) - 0.8), Math.max(0, Math.abs(q.z - z) - 0.8), y);
      const v = actif && d < R;
      if (v && !q.mesh && neuf < 3) { creer(T, q); neuf++; }
      if (q.mesh) { q.mesh.visible = v; if (v) nb += q.nb; else if (d > R * 1.6 || !actif && d > R) { scene.remove(q.mesh); q.mesh.geometry.dispose(); q.mesh = null; } }
    }
  }
  return { file, charger, maj, montrer: v => { actif = v; }, uR, nombre: () => nb };
}
