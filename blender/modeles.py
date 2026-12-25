# Modèles de la vue rapprochée, faits dans Blender : cycliste et vélo, arbres feuillus (nus ou en feuilles), conifères.
#   blender -b -P blender/modeles.py            → js/relief/modeles.bin (gzip, ~200 Ko)
# Repère des modèles : celui de Three.js (y vers le haut, z vers l'avant, en mètres pour le cycliste ; un arbre tient
# dans une boîte de hauteur 1 et de largeur 1, mis à l'échelle de chaque arbre mesuré par l'IGN).
import bpy, bmesh, gzip, io, json, math, os, random, struct, sys, tempfile
import numpy as np
from mathutils import Vector as V, Matrix, noise
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree

ICI = os.path.dirname(os.path.abspath(__file__)); SORTIE = os.path.join(ICI, "..", "js", "relief", "modeles.bin")
bpy.ops.wm.read_factory_settings(use_empty=True)
pack = {}; meta = {"palette": [], "mailles": {}}

# ---------- outils ----------
PAL = {}
def mat(nom, coul=None, rug=0.6, metal=0.0):
    """couleur fixe, ou emplacement (coul None) rempli par le site : maillot, cadre, casque…"""
    if nom not in PAL: PAL[nom] = len(PAL); meta["palette"].append([nom, coul, rug, metal])
    return PAL[nom]
NOIR = mat("noir", 0x17191c, 0.6); PNEU = mat("pneu", 0x101011, 0.9); ALU = mat("alu", 0xb4b8bd, 0.32, 0.85); ACIER = mat("acier", 0x4a4d52, 0.4, 0.8)
CADRE = mat("cadre", None, 0.3, 0.15); JANTE = mat("jante", 0x1d1f22, 0.35, 0.3); GUIDON = mat("ruban", 0x202225, 0.85); SELLE = mat("selle", 0x141416, 0.5)
MAILLOT = mat("maillot", None, 0.75); BANDE = mat("bande", None, 0.75); CUISSARD = mat("cuissard", 0x16181b, 0.7); PEAU = mat("peau", None, 0.6)
CASQUE = mat("casque", None, 0.3); CREUX = mat("creux", 0x0b0c0d, 0.8); VERRE = mat("verre", 0x0d1820, 0.08, 0.6); CHAUSS = mat("chaussette", 0xe8e8e6, 0.85)
SOULIER = mat("soulier", None, 0.35); GANT = mat("gant", 0x1b1d20, 0.8); BRAS = mat("bras", None, 0.65); JAMBE = mat("jambe", None, 0.65); BIDON = mat("bidon", 0xe9ecef, 0.4)
CHEVEUX = mat("cheveux", 0x2a1d14, 0.9); LEVRE = mat("visage", None, 0.6)

def objet(verts, faces, m=0):
    b = bmesh.new(); vs = [b.verts.new(v) for v in verts]
    for f in faces:
        try: b.faces.new([vs[i] for i in f]).material_index = m
        except ValueError: pass
    b.normal_update(); return b
def loft(anneaux, m, n=10, ref=V((1, 0, 0)), bouts=True, puiss=2.0):
    """volume tendu sur des sections ovales : (centre, demi-largeur selon ref, demi-épaisseur)"""
    C = [V(a[0]) for a in anneaux]; vs = []; fs = []
    for i, a in enumerate(anneaux):
        t = (C[min(i + 1, len(C) - 1)] - C[max(i - 1, 0)]).normalized(); x = (ref - t * ref.dot(t)).normalized(); y = t.cross(x)
        for k in range(n):
            an = 2 * math.pi * k / n; c, s = math.cos(an), math.sin(an); p = 2 / puiss
            c = math.copysign(abs(c) ** p, c); s = math.copysign(abs(s) ** p, s)
            vs.append(C[i] + x * c * a[1] + y * s * a[2])
    for i in range(len(C) - 1):
        for k in range(n): q = (k + 1) % n; fs.append((i * n + k, i * n + q, (i + 1) * n + q, (i + 1) * n + k))
    if bouts: fs += [tuple(range(n))[::-1], tuple(range((len(C) - 1) * n, len(C) * n))]
    b = objet(vs, fs, m); bmesh.ops.recalc_face_normals(b, faces=b.faces); return b
def tube(a, b, r0, r1, m, n=8, plat=1.0): return loft([(a, r0, r0 * plat), (b, r1, r1 * plat)], m, n)
def fil(pts, r, m, n=6): return loft([(p, r, r) for p in pts], m, n, ref=V((0.3, 0.2, 1)).normalized() if abs((V(pts[-1]) - V(pts[0])).normalized().x) > 0.8 else V((1, 0, 0)))
def ovale(c, x, y, z, m, u=14, v=9):
    b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=u, v_segments=v, radius=1)
    for f in b.faces: f.material_index = m
    b.transform(Matrix.Translation(c) @ Matrix.Diagonal((x, y, z, 1)) @ Matrix.Rotation(math.pi / 2, 4, "X")); bmesh.ops.recalc_face_normals(b, faces=b.faces); return b
def tore(c, R, r, m, N=32, n=6, plat=1.0):
    vs, fs = [], []
    for i in range(N):
        a = 2 * math.pi * i / N
        for k in range(n): q = 2 * math.pi * k / n; d = R + r * plat * math.cos(q); vs.append(V((r * math.sin(q), d * math.sin(a), d * math.cos(a))) + V(c))
    for i in range(N):
        for k in range(n): fs.append((i * n + k, i * n + (k + 1) % n, ((i + 1) % N) * n + (k + 1) % n, ((i + 1) % N) * n + k))
    b = objet(vs, fs, m); bmesh.ops.recalc_face_normals(b, faces=b.faces); return b
def joindre(*l):
    o = bmesh.new()
    for b in l:
        me = bpy.data.meshes.new("t"); b.to_mesh(me)
        for p in me.polygons: p.material_index = p.material_index
        o.from_mesh(me); b.free(); bpy.data.meshes.remove(me)
    return o
