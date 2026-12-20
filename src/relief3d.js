// Rendu 3D de la page d'accueil : relief du secteur VCVE modélisé dans Blender en tuiles
// (tools/relief/tuiles.py + blender/relief.py) à partir du RGE ALTI et de la photo aérienne IGN,
// éclairage cuit dans la texture, exporté en glTF. Ici : on charge les tuiles sous le parcours de la
// sortie, ciel et brume, tracé coloré selon le vent prévu, nuages, pluie et flèches de vent animés.
// Construit avec `npm run build` vers js/relief3d.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Mesh, MeshBasicMaterial, ShaderMaterial,
  CatmullRomCurve3, TubeGeometry, Vector3, SphereGeometry, Group, Shape, ShapeGeometry, BufferAttribute,
  InstancedMesh, Object3D, BufferGeometry, LineSegments, LineBasicMaterial, Sprite, SpriteMaterial,
  CanvasTexture, SRGBColorSpace, CylinderGeometry, DoubleSide, MathUtils, BackSide, ACESFilmicToneMapping
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const KM_LAT = 111.2;
const rad = d => d * Math.PI / 180;

// villes repères, affichées quand elles sont près du parcours
const VILLES = [["Serris", 2.788, 48.8535], ["Coulommiers", 3.0833, 48.8156], ["Crécy-la-Chapelle", 2.917, 48.858], ["Meaux", 2.878, 48.960],
  ["Lagny-sur-Marne", 2.708, 48.873], ["Tournan-en-Brie", 2.758, 48.740], ["Fontenay-Trésigny", 2.870, 48.705], ["Rozay-en-Brie", 2.960, 48.682],
  ["La Ferté-sous-Jouarre", 3.127, 48.949], ["Lizy-sur-Ourcq", 3.024, 49.024], ["Dammartin-en-Goële", 2.678, 49.054], ["Claye-Souilly", 2.687, 48.945],
  ["Ozoir-la-Ferrière", 2.672, 48.763], ["Faremoutiers", 2.997, 48.799], ["May-en-Multien", 3.030, 49.067], ["Acy-en-Multien", 2.958, 49.104],
  ["Chaumes-en-Brie", 2.842, 48.667], ["Jouarre", 3.130, 48.927], ["Esbly", 2.812, 48.905], ["Mormant", 2.890, 48.609], ["Blandy", 2.781, 48.567]];

// position du soleil (azimut depuis le nord, élévation, en radians), formule simplifiée de la NOAA
function sunPos(date, lat, lon) {
  const d = date.getTime() / 864e5 - 10957.5, g = rad((357.529 + 0.98560028 * d) % 360), q = (280.459 + 0.98564736 * d) % 360;
  const L = rad(q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)), e = rad(23.439 - 0.00000036 * d);
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24, H = rad(gmst * 15 + lon) - ra, la = rad(lat);
  const el = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(H));
  return { az: (az + 2 * Math.PI) % (2 * Math.PI), el };
}

