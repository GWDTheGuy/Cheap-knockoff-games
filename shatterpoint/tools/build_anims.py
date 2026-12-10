# Adds the game's named clips to the existing rigs and exports them as armature-only GLBs.
# blender -b --factory-startup --disable-autoexec --python build_anims.py -- <models dir> <out dir>
import bpy, math, os, sys
from mathutils import Matrix, Vector, Quaternion

args = sys.argv[sys.argv.index('--') + 1:]
SRC, OUT = args[0], args[1]


def load(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, name + '.glb'))
    arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
    bpy.context.view_layer.objects.active = arm
    arm.select_set(True)
    if not arm.animation_data:
        arm.animation_data_create()
    for t in list(arm.animation_data.nla_tracks):
        arm.animation_data.nla_tracks.remove(t)
    bpy.ops.object.mode_set(mode='POSE')
    return arm


def ordered(arm):
    out = []
    def walk(b):
        out.append(b.name)
        for c in b.children:
            walk(c)
    for b in arm.data.bones:
        if b.parent is None:
            walk(b)
    return out


def snapshot(arm, action, frame):
    arm.animation_data.action = action
    bpy.context.scene.frame_set(int(frame))
    return {pb.name: (pb.location.copy(), pb.rotation_quaternion.copy(), pb.scale.copy()) for pb in arm.pose.bones}


def apply(arm, P):
    for pb in arm.pose.bones:
        pb.rotation_mode = 'QUATERNION'
        if pb.name in P:
            l, r, s = P[pb.name]
            pb.location, pb.rotation_quaternion, pb.scale = l, r, s
    bpy.context.view_layer.update()


def key(arm, f):
    for pb in arm.pose.bones:
        pb.keyframe_insert('location', frame=f)
        pb.keyframe_insert('rotation_quaternion', frame=f)
        pb.keyframe_insert('scale', frame=f)


def rot(arm, name, axis, deg):
    """rotate a bone about an armature-space axis through its head"""
    pb = arm.pose.bones.get(name)
    if not pb:
        return
    M = pb.matrix.copy()
    h = M.to_translation()
    pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, axis) @ Matrix.Translation(-h) @ M
    bpy.context.view_layer.update()


def aim(arm, name, target, amount=1.0):
    """turn a bone so it points along target (armature space)"""
    pb = arm.pose.bones.get(name)
    if not pb:
        return
    M = pb.matrix.copy()
    d = (M.to_3x3() @ Vector((0, 1, 0))).normalized()
    q = d.rotation_difference(target.normalized())
    if amount < 1:
        q = Quaternion().slerp(q, amount)
    h = M.to_translation()
    pb.matrix = Matrix.Translation(h) @ q.to_matrix().to_4x4() @ Matrix.Translation(-h) @ M
    bpy.context.view_layer.update()


def frame_axes(arm):
    pb = arm.pose.bones
    up = (pb['Head'].head - pb['Hips'].head).normalized()
    side = (pb['UpperArm.R'].head - pb['UpperArm.L'].head)
    right = (side - up * side.dot(up)).normalized()
    fwd = up.cross(right).normalized()
    # forward must point where the feet point
    foot = pb.get('Foot.L')
    if foot:
        fd = foot.tail - foot.head
        if fd.dot(fwd) < 0:
            fwd = -fwd
    return up, right, fwd


def new_action(arm, name):
    a = bpy.data.actions.new(name)
    arm.animation_data.action = a
    return a


def copy_action(arm, src, name):
    a = bpy.data.actions[src].copy()
    a.name = name
    return a


def lowest_frame(arm, action):
    best, bf = 1e9, action.frame_range[0]
    for f in range(int(action.frame_range[0]), int(action.frame_range[1]) + 1):
        arm.animation_data.action = action
        bpy.context.scene.frame_set(f)
        z = arm.pose.bones['Head'].head.z
        if z < best:
            best, bf = z, f
    return bf


def export(arm, actions, path):
    bpy.ops.object.mode_set(mode='OBJECT')
    arm.animation_data.action = None
    for a in actions:
        t = arm.animation_data.nla_tracks.new()
        t.name = a.name
        t.strips.new(a.name, int(a.frame_range[0]), a)
    for o in list(bpy.data.objects):
        if o.type != 'ARMATURE':
            bpy.data.objects.remove(o, do_unlink=True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_animations=True, export_animation_mode='NLA_TRACKS',
                              export_yup=True, export_skins=True, export_def_bones=False, export_force_sampling=True, export_frame_range=False)
    print('EXPORTED', path, os.path.getsize(path), [a.name for a in actions])


