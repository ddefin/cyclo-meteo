// Rendu 3D de la page d'accueil : relief modélisé dans Blender (blender/relief.py) à partir du
// RGE ALTI et de la photo aérienne de l'IGN, éclairage cuit dans la texture, exporté en glTF.
// Ici : ciel et brume, boucle du dimanche colorée selon le vent réel, nuages, pluie et flèches de
// vent animés d'après Open-Meteo. Construit avec `npm run build` vers js/relief3d.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Mesh, MeshBasicMaterial, ShaderMaterial,
  CatmullRomCurve3, TubeGeometry, Vector3, SphereGeometry, Group, Shape, ShapeGeometry, BufferAttribute,
  InstancedMesh, Object3D, BufferGeometry, LineSegments, LineBasicMaterial, Sprite, SpriteMaterial,
  CanvasTexture, SRGBColorSpace, CylinderGeometry, DoubleSide, MathUtils, BackSide, ACESFilmicToneMapping
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import DEM from "./relief-serris.json";

const KM_LAT = 111.2;
const EXAG = 7;           // exagération verticale : la même que dans blender/relief.py
const rad = d => d * Math.PI / 180;

function decodeDem() {
  const bin = atob(DEM.b64), n = bin.length / 2, z = new Float32Array(n);
  for (let i = 0; i < n; i++) z[i] = DEM.min + (bin.charCodeAt(2 * i) | bin.charCodeAt(2 * i + 1) << 8) * DEM.scale;
  return z;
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
  const route = opts.route;
  const latC = (DEM.la0 + DEM.la1) / 2, kx = Math.cos(rad(latC)) * KM_LAT;
  const W = (DEM.lo1 - DEM.lo0) * kx, D = (DEM.la1 - DEM.la0) * KM_LAT;
  const z = decodeDem(), zMin = DEM.min;
  const toX = lon => (lon - DEM.lo0) * kx - W / 2;
  const toZ = lat => (DEM.la1 - lat) * KM_LAT - D / 2;   // nord vers -z
  const hy = m => (m - zMin) * EXAG / 1000;

  function elevAt(lon, lat) {
    const fx = MathUtils.clamp((lon - DEM.lo0) / (DEM.lo1 - DEM.lo0) * (DEM.nx - 1), 0, DEM.nx - 1.001);
    const fy = MathUtils.clamp((DEM.la1 - lat) / (DEM.la1 - DEM.la0) * (DEM.ny - 1), 0, DEM.ny - 1.001);
    const i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, n = DEM.nx;
    const a = z[j * n + i], b = z[j * n + i + 1], c = z[(j + 1) * n + i], d = z[(j + 1) * n + i + 1];
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  }
  const elevXZ = (x, zz) => elevAt((x + W / 2) / kx + DEM.lo0, DEM.la1 - (zz + D / 2) / KM_LAT);

  // --- relief Blender ---
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(light ? opts.models.mobile : opts.models.desktop);
  const groundMats = [];
  gltf.scene.traverse(o => {
    if (!o.isMesh) return;
    const old = o.material, map = old.emissiveMap || old.map;
    if (map) map.anisotropy = 4;
    const m = new MeshBasicMaterial(map ? { map } : { color: old.emissive && old.emissive.getHex() ? old.emissive : new Color(0x2a1f17) });
    m.userData.base = m.color.clone();
    o.material = m; groundMats.push(m);
  });

  // --- moteur ---
  const renderer = new WebGLRenderer({ antialias: !light, powerPreference: light ? "low-power" : "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, light ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new Scene();
  scene.add(gltf.scene);
  const camera = new PerspectiveCamera(40, 1, 0.1, 400);

  // ciel en dégradé, la brume reprend la couleur de l'horizon
  const skyU = { top: { value: new Color() }, horizon: { value: new Color() }, bottom: { value: new Color() } };
  const sky = new Mesh(new SphereGeometry(150, 32, 16), new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `uniform vec3 top, horizon, bottom; varying vec3 vP;
      void main(){ float h = vP.y; vec3 c = h > 0. ? mix(horizon, top, pow(h, .55)) : mix(horizon, bottom, pow(-h, .4));
      gl_FragColor = vec4(c, 1.); }`
  }));
  scene.add(sky);
  scene.fog = new Fog(0xffffff, 34, 90);

  // --- tracé ---
  const pts = [];
  for (const p of route) {
    const v = new Vector3(toX(p[1]), hy(elevAt(p[1], p[0])) + 0.07, toZ(p[0]));
    if (!pts.length || v.distanceTo(pts[pts.length - 1]) > 0.05) pts.push(v);
  }
  if (pts.length > 2 && pts[0].distanceTo(pts[pts.length - 1]) < 0.3) pts.pop();
  const curve = new CatmullRomCurve3(pts, true, "centripetal");
  const tubSeg = light ? 500 : 1100, radSeg = light ? 5 : 8;
  const tube = new TubeGeometry(curve, tubSeg, light ? 0.075 : 0.06, radSeg, true);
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
    const sp = new Sprite(new SpriteMaterial({ map: tex, depthTest: false, transparent: true, fog: false, toneMapped: false }));
    const s = (big ? 1.1 : 0.9) * (light ? 1.5 : 1); sp.scale.set(s * w / cv.height, s, 1);
    const x = toX(lon), zz = toZ(lat), y = hy(elevAt(lon, lat));
    sp.position.set(x, y + 1.5, zz); sp.renderOrder = 10;
    const pin = new Mesh(new CylinderGeometry(0.02, 0.02, 1.2, 6), new MeshBasicMaterial({ color: 0xeef4f9, transparent: true, opacity: 0.7, fog: false }));
    pin.position.set(x, y + 0.65, zz);
    scene.add(sp, pin);
  }
  label("Serris", 2.788, 48.8535, true);
  label("Coulommiers", 3.0833, 48.8156);
  label("Crécy-la-Chapelle", 2.917, 48.858);
  if (!light) label("Tigeaux", 2.905, 48.828);

  // --- flèches de vent, fines et translucides ---
  const sh = new Shape();
  sh.moveTo(-0.04, -0.5); sh.lineTo(0.04, -0.5); sh.lineTo(0.04, 0.18); sh.lineTo(0.14, 0.18);
  sh.lineTo(0, 0.5); sh.lineTo(-0.14, 0.18); sh.lineTo(-0.04, 0.18); sh.closePath();
  const arrowGeo = new ShapeGeometry(sh); arrowGeo.rotateX(-Math.PI / 2);
  const nArrows = light ? 20 : 42;
  const arrows = new InstancedMesh(arrowGeo, new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88, side: DoubleSide, depthWrite: false, fog: false }), nArrows);
  arrows.renderOrder = 5; scene.add(arrows);
  const aPos = []; for (let i = 0; i < nArrows; i++) aPos.push([(Math.random() - 0.5) * W, (Math.random() - 0.5) * D, Math.random()]);
  const dummy = new Object3D();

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
    scene.fog.color.copy(hor); scene.fog.near = 30 - grey * 8; scene.fog.far = 90 - grey * 30;
    // sol : la texture porte la lumière du jour, on l'assombrit la nuit ou sous la pluie
    const tint = night ? new Color(0.30, 0.36, 0.52) : new Color(1, 1, 1).lerp(new Color(0.78, 0.80, 0.84), grey);
    groundMats.forEach(m => m.color.copy(m.userData.base).multiply(tint));
    const cc = night ? 0.22 : 1 - grey * 0.35;
    cloudMats.forEach(m => { m.color.setScalar(cc); m.opacity = wx.rain > 0 ? 0.75 : 0.6; });
    rain.visible = wx.rain > 0;
    rain.material.opacity = MathUtils.clamp(0.25 + wx.rain * 0.25, 0.25, 0.75);
    rider.material.color.set(night ? 0xffe9a8 : 0xffffff);
  }
  setWeather({});

  // --- caméra et interaction ---
  let az = rad(-18), el = rad(34), dist = 30, fit = 30, dragging = false, lastX = 0, lastY = 0, idle = 0;
  const target = new Vector3(0, 0.3, 0);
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
    const th = Math.tan(rad(camera.fov / 2)) * camera.aspect;
    fit = MathUtils.clamp((camera.aspect < 1 ? W * 0.5 * 1.12 : Math.hypot(W, D) * 0.5 * 0.92) / th, 14, 50);
    dist = fit;
    el = camera.aspect < 1 ? rad(56) : rad(34);
  }
  new ResizeObserver(resize).observe(host); resize();

  // --- animation ---
  let visible = true, last = performance.now(), t = 0, raf = 0;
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

    const v = (0.5 + wx.speed / 9) * anim, sc = 1.2 + Math.min(wx.speed, 50) / 26;
    const ang = Math.atan2(-wind.x, -wind.z);
    for (let i = 0; i < nArrows; i++) {
      const a = aPos[i];
      a[0] += wind.x * v; a[1] += wind.z * v; a[2] += anim * 0.25;
      if (a[0] > W / 2) a[0] -= W; if (a[0] < -W / 2) a[0] += W;
      if (a[1] > D / 2) a[1] -= D; if (a[1] < -D / 2) a[1] += D;
      const fade = Math.sin((a[2] % 1) * Math.PI);
      const edge = Math.min(1, (W / 2 - Math.abs(a[0])) / 2, (D / 2 - Math.abs(a[1])) / 2);
      const s = sc * fade * Math.max(0, edge) + 1e-4;
      dummy.position.set(a[0], hy(elevXZ(a[0], a[1])) + 0.8 + 0.08 * Math.sin(i + t), a[1]);
      dummy.rotation.set(0, ang, 0);
      dummy.scale.set(s, s, s * (0.8 + Math.min(wx.gust, 80) / 60));
      dummy.updateMatrix(); arrows.setMatrixAt(i, dummy.matrix);
    }
    arrows.instanceMatrix.needsUpdate = true;

    const cv2 = (0.15 + wx.speed / 40) * anim;
    for (let i = 0; i < activeClouds; i++) {
      const c = clouds[i];
      c.position.x += wind.x * cv2; c.position.z += wind.z * cv2;
      if (c.position.x > W / 2 + 3) c.position.x -= W + 6; if (c.position.x < -W / 2 - 3) c.position.x += W + 6;
      if (c.position.z > D / 2 + 3) c.position.z -= D + 6; if (c.position.z < -D / 2 - 3) c.position.z += D + 6;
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
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }).observe(host);
  document.addEventListener("visibilitychange", kick);
  kick();

  return { setWeather };
}
