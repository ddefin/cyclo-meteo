// Ciel et brume d'après la physique : diffusion de la lumière par l'air (Rayleigh : le bleu), par les poussières et
// l'humidité (Mie : le halo blanc autour du soleil) et absorption de l'ozone, sur une Terre ronde, avec les diffusions
// multiples (d'après S. Hillaire, « A Scalable and Production Ready Sky and Atmosphere Rendering Technique », 2020).
// Calculé par le processeur en quelques millisecondes dans deux petites images (azimut × hauteur), seulement quand le
// soleil a bougé ou que l'air a changé : à l'écran, un pixel de ciel ne coûte que deux lectures.
import { ClampToEdgeWrapping, Color, DataTexture, DataUtils, HalfFloatType, LinearFilter, RGBAFormat } from "three/webgpu";
import { abs, asin, clamp, dot, max, pow, sign, sqrt, texture, vec2, vec3, acos, uniform } from "three/tsl";

const RT = 6360, HT = 100, PI = Math.PI;                              // rayon de la Terre, épaisseur de l'atmosphère (km)
const BR = [5.802e-3, 13.558e-3, 33.1e-3], BO = [0.65e-3, 1.881e-3, 0.085e-3], G = 0.78;
const NX = 48, NY = 48, EX = Math.exp;

