"""Kesif yerleri: bos araziyi dolduran oynanabilir anitlar ve tarla olaylari."""
from lib import *
reset()
def mk(n, f, ao=1., lod=None, rays=16): m = M(n, ao=ao); f(m); return m.finish(rays=rays, lod=lod)
WD, WL, GO, GO2 = '#6b4428', '#a5713f', '#e89a1a', '#ffd84a'
SA, SB = ('#7a8478', '#b8c0ac'), ('#98a294', '#d8decc')
def stones(m, r, n, s=.5, c=('#6a7480', '#b4bcc4')): m.ring(n, lambda i, a, p: m.ico(s*(.8+.35*((i*.618) % 1)), (p.x, p.y, .1), c, sub=2, amp=.2, seed=i, flat=True, scale=(1, 1, .75)), r=r)
def flowers(m, r, n, off=0): m.ring(n, lambda i, a, p: (m.tube([(p.x, p.y, -.1), (p.x*1.02, p.y*1.02, .5)], [.05, .04], '#4a9a3a', sides=5), m.ring(5, lambda j, b, q: m.sph(.13, (p.x*1.02+q.x, p.y*1.02+q.y, .55), RAIN[i % len(RAIN)], seg=7, rings=5), r=.15), m.sph(.1, (p.x*1.02, p.y*1.02, .6), GO2, seg=7, rings=5, glow=.3)), r=r, off=off)

def tramp(m):
    m.cyl(1.0, 1.5, 1.2, (0, 0, -.2), ('#d8c8a8', '#fff6e0'), seg=18, bevel=.15); m.ring(14, lambda i, a, p: m.petal(.8, .3, (p.x*.7, p.y*.7, .82), '#ffe8c8', rot=(0, .25, a)), r=1)
    m.sph(2.6, (0, 0, .95), ('#e8306a', '#ff8ab0'), seg=30, rings=14, e=.8, fn=lambda v: (v.x, v.y, max(v.z, -.05)*.5))
    [m.sph(r, (d*math.cos(a), d*math.sin(a), .95+1.3*math.sqrt(max(0, 1-(d/2.6)**2))-.06), '#fff4f8', seg=12, rings=7, scale=(1, 1, .35)) for r, d, a in ((.5, 0, 0), (.36, 1.4, .5), (.3, 1.5, 1.9), (.38, 1.35, 3.1), (.28, 1.6, 4.2), (.34, 1.35, 5.3), (.2, 2.15, 1.2), (.2, 2.15, 3.7))]
    m.torus(2.52, .12, (0, 0, .98), '#ffd84a', seg=30, sides=7, glow=.55); m.ring(3, lambda i, a, p: (m.cyl(.16, .22, .8, (p.x, p.y, -.1), '#fff0d8', seg=9), m.sph(.5, (p.x, p.y, .65), ('#e8306a', '#ff8ab0'), seg=14, rings=8, fn=lambda v: (v.x, v.y, max(v.z, -.05)*.75))), r=3.3, off=.5); flowers(m, 3.7, 9)
mk('lm_tramp', tramp)

def well(m):
    m.cyl(1.7, 1.6, 1.1, (0, 0, -.1), SA, seg=18, bevel=.1); m.ring(14, lambda i, a, p: m.box((.62, .42, .34), (p.x, p.y, 1.05), SB, bevel=.08, rot=(0, 0, a)), r=1.55); m.cyl(1.32, 1.32, .06, (0, 0, .86), '#5ae0ff', seg=20, glow=.75)
    m.ring(5, lambda i, a, p: m.cyl(.16, .16, .05, (p.x, p.y, .93), GO2, seg=10, glow=.5), r=.7)
    m.mirror(lambda s: (m.box((.26, .3, 3.2), (1.5, 0, 1.6), (WD, WL), bevel=.06), m.tube([(1.5, 0, 2.3), (.9, 0, 3.05)], .08, WL, sides=6))); m.cyl(.12, .12, 3.1, (-1.55, 0, 2.75), WD, seg=9, rot=(0, pi/2, 0)); m.tube([(0, 0, 2.75), (0, 0, 1.75)], .04, '#e8d8b0', sides=5); m.cyl(.24, .32, .42, (0, 0, 1.4), (WD, WL), seg=11, bevel=.03)
    for s in (-1, 1): [m.box((3.9, .62, .12), (0, s*(.28+.5*i), 4.05-.42*i), mix('#a8303a', '#f0705a', i/3), bevel=.04, rot=(-s*.7, 0, 0)) for i in range(4)]
    m.prism(star(5, .42, .2), .16, (0, 0, 4.75), GO2, bevel=.04, glow=.6); stones(m, 2.5, 9, .34); flowers(m, 3.0, 8, .3)
