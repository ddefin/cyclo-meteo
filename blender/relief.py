# Construit le relief 3D de l'accueil dans Blender, cuit l'éclairage sur la photo aérienne IGN
# et exporte deux modèles glTF (bureau et mobile).
# Usage : blender -b --python blender/relief.py -- <dem.json> <ortho.jpg> <dossier_sortie> [<préfixe>]
# Si le JSON porte « lonc »/« latc », le bloc est placé par rapport à ce centre commun (tuiles jointives).
import bpy, bmesh, json, base64, math, sys, os
argv = sys.argv[sys.argv.index("--") + 1:]
DEM_PATH, ORTHO_PATH, OUT = argv[0], argv[1], argv[2]
PREFIX = argv[3] if len(argv) > 3 else "relief"
EXAG = 7.0                     # exagération verticale (doit rester égale à celle de src/relief3d.js)
KM_LAT = 111.2
BASE = 0.35                    # épaisseur du socle sous le point le plus bas (km)

dem = json.load(open(DEM_PATH))
raw = base64.b64decode(dem["b64"])
nx, ny = dem["nx"], dem["ny"]
Z = [dem["min"] + (raw[2*i] | raw[2*i+1] << 8) * dem["scale"] for i in range(nx * ny)]
zmin = dem["min"]
latc = dem.get("latc", (dem["la0"] + dem["la1"]) / 2)
lonc = dem.get("lonc", (dem["lo0"] + dem["lo1"]) / 2)
kx = math.cos(math.radians(latc)) * KM_LAT
W = (dem["lo1"] - dem["lo0"]) * kx
D = (dem["la1"] - dem["la0"]) * KM_LAT
X0 = (dem["lo0"] - lonc) * kx          # bord ouest
Y0 = (dem["la1"] - latc) * KM_LAT      # bord nord

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def build(step, name):
    gx, gy = (nx - 1) // step + 1, (ny - 1) // step + 1
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    verts = []
    for j in range(gy):
        for i in range(gx):
            ii, jj = min(i * step, nx - 1), min(j * step, ny - 1)
            x = X0 + ii / (nx - 1) * W
            y = Y0 - jj / (ny - 1) * D             # nord = +Y Blender = -Z Three.js
            z = (Z[jj * nx + ii] - zmin) * EXAG / 1000
            verts.append(bm.verts.new((x, y, z)))
    def V(i, j): return verts[j * gx + i]
    def U(v): return ((v.co.x - X0) / W, 1 - (Y0 - v.co.y) / D)
    for j in range(gy - 1):
        for i in range(gx - 1):
            f = bm.faces.new((V(i, j + 1), V(i + 1, j + 1), V(i + 1, j), V(i, j)))
            for l in f.loops: l[uv].uv = U(l.vert)
    top = len(bm.faces)
    # socle : quatre flancs et un fond
    ring = [V(i, 0) for i in range(gx)] + [V(gx - 1, j) for j in range(1, gy)] + \
           [V(i, gy - 1) for i in range(gx - 2, -1, -1)] + [V(0, j) for j in range(gy - 2, 0, -1)]
    low = [bm.verts.new((v.co.x, v.co.y, -BASE)) for v in ring]
    n = len(ring)
    for k in range(n):
        a, b = ring[k], ring[(k + 1) % n]; c, d = low[(k + 1) % n], low[k]
        f = bm.faces.new((b, a, d, c))
        for l in f.loops: l[uv].uv = (0, 0)
    bm.faces.new(low[::-1])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); scene.collection.objects.link(ob)
    for p in me.polygons:
        p.use_smooth = p.index < top
        p.material_index = 0 if p.index < top else 1
    return ob

terrain = build(1, "relief")

