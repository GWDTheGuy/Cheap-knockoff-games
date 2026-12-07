# Three rigged Shadow families, one per Palace, built from primitives with rigid skinning.
# blender -b --factory-startup --disable-autoexec --python build_shadows.py -- <out dir>
# Faces -Y in Blender (= +Z in three.js). Clips: Idle Walk Run Melee_Attack Cast Take_Damage Downed Victory
import bpy, bmesh, math, os, sys
from mathutils import Matrix, Vector

OUT = sys.argv[sys.argv.index('--') + 1]
UP, FWD, RIGHT = Vector((0, 0, 1)), Vector((0, -1, 0)), Vector((-1, 0, 0))
BONES = [  # name, head, tail, parent
    ('Root', (0, 0, 0), (0, 0, .2), None),
    ('Hips', (0, 0, .95), (0, 0, 1.12), 'Root'),
    ('Torso', (0, 0, 1.12), (0, 0, 1.5), 'Hips'),
    ('Head', (0, 0, 1.55), (0, 0, 1.95), 'Torso'),
    ('UpperArm.L', (.3, 0, 1.45), (.3, 0, 1.12), 'Torso'), ('LowerArm.L', (.3, 0, 1.12), (.3, 0, .8), 'UpperArm.L'),
    ('UpperArm.R', (-.3, 0, 1.45), (-.3, 0, 1.12), 'Torso'), ('LowerArm.R', (-.3, 0, 1.12), (-.3, 0, .8), 'UpperArm.R'),
    ('UpperLeg.L', (.13, 0, .95), (.13, 0, .5), 'Hips'), ('LowerLeg.L', (.13, 0, .5), (.13, 0, .06), 'UpperLeg.L'),
    ('UpperLeg.R', (-.13, 0, .95), (-.13, 0, .5), 'Hips'), ('LowerLeg.R', (-.13, 0, .5), (-.13, 0, .06), 'UpperLeg.R'),
]


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_armature():
    ad = bpy.data.armatures.new('ShadowRig')
    arm = bpy.data.objects.new('ShadowArmature', ad)
    bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode='EDIT')
    eb = {}
    for n, h, t, p in BONES:
        b = ad.edit_bones.new(n); b.head, b.tail = h, t; b.roll = 0
        if p:
            b.parent = eb[p]; b.use_connect = False
        eb[n] = b
    bpy.ops.object.mode_set(mode='POSE')
    for pb in arm.pose.bones:
        pb.rotation_mode = 'QUATERNION'
    return arm


def rot(arm, name, axis, deg):
    pb = arm.pose.bones[name]; M = pb.matrix.copy(); h = M.to_translation()
    pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, axis) @ Matrix.Translation(-h) @ M
    bpy.context.view_layer.update()


def move(arm, name, v):
    pb = arm.pose.bones[name]; pb.matrix = Matrix.Translation(v) @ pb.matrix; bpy.context.view_layer.update()


def swing(arm, name, deg):  # + = forward, about the character's right axis
    rot(arm, name, RIGHT, deg)


def rest(arm):
    for pb in arm.pose.bones:
        pb.location = (0, 0, 0); pb.rotation_quaternion = (1, 0, 0, 0); pb.scale = (1, 1, 1)
    bpy.context.view_layer.update()


def key(arm, f):
    for pb in arm.pose.bones:
        pb.keyframe_insert('location', frame=f); pb.keyframe_insert('rotation_quaternion', frame=f)


def clip(arm, name, frames):
    a = bpy.data.actions.new(name); arm.animation_data_create(); arm.animation_data.action = a
    for f, pose in frames:
        rest(arm); pose(); key(arm, f)
    t = arm.animation_data.nla_tracks.new(); t.name = name; t.strips.new(name, 0, a)
    arm.animation_data.action = None
    return a


