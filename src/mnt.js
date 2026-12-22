// Altitudes de l'IGN (RGE ALTI) sur une grille quelconque, à partir des tuiles WMTS WGS84G.
// Le service WMS-R rééchantillonne mal : une ligne sur quatre environ est décalée de trois points, ce qui creuse des
// marches de plusieurs mètres en montagne. On lit donc les tuiles d'origine et on interpole nous-mêmes.
const URL_T = "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&STYLE=normal&TILEMATRIXSET=WGS84G&FORMAT=image/x-bil;bits=32";
const bon = z => z > -50 && z < 5000;
// prendre(url) → ArrayBuffer ; garde : nombre de tuiles conservées (256 Ko chacune)
export function altitudes(prendre, garde) {
  const tuiles = new Map();
  function tuile(z, i, j) {
    const k = z + "/" + i + "/" + j; let t = tuiles.get(k);
    if (t) { tuiles.delete(k); tuiles.set(k, t); return t; }                  // la plus récemment lue passe en dernier
    t = prendre(`${URL_T}&TILEMATRIX=${z}&TILEROW=${j}&TILECOL=${i}`).then(b => { if (b.byteLength !== 262144) throw new Error("altitudes illisibles"); return new Float32Array(b); })
      .catch(x => { if (x === 404 || x && x.code === 404) return null; throw x; });          // hors de France : pas de tuile
    t.catch(() => { if (tuiles.get(k) === t) tuiles.delete(k); });
    tuiles.set(k, t); while (tuiles.size > garde) tuiles.delete(tuiles.keys().next().value);
    return t;
  }
  // nx × ny altitudes au centre des cases du rectangle b, du nord au sud ; -99999 sans donnée
  return async function (b, nx, ny, z) {
    const p = 180 / 2 ** z / 256, X = i => (b.lo0 + (i + 0.5) / nx * (b.lo1 - b.lo0) + 180) / p - 0.5, Y = j => (90 - b.la1 + (j + 0.5) / ny * (b.la1 - b.la0)) / p - 0.5;
    const i0 = Math.floor(X(0)) >> 8, i1 = Math.floor(X(nx - 1)) + 1 >> 8, j0 = Math.floor(Y(0)) >> 8, j1 = Math.floor(Y(ny - 1)) + 1 >> 8, w = i1 - i0 + 1, l = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) l.push(tuile(z, i, j));
    const T = await Promise.all(l), Z = new Float32Array(nx * ny), at = (i, j) => { const t = T[((j >> 8) - j0) * w + (i >> 8) - i0]; return t ? t[(j & 255) * 256 + (i & 255)] : -99999; };
    for (let j = 0, k = 0; j < ny; j++) {
      const y = Y(j), e = Math.floor(y), v = y - e;
      for (let i = 0; i < nx; i++, k++) {
        const x = X(i), c = Math.floor(x), u = x - c, A = at(c, e), B = at(c + 1, e), C = at(c, e + 1), D = at(c + 1, e + 1);
        if (bon(A) && bon(B) && bon(C) && bon(D)) Z[k] = (A * (1 - u) + B * u) * (1 - v) + (C * (1 - u) + D * u) * v;
        else { const n = u < 0.5 ? (v < 0.5 ? A : C) : (v < 0.5 ? B : D); Z[k] = bon(n) ? n : -99999; }
      }
    }
    return Z;
  };
}
