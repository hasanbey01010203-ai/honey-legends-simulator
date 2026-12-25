"""Honey Legends - Blender modelleme kutuphanesi (bpy / Blender 4.2+).
Tum modeller tamamen kodla uretilir. Renkler vertex color olarak saklanir;
alfa kanali "isima" (emissive) miktarini kodlar (alfa=1 -> isima yok).
Eksen: +Z yukari, karakterler -Y yonune bakar (glTF'te +Z olur).
"""
import bpy, bmesh, math, random, sys, os
import numpy as np
from mathutils import Vector, Matrix, Euler, noise as mnoise
from mathutils.bvhtree import BVHTree

pi = math.pi
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'models')
rnd = random.Random(7)

def hexc(h):
    if not isinstance(h, str): return tuple(h[:3])
    h = h.lstrip('#')
    if len(h) == 3: h = ''.join(c*2 for c in h)
    c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c)

def mix(a, b, t):
    a, b = hexc(a), hexc(b); t = max(0, min(1, t))
    return tuple(a[i]*(1-t)+b[i]*t for i in range(3))

def lin(p, q, n): return [tuple(p[i]+(q[i]-p[i])*k/(n-1) for i in range(len(p))) for k in range(n)]

class M:
    """Tek bir mesh dugumu. Parcalari biriktirir, finish() ile nesneye cevirir."""
    def __init__(s, name, pivot=(0, 0, 0), ao=1.0, parent=None):
        s.name, s.pivot, s.ao, s.parent = name, Vector(pivot), ao, parent
        s.v, s.f, s.c, s.smooth = [], [], [], []
        s.xf = Matrix.Identity(4)
    # -- cekirdek
    def add(s, bm, color, glow=0, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), smooth=True):
        if isinstance(scale, (int, float)): scale = (scale,)*3
        L = Matrix.LocRotScale(Vector(loc), Euler(rot), Vector(scale))
        m = s.xf @ L
        bm.verts.ensure_lookup_table(); bm.verts.index_update()
        co = [v.co.copy() for v in bm.verts]
        wc = [L @ c for c in co]
        base = len(s.v)
        s.v += [s.xf @ w for w in wc]
        flip = m.determinant() < 0
        zs = [w.z for w in wc]; z0, z1 = min(zs), max(zs)
        two = isinstance(color, (tuple, list)) and len(color) == 2
        if two: ca, cb = hexc(color[0]), hexc(color[1])
        elif not callable(color): cc = hexc(color)
        for f in bm.faces:
            idx = [v.index for v in f.verts]
            if flip: idx.reverse()
            s.f.append([base+i for i in idx]); s.smooth.append(smooth)
            cen = sum((co[i] for i in idx), Vector())/len(idx)
            for i in idx:
                if callable(color):
                    r = color(co[i]*.6+cen*.4 if smooth else cen); g = glow
                    if isinstance(r, tuple) and len(r) == 2 and isinstance(r[1], (int, float)): r, g = r
                    r = hexc(r); s.c.append((*r, 1-g))
                elif two:
                    t = (wc[i].z-z0)/max(1e-5, z1-z0); s.c.append((*(ca[k]*(1-t)+cb[k]*t for k in range(3)), 1-glow))
                else: s.c.append((*cc, 1-glow))
        bm.free(); return s
    # -- ilkel sekiller
    def box(s, size, loc=(0, 0, 0), color='#fff', bevel=.06, seg=2, taper=1, top=(0, 0), **k):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            t = taper if v.co.z > 0 else 1
            v.co = Vector((v.co.x*size[0]*t+(top[0] if v.co.z > 0 else 0), v.co.y*size[1]*t+(top[1] if v.co.z > 0 else 0), v.co.z*size[2]))
        if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(size)*.48), segments=seg, affect='EDGES', profile=.5)
        return s.add(bm, color, loc=loc, **k)
    def sph(s, r, loc=(0, 0, 0), color='#fff', seg=14, rings=9, e=1, fn=None, **k):
        """e<1 -> superelipsoid (yuvarlak kup)"""
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=1)
        for v in bm.verts:
            c = v.co.normalized()
            if e != 1:
                p = 2/e; n = (abs(c.x)**p+abs(c.y)**p+abs(c.z)**p)**(1/p); c = c/n
            v.co = c*r
            if fn: v.co = Vector(fn(v.co))
        return s.add(bm, color, loc=loc, **k)
    def ico(s, r, loc=(0, 0, 0), color='#fff', sub=2, amp=0, freq=1.2, seed=0, flat=False, fn=None, **k):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
        for v in bm.verts:
            if amp: v.co *= 1+amp*mnoise.noise(v.co/r*freq+Vector((seed*3.1, seed*1.7, 0)))*1.6
            if fn: v.co = Vector(fn(v.co))
        return s.add(bm, color, loc=loc, smooth=not flat, **k)
    def cyl(s, r1, r2, h, loc=(0, 0, 0), color='#fff', seg=14, bevel=0, bseg=1, cuts=0, fn=None, caps=True, **k):
        """loc: alt merkez"""
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=seg, radius1=max(r1, 1e-4), radius2=max(r2, 1e-4), depth=h)
        bmesh.ops.translate(bm, verts=bm.verts[:], vec=(0, 0, h/2))
        if cuts:
            es = [e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z) > h*.5]
            bmesh.ops.subdivide_edges(bm, edges=es, cuts=cuts, use_grid_fill=False)
        if bevel:
            es = [e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z) < 1e-5 and len(e.link_faces) == 2 and any(len(f.verts) > 4 or seg <= 4 for f in e.link_faces) and (e.verts[0].co.z < 1e-4 or e.verts[0].co.z > h-1e-4)]
            bmesh.ops.bevel(bm, geom=es, offset=bevel, segments=bseg+1, affect='EDGES', profile=.5)
        if fn:
            for v in bm.verts: v.co = Vector(fn(v.co))
        return s.add(bm, color, loc=loc, **k)
    def torus(s, R, r, loc=(0, 0, 0), color='#fff', seg=20, sides=8, arc=2*pi, **k):
        bm = bmesh.new(); full = arc > 6.28; n = seg if full else seg+1; vs = []
        for i in range(n):
            a = arc*i/seg
            vs.append([bm.verts.new(((R+r*math.cos(b))*math.cos(a), (R+r*math.cos(b))*math.sin(a), r*math.sin(b))) for b in (2*pi*j/sides for j in range(sides))])
        for i in range(seg):
            for j in range(sides):
                bm.faces.new((vs[i][j], vs[(i+1) % n][j], vs[(i+1) % n][(j+1) % sides], vs[i][(j+1) % sides]))
        if not full: bm.faces.new(vs[0]); bm.faces.new(vs[-1][::-1])
        return s.add(bm, color, loc=loc, **k)
    def tube(s, pts, rad, color='#fff', sides=8, cap=True, **k):
        """rad: sayi veya liste"""
        pts = [Vector(p) for p in pts]; n = len(pts)
        rad = [rad]*n if isinstance(rad, (int, float)) else rad
        bm = bmesh.new(); rings = []; up = None
        for i, p in enumerate(pts):
            t = (pts[min(i+1, n-1)]-pts[max(i-1, 0)]).normalized()
            if up is None: up = Vector((0, 0, 1)) if abs(t.z) < .9 else Vector((1, 0, 0))
            x = up.cross(t).normalized(); up = t.cross(x)
            rings.append([bm.verts.new(p+(x*math.cos(a)+up*math.sin(a))*max(rad[i], .002)) for a in (2*pi*j/sides for j in range(sides))])
        for i in range(n-1):
            for j in range(sides): bm.faces.new((rings[i][j], rings[i][(j+1) % sides], rings[i+1][(j+1) % sides], rings[i+1][j]))
        if cap: bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
        return s.add(bm, color, **k)
    def prism(s, poly, depth, loc=(0, 0, 0), color='#fff', bevel=.02, **k):
        """XZ duzleminde 2B cokgeni Y boyunca kalinlastir"""
        bm = bmesh.new(); n = len(poly)
        a = [bm.verts.new((x, -depth/2, z)) for x, z in poly]; b = [bm.verts.new((x, depth/2, z)) for x, z in poly]
        area = sum(poly[i][0]*poly[(i+1) % n][1]-poly[(i+1) % n][0]*poly[i][1] for i in range(n))
        if area < 0: a.reverse(); b.reverse()
        bm.faces.new(a); bm.faces.new(b[::-1])
        for i in range(n): bm.faces.new((a[(i+1) % n], a[i], b[i], b[(i+1) % n]))
        if bevel:
            es = [e for e in bm.edges if abs(e.verts[0].co.y-e.verts[1].co.y) < 1e-6]
            bmesh.ops.bevel(bm, geom=es, offset=min(bevel, depth*.45), segments=1, affect='EDGES', profile=.5)
        bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])
        k.setdefault('smooth', False)
        return s.add(bm, color, loc=loc, **k)
    def gem(s, r, h, loc=(0, 0, 0), color='#fff', seg=6, tip=.35, base=.75, **k):
        """alt merkezli kristal"""
        bm = bmesh.new(); hs = [(0, base), (h*(1-tip), 1)]
        rg = [[bm.verts.new((r*q*math.cos(2*pi*j/seg), r*q*math.sin(2*pi*j/seg), z)) for j in range(seg)] for z, q in hs]
        t = bm.verts.new((0, 0, h))
        for j in range(seg):
            j2 = (j+1) % seg; bm.faces.new((rg[0][j], rg[0][j2], rg[1][j2], rg[1][j])); bm.faces.new((rg[1][j], rg[1][j2], t))
        bm.faces.new(rg[0][::-1]); k.setdefault('smooth', False)
        return s.add(bm, color, loc=loc, **k)
    def petal(s, l, w, loc=(0, 0, 0), color='#fff', th=.03, curl=.25, seg=5, pt=.5, **k):
        """+X yonunde uzayan yaprak; pt: en genis nokta"""
        bm = bmesh.new(); top, bot = [], []
        for i in range(seg+1):
            t = i/seg; ww = w*.5*(math.sin(pi*(t**(math.log(.5)/math.log(pt))))**.7 if 0 < t < 1 else (.18 if t == 0 else .02))
            z = curl*l*t*t; x = l*t
            top.append([bm.verts.new((x, y, z+th*(1 if y == 0 else .3))) for y in (-ww, 0, ww)])
            bot.append(bm.verts.new((x, 0, z-th)))
        for i in range(seg):
            for j in (0, 1): bm.faces.new((top[i][j], top[i+1][j], top[i+1][j+1], top[i][j+1]))
            bm.faces.new((bot[i], bot[i+1], top[i+1][0], top[i][0])); bm.faces.new((top[i][2], top[i+1][2], bot[i+1], bot[i]))
        return s.add(bm, color, loc=loc, **k)
    def ring(s, n, fn, r=0, off=0):
        for i in range(n):
            a = 2*pi*i/n+off; fn(i, a, Vector((r*math.cos(a), r*math.sin(a), 0)))
        return s
    def at(s, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1)):
        """sonraki parcalar icin yerel donusum"""
        if isinstance(scale, (int, float)): scale = (scale,)*3
        s.xf = Matrix.LocRotScale(Vector(loc), Euler(rot), Vector(scale)); return s
    def mirror(s, fn):
        s.xf = Matrix.Identity(4); fn(1); s.xf = Matrix.Scale(-1, 4, (1, 0, 0)); fn(-1); s.xf = Matrix.Identity(4); return s
    # -- cikti
    def finish(s, rays=20, lod=None):
        me = bpy.data.meshes.new(s.name); vs = [v-s.pivot for v in s.v]
        me.from_pydata([tuple(v) for v in vs], [], s.f); me.update()
        nv, nf = len(vs), len(s.f)
        P = np.array([tuple(v) for v in vs]); N = np.array([tuple(p.normal) for p in me.polygons]); A = np.array([p.area for p in me.polygons])
        adj = [[] for _ in range(nv)]
        for fi, f in enumerate(s.f):
            if s.smooth[fi]:
                for i in f: adj[i].append(fi)
        ln = []; vn = np.zeros((nv, 3))
        for fi, f in enumerate(s.f):
            n0 = N[fi]
            for i in f:
                vn[i] += n0*A[fi]
                if s.smooth[fi]:
                    a = adj[i]; d = N[a]@n0; w = A[a]*(d > .55)+1e-9*(d > .99); n = (N[a]*w[:, None]).sum(0); l = np.linalg.norm(n)
                    ln.append(tuple(n/l) if l > 1e-9 else tuple(n0))
                else: ln.append(tuple(n0))
        # vertex AO
        occ = np.ones(nv)
        if s.ao > 0:
            size = max(P.max(0)-P.min(0)); dist = size*.35; eps = size*.004
            tree = BVHTree.FromPolygons([tuple(p) for p in P], s.f); dirs = []
            for i in range(rays):
                z = 1-(i+.5)/rays; r = math.sqrt(1-z*z); a = i*2.39996; dirs.append((r*math.cos(a), r*math.sin(a), z))
            for i in range(nv):
                n = Vector(vn[i])
                if n.length < 1e-9: continue
                n.normalize(); q = n.to_track_quat('Z', 'Y'); o = Vector(P[i])+n*eps*2; h = 0
                for d in dirs:
                    r = tree.ray_cast(o, q@Vector(d), dist)
                    if r[0] is not None: h += 1-(r[3]/dist)*.7
                occ[i] = 1-s.ao*.62*h/rays
        ca = me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER'); k = 0; buf = []
        for f in s.f:
            for i in f:
                c = s.c[k]; o = occ[i]*c[3]+(1-c[3]); buf += [c[0]*o, c[1]*o, c[2]*o, c[3]]; k += 1
        ca.data.foreach_set('color', buf); me.color_attributes.active_color = ca
        for p in me.polygons: p.use_smooth = True
        me.normals_split_custom_set(ln)
        ob = bpy.data.objects.new(s.name, me); bpy.context.scene.collection.objects.link(ob); ob.location = s.pivot
        me.materials.append(mat())
        if s.parent: ob.parent = s.parent; ob.location = s.pivot
        if lod:
            o2 = ob.copy(); o2.data = me.copy(); o2.name = s.name+'_lod'; bpy.context.scene.collection.objects.link(o2)
            d = o2.modifiers.new('d', 'DECIMATE'); d.ratio = lod
        return ob

