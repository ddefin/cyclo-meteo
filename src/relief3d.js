// Rendu 3D de la page d'accueil : relief autour de Serris (IGN RGE ALTI), boucle du dimanche
// colorée selon le vent réel, nuages, pluie et flèches de vent animés d'après Open-Meteo.
// Construit avec `npm run build` vers js/relief3d.js (Three.js inclus, rien d'autre à charger).
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight, AmbientLight,
  PlaneGeometry, BufferAttribute, Mesh, MeshStandardMaterial, MeshLambertMaterial, MeshBasicMaterial,
  CatmullRomCurve3, TubeGeometry, Vector3, SphereGeometry, IcosahedronGeometry, Group, Shape, ShapeGeometry,
  InstancedMesh, Object3D, BufferGeometry, LineSegments, LineBasicMaterial, Sprite, SpriteMaterial,
  CanvasTexture, SRGBColorSpace, CylinderGeometry, DoubleSide, MathUtils
} from "three";
import DEM from "./relief-serris.json";

const KM_LAT = 111.2;
const EXAG = 14;          // exagération verticale du relief
const rad = d => d * Math.PI / 180;

function decodeDem() {
  const bin = atob(DEM.b64), z = new Float32Array(bin.length);
  for (let i = 0; i < bin.length; i++) z[i] = bin.charCodeAt(i) + DEM.min;
  return z;
}