def author(arm):
    A = arm
    def arms_out(d=12):
        rot(A, 'UpperArm.L', FWD, d); rot(A, 'UpperArm.R', FWD, -d)
    def idle(k):
        return lambda: (arms_out(10 + 3 * k), rot(A, 'Torso', RIGHT, 3 * k), rot(A, 'Head', UP, 6 * k), move(A, 'Hips', UP * (-.02 * abs(k))))
    clip(A, 'Idle', [(0, idle(0)), (12, idle(1)), (24, idle(0)), (36, idle(-1)), (48, idle(0))])
    def gait(k, legs, armsw, lean, bob):
        def p():
            swing(A, 'Hips', lean * .3); swing(A, 'Torso', -lean); move(A, 'Hips', UP * bob)
            swing(A, 'UpperLeg.L', legs * k); swing(A, 'UpperLeg.R', -legs * k)
            swing(A, 'LowerLeg.L', -legs * .9 * max(0, -k)); swing(A, 'LowerLeg.R', -legs * .9 * max(0, k))
            arms_out(8); swing(A, 'UpperArm.L', -armsw * k); swing(A, 'UpperArm.R', armsw * k)
            swing(A, 'LowerArm.L', armsw * .6); swing(A, 'LowerArm.R', armsw * .6)
        return p
    clip(A, 'Walk', [(0, gait(1, 26, 22, 4, 0)), (8, gait(0, 26, 22, 4, .04)), (16, gait(-1, 26, 22, 4, 0)), (24, gait(0, 26, 22, 4, .04)), (32, gait(1, 26, 22, 4, 0))])
    clip(A, 'Run', [(0, gait(1, 42, 40, 12, 0)), (5, gait(0, 42, 40, 12, .08)), (10, gait(-1, 42, 40, 12, 0)), (15, gait(0, 42, 40, 12, .08)), (20, gait(1, 42, 40, 12, 0))])
    def wind():
        rot(A, 'Torso', UP, -25); swing(A, 'UpperArm.R', -70); swing(A, 'LowerArm.R', 40); arms_out(10); swing(A, 'UpperLeg.R', -10)
    def strike():
        rot(A, 'Torso', UP, 30); swing(A, 'Torso', -15); swing(A, 'UpperArm.R', 115); swing(A, 'LowerArm.R', 10); arms_out(10); swing(A, 'UpperLeg.L', 18)
    clip(A, 'Melee_Attack', [(0, idle(0)), (6, wind), (10, strike), (14, strike), (22, idle(0))])
    def cast(k):
        return lambda: (swing(A, 'Torso', 12 * k), swing(A, 'Head', 15 * k), swing(A, 'UpperArm.L', 125 * k), swing(A, 'UpperArm.R', 125 * k), arms_out(18 * k), move(A, 'Hips', UP * .05 * k))
    clip(A, 'Cast', [(0, idle(0)), (10, cast(1)), (20, cast(1.1)), (30, idle(0))])
    def hurt():
        swing(A, 'Torso', 22); swing(A, 'Head', 18); arms_out(35); swing(A, 'UpperArm.L', -20); swing(A, 'UpperArm.R', -20); move(A, 'Hips', -FWD * .15)
    clip(A, 'Take_Damage', [(0, idle(0)), (3, hurt), (14, idle(0))])
    def fall(k):
        return lambda: (rot(A, 'Root', RIGHT, -88 * k), move(A, 'Root', UP * (.12 * k)), arms_out(10 + 50 * k), swing(A, 'Head', 10 * k))
    clip(A, 'Downed', [(0, idle(0)), (6, fall(.35)), (14, fall(1)), (24, fall(1))])
    def cheer(k):
        return lambda: (swing(A, 'UpperArm.L', 160 - 25 * k), swing(A, 'UpperArm.R', 160 - 25 * k), arms_out(15), swing(A, 'Head', 10), move(A, 'Hips', UP * .08 * (1 - k)))
    clip(A, 'Victory', [(0, cheer(1)), (10, cheer(0)), (20, cheer(1)), (30, cheer(0)), (40, cheer(1))])


# ---------------------------------------------------------------- geometry
MATS = {}
def mat(name, col, emit=False):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    c = tuple(int(col[i:i + 2], 16) / 255 for i in (1, 3, 5)); lin = tuple(v ** 2.2 for v in c) + (1,)
    b.inputs['Base Color'].default_value = lin; b.inputs['Roughness'].default_value = .6
    if emit:
        b.inputs['Emission Color'].default_value = lin; b.inputs['Emission Strength'].default_value = 2
    MATS[name] = m; return m


