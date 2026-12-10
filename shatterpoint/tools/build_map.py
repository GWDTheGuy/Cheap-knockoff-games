# Builds the Palace map GLBs and the dungeon kit GLB from _maps.json.
# blender -b --factory-startup --disable-autoexec --python build_map.py -- <maps.json> <outdir>
# Game coords: x right, y up, z = grid row (down the page). Blender: (x, -z, y); the glTF exporter turns it back into y-up.
import bpy, bmesh, json, math, os, sys

args = sys.argv[sys.argv.index('--') + 1:]
SPEC = json.load(open(args[0], encoding='utf-8'))
OUT = args[1]
CELL, WALL_H = SPEC['cell'], SPEC['wallH']


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def hex_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


MATS = {}


def mat(name, color, emit=None, rough=.8):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    r, g, bl = hex_rgb(color)
    b.inputs['Base Color'].default_value = (r ** 2.2, g ** 2.2, bl ** 2.2, 1)  # sRGB -> linear
    b.inputs['Roughness'].default_value = rough
    if emit:
        er, eg, eb = hex_rgb(emit)
        b.inputs['Emission Color'].default_value = (er ** 2.2, eg ** 2.2, eb ** 2.2, 1)
        b.inputs['Emission Strength'].default_value = 1.0
    MATS[name] = m
    return m


class Builder:
    """Collects faces for one object; materials by name."""

    def __init__(self, name):
        self.name, self.bm, self.mats = name, bmesh.new(), []
        self.uv = self.bm.loops.layers.uv.new('UVMap')

    def mi(self, m):
        if m not in self.mats:
            self.mats.append(m)
        return self.mats.index(m)

    def quad(self, pts, m, uv=((0, 0), (1, 0), (1, 1), (0, 1))):
        vs = [self.bm.verts.new((x, -z, y)) for (x, y, z) in pts]
        f = self.bm.faces.new(vs)
        f.material_index = self.mi(m)
        for loop, t in zip(f.loops, uv):
            loop[self.uv].uv = t
        return f

    def box(self, cx, cz, y0, sx, sz, h, m, rot=0.0):
        c, s = math.cos(rot), math.sin(rot)
        def P(dx, dz, y):
            return (cx + dx * c - dz * s, y, cz + dx * s + dz * c)
        hx, hz, y1 = sx / 2, sz / 2, y0 + h
        b = [P(-hx, -hz, y0), P(hx, -hz, y0), P(hx, hz, y0), P(-hx, hz, y0)]
        t = [P(-hx, -hz, y1), P(hx, -hz, y1), P(hx, hz, y1), P(-hx, hz, y1)]
        uw, uh = max(sx, sz) / 2, h / 2
        self.quad([t[0], t[3], t[2], t[1]], m)            # top (+y)
        self.quad([b[0], b[1], b[2], b[3]], m)            # bottom
        for i in range(4):
            j = (i + 1) % 4
            self.quad([b[i], b[j], t[j], t[i]], m, ((0, 0), (uw, 0), (uw, uh), (0, uh)))

    def cyl(self, cx, cz, y0, r0, r1, h, m, n=12):
        bot = [self.bm.verts.new((cx + math.cos(a) * r0, -(cz + math.sin(a) * r0), y0)) for a in [i / n * 6.2832 for i in range(n)]]
        top = [self.bm.verts.new((cx + math.cos(a) * r1, -(cz + math.sin(a) * r1), y0 + h)) for a in [i / n * 6.2832 for i in range(n)]]
        k = self.mi(m)
        for i in range(n):
            j = (i + 1) % n
            f = self.bm.faces.new([bot[i], bot[j], top[j], top[i]]); f.material_index = k
        f = self.bm.faces.new(top); f.material_index = k
        f = self.bm.faces.new(list(reversed(bot))); f.material_index = k

    def ring(self, cx, cy, cz, r0, r1, depth, m, axis='z', n=16, teeth=8):
        # a gear: annulus prism standing on a wall (faces +/- along axis)
        k = self.mi(m)
        def P(u, v, w):
            if axis == 'z':
                return (cx + u, cy + v, cz + w)
            return (cx + w, cy + v, cz + u)
        def V(p):
            return self.bm.verts.new((p[0], -p[2], p[1]))
        rings = []
        for w in (-depth / 2, depth / 2):
            o = [V(P(math.cos(a) * r1, math.sin(a) * r1, w)) for a in [i / n * 6.2832 for i in range(n)]]
            i_ = [V(P(math.cos(a) * r0, math.sin(a) * r0, w)) for a in [i / n * 6.2832 for i in range(n)]]
            rings.append((o, i_))
        (o0, i0), (o1, i1) = rings
        for a in range(n):
            b = (a + 1) % n
            for quad in ([o0[a], o0[b], i0[b], i0[a]], [o1[a], i1[a], i1[b], o1[b]], [o0[a], o1[a], o1[b], o0[b]], [i0[a], i0[b], i1[b], i1[a]]):
                f = self.bm.faces.new(quad); f.material_index = k
        for t in range(teeth):
            a = t / teeth * 6.2832
            tx, ty = math.cos(a) * (r1 + .12), math.sin(a) * (r1 + .12)
            if axis == 'z':
                self.box(cx + tx, cz, cy + ty - .1, .22, depth, .22, m)
            else:
                self.box(cx, cz + tx, cy + ty - .1, depth, .22, .22, m)

    def done(self, recalc=True, parent=None):
        if recalc:
            bmesh.ops.recalc_face_normals(self.bm, faces=self.bm.faces)
        me = bpy.data.meshes.new(self.name)
        self.bm.to_mesh(me)
        self.bm.free()
        for m in self.mats:
            me.materials.append(m)
        ob = bpy.data.objects.new(self.name, me)
        bpy.context.scene.collection.objects.link(ob)
        if parent:
            ob.parent = parent
        return ob


