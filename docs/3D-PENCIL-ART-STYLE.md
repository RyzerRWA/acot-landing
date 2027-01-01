# 3D pencil art style

The drawn 3D buildings on acot-landing, written down so the same look can be made for other pages, products or tools.

**In one line:** a real 3D architectural model, drawn in graphite on warm paper, with one flat watercolour wash on the glass.

It is a real model, so it can turn, build itself and split into depth layers. It never looks like a render: no gloss, no gradients, no realistic materials.

## Which art this covers

| Art | File (under `public/`) | Use it as a reference for |
|---|---|---|
| Curved office building | `find/sketch-scrub.mp4` | The original look everything else follows |
| Twisting tower | `solutions/yield-tower-kept.webp`, `yield-tower.mp4` | Hero building, indigo wash, draw-in film |
| Stepped terraces | `solutions/split-*.webp`, `split-house.mp4` | Wide building, one drawing in three washes |
| City rows | `solutions/city-far`, `city-mid`, `city-near.webp` | Parallax layers |
| Arched door and garden | `solutions/door-wall`, `door-leaf`, `door-garden.webp` | Close-up detail, one-point perspective |
| Building site | `solutions/deal-frame`, `deal-done`, `deal-crane`, `deal-front.webp` | Stages of one model that line up exactly |
| Agency house | `solutions/house-front`, `house-rooms`, `house-team`, `house-money`, `house-trees.webp` | Cut-away rooms, a front that opens, two washes on one model |
| Agency steps | `solutions/step-add-*`, `step-check-*`, `step-leads-*`, `step-ok-*.webp` | Objects instead of buildings: envelope, licence and lens, phone, stamp. Layers with one moving part each |
| Cable cars | `solutions/cable-towers`, `cable-cabin.webp` | A small moving piece between two buildings |

Not this style: the glass orb and ring videos. Don't mix them into one picture with pencil art.

## The rules

1. **Model first.** Every drawing starts as 3D geometry. Detail comes from modelled parts, not textures.
2. **Graphite, not black.** Lines are warm dark grey and uneven in strength. They fade and break slightly, like a hand pressing less.
3. **Shade with hatching.** Shadows are diagonal pencil strokes in two directions. Only dark areas get the second direction.
4. **One wash per drawing.** Strong on glass, faint on walls, barely there on leaves. The lines always show through.
5. **Lots of empty paper.** No sky, no horizon. The ground fades out around the subject.
6. **Always some planting.** Trees and shrubs at the base, on terraces and on the roof. They soften the straight lines.
7. **No words or numbers in the art.** Labels are live HTML on top, so they stay sharp, translatable and true.
8. **A new model for each idea.** Don't reuse the same building in several sections.
9. **Draw what the words say.** If a step is about a licence or an invite, draw that object, not another building.

## Colour

### Paper and ink

| Role | Hex | Note |
|---|---|---|
| Page ivory | `#F7F3EC` | Brand background |
| Paper in transparent stills | `#F7F1E8` | Multiplied into the drawing |
| Paper tint over films | `#F3ECE2` | CSS multiply layer over white-background video |
| Graphite | `#403937` | Lines and hatching |
| Leaf graphite | `#40422B` | Same pencil, slightly olive |

### Washes

| Wash | Hex | Used for |
|---|---|---|
| Indigo | `#6A73D8` | Towers, city middle row (the main wash) |
| Pale indigo | `#7F8FE0` | Distant city, water |
| Periwinkle | `#8488E6` | Terraces, agency share |
| Apricot | `#E39A5C` | Terraces, broker share |
| Terracotta | `#C98F6C` | Finished building, city near row |
| Sand | `#D9B894` | Door wall |
| Door brown | `#9C6748` | Door leaf only |
| Grey | `#8D8894` | Terraces, ACOT share |

The far city row has no wash. Less colour reads as further away.

In another brand, keep the paper and graphite and change only the wash. Mid-tone, slightly dusty colours work; neon and very dark colours hide the lines.

### Wash strength by part

| Part | Strength |
|---|---|
| Glass | 1.12 (full) |
| Walls and slabs | 0.38 |
| Leaves | 0.22 |
| Ground, people, metalwork | 0 |

## Shapes and detail