def group(name):
    o = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(o); return o

def mat():
    m = bpy.data.materials.get('VC')
    if not m:
        m = bpy.data.materials.new('VC'); m.use_nodes = True
        nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Color'
        nt.links.new(a.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .7
    return m

def reset(): bpy.ops.wm.read_factory_settings(use_empty=True)

def export(fname):
    os.makedirs(OUT, exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT') if bpy.context.scene.objects else None
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, fname), export_format='GLB', export_apply=True, export_yup=True,
        export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_texcoords=False, export_animations=False, export_materials='EXPORT', export_normals=True)
    n = sum(len(o.data.polygons) for o in bpy.data.objects if o.type == 'MESH')
    print('OK', fname, len(bpy.data.objects), 'nesne', n, 'yuz', os.path.getsize(os.path.join(OUT, fname))//1024, 'KB')

def star(n, r1, r2, rot=pi/2): return [((r1 if i % 2 == 0 else r2)*math.cos(pi*i/n+rot), (r1 if i % 2 == 0 else r2)*math.sin(pi*i/n+rot)) for i in range(2*n)]
def ngon(n, r, rot=pi/2): return [(r*math.cos(2*pi*i/n+rot), r*math.sin(2*pi*i/n+rot)) for i in range(n)]
def heart(s): return [(s*.0625*(16*math.sin(t)**3), s*.0625*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in (2*pi*i/22 for i in range(22))]
def moon(r, k=.55, n=12):
    a = [(r*math.cos(t), r*math.sin(t)) for t in (pi*.3+(1.4*pi)*i/n for i in range(n+1))]
    b = [(r*k+r*.80*math.cos(t), r*.80*math.sin(t)) for t in (pi*1.62-(1.24*pi)*i/n for i in range(n+1))]
    return a+b
BOLT = [(.1, .5), (-.22, -.02), (-.02, -.02), (-.12, -.5), (.24, .1), (.04, .1), (.22, .5)]
LEAF = [(0, 0), (.16, .18), (.2, .4), (.12, .65), (0, .9), (-.12, .65), (-.2, .4), (-.16, .18)]
FLAME = [(0, 0), (.22, .1), (.26, .32), (.14, .5), (.16, .68), (.02, .95), (-.03, .62), (-.12, .74), (-.24, .4), (-.2, .1)]
RAIN = ['#ff4b5c', '#ff9b3d', '#ffe14a', '#5be37a', '#46b8ff', '#9b6bff']