def cell_center(x, y):
    return x * CELL + CELL / 2, y * CELL + CELL / 2


def build_palace(M):
    reset()
    MATS.clear()
    T = M['theme']
    g, zones, style = M['grid'], M['zones'], M['id']
    H, W = len(g), len(g[0])
    at = lambda x, y: g[y][x] if 0 <= y < H and 0 <= x < W else '#'
    zone_at = lambda x, y: next((z for z in zones if z['x0'] <= x <= z['x1'] and z['y0'] <= y <= z['y1']), None)
    mf, mf2, ms = mat('m_floor', T['floor']), mat('m_floor2', T['floor2']), mat('m_safe', T['safe'])
    mw, mt, ma = mat('m_wall', T['wall']), mat('m_trim', T['trim'], rough=.4), mat('m_accent', T['accent'])
    mc, mg = mat('m_cover', T['cover']), mat('m_glow', T['accent'], emit=T['accent'])
    mg2 = mat('m_glow2', T['trim'], emit=T['trim'])
    dark = mat('m_dark', '#151515')
    # ---- floors
    F = Builder('floor')
    for y in range(H):
        for x in range(W):
            c = at(x, y)
            if c == '#':
                continue
            z = zone_at(x, y)
            m = ms if c in 'Hh' else (mf2 if (z and z.get('marble')) or c == ',' else mf)
            x0, z0 = x * CELL, y * CELL
            F.quad([(x0, 0, z0), (x0, 0, z0 + CELL), (x0 + CELL, 0, z0 + CELL), (x0 + CELL, 0, z0)], m)
    F.done(recalc=False)
    # ---- walls (only those that face a walkable cell), with baseboard and crown trim
    Wb, D = Builder('walls'), Builder('decor')
    n_wall = 0
    for y in range(H):
        for x in range(W):
            if at(x, y) != '#':
                continue
            nb = [(dx, dy) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if at(x + dx, y + dy) != '#']
            diag = any(at(x + dx, y + dy) != '#' for dx in (-1, 0, 1) for dy in (-1, 0, 1))
            if not diag:
                continue
            n_wall += 1
            cx, cz = cell_center(x, y)
            Wb.box(cx, cz, 0, CELL, CELL, WALL_H, mw)
            for dx, dy in nb:
                fx, fz = cx + dx * (CELL / 2 + .04), cz + dy * (CELL / 2 + .04)
                sx, sz = (.1, CELL) if dx else (CELL, .1)
                Wb.box(fx, fz, 0, sx, sz, .35, mt)                      # baseboard
                Wb.box(fx, fz, WALL_H - .3, sx, sz, .3, mt)             # crown
                ix, iz = cx + dx * (CELL / 2 + .07), cz + dy * (CELL / 2 + .07)
                if (x + y) % 3 == 0:
                    if style == 'academy':      # house banners
                        D.box(ix, iz, 1.6, .04 if dx else 1.1, 1.1 if dx else .04, 2.4, mt if (x // 3) % 2 else ma)
                        D.box(ix, iz, 3.9, .06 if dx else 1.3, 1.3 if dx else .06, .12, dark)
                    elif style == 'town':       # lit windows above, a shop sign below
                        D.box(ix, iz, 2.6, .05 if dx else 1.5, 1.5 if dx else .05, 1.5, dark)
                        gx, gz = cx + dx * (CELL / 2 + .14), cz + dy * (CELL / 2 + .14)
                        D.box(gx, gz, 2.7, .04 if dx else 1.3, 1.3 if dx else .04, 1.3, mg)
                        D.box(cx + dx * (CELL / 2 + .19), cz + dy * (CELL / 2 + .19), 3.32, .05 if dx else 1.4, 1.4 if dx else .05, .07, dark)
                        if (x * 5 + y) % 4 == 0:
                            D.box(gx, gz, 1.5, .04 if dx else 1.6, 1.6 if dx else .04, .45, mg2)
                    elif style == 'casino':     # neon strips
                        D.box(ix, iz, 2.9, .05 if dx else CELL * .9, CELL * .9 if dx else .05, .12, mg2)
                        D.box(ix, iz, 3.3, .05 if dx else CELL * .9, CELL * .9 if dx else .05, .08, mg)
                    else:                       # cathedral: stained windows and gears
                        D.box(ix, iz, 1.4, .04 if dx else 1.0, 1.0 if dx else .04, 2.8, mg)
                        D.box(ix, iz, 4.2, .05 if dx else .5, .5 if dx else .05, .5, mg)
                elif style == 'cathedral' and (x + y) % 3 == 1:
                    D.ring(ix, 3.2, iz, .35, .7, .12, mt, axis='x' if dx else 'z')
    Wb.done()
    D.done()
    # ---- doorways: a gap with walls on both sides
    n = 0
    for y in range(H):
        for x in range(W):
            c = at(x, y)
            if c == '#':
                continue
            ew = at(x - 1, y) == '#' and at(x + 1, y) == '#'
            ns = at(x, y - 1) == '#' and at(x, y + 1) == '#'
            if not (ew or ns) or (ew and ns):
                continue
            cx, cz = cell_center(x, y)
            B = Builder('door_%d' % n); n += 1
            if ew:   # passage runs north-south: posts on east/west edges
                for s in (-1, 1):
                    B.box(cx + s * (CELL / 2 - .15), cz, 0, .3, .5, WALL_H - .3, mt)
                B.box(cx, cz, 3.6, CELL, .5, .35, mt)
            else:
                for s in (-1, 1):
                    B.box(cx, cz + s * (CELL / 2 - .15), 0, .5, .3, WALL_H - .3, mt)
                B.box(cx, cz, 3.6, .5, CELL, .35, mt)
            B.done()
    # ---- cover and props
    k = 0
    for y in range(H):
        for x in range(W):
            c = at(x, y)
            cx, cz = cell_center(x, y)
            if c == 'o':
                B = Builder('cover_o_%d' % k); k += 1
                if style == 'town':        # street lamp
                    B.cyl(cx, cz, 0, .32, .28, .35, dark, 10); B.cyl(cx, cz, .35, .1, .08, 3.4, dark, 8)
                    B.box(cx, cz, 3.75, .5, .5, .55, mg); B.box(cx, cz, 4.3, .64, .64, .12, dark)
                elif style == 'casino':
                    B.box(cx, cz, 0, 1.2, 1.2, WALL_H, mc); B.box(cx, cz, 1.0, 1.26, 1.26, .12, mg); B.box(cx, cz, 3.0, 1.26, 1.26, .12, mg2)
                else:
                    B.cyl(cx, cz, 0, .62, .52, WALL_H, mat('m_pillar', '#e8dcc4' if style == 'academy' else '#8a8478'), 14)
                    B.box(cx, cz, 0, 1.5, 1.5, .3, mt); B.box(cx, cz, WALL_H - .3, 1.5, 1.5, .3, mt)
                B.done()
            elif c == 'x':
                B = Builder('cover_x_%d' % k); k += 1
                r = ((x * 7 + y) % 3) * .4
                if style == 'town':        # table or desk with a box on it
                    B.box(cx, cz, .72, 1.6, 1.0, .1, mc, r)
                    for lx, lz in ((-.7, -.4), (.7, -.4), (-.7, .4), (.7, .4)):
                        B.box(cx + lx, cz + lz, 0, .1, .1, .72, dark)
                    B.box(cx + .3, cz, .82, .5, .4, .35, mt, r)
                elif style == 'academy':     # stacked lockers / bookcases
                    B.box(cx, cz, 0, 1.5, .9, 1.8, mc, r); B.box(cx, cz, 1.8, 1.6, 1.0, .12, mt, r)
                    for i in range(3):
                        B.box(cx, cz, .3 + i * .5, 1.52, .92, .06, dark, r)
                elif style == 'casino':    # slot machine
                    B.box(cx, cz, 0, 1.2, 1.0, 1.9, mc, r); B.box(cx, cz, 1.0, 1.0, 1.04, .55, mg, r); B.box(cx, cz, 1.9, 1.26, 1.06, .18, mg2, r)
                elif style in ('track',):  # dungeon kit handled elsewhere
                    pass
                else:                      # stone block with a small gear
                    B.box(cx, cz, 0, 1.5, 1.5, 1.6, mc, r); B.box(cx, cz, 1.6, 1.7, 1.7, .15, mt, r)
                B.done()
            elif c == 's':
                B = Builder('cover_s_%d' % k); k += 1
                rot = 0 if (x + y) % 2 else math.pi
                if style == 'cathedral':   # pew
                    B.box(cx, cz, .4, 2.8, .7, .12, mc); B.box(cx, cz - .3, .4, 2.8, .12, 1.0, mc); B.box(cx - 1.35, cz, 0, .12, .7, .9, mc); B.box(cx + 1.35, cz, 0, .12, .7, .9, mc)
                else:                      # bench / velvet couch
                    B.box(cx, cz, 0, 2.6, 1.1, .55, mc, rot); B.box(cx, cz, .55, 2.6, .3, .9, mc, rot)
                    B.box(cx, cz, .55, 2.6, 1.1, .08, mt, rot)
                B.done()
            elif c == 'E':
                # entrance: a short stair up to a sealed portal, against the nearest wall
                for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                    if at(x + dx, y + dy) == '#':
                        B = Builder('stair_entrance')
                        for i in range(3):
                            off = CELL / 2 - .3 - i * .45
                            if dx:
                                B.box(cx + dx * off, cz, 0, .45, 2.4, .2 * (i + 1), mt)
                            else:
                                B.box(cx, cz + dy * off, 0, 2.4, .45, .2 * (i + 1), mt)
                        if dx:
                            B.box(cx + dx * (CELL / 2 - .05), cz, .6, .08, 1.8, 2.6, mg)
                        else:
                            B.box(cx, cz + dy * (CELL / 2 - .05), .6, 1.8, .08, 2.6, mg)
                        B.done()
                        break
            elif c == 'B':
                B = Builder('throne')
                B.box(cx, cz, 0, CELL * 2.2, CELL * 2.2, .25, mt)        # dais
                B.box(cx, cz - 1.9, .25, 2.2, 1.0, 1.0, mc); B.box(cx, cz - 2.3, .25, 2.2, .3, 3.2, ma); B.box(cx, cz - 2.3, 3.45, 2.6, .35, .4, mg)
                B.done()
    print('palace', M['id'], 'walls', n_wall, 'doors', n, 'covers', k)
    export(os.path.join(OUT, M['glb']))


KIT = {
    'track': dict(wall='#2a2224', floor='#2b2b30', trim='#e60012', accent='#ffe600', cover='#4a3a2a'),
    'spire': dict(wall='#141a33', floor='#1a2240', trim='#6fe0ff', accent='#b98cff', cover='#202a50'),
}


def build_kit():
    reset()
    MATS.clear()
    for style, C in KIT.items():
        mw, mf, mt = mat('m_wall_' + style, C['wall']), mat('m_floor_' + style, C['floor']), mat('m_trim_' + style, C['trim'], rough=.4)
        mc, mg = mat('m_cover_' + style, C['cover']), mat('m_glow_' + style, C['accent'], emit=C['accent'])
        # each piece is centred on its cell at the origin
        B = Builder('kit_floor_' + style)
        h = CELL / 2
        B.quad([(-h, 0, -h), (-h, 0, h), (h, 0, h), (h, 0, -h)], mf)
        if style == 'track':
            B.box(0, -h + .15, .005, CELL, .12, .01, mat('m_line_track', '#ffe600'))
        else:
            B.box(0, 0, .005, .9, .9, .01, mg)
        B.done(recalc=False)
        B = Builder('kit_wall_' + style)
        B.box(0, 0, 0, CELL, CELL, WALL_H, mw)
        if style == 'track':
            for yy in (1.2, 2.6, 4.0):
                B.box(0, 0, yy, CELL + .08, CELL + .08, .1, mat('m_brick_track', '#3a2c2e'))
            B.box(0, 0, 0, CELL + .1, CELL + .1, .3, mt)
        else:
            B.box(0, 0, 0, CELL + .1, CELL + .1, .3, mt); B.box(0, 0, WALL_H - .25, CELL + .1, CELL + .1, .25, mt)
            B.box(0, 0, 2.2, CELL + .06, CELL + .06, .12, mg)
        B.done()
        B = Builder('kit_cover_' + style)
        if style == 'track':   # oil drums and a crate
            B.cyl(-.35, -.3, 0, .38, .38, 1.2, mc, 10); B.cyl(.4, -.25, 0, .38, .38, 1.2, mt, 10); B.box(0, .35, 0, 1.4, .8, 1.5, mc)
        else:                  # a broken clock face block
            B.box(0, 0, 0, 1.5, 1.5, 1.6, mc); B.ring(0, 1.9, 0, .25, .55, .12, mg, axis='z')
        B.done()
        B = Builder('kit_pillar_' + style)
        B.cyl(0, 0, 0, .55, .5, WALL_H, mw, 10); B.box(0, 0, 0, 1.3, 1.3, .3, mt)
        B.done()
    B = Builder('stair_kit')   # stairs up to the next floor, centred on its cell, rising toward -z
    for i in range(6):
        B.box(0, 1.5 - i * .55, 0, 2.6, .55, .3 * (i + 1), MATS['m_trim_track'] if False else mat('m_stair', '#c9a23a'))
    B.box(0, -1.6, 0, 3.0, .3, 3.4, mat('m_stair_glow', '#ffe600', emit='#ffe600'))
    B.done()
    print('kit built')
    export(os.path.join(OUT, 'kit.glb'))


def export(path):
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_apply=True, export_animations=False, export_yup=True, export_materials='EXPORT')
    print('EXPORTED', path, os.path.getsize(path))


for M in SPEC['palaces']:
    build_palace(M)
build_kit()