mk('lm_well', well)

def spring(m):
    m.cyl(3.5, 3.3, .5, (0, 0, -.2), ('#8a6a4a', '#d8b88a'), seg=26, bevel=.1); m.cyl(3.05, 3.05, .06, (0, 0, .3), '#ffb52e', seg=28, glow=.55); m.torus(3.15, .2, (0, 0, .34), ('#c8a878', '#f8e4c0'), seg=28, sides=8)
    [m.torus(r, .04, (x, y, .37), '#fff0a8', seg=18, sides=5, glow=.6) for r, x, y in ((.5, 1.2, .6), (.8, -1, -.8), (.35, -1.3, 1.2))]; stones(m, 3.75, 15, .55)
    [m.ico(r, (x, 2.9+dy, z), ('#6a7480', '#b4bcc4'), sub=2, amp=.18, seed=i, flat=True) for i, (r, x, dy, z) in enumerate(((1.1, 0, .5, .6), (.9, -1.2, .3, .5), (.9, 1.2, .3, .5), (.8, 0, .5, 1.7)))]
    m.tube([(0, 3.1, 2.2), (0, 2.5, 2.25), (0, 2.15, 1.6), (0, 2.05, .35)], [.3, .32, .28, .4], '#ffb52e', sides=10, glow=.5); m.ring(4, lambda i, a, p: m.sph(.17, (p.x, p.y+2.05, .42), '#fff0b8', seg=8, rings=5, glow=.6), r=.42)
    m.mirror(lambda s: (m.box((.2, .2, 2.0), (3.5, -2.0, .9), (WD, WL), bevel=.04), m.sph(.32, (3.5, -2.0, 2.1), '#ffd88a', glow=.9, seg=12, rings=8), m.cyl(.4, .1, .22, (3.5, -2.0, 2.32), '#a8303a', seg=6))); flowers(m, 4.5, 10, .15)
mk('lm_spring', spring)

def titan(m):
    m.tube([(0, 0, -.3), (.35, .1, 1.6), (.1, 0, 3.4), (0, 0, 4.6)], [.7, .46, .4, .5], ('#3a8a34', '#7ac84a'), sides=12)
    [m.petal(l, w, (0, 0, h), ('#3a9a3a', '#8ade5a'), rot=(0, -.35, a), curl=.5, seg=8, th=.08) for l, w, h, a in ((3.4, 1.4, .3, .3), (3.1, 1.3, .3, 2.3), (3.3, 1.4, .4, 4.2), (1.9, .8, 1.9, 1.2), (1.8, .8, 2.2, 3.6))]
    m.ring(12, lambda i, a, p: m.petal(2.9, 1.25, (0, 0, 4.6), ('#d83aa8', '#ff9ad8'), rot=(0, -.25, a), curl=.45, seg=8, th=.06, glow=.12)); m.ring(10, lambda i, a, p: m.petal(2.2, 1.0, (0, 0, 4.68), ('#ff6ac0', '#ffd0ec'), rot=(0, -.62, a), curl=.4, seg=7, th=.05, glow=.2), off=.3)
    m.sph(.95, (0, 0, 4.95), ('#ff9b1f', '#ffe14a'), seg=18, rings=12, scale=(1, 1, .7), glow=.45); m.ring(14, lambda i, a, p: m.sph(.13, (p.x, p.y, 5.35+.1*(i % 2)), '#fff4b0', seg=7, rings=5, glow=.7), r=.72); stones(m, 1.5, 7, .38); flowers(m, 2.6, 9)
mk('lm_titan', titan)

def runeb(m):
    m.cyl(5.4, 5.2, .26, (0, 0, -.12), SA, seg=32, bevel=.06); m.torus(3.0, .1, (0, 0, .16), '#7affd0', seg=36, sides=5, glow=.6); m.torus(5.0, .1, (0, 0, .16), GO2, seg=40, sides=5, glow=.35)
    m.cyl(1.0, .8, .9, (0, 0, .1), SB, seg=6, bevel=.08); m.gem(.42, 1.3, (0, 0, 1.2), '#7affd0', glow=.85)
    m.ring(8, lambda i, a, p: (m.box((.9, .7, 2.6+.9*(i % 3)), (p.x, p.y, 1.2+.4*(i % 3)), SA, bevel=.16, rot=(0, 0, a), taper=.8), m.sph(.4, (p.x, p.y, 2.7+.8*(i % 3)), ('#2f8a3f', '#7ed05a'), seg=9, rings=6, scale=(1.3, 1.1, .4))), r=6.2, off=.39)