- **Scale:** one unit is one metre. Floors are 3.3 to 3.9 m high.
- **Buildings:** rounded corners, fluted walls, thin floor slabs, recessed glass, vertical fins. Towers can twist and narrow as they rise. Lower buildings step back into planted terraces.
- **Repeat, then break it:** repeat bays and fins, then change some. Leave out a few screens or open a garden floor, so no two floors look copied.
- **Leaves:** thousands of small cards on lumpy crowns. Their edges become pencil scribble. Use many more, smaller leaves when the tree is close to the camera.
- **People:** tiny, plain, dark and few. They only show scale.

## Camera and light

- **Camera:** far away with a long lens, so vertical lines stay straight and parallel. It looks level, never down. The main tower is shot from 430 m.
- **Angle:** three-quarter view for buildings. Flat front view for façades and doors. Use a wide lens only for a deep view such as the garden avenue.
- **Light:** one soft sun from the side, plus even white surroundings. In a turning film, the sun turns with the camera so the shading stays put.
- **Materials:** matte greys only. Colour comes later, as the wash.

## Motion

| Move | How it works | Typical values |
|---|---|---|
| Draw in and turn | The pencil climbs from ground to roof while the camera orbits and slows | 44° orbit, 48 frames at 16 fps |
| Scroll scrub | Page scroll sets the film's time | 12 fps, every frame a keyframe |
| Colour in | Fade or wipe from the plain drawing to the washed one | Same camera and size for both |
| Build up | Wipe upward from the frame image to the finished image | 1 s, `cubic-bezier(.65,0,.35,1)` |
| Parallax | Near layers move more than far ones | 3 layers: far, mid, near |

Move slowly and do one thing at a time. With `prefers-reduced-motion`, show the finished drawing and skip the film.

## Make new art

### Option A: Blender (exact match)

Needs Blender 4.5. The script below was written for the 4.5 compositor and will need changes for Blender 5.

1. Save the script as `pencil.py`.
2. Replace the `MODEL` section with your own building.
3. Change `WASH`, `D`, `WIDTH` and `CZ` to suit.
4. Run it.

```bash
# a transparent still: name, width, height, frames
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P pencil.py -- tower 1600 1600 1
# a draw-in film on white: numbered frames, plus tower-wash.png for the final colour
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P pencil.py -- tower 1280 1280 48
```

Keep the same camera settings and image size for every layer or stage of one scene, so they line up.

