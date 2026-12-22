// Promenade libre dans la 3D d'un parcours chargé, avec les gestes d'une carte : glisser déplace, clic droit ou Ctrl fait
// tourner, molette (après un clic) et boutons zooment vers le pointeur ; au doigt, un doigt déplace, deux doigts zooment,
// tournent et inclinent. Tant qu'on n'a rien touché, c'est la vue d'ensemble du moteur qui reste à l'écran.
import { Vector3 } from "three/webgpu";

export function makeLibre({ cv, host, camera, light, sol, W, D, prendre, kick }) {
  const PMIN = 0.12, PMAX = 1.45, DMIN = 0.35;
  let v = null, molette = false; const but = new Vector3(), doigts = new Map(), dir = new Vector3(), ray = new Vector3(), o = new Vector3();
  const borne = (x, a, b) => Math.max(a, Math.min(b, x));
  // point du sol visé par un pixel : on avance le long du regard jusqu'au relief
  function touche(px, py) {
    const r = cv.getBoundingClientRect(); ray.set((px - r.left) / r.width * 2 - 1, 1 - (py - r.top) / r.height * 2, 0.5).unproject(camera).sub(camera.position).normalize();
    let a = 0; o.copy(camera.position);
    for (let k = 0; k < 220; k++) {
      const h = o.y - sol(o.x, o.z); if (h < 0.004) return o.clone();
      const pas = Math.max(0.01, h * 0.5); a += pas; if (a > 260) break; o.addScaledVector(ray, pas);
    }
    return null;
  }
  function commencer() {
    if (v) return prendre();
    camera.updateMatrixWorld(); const r = cv.getBoundingClientRect(), p = touche(r.left + r.width / 2, r.top + r.height / 2) || new Vector3(0, sol(0, 0), 0);
    camera.getWorldDirection(dir); prendre();
    v = { x: p.x, z: p.z, y: p.y, d: Math.max(DMIN, p.distanceTo(camera.position)), az: Math.atan2(-dir.x, -dir.z), p: borne(Math.asin(-dir.y), PMIN, PMAX) };
    v.db = v.d; v.pb = v.p;
  }
  const loin = Math.max(W, D) * 1.6;
  function bouger(dx, dy) {
    const m = 2 * v.d * Math.tan(camera.fov * Math.PI / 360) / cv.clientHeight, s = Math.sin(v.az), c = Math.cos(v.az), a = -dx * m, b = -dy * m / Math.max(0.35, Math.sin(v.p));
    v.x = borne(v.x + a * c + b * s, -W / 2, W / 2); v.z = borne(v.z - a * s + b * c, -D / 2, D / 2);
  }
  function rapprocher(k, px, py) {
    const n = borne(v.db * k, DMIN, loin), f = n / v.db, q = px === undefined ? null : touche(px, py); v.db = n;
    if (q && Math.hypot(q.x - v.x, q.z - v.z) < v.d * 3) { v.vx = (v.vx ?? v.x) + (q.x - v.x) * (1 - f); v.vz = (v.vz ?? v.z) + (q.z - v.z) * (1 - f); }
  }
  const abandon = new AbortController(), S = { signal: abandon.signal }, ecoute = (e, f, plus) => cv.addEventListener(e, f, { ...S, ...plus });
  cv.style.touchAction = "none"; cv.style.cursor = "grab";
  ecoute("contextmenu", e => e.preventDefault());
  ecoute("pointerdown", e => { commencer(); molette = true; cv.setPointerCapture(e.pointerId); cv.style.cursor = "grabbing"; doigts.set(e.pointerId, { x: e.clientX, y: e.clientY, tourne: e.button === 2 || e.ctrlKey || e.shiftKey }); v.vx = v.vz = undefined; });
  ecoute("pointermove", e => {
    const q = doigts.get(e.pointerId); if (!q || !v) return; const dx = e.clientX - q.x, dy = e.clientY - q.y;
    if (doigts.size === 1) { if (q.tourne) { v.az -= dx * 0.006; v.pb = v.p = borne(v.p + dy * 0.005, PMIN, PMAX); } else bouger(dx, dy); q.x = e.clientX; q.y = e.clientY; }
    else if (doigts.size === 2) {
      const [a, b] = [...doigts.values()], d0 = Math.hypot(a.x - b.x, a.y - b.y), g0 = Math.atan2(a.y - b.y, a.x - b.x), m0 = (a.y + b.y) / 2; q.x = e.clientX; q.y = e.clientY;
      const d1 = Math.hypot(a.x - b.x, a.y - b.y), g1 = Math.atan2(a.y - b.y, a.x - b.x), m1 = (a.y + b.y) / 2; let g = g1 - g0; g -= Math.round(g / 2 / Math.PI) * 2 * Math.PI;
      if (d0 > 10 && d1 > 10) v.d = v.db = borne(v.d * d0 / d1, DMIN, loin); v.az += g; v.pb = v.p = borne(v.p - (m1 - m0) * 0.004, PMIN, PMAX);
    }
    kick();
  });
  const fin = e => { doigts.delete(e.pointerId); if (!doigts.size) cv.style.cursor = "grab"; }; ecoute("pointerup", fin); ecoute("pointercancel", fin);
  cv.addEventListener("pointerleave", () => { if (!host.closest(".plein")) molette = false; }, S);
  ecoute("dblclick", e => { commencer(); rapprocher(0.4, e.clientX, e.clientY); });
  // la molette ne zoome qu'après un clic : sinon elle fait défiler la page
  ecoute("wheel", e => { if (!molette && !host.closest(".plein") && !e.ctrlKey) return; e.preventDefault(); commencer(); rapprocher(Math.exp(borne(e.deltaY * (e.deltaMode ? 30 : 1), -160, 160) * 0.0022), e.clientX, e.clientY); }, { passive: false });

  return {
    actif: () => !!v, distance: () => v ? v.d : 99, cible: () => but.set(v.x, v.y, v.z), devant: () => dir.set(-Math.sin(v.az), 0, -Math.cos(v.az)),
    quitter() { v = null; }, fermer: () => abandon.abort(), zoomer(k) { commencer(); rapprocher(k); },
    image(dt) {
      const k = 1 - Math.exp(-dt * 9); v.d += (v.db - v.d) * k;
      if (v.vx !== undefined) { v.x += (v.vx - v.x) * k; v.z += (v.vz - v.z) * k; if (Math.abs(v.db - v.d) < v.db * 0.002) v.vx = v.vz = undefined; }
      // en approchant du sol, la vue se couche un peu : on voit le relief et l'horizon
      const y = sol(v.x, v.z); v.y += (y - v.y) * (1 - Math.exp(-dt * 6));
      const cp = Math.cos(v.p) * v.d; camera.position.set(v.x + Math.sin(v.az) * cp, v.y + Math.sin(v.p) * v.d, v.z + Math.cos(v.az) * cp);
      camera.position.y = Math.max(camera.position.y, sol(camera.position.x, camera.position.z) + 0.09);
      camera.up.set(0, 1, 0); camera.lookAt(but.set(v.x, v.y, v.z));
    }
  };
}
