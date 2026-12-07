# Renders the game's UI emblems (Palace crests, dungeon crests, the crew's mask) as transparent PNGs.
# blender -b --factory-startup --disable-autoexec --python build_emblems.py -- <out dir> [size]
import bpy, math, os, sys
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:]
OUT = os.path.abspath(args[0])
SIZE = int(args[1]) if len(args) > 1 else 320
os.makedirs(OUT, exist_ok=True)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = 48
    sc.cycles.use_denoising = False
    sc.render.film_transparent = True
    sc.render.resolution_x = sc.render.resolution_y = SIZE
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (.35, .33, .38, 1)
    w.node_tree.nodes['Background'].inputs[1].default_value = .3
    cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = 2.55
    co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
    co.location = (0, 0, 10)
    for name, loc, en, size in (('key', (-3, 4, 6), 900, 3), ('rim', (4, -3, 3), 500, 2)):
        L = bpy.data.lights.new(name, 'AREA'); L.energy = en; L.size = size
        o = bpy.data.objects.new(name, L); sc.collection.objects.link(o); o.location = loc
        o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return sc


def mat(name, col, metal=0., rough=.45, emit=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if emit:
        b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit
    return m


GOLD = None


def shape(name, loops, depth, z, material, bevel=.018, root=None):
    """extrude 2D loops (first = outline, the rest = holes) into a solid"""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    cu.extrude = depth; cu.bevel_depth = bevel; cu.bevel_resolution = 2
    for pts in loops:
        sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
        for p, (x, y) in zip(sp.points, pts):
            p.co = (x, y, 0, 1)
        sp.use_cyclic_u = True
    o = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(o)
    o.location.z = z; o.data.materials.append(material)
    if root:
        o.parent = root
    return o


def ellipse(cx, cy, rx, ry, n=40, rot=0.):
    c, s = math.cos(rot), math.sin(rot)
    out = []
    for i in range(n):
        t = 2 * math.pi * i / n; x, y = rx * math.cos(t), ry * math.sin(t)
        out.append((cx + x * c - y * s, cy + x * s + y * c))
    return out


def shield(w=.82, h=.95):
    pts = [(-w, h), (-w * .35, h * .9), (0, h * 1.02), (w * .35, h * .9), (w, h)]
    for i in range(1, 21):
        t = i / 20
        pts.append((w * (1 - t ** 1.6), h * .15 - (h * 1.2) * t ** 1.1 * (0.6 + .4 * t)))
    for p in reversed(pts[5:-1]):
        pts.append((-p[0], p[1]))
    return pts


def scale(pts, k, dx=0., dy=0.):
    return [(x * k + dx, y * k + dy) for x, y in pts]


def crest(sc, field, symbol_loops_list):
    root = bpy.data.objects.new('root', None); sc.collection.objects.link(root)
    gold = mat('gold', (1., .72, .22), metal=1., rough=.28)
    shape('rim', [scale(shield(), 1.09, 0, -.02)], .05, -.06, gold, root=root)
    shape('field', [shield()], .06, 0, mat('field', field, rough=.55), root=root)
    for loops in symbol_loops_list:
        shape('sym', loops, .05, .1, gold, bevel=.012, root=root)
    root.rotation_euler = (math.radians(-14), math.radians(16), 0)
    return root


def render(name):
    p = os.path.join(OUT, name + '.png')
    bpy.context.scene.render.filepath = p
    bpy.ops.render.render(write_still=True)
    print('RENDERED', p, os.path.getsize(p))


# --- symbols -----------------------------------------------------------------
def mortarboard():
    board = [(-.55, .2), (0, .45), (.55, .2), (0, -.05)]
    cap = [(-.32, .12), (.32, .12), (.3, -.25), (0, -.33), (-.3, -.25)]
    tassel = [(.42, .22), (.47, .22), (.47, -.28), (.52, -.42), (.37, -.42), (.42, -.28)]
    return [[cap], [board], [tassel]]


def spade():
    pts = []
    for i in range(60):
        t = 2 * math.pi * i / 60
        x = 16 * math.sin(t) ** 3; y = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((x * .034, -y * .034 + .12))
    stem = [(-.06, -.2), (.06, -.2), (.2, -.55), (-.2, -.55)]
    return [[pts], [stem]]


def gear(teeth=10, r1=.56, r2=.44, hole=.2):
    pts = []
    for i in range(teeth * 4):
        a = 2 * math.pi * i / (teeth * 4)
        pts.append(((r1 if i % 4 in (1, 2) else r2) * math.cos(a), (r1 if i % 4 in (1, 2) else r2) * math.sin(a) + .02))
    hands = [(-.03, .02), (.03, .02), (.03, .36), (-.03, .36)]
    hand2 = [(0, -.02), (.27, .14), (.24, .19), (-.03, .03)]
    return [[pts, ellipse(0, .02, .34, .34)], [hands], [hand2], [ellipse(0, .02, .06, .06, 16)]]


def arch():
    outer = [(-.55, -.5), (-.55, .1)] + [(.55 * math.cos(math.pi - math.pi * i / 20), .1 + .5 * math.sin(math.pi * i / 20)) for i in range(1, 20)] + [(.55, .1), (.55, -.5)]
    inner = [(-.38, -.5), (-.38, .1)] + [(.38 * math.cos(math.pi - math.pi * i / 20), .1 + .34 * math.sin(math.pi * i / 20)) for i in range(1, 20)] + [(.38, .1), (.38, -.5)]
    ring = outer + list(reversed(inner))
    sleepers = [[(-.34 + .0 * k, -.4 + .12 * k), (.34, -.4 + .12 * k), (.3 - .04 * k, -.35 + .12 * k), (-.3 + .04 * k, -.35 + .12 * k)] for k in range(3)]
    return [[ring]] + [[s] for s in sleepers] + [[[(-.24, -.5), (-.18, -.5), (-.05, 0), (-.08, 0)]], [[(.18, -.5), (.24, -.5), (.08, 0), (.05, 0)]]]


def tower():
    body = [(-.36, -.58), (.36, -.58), (.26, -.1), (.2, .2), (.12, .32), (0, .66), (-.12, .32), (-.2, .2), (-.26, -.1)]
    door = ellipse(0, -.42, .09, .14, 20)
    win = ellipse(0, .08, .05, .08, 16)
    return [[body, door, win]]


def lantern():
    body = [(-.3, -.45), (.3, -.45), (.36, .25), (-.36, .25)]
    window = [(-.18, -.3), (.18, -.3), (.21, .13), (-.21, .13)]
    cap = [(-.44, .25), (.44, .25), (.2, .46), (-.2, .46)]
    base = [(-.4, -.58), (.4, -.58), (.3, -.45), (-.3, -.45)]
    return [[body, window], [cap], [ellipse(0, .58, .14, .14, 20), ellipse(0, .58, .07, .07, 16)], [base], [ellipse(0, -.1, .08, .14, 16)]]


def mask_loops():
    up, lo = [], []
    N = 30
    for i in range(N + 1):
        x = -1 + 2 * i / N; ax = abs(x)
        up.append((x * .95, .26 + .1 * ax ** 2 - .08 * math.exp(-(x / .16) ** 2)))
        lo.append((x * .95, -.24 + .16 * ax ** 1.5 + .2 * math.exp(-(x / .2) ** 2)))
    outline = [(-1.12, .5)] + up[1:-1] + [(1.12, .5), lo[-1]] + list(reversed(lo[1:-1])) + [lo[0]]
    eyes = [ellipse(-.45, .04, .24, .12, 30, math.radians(-12)), ellipse(.45, .04, .24, .12, 30, math.radians(12))]
    return outline, eyes


# --- build -------------------------------------------------------------------
CRESTS = {
    'academy': ((.2, .005, .012), mortarboard()),
    'casino': ((.08, .01, .14), spade()),
    'cathedral': ((.005, .07, .08), gear()),
    'undertrack': ((.025, .045, .03), arch()),
    'spire': ((.012, .025, .12), tower()),
    'town': ((.14, .05, .015), lantern()),
}
ONLY = args[2].split(',') if len(args) > 2 else None
for k, (field, sym) in CRESTS.items():
    if ONLY and k not in ONLY:
        continue
    sc = reset(); crest(sc, field, sym); render('crest_' + k)

if ONLY and 'mask' not in ONLY:
    sys.exit(0)
# the crew's mask: red domino mask on a black backing, used on the title and calling cards
sc = reset()
root = bpy.data.objects.new('root', None); sc.collection.objects.link(root)
outline, eyes = mask_loops()
shape('back', [scale(outline, 1.06, 0, -.01)], .04, -.05, mat('black', (.02, .02, .025), rough=.3), root=root)
shape('mask', [outline] + eyes, .09, 0, mat('red', (.42, .0, .008), rough=.25), bevel=.03, root=root)
for e, d in zip(eyes, (-1, 1)):
    shape('glow', [scale(e, .55, -.45 * .45 * d * -1, .02)], .01, 0., mat('eye', (1., .85, .2), emit=6), root=root)
root.rotation_euler = (math.radians(-18), math.radians(-12), math.radians(-6))
bpy.data.objects['cam'].data.ortho_scale = 2.5
render('mask')
