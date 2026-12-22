// Lumières des villes vues d'avion, la nuit : un point par case d'une grille, décalé, de force et de teinte tirées au
// hasard pour que la grille ne se voie pas. Les cases grandissent avec la distance (elles gardent au moins quatre pixels) :
// au loin, il reste moins de points au lieu d'un scintillement ou d'un aplat.
import { dot, exp2, floor, fract, length, log2, max, mix, sin, smoothstep, step, vec2, vec3 } from "three/tsl";

const alea = (c, x, y) => fract(sin(dot(c, vec2(x, y))).mul(43758.55));
function points(xz, n, px) {
  const q = xz.mul(n), c = floor(q), a = alea(c, 12.99, 78.23), b = alea(c, 39.35, 11.14), f = alea(c, 73.16, 52.24);
  const d = length(fract(q).sub(vec2(a, b).mul(0.7).add(0.15))), r = px.mul(n).mul(0.85).max(0.09);
  return mix(vec3(1, 0.5, 0.17), vec3(1, 0.84, 0.62), step(0.6, b)).mul(smoothstep(r, r.mul(0.15), d)).mul(f.mul(f).mul(f).mul(2.6).add(0.12));
}

// xz : position (km) ; n : cases par km, vues de près ; px : taille d'un pixel au sol (km)
export function semis(xz, n, px) {
  const l = log2(max(px.mul(n).mul(4), 1)), k = floor(l);
  return mix(points(xz, exp2(k.negate()).mul(n), px), points(xz, exp2(k.negate()).mul(n / 2), px), fract(l));
}