# matériaux : photo aérienne sur le dessus, terre sur les flancs
ortho = bpy.data.images.load(ORTHO_PATH)
m_top = bpy.data.materials.new("sol"); m_top.use_nodes = True
nt = m_top.node_tree; bsdf = nt.nodes["Principled BSDF"]
tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = ortho; tex.interpolation = "Cubic"
nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
bsdf.inputs["Roughness"].default_value = 0.95
m_side = bpy.data.materials.new("socle"); m_side.use_nodes = True
m_side.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.20, 0.15, 0.11, 1)
terrain.data.materials.append(m_top); terrain.data.materials.append(m_side)

# lumière : ciel doux + soleil bas du sud-sud-ouest, ombres douces
world = bpy.data.worlds.new("ciel"); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (0.55, 0.68, 0.85, 1); bg.inputs["Strength"].default_value = 0.9
sun = bpy.data.lights.new("soleil", "SUN"); sun.energy = 3.2; sun.angle = math.radians(4)
so = bpy.data.objects.new("soleil", sun); scene.collection.objects.link(so)
so.rotation_euler = (math.radians(58), 0, math.radians(200))

# cuisson de l'éclairage (diffus direct + indirect, avec la couleur de la photo)
scene.render.engine = "CYCLES"; scene.cycles.device = "CPU"
scene.cycles.samples = 48; scene.cycles.use_denoising = False
BW = 2048; BH = int(round(BW * D / W / 8)) * 8
baked = bpy.data.images.new("cuit", BW, BH)
bake_node = nt.nodes.new("ShaderNodeTexImage"); bake_node.image = baked; nt.nodes.active = bake_node
# les flancs ne sont pas cuits sur cette image : on cuit uniquement le dessus
bpy.context.view_layer.objects.active = terrain; terrain.select_set(True)
scene.render.bake.use_pass_direct = True; scene.render.bake.use_pass_indirect = True; scene.render.bake.use_pass_color = True
scene.render.bake.margin = 4
m_side.use_nodes = True
side_node = m_side.node_tree.nodes.new("ShaderNodeTexImage"); side_node.image = baked; m_side.node_tree.nodes.active = side_node
bpy.ops.object.bake(type="DIFFUSE")
baked.filepath_raw = os.path.join(OUT, PREFIX + "-cuit.png"); baked.file_format = "PNG"; baked.save()

# matériaux finaux, non éclairés (l'éclairage est dans la texture)
scene.render.image_settings.file_format = "JPEG"
def save_jpeg(w, h, path, q):
    baked.scale(w, h); scene.render.image_settings.quality = q
    baked.save_render(path, scene=scene)
    return bpy.data.images.load(path)
img_big = save_jpeg(BW, BH, os.path.join(OUT, PREFIX + "-sol-2048.jpg"), 82)
img_small = save_jpeg(BW // 2, BH // 2, os.path.join(OUT, PREFIX + "-sol-1024.jpg"), 78)

def unlit(mat, image=None, color=None):
    mat.node_tree.nodes.clear()
    out = mat.node_tree.nodes.new("ShaderNodeOutputMaterial")
    em = mat.node_tree.nodes.new("ShaderNodeEmission")
    if image:
        t = mat.node_tree.nodes.new("ShaderNodeTexImage"); t.image = image
        mat.node_tree.links.new(t.outputs["Color"], em.inputs["Color"])
    else:
        em.inputs["Color"].default_value = color
    mat.node_tree.links.new(em.outputs["Emission"], out.inputs["Surface"])

def export(ob, path):
    for o in scene.objects: o.select_set(o == ob)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_lights=False,
        export_image_format="AUTO", export_normals=False, export_tangents=False,
        export_materials="EXPORT", export_yup=True, export_apply=True)

unlit(m_top, img_big); unlit(m_side, color=(0.07, 0.055, 0.045, 1))
export(terrain, os.path.join(OUT, PREFIX + "-bureau.glb"))
# version mobile : maillage deux fois moins fin, texture 1024
small = build(2, "relief_mobile")
m_top2 = m_top.copy(); m_top2.name = "sol_mobile"
small.data.materials.append(m_top2); small.data.materials.append(m_side)
unlit(m_top2, img_small)
export(small, os.path.join(OUT, PREFIX + "-mobile.glb"))
print("OK", W, D)