def miroir(b): c = b.copy(); c.transform(Matrix.Diagonal((-1, 1, 1, 1))); bmesh.ops.reverse_faces(c, faces=c.faces); return c
def modif(b, *mods):
    """passe un bmesh dans des modificateurs de Blender"""
    me = bpy.data.meshes.new("m"); b.to_mesh(me); b.free()
    for _ in range(40): me.materials.append(None)
    o = bpy.data.objects.new("m", me); bpy.context.scene.collection.objects.link(o)
    for t, kw in mods:
        q = o.modifiers.new(t, t)
        for k, v in kw.items(): setattr(q, k, v)
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); r = bmesh.new(); r.from_mesh(e.to_mesh()); bpy.data.objects.remove(o); return r
def fondre(b, voxel, lisse, tris, m):
    """volumes réunis en une seule peau, puis lissés et allégés"""
    r = modif(b, ("REMESH", dict(mode="VOXEL", voxel_size=voxel)), ("SMOOTH", dict(factor=0.5, iterations=lisse)))
    n = sum(len(f.verts) - 2 for f in r.faces); r = modif(r, ("DECIMATE", dict(ratio=min(1, tris / n), use_symmetry=True, symmetry_axis="X")))
    for f in r.faces: f.material_index = m
    return r
def bande(b, p, n, m, de=None):
    """au-delà du plan (point, normale), la matière change ; la coupure est nette"""
    g = [f for f in b.faces if de is None or f.material_index == de]; geo = g + list({e for f in g for e in f.edges}) + list({v for f in g for v in f.verts})
    bmesh.ops.bisect_plane(b, geom=geo, plane_co=p, plane_no=n, dist=1e-5); n = V(n)
    for f in b.faces:
        if (de is None or f.material_index == de) and (f.calc_center_median() - V(p)).dot(n) > 0: f.material_index = m
    return b

def ecrire(nom, P, N, F, U=None, M=None, A=None):
    P = np.asarray(P, "f4"); N = np.asarray(N, "f4"); F = np.asarray(F, "u4").reshape(-1, 3); n = len(P)
    if U is None:                                   # faces tournées vers l'extérieur, comme leurs normales
        a, b, c = P[F[:, 0]], P[F[:, 1]], P[F[:, 2]]; d = (np.cross(b - a, c - a) * N[F].mean(1)).sum(1); assert (d < -1e-9).mean() < .03, (nom, (d < 0).mean())
    # sommets rangés dans l'ordre des triangles : la carte graphique les relit mieux, et le fichier se comprime mieux
    ordre = np.full(n, -1, "i8"); k = 0; suite = []
    for i in F.ravel():
        if ordre[i] < 0: ordre[i] = k; suite.append(i); k += 1
    F = ordre[F]; P, N = P[suite], N[suite]; n = k; e = float(np.abs(P).max()); assert n < 65536
    delta = lambda a: np.diff(a, axis=0, prepend=np.zeros((1,) + a.shape[1:], a.dtype)).T.tobytes()      # écarts d'un sommet au suivant
    pack[nom + ".p"] = delta(np.round(P / e * 32767).astype("<i2")); pack[nom + ".n"] = delta(np.round(np.clip(N, -1, 1) * 127).astype("i1"))
    pack[nom + ".i"] = delta(F.ravel().astype("<u2").reshape(-1, 1)); d = {"n": n, "f": len(F) * 3, "e": e}
    if U is not None: pack[nom + ".u"] = delta(np.round(np.clip(np.asarray(U)[suite], 0, 1) * 65535).astype("<u2")); d["u"] = 1
    if M is not None: pack[nom + ".m"] = delta(np.asarray(M, "u1")[suite].reshape(-1, 1)); d["m"] = 1
    if A is not None: pack[nom + ".a"] = delta(np.round(np.clip(np.asarray(A)[suite], 0, 1) * 255).astype("u1").reshape(-1, 1)); d["a"] = 1
    meta["mailles"][nom] = d; print(f"  {nom} : {n} sommets, {len(F)} triangles")

def dirs(n):
    return [V((math.cos(i * 2.39996) * math.sqrt(1 - z * z), math.sin(i * 2.39996) * math.sqrt(1 - z * z), z)) for i in range(n) for z in [1 - 2 * (i + 0.5) / n]]
D48 = dirs(64)
def occlusion(arbre, p, n, portee):
    v = t = 0
    for d in D48:
        c = d.dot(n)
        if c > 0.05: t += c; h = arbre.ray_cast(p + n * 0.004, d, portee); v += c * (1 if h[0] is None else 0.25 + 0.75 * h[3] / portee if h[3] < portee else 1)
    return v / t if t else 1
def sortir(nom, b, angle=40, decor=None, portee=0.35):
    """sommets partagés à l'intérieur d'une même matière et sous un angle doux, coupés ailleurs"""
    bmesh.ops.triangulate(b, faces=b.faces); b.normal_update(); b.verts.ensure_lookup_table(); arbre = decor or BVHTree.FromBMesh(b); lim = math.cos(math.radians(angle))
    P, N, M, A, F, vu = [], [], [], [], [], {}
    for f in b.faces:
        t = []
        for v in f.verts:
            nn = V((0, 0, 0))
            for g in v.link_faces:
                if g.material_index == f.material_index and g.normal.dot(f.normal) > lim: nn += g.normal * g.calc_area()
            nn = nn.normalized() if nn.length > 0 else f.normal; k = (v.index, f.material_index, round(nn.x, 1), round(nn.y, 1), round(nn.z, 1))
            if k not in vu: vu[k] = len(P); P.append(v.co[:]); N.append(nn[:]); M.append(f.material_index); A.append(occlusion(arbre, v.co, nn, portee))
            t.append(vu[k])
        if len(set(t)) == 3: F.append(t)
    ecrire(nom, P, N, F, M=M, A=A)