mk('lm_rune', runeb); mk('lm_pad', lambda m: (m.cyl(1.15, 1.05, .3, (0, 0, -.05), '#ffffff', seg=6, bevel=.07), m.cyl(.8, .8, .05, (0, 0, .25), '#ffffff', seg=6, glow=.5)))

def dock(m):
    m.cyl(3.0, 2.8, .7, (0, 0, -.25), (WD, WL), seg=8, bevel=.08); [m.box((.5, 5.4, .1), (-2.2+.55*i, 0, .48), mix(WL, '#d9a56a', (i % 3)/2), bevel=.03) for i in range(9)]
    m.ring(8, lambda i, a, p: i != 6 and (m.box((.2, .2, 1.2), (p.x, p.y, .9), WD, bevel=.04), m.sph(.16, (p.x, p.y, 1.6), RAIN[i % len(RAIN)], seg=8, rings=6, glow=.4)), r=2.8); m.box((1.5, .9, .22), (0, -3.2, .16), WL, bevel=.05)
    m.cyl(.08, .08, 4.2, (2.6, 1.3, 0), WD, seg=7); m.cyl(.45, .22, 1.6, (2.6, 1.3, 3.9), ('#ff7a3a', '#ffd84a'), seg=10, rot=(pi/2-.2, 0, .4), caps=False); flowers(m, 3.7, 10, .2)
mk('lm_dock', dock)

# toplanan kayip petek, altin kelebek, hediye paketi
mk('lost_comb', lambda m: (m.prism(ngon(6, .62), .3, (0, 0, 0), ('#ff9b1f', '#ffd84a'), bevel=.07, glow=.45), m.prism(ngon(6, .4), .36, (0, 0, 0), '#fff2a8', bevel=.05, glow=.85), m.ring(6, lambda i, a, p: m.sph(.13, (p.x, 0, p.y), '#fff', seg=7, rings=5, glow=.7), r=.62)))
mk('ev_fly', lambda m: (m.sph(.16, (0, 0, 0), ('#8a5a14', '#ffd84a'), scale=(.8, 2.4, .8), glow=.3), m.mirror(lambda s: (m.petal(1.15, .95, (.08, -.1, .05), ('#ffb01f', '#ffe98a'), rot=(0, -.45, -.35), glow=.6, th=.03), m.petal(.8, .7, (.08, .2, .05), ('#ff8a1f', '#ffd84a'), rot=(0, -.35, .7), glow=.6, th=.03), m.tube([(.04, -.35, .08), (.18, -.62, .3)], .02, '#8a5a14', sides=4), m.sph(.05, (.18, -.62, .3), '#fff', seg=6, rings=4, glow=.8)))))
mk('ev_gift', lambda m: (m.box((1.3, 1.3, 1.1), (0, 0, .55), ('#e8306a', '#ff7aa8'), bevel=.1), m.box((1.42, 1.42, .3), (0, 0, 1.12), ('#ff4a8a', '#ffa0c4'), bevel=.07), m.box((.28, 1.46, 1.3), (0, 0, .64), GO2, bevel=.04, glow=.2), m.box((1.46, .28, 1.3), (0, 0, .64), GO2, bevel=.04, glow=.2), m.mirror(lambda s: m.torus(.26, .09, (.26, 0, 1.5), GO2, rot=(pi/2, 0, 0), seg=14, sides=6, glow=.25))))
mk('ev_chute', lambda m: (m.sph(1.7, (0, 0, 3.4), lambda p: RAIN[int((math.atan2(p.y, p.x)+pi)/(2*pi)*11.99) % 6], seg=24, rings=12, fn=lambda v: (v.x, v.y, max(v.z, -.02)*.75)), m.ring(6, lambda i, a, p: m.tube([(p.x, p.y, 3.4), (p.x*.3, p.y*.3, 1.3)], .025, '#fff', sides=4), r=1.65)))
export('land.glb')
