// Surface du paysage vue d'avion : le terrain, et par-dessus le volume réel des forêts et des haies (modèle de surface
// de l'IGN), découpé en cases dont la finesse suit la distance (12 m par maille au plus près, sans couture ni saut :
// les sommets glissent d'une finesse à l'autre). Pour chaque tuile, tout ce qui ne bouge pas est calculé une fois par la
// carte graphique : couleur du sol à la saison de la sortie (« fond »), normales et occlusion (« geo »), ombres portées
// (« vis »), hauteurs (« haut »). Les villages sont dessinés maison par maison (tools/relief/batiments.py).
import {
  Box3, BufferAttribute, DynamicDrawUsage, Frustum, HalfFloatType, InstancedBufferAttribute, InstancedBufferGeometry, LinearFilter,
  LinearMipmapLinearFilter, Matrix4, Mesh, MeshStandardNodeMaterial, NearestFilter, NodeMaterial, RedFormat, RenderTarget, RepeatWrapping,
  Texture, Vector2, Vector3, Vector4
} from "three/webgpu";
import {
  Fn, Loop, If, abs, attribute, cameraViewMatrix, clamp, cos, dot, float, floor, fract, length, log2, luminance, max, min, mix, mod, normalize,
  positionGeometry, positionWorld, pow, sign, sin, smoothstep, sqrt, step, texture, texture3D, uniform, uv, varying, vec2, vec3, vec4
} from "three/tsl";

const NC = 16;                                     // cases par côté de tuile
const H2 = v => v.mul(v);

export const decoder = q => { const a = q.mul(2).sub(1); return a.mul(abs(a)); };