# ---------- vélo ----------
RAV, RAR, PED = V((0, .34, .5)), V((0, .34, -.5)), V((0, .29, -.06))
def velo():
    h0, h1, st = V((0, .625, .384)), V((0, .80, .327)), V((0, .79, -.202)); l = []
    l += [loft([(PED, .03, .028), (PED.lerp(h0, .5), .027, .034), (h0 + V((0, .035, -.01)), .02, .027)], CADRE, 10), loft([(PED, .026, .02), (st, .015, .017)], CADRE, 10),
          loft([(st + V((0, -.02, 0)), .014, .014), (h1 + V((0, -.03, 0)), .018, .022)], CADRE, 10), loft([(h0 + V((0, -.012, .004)), .024, .024), (h1, .02, .02)], CADRE, 12)]
    for k in (-1, 1):
        l += [loft([(PED + V((.02 * k, .005, -.02)), .01, .015), (V((.048 * k, .325, -.2)), .008, .012), (RAR + V((.062 * k, 0, 0)), .007, .009)], CADRE, 8),
              loft([(st + V((.012 * k, -.05, .01)), .006, .009), (V((.045 * k, .62, -.3)), .006, .008), (RAR + V((.062 * k, 0, 0)), .006, .008)], CADRE, 8),
              loft([(h0 + V((.018 * k, -.01, .004)), .015, .017), (V((.05 * k, .56, .41)), .01, .017), (V((.054 * k, .45, .455)), .008, .013), (RAV + V((.054 * k, 0, 0)), .007, .009)], CADRE, 8)]
        # cintre : cocotte et retour, manettes
        l += [fil([(0, .893, .40), (.10 * k, .895, .402), (.17 * k, .895, .405), (.198 * k, .895, .425), (.206 * k, .893, .47), (.208 * k, .87, .505), (.210 * k, .82, .515), (.212 * k, .775, .485), (.213 * k, .765, .42)], .0155, GUIDON, 7),
              loft([((.207 * k, .893, .465), .015, .018), ((.207 * k, .915, .505), .014, .02), ((.207 * k, .945, .527), .011, .014)], NOIR, 7), loft([((.207 * k, .905, .52), .005, .006), ((.21 * k, .84, .548), .007, .004), ((.212 * k, .79, .54), .007, .003)], ACIER, 6)]
    l += [tube(st, (0, .885, -.235), .0135, .0135, NOIR), tube(h1, (0, .865, .306), .017, .017, NOIR, 10), loft([((0, .86, .305), .017, .017), ((0, .893, .40), .016, .017)], NOIR, 8), tube((-.02, .893, .40), (.02, .893, .40), .021, .021, NOIR, 10)]
    l += [tube(RAV + V((-.06, 0, 0)), RAV + V((.06, 0, 0)), .011, .011, ACIER), tube(RAR + V((-.07, 0, 0)), RAR + V((.07, 0, 0)), .011, .011, ACIER), tube(PED + V((-.045, 0, 0)), PED + V((.045, 0, 0)), .021, .021, ACIER, 10)]
    # selle
    l += [loft([((0, .905, -.385), .045, .012), ((0, .915, -.36), .07, .02), ((0, .917, -.31), .068, .02), ((0, .912, -.24), .036, .017), ((0, .908, -.17), .02, .013), ((0, .903, -.115), .012, .008)], SELLE, 10)]
    l += [fil([(.02 * k, .895, -.33), (.022 * k, .878, -.27), (.018 * k, .892, -.16)], .0035, ACIER, 4) for k in (-1, 1)]
    # deux bidons, cassette, dérailleur, chaîne, étriers
    def bidon(a, b): a, b = V(a), V(b); return loft([(a, .034, .034), (a.lerp(b, .68), .036, .036), (a.lerp(b, .76), .03, .03), (a.lerp(b, .84), .035, .035), (a.lerp(b, .9), .022, .022), (b, .012, .012)], BIDON, 10)
    d = (h0 - PED).normalized(); u = V((0, d.z, -d.y)) * -1; u = u if u.y > 0 else -u; l += [bidon(PED + d * .13 + u * .07, PED + d * .33 + u * .07)]
    d = (st - PED).normalized(); u = V((0, -d.z, d.y)); u = u if u.z > 0 else -u; l += [bidon(PED + d * .14 + u * .06, PED + d * .33 + u * .06)]
    l += [loft([(RAR + V((-.03, 0, 0)), .052, .052), (RAR + V((-.052, 0, 0)), .028, .028)], ACIER, 16, ref=V((0, 0, 1)))]
    l += [loft([(RAR + V((-.055, -.02, .005)), .012, .016), (RAR + V((-.058, -.075, .02)), .011, .018), (RAR + V((-.058, -.15, .05)), .006, .013)], NOIR, 7)]
    x = -.045; l += [fil([(x, .29 + .088, -.06), (x, .34 + .048, -.5)], .0045, ACIER, 4), fil([(x, .29 - .088, -.06), (x, .20, -.44)], .0045, ACIER, 4)]
    l += [tore(RAR + V((.045, 0, 0)), .066, .006, ACIER, 20, 4, 1.8), tore(RAV + V((.042, 0, 0)), .074, .006, ACIER, 20, 4, 1.8)]
    # sacoche de selle et feu
    l += [loft([((0, .87, -.30), .03, .03), ((0, .865, -.36), .042, .042), ((0, .86, -.41), .03, .03)], NOIR, 8)]
    return joindre(*l)
def roue():
    l = [tore((0, 0, 0), .326, .0145, PNEU, 40, 7), tore((0, 0, 0), .294, .011, JANTE, 40, 5, 2.0), tube((-.045, 0, 0), (.045, 0, 0), .016, .016, ACIER, 10), tube((.026, 0, 0), (.032, 0, 0), .03, .03, ACIER, 10), tube((-.032, 0, 0), (-.026, 0, 0), .03, .03, ACIER, 10)]
    for k in range(20):
        a = 2 * math.pi * k / 20; b = a + (.35 if k % 4 < 2 else -.35); s = .029 if k % 2 else -.029
        l.append(tube((s, .028 * math.sin(b), .028 * math.cos(b)), (0, .285 * math.sin(a), .285 * math.cos(a)), .0016, .0016, ALU, 3))
    return joindre(*l)
def pedalier():       # tourne autour du boîtier ; manivelle droite (chaîne) vers le haut
    l = [tore((-.045, 0, 0), .083, .004, ACIER, 32, 4, 2.0)]
    for k in range(4): a = k * math.pi / 2 + .5; l.append(tube((-.046, 0, 0), (-.046, .08 * math.sin(a), .08 * math.cos(a)), .012, .007, NOIR, 6))
    for s, y in ((-1, 1), (1, -1)):
        l += [loft([((.058 * s, -.012 * y, 0), .009, .016), ((.062 * s, .08 * y, 0), .008, .013), ((.068 * s, .178 * y, 0), .008, .012)], NOIR, 8), tube((.068 * s, .17 * y, 0), (.135 * s, .17 * y, 0), .006, .006, ACIER, 6)]
    return joindre(*l)