export function makeCiel() {
  const dA = new Uint16Array(NX * NY * 4), dB = new Uint16Array(NX * NY * 4);
  const tex = d => { const t = new DataTexture(d, NX, NY, RGBAFormat, HalfFloatType); t.minFilter = t.magFilter = LinearFilter; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.needsUpdate = true; return t; };
  const tA = tex(dA), tB = tex(dB);
  let bm = 4e-3;                                                       // diffusion par les poussières au sol (par km)
  const ext = (h, o) => { const r = EX(-h / 8), m = EX(-h / 1.2) * bm * 1.11, z = Math.max(0, 1 - Math.abs(h - 25) / 15); for (let c = 0; c < 3; c++) o[c] = BR[c] * r + m + BO[c] * z; return o; };
  const sortie = (r, mu) => -r * mu + Math.sqrt(Math.max(0, r * r * (mu * mu - 1) + (RT + HT) ** 2));      // distance jusqu'au haut de l'atmosphère
  const touche = (r, mu) => mu < 0 && r * r * (mu * mu - 1) + RT * RT >= 0;                                // la Terre est sur le chemin
  // part du soleil qui arrive à l'altitude h, soleil à la hauteur mu : table
  const TH = 24, TM = 64, tab = new Float32Array(TH * TM * 3), _e = [0, 0, 0];
  const hDe = i => HT * (i / (TH - 1)) ** 2.5, muDe = j => { const x = j / (TM - 1) * 2 - 1; return Math.sign(x) * x * x; };
  function table() {
    for (let i = 0, k = 0; i < TH; i++) for (let j = 0; j < TM; j++, k += 3) {
      const r = RT + hDe(i) + 1e-3, mu = muDe(j);
      if (touche(r, mu)) { tab[k] = tab[k + 1] = tab[k + 2] = 0; continue; }
      const L = sortie(r, mu), N = 24, s = [0, 0, 0]; let p = 0;
      for (let q = 1; q <= N; q++) { const t = L * (q / N) ** 2, d = t - p, m = (t + p) / 2; p = t; ext(Math.sqrt(r * r + m * m + 2 * r * mu * m) - RT, _e); for (let c = 0; c < 3; c++) s[c] += _e[c] * d; }
      for (let c = 0; c < 3; c++) tab[k + c] = EX(-s[c]);
    }
  }
  function soleilA(h, mu, o) {
    const y = Math.min(TH - 1.001, (Math.max(0, h) / HT) ** 0.4 * (TH - 1)), x = Math.min(TM - 1.001, (Math.sign(mu) * Math.sqrt(Math.abs(mu)) + 1) / 2 * (TM - 1)), i = y | 0, j = x | 0, a = y - i, b = x - j;
    for (let c = 0; c < 3; c++) { const v = (i, j) => tab[(i * TM + j) * 3 + c]; o[c] = (v(i, j) * (1 - b) + v(i, j + 1) * b) * (1 - a) + (v(i + 1, j) * (1 - b) + v(i + 1, j + 1) * b) * a; }
    return o;
  }
  // lumière diffusée le long d'un rayon ; psi : apport des diffusions multiples
  const _s = [0, 0, 0], psi = [];
  const psiA = (h, mu, c) => { const y = Math.min(2.999, (Math.max(0, h) / 40) ** 0.5 * 3), x = Math.min(8.999, (mu * 0.5 + 0.5) * 9), i = y | 0, j = x | 0, a = y - i, b = x - j, v = (i, j) => psi[i * 10 + j][c]; return (v(i, j) * (1 - b) + v(i, j + 1) * b) * (1 - a) + (v(i + 1, j) * (1 - b) + v(i + 1, j + 1) * b) * a; };
  function rayon(h0, dx, dy, dz, sx, sy, N, out, mie, multi) {
    const r = RT + h0, sol = touche(r, dy), L = sol ? -r * dy - Math.sqrt(r * r * (dy * dy - 1) + RT * RT) : sortie(r, dy), T = [1, 1, 1];
    const cs = dx * sx + dy * sy, pR = multi ? 1 / (4 * PI) : 3 / (16 * PI) * (1 + cs * cs); let p = 0;
    for (let q = 1; q <= N; q++) {
      const t = L * (q / N) ** 2, d = t - p, m = (t + p) / 2; p = t;
      const x = dx * m, y = r + dy * m, z = dz * m, R = Math.sqrt(x * x + y * y + z * z), h = R - RT, mu = (x * sx + y * sy) / R;
      const rr = EX(-h / 8), mm = EX(-h / 1.2) * bm; ext(h, _e); soleilA(h, mu, _s);
      for (let c = 0; c < 3; c++) {
        const e = _e[c], Ti = EX(-e * d), k = T[c] * (1 - Ti) / Math.max(e, 1e-7), sc = BR[c] * rr + mm;
        out[c] += k * (BR[c] * rr * pR * _s[c] + (multi ? mm / (4 * PI) * _s[c] : psi.length ? sc * psiA(h, mu, c) : 0));
        mie[c] += multi ? k * sc : k * mm * _s[c];
        T[c] *= Ti;
      }
    }
    // sol éclairé, vu à travers l'air (diffusions multiples seulement)
    if (sol && multi) { soleilA(0, sy, _s); for (let c = 0; c < 3; c++) out[c] += T[c] * _s[c] * Math.max(0, sy) * 0.25 / PI; }
  }
  function multiples() {
    psi.length = 0; const p2 = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 10; j++) {
      const h = (i / 3) ** 2 * 40 + 0.05, sy = Math.max(-1, Math.min(1, j / 9 * 2 - 1)), sx = Math.sqrt(1 - sy * sy), L = [0, 0, 0], F = [0, 0, 0], n = 20;
      for (let q = 0; q < n; q++) { const dy = 1 - (q + 0.5) / n * 2, s = Math.sqrt(1 - dy * dy), a = q * 2.39996; rayon(h, s * Math.cos(a), dy, s * Math.sin(a), sx, sy, 10, L, F, true); }
      p2.push(L.map((l, c) => l / n / Math.max(0.05, 1 - F[c] / n)));
    }
    psi.push(...p2);
  }

  // élévation de la ligne v de l'image : plus fine près de l'horizon
  const elevDe = v => { const x = v * 2 - 1; return Math.sign(x) * x * x * PI / 2; };
  let fait = null, travail = null;
  // une ligne de l'image à la fois
  function* lignes(cle, el, b) {
    if (b !== bm || !psi.length) { bm = b; table(); yield; multiples(); yield; }
    const sy = Math.sin(el), sx = Math.cos(el), E = [0, 0, 0], H = [0, 0, 0], hf = DataUtils.toHalfFloat;
    for (let j = 0, k = 0; j < NY; j++) {
      const e = elevDe((j + 0.5) / NY), dy = Math.sin(e), c0 = Math.cos(e), de = Math.abs(elevDe((j + 1) / NY) - elevDe(j / NY));
      for (let i = 0; i < NX; i++, k += 4) {
        const a = (i + 0.5) / NX * PI, A = [0, 0, 0], B = [0, 0, 0], dx = c0 * Math.cos(a);
        rayon(0.25, dx, dy, c0 * Math.sin(a), sx, sy, 16, A, B, false);
        const cs = dx * sx + dy * sy, ph = phase(cs);
        for (let c = 0; c < 3; c++) { dA[k + c] = hf(A[c]); dB[k + c] = hf(B[c]); if (e > 0) E[c] += (A[c] + B[c] * Math.min(ph, 1.5)) * dy * c0 * de * 2 * PI / NX; if (j === NY / 2) H[c] += (A[c] + B[c] * Math.min(ph, 0.4)) / NX; }
      }
      yield;
    }
    tA.needsUpdate = tB.needsUpdate = true;
    const T = soleilA(0.1, sy, [0, 0, 0]);
    fait = { cle, el, soleil: new Color(...T), ciel: new Color(...E), horizon: new Color(...H) };
  }
  // el : hauteur du soleil (rad) ; trouble : 1 air très pur … 6 brumeux. Rend la couleur du soleil au sol et l'éclairement
  // du ciel. En douceur (survol, où l'heure avance) : l'ancien ciel sert encore pendant que le nouveau se calcule
  function maj(el, trouble, douceur) {
    const pas = Math.round(trouble * (douceur ? 2 : 4)) / (douceur ? 2 : 4), cle = Math.round(el * 250) + "," + pas;
    if (fait && fait.cle === cle) { travail = null; return fait; }
    if (douceur && fait && Math.abs(el - fait.el) < 0.06) { travail ??= { g: lignes(cle, el, 2.2e-3 * pas) }; return fait; }
    travail = null; for (const _ of lignes(cle, el, 2.2e-3 * pas));
    return fait;
  }
  // à chaque image : quelques lignes du ciel en préparation ; vrai quand il est prêt
  function avance() {
    if (!travail) return false;
    for (let q = 0; q < 3; q++) if (travail.g.next().done) { travail = null; return true; }
    return false;
  }
  // halo des poussières (Cornette-Shanks)
  const K = 3 / (8 * PI) * (1 - G * G) / (2 + G * G), phase = cs => K * (1 + cs * cs) / (1 + G * G - 2 * G * cs) ** 1.5;
  // ciel dans la direction d ; dy : hauteur sur l'horizon affiché (sinus), soleil s
  const uK = uniform(9);
  const lire = (d, dy, s) => {
    const h = d.xz.div(max(sqrt(dot(d.xz, d.xz)), 1e-4)), q = s.xz.div(max(sqrt(dot(s.xz, s.xz)), 1e-4));
    const e = asin(clamp(dy, -1, 1)).div(PI / 2), u = vec2(acos(clamp(dot(h, q), -1, 1)).div(PI), sign(e).mul(sqrt(abs(e))).mul(0.5).add(0.5));
    const cs = dot(d, s), ph = cs.mul(cs).add(1).mul(K).div(pow(max(cs.mul(-2 * G).add(1 + G * G), 1e-3), 1.5));
    return texture(tA, u).rgb.add(texture(tB, u).rgb.mul(ph)).mul(uK);
  };
  return { maj, avance, lire, uK, dispose() { tA.dispose(); tB.dispose(); } };
}