// texture douce d'un flocon de nuage, dessinée une fois
function puffTexture() {
  const s = 128, cv = document.createElement("canvas"); cv.width = cv.height = s;
  const g = cv.getContext("2d");
  for (let k = 0; k < 14; k++) {
    const x = s / 2 + (Math.random() - 0.5) * s * 0.35, y = s / 2 + (Math.random() - 0.5) * s * 0.25, r = s * (0.18 + Math.random() * 0.2);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; return t;
}

export async function start(host, opts) {
  const light = !!opts.light;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const route = opts.route;                      // [[lat, lon], …]
  const base = opts.manifest.replace(/[^/]*$/, "");
  const M = await (await fetch(opts.manifest)).json();
  const A = M.alti[light ? "mobile" : "bureau"], EXAG = M.exag;
  const kx = Math.cos(rad(M.latc)) * KM_LAT;
  const z16 = new Uint16Array(await (await fetch(base + A.fichier)).arrayBuffer());

  // tuiles à charger : celles sous le parcours, avec 6 km de marge
  const lats = route.map(p => p[0]), lons = route.map(p => p[1]);
  const rb = { la0: Math.min(...lats), la1: Math.max(...lats), lo0: Math.min(...lons), lo1: Math.max(...lons) };
  const mLa = 0.054, mLo = 0.08;
  const tiles = M.tuiles.filter(t => t.lo1 > rb.lo0 - mLo && t.lo0 < rb.lo1 + mLo && t.la1 > rb.la0 - mLa && t.la0 < rb.la1 + mLa);
  if (!tiles.length) throw new Error("parcours hors du secteur en relief");
  const ext = { lo0: Math.min(...tiles.map(t => t.lo0)), lo1: Math.max(...tiles.map(t => t.lo1)), la0: Math.min(...tiles.map(t => t.la0)), la1: Math.max(...tiles.map(t => t.la1)) };
  const gx = lon => (lon - M.lonc) * kx, gz = lat => (M.latc - lat) * KM_LAT;      // coordonnées communes (nord vers -z)
  const cx = (gx(ext.lo0) + gx(ext.lo1)) / 2, cz = (gz(ext.la0) + gz(ext.la1)) / 2;
  const W = gx(ext.lo1) - gx(ext.lo0), D = gz(ext.la0) - gz(ext.la1);
  const toX = lon => gx(lon) - cx, toZ = lat => gz(lat) - cz;                     // coordonnées locales, centrées sur les tuiles
  const hy = m => (m - M.min) * EXAG / 1000;

  function elevAt(lon, lat) {
    const fx = MathUtils.clamp((lon - A.lo0) / A.dx, 0, A.nx - 1.001);
    const fy = MathUtils.clamp((A.la1 - lat) / A.dy, 0, A.ny - 1.001);
    const i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, n = A.nx;
    const a = z16[j * n + i], b = z16[j * n + i + 1], c = z16[(j + 1) * n + i], d = z16[(j + 1) * n + i + 1];
    return M.min + ((a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v) * M.scale;
  }
  const elevXZ = (x, zz) => elevAt((x + cx) / kx + M.lonc, M.latc - (zz + cz) / KM_LAT);

  // --- relief Blender ---
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const gltfs = await Promise.all(tiles.map(t => loader.loadAsync(base + t[light ? "mobile" : "bureau"])));
  const world = new Group(); world.position.set(-cx, 0, -cz);
  const groundMats = [];
  gltfs.forEach(gltf => world.add(gltf.scene));
  world.traverse(o => {
    if (!o.isMesh) return;
    const old = o.material, map = old.emissiveMap || old.map;
    if (map) map.anisotropy = 4;
    const m = new MeshBasicMaterial(map ? { map } : { color: old.emissive && old.emissive.getHex() ? old.emissive : new Color(0x2a1f17) });
    m.userData.base = m.color.clone();
    m.onBeforeCompile = shadowShader;
    o.material = m; groundMats.push(m);
  });

  // ombres des nuages : chaque nuage visible projette une tache douce sur le sol, décalée à l'opposé du soleil
  const MAXC = 18;
  const shadowU = { uClouds: { value: Array.from({ length: MAXC }, () => new Vector3(0, -99, 0)) }, uShadow: { value: 0 }, uSun: { value: new Vector3(0.3, 0, 0.5) } };
  function shadowShader(sh) {
    Object.assign(sh.uniforms, shadowU);
    sh.vertexShader = "varying vec3 vWp;\n" + sh.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.)).xyz;");
    sh.fragmentShader = `varying vec3 vWp; uniform vec3 uClouds[${MAXC}]; uniform float uShadow; uniform vec3 uSun;\n` + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      float occ = 0.;
      for (int i = 0; i < ${MAXC}; i++) {
        vec3 c = uClouds[i]; if (c.y < -50.) continue;
        vec2 d = vWp.xz - (c.xz + uSun.xz * (c.y - vWp.y));
        occ = max(occ, exp(-dot(d * vec2(.55, .85), d * vec2(.55, .85))));
      }
      diffuseColor.rgb *= 1. - uShadow * occ;`);
  }

  // --- moteur ---
  const renderer = new WebGLRenderer({ antialias: !light, powerPreference: light ? "low-power" : "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, light ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new Scene();
  scene.add(world);
  const camera = new PerspectiveCamera(40, 1, 0.1, 500);

  // ciel en dégradé, la brume reprend la couleur de l'horizon
  const skyU = { top: { value: new Color() }, horizon: { value: new Color() }, bottom: { value: new Color() }, sunDir: { value: new Vector3(0, 0.2, 1).normalize() }, sunK: { value: 1 } };
  const sky = new Mesh(new SphereGeometry(190, 32, 16), new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `uniform vec3 top, horizon, bottom, sunDir; uniform float sunK; varying vec3 vP;
      void main(){ float h = vP.y; vec3 c = h > 0. ? mix(horizon, top, pow(max(h, 0.), .55)) : mix(horizon, bottom, pow(-h, .4));
        float s = max(dot(normalize(vP), sunDir), 0.);
        vec3 warm = vec3(1., .82, .58) * (1. - smoothstep(.0, .35, sunDir.y)) + vec3(1., .96, .88) * smoothstep(.0, .35, sunDir.y);
        c += warm * sunK * (pow(s, 900.) * 1.6 + pow(s, 40.) * .35 + pow(s, 6.) * .12 * (1. - max(h, 0.)));
        gl_FragColor = vec4(c, 1.); }`
  }));
  scene.add(sky);
  scene.fog = new Fog(0xffffff, 40, 110);
  let fogK = 1, fogBase = 30;
  const applyFog = () => { scene.fog.near = fogBase * 1.05 * fogK; scene.fog.far = fogBase * 3.2 * fogK; };

  // --- tracé ---
  const pts = [];
  for (const p of route) {
    const v = new Vector3(toX(p[1]), hy(elevAt(p[1], p[0])) + 0.07, toZ(p[0]));
    if (!pts.length || v.distanceTo(pts[pts.length - 1]) > 0.05) pts.push(v);
  }
  const loop = pts.length > 2 && pts[0].distanceTo(pts[pts.length - 1]) < 0.4;
  if (loop) pts.pop();
  const curve = new CatmullRomCurve3(pts, loop, "centripetal");
  const tubSeg = light ? 500 : 1100, radSeg = light ? 5 : 8;
  const tube = new TubeGeometry(curve, tubSeg, light ? 0.11 : 0.085, radSeg, loop);
  const tcol = new Float32Array(tube.attributes.position.count * 3).fill(1);
  tube.setAttribute("color", new BufferAttribute(tcol, 3));
  scene.add(new Mesh(tube, new MeshBasicMaterial({ vertexColors: true, fog: false })));
  const brg = (p, q) => {
    const a = rad(p[0]), b = rad(q[0]), dl = rad(q[1] - p[1]);
    return (Math.atan2(Math.sin(dl) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(dl)) * 180 / Math.PI + 360) % 360;
  };
  const segBrg = route.map((p, i) => brg(route[Math.max(0, i - 1)], route[Math.min(route.length - 1, i + 1)]));
  const C = { head: new Color(opts.colors.head), tail: new Color(opts.colors.tail), cross: new Color(opts.colors.cross) };
  function colorRoute(windFrom) {
    const n = route.length;
    for (let s = 0; s <= tubSeg; s++) {
      const i = Math.min(n - 1, Math.round(s / tubSeg * (n - 1)));
      const h = Math.cos(rad(windFrom - segBrg[i]));
      const c = h > 0.4 ? C.head : h < -0.4 ? C.tail : C.cross;
      for (let r = 0; r <= radSeg; r++) tcol.set([c.r, c.g, c.b], (s * (radSeg + 1) + r) * 3);
    }
    tube.attributes.color.needsUpdate = true;
  }

  const rider = new Mesh(new SphereGeometry(0.16, 16, 12), new MeshBasicMaterial({ color: 0xffffff, fog: false }));
  const halo = new Mesh(new SphereGeometry(0.34, 16, 12), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false, fog: false }));
  rider.add(halo); scene.add(rider);

  function label(text, lon, lat, big) {
    const cv = document.createElement("canvas"), g = cv.getContext("2d"), fs = 44;
    g.font = `600 ${fs}px Inter, system-ui, sans-serif`;
    const w = Math.ceil(g.measureText(text).width) + 36; cv.width = w; cv.height = fs + 28;
    g.font = `600 ${fs}px Inter, system-ui, sans-serif`;
    g.fillStyle = "rgba(11,31,46,.78)"; g.beginPath(); g.roundRect(0, 0, w, cv.height, 14); g.fill();
    g.fillStyle = "#eef4f9"; g.textBaseline = "middle"; g.fillText(text, 18, cv.height / 2 + 2);
    const tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace;
    const sp = new Sprite(new SpriteMaterial({ map: tex, depthTest: false, transparent: true, fog: false, toneMapped: false, sizeAttenuation: false }));
    const s = (big ? 0.05 : 0.042) * (light ? 1.25 : 1); sp.scale.set(s * w / cv.height, s, 1);
    const x = toX(lon), zz = toZ(lat), y = hy(elevAt(lon, lat));
    sp.position.set(x, y + 1.5, zz); sp.renderOrder = 10;
    const pin = new Mesh(new CylinderGeometry(0.02, 0.02, 1.2, 6), new MeshBasicMaterial({ color: 0xeef4f9, transparent: true, opacity: 0.7, fog: false }));
    pin.position.set(x, y + 0.65, zz);
    scene.add(sp, pin);
  }
  // départ, puis les villes les plus proches du tracé (à moins de 2,5 km), en évitant les doublons
  label(opts.startLabel || "Départ", route[0][1], route[0][0], true);
  const near = VILLES.map(([n, lo, la]) => {
    let d = 1e9; for (let i = 0; i < route.length; i += 3) d = Math.min(d, Math.hypot((route[i][1] - lo) * kx, (route[i][0] - la) * KM_LAT));
    return { n, lo, la, d, d0: Math.hypot((route[0][1] - lo) * kx, (route[0][0] - la) * KM_LAT) };
  }).filter(v => v.d < 2.5 && v.d0 > 4).sort((a, b) => a.d - b.d).slice(0, light ? 3 : 5);
  near.forEach(v => label(v.n, v.lo, v.la));

  // --- flèches de vent : couleur et longueur selon la force du vent qu'elles portent (vent moyen + rafales) ---
  const sh = new Shape();
  sh.moveTo(-0.02, -0.5); sh.lineTo(0.02, -0.5); sh.lineTo(0.07, 0.14); sh.lineTo(0.2, 0.1);
  sh.lineTo(0, 0.5); sh.lineTo(-0.2, 0.1); sh.lineTo(-0.07, 0.14); sh.closePath();
  const arrowGeo = new ShapeGeometry(sh, 6); arrowGeo.rotateX(-Math.PI / 2);
  const nArrows = light ? 34 : 80;
  const arrowMat = new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, side: DoubleSide, depthWrite: false, fog: false, toneMapped: false });
  // la queue de la flèche s'efface comme une traînée
  arrowMat.onBeforeCompile = s => {
    s.vertexShader = "varying float vLz;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvLz = position.z;");
    s.fragmentShader = "varying float vLz;\n" + s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.a *= smoothstep(.5, -.1, vLz);");
  };
  const arrows = new InstancedMesh(arrowGeo, arrowMat, nArrows);
  arrows.renderOrder = 5; scene.add(arrows);
  const aCol = new Color();
  for (let i = 0; i < nArrows; i++) arrows.setColorAt(i, aCol.set(0xffffff));
  const aPos = []; for (let i = 0; i < nArrows; i++) aPos.push([(Math.random() - 0.5) * W, (Math.random() - 0.5) * D, Math.random()]);
  const dummy = new Object3D();

  // échelle de couleur du vent (km/h), la même que la légende de la page
  const WSCALE = [[0, 0xbfe6ff], [10, 0x5fd3ff], [20, 0x7cf08a], [30, 0xffe14a], [40, 0xff9a2e], [50, 0xff4d6d], [65, 0xc77dff]].map(([k, c]) => [k, new Color(c)]);
  function windColor(kmh, out) {
    for (let i = 1; i < WSCALE.length; i++) if (kmh <= WSCALE[i][0] || i === WSCALE.length - 1) {
      const [k0, c0] = WSCALE[i - 1], [k1, c1] = WSCALE[i];
      return out.copy(c0).lerp(c1, MathUtils.clamp((kmh - k0) / (k1 - k0), 0, 1));
    }
  }

  // --- nuages : grappes de flocons doux ---
  const puff = puffTexture();
  const cloudMats = [];
  const maxClouds = light ? 8 : 18, clouds = [];
  for (let i = 0; i < maxClouds; i++) {
    const g = new Group(), n = light ? 7 : 12;
    for (let k = 0; k < n; k++) {
      const m = new SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0.6, fog: false });
      cloudMats.push(m);
      const sp = new Sprite(m), s = 0.7 + Math.random() * 1.1;
      sp.scale.set(s * 1.5, s, 1);
      sp.position.set((Math.random() - 0.5) * 2.6, (Math.random() - 0.3) * 0.45, (Math.random() - 0.5) * 1.4);
      g.add(sp);
    }
    g.position.set((Math.random() - 0.5) * W, 5.5 + Math.random() * 1.5, (Math.random() - 0.5) * D);
    g.visible = false; scene.add(g); clouds.push(g);
  }

  // --- pluie ---
  const nDrops = light ? 350 : 1400;
  const dropPos = new Float32Array(nDrops * 6);
  const dropGeo = new BufferGeometry(); dropGeo.setAttribute("position", new BufferAttribute(dropPos, 3));
  const rain = new LineSegments(dropGeo, new LineBasicMaterial({ color: 0xc4d6ef, transparent: true, opacity: 0.5, fog: false }));
  rain.visible = false; scene.add(rain);
  const drops = []; for (let i = 0; i < nDrops; i++) drops.push([(Math.random() - 0.5) * W, Math.random() * 5, (Math.random() - 0.5) * D]);

  // --- météo : ciel, lumière du sol, nuages ---
  const wx = { from: 215, speed: 12, gust: 20, cloud: 40, rain: 0, day: 1 };
  const wind = new Vector3(); let activeClouds = 0;
  function setWeather(w) {
    Object.assign(wx, w);
    const to = rad(wx.from + 180);
    wind.set(Math.sin(to), 0, -Math.cos(to));
    colorRoute(wx.from);
    activeClouds = Math.round(MathUtils.clamp(wx.cloud, 0, 100) / 100 * maxClouds);
    clouds.forEach((c, i) => { c.visible = i < activeClouds; });
    const night = !wx.day, grey = MathUtils.clamp((wx.cloud - 50) / 50, 0, 1) * 0.6 + (wx.rain > 0 ? 0.4 : 0);
    // ciel : bleu dégagé, gris couvert, bleu nuit
    const top = night ? new Color(0x05101c) : new Color(0x3d78c2).lerp(new Color(0x7d8a98), grey);
    const hor = night ? new Color(0x1c2c40) : new Color(0xcfe2f2).lerp(new Color(0xb4bcc4), grey);
    skyU.top.value.copy(top); skyU.horizon.value.copy(hor); skyU.bottom.value.copy(hor.clone().multiplyScalar(0.55));
    scene.fog.color.copy(hor); fogK = 1 - grey * 0.3; applyFog();
    // sol : la texture porte la lumière du jour, on l'assombrit la nuit ou sous la pluie
    const tint = night ? new Color(0.30, 0.36, 0.52) : new Color(1, 1, 1).lerp(new Color(0.78, 0.80, 0.84), grey);
    groundMats.forEach(m => m.color.copy(m.userData.base).multiply(tint));
    const cc = night ? 0.22 : 1 - grey * 0.35;
    cloudMats.forEach(m => { m.color.setScalar(cc); m.opacity = wx.rain > 0 ? 0.75 : 0.6; });
    rain.visible = wx.rain > 0;
    rain.material.opacity = MathUtils.clamp(0.25 + wx.rain * 0.25, 0.25, 0.75);
    rider.material.color.set(night ? 0xffe9a8 : 0xffffff);
    // soleil à l'heure de la prévision : halo dans le ciel, sens des ombres de nuages
    const sun = sunPos(wx.time ? new Date(wx.time) : new Date(), M.latc, M.lonc);
    const sd = new Vector3(Math.sin(sun.az) * Math.cos(sun.el), Math.sin(sun.el), -Math.cos(sun.az) * Math.cos(sun.el));
    skyU.sunDir.value.copy(sd);
    skyU.sunK.value = night ? 0 : MathUtils.clamp(1 - (wx.cloud - 30) / 60, 0.05, 1) * (wx.rain > 0 ? 0.3 : 1) * MathUtils.clamp(sun.el / rad(3) + 0.3, 0, 1);
    // décalage horizontal de l'ombre par unité de hauteur (hauteurs exagérées ×EXAG, soleil bas limité à 10°)
    const k = 1 / Math.tan(Math.max(sun.el, rad(10))) / EXAG;
    shadowU.uSun.value.set(-Math.sin(sun.az) * k, 0, Math.cos(sun.az) * k);
    shadowU.uShadow.value = night ? 0 : MathUtils.clamp(0.42 - Math.max(0, wx.cloud - 75) / 60, 0.1, 0.42) * (wx.cloud > 5 ? 1 : 0);
  }
  setWeather({});

  // --- caméra et interaction ---
  let az = rad(-18), el = rad(34), dist = 30, fit = 30, dragging = false, lastX = 0, lastY = 0, idle = 0;
  const rx0 = toX(rb.lo0), rx1 = toX(rb.lo1), rz0 = toZ(rb.la1), rz1 = toZ(rb.la0);
  const target = new Vector3((rx0 + rx1) / 2, 0.3, (rz0 + rz1) / 2);
  const RW = (rx1 - rx0) + 4, RD = (rz1 - rz0) + 4;             // emprise du parcours, avec 2 km de marge
  const cv = renderer.domElement;
  cv.style.touchAction = "pan-y";
  cv.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; lastY = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => {
    if (!dragging) return;
    az -= (e.clientX - lastX) * 0.006;
    if (e.pointerType === "mouse") el = MathUtils.clamp(el + (e.clientY - lastY) * 0.004, rad(15), rad(70));
    lastX = e.clientX; lastY = e.clientY; idle = 0;
  });
  const end = () => { dragging = false; };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  cv.addEventListener("wheel", e => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault(); dist = MathUtils.clamp(dist + e.deltaY * 0.02, fit * 0.55, fit * 1.6);
  }, { passive: false });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 55 : 40;
    camera.updateProjectionMatrix();
    const tv = Math.tan(rad(camera.fov / 2)), th = tv * camera.aspect, diag = Math.hypot(RW, RD) * 0.5;
    fit = MathUtils.clamp(Math.max(diag * 0.95 / th, diag * 0.72 / tv), 12, 70);
    dist = fit; fogBase = fit; applyFog();
    el = camera.aspect < 1 ? rad(56) : rad(34);
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize();

  // --- animation ---
  let visible = true, last = performance.now(), t = 0, raf = 0, dead = false;
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const anim = reduced ? 0 : dt;
    t += anim; idle += dt;
    if (!dragging && idle > 2.5 && !reduced) az += dt * 0.05;
    camera.position.set(target.x + dist * Math.cos(el) * Math.sin(az), target.y + dist * Math.sin(el), target.z + dist * Math.cos(el) * Math.cos(az));
    camera.lookAt(target);
    sky.position.copy(camera.position);

    const u = MathUtils.clamp((t / 40) % 1, 0, 0.9999), p = curve.getPointAt(u);
    rider.position.copy(p); rider.position.y += 0.1;
    halo.scale.setScalar(1 + 0.25 * Math.sin(t * 4));

    const ang = Math.atan2(-wind.x, -wind.z), gx2 = -wind.z, gz2 = wind.x;
    for (let i = 0; i < nArrows; i++) {
      const a = aPos[i];
      // rafales : des bouffées qui avancent avec le vent ; chaque flèche porte le vent local, entre le vent moyen et la rafale
      const along = a[0] * wind.x + a[1] * wind.z, across = a[0] * gx2 + a[1] * gz2;
      const g = MathUtils.clamp(0.5 + 0.5 * Math.sin(along * 0.42 - t * (0.6 + wx.speed / 30)) * Math.cos(across * 0.33 + t * 0.15) + 0.15 * Math.sin(i * 7.3), 0, 1);
      const kmh = wx.speed + (Math.max(wx.gust, wx.speed) - wx.speed) * g * g;
      const v = (0.5 + kmh / 9) * anim, sc = 1.5 + Math.min(kmh, 70) / 16;
      arrows.setColorAt(i, windColor(kmh, aCol));
      a[0] += wind.x * v; a[1] += wind.z * v; a[2] += anim * 0.25;
      if (a[0] > W / 2) a[0] -= W; if (a[0] < -W / 2) a[0] += W;
      if (a[1] > D / 2) a[1] -= D; if (a[1] < -D / 2) a[1] += D;
      const fade = Math.sin((a[2] % 1) * Math.PI);
      const edge = Math.min(1, (W / 2 - Math.abs(a[0])) / 2, (D / 2 - Math.abs(a[1])) / 2);
      const s = sc * fade * Math.max(0, edge) + 1e-4;
      dummy.position.set(a[0], hy(elevXZ(a[0], a[1])) + 0.8 + 0.08 * Math.sin(i + t), a[1]);
      dummy.rotation.set(0, ang, 0);
      dummy.scale.set(s, s, s * (0.85 + Math.min(kmh, 80) / 45));
      dummy.updateMatrix(); arrows.setMatrixAt(i, dummy.matrix);
    }
    arrows.instanceMatrix.needsUpdate = true; arrows.instanceColor.needsUpdate = true;

    const cv2 = (0.15 + wx.speed / 40) * anim;
    for (let i = 0; i < activeClouds; i++) {
      const c = clouds[i];
      c.position.x += wind.x * cv2; c.position.z += wind.z * cv2;
      if (c.position.x > W / 2 + 3) c.position.x -= W + 6; if (c.position.x < -W / 2 - 3) c.position.x += W + 6;
      if (c.position.z > D / 2 + 3) c.position.z -= D + 6; if (c.position.z < -D / 2 - 3) c.position.z += D + 6;
    }
    for (let i = 0; i < MAXC; i++) {
      const u3 = shadowU.uClouds.value[i];
      if (i < activeClouds) u3.copy(clouds[i].position); else u3.y = -99;
    }

    if (rain.visible) {
      const fall = 9 * anim, slant = 0.08 + wx.speed / 120;
      for (let i = 0; i < nDrops; i++) {
        const d = drops[i];
        d[1] -= fall; d[0] += wind.x * slant * fall; d[2] += wind.z * slant * fall;
        if (d[1] < hy(elevXZ(d[0], d[2]))) {
          const c = activeClouds ? clouds[i % activeClouds].position : null;
          d[0] = c ? c.x + (Math.random() - 0.5) * 4 : (Math.random() - 0.5) * W;
          d[2] = c ? c.z + (Math.random() - 0.5) * 2.5 : (Math.random() - 0.5) * D;
          d[1] = c ? c.y - 0.5 : 5;
          d[0] = MathUtils.clamp(d[0], -W / 2, W / 2); d[2] = MathUtils.clamp(d[2], -D / 2, D / 2);
        }
        const o = i * 6;
        dropPos[o] = d[0]; dropPos[o + 1] = d[1]; dropPos[o + 2] = d[2];
        dropPos[o + 3] = d[0] - wind.x * slant * 0.35; dropPos[o + 4] = d[1] + 0.35; dropPos[o + 5] = d[2] - wind.z * slant * 0.35;
      }
      dropGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
    if (visible && !document.hidden && !dead) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && visible && !document.hidden && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }); io.observe(host);
  document.addEventListener("visibilitychange", kick);
  kick();

  function destroy() {
    dead = true; if (raf) cancelAnimationFrame(raf);
    io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", kick);
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) [].concat(m).forEach(x => { if (x.map) x.map.dispose(); x.dispose(); }); });
    renderer.dispose(); renderer.domElement.remove();
  }
  return { setWeather, destroy };
}