# ---------- cycliste ----------
HAN, GEN, CHE = V((.085, 1.01, -.19)), .43, .41                                  # articulation de la hanche, longueurs cuisse et tibia
EP, MAIN = V((.18, 1.375, .165)), V((.207, .955, .50)); COU = V((.243, 1.135, .30))
def buste():
    dos = loft([((0, .955, -.245), .10, .07), ((0, .985, -.225), .148, .115), ((0, 1.05, -.185), .155, .125), ((0, 1.13, -.12), .138, .112), ((0, 1.22, -.03), .148, .118), ((0, 1.31, .06), .166, .122), ((0, 1.375, .125), .165, .10), ((0, 1.42, .165), .10, .07), ((0, 1.45, .19), .06, .052)], 0, 16, puiss=2.3)
    b = [dos]
    for k in (1, -1):
        e, c = V((EP.x * k, EP.y, EP.z)), V((COU.x * k, COU.y, COU.z)); f = V((HAN.x * k, HAN.y, HAN.z))
        b += [ovale(e + V((-.012 * k, 0, 0)), .068, .066, .066, 0), loft([(V((.10 * k, 1.35, .13)), .06, .07), (e, .062, .06), (e.lerp(c, .3), .054, .055), (e.lerp(c, .62), .048, .05)], 0, 10), ovale(f + V((0, -.005, -.02)), .083, .085, .095, 0),
              ovale(V((.07 * k, 1.335, .02)), .075, .07, .06, 0)]                    # omoplates
    c = fondre(joindre(*b), .011, 7, 2600, MAILLOT); d = V((0, .74, .67)).normalized(); bas = V((0, 1.075, -.165))
    bande(c, bas, -d, CUISSARD); bande(c, V((0, 1.262, .01)), d, BANDE, MAILLOT); bande(c, V((0, 1.318, .066)), d, MAILLOT, BANDE)
    # poches dans le dos, bord des manches
    l = [c]
    for k in (-1, 0, 1): l.append(ovale(V((.075 * k, 1.17 - .012 * abs(k), -.175 + .012 * abs(k))), .038, .052, .03, MAILLOT, 10, 7))
    for k in (1, -1):
        e, q = V((EP.x * k, EP.y, EP.z)), V((COU.x * k, COU.y, COU.z)); l.append(loft([(e.lerp(q, .56), .0505, .0525), (e.lerp(q, .66), .0495, .0515)], BANDE, 12))
    return joindre(*l)
def bras():
    l = []
    for k in (1, -1):
        e, c, m = (V((p.x * k, p.y, p.z)) for p in (EP, COU, MAIN)); p = m + V((0, .03, -.045))
        a = joindre(loft([(e.lerp(c, .45), .042, .044), (e.lerp(c, .75), .04, .042), (c, .036, .038)], 0, 10), ovale(c, .036, .036, .038, 0), loft([(c, .035, .037), (c.lerp(p, .25), .038, .042), (c.lerp(p, .7), .028, .03), (p, .023, .027)], 0, 10))
        l.append(fondre(a, .009, 4, 340, BRAS))
        # main gantée, posée sur la cocotte
        g = joindre(loft([(p + V((0, .002, -.012)), .026, .024), (m + V((0, .018, -.01)), .036, .024), (m + V((0, .012, .03)), .036, .022), (m + V((0, -.01, .055)), .028, .016)], 0, 10), *[loft([(m + V((x * k, -.002, .042)), .010, .010), (m + V((x * 1.1 * k, -.04, .05)), .009, .009), (m + V((x * .8 * k, -.052, .025)), .008, .008)], 0, 6) for x in (.028, .010, -.008)], loft([(m + V((-.026 * k, .012, -.01)), .012, .012), (m + V((-.036 * k, -.018, .02)), .010, .010)], 0, 6))
        l.append(fondre(g, .006, 2, 420, GANT))
    return joindre(*l)
