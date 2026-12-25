// Pluie de la 3D, d'après la prévision à l'heure de passage en chaque point du parcours.
// Vue d'avion : des rideaux de pluie là où il pleuvra, plus ou moins denses selon les mm/h, sol mouillé dessous.
// Survol et vue rapprochée : des gouttes à leur vraie taille devant la caméra, plus nombreuses, plus grosses et plus
// rapides quand la pluie forcit (Marshall et Palmer, 1948), et des nappes de pluie au loin.
import {
  DataTexture, RGFormat, RedFormat, LinearFilter, LinearMipmapLinearFilter, ClampToEdgeWrapping, RepeatWrapping, BoxGeometry, CylinderGeometry, Mesh, BackSide, DoubleSide,
  MeshBasicNodeMaterial, InstancedBufferGeometry, InstancedBufferAttribute, BufferAttribute, Vector2, Vector3, Vector4, Color, MathUtils
} from "three/webgpu";
import {
  uniform, texture, texture3D, attribute, varying, vec2, vec3, vec4, float, Fn, Loop, If, Break, mix, smoothstep, clamp, max, min, abs, exp, pow, mod, floor, dot, cross, length, normalize, select,
  positionLocal, positionGeometry, positionWorld, cameraPosition, cameraViewMatrix, cameraProjectionMatrix, interleavedGradientNoise, screenCoordinate, screenSize, uv
} from "three/tsl";

const MM = 30;                                     // mm/h au plus dans la texture (racine carrée : précise pour les pluies faibles)