# ---------------------------------------------------------------- the thief rig
arm = load('thief')
up, right, fwd = frame_axes(arm)
print('AXES', up, right, fwd)
A = bpy.data.actions
out = [copy_action(arm, 'Slash', 'Melee_Attack'), copy_action(arm, 'HitReact', 'Take_Damage'), copy_action(arm, 'Death', 'Downed')]
# Sneak_Cover: hold the deepest crouch of Duck, peek over the shoulder and back
low = lowest_frame(arm, A['Duck'])
base = snapshot(arm, A['Duck'], low)
act = new_action(arm, 'Sneak_Cover')
apply(arm, base); key(arm, 0)
apply(arm, base); rot(arm, 'Torso', up, 8); rot(arm, 'Head', up, 28); key(arm, 24)
apply(arm, base); key(arm, 48)
out.append(act)
# Gun_Shot: aim with Idle_Gun, kick back, settle
base = snapshot(arm, A['Idle_Gun'], A['Idle_Gun'].frame_range[0])
act = new_action(arm, 'Gun_Shot')
apply(arm, base); key(arm, 0)
apply(arm, base); rot(arm, 'Torso', right, 7); rot(arm, 'UpperArm.R', right, 24); rot(arm, 'UpperArm.L', right, 18); rot(arm, 'Head', right, 5); key(arm, 3)
apply(arm, base); rot(arm, 'UpperArm.R', right, 8); rot(arm, 'UpperArm.L', right, 6); key(arm, 7)
apply(arm, base); key(arm, 16)
out.append(act)
# check the kick lifts the hands (flip the sign if this rig's right axis runs the other way)
arm.animation_data.action = act; bpy.context.scene.frame_set(0); h0 = arm.pose.bones['LowerArm.R'].tail.dot(up)
bpy.context.scene.frame_set(3); h1 = arm.pose.bones['LowerArm.R'].tail.dot(up)
print('GUN KICK lift', round(h1 - h0, 3))
if h1 < h0:
    bpy.data.actions.remove(act); out.pop(); right = -right
    act = new_action(arm, 'Gun_Shot')
    apply(arm, base); key(arm, 0)
    apply(arm, base); rot(arm, 'Torso', right, 7); rot(arm, 'UpperArm.R', right, 24); rot(arm, 'UpperArm.L', right, 18); rot(arm, 'Head', right, 5); key(arm, 3)
    apply(arm, base); rot(arm, 'UpperArm.R', right, 8); rot(arm, 'UpperArm.L', right, 6); key(arm, 7)
    apply(arm, base); key(arm, 16)
    out.append(act)
# Cast_Spirit: lean back, right arm thrust up and forward, then return
base = snapshot(arm, A['Idle'], A['Idle'].frame_range[0])
reach = (up * .85 + fwd * .45 + right * .15)
act = new_action(arm, 'Cast_Spirit')
apply(arm, base); key(arm, 0)
apply(arm, base); rot(arm, 'Torso', right, -10); rot(arm, 'Head', right, -14); aim(arm, 'UpperArm.R', reach); aim(arm, 'LowerArm.R', reach); aim(arm, 'UpperArm.L', -up * .7 - right * .5 + fwd * .2); key(arm, 9)
apply(arm, base); rot(arm, 'Torso', right, -12); rot(arm, 'Head', right, -16); aim(arm, 'UpperArm.R', reach + up * .3); aim(arm, 'LowerArm.R', reach + up * .3); aim(arm, 'UpperArm.L', -up * .7 - right * .5 + fwd * .2); key(arm, 20)
apply(arm, base); key(arm, 32)
out.append(act)
# Victory: fist pump
act = new_action(arm, 'Victory')
for f, lift in ((0, .75), (10, 1.0), (20, .75), (30, 1.0), (40, .75)):
    apply(arm, base); p = up * lift + fwd * .25 + right * .1
    aim(arm, 'UpperArm.R', p if lift > .9 else up * .3 + right * .9 + fwd * .2); aim(arm, 'LowerArm.R', p + up * .4 if lift > .9 else up + fwd * .1); aim(arm, 'UpperArm.L', -up - right * .35); rot(arm, 'Head', right, -8 * lift)
    key(arm, f)
out.append(act)
# report hand height for the clips that raise an arm
for a in out:
    arm.animation_data.action = a
    zs = []
    for f in range(int(a.frame_range[0]), int(a.frame_range[1]) + 1, 4):
        bpy.context.scene.frame_set(f); zs.append(round(arm.pose.bones['LowerArm.R'].tail.dot(up), 2))
    print('CLIP', a.name, int(a.frame_range[1] - a.frame_range[0]), 'handR', zs)
export(arm, out, os.path.join(OUT, 'thief_anims.glb'))