def tete():
    T = V((0, 1.575, .275)); pen = Matrix.Translation(T) @ Matrix.Rotation(.12, 4, "X"); q = lambda x, y, z: pen @ V((x, y, z))
    cou = loft([(V((0, 1.40, .15)), .062, .06), (V((0, 1.47, .215)), .055, .056), (V((0, 1.54, .26)), .058, .06)], 0, 12)
    crane = [ovale(q(0, .035, -.012), .076, .092, .096, 0), ovale(q(0, -.035, .035), .058, .072, .062, 0), ovale(q(0, -.088, .062), .028, .024, .026, 0), loft([(q(0, .012, .092), .009, .008), (q(0, -.022, .112), .014, .013), (q(0, -.034, .098), .013, .006)], 0, 8), ovale(q(.075, -.012, .0), .012, .032, .02, 0), ovale(q(-.075, -.012, .0), .012, .032, .02, 0)]
    t = fondre(joindre(cou, *crane), .0075, 4, 900, LEVRE)
    # nuque et cheveux sous le casque
    n = ovale(q(0, .0, -.045), .076, .078, .066, CHEVEUX)
    # lunettes enveloppantes
    vs, fs = [], []
    for i in range(13):
        a = (i / 12 - .5) * 2.5; r = .098
        for y, e in ((.026, 0), (.002, .004), (-.022 + .012 * math.exp(-(a * 4) ** 2), .0)): vs.append(q(math.sin(a) * (r - .016), y, math.cos(a) * r * .98 + .002 + e))
    for i in range(12):
        for j in range(2): fs.append((i * 3 + j, i * 3 + j + 1, i * 3 + j + 4, i * 3 + j + 3))
    lun = modif(objet(vs, fs, VERRE), ("SOLIDIFY", dict(thickness=.004, offset=0)))
    # casque : coque effilée vers l'arrière, creusée d'aérations dans le sens de la marche
    nu, nv, vs, fs = 28, 9, [], []
    def coque(a, e, r=1):
        d = V((math.sin(a) * math.sin(e), math.cos(e), math.cos(a) * math.sin(e))); arr = max(0, -d.z)
        return V((d.x * .101 * r, d.y * .098 * r + .052 - .018 * arr - .012 * max(0, d.z), d.z * (.132 + .022 * arr) * r - .008))
    for v in range(nv + 1):
        for u in range(nu): vs.append(q(*coque(2 * math.pi * u / nu, max(.02, v / nv * 1.62))))
    for v in range(nv):
        for u in range(nu): w = (u + 1) % nu; fs.append((v * nu + u, (v + 1) * nu + u, (v + 1) * nu + w, v * nu + w))
    fs.append(tuple(range(nu)))
    c = modif(objet(vs, fs, CASQUE), ("SOLIDIFY", dict(thickness=.012, offset=-1))); bmesh.ops.recalc_face_normals(c, faces=c.faces)
    # aérations : fuseaux sombres posés sur la coque, dans le sens de la marche
    vs, fs = [], []
    for x, z0, z1, l in ((0, -.02, .098, .0085), (.031, .012, .092, .008), (-.031, .012, .092, .008), (.060, -.005, .066, .008), (-.060, -.005, .066, .008), (.022, -.105, -.030, .009), (-.022, -.105, -.030, .009), (.058, -.095, -.028, .009), (-.058, -.095, -.028, .009)):
        n0 = len(vs)
        for i in range(9):
            tt = i / 8; z = z0 + (z1 - z0) * tt; w = l * math.sin(math.pi * min(1, max(0, tt * .94 + .03))) ** .5
            for s in (-1, 1):
                X = (x * (1 - .25 * abs(z) / .1) + s * w) / .101; zz = z + .008; arr = 1 if zz < 0 else 0; dz = zz / .132; dz = dz if dz > 0 else -(-.132 + math.sqrt(.132 ** 2 - 4 * .022 * zz)) / .044
                dy = math.sqrt(max(0, 1 - X * X - dz * dz)); k = 1.012; vs.append(q(X * .101 * k, dy * .098 * k + .052 - .018 * max(0, -dz) - .012 * max(0, dz), dz * (.132 + .022 * max(0, -dz)) * k - .008))
        fs += [(n0 + 2 * i, n0 + 2 * i + 2, n0 + 2 * i + 3, n0 + 2 * i + 1) for i in range(8)]
    c = joindre(c, objet(vs, fs, CREUX))
    sangles = [fil([q(.074 * k, .045, .045), q(.07 * k, -.03, .03), q(.03 * k, -.10, .045), q(0, -.112, .055)], .004, NOIR, 4) for k in (1, -1)]
    return joindre(t, n, lun, c, *sangles)
def cuisse():         # pend sous l'articulation de la hanche, l'avant vers z
    c = loft([((0, .05, -.015), .05, .055), ((0, 0, -.012), .079, .088), ((0, -.09, -.004), .08, .09), ((0, -.19, .002), .071, .08), ((0, -.29, .004), .060, .067), ((0, -.37, .003), .052, .056), ((0, -.43, .004), .050, .055), ((0, -.47, .002), .036, .04)], CUISSARD, 14)
    c = modif(c, ("SUBSURF", dict(levels=1))); return bande(c, V((0, -.285, 0)), (0, -1, 0), JAMBE)
def tibia():
    c = loft([((0, .045, -.002), .036, .038), ((0, 0, .002), .0485, .052), ((0, -.06, -.008), .046, .053), ((0, -.13, -.018), .05, .058), ((0, -.21, -.012), .042, .047), ((0, -.31, 0), .031, .034), ((0, -.38, .002), .029, .033), ((0, -.42, .004), .03, .036)], JAMBE, 12)
    c = modif(c, ("SUBSURF", dict(levels=1))); bande(c, V((0, -.285, 0)), (0, -1, 0), CHAUSS); return c
def pied():           # origine à la cheville ; la pédale est à (0, -.105, .13)
    s = joindre(loft([((0, -.055, -.065), .022, .03), ((0, -.052, -.045), .034, .042), ((0, -.045, 0), .037, .052), ((0, -.058, .055), .039, .042), ((0, -.07, .11), .046, .03), ((0, -.075, .155), .043, .025), ((0, -.078, .195), .022, .015)], 0, 12), loft([((0, -.02, -.012), .038, .046), ((0, .01, -.008), .034, .042)], 0, 12))
    s = fondre(s, .008, 3, 420, SOULIER); return joindre(s, loft([((0, -.09, -.06), .024, .006), ((0, -.092, .0), .026, .006), ((0, -.1, .1), .042, .006), ((0, -.098, .185), .024, .005)], NOIR, 8), loft([((0, -.108, .1), .03, .008), ((0, -.108, .16), .03, .008)], ACIER, 6))

print("Cycliste"); corps = joindre(velo(), buste(), bras(), tete()); print("  occlusion…"); sortir("corps", corps); sortir("roue", roue(), portee=.1); sortir("pedalier", pedalier(), portee=.1); sortir("cuisse", cuisse()); sortir("tibia", tibia()); sortir("pied", pied(), portee=.1)

# ---------- arbres ----------
def pousser(graine, haut, bas, large, points, pas, tue, elan):
    """ramure par « colonisation de l'espace » en trois dimensions : chaque branche pousse vers la lumière libre du houppier"""
    rnd = random.Random(graine); A = []; ph = V((graine * 3.1, graine * 1.7, 0))
    while len(A) < points:
        x, y, z = (rnd.uniform(-1, 1) for _ in range(3)); r = math.sqrt(x * x + y * y + z * z)
        if r > 1 or r < rnd.random() * .75: continue
        d = V((x, y, z)); k = .84 + .32 * noise.noise(d.normalized() * 1.6 + ph)               # houppier bosselé
        yy = (y + 1) / 2; A.append(V((x * large * k * (1.12 - .42 * yy), bas + (haut - bas) * yy * min(1, k * 1.05), z * large * k * (1.12 - .42 * yy))))
    N, par = [V((0, 0, 0))], [-1]; dx = V((rnd.uniform(-.1, .1), 0, rnd.uniform(-.1, .1)))
    while N[-1].y < bas + .06: p = N[-1]; N.append(p + (V((0, 1, 0)) + dx * math.sin(p.y * 9)).normalized() * pas); par.append(len(N) - 2)
    D = [V((0, 1, 0))] * len(N)
    for _ in range(140):
        kd = KDTree(len(N)); [kd.insert(n, i) for i, n in enumerate(N)]; kd.balance(); tire = {}; reste = []
        for a in A:
            _, i, d = kd.find(a)
            if d < tue: continue
            reste.append(a); tire.setdefault(i, V((0, 0, 0))); tire[i] += (a - N[i]) / d
        A = reste; neuf = 0
        for i, t in tire.items():
            t = (t.normalized() + D[i] * elan + V((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))) * .18).normalized(); p = N[i] + t * pas
            if kd.find(p)[2] < pas * .45: continue
            N.append(p); par.append(i); D.append(t); neuf += 1
        if not neuf or not A: break
    return N, par, D