export function makeSurface(E) {
  const { light, scene, M, A, W, D, EXAG, altTex, bruit, photo, tiles } = E;
  const RES = light ? 1024 : 2048, CAN = M.canopee || 1.6;
  const vide = document.createElement("canvas"); vide.width = vide.height = 1; vide.getContext("2d");
  const tVide = new Texture(vide); tVide.needsUpdate = true;
  const rt = (format, type) => new RenderTarget(RES, RES, { depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, ...(format ? { format } : {}), ...(type ? { type } : {}) });

  const { uCult, uHiver, couleurBois, bruit2 } = E.saison;

  // --- texture des houppiers : un pavé de 256 m de côté qui se répète, dômes serrés de 6 à 11 m ---
  const cimes = new RenderTarget(512, 512, { depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter });
  cimes.texture.wrapS = cimes.texture.wrapT = RepeatWrapping; cimes.texture.anisotropy = light ? 1 : 4;
  const matCimes = new NodeMaterial(); matCimes.name = "cimes";
  {
    const N = 30, hash2 = p => fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))).mul(43758.5453));
    const dome = Fn(([q]) => {                      // hauteur du plus haut houppier au point q, et son numéro
      const i = floor(q), f = fract(q), h = float(0).toVar(), id = float(0).toVar();
      Loop({ start: -1, end: 2, type: "int", condition: "<", name: "a" }, ({ a }) => Loop({ start: -1, end: 2, type: "int", condition: "<", name: "b" }, ({ b }) => {
        const o = vec2(float(a), float(b)), c = mod(i.add(o).add(N), N), r = hash2(c), s = hash2(c.add(57.3));
        const d = length(o.add(r.mul(0.8).add(0.1)).sub(f)).div(s.x.mul(0.38).add(0.62));
        const v = sqrt(max(float(1).sub(d.mul(d)), 0)).mul(s.y.mul(0.35).add(0.65));
        If(v.greaterThan(h), () => { h.assign(v); id.assign(fract(s.x.mul(7.3).add(s.y.mul(3.1)))); });
      }));
      return vec2(h, id);
    });
    matCimes.fog = false; matCimes.fragmentNode = Fn(() => {
      const q = uv().mul(N), e = 0.06, a = dome(q).toVar(), b = dome(q.add(vec2(e, 0))), c = dome(q.add(vec2(0, e)));
      const n = normalize(vec3(a.x.sub(b.x).div(e).mul(0.8), 1, a.x.sub(c.x).div(e).mul(0.8)));
      return vec4(n.x.mul(0.5).add(0.5), n.z.mul(0.5).add(0.5), a.x, a.y);
    })();
  }

  // --- calculs faits une fois par tuile ; les mêmes matériaux servent à toutes les tuiles ---
  const vuv = () => uv(), B = Object.fromEntries(["photo", "sursol", "bati", "micro", "cultures", "eau"].map(n => [n, texture(tVide)]));
  const nomme = (n, u = vuv()) => B[n].sample(u);
  const uTaille = uniform(new Vector2(25, 25));                        // tuile, en mètres
  const uAlt = uniform(new Vector4());                                   // coordonnées de tuile → grille d'altitude
  const altAt = u => texture(altTex, u.mul(uAlt.zw).add(uAlt.xy)).level(0).r;
  const bords = u => { const b = min(min(u.x, u.x.oneMinus()), min(u.y, u.y.oneMinus())); return smoothstep(0, 1.5 / RES, b); };
  // « fragmentNode » : avec « colorNode », une matière opaque écrirait 1 dans le canal alpha
  const mat = (nom, f) => { const m = new NodeMaterial(); m.name = nom; m.fog = false; m.fragmentNode = Fn(f)(); return m; };
  // hauteur totale (arbres et bâtiments), /40 m : ombres portées et occlusion
  const matSur = mat("sursol", () => vec4(nomme("sursol").r, 0, 0, 1));
  // volume affiché (unités de la scène) : petit relief et arbres ; les bâtiments sont dessinés à part
  const matHaut = mat("hauteurs", () => {
    const u = vuv(), e = 1.4 / RES, bati = smoothstep(0.08, 0.45, nomme("bati").r), h0 = nomme("sursol").r.mul(40);
    // cimes adoucies à l'intérieur des bois (le relief des houppiers est ajouté plus finement), lisières franches
    let moy = h0.mul(2); for (const [a, b] of [[e, 0], [-e, 0], [0, e], [0, -e]]) moy = moy.add(nomme("sursol", u.add(vec2(a, b))).r.mul(40));
    const h = mix(h0, moy.div(6), smoothstep(3, 9, h0).mul(0.85));
    const arbres = h.mul(smoothstep(1.5, 4, h)).mul(bati.oneMinus()).mul(smoothstep(0.2, 0.6, nomme("eau").r).oneMinus());
    return vec4(nomme("micro").r.mul(255).sub(128).div(10).mul(EXAG).add(arbres.mul(CAN)).div(1000).mul(bords(vuv())), 0, 0, 1);
  });
  // composante de normale sur un octet, plus précise près de zéro
  const code = x => sign(x).mul(sqrt(abs(x))).mul(0.5).add(0.5);
  const nHaut = texture(tVide), nSur = texture(tVide);
  // normales de la surface affichée (x, z), occlusion du ciel, part de bâti
  const matGeo = mat("normales", () => {
    const u = vuv(), at = o => altAt(u.add(o)).add(nHaut.sample(u.add(o)).level(0).r);
    const pente = e => vec2(at(vec2(e, 0)).sub(at(vec2(-e, 0))).div(uTaille.x.mul(2 * e / 1000)), at(vec2(0, -e)).sub(at(vec2(0, e))).div(uTaille.y.mul(2 * e / 1000)));
    // champs : pente mesurée sur ~75 m, sans le grain des altitudes ; bois et haies : sur ~35 m
    const g = mix(pente((light ? 2 : 3) / RES), pente(1.3 / RES), smoothstep(0.03, 0.08, nSur.sample(u).level(light ? 0 : 1).r));
    const n = normalize(vec3(g.x.negate(), 1, g.y.negate()));
    const h0 = nSur.sample(u).level(0).r.mul(40), occ = float(0).toVar();
    Loop({ start: 0, end: 8, type: "int", condition: "<", name: "k" }, ({ k }) => {
      const an = float(k).mul(Math.PI / 4).add(0.3), dir = vec2(cos(an), sin(an)), m = float(0).toVar();
      for (const [d, l] of [[16, 0], [38, 0.5], [90, 1.5], [200, 2.5]]) m.assign(max(m, nSur.sample(u.add(dir.mul(d).div(uTaille))).level(l).r.mul(40).sub(h0).div(d)));
      occ.addAssign(m.div(sqrt(m.mul(m).add(1))));
    });
    return vec4(code(n.x), code(n.z), float(1).sub(occ.div(8).mul(1.15)).clamp(0.2, 1), nomme("bati").r);
  });
  // couleur du sol (racine carrée) ; alpha : 0 eau, 0,5 terre, 1 forêt
  const uOrig = uniform(new Vector4());                                  // tuile → scène (km)
  const matFond = mat("fond", () => {
    const u = vuv(), xz = uOrig.xy.add(vec2(u.x, u.y.oneMinus()).mul(uOrig.zw));
    const c = photo(nomme("photo").rgb).toVar(), l = luminance(c).toVar();
    const flou = luminance(photo(nomme("photo").level(light ? 2 : 3).rgb)), detail = pow(l.div(max(flou, 0.01)).clamp(0.5, 1.8), 0.85);
    // champs : teinte de la culture à cette date, avec les nuances du terrain visibles sur la photo
    const t = vec3(0).toVar(), p = float(0).toVar();
    for (const [a, b] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) {
      const v = floor(nomme("cultures", u.add(vec2(a, b).div(RES))).r.mul(255).add(0.5)), fam = floor(v.div(16)), nu = v.sub(fam.mul(16)).div(15), ok = step(0.5, fam);
      const i = fam.mul(2).toInt();
      t.addAssign(mix(uCult.element(i), uCult.element(i.add(1)), smoothstep(0.35, 0.65, nu)).rgb.mul(fract(nu.mul(5.3)).mul(0.22).add(0.86)).mul(ok)); p.addAssign(ok);
    }
    const relief = bruit2(xz, 0.9, 0.3).sub(0.45).mul(0.35).add(1);
    c.assign(mix(c, t.div(max(p, 1)).mul(0.95).mul(detail).mul(relief), p.div(4).mul(0.9)));
    const h = nomme("sursol").r.mul(40), bois = smoothstep(2.5, 6, h).mul(smoothstep(0.08, 0.45, nomme("bati").r).oneMinus());
    c.assign(mix(c, couleurBois(photo(nomme("photo").rgb), l, xz), bois));
    const eau = smoothstep(0.12, 0.5, nomme("eau").r);
    c.assign(mix(c, vec3(0.016, 0.026, 0.021), eau));
    return vec4(sqrt(max(c, 0)), mix(bois.mul(0.5).add(0.5), 0, eau));
  });
  // ombre des arbres et des toits : on remonte vers le soleil dans la hauteur du sursol
  const { uSunH, uSunTan } = E.sunU, NO = light ? 12 : 22;
  const matVis = mat("ombres", () => {
    const u = vuv(), at = o => nSur.sample(o).level(0).r.mul(40), h0 = at(u), v = float(1).toVar();
    const dir = vec2(uSunH.x.div(uTaille.x), uSunH.y.negate().div(uTaille.y)), maxd = min(float(38).div(max(uSunTan, 0.05)), 300);
    Loop({ start: 1, end: NO + 1, type: "int", condition: "<" }, ({ i }) => {
      const f = float(i).div(NO), d = maxd.mul(f.mul(f).mul(0.6).add(f.mul(0.4)));
      v.assign(min(v, clamp(float(1).sub(at(u.add(dir.mul(d))).sub(h0).sub(d.mul(uSunTan)).mul(0.3)), 0, 1)));
    });
    // en montagne, les versants se font aussi de l'ombre entre eux, jusqu'à une douzaine de kilomètres
    if (E.montagne) {
      const z0 = altAt(u), pente = uSunTan.mul(EXAG).max(0.02), NM = light ? 18 : 34;
      Loop({ start: 1, end: NM + 1, type: "int", condition: "<" }, ({ i }) => {
        const f = float(i).div(NM), d = f.mul(f).mul(12000), q = u.add(dir.mul(d));
        const marge = altAt(q).sub(z0).sub(d.div(1000).mul(pente)).sub(0.012);
        v.assign(min(v, clamp(float(1).sub(marge.div(d.div(1000).mul(0.02).add(0.012))), 0, 1)));
      });
    }
    return vec4(v, v, v, 1);
  });

  // --- matériau du sol vu d'avion ---
  const uCam = uniform(new Vector3()), uPas = uniform(light ? 1.9 : 2.4), uCan = uniform(1);
  const { uWet, uFrost } = E.roadU;
  const surface = [];
  const nCime = u => texture(cimes.texture, u);
  function materiau(s) {
    const { t } = s, m = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0 });
    const ox = E.toX(t.lo0), oz = E.toZ(t.la1), sx = E.toX(t.lo1) - ox, sz = E.toZ(t.la0) - oz;
    const ca = attribute("caseSol", "vec4");       // origine (0…1), côté, finesse
    const alt = u => texture(altTex, vec2(u.x, u.y).mul(vec2(s.alt.z, s.alt.w)).add(vec2(s.alt.x, s.alt.y))).level(0).r;
    // place d'un sommet : la grille se fond dans la grille deux fois plus lâche en approchant de la limite de sa finesse
    const place = Fn(() => {
      const g = positionGeometry.xz, n = float(RES / NC).div(pow(2, ca.w)), k0 = ca.xy.add(g.div(n).mul(ca.z));
      const d = length(vec3(k0.x.mul(sx).add(ox).sub(uCam.x), uCam.y, k0.y.mul(sz).add(oz).sub(uCam.z)));
      const lim = uPas.mul(pow(2, ca.w)), k = smoothstep(0.72, 0.98, d.div(lim));
      return vec3(ca.xy.add(g.sub(fract(g.mul(0.5)).mul(2).mul(k)).div(n).mul(ca.z)), max(log2(d.div(uPas)).add(0.4), 0));
    })();
    const st = varying(place.xy, "vSol"), vUv = vec2(st.x, st.y.oneMinus());
    m.positionNode = Fn(() => {
      const p = place.toVar(), u = vec2(p.x, p.y.oneMinus()), x = p.x.mul(sx).add(ox), z = p.y.mul(sz).add(oz);
      // cimes inégales : quelques mètres d'écart d'un sommet à l'autre
      const ir = nCime(vec2(x, z).mul(1000 / 256 * 0.37)).level(2).b.mul(0.5).add(0.72);
      return vec3(x, alt(u).add(texture(s.haut.texture, u).level(p.z).r.mul(ir).mul(uCan)), z);
    })();
    const wp = positionWorld, fond = texture(s.fond.texture, vUv), geo = texture(s.geo.texture, vUv);
    let col = H2(fond.rgb);
    const wet = E.pluie.mouille(wp, uWet);
    const kBois = smoothstep(0.55, 0.92, fond.a), kEau = smoothstep(0.42, 0.08, fond.a).mul(E.gel(positionWorld).oneMinus());
    col = E.finesse(col, kBois);                   // photo plus fine autour du cycliste
    // houppiers : relief des cimes, creux sombres entre les arbres, un arbre un peu différent de l'autre
    const c1 = nCime(wp.xz.mul(1000 / 256)), c2 = nCime(vec2(wp.x.mul(0.8).add(wp.z.mul(0.6)), wp.z.mul(0.8).sub(wp.x.mul(0.6))).mul(1000 / 256 * 0.63));
    const cime = max(c1.b, c2.b.mul(0.9)), nc = c1.rg.add(c2.rg).sub(1);
    col = col.mul(mix(float(1), cime.mul(1.15).add(0.28).mul(c1.a.mul(0.5).add(0.75)), kBois));
    // lisières vues de côté : troncs et sous-bois sombres
    const gn = decoder(geo.rg);
    col = col.mul(smoothstep(0.3, 0.75, length(gn)).mul(kBois).mul(0.42).oneMinus());
    // givre, neige, pluie
    col = mix(col, vec3(0.8, 0.84, 0.9), max(uFrost.mul(mix(0.82, 0.35, kBois)), E.neige(sqrt(max(float(1).sub(dot(gn, gn)), 0)), gn.y).mul(mix(0.96, 0.5, kBois))).mul(kEau.oneMinus()));
    col = col.mul(wet.mul(0.36).oneMinus());
    // bord des tuiles : fondu dans le paysage lointain
    const bord = min(float(W / 2).sub(abs(wp.x)), float(D / 2).sub(abs(wp.z)));
    const fondu = smoothstep(0.2, 3, bord.add(texture3D(bruit, vec3(wp.x.mul(0.11), 0.5, wp.z.mul(0.11)), 0).r.sub(0.5).mul(3))).oneMinus().mul(E.uBord.oneMinus());
    col = E.lointain(col, wp.xz, E.direct ? fondu.mul(kEau.oneMinus()) : fondu);
    // ombres : arbres et toits (calculées une fois), nuages
    const vis = texture(s.vis.texture, vUv).r, nuees = E.nuees(wp);
    const soleil = mix(1, vis, fondu.oneMinus()).mul(nuees.oneMinus());
    col = E.ensoleiller(m, col, soleil, true);
    const { rgb, k: rk } = E.radar(wp);
    m.colorNode = vec4(mix(col, rgb, rk), 1);
    m.aoNode = mix(float(1), geo.b.mul(mix(float(1), cime.mul(0.5).add(0.6), kBois)), fondu.oneMinus());
    m.roughnessNode = mix(float(1).sub(wet.mul(kBois.oneMinus()).mul(0.32)), 0.12, kEau);
    // houppiers nus : la lumière les traverse, leur relief se marque moins
    const kC = kBois.mul(uHiver.mul(-0.3).add(0.75));
    const nW = normalize(vec3(gn.x.add(nc.x.mul(kC)).mul(fondu.mul(0.8).oneMinus()), sqrt(max(float(1).sub(dot(gn, gn)), 0.05)), gn.y.add(nc.y.mul(kC)).mul(fondu.mul(0.8).oneMinus())).add(E.rides(wp, kEau)));
    m.normalNode = normalize(cameraViewMatrix.mul(vec4(nW, 0)).xyz);
    m.emissiveNode = E.reflets(nW, wp, kEau, kBois).add(rgb.mul(rk).mul(0.5)).add(E.lampes(wp, geo.a));
    return m;
  }

  // --- grilles ---
  const NIV = light ? 4 : 5, base = RES / NC;
  const grilles = Array.from({ length: NIV }, (_, l) => {
    const n = base >> l, pos = new Float32Array((n + 1) * (n + 1) * 3), ix = new Uint16Array(n * n * 6);
    for (let j = 0, k = 0, o = 0; j <= n; j++) for (let i = 0; i <= n; i++, k++) {
      pos[k * 3] = i; pos[k * 3 + 2] = j;
      if (i < n && j < n) { const a = k, b = k + 1, c = k + n + 1, d = c + 1; ix.set((i + j) & 1 ? [a, c, b, b, c, d] : [a, c, d, a, d, b], o); o += 6; }
    }
    return { pos: new BufferAttribute(pos, 3), nor: new BufferAttribute(new Float32Array(pos.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3), ix: new BufferAttribute(ix, 1) };
  });
  for (const t of tiles) {
    const s = { t, sur: rt(RedFormat), haut: rt(RedFormat, HalfFloatType), geo: rt(), fond: rt(), vis: rt(RedFormat), boites: [], niv: [] };
    s.fond.texture.anisotropy = light ? 4 : 8; s.geo.texture.anisotropy = 2;
    // u → colonne de la grille d'altitude, v (vers le nord) → ligne : v est compté depuis le nord dans « place »
    s.alt = { x: ((t.lo0 - A.lo0) / A.dx + 0.5) / A.nx, y: ((A.la1 - t.la0) / A.dy + 0.5) / A.ny, z: (t.lo1 - t.lo0) / A.dx / A.nx, w: -(t.la1 - t.la0) / A.dy / A.ny };
    const ox = E.toX(t.lo0), oz = E.toZ(t.la1), sx = E.toX(t.lo1) - ox, sz = E.toZ(t.la0) - oz;
    s.orig = [ox, oz, sx, sz];
    for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) {
      const x0 = ox + sx * i / NC, z0 = oz + sz * j / NC, x1 = x0 + sx / NC, z1 = z0 + sz / NC;
      let y0 = 1e9, y1 = -1e9;
      for (let a = 0; a <= 4; a++) for (let b = 0; b <= 4; b++) { const y = E.hy(E.elevXZ(x0 + (x1 - x0) * a / 4, z0 + (z1 - z0) * b / 4)); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      s.boites.push({ b: new Box3(new Vector3(x0, y0 - 0.03, z0), new Vector3(x1, y1 + 0.09, z1)), i, j });
    }
    const m = materiau(s); s.mat = m;
    for (let l = 0; l < NIV; l++) {
      const g = new InstancedBufferGeometry(); g.setAttribute("position", grilles[l].pos); g.setAttribute("normal", grilles[l].nor); g.setIndex(grilles[l].ix);
      const at = new InstancedBufferAttribute(new Float32Array(NC * NC * 4), 4); at.setUsage(DynamicDrawUsage); g.setAttribute("caseSol", at); g.instanceCount = 0;
      const mesh = new Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.visible = false; scene.add(mesh); s.niv.push({ mesh, at });
    }
    surface.push(s);
  }

  // --- calculs en attente ---
  const taches = [{ mat: matCimes, rt: cimes }];
  // images d'une tuile (basse définition, puis fines) → textures calculées ; les images sont libérées ensuite
  function mettre(s, im) {
    im.cultures.minFilter = im.cultures.magFilter = NearestFilter; im.cultures.generateMipmaps = false;
    const poser = () => {
      for (const n in B) B[n].value = im[n];
      nSur.value = s.sur.texture; nHaut.value = s.haut.texture;
      uTaille.value.set(s.orig[2] * 1000, s.orig[3] * 1000); uAlt.value.set(s.alt.x, s.alt.y, s.alt.z, s.alt.w); uOrig.value.set(...s.orig);
    };
    s.pret = false;
    const l = [[matSur, s.sur], [matHaut, s.haut], [matGeo, s.geo], [matFond, s.fond]].map(([mat, rt]) => ({ mat, rt, avant: poser, s }));
    l[3].apres = () => { for (const n in B) B[n].value = tVide; for (const n in im) { im[n].dispose(); im[n].image.close(); } s.pret = true; s.ombre = true; };
    taches.push(...l);
  }
  // à chaque image : une tâche (toutes à la première image), puis une ombre de tuile si le soleil a bougé
  function calculer(rendre, tout) {
    let n = tout ? 1e3 : 1;
    while (taches.length && n-- > 0) { const q = taches.shift(); q.avant && q.avant(); rendre(q.mat, q.rt); q.apres && q.apres(); }
    if (n > 0 || !taches.length) for (const s of surface) if (s.ombre && s.pret !== undefined && (tout || n-- > 0)) {
      s.ombre = false; nSur.value = s.sur.texture; uTaille.value.set(s.orig[2] * 1000, s.orig[3] * 1000); uAlt.value.set(s.alt.x, s.alt.y, s.alt.z, s.alt.w); rendre(matVis, s.vis);
    }
  }

  // --- cases visibles et leur finesse ---
  const fr = new Frustum(), pv = new Matrix4();
  let visible = true, triangles = 0;
  function maj(camera) {
    camera.updateMatrixWorld(); uCam.value.copy(camera.position); uCam.value.y = Math.max(0.1, camera.position.y - E.hy(E.elevXZ(camera.position.x, camera.position.z)));
    pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); fr.setFromProjectionMatrix(pv, camera.coordinateSystem);
    const { x, y, z } = uCam.value; triangles = 0;
    for (const s of surface) {
      const nb = s.niv.map(() => 0);
      if (visible) for (const c of s.boites) {
        if (!fr.intersectsBox(c.b)) continue;
        const dx = Math.max(c.b.min.x - x, 0, x - c.b.max.x), dz = Math.max(c.b.min.z - z, 0, z - c.b.max.z), d = Math.sqrt(dx * dx + dz * dz + y * y);
        const l = Math.max(0, Math.min(NIV - 1, Math.ceil(Math.log2(d / uPas.value))));
        s.niv[l].at.array.set([c.i / NC, c.j / NC, 1 / NC, l], nb[l]++ * 4);
      }
      s.niv.forEach(({ mesh, at }, l) => { mesh.visible = nb[l] > 0; mesh.geometry.instanceCount = nb[l]; if (nb[l]) at.needsUpdate = true; triangles += nb[l] * (base >> l) ** 2 * 2; });
    }
  }
  return { sols: surface, mettre, calculer, maj, montrer: v => { visible = v; if (!v) for (const s of surface) s.niv.forEach(n => { n.mesh.visible = false; }); },
    soleil: () => { for (const s of surface) s.ombre = true; }, cimes: cimes.texture, uPas, uCan, triangles: () => triangles, attente: () => taches.length,
    dispose() { for (const s of surface) for (const k of ["sur", "haut", "geo", "fond", "vis"]) s[k].dispose(); cimes.dispose(); tVide.dispose(); } };
}
