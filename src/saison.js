// Couleurs de saison du paysage : chaque famille de cultures du registre parcellaire (tools/relief/hd.py) a deux nuances
// par mois, vues d'avion (blé en herbe l'hiver, colza en fleur en avril, moissons en juillet, labours en novembre…),
// et les feuillus passent du vert au roux puis au gris-brun. Les couleurs sont fondues d'un mois à l'autre.
import { Color } from "three/webgpu";
import { luminance, max, min, mix, smoothstep, step, texture3D, uniform, uniformArray, vec3 } from "three/tsl";

const T = {
  // janvier … décembre ; « nuance claire / nuance foncée » : deux parcelles de la même famille ne se ressemblent pas
  1: "6a7a45/57733c 667c40/547538 56803a/467530 48803a/3b7230 4a7c38/3f7034 7d8a4a/61803f c9a765/bd9a58 cbb68a/b59c70 a78d68/8c7253 80684c/6e573f 7a6d47/69603d 6f7746/5e6d3c",
  2: "6e5a43/7c7a4c 725d45/7f7a4e 7d6649/6c573f 7f8a50/75784a 56863c/4b7c36 7f8f49/69843f ccae6d/bf9f5e c9b588/b39b70 93945e/a48b67 7c8a4c/8b7455 6e5a43/7b8450 6a563f/80804f",
  3: "527040/64724a 55753e/62774a 5a8a3c/50803a cdc33a/bcb634 a9b24a/98aa46 8c9a5c/7e9153 b89f6a/a88f5e a18762/8f7555 7c8649/94795a 56803d/4d7738 4f783b/5b7a43 50703c/62724a",
  4: "78664d/6a553f 77654c/6b5640 725d46/806a4e 85704f/75604a 8a744f/7a6548 77893f/6a823c 477c30/3c7229 467530/3b6a29 7d8242/6a773a a68c5c/96804f 80694c/6e573f 7a664c/69553f",
  5: "6a563f/5f4c38 6b5740/604e3a 715b43/655039 836b4c/725c42 7d7b4b/8a7552 55883c/498036 4f8c39/417f30 4e8a38/427d31 548639/477a33 5f7f3f/75614a 6b563f/604d38 675340/5d4b38",
  6: "6f6a48/6a553f 706c48/6d5942 6f7547/7b6448 60863f/7f7a4c 538a3b/487e36 8a9750/73893f bca16a/ad9159 b7a17a/a48d66 93805d/7f8a50 806a4d/7a8349 72674a/69553f 6e684a/68543f",
  7: "6a563f/76754b 6b5740/6f5c44 76634a/6b5742 71894a/7b7c4e 639449/57883f 7f98a2/7d9958 bda669/ad9659 b39d74/9f8860 93805d/7d8950 7a684d/75814b 6b5741/7a7c4c 68543f/75754b",
  8: "6d5943/62503c 6d5943/64523d 725d46/69553f 856d4d/77614a 7f7c4c/8a7552 5f8a3e/538039 b8a935/a79c33 90894a/7f7c42 6f5f45/7e6b4e 7a674c/6b5742 6d5943/62503c 6a563f/604e3a",
  9: "6c7a45/7a7a4c 6b7b45/78794b 64813f/6f7f45 578b3b/64863f 5a8c3c/6a8a44 7b914c/8a9452 989a60/8b9054 a29d68/94935c 879256/949259 728746/7d8649 6e7f45/7a7f4b 6c7b45/7b7b4d",
};
// feuillus : deux teintes et part de la couleur de la photo qu'elles remplacent
const FEUILLUS = "7d746c/8b8075/1 7d746c/8b8075/1 7f7566/8b815f/.95 78864a/8c9550/.8 517a35/64853c/.45 456b30/547537/.35 41652d/50702f/.35 43642d/57702f/.35 5a7032/73753a/.5 a07a35/7d7a38/.8 8f6e4f/8b795d/.92 7f756a/8c8071/1";
// au-delà des tuiles, pas de registre : part des champs « clairs » de la photo repeints en blé en herbe ou en labour
const CHAMPS = [1, 1, 0.9, 0.75, 0.6, 0.35, 0, 0, 0.15, 0.55, 0.85, 1];