def epaisseurs(N, par, tronc, expo=2.3):
    w = [0.0] * len(N); fils = [[] for _ in N]
    for i in range(len(N) - 1, 0, -1): w[i] = w[i] or 1.0; w[par[i]] += w[i]; fils[par[i]].append(i)
    return [tronc * (x / w[0]) ** (1 / expo) for x in w], w, fils
class Sac:
    def __init__(s): s.P, s.N, s.U, s.F, s.A = [], [], [], [], []
    def som(s, p, n, u, a=1): s.P.append(tuple(p)); s.N.append(tuple(n)); s.U.append(u); s.A.append(a); return len(s.P) - 1
def bois(S, N, R, fils, mini, ombre, cotes=lambda r: 6 if r > .012 else 4 if r > .005 else 3):
    """branches en tubes : chaque branche continue son plus gros rameau ; uv.x > 1 n'existe pas : le bois se reconnaît à u = 0"""
    pile = [(0, None)]
    while pile:
        i, dep = pile.pop(); ch = [dep] if dep is not None else []; ch.append(i)
        while fils[i]:
            f = sorted((k for k in fils[i]), key=lambda k: -R[k])
            for k in f[1:]:
                if R[k] > mini: pile.append((k, i))
            if R[f[0]] <= mini: break
            i = f[0]; ch.append(i)
        if len(ch) < 2: continue
        # un anneau sur deux ou trois : la courbure suffit
        g = ch[:1] + [c for q, c in enumerate(ch[1:-1]) if q % 3 == 1] + ch[-1:]; r0 = min(R[ch[1]] * 1.15, R[ch[0]]); n = cotes(r0); av = None; x = None
        for q, c in enumerate(g):
            t = (N[g[min(q + 1, len(g) - 1)]] - N[g[max(q - 1, 0)]]).normalized(); x = (t.orthogonal() if x is None else (x - t * x.dot(t))).normalized(); y = t.cross(x); r = r0 if q == 0 else R[c]
            if g[0] == 0 and q == 0: r = R[0] * 1.5                                      # empattement au pied
            if q == len(g) - 1: r *= .5
            an = [S.som(N[c] + (x * math.cos(a) + y * math.sin(a)) * r, x * math.cos(a) + y * math.sin(a), (0, 0), ombre(N[c])) for a in (2 * math.pi * k / n for k in range(n))]
            if av: 
                for k in range(n): w = (k + 1) % n; S.F += [(av[k], av[w], an[w]), (av[k], an[w], an[k])]
            av = an
def carte(S, p, d, haut, L, l, uv, cx, ombre, doux, plie=0):
    """carte texturée partant de p vers d ; uv : case de l'atlas (u0, u1, pied, bout)"""
    c = d.cross(haut); c = (c if c.length > 1e-3 else d.orthogonal()).normalized() * l / 2; nf = c.cross(d).normalized(); u0, u1, v0, v1 = uv
    m = [(p, 0), (p + d * L, 1)] if not plie else [(p, 0), (p + d * L * .5, .5), (p + d * L * .97 + V((0, -plie * L, 0)), 1)]; av = None
    for q, t in m:
        i = []
        for s, u in ((-1, u0), (1, u1)):
            w = q + c * s; o = (w - cx); n = (o.normalized() * doux + (nf if nf.dot(o) > 0 else -nf) * (1 - doux) + V((0, .25, 0))).normalized(); i.append(S.som(w, n, (u, v0 + (v1 - v0) * t), ombre(w)))
        if av: S.F += [(av[0], av[1], i[1]), (av[0], i[1], i[0])]
        av = i
# atlas : trois cases de 512 px côte à côte (feuilles, ramilles nues, rameau de sapin) ; u = 0 exactement : bois
CASE = lambda k: (k / 3 + .004, (k + 1) / 3 - .004, .995, .005)
def normaliser(N):
    h = max(n.y for n in N); l = max(math.hypot(n.x, n.z) for n in N) * 2; return [V((n.x / l, n.y / h, n.z / l)) for n in N], l / h
