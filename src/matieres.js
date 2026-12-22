// Matières du sol vues de près, dessinées une fois au premier passage en vue rapprochée : brins d'herbe ou paille couchés
// les uns sur les autres (rouge) et mottes de terre (vert). Chaque pavé se répète sans couture ; sa moyenne vaut 0,5, si
// bien qu'il module la couleur de la photo aérienne sans la changer, et s'efface de lui-même au loin.
import { DataTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RepeatWrapping, RGBAFormat } from "three/webgpu";
import { luminance, mix, smoothstep, texture, vec2, vec3 } from "three/tsl";

export function makeMatieres({ light, sunU }) {
  const N = light ? 256 : 512, d = new Uint8Array(N * N * 4).fill(128), tex = new DataTexture(d, N, N, RGBAFormat);
  tex.wrapS = tex.wrapT = RepeatWrapping; tex.magFilter = LinearFilter; tex.minFilter = LinearMipmapLinearFilter; tex.generateMipmaps = true;
  tex.anisotropy = light ? 2 : 8; tex.colorSpace = NoColorSpace; tex.needsUpdate = true;
  let fait = false;
  function dessiner() {
    if (fait) return; fait = true;
    let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, k = N / 512;
    const cv = document.createElement("canvas"); cv.width = cv.height = N; const g = cv.getContext("2d", { willReadFrequently: true });
    // un trait près d'un bord est redessiné de l'autre côté
    const partout = (x, y, m, f) => { for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) if (x + a > -m && x + a < N + m && y + b > -m && y + b < N + m) f(x + a, y + b); };
    const ranger = c => {
      const p = g.getImageData(0, 0, N, N).data; let s = 0; for (let i = 0; i < p.length; i += 4) s += p[i];
      const f = 128 / (s / (N * N)); for (let i = 0; i < p.length; i += 4) d[i + c] = Math.min(255, p[i] * f);
    };
    g.fillStyle = "#2c2c2c"; g.fillRect(0, 0, N, N); g.lineCap = "round";
    const NB = 7500 * k * k * (light ? 1.4 : 1);
    for (let i = 0; i < NB; i++) {
      const x = rnd() * N, y = rnd() * N, a = rnd() * 6.283, l = (9 + rnd() * 20) * k, c = 45 + 150 * (i / NB) * (0.35 + 0.65 * rnd()) + 30 * rnd() | 0, q = (rnd() - 0.5) * 0.9;
      g.strokeStyle = `rgb(${c},${c},${c})`; g.lineWidth = (1 + rnd() * 1.7) * k;
      partout(x, y, 32 * k, (u, v) => { g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u + Math.cos(a) * l * 0.5, v + Math.sin(a) * l * 0.5, u + Math.cos(a + q) * l, v + Math.sin(a + q) * l); g.stroke(); });
    }
    ranger(0);
    g.fillStyle = "#6a6a6a"; g.fillRect(0, 0, N, N);
    for (let i = 0; i < 3400 * k * k; i++) {
      const x = rnd() * N, y = rnd() * N, r = (1.5 + 15 * rnd() ** 4) * k, a = rnd() * 3.14, e = 0.6 + rnd() * 0.35, c = 95 + rnd() * 95 | 0;
      partout(x, y, 18 * k, (u, v) => {
        g.fillStyle = "rgba(24,24,24,.55)"; g.beginPath(); g.ellipse(u + r * 0.3, v + r * 0.3, r, r * e, a, 0, 6.283); g.fill();
        g.fillStyle = `rgb(${c},${c},${c})`; g.beginPath(); g.ellipse(u, v, r * 0.92, r * e * 0.9, a, 0, 6.283); g.fill();
      });
    }
    ranger(1); tex.needsUpdate = true;
  }
  // xz : position (km) ; c : couleur du sol ; k : force. Deux pavés d'échelles et d'orientations différentes : rien ne se répète
  const grain = (xz, c, k) => {
    const u1 = xz.mul(1000 / 4.7), u2 = vec2(xz.x.mul(0.829).add(xz.y.mul(0.559)), xz.y.mul(0.829).sub(xz.x.mul(0.559))).mul(1000 / 11.3);
    const a = texture(tex, u1).rg, b = texture(tex, u2).rg, o = texture(tex, u1.add(sunU.uSunH.mul(0.0045))).rg, l = luminance(c);
    // labours : brun et sombre ; sinon herbe, blé ou chaume
    const terre = smoothstep(1.15, 1.45, c.r.div(c.g.max(1e-3))).mul(smoothstep(0.3, 0.18, l));
    const v = q => mix(q.r, q.g, terre), m = v(a).mul(v(b)).mul(4), relief = v(a).sub(v(o)).mul(0.9);
    const t = mix(vec3(0.93, 1, 1.06), vec3(1.06, 1, 0.9), v(a));                    // brins du dessus plus dorés
    return c.mul(mix(vec3(1), t.mul(m.pow(0.75).add(relief)).max(0.15), k));
  };
  return { grain, dessiner, dispose() { tex.dispose(); } };
}
