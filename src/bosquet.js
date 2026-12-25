// Arbres modelés dans Blender (modeles.js), pour les plus proches du cycliste : vraies branches en volume, feuilles ou ramilles.
// Plus loin, proche.js garde ses arbres simples ; entre les deux, l'un se fond dans l'autre selon la distance.
import { InstancedMesh, InstancedBufferAttribute, MeshStandardNodeMaterial, DoubleSide, Object3D, Color, Vector2, DynamicDrawUsage } from "three/webgpu";
import { attribute, uniform, texture, texture3D, uv, vec3, vec4, float, mix, max, min, pow, dot, clamp, step, smoothstep, length, sin, fwidth, normalize, normalViewGeometry, normalWorldGeometry, transformDirection, cameraViewMatrix, positionGeometry, positionLocal, positionWorld, cameraPosition, diffuseColor, interleavedGradientNoise, screenCoordinate } from "three/tsl";

const PAS = 11, MARGE = 0.03;                      // valeurs par arbre dans la liste ; avance (km) préparée à chaque tri
export function makeBosquet(E) {
  const { light, scene } = E, CS = E.shadows, MAX = light ? 70 : 200, RAY = light ? 0.085 : 0.125;
  const uC = uniform(new Vector2()), uR = uniform(0), t2 = E.vent;
  const dist = length(attribute("centre", "vec3").xz.sub(uC)), grain = interleavedGradientNoise(screenCoordinate.xy.add(3)).mul(0.96).add(0.02);
  const fondu = smoothstep(uR.mul(0.84), uR, dist);
  // arbres simples : repliés sur un point là où un arbre modelé les remplace, puis de plus en plus présents
  const simple = { place: p => mix(attribute("centre", "vec3"), p, step(uR.mul(0.84), dist)), voile: step(grain, fondu.max(step(uR, 0.001))) };
  const place = p => mix(attribute("centre", "vec3"), p, step(dist, uR)), voile = step(grain, fondu).oneMinus();
  let pieces = null, T = new Float32Array(0), nT = 0, hiver = false, at = null, on = false;

  function installer(M) {
    const { balance, recul } = E, blanc = vec3(0.86, 0.9, 0.95), neige = max(E.uFrost.mul(0.45), E.neige());
    const h = clamp(positionGeometry.y, 0, 1).mul(0.85), couche = o => { const m = new MeshStandardNodeMaterial({ alphaTest: 0.4, side: DoubleSide, ...o }); m.alphaToCoverage = E.msaa; m.normalNode = normalize(normalViewGeometry); return m; };
    const ecorce = couche({ roughness: 1, side: 0 });
    {
      const n = texture3D(E.bruit, positionWorld.mul(vec3(900, 160, 900)), 0).r;
      ecorce.colorNode = vec4(mix(vec3(0.085, 0.072, 0.058), vec3(0.22, 0.19, 0.155), smoothstep(0.25, 0.75, n)).mul(mix(1, 0.8, h)).mul(mix(1, vec3(6), neige.mul(smoothstep(0.35, 0.8, normalWorldGeometry.y)).mul(0.8))), 1);
      ecorce.opacityNode = recul.mul(voile); ecorce.positionNode = place(balance(h));
    }
    // cartes de l'atlas ; de loin, les réductions de l'image amincissent feuilles et ramilles : on leur rend leur densité
    const carte = (o, gras, blancK) => {
      const m = couche(o), t = texture(M.atlas, uv()), lod = max(0, max(fwidth(uv().x.mul(1536)), fwidth(uv().y.mul(512))).log2());
      const f = sin(t2.t.mul(6.5).add(dot(positionLocal, vec3(900, 700, 1100)))).mul(t2.v.div(40).mul(0.00016).add(0.00003));
      m.colorNode = vec4(mix(t.rgb.mul(attribute("ombre", "float")), vec3(blancK), neige.mul(smoothstep(0.1, 0.7, normalWorldGeometry.y)).mul(0.6)), 1);
      const a = min(t.a.mul(lod.mul(gras).add(1)), 1); m.maskShadowNode = t.a.greaterThan(0.35);      // l'ombre suit les feuilles, pas le rectangle de l'image
      m.opacityNode = a.mul(recul).mul(voile); m.positionNode = place(balance(h).add(vec3(f, f.mul(0.6), f.negate()))); return m;
    };
    const contre = dot(positionWorld.sub(cameraPosition).normalize(), E.sunDir);
    // ramilles : là où l'image est lissée (MSAA), leur transparence donne directement la part de chaque pixel couverte ; sinon un seuil
    const feuille = carte({ roughness: 0.75 }, 0.16, 1.2), nue = carte({ roughness: 1, alphaTest: E.msaa ? 0 : 0.3 }, E.msaa ? 0 : 0.1, 2.5), aiguille = carte({ roughness: 0.9 }, 0.16, 5);
    // feuilles traversées par le soleil : elles rayonnent à contre-jour
    feuille.emissiveNode = diffuseColor.rgb.mul(E.uSoleil).mul(pow(max(contre, 0), 3).mul(0.8).add(0.1)).mul(vec3(0.3, 0.33, 0.1)).div(Math.PI);
    // ramilles à contre-jour : on n'en voit que le côté à l'ombre
    nue.colorNode = vec4(nue.colorNode.rgb.mul(mix(1, 0.4, smoothstep(-0.2, 0.8, contre))), 1);
    // ramilles : lumière diffuse d'un houppier transparent, sans face noire ; les ombres reçues sont adoucies
    nue.normalNode = normalize(normalize(normalViewGeometry).mul(0.5).add(transformDirection(normalize(vec3(0, 0.9, 0).add(E.sunDir.mul(0.45))), cameraViewMatrix)));
    if (CS) nue.receivedShadowNode = o => o.mul(0.92).add(0.02);
    const poser = (nom, mat, branches) => {
      const g = M.maille(nom, {}); g.setAttribute("centre", new InstancedBufferAttribute(new Float32Array(MAX * 3), 3));
      const m = new InstancedMesh(g, mat, MAX); m.count = 0; m.visible = false; m.frustumCulled = false; m.castShadow = m.receiveShadow = CS; m.setColorAt(0, new Color(1, 1, 1));
      if (branches) m.layers.set(1);                 // hors de l'occlusion ambiante, qui ignore la transparence
      m.instanceMatrix.setUsage(DynamicDrawUsage); g.attributes.centre.setUsage(DynamicDrawUsage); scene.add(m); return m;
    };
    pieces = { bois: [0, 1, 2].map(k => poser("bois" + k, ecorce)), feuilles: [0, 1, 2].map(k => poser("feuilles" + k, feuille, 1)), nus: [0, 1, 2].map(k => poser("nu" + k, nue, 1)),
      troncs: [0, 1].map(k => poser("tronc-sapin" + k, ecorce)), sapins: [0, 1].map(k => poser("sapin" + k, aiguille, 1)) };
    at = null;
  }
  const toutes = () => pieces ? Object.values(pieces).flat() : [];
  const _o = new Object3D(), c1 = new Color(), blanc1 = new Color(1, 1, 1);

  // liste refaite par proche.js quand il replante : x, y, z, hauteur, largeur, rotation, espèce (0–2 feuillu, 3–4 conifère), teinte, rien
  function debut(h) { nT = 0; hiver = h; at = null; }
  function ajouter(x, y, z, H, L, rot, e, c) {
    if (nT + PAS > T.length) { const n = new Float32Array(Math.max(4096 * PAS, T.length * 2)); n.set(T); T = n; }
    T[nT] = x; T[nT + 1] = y; T[nT + 2] = z; T[nT + 3] = H; T[nT + 4] = L; T[nT + 5] = rot; T[nT + 6] = e; T[nT + 7] = c.r; T[nT + 8] = c.g; T[nT + 9] = c.b; nT += PAS;
  }
  // à chaque image : le cercle suit le cycliste ; la liste des arbres modelés n'est refaite que tous les vingt mètres environ
  function update(p, dir) {
    if (!pieces || !on) return;
    const cx = p.x + dir.x * RAY * 0.5, cz = p.z + dir.z * RAY * 0.5; uC.value.set(cx, cz);
    if (at && Math.hypot(cx - at.x, cz - at.z) < MARGE * 0.7) { uR.value += Math.max(-0.002, Math.min(0.002, at.r - uR.value)); return; }
    const l = [], r2 = (RAY + MARGE) ** 2; for (let i = 0; i < nT; i += PAS) { const d = (T[i] - cx) ** 2 + (T[i + 2] - cz) ** 2; if (d < r2) l.push([d, i]); }
    let r = RAY; if (l.length > MAX) { l.sort((a, b) => a[0] - b[0]); r = Math.max(0.03, Math.sqrt(l[MAX][0]) - MARGE); l.length = MAX; }      // forêt serrée : cercle plus petit
    at = { x: cx, z: cz, r }; uR.value = Math.min(uR.value || r, r);
    const n = new Map(toutes().map(m => [m, 0])), mettre = (m, x, y, z, H, c) => { const k = n.get(m); n.set(m, k + 1); m.setMatrixAt(k, _o.matrix); m.setColorAt(k, c); m.geometry.attributes.centre.setXYZ(k, x, y + H * 0.55, z); };
    for (const [, i] of l) {
      const x = T[i], y = T[i + 1], z = T[i + 2], H = T[i + 3], e = T[i + 6]; _o.position.set(x, y, z); _o.rotation.set(0, T[i + 5], 0); _o.scale.set(T[i + 4], H, T[i + 4]); _o.updateMatrix(); c1.setRGB(T[i + 7], T[i + 8], T[i + 9]);
      if (e > 2) { mettre(pieces.troncs[e - 3], x, y, z, H, blanc1); mettre(pieces.sapins[e - 3], x, y, z, H, c1); }
      else { mettre(pieces.bois[e], x, y, z, H, blanc1); mettre((hiver ? pieces.nus : pieces.feuilles)[e], x, y, z, H, c1); }
    }
    for (const [m, k] of n) {
      m.count = k; m.visible = k > 0; if (!k) continue;
      for (const [a, s] of [[m.instanceMatrix, 16], [m.instanceColor, 3], [m.geometry.attributes.centre, 3]]) { a.clearUpdateRanges(); a.addUpdateRange(0, k * s); a.needsUpdate = true; }
    }
  }
  function setOn(v) { on = v; at = null; uR.value = 0; if (!v) for (const m of toutes()) m.visible = false; }
  return { installer, simple, debut, ajouter, update, setOn, pret: () => !!pieces, compte: () => toutes().map(m => m.count), rayon: uR };
}