export function start(host, opts) {
  const light = !!opts.light;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const route = opts.route;
  const latC = (DEM.la0 + DEM.la1) / 2, kx = Math.cos(rad(latC)) * KM_LAT;
  const W = (DEM.lo1 - DEM.lo0) * kx, D = (DEM.la1 - DEM.la0) * KM_LAT;
  const z = decodeDem();
  const zMin = DEM.min;
  const toX = lon => (lon - DEM.lo0) * kx - W / 2;
  const toZ = lat => (DEM.la1 - lat) * KM_LAT - D / 2;   // nord vers -z
  const hy = m => (m - zMin) * EXAG / 1000;               // altitude (m) -> unités (km)

  function elevAt(lon, lat) {   // interpolation bilinéaire dans la grille
    const fx = MathUtils.clamp((lon - DEM.lo0) / (DEM.lo1 - DEM.lo0) * (DEM.nx - 1), 0, DEM.nx - 1.001);
    const fy = MathUtils.clamp((DEM.la1 - lat) / (DEM.la1 - DEM.la0) * (DEM.ny - 1), 0, DEM.ny - 1.001);
    const i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, n = DEM.nx;
    const a = z[j * n + i], b = z[j * n + i + 1], c = z[(j + 1) * n + i], d = z[(j + 1) * n + i + 1];
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  }
  const elevXZ = (x, zz) => elevAt((x + W / 2) / kx + DEM.lo0, DEM.la1 - (zz + D / 2) / KM_LAT);

  // --- moteur ---
  const renderer = new WebGLRenderer({ antialias: !light, alpha: false, powerPreference: light ? "low-power" : "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, light ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new Scene();
  const bg = new Color(opts.background || "#13344d");
  scene.background = bg;
  scene.fog = new Fog(bg, 30, 62);
  const camera = new PerspectiveCamera(40, 1, 0.1, 200);

  const hemi = new HemisphereLight(0xdfefff, 0x3a4a2a, 1.1);
  const sun = new DirectionalLight(0xfff1d6, 2.0);
  sun.position.set(-12, 18, 8);
  const amb = new AmbientLight(0xffffff, 0.15);
  scene.add(hemi, sun, amb);

  // --- relief ---
  const step = light ? 2 : 1;
  const gx = Math.floor((DEM.nx - 1) / step), gy = Math.floor((DEM.ny - 1) / step);
  const geo = new PlaneGeometry(W, D, gx, gy);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, cols = new Float32Array(pos.count * 3);
  const ramp = [[39, [0.32, 0.45, 0.50]], [50, [0.36, 0.52, 0.36]], [90, [0.47, 0.60, 0.36]], [125, [0.66, 0.66, 0.42]], [150, [0.70, 0.60, 0.44]], [175, [0.80, 0.76, 0.66]]];
  for (let k = 0; k < pos.count; k++) {
    const ix = k % (gx + 1), iy = (k / (gx + 1)) | 0;
    const e = z[(iy * step) * DEM.nx + ix * step];
    pos.setY(k, hy(e));
    let c = ramp[ramp.length - 1][1];
    for (let r = 1; r < ramp.length; r++) if (e <= ramp[r][0]) {
      const [e0, c0] = ramp[r - 1], [e1, c1] = ramp[r], t = MathUtils.clamp((e - e0) / (e1 - e0), 0, 1);
      c = c0.map((v, q) => v + (c1[q] - v) * t); break;
    }
    cols.set(c, k * 3);
  }
  geo.setAttribute("color", new BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const terrain = new Mesh(geo, new MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }));
  scene.add(terrain);

  // --- tracé ---
  const pts = [];
  for (const p of route) {
    const v = new Vector3(toX(p[1]), hy(elevAt(p[1], p[0])) + 0.12, toZ(p[0]));
    if (!pts.length || v.distanceTo(pts[pts.length - 1]) > 0.05) pts.push(v);
  }
  if (pts.length > 2 && pts[0].distanceTo(pts[pts.length - 1]) < 0.3) pts.pop();   // boucle fermée : pas de point en double
  const curve = new CatmullRomCurve3(pts, true, "centripetal");
  const tubSeg = light ? 400 : 900, radSeg = light ? 5 : 8;
  const tube = new TubeGeometry(curve, tubSeg, light ? 0.11 : 0.09, radSeg, true);
  const tcol = new Float32Array(tube.attributes.position.count * 3).fill(1);
  tube.setAttribute("color", new BufferAttribute(tcol, 3));
  const routeMesh = new Mesh(tube, new MeshBasicMaterial({ vertexColors: true }));
  scene.add(routeMesh);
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

  // cycliste qui parcourt la boucle
  const rider = new Mesh(new SphereGeometry(0.22, 16, 12), new MeshBasicMaterial({ color: 0xffffff }));
  const halo = new Mesh(new SphereGeometry(0.42, 16, 12), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false }));
  rider.add(halo); scene.add(rider);

  // repères
  function label(text, lon, lat, big) {
    const cv = document.createElement("canvas"), g = cv.getContext("2d"), fs = 44;
    g.font = `600 ${fs}px Inter, system-ui, sans-serif`;
    const w = Math.ceil(g.measureText(text).width) + 36; cv.width = w; cv.height = fs + 28;
    g.font = `600 ${fs}px Inter, system-ui, sans-serif`;
    g.fillStyle = "rgba(11,31,46,.78)"; g.beginPath(); g.roundRect(0, 0, w, cv.height, 14); g.fill();
    g.fillStyle = "#eef4f9"; g.textBaseline = "middle"; g.fillText(text, 18, cv.height / 2 + 2);
    const tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace;
    const sp = new Sprite(new SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
    const s = big ? 1.25 : 1.0; sp.scale.set(s * w / cv.height, s, 1);
    const x = toX(lon), zz = toZ(lat), y = hy(elevAt(lon, lat));
    sp.position.set(x, y + 1.6, zz); sp.renderOrder = 10;
    const pin = new Mesh(new CylinderGeometry(0.03, 0.03, 1.3, 6), new MeshBasicMaterial({ color: 0xeef4f9, transparent: true, opacity: 0.7 }));
    pin.position.set(x, y + 0.7, zz);
    scene.add(sp, pin);
  }
  label("Serris", 2.788, 48.8535, true);
  label("Coulommiers", 3.0833, 48.8156);
  label("Crécy-la-Chapelle", 2.917, 48.858);
  if (!light) label("Tigeaux", 2.905, 48.828);

  // --- flèches de vent ---
  const arrowShape = new Shape();
  arrowShape.moveTo(-0.07, -0.5); arrowShape.lineTo(0.07, -0.5); arrowShape.lineTo(0.07, 0.1); arrowShape.lineTo(0.22, 0.1);
  arrowShape.lineTo(0, 0.5); arrowShape.lineTo(-0.22, 0.1); arrowShape.lineTo(-0.07, 0.1); arrowShape.closePath();
  const arrowGeo = new ShapeGeometry(arrowShape); arrowGeo.rotateX(-Math.PI / 2);   // pointe vers -z (nord)
  const nArrows = light ? 22 : 48;
  const arrows = new InstancedMesh(arrowGeo, new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.82, side: DoubleSide, depthWrite: false }), nArrows);
  arrows.renderOrder = 5; scene.add(arrows);
  const aPos = []; for (let i = 0; i < nArrows; i++) aPos.push([(Math.random() - 0.5) * W, (Math.random() - 0.5) * D, Math.random()]);
  const dummy = new Object3D();

  // --- nuages ---
  const cloudMat = new MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, flatShading: true });
  const puff = new IcosahedronGeometry(1, light ? 1 : 2);
  const maxClouds = light ? 7 : 16, clouds = [];
  for (let i = 0; i < maxClouds; i++) {
    const g = new Group(), n = 4 + (Math.random() * 4 | 0);
    for (let k = 0; k < n; k++) {
      const m = new Mesh(puff, cloudMat), s = 0.45 + Math.random() * 0.6;
      m.scale.set(s * 1.3, s * 0.75, s); m.position.set((k - n / 2) * 0.6 + Math.random() * 0.3, Math.random() * 0.4, (Math.random() - 0.5) * 1.1);
      g.add(m);
    }
    g.position.set((Math.random() - 0.5) * W, 5 + Math.random() * 1.5, (Math.random() - 0.5) * D);
    g.rotation.y = Math.random() * Math.PI; g.visible = false;
    scene.add(g); clouds.push(g);
  }

  // --- pluie ---
  const nDrops = light ? 350 : 1400;
  const dropPos = new Float32Array(nDrops * 6);
  const dropGeo = new BufferGeometry(); dropGeo.setAttribute("position", new BufferAttribute(dropPos, 3));
  const rain = new LineSegments(dropGeo, new LineBasicMaterial({ color: 0xb9d4ff, transparent: true, opacity: 0.55 }));
  rain.visible = false; scene.add(rain);
  const drops = []; for (let i = 0; i < nDrops; i++) drops.push([(Math.random() - 0.5) * W, Math.random() * 5, (Math.random() - 0.5) * D]);

  // --- météo ---
  const wx = { from: 215, speed: 12, gust: 20, cloud: 40, rain: 0, day: 1 };
  let wind = new Vector3(), activeClouds = 0;
  function setWeather(w) {
    Object.assign(wx, w);
    const to = rad(wx.from + 180);
    wind.set(Math.sin(to), 0, -Math.cos(to));
    colorRoute(wx.from);
    activeClouds = Math.round(MathUtils.clamp(wx.cloud, 0, 100) / 100 * maxClouds);
    clouds.forEach((c, i) => { c.visible = i < activeClouds; });
    const grey = wx.rain > 0 ? 0.62 : wx.cloud > 80 ? 0.82 : 1;
    cloudMat.color.setScalar(grey);
    rain.visible = wx.rain > 0;
    rain.material.opacity = MathUtils.clamp(0.25 + wx.rain * 0.25, 0.25, 0.75);
    const night = !wx.day;
    hemi.intensity = night ? 0.6 : 1.1; sun.intensity = night ? 0.5 : 2.0;
    sun.color.set(night ? 0x9fb6ff : 0xfff1d6); amb.intensity = night ? 0.25 : 0.15;
    rider.material.color.set(night ? 0xffe9a8 : 0xffffff);
  }
  setWeather({});

  // --- caméra et interaction ---
  let az = rad(-18), el = rad(40), dist = 30, fit = 30, dragging = false, lastX = 0, lastY = 0, idle = 0;
  const target = new Vector3(0, 0.6, 0);
  const cv = renderer.domElement;
  cv.style.touchAction = "pan-y";
  cv.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; lastY = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => {
    if (!dragging) return;
    az -= (e.clientX - lastX) * 0.006;
    if (e.pointerType === "mouse") el = MathUtils.clamp(el + (e.clientY - lastY) * 0.004, rad(18), rad(70));
    lastX = e.clientX; lastY = e.clientY; idle = 0;
  });
  const end = () => { dragging = false; };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  cv.addEventListener("wheel", e => {
    if (!e.ctrlKey && !e.metaKey) return;          // on laisse la molette faire défiler la page
    e.preventDefault(); dist = MathUtils.clamp(dist + e.deltaY * 0.02, fit * 0.6, fit * 1.6);
  }, { passive: false });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 55 : 40;
    camera.updateProjectionMatrix();
    // recadrage : le relief remplit la largeur quelle que soit l'orientation de l'écran
    const tv = Math.tan(rad(camera.fov / 2)), th = tv * camera.aspect;
    const diag = Math.hypot(W, D) * 0.5;
    fit = MathUtils.clamp(diag * 0.95 / th, 18, 50);
    dist = fit;
    el = camera.aspect < 1 ? rad(52) : rad(40);
  }
  new ResizeObserver(resize).observe(host); resize();

  // --- boucle d'animation ---
  let visible = true, last = performance.now(), t = 0, raf = 0;
  const L = curve.getLength();
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const anim = reduced ? 0 : dt;
    t += anim; idle += dt;
    if (!dragging && idle > 2.5 && !reduced) az += dt * 0.05;
    camera.position.set(target.x + dist * Math.cos(el) * Math.sin(az), target.y + dist * Math.sin(el), target.z + dist * Math.cos(el) * Math.cos(az));
    camera.lookAt(target);

    // cycliste : un tour en 40 s
    const u = MathUtils.clamp((t / 40) % 1, 0, 0.9999), p = curve.getPointAt(u);
    rider.position.copy(p); rider.position.y += 0.15;
    halo.scale.setScalar(1 + 0.25 * Math.sin(t * 4));

    // flèches : vitesse proportionnelle au vent, apparition et disparition en fondu
    const v = (0.5 + wx.speed / 9) * anim, sc = 1.0 + Math.min(wx.speed, 50) / 28;
    const ang = Math.atan2(-wind.x, -wind.z);
    for (let i = 0; i < nArrows; i++) {
      const a = aPos[i];
      a[0] += wind.x * v; a[1] += wind.z * v; a[2] += anim * 0.25;
      if (a[0] > W / 2) a[0] -= W; if (a[0] < -W / 2) a[0] += W;
      if (a[1] > D / 2) a[1] -= D; if (a[1] < -D / 2) a[1] += D;
      const life = a[2] % 1, fade = Math.sin(life * Math.PI);
      const edge = Math.min(1, (W / 2 - Math.abs(a[0])) / 2, (D / 2 - Math.abs(a[1])) / 2);
      const s = sc * fade * Math.max(0, edge) + 1e-4;
      dummy.position.set(a[0], hy(elevXZ(a[0], a[1])) + 1.0 + 0.1 * Math.sin(i + t), a[1]);
      dummy.rotation.set(0, ang, 0);
      dummy.scale.set(s, s, s * (0.8 + Math.min(wx.gust, 80) / 60));
      dummy.updateMatrix(); arrows.setMatrixAt(i, dummy.matrix);
    }
    arrows.instanceMatrix.needsUpdate = true;

    // nuages poussés par le vent
    const cv2 = (0.15 + wx.speed / 40) * anim;
    for (let i = 0; i < activeClouds; i++) {
      const c = clouds[i];
      c.position.x += wind.x * cv2; c.position.z += wind.z * cv2;
      if (c.position.x > W / 2 + 3) c.position.x -= W + 6; if (c.position.x < -W / 2 - 3) c.position.x += W + 6;
      if (c.position.z > D / 2 + 3) c.position.z -= D + 6; if (c.position.z < -D / 2 - 3) c.position.z += D + 6;
    }

    // pluie sous les nuages
    if (rain.visible) {
      const fall = 9 * anim, slant = 0.08 + wx.speed / 120;
      for (let i = 0; i < nDrops; i++) {
        const d = drops[i];
        d[1] -= fall; d[0] += wind.x * slant * fall; d[2] += wind.z * slant * fall;
        if (d[1] < hy(elevXZ(d[0], d[2]))) {
          const c = activeClouds ? clouds[i % activeClouds].position : null;
          d[0] = c ? c.x + (Math.random() - 0.5) * 4 : (Math.random() - 0.5) * W;
          d[2] = c ? c.z + (Math.random() - 0.5) * 2.5 : (Math.random() - 0.5) * D;
          d[1] = c ? c.y - 0.3 : 5;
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