```python
# A 3D model drawn in pencil: Cycles greys, then edges, hatching and a wash in numpy. Blender 4.5.
import bpy, math, os, random, sys
import numpy as np
from mathutils import Vector

out, W, H, FRAMES = sys.argv[-4], int(sys.argv[-3]), int(sys.argv[-2]), int(sys.argv[-1])
out = os.path.abspath(out)
STILL = FRAMES == 1
WASH = "6a73d8"
D, WIDTH, CZ = 430, 84, 34          # camera distance, metres across the picture, camera height
AZ = (-58, -14)                     # orbit start and end in degrees; a still uses the end
FADE = (36, 60)                     # the ground fades out between these distances from the centre

random.seed(5)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---- materials: grey value and part number (the wash is applied by part)
PARTS = {"wall": (.86, 1), "slab": (.92, 1), "glass": (.13, 2), "leaf": (.42, 3), "trunk": (.3, 3), "ground": (.93, 4), "ink": (.12, 5)}
for name, (grey, index) in PARTS.items():
    m = bpy.data.materials.new(name); m.use_nodes = True; m.pass_index = index
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (grey, grey, grey, 1)
    b.inputs["Roughness"].default_value = 1
    b.inputs["Specular IOR Level"].default_value = 0

# ---- building blocks
V = {}
def poly(part, verts, faces):
    vs, fs = V.setdefault(part, ([], [])); o = len(vs)
    vs.extend(verts); fs.extend(tuple(i + o for i in f) for f in faces)

def box(part, x, y, z, sx, sy, sz, rot=0):
    c, s = math.cos(rot), math.sin(rot)
    p = [(x + a * c - b * s, y + a * s + b * c) for a, b in ((-sx/2, -sy/2), (sx/2, -sy/2), (sx/2, sy/2), (-sx/2, sy/2))]
    poly(part, [(a, b, z) for a, b in p] + [(a, b, z + sz) for a, b in p],
         [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])

SEG = 180
def ring(z, a, b, rot, k=4.5):      # rounded rectangle; k=2 is an ellipse, higher is squarer
    pts = []
    for i in range(SEG):
        t = i / SEG * 2 * math.pi; c, s = math.cos(t), math.sin(t)
        r = 1 / (abs(c) ** k + abs(s) ** k) ** (1 / k); x, y = a * r * c, b * r * s
        pts.append((x * math.cos(rot) - y * math.sin(rot), x * math.sin(rot) + y * math.cos(rot), z))
    return pts

def prism(part, z0, z1, a, b, rot, flute=0):    # one floor of a rounded building; flute cuts vertical grooves
    lo, hi = ring(z0, a, b, rot), ring(z1, a, b, rot)
    if flute:
        lo2, hi2 = ring(z0, a - flute, b - flute, rot), ring(z1, a - flute, b - flute, rot)
        for i in range(0, SEG, 2): lo[i], hi[i] = lo2[i], hi2[i]
    poly(part, lo + hi, [(i, (i+1) % SEG, SEG + (i+1) % SEG, SEG + i) for i in range(SEG)]
         + [tuple(reversed(range(SEG))), tuple(range(SEG, 2 * SEG))])

def leafmesh(blobs, n, size):       # leaf cards scattered on lumpy crowns
    vs, fs = [], []
    for _ in range(n):
        x, y, z, r = random.choice(blobs)
        d = Vector([random.gauss(0, 1) for _ in range(3)]).normalized()
        p = Vector((x, y, z)) + d * r * random.uniform(.72, 1.06)
        u = (d + Vector([random.gauss(0, .6) for _ in range(3)])).normalized()
        t = u.orthogonal().normalized(); b = u.cross(t); a = random.uniform(0, 6.28)
        t, b = t * math.cos(a) + b * math.sin(a), b * math.cos(a) - t * math.sin(a)
        s = size * random.uniform(.6, 1.25); o = len(vs)
        vs += [p - t * s, p + b * s * .55, p + t * s, p - b * s * .55]; fs.append((o, o+1, o+2, o+3))
    me = bpy.data.meshes.new("leaves"); me.from_pydata(vs, [], fs)
    me.materials.append(bpy.data.materials["leaf"]); return me

# for close-ups use about 26000 leaves of size .021 per tree, and 3600 of size .034 per shrub
trees = [leafmesh([(random.uniform(-.5, .5) * (1 - h/1.5), random.uniform(-.5, .5) * (1 - h/1.5), .75 + h * .95, .52 - .2 * h)
                   for h in (0, 0, .15, .3, .45, .6, .8, 1)], 3600, .055) for _ in range(3)]
shrubs = [leafmesh([(random.uniform(-.7, .7), random.uniform(-.4, .4), .3, .42) for _ in range(5)], 900, .07) for _ in range(3)]

def place(me, x, y, z, s, sz):
    o = bpy.data.objects.new("plant", me); o.location = (x, y, z); o.scale = (s, s, sz)
    o.rotation_euler = (0, 0, random.uniform(0, 6.28)); sc.collection.objects.link(o)
def tree(x, y, z, h):
    place(random.choice(trees), x, y, z + h * .12, h * .46, h * .44); box("trunk", x, y, z, h * .036, h * .036, h * .55)
def shrub(x, y, z, s): place(random.choice(shrubs), x, y, z, s, s * random.uniform(.8, 1.3))
def person(x, y, z=0):
    for dx, dy in ((-.13, .16), (.13, -.16)): box("ink", x + dx, y + dy, z, .17, .2, .85)
    box("ink", x, y, z + .82, .5, .3, .68); box("ink", x, y, z + 1.55, .24, .24, .27)

# ======== MODEL: replace this part ========
FLOORS, FH = 16, 3.9
for f in range(FLOORS):
    z, t = f * FH, f / (FLOORS - 1)
    rot, s = .25 + t * 1.1, 1 - .1 * t; a, b = 14 * s, 10 * s
    if f == 8:                      # one open garden floor breaks the repeat
        prism("glass", z, z + FH, a * .66, b * .62, rot); prism("slab", z, z + .35, a + .2, b + .2, rot)
        for i, p in enumerate(ring(z, a * .93, b * .93, rot)):
            if i % 18 == 0: box("slab", p[0], p[1], z, .5, .5, FH)
            if i % 6 == 2: shrub(p[0] * .97, p[1] * .97, z + .3, random.uniform(1.1, 1.7))
        continue
    prism("slab", z, z + .22, a + .25, b + .25, rot)
    prism("wall", z + .22, z + 1.55, a, b, rot, .28)
    prism("slab", z + 1.55, z + 1.7, a + .12, b + .12, rot)
    prism("glass", z + 1.7, z + FH, a * .93, b * .92, rot)
    for i, p in enumerate(ring(z, a * .975, b * .97, rot)):     # fins, with gaps that shift by floor
        if i % 2 == 0 and ((i // 26 + f // 3) % 3 or i % 6 == 0):
            box("wall", p[0], p[1], z + 1.7, .24, .24, FH - 1.7, math.atan2(p[1], p[0]))
top = FLOORS * FH
prism("wall", top, top + 3, 12.6, 9, 1.35, .3)
for i, p in enumerate(ring(top + 2.6, 11.3, 7.9, 1.35)):
    if i % 7 == 0: shrub(p[0], p[1], top + 2.6, random.uniform(1.4, 2.2))
    if i % 36 == 9: tree(p[0] * .8, p[1] * .8, top + 2.4, random.uniform(5, 7))
for x, y, h in ((-24, -12, 10), (-19, -18, 8), (22, -14, 9), (27, -5, 11), (10, -20, 7), (-30, 2, 11)): tree(x, y, 0, h)
for i in range(40):
    a = i / 40 * 6.283; shrub(20 * math.cos(a) + random.uniform(-1, 1), 16 * math.sin(a) + random.uniform(-1, 1), 0, random.uniform(1, 1.9))
for x, y in ((-9, -22), (-7.5, -22.4), (5, -23)): person(x, y)
# ======== end of MODEL ========

# a transparent still has no ground plane, so only the subject is opaque
if not STILL: poly("ground", [(-900, -900, 0), (900, -900, 0), (900, 900, 0), (-900, 900, 0)], [(0, 1, 2, 3)])
HEIGHT = max(v[2] for vs, _ in V.values() for v in vs)
for part, (vs, fs) in V.items():
    me = bpy.data.meshes.new(part); me.from_pydata(vs, [], fs); me.materials.append(bpy.data.materials[part])
    sc.collection.objects.link(bpy.data.objects.new(part, me))

# ---- light, camera, passes
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = .72
light = bpy.data.lights.new("sun", "SUN"); light.energy = 2.1; light.angle = .12
sun = bpy.data.objects.new("sun", light); sc.collection.objects.link(sun)
lens = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", lens); sc.collection.objects.link(cam); sc.camera = cam
lens.clip_end = 4000; lens.sensor_width = 36; lens.sensor_fit = "HORIZONTAL"; lens.lens = 36 * D / WIDTH
sc.render.engine = "CYCLES"
sc.cycles.samples = 9; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 2; sc.cycles.use_adaptive_sampling = False
if sys.platform == "darwin":        # Mac GPU; elsewhere this renders on the CPU
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"; prefs.get_devices()
    for dev in prefs.devices: dev.use = dev.type != "CPU"
    sc.cycles.device = "GPU"
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.view_settings.view_transform = "Raw"
vl = sc.view_layers[0]
vl.use_pass_normal = vl.use_pass_z = vl.use_pass_position = vl.use_pass_material_index = True
sc.use_nodes = True; nt = sc.node_tree; nt.nodes.clear()
layers = nt.nodes.new("CompositorNodeRLayers"); save_to = nt.nodes.new("CompositorNodeOutputFile")
save_to.base_path = out + "-pass"; save_to.format.file_format = "OPEN_EXR"; save_to.format.color_depth = "32"; save_to.file_slots.clear()
for slot, socket in (("c", "Image"), ("n", "Normal"), ("z", "Depth"), ("m", "IndexMA"), ("p", "Position")):
    save_to.file_slots.new(slot); nt.links.new(layers.outputs[socket], save_to.inputs[slot])
nt.links.new(layers.outputs["Image"], nt.nodes.new("CompositorNodeComposite").inputs[0])

# ---- the pencil
rng = np.random.default_rng(3)
def noise(s):                       # smooth random patches about s pixels wide
    g = rng.random((H // s + 3, W // s + 3)).astype(np.float32)
    y, x = np.arange(H) / s, np.arange(W) / s; yi, xi = y.astype(int), x.astype(int)
    fy, fx = (y - yi)[:, None], (x - xi)[None]; fy, fx = fy * fy * (3 - 2 * fy), fx * fx * (3 - 2 * fx)
    return ((g[yi][:, xi] * (1 - fx) + g[yi][:, xi + 1] * fx) * (1 - fy) + (g[yi + 1][:, xi] * (1 - fx) + g[yi + 1][:, xi + 1] * fx) * fy).astype(np.float32)
n2, n6, n34, n170 = noise(2), noise(6), noise(34), noise(170)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); k = W / 2000
hatch_a = .5 + .5 * np.sin((xx * .82 + yy) * 1.15 / k + n34 * 5 + n6 * 1.2)
hatch_b = .5 + .5 * np.sin((xx * -.55 + yy) * 1.35 / k + n34 * 4 + n6)
edge = lambda a: np.abs(a - np.roll(a, 1, 0)) + np.abs(a - np.roll(a, 1, 1))
def smooth(lo, hi, v): t = np.clip((v - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t)

def load(slot, f):
    im = bpy.data.images.load(f"{out}-pass/{slot}{f:04d}.exr"); im.colorspace_settings.name = "Non-Color"
    a = np.empty(W * H * 4, np.float32); im.pixels.foreach_get(a); bpy.data.images.remove(im)
    return a.reshape(H, W, 4)[::-1]

def draw(f, reveal):                # reveal 0..1: how far up the pencil has climbed
    grey = load("c", f)[..., :3].mean(-1); N = load("n", f); Z = np.minimum(load("z", f)[..., 0], 3000)
    part = load("m", f)[..., 0]; P = load("p", f); hit = Z < 2500
    leaf = smooth(.35, .9, 1 - np.abs(part - 3)); ground = np.abs(part - 4) < .5
    line = np.clip(sum(edge(N[..., i]) for i in range(3)) * .55, 0, 1) * (1 - .45 * leaf)
    line = np.clip(line + np.clip(edge(Z) / Z * 180 - .35, 0, 1) * .6, 0, 1) * (.5 + .5 * n2) * (.72 + .28 * n34)
    tone = np.clip(1.02 - grey, 0, 1) ** 1.15
    shade = tone * (.34 + .46 * hatch_a + .3 * hatch_b * (tone > .42))
    ink = np.clip(line * .66 + shade * (.6 - .12 * leaf), 0, 1) * (.8 + .2 * n170)
    ink *= np.where(ground, 1 - smooth(*FADE, np.hypot(P[..., 0], P[..., 1])), hit)
    if not STILL: ink *= smooth(0, .07, np.minimum(xx, W - 1 - xx) / W) * smooth(0, .09, (H - 1 - yy) / H)
    height = np.where(hit, np.clip(P[..., 2] / HEIGHT, 0, 1), 1)
    ink *= smooth(0, .28, reveal * 1.34 - height * .72 - n34 * .2 - n170 * .08)
    graphite = np.array([.25, .225, .215]) * (1 - leaf[..., None]) + np.array([.25, .26, .17]) * leaf[..., None]
    plain = 1 - ink[..., None] * (1 - graphite)
    colour = np.array([int(WASH[i:i + 2], 16) / 255 for i in (0, 2, 4)])
    amount = np.select([np.abs(part - 2) < .5, np.abs(part - 1) < .5, np.abs(part - 3) < .5], [1.12, .38, .22], 0) * hit
    amount = np.clip(amount * (.5 + .3 * n170 + .22 * n34) * (.62 + .6 * np.clip(tone, 0, .8)), 0, .95)[..., None]
    return plain, plain * (1 - amount + colour * amount), hit.astype(np.float32)

def save(rgb, path, alpha=None):
    im = bpy.data.images.new("out", W, H, alpha=alpha is not None); im.colorspace_settings.name = "Non-Color"
    b = np.ones((H, W, 4), np.float32); b[..., :3] = np.clip(rgb, 0, 1)
    if alpha is not None: im.alpha_mode = "STRAIGHT"; b[..., 3] = alpha
    im.pixels.foreach_set(b[::-1].ravel()); im.filepath_raw = path; im.file_format = "PNG"; im.save(); bpy.data.images.remove(im)

for f in range(FRAMES):
    t = 1 if STILL else f / (FRAMES - 1)
    a = math.radians(AZ[0] + (AZ[1] - AZ[0]) * (1 - (1 - t) ** 2.2))    # the orbit slows to a stop
    cam.location = (D * math.sin(a), -D * math.cos(a), CZ); cam.rotation_euler = (math.pi / 2, 0, a)
    s = a + math.radians(-48)       # the sun turns with the camera
    sun.rotation_euler = Vector((-math.sin(s), math.cos(s), -.95)).to_track_quat("-Z", "Y").to_euler()
    sc.frame_set(f); bpy.ops.render.render()
    plain, washed, alpha = draw(f, 1 if t == 1 else .12 + t * 1.25)
    if STILL:
        alpha = (alpha + np.roll(alpha, 1, 0) + np.roll(alpha, 1, 1) + np.roll(alpha, (1, 1), (0, 1))) / 4
        save(washed * np.array([.969, .945, .91]), out + ".png", alpha)
    else:
        save(plain, f"{out}-{f:03d}.png")
        if t == 1: save(washed, out + "-wash.png")
    for slot in "cnzmp": os.remove(f"{out}-pass/{slot}{f:04d}.exr")
    print("SAVED", f, flush=True)
os.rmdir(out + "-pass")
```