class Body:
    def __init__(self):
        self.bm = bmesh.new(); self.mats = []; self.dl = self.bm.verts.layers.deform.verify(); self.groups = [b[0] for b in BONES]

    def _fin(self, verts, faces, bone, m):
        if m not in self.mats:
            self.mats.append(m)
        mi, gi = self.mats.index(m), self.groups.index(bone)
        for v in verts:
            v[self.dl][gi] = 1.0
        for f in faces:
            f.material_index = mi

    def box(self, bone, c, s, m, rx=0, rz=0):
        r = bmesh.ops.create_cube(self.bm, size=1)
        M = Matrix.Translation(c) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Diagonal((s[0], s[1], s[2], 1))
        bmesh.ops.transform(self.bm, matrix=M, verts=r['verts'])
        self._fin(r['verts'], {f for v in r['verts'] for f in v.link_faces}, bone, m)

    def cyl(self, bone, c, r1, r2, h, m, n=12, axis='Z'):
        r = bmesh.ops.create_cone(self.bm, cap_ends=True, segments=n, radius1=r1, radius2=r2, depth=h)
        R = Matrix.Identity(4) if axis == 'Z' else Matrix.Rotation(math.pi / 2, 4, 'X')
        bmesh.ops.transform(self.bm, matrix=Matrix.Translation(c) @ R, verts=r['verts'])
        self._fin(r['verts'], {f for v in r['verts'] for f in v.link_faces}, bone, m)

    def ball(self, bone, c, r, m, sx=1, sy=1, sz=1):
        res = bmesh.ops.create_uvsphere(self.bm, u_segments=12, v_segments=8, radius=r)
        bmesh.ops.transform(self.bm, matrix=Matrix.Translation(c) @ Matrix.Diagonal((sx, sy, sz, 1)), verts=res['verts'])
        self._fin(res['verts'], {f for v in res['verts'] for f in v.link_faces}, bone, m)

    def limbs(self, arm_m, leg_m, hand_m, foot_m, thick=.09):
        for s, side in ((1, 'L'), (-1, 'R')):
            self.cyl('UpperArm.' + side, (.3 * s, 0, 1.29), thick, thick * .85, .34, arm_m)
            self.cyl('LowerArm.' + side, (.3 * s, 0, .97), thick * .85, thick * .75, .32, arm_m)
            self.ball('LowerArm.' + side, (.3 * s, 0, .78), thick * 1.25, hand_m)
            self.cyl('UpperLeg.' + side, (.13 * s, 0, .73), thick * 1.2, thick, .45, leg_m)
            self.cyl('LowerLeg.' + side, (.13 * s, 0, .29), thick, thick * .85, .44, leg_m)
            self.box('LowerLeg.' + side, (.13 * s, -.05, .05), (.17, .3, .1), foot_m)

    def done(self, name, arm):
        me = bpy.data.meshes.new(name); self.bm.normal_update(); self.bm.to_mesh(me); self.bm.free()
        for m in self.mats:
            me.materials.append(m)
        ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
        for g in self.groups:
            ob.vertex_groups.new(name=g)
        for p in me.polygons:
            p.use_smooth = False
        ob.parent = arm; mod = ob.modifiers.new('Armature', 'ARMATURE'); mod.object = arm
        return ob


def sentinel(B):  # Gilded Academy: a marble hall-prefect statue in a mortarboard
    marble, gold, ink, eye = mat('marble', '#e8e2d6'), mat('gold', '#c9a23a'), mat('ink', '#2a1a2a'), mat('eye', '#ff2030', True)
    B.box('Hips', (0, 0, 1.0), (.42, .26, .2), ink)
    B.box('Torso', (0, 0, 1.3), (.5, .3, .42), marble); B.box('Torso', (0, -.16, 1.33), (.16, .04, .22), gold)
    B.box('Torso', (0, 0, 1.53), (.62, .34, .08), gold)
    B.ball('Head', (0, 0, 1.73), .17, marble, 1, 1, 1.1)
    B.box('Head', (0, 0, 1.9), (.44, .44, .04), ink); B.cyl('Head', (0, 0, 1.86), .1, .12, .06, ink)
    B.box('Head', (.2, -.2, 1.84), (.02, .02, .14), gold)
    B.box('Head', (.06, -.15, 1.75), (.05, .02, .025), eye); B.box('Head', (-.06, -.15, 1.75), (.05, .02, .025), eye)
    B.limbs(marble, ink, gold, ink, .085)
    B.box('LowerArm.R', (-.3, -.05, .72), (.06, .06, .5), gold)  # pointer staff


