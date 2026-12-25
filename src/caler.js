// Calage du tracé sur les routes de la vue rapprochée. Un GPS s'écarte de quelques mètres, et deux cartes ne dessinent pas un
// lacet au même endroit : sans calage, les cyclistes coupent les virages et roulent dans l'herbe. Pour chaque point du tracé
// on retient les chaussées proches et de même direction, puis la suite de points la plus régulière (programmation dynamique).
const M = 1000, C = 0.03;                          // unités de la scène (km) → mètres ; maille de recherche
const POIDS = 0.15, SAUT = 0.6, SEUL = 3.5, LOIN = 22;   // coût d'un mètre d'écart, d'un mètre d'à-coup, de rester hors route ; écart maximal (m)

// base(d) → point { x, z } du tracé à d km du départ ; L : longueur (km)
export function makeCalage(base, L) {
  const n = Math.max(2, Math.ceil(L * M / 5)), pas = L / n, ox = new Float32Array(n + 1), oz = new Float32Array(n + 1), P = new Float32Array((n + 1) * 2).fill(NaN);
  // le tracé n'est lu que par paquets de 200 points (1 km), près des cases chargées : un parcours de 1 000 km en compte 200 000
  const T = 200; let debuts = null;
  function lire(b) {
    debuts ||= Array.from({ length: Math.floor(n / T) + 1 }, (_, k) => { const p = base(k * T * pas); return [p.x, p.z, false]; });
    const l = [], r = T * pas + 0.1;
    debuts.forEach((q, k) => { if (q[0] < b[0] - r || q[0] > b[1] + r || q[1] < b[2] - r || q[1] > b[3] + r) return; l.push(k); if (q[2]) return; q[2] = true; for (let i = k * T; i < Math.min(n + 1, (k + 1) * T); i++) { const p = base(i * pas); P[i * 2] = p.x; P[i * 2 + 1] = p.z; } });
    return l;
  }
  const ecart = (d, p) => { const f = Math.min(n - 1e-6, Math.max(0, d / pas)), i = f | 0, t = f - i; p.x += ox[i] + (ox[i + 1] - ox[i]) * t; p.z += oz[i] + (oz[i + 1] - oz[i]) * t; return p; };

  // segs : tronçons [ax, az, bx, bz, pénalité, sens (1 : à sens unique)] ; b : boîte [x0, x1, z0, z1] où le calage est écrit
  function caler(segs, b) {
    const G = new Map(), no = (i, j) => i * 1e5 + j, m = 0.06;
    for (const s of segs) for (let i = Math.floor((Math.min(s[0], s[2]) - 0.022) / C); i <= Math.floor((Math.max(s[0], s[2]) + 0.022) / C); i++) for (let j = Math.floor((Math.min(s[1], s[3]) - 0.022) / C); j <= Math.floor((Math.max(s[1], s[3]) + 0.022) / C); j++) { const k = no(i, j); (G.get(k) || G.set(k, []).get(k)).push(s); }
    const dans = (i, e) => P[i * 2] >= b[0] - e && P[i * 2] <= b[1] + e && P[i * 2 + 1] >= b[2] - e && P[i * 2 + 1] <= b[3] + e; let change = false;
    let fait = -1;
    for (const k of lire(b)) for (let i = Math.max(fait + 1, k * T); i < Math.min(n + 1, (k + 1) * T); i++) if (dans(i, m)) { let j = i; while (j < n && dans(j + 1, m)) j++; if (j - i > 2) suite(i, j); i = fait = j; }
    return change;

    function suite(i0, i1) {
      const K = [];                                // candidats de chaque point : [écart x, écart z, coût cumulé, précédent]
      for (let i = i0; i <= i1; i++) {
        const x = P[i * 2], z = P[i * 2 + 1], a = Math.max(0, i - 2), e = Math.min(n, i + 2), dx = P[e * 2] - P[a * 2] || P[i * 2 + 2] - x || x - P[i * 2 - 2], dz = P[e * 2 + 1] - P[a * 2 + 1] || P[i * 2 + 3] - z || z - P[i * 2 - 1], ld = Math.hypot(dx, dz) || 1e-9, l = [];
        for (const s of G.get(no(Math.floor(x / C), Math.floor(z / C))) || []) {
          const ux = s[2] - s[0], uz = s[3] - s[1], l2 = ux * ux + uz * uz; if (l2 < 1e-10) continue;
          const t = Math.min(1, Math.max(0, ((x - s[0]) * ux + (z - s[1]) * uz) / l2)), qx = s[0] + ux * t - x, qz = s[1] + uz * t - z, d = Math.hypot(qx, qz) * M; if (d > LOIN) continue;
          const co = (ux * dx + uz * dz) / (ld * Math.sqrt(l2)); if (Math.abs(co) < 0.5) continue;
          l.push([qx, qz, d * POIDS + s[4] + (1 - Math.abs(co)) * 1.5 + (s[5] && co < 0 ? 1.2 : 0), 0]);
        }
        l.sort((u, v) => u[2] - v[2]); const g = []; for (const q of l) if (g.length < 6 && !g.some(o => Math.hypot(o[0] - q[0], o[1] - q[1]) < 0.0008)) g.push(q);
        g.push([0, 0, SEUL, 0]);
        if (K.length) { const A = K[K.length - 1]; for (const q of g) { let m = 1e9, k = 0; for (let v = 0; v < A.length; v++) { const o = A[v], c = o[2] + Math.min(14, Math.hypot(q[0] - o[0], q[1] - o[1]) * M) * SAUT; if (c < m) { m = c; k = v; } } q[2] += m; q[3] = k; } }
        K.push(g);
      }
      let k = 0; const F = K[K.length - 1]; for (let v = 1; v < F.length; v++) if (F[v][2] < F[k][2]) k = v;
      const N = K.length, X = new Float32Array(N), Z = new Float32Array(N); for (let i = N - 1; i >= 0; i--) { const q = K[i][k]; X[i] = q[0]; Z[i] = q[1]; k = q[3]; }
      // d'une chaussée à sa voisine dans une ligne droite : on se déporte sur une soixantaine de mètres, sans virer à angle droit
      const ec = (i, j) => Math.hypot(X[i] - X[j], Z[i] - Z[j]) * M, cap = i => { const k = (i0 + i) * 2, x = P[k + 4] - P[k], z = P[k + 5] - P[k + 1], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
      for (let j = 6; j < N - 9; j++) if (ec(j, j + 1) > 2.5 && ec(j - 3, j) < 1 && ec(j + 1, j + 4) < 1) {
        const a = j - 6, e = j + 7, u = cap(a), v = cap(e); if (!(u[0] * v[0] + u[1] * v[1] > 0.95)) continue;
        const xa = X[a], za = Z[a], xe = X[e], ze = Z[e]; for (let i = a + 1; i < e; i++) { const t = (i - a) / (e - a), w = t * t * (3 - 2 * t); X[i] = xa + (xe - xa) * w; Z[i] = za + (ze - za) * w; } j = e;
      }
      // adouci sur la position finale : la route de la carte est une ligne brisée
      for (let it = 0; it < 2; it++) { const px = i => P[(i0 + i) * 2] + X[i], pz = i => P[(i0 + i) * 2 + 1] + Z[i], A = [], B = []; for (let i = 0; i < N; i++) { A.push(px(i)); B.push(pz(i)); } for (let i = 1; i < N - 1; i++) { X[i] = (A[i - 1] + 2 * A[i] + A[i + 1]) / 4 - P[(i0 + i) * 2]; Z[i] = (B[i - 1] + 2 * B[i] + B[i + 1]) / 4 - P[(i0 + i) * 2 + 1]; } }
      for (let i = 0; i < N; i++) if (dans(i0 + i, 0)) { ox[i0 + i] = X[i]; oz[i0 + i] = Z[i]; change = true; }
    }
  }
  return { ecart, caler };
}