### Option B: an image generator (close match)

Good for a quick concept or a one-off picture. It won't give exact layers or matching stages. Add a reference image from the table above if the tool allows it. Fill in the brackets:

```text
Architectural pencil drawing of [SUBJECT], drawn from a precise 3D model. Fine warm-grey graphite
lines with slightly uneven pressure, soft diagonal hatching in the shadows, matte surfaces. Rounded
corners, fluted vertical walls, thin floor slabs, recessed glass, planted terraces and roof trees drawn
as loose pencil scribble. One flat translucent [WASH COLOUR, e.g. dusty indigo #6A73D8] watercolour
wash on the glass only, very faint on the walls, pencil lines visible through it. Long-lens
three-quarter view at eye level, straight verticals. Isolated on plain warm ivory paper #F7F3EC with
generous empty space, ground fading out softly. A few tiny figures for scale.
```

Avoid list:

```text
photorealistic, glossy render, reflections, neon, gradients, blue sky, clouds, thick black outlines,
cartoon, text, numbers, logos, watermark, people in close-up, fisheye, view from above
```

## Export for the web

```bash
# still, keeps transparency
ffmpeg -i tower.png -c:v libwebp -pix_fmt yuva420p -quality 78 tower.webp
```

```bash
# film that plays once
ffmpeg -framerate 16 -i tower-%03d.png -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -vf scale=out_color_matrix=bt709 -movflags +faststart tower.mp4
```

```bash
# film moved by scrolling: -g 1 makes every frame seekable
ffmpeg -framerate 12 -i tower-%03d.png -c:v libx264 -crf 25 -preset slow -g 1 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -vf scale=out_color_matrix=bt709 -movflags +faststart tower-scrub.mp4
```

Common sizes: square building 1280 to 1600 px, wide building 1680 × 800, parallax row 2400 px wide.

Films have a white background. To sit them on the page, cover them with the paper tint:

```html
<div style="position:relative; isolation:isolate">
  <video src="tower.mp4" muted playsinline></video>
  <div style="position:absolute; inset:-1px; background:#F3ECE2; mix-blend-mode:multiply"></div>
</div>
```

## Check before you ship

- [ ] It reads as a pencil drawing at first glance, not a render
- [ ] Lines are warm grey and still visible through the wash
- [ ] Only one wash colour, strongest on the glass
- [ ] Vertical lines are straight
- [ ] There is planting, and plenty of empty paper
- [ ] No text, numbers or logos inside the art
- [ ] The edges blend into the page with no visible box
- [ ] Layers and stages line up exactly
- [ ] It still reads on a phone at 375 px wide
- [ ] With reduced motion on, the finished drawing shows