const lire = (l, k) => l.split(" ").map(m => { const [a, b, p] = m.split("/"); return [new Color("#" + a), new Color("#" + b), +p]; });
const CULT = Object.values(T).map(l => lire(l)), FEUIL = lire(FEUILLUS);

// teintes du jour : { cultures: [20 × Color] (famille × 2 + nuance), feuillus: [Color, Color], partFeuillus, partChamps, hiver }
function teintes(date) {
  const d = new Date(date), m = d.getMonth(), k = (d.getDate() - 15.5) / 30.4, a = k < 0 ? (m + 11) % 12 : m, b = (a + 1) % 12, f = k < 0 ? 1 + k : k;
  const fondu = (l, j) => l[a][j].clone().lerp(l[b][j], f), nb = l => l[a] + (l[b] - l[a]) * f;
  const cultures = [new Color(), new Color()];
  for (const c of CULT) cultures.push(fondu(c, 0), fondu(c, 1));
  const nu = nb([1, 1, 0.9, 0.35, 0, 0, 0, 0, 0, 0.15, 0.7, 1]);
  return { jour: m * 30.4 + d.getDate(), cultures, feuillus: [fondu(FEUIL, 0), fondu(FEUIL, 1)], partFeuillus: FEUIL[a][2] + (FEUIL[b][2] - FEUIL[a][2]) * f, partChamps: nb(CHAMPS), hiver: nu };
}

export function makeSaison(bruit) {
  const uCult = uniformArray(Array.from({ length: 20 }, () => new Color()), "color");
  const uFeuA = uniform(new Color()), uFeuB = uniform(new Color()), uFeuK = uniform(0), uChamps = uniform(0), uHiver = uniform(0);
  let saison = null;
  function setDate(t) {
    const s = teintes(t), e = saison === null ? 99 : Math.abs(s.jour - saison); if (Math.min(e, 365 - e) < 9) return false;
    saison = s.jour; s.cultures.forEach((c, i) => uCult.array[i].copy(c));
    uFeuA.value.copy(s.feuillus[0]); uFeuB.value.copy(s.feuillus[1]); uFeuK.value = s.partFeuillus; uChamps.value = s.partChamps; uHiver.value = s.hiver;
    return true;
  }
  const bruit2 = (xz, f, y) => texture3D(bruit, vec3(xz.x.mul(f), y, xz.y.mul(f)), 0).r;
  // houppiers vus du ciel : couleur de la photo l'été, teintes de saison pour les feuillus ; les conifères restent verts
  const couleurBois = (c, l, xz) => {
    const conif = smoothstep(0.02, 0.011, l).mul(0.85), n = smoothstep(0.32, 0.68, bruit2(xz, 0.21, 0.15).mul(0.6).add(bruit2(xz.yx, 1.3, 0.55).mul(0.4)));
    const vert = mix(c.mul(1.25), vec3(0.036, 0.056, 0.017).mul(l.div(0.026).clamp(0.5, 1.7)), 0.45);
    const teinte = mix(uFeuA, uFeuB, n).mul(l.div(0.026).clamp(0.6, 1.5).mul(0.35).add(0.6)).mul(uHiver.mul(-0.24).add(0.8));
    return mix(vert, teinte, uFeuK.mul(conif.oneMinus()));
  };
  // hors registre parcellaire (paysage lointain) : les champs clairs de la photo prennent la couleur du moment
  const couleurChamps = (c, l, xz) => {
    const sat = max(c.r, max(c.g, c.b)).sub(min(c.r, min(c.g, c.b))).div(max(l, 1e-3));
    const champ = smoothstep(0.07, 0.13, l).mul(smoothstep(0.1, 0.22, sat)).mul(uChamps);
    const n = bruit2(xz, 0.37, 0.7).mul(0.6).add(bruit2(xz.yx, 1.7, 0.2).mul(0.4)).add(l.mul(0.5));
    return mix(c, mix(mix(uCult.element(3), uCult.element(5), step(0.5, n)), uCult.element(2), step(0.6, n)).mul(l.div(0.17).clamp(0.6, 1.35)).mul(0.8), champ.mul(0.85));
  };
  return { setDate, uCult, uHiver, bruit2, couleurBois, couleurChamps };
}