def feuillu(e, graine, haut_tronc, large):
    N, par, D = pousser(graine, 1, haut_tronc, large, 2600, .03, .05, .55); R, w, fils = epaisseurs(N, par, .021)
    # la ramure tient dans la boîte ; les cartes la dépassent d'un rien
    h = max(n.y for n in N) * 1.05; l = max(math.hypot(n.x, n.z) for n in N) * 2 * 1.04; N = [V((n.x / l, n.y / h, n.z / l)) for n in N]; cx = V((0, haut_tronc * .55 + .42, 0)); K = l / h
    prof = lambda p: math.sqrt(((p.x) / .5) ** 2 + ((p.z) / .5) ** 2 + ((p.y - cx.y) / .5) ** 2)
    ombre = lambda p: max(.3, min(1, .22 + .62 * prof(p) ** 1.5 + .22 * (p.y - cx.y)))
    bouts = [i for i in range(len(N)) if not fils[i]]; rnd = random.Random(graine + 50)
    S = Sac(); bois(S, N, R, fils, .0021, lambda p: 1); ecrire(f"bois{e}", S.P, S.N, S.F, A=[1] * len(S.P))
    S = Sac()                                       # hiver : ramilles au bout de chaque branche
    for i in bouts[::2]:
        d = (N[i] - N[par[par[i]]]).normalized(); d = (d + V((0, .15, 0))).normalized(); carte(S, N[par[i]], d, V((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))).normalized(), rnd.uniform(.13, .19), rnd.uniform(.13, .19), CASE(1), cx, lambda p: 1, 1)
    ecrire(f"nu{e}", S.P, S.N, S.F, U=S.U, A=S.A)
    def feuillage(nom, choix, t0, t1):
        S = Sac()
        for i in choix:
            o = (N[i] - cx).normalized(); d = (N[i] - N[par[par[i]]]).normalized(); d = (d * .6 + o * .5 + V((rnd.uniform(-1, 1), rnd.uniform(-.8, .6), rnd.uniform(-1, 1))) * .7).normalized(); t = rnd.uniform(t0, t1)
            carte(S, N[i] - d * t * .55, d, (o + V((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))) * .8).normalized(), t, t, CASE(0), cx, ombre, .85)
        ecrire(nom, S.P, S.N, S.F, U=S.U, A=S.A)
    rnd.shuffle(bouts); feuillage(f"feuilles{e}", bouts[:400], .15, .22)
    if e == 0: ext = sorted(bouts, key=lambda i: -prof(N[i])); feuillage("feuilles-loin", ext[: len(ext) * 3 // 4][::max(1, len(ext) * 3 // 4 // 44)][:44], .42, .56)
def conifere(e, graine, etages, br):
    rnd = random.Random(graine); S = Sac(); T = [V((.006 * math.sin(k), k / 7 * .985, .006 * math.cos(k * 1.7))) for k in range(8)]
    bois(S, T, [.012 * (1 - k / 7.6) for k in range(8)], [[k + 1] if k < 7 else [] for k in range(8)], 0, lambda p: 1); ecrire(f"tronc-sapin{e}", S.P, S.N, S.F, A=[1] * len(S.P))
    S = Sac(); cx = V((0, .4, 0)); ombre = lambda p: max(.25, min(1, .25 + .9 * (math.hypot(p.x, p.z) / max(.05, .5 * (1 - p.y) ** .8 + .03))))
    for k in range(etages):
        f = k / (etages - 1); y = .10 + .86 * f ** .92; r = .5 * (1 - f) ** .82 + .035; n = max(4, round(br * (1 - .45 * f)))
        for q in range(n):
            a = (q + rnd.uniform(-.25, .25)) / n * 2 * math.pi + k * 2.4; L = r * rnd.uniform(.8, 1.06); inc = -.28 + .75 * f + rnd.uniform(-.1, .1); d = V((math.cos(a), inc * .55, math.sin(a))).normalized()
            for roul in (0, 1) if f < .85 else (0,): carte(S, V((0, y + rnd.uniform(-.012, .012), 0)), d, (V((0, 1, 0)) + V((-math.sin(a), 0, math.cos(a))) * (rnd.uniform(-.3, .3) + (1.5 if roul else 0))).normalized(), L * (1 if not roul else .86), max(.09, L * .62) * (1 if not roul else .8), CASE(2), cx - V((0, .3, 0)), ombre, .6, .16 * (1 - f))
    for k in range(3): a = k * math.pi / 3; carte(S, V((0, .87, 0)), V((0, 1, 0)), V((math.cos(a), 0, math.sin(a))), .13, .08, CASE(2), cx, lambda p: 1, .7)
    ecrire(f"sapin{e}", S.P, S.N, S.F, U=S.U, A=S.A)
print("Arbres")
for e, (g, b, l) in enumerate([(3, .20, .40), (8, .28, .36), (21, .15, .46)]): feuillu(e, g, b, l)
for e, (g, k, b) in enumerate([(5, 15, 8), (9, 18, 7)]): conifere(e, g, k, b)

# ---------- atlas, rendu par Cycles ----------
def lame(b, p, d, nz, L, l, m, creux=.12):
    """une feuille : losange plié sur sa nervure"""
    d = d.normalized(); c = d.cross(nz).normalized(); n = c.cross(d); pts = [p] + [p + d * L * t + c * l * s * w / 2 + n * creux * l * w for t, w in ((.22, .72), (.5, 1), (.78, .62)) for s in (-1, 1)] + [p + d * L]; mil = [p + d * L * t for t in (.22, .5, .78)]
    v = [b.verts.new(x) for x in pts + mil]; g = [v[0], v[1], v[3], v[5], v[7]]; q = [v[0], v[2], v[4], v[6], v[7]]; M = [v[0], v[8], v[9], v[10], v[7]]
    for s in (g, q):
        for i in range(4):
            f = [M[i], s[i], s[i + 1], M[i + 1]]; f = [x for j, x in enumerate(f) if x not in f[:j]]
            try: b.faces.new(f).material_index = m
            except ValueError: pass
def rameau(b, p, d, L, niv, rnd, fer, r, plat=.25, an=.75, pas=5, m=1, mini=.0036):
    """rameau dans le plan de l'image, avec ses rameaux latéraux ; fer(point, direction, reste) pose feuilles ou aiguilles"""
    q, dd, pts = V(p), V(d).normalized(), [V(p)]; n = max(3, int(pas * (1 + niv * .6)))
    for i in range(n):
        dd = (dd + V((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1) * plat)) * .13).normalized(); q = q + dd * L / n; pts.append(q.copy()); t = (i + 1) / n; fer(q, dd, t, niv)
        if niv and i < n - 1:
            s = 1 if i % 2 else -1
            for s in ((s,) if m == 1 else (s, -s)): u = V((dd.x * math.cos(an) - dd.y * math.sin(an) * s, dd.x * math.sin(an) * s + dd.y * math.cos(an), dd.z + rnd.uniform(-1, 1) * plat)); rameau(b, q, u, L * rnd.uniform(.5, .72) * (1 - .55 * t), niv - 1, rnd, fer, r * .6, plat, an, pas, m, mini)
    t = loft([(x, max(r * (1 - .7 * i / n), mini), max(r * (1 - .7 * i / n), mini)) for i, x in enumerate(pts)], m, 5, ref=V((.1, .2, 1)).normalized()); me = bpy.data.meshes.new("r"); t.to_mesh(me); t.free(); b.from_mesh(me); bpy.data.meshes.remove(me)
def atlas():
    rnd = random.Random(4); b = bmesh.new(); MF = [2, 3, 4]
    def feuilles(p, d, t, niv):
        for s in (-1, 1):
            for _ in range(2): a = rnd.uniform(.5, 1.3) * s; u = V((d.x * math.cos(a) - d.y * math.sin(a), d.x * math.sin(a) + d.y * math.cos(a), rnd.uniform(-.5, .5))); L = rnd.uniform(.05, .08); lame(b, p + V((0, 0, rnd.uniform(-.05, .05))), u, V((rnd.uniform(-.5, .5), rnd.uniform(-.5, .5), 1)).normalized(), L, L * .6, rnd.choice(MF))
    for a in (-.8, -.05, .7): rameau(b, V((0, -.47, 0)), V((math.sin(a), math.cos(a), 0)), .62 if abs(a) > .1 else .8, 2, rnd, feuilles, .008, pas=3)
    def rien(*_): pass
    c = bmesh.new()
    for a in (-.55, .05, .6): rameau(c, V((1, -.495, 0)), V((math.sin(a), math.cos(a), 0)), .72 if a > .4 or a < -.4 else .9, 2, rnd, rien, .015, an=.62, pas=3, mini=.0085)
    s = bmesh.new()
    def aiguilles(p, d, t, niv):
        for k in range(26 if niv else 20): a = rnd.uniform(.45, 1.0) * (1 if k % 2 else -1); u = V((d.x * math.cos(a) - d.y * math.sin(a), d.x * math.sin(a) + d.y * math.cos(a), rnd.uniform(-.6, .7))); lame(s, p - d * rnd.uniform(0, .075), u, V((0, 0, 1)), rnd.uniform(.045, .07), .010, rnd.choice((5, 6)), .02)
    rameau(s, V((2, -.49, 0)), V((0, 1, 0)), .93, 1, rnd, aiguilles, .009, plat=.12, an=.85, pas=6, m=7)
    sc = bpy.context.scene; coul = {1: (.33, .28, .24), 2: (.62, .80, .42), 3: (.50, .70, .32), 4: (.72, .86, .50), 5: (.50, .66, .48), 6: (.66, .80, .60), 7: (.30, .24, .18)}
    for q, x0 in ((b, 0), (c, 1), (s, 2)):
        # chaque rameau remplit sa case sans en sortir
        X = [v.co.x - x0 for v in q.verts]; Y = [v.co.y + .495 for v in q.verts]; kx = .485 / max(map(abs, X)); ky = .985 / max(Y)
        for v in q.verts: v.co.x = x0 + (v.co.x - x0) * kx; v.co.y = -.495 + max(0, v.co.y + .495) * ky
        me = bpy.data.meshes.new("a"); q.to_mesh(me); q.free(); o = bpy.data.objects.new("a", me); sc.collection.objects.link(o)
        for i in range(8):
            t = bpy.data.materials.new("m"); t.use_nodes = True; N = t.node_tree.nodes["Principled BSDF"]; N.inputs["Base Color"].default_value = (*(coul.get(i, (1, 1, 1)) if x0 != 1 else (.8, .76, .70)), 1); N.inputs["Roughness"].default_value = .8; N.inputs["Specular IOR Level"].default_value = .1; me.materials.append(t)
    cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.ortho_scale = 3; co = bpy.data.objects.new("c", cam); co.location = (1, 0, 5); sc.collection.objects.link(co); sc.camera = co
    # lumière douce venue de partout, un peu plus forte du dessus : le soleil est ajouté par le site
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .8
    so = bpy.data.lights.new("s", "SUN"); so.energy = .9; so.angle = 1; oo = bpy.data.objects.new("s", so); oo.rotation_euler = (-.5, .4, 0); sc.collection.objects.link(oo)
    sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = 48; sc.cycles.use_denoising = False; sc.render.film_transparent = True; sc.view_settings.view_transform = "Standard"
    sc.render.resolution_x, sc.render.resolution_y = 1536, 512; sc.render.image_settings.color_mode = "RGBA"; f = os.path.join(tempfile.gettempdir(), "atlas.png"); sc.render.filepath = f; bpy.ops.render.render(write_still=True)
    from PIL import Image
    im = np.asarray(Image.open(f).convert("RGBA")).astype("f4"); a = im[..., 3:] / 255; c = im[..., :3] * a; p = a.copy()
    # la couleur déborde sous les bords transparents : pas de liseré noir autour des feuilles
    for k in range(1, 7):
        s = 2 ** k; g = lambda z: np.asarray([[z[max(0, y - s):y + s + 1, max(0, x - s):x + s + 1].mean((0, 1)) for x in range(0, z.shape[1], s)] for y in range(0, z.shape[0], s)]).repeat(s, 0).repeat(s, 1)[:z.shape[0], :z.shape[1]]
        q = g(a); r = g(im[..., :3] * a); v = p < .02; vv = v[..., 0] & (q[..., 0] > .002); c[vv] = r[vv] / q[vv]; p[vv] = 1
    n = np.where(a > .02, im[..., :3], c); o = io.BytesIO(); Image.fromarray(np.dstack([n, im[..., 3]]).clip(0, 255).astype("u1"), "RGBA").save(o, "WEBP", quality=72, alpha_quality=70, method=6, exact=True); pack["atlas"] = o.getvalue()
print("Atlas"); atlas(); print("  atlas :", len(pack["atlas"]) // 1024, "Ko")

# ---------- fichier : gzip(uint32, en-tête JSON {nom: [début, taille]}, contenus), même forme que les paquets du relief ----------
pack["meta"] = json.dumps(meta, separators=(",", ":")).encode(); h, o = {}, 0
for k, v in pack.items(): h[k] = [o, len(v)]; o += len(v)
j = json.dumps(h, separators=(",", ":")).encode(); b = gzip.compress(struct.pack("<I", len(j)) + j + b"".join(pack.values()), 9, mtime=0)
open(SORTIE, "wb").write(b); print("modeles.bin :", len(b) // 1024, "Ko")
