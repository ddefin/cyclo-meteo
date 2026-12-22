// Lumières des villes vues de loin, la nuit : un point par case d'une grille, décalé, de force et de teinte tirées au
// hasard pour que la grille ne se voie pas. Quand une case devient plus petite que deux pixels, le point laisse la place
// à la lueur moyenne au lieu de scintiller.
import { dot, floor, float, fract, length, mix, sin, smoothstep, step, vec2, vec3 } from "three/tsl";

const alea = (c, x, y) => fract(sin(dot(c, vec2(x, y))).mul(43758.55));

// xz : position (km) ; n : cases par km ; px : taille d'un pixel au sol (km)
export function semis(xz, n, px) {
  const q = xz.mul(n), c = floor(q), a = alea(c, 12.99, 78.23), b = alea(c, 39.35, 11.14), f = alea(c, 73.16, 52.24);
  const d = length(fract(q).sub(vec2(a, b).mul(0.7).add(0.15))), t = px.mul(n);            // t : pixel, en cases
  const r = t.mul(0.6).max(0.1), point = smoothstep(r, r.mul(0.2), d).mul(f.mul(f).mul(3.2).add(0.15)).mul(float(0.1).div(r).pow(1.4));
  return mix(vec3(1, 0.55, 0.2), vec3(1, 0.86, 0.66), step(0.55, b)).mul(mix(point, float(0.035), smoothstep(0.3, 0.75, t)));
}