def cardsharp(B):  # Neon Casino: a living playing card with a top hat
    card, red, black, felt, eye = mat('card', '#f4f0e6'), mat('cardred', '#d0102a'), mat('black', '#111116'), mat('felt', '#0f6a3a'), mat('neon', '#2fffd0', True)
    B.box('Hips', (0, 0, 1.0), (.36, .2, .18), black)
    B.box('Torso', (0, 0, 1.32), (.56, .08, .62), card); B.box('Torso', (0, -.045, 1.32), (.48, .01, .54), red)
    B.box('Torso', (0, -.055, 1.32), (.2, .01, .2), card, 0, .785)
    B.ball('Head', (0, 0, 1.73), .15, card); B.box('Head', (0, -.12, 1.75), (.26, .06, .07), black)
    B.box('Head', (.06, -.155, 1.75), (.05, .01, .025), eye); B.box('Head', (-.06, -.155, 1.75), (.05, .01, .025), eye)
    B.cyl('Head', (0, 0, 1.86), .22, .22, .03, black, 16); B.cyl('Head', (0, 0, 1.98), .13, .14, .22, black, 16); B.cyl('Head', (0, 0, 1.9), .145, .145, .04, felt, 16)
    B.limbs(black, black, card, red, .07)


def clockwork(B):  # Clockwork Cathedral: a brass knight with a clock-face head
    brass, iron, face, hand, eye = mat('brass', '#9a7a32'), mat('iron', '#3a3a44'), mat('face', '#efe6cc'), mat('hand', '#1a1a1a'), mat('amber', '#ffb347', True)
    B.box('Hips', (0, 0, 1.0), (.44, .3, .2), iron)
    B.cyl('Torso', (0, 0, 1.32), .27, .3, .42, brass, 14); B.cyl('Torso', (0, -.05, 1.34), .16, .16, .48, iron, 10, 'Y')
    for i in range(8):
        a = i / 8 * math.tau; B.box('Torso', (math.cos(a) * .19, -.3, 1.34 + math.sin(a) * .19), (.07, .04, .07), brass)
    B.box('Torso', (.32, 0, 1.52), (.18, .3, .1), iron); B.box('Torso', (-.32, 0, 1.52), (.18, .3, .1), iron)
    B.cyl('Head', (0, 0, 1.75), .2, .2, .1, brass, 18, 'Y'); B.cyl('Head', (0, -.055, 1.75), .17, .17, .02, face, 18, 'Y')
    B.box('Head', (0, -.07, 1.8), (.02, .01, .11), hand); B.box('Head', (.04, -.07, 1.75), (.08, .01, .02), hand)
    B.ball('Head', (0, -.072, 1.75), .022, eye)
    B.cyl('Head', (0, 0, 1.88), .03, .01, .14, brass, 8)
    B.limbs(brass, iron, iron, iron, .09)


def export(arm, body, name):
    bpy.ops.object.mode_set(mode='OBJECT')
    for o in bpy.context.scene.objects:
        o.select_set(o in (arm, body))
    path = os.path.join(OUT, name + '.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_animations=True, export_animation_mode='NLA_TRACKS',
                              export_yup=True, export_skins=True, export_def_bones=False, export_force_sampling=True, export_frame_range=False)
    print('EXPORTED', path, os.path.getsize(path))


for name, fn in (('sentinel', sentinel), ('cardsharp', cardsharp), ('clockwork', clockwork)):
    reset(); MATS.clear()
    arm = make_armature(); author(arm); rest(arm)
    bpy.ops.object.mode_set(mode='OBJECT')
    B = Body(); fn(B); body = B.done(name.capitalize(), arm)
    bpy.context.view_layer.objects.active = arm
    export(arm, body, name)