export function makePluie({ light, scene, bruit, W, D, toX, toZ, altitude, haut, skyU, uT }) {
  // --- champ de pluie posé sur la carte : R = pluie, V = route mouillée ---
  const NX = 64, NZ = Math.max(16, Math.min(128, Math.round(64 * D / W))), px = new Uint8Array(NX * NZ * 2);
  const tex = new DataTexture(px, NX, NZ, RGFormat); tex.minFilter = tex.magFilter = LinearFilter; tex.wrapS = tex.wrapT = ClampToEdgeWrapping; tex.unpackAlignment = 1; tex.needsUpdate = true;
  const uChamp = uniform(0), uVue = uniform(1);
  const lire = xz => texture(tex, xz.div(vec2(W, D)).add(0.5)).level(0);
  const mm = xz => { const r = lire(xz).r; return r.mul(r).mul(MM); };
  // sol mouillé : selon l'endroit quand la prévision du parcours est là, sinon partout pareil
  const mouille = (wp, u) => mix(u, lire(wp.xz).g, uChamp);
  // sous l'averse, le soleil ne passe plus
  const ombre = xz => smoothstep(0.02, 1.2, mm(xz)).mul(0.8).mul(uChamp);

  let part = 0, points = null;
  // liste : [{ lat, lon, mm, wet, neige }] le long du parcours, ou null
  function champ(liste) {
    points = null; part = 0; uChamp.value = 0; px.fill(0);
    if (liste && liste.length > 1) {
      points = liste.map(p => ({ x: toX(p.lon), z: toZ(p.lat), mm: p.neige ? 0 : Math.max(0, p.mm || 0), wet: p.wet || 0 }));
      part = points.filter(p => p.mm >= 0.1).length / points.length; uChamp.value = 1;
      for (let j = 0, o = 0; j < NZ; j++) for (let i = 0; i < NX; i++, o += 2) {
        const x = ((i + 0.5) / NX - 0.5) * W, z = ((j + 0.5) / NZ - 0.5) * D;
        let s = 0, a = 0, b = 0, d2 = 1e9;
        for (const p of points) { const e = (p.x - x) ** 2 + (p.z - z) ** 2, k = 1 / (e + 0.5) ** 2; d2 = Math.min(d2, e); s += k; a += k * p.mm; b += k * p.wet; }
        // au-delà du parcours, on ne sait pas : la pluie s'efface entre 1,6 et 5,5 km
        const f = 1 - MathUtils.smoothstep(Math.sqrt(d2), 1.6, 5.5);
        px[o] = Math.round(Math.sqrt(Math.min(1, a / s * f / MM)) * 255); px[o + 1] = Math.round(Math.min(1, b / s) * 255 * (0.35 + 0.65 * f));
      }
    }
    tex.needsUpdate = true; semer();
  }

  // --- rideaux de pluie : lancer de rayons sous les nuages, arrêté par le relief ---
  const BASE = 6.9, uVent = uniform(new Vector2()), uChute = uniform(0), uForce = uniform(1), uPres = uniform(new Vector2(6, 20)), uTeinte = uniform(new Color()), uClair = uniform(1.35);
  const rideaux = (() => {
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, depthTest: false, side: BackSide, fog: false }), NS = light ? 10 : 16;
    m.colorNode = Fn(() => {
      const ro = cameraPosition, rd = normalize(positionWorld.sub(cameraPosition)).toVar(), inv = vec3(1).div(rd.add(vec3(1e-6)));
      const a = vec3(-W / 2, -0.2, -D / 2).sub(ro).mul(inv), b = vec3(W / 2, BASE, D / 2).sub(ro).mul(inv), n = min(a, b), f = max(a, b);
      const t0 = max(max(max(n.x, n.y), n.z), 0.05), t1 = min(min(f.x, f.y), f.z), dt = t1.sub(t0).div(NS).toVar();
      const t = t0.add(dt.mul(interleavedGradientNoise(screenCoordinate.xy))).toVar(), od = float(0).toVar();
      If(dt.greaterThan(0), () => {
        Loop(NS, () => {
          const p = ro.add(rd.mul(t)).toVar(), sol = altitude(p.xz);
          If(p.y.lessThan(sol), () => { Break(); });
          // la pluie penche avec le vent : la goutte qui touche le sol ici vient de plus haut, au vent
          const q = p.xz.add(uVent.mul(p.y.sub(sol))).toVar(), r = mm(q).toVar();
          If(r.greaterThan(0.03), () => {
            // cœurs d'averse et traînées verticales qui descendent
            const g = texture3D(bruit, vec3(q.x.mul(0.085), uT.mul(0.002), q.y.mul(0.085)), 0).r;
            const s = texture3D(bruit, vec3(q.x.mul(0.37), p.y.mul(0.035).add(uChute), q.y.mul(0.37)), 0).r, s2 = texture3D(bruit, vec3(q.y.mul(1.13), p.y.mul(0.06).add(uChute.mul(1.7)), q.x.mul(1.13)), 0).r;
            const grain = smoothstep(0.22, 0.66, g.mul(0.5).add(s.mul(0.34)).add(s2.mul(0.16)));
            // un peu plus dense sous le nuage, et le haut se perd dedans
            const h = p.y.div(BASE), forme = smoothstep(1, 0.8, h).mul(h.mul(0.5).add(0.75));
            od.addAssign(pow(r, 0.63).mul(grain.mul(1.7).add(0.15)).mul(forme).mul(smoothstep(uPres.x, uPres.y, t)).mul(dt));
          });
          t.addAssign(dt);
        });
      });
      const al = exp(od.mul(uForce).negate()).oneMinus().mul(0.8);
      // face au soleil, la pluie s'éclaire
      const sol = pow(max(dot(rd, skyU.sunDir), 0), 5);
      return vec4(uTeinte.mul(sol.mul(0.5).add(1)), al.mul(uVue));
    })();
    const o = new Mesh(new BoxGeometry(W, BASE + 0.2, D), m); o.position.y = (BASE - 0.2) / 2; o.frustumCulled = false; o.renderOrder = 6; o.visible = false; o.layers.set(1); scene.add(o); return o;
  })();

  // trame de traînées fines, répétable
  let traine;
  {
    const N = 256, H = 256, d = new Uint8Array(N * H);
    for (let i = 0; i < 520; i++) {
      const x = Math.random() * N | 0, y0 = Math.random() * H | 0, l = 18 + Math.random() * 46, f = 60 + Math.random() * 195;
      for (let k = 0; k < l; k++) { const o = ((y0 + k) % H) * N + x; d[o] = Math.min(255, d[o] + f * Math.sin(k / l * Math.PI)); }
    }
    const t = traine = new DataTexture(d, N, H, RedFormat); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.anisotropy = 4; t.needsUpdate = true;
  }

  // --- averses : autour du tracé, là où il pleuvra, des voiles de traînées qui tombent, serrés selon les mm/h ---
  const NA = light ? 260 : 620, aPlace = new InstancedBufferAttribute(new Float32Array(NA * 4), 4), aForme = new InstancedBufferAttribute(new Float32Array(NA * 4), 4), uTombe = uniform(0), uOp = uniform(1);
  const averses = (() => {
    const g = new InstancedBufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0]), 3)); g.setIndex([0, 1, 2, 2, 1, 3]);
    g.setAttribute("place", aPlace); g.setAttribute("forme", aForme); g.instanceCount = 0;
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide, fog: false }), a = attribute("place", "vec4"), f = attribute("forme", "vec4"), l = positionGeometry;
    m.positionNode = Fn(() => {
      const v = cameraPosition.xz.sub(a.xz).normalize(), cote = vec2(v.y, v.x.negate()), h = l.y.mul(f.y), c = a.xz.add(cote.mul(l.x.mul(f.x))).sub(uVent.mul(h));
      return vec3(c.x, a.y.add(h), c.y);
    })();
    const x = varying(l.x.add(0.5), "vX"), y = varying(l.y, "vY"), dist = varying(length(cameraPosition.sub(a.xyz)), "vDist"), op = varying(a.w, "vOp"), k = varying(f.z, "vGr"), lg = varying(f.x, "vL"), hh = varying(f.y, "vH");
    const t1 = texture(traine, vec2(x.mul(lg).mul(0.42).add(k), y.mul(hh).mul(0.3).add(uTombe).add(k.mul(3)))).r, t2 = texture(traine, vec2(x.mul(lg).mul(0.95).add(k.mul(7)), y.mul(hh).mul(0.55).add(uTombe.mul(1.6)))).r;
    m.colorNode = uTeinte.mul(uClair);
    m.opacityNode = t1.add(t2.mul(0.6)).mul(0.8).add(0.1).mul(smoothstep(0, 0.3, x)).mul(smoothstep(1, 0.7, x)).mul(smoothstep(1, 0.35, y)).mul(smoothstep(0, 0.03, y)).mul(op).mul(uOp).mul(smoothstep(uPres.x.mul(0.35), uPres.y.mul(0.45), dist));
    const o = new Mesh(g, m); o.frustumCulled = false; o.renderOrder = 6.5; o.visible = false; o.layers.set(1); scene.add(o); return o;
  })();
  function semer() {
    const p = (points || []).filter(q => q.mm >= 0.1); let n = 0, km = 0;
    // autant de voiles par kilomètre mouillé, que les relevés soient serrés ou espacés
    if (p.length) for (let i = 1; i < points.length; i++) if (points[i].mm >= 0.1) km += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
    for (const N = p.length ? Math.min(NA, Math.ceil(Math.max(km, 1.5) * (light ? 4 : 8))) : 0; n < N; n++) {
      const q = p[Math.floor(Math.random() * p.length)], a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * 2.6, x = q.x + Math.cos(a) * d, z = q.z + Math.sin(a) * d;
      if (Math.abs(x) > W / 2 || Math.abs(z) > D / 2) { aPlace.setXYZW(n, 0, -99, 0, 0); continue; }
      const e = Math.pow(q.mm, 0.6);
      aPlace.setXYZW(n, x, haut(x, z) - 0.02, z, Math.min(0.45, 0.035 + 0.058 * e) * (light ? 1.7 : 1)); aForme.setXYZW(n, 1.3 + Math.random() * 1.8, 3.2 + Math.random() * 2.6, Math.random(), 0);
    }
    averses.geometry.instanceCount = n; aPlace.needsUpdate = aForme.needsUpdate = true;
  }

  // --- gouttes devant la caméra, à leur vraie échelle (la scène est en km) ---
  const NG = light ? 1500 : 5200, COTE = 0.026, uDep = uniform(new Vector3()), uVit = uniform(new Vector3(0, -1, 0)), uGoutte = uniform(new Vector4(0.2, 0.0016, 0.5, 0)), uCoul = uniform(new Color());
  const gouttes = (() => {
    const g = new InstancedBufferGeometry(), gr = new Float32Array(NG * 4); for (let i = 0; i < gr.length; i++) gr[i] = Math.random();
    g.setAttribute("position", new BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 2, 1, 3]); g.setAttribute("graine", new InstancedBufferAttribute(gr, 4)); g.instanceCount = 0;
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide, fog: false }), s = attribute("graine", "vec4");
    // cinq vitesses, multiples de 0,1 : le déplacement cumulé peut être replié sans à-coup (voir maj)
    const k = floor(s.w.mul(5)).mul(0.1).add(0.8), c = float(COTE);
    const p = mod(s.xyz.mul(c).add(uDep.mul(k)), c).sub(c.mul(0.5));
    const taille = s.w.mul(7.3).fract().mul(0.9).add(0.55), prof = varying(float(0), "vProf"), eff = varying(float(0), "vEff");
    m.vertexNode = Fn(() => {
      const vue = v => cameraViewMatrix.mul(vec4(v, 0)).xyz, a = vue(p).toVar(), axe = vue(uVit.mul(uGoutte.x).mul(k)).toVar();
      const q = a.sub(axe.mul(positionLocal.y)).toVar(), d = max(q.z.negate(), 1e-5).toVar();
      // au moins un pixel de large : plus fine, la goutte s'efface d'autant
      const pix = d.div(cameraProjectionMatrix.element(1).element(1).mul(screenSize.y).mul(0.5)), l = uGoutte.y.mul(taille).mul(0.5), lv = max(l, pix.mul(0.55));
      const cote = normalize(cross(axe, a).add(vec3(1e-9)));
      prof.assign(smoothstep(0.0007, 0.0022, d).mul(smoothstep(COTE * 0.5, COTE * 0.28, length(a)))); eff.assign(pow(l.div(lv), 0.55).mul(taille));
      const r = cameraProjectionMatrix.mul(vec4(q.add(cote.mul(positionLocal.x.mul(lv))), 1)).toVar();
      return vec4(r.xy, max(r.z, r.w.mul(0.0002)), r.w);     // jamais coupée par le premier plan de la caméra
    })();
    const y = varying(positionLocal.y, "vLong"), x = varying(positionLocal.x, "vLarg");
    m.colorNode = uCoul;
    m.opacityNode = prof.mul(eff).mul(uGoutte.z).mul(smoothstep(0, 0.25, y)).mul(smoothstep(1, 0.45, y)).mul(abs(x).mul(0.6).oneMinus());
    const o = new Mesh(g, m); o.frustumCulled = false; o.renderOrder = 8; o.visible = false; o.layers.set(1); scene.add(o); return o;
  })();

  // --- plus loin, des nappes : trois voiles de traînées fines autour de la caméra (vue rapprochée) ---
  const uNappe = uniform(0), uPente = uniform(new Vector2()), nappes = [];
  {
    (light ? [0.022, 0.07] : [0.018, 0.042, 0.11]).forEach((R, i) => {
      const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: BackSide, fog: false }), tour = Math.round(Math.PI * 2 * R / (R * 0.55 + 0.004)), uD = uniform(0);
      const a = uv().x.mul(Math.PI * 2), y = positionLocal.y, tg = vec2(a.cos(), a.sin().negate()), pas = 2 * Math.PI * R / tour;
      // la nappe penche selon la part du vent qui passe en travers du regard
      const u = uv().x.mul(tour).add(dot(uPente, tg).mul(y).div(pas)), v = y.div(pas * 1.6);
      const l1 = texture(traine, vec2(u, v.add(uD))).r, l2 = texture(traine, vec2(u.mul(1.7).add(0.37), v.mul(1.45).add(uD.mul(1.3)))).r;
      // les rafales chassent la pluie par vagues
      const o = texture3D(bruit, vec3(uv().x.mul(3).add(uT.mul(0.05)), v.mul(0.12).add(uD.mul(0.12)), i * 0.31 + 0.1), 0).r;
      m.colorNode = uCoul; m.opacityNode = l1.add(l2.mul(0.7)).mul(smoothstep(0.25, 0.62, o).mul(0.8).add(0.35)).mul(uNappe).mul(smoothstep(R * 1.25, R * 0.7, abs(y)));
      const c = new Mesh(new CylinderGeometry(R, R, R * 2.6, light ? 32 : 48, 6, true), m); c.frustumCulled = false; c.renderOrder = 7 - i * 0.1; c.visible = false; c.layers.set(1); scene.add(c);
      nappes.push({ c, uD, pas });
    });
  }

  // w : météo affichée ; o : { camera, dt, wind, fly, near, neige, radar, night }
  const _c = new Vector3(), _v = new Vector3(), _b = new Color();
  function maj(w, { camera, dt, wind, fly, near, neige, radar, night }) {
    const R = neige ? 0 : Math.min(MM, Math.max(0, w.rain || 0)), ici = !!fly && R >= 0.05;
    // rideaux : la prévision le long du parcours ; pas en vue rapprochée, ni sous le radar en direct
    rideaux.visible = !near && !!points && part > 0 && !radar;
    averses.visible = rideaux.visible; uTombe.value = (uTombe.value + dt * 0.22) % 100; uOp.value = fly ? 0.5 : 1;
    uVue.value = 1; uForce.value = 0.024; if (fly) uPres.value.set(0.5, 8); else uPres.value.set(7, 24); uChute.value = (uChute.value + dt * 0.03) % 1000;
    // couleur de l'air chargé de pluie : le ciel bas, un peu assombri
    uTeinte.value.copy(skyU.horizon.value).multiplyScalar(0.62).lerp(_b.copy(skyU.ombre.value), 0.3);
    uCoul.value.copy(skyU.horizon.value).multiplyScalar(night ? 2.4 : 1.25);
    // vitesse de chute selon la taille des gouttes : bruine 3,5 m/s, averse 8 m/s
    const diam = 0.9 * Math.pow(Math.max(R, 0.05), 0.21), chute = MathUtils.clamp(9.65 - 10.3 * Math.exp(-0.6 * diam * 1.35), 3, 9), vent = w.speed / 3.6 * 0.8;
    uVent.value.set(wind.x, wind.z).multiplyScalar(-Math.min(1.1, vent / chute) * 0.5);
    gouttes.visible = ici; for (const n of nappes) n.c.visible = ici && !!near;
    if (!ici) return;
    // les gouttes suivent la caméra, qui va bien plus vite qu'un cycliste : il ne reste qu'une dérive vers l'arrière
    _v.set(wind.x * vent, -chute, wind.z * vent); uVit.value.copy(_v).multiplyScalar(0.001);
    _c.copy(fly.dir).multiplyScalar(near ? -3.5 : -7).add(_v).multiplyScalar(0.001 * dt);
    const tour = COTE * 10; for (const k of ["x", "y", "z"]) uDep.value[k] = ((uDep.value[k] + _c[k]) % tour + tour) % tour;
    const f = Math.min(1, 0.05 + 0.32 * Math.sqrt(R));
    gouttes.geometry.instanceCount = Math.round(NG * f);
    // traînée d'une pose de 1/60 s, largeur en km, opacité
    uGoutte.value.set(1 / 60, 0.0000026 * diam, Math.min(0.62, 0.24 + 0.125 * Math.sqrt(R)), 0);
    uNappe.value = Math.min(0.35, 0.045 * Math.pow(R, 0.72)); uPente.value.set(wind.x, wind.z).multiplyScalar(vent / chute);
    for (const n of nappes) { n.c.position.copy(camera.position); n.uD.value = (n.uD.value + chute * 0.001 * dt / (n.pas * 1.6)) % 100; }
  }
  return { champ, maj, mouille, ombre, part: () => part, points: () => points, actif: () => uChamp.value > 0, interne: { averses, uClair, uPres, uOp, rideaux, gouttes, nappes, uForce, uTeinte, uCoul, uGoutte, uNappe } };
}
