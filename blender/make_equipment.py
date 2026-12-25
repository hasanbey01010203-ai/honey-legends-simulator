"""25 alet, 20 canta, 15 maske, 15 bot, 6 kanat, 3 planor, 8 zirh."""
from lib import *
reset()
W1, W2 = '#8a5a34', '#b98046'; ST, ST2 = '#aebccb', '#eef5fb'; GO, GO2 = '#e89a1a', '#ffd84a'
def handle(m, l=1.5, c=(W1, W2), r=.05, z0=-.35, wrap=None):
    m.cyl(r, r*.9, l, (0, 0, z0), c, seg=9, bevel=.015)
    if wrap: [m.cyl(r*1.25, r*1.25, .05, (0, 0, -.15+.09*i), wrap, seg=9) for i in range(4)]
    m.sph(r*1.4, (0, 0, z0), c[0], seg=8, rings=6)
def tool(n, fn, ao=.8): m = M(f'tool_{n}', ao=ao); fn(m); m.finish()
def flame(m, s, loc, c, g=.9, d=.1, rot=(0, 0, 0)): m.prism([(x*s, z*s) for x, z in FLAME], d, loc, c, glow=g, rot=rot)
def blade(m, w, l, c, z=.25, d=.08, g=0, curve=0, tip=.25, edge=None):
    n = 7; L = [(-w/2+curve*(i/n)**2, z+(l-tip)*i/n) for i in range(n+1)]; R = [(w/2+curve*(i/n)**2, z+(l-tip)*i/n) for i in range(n, -1, -1)]
    m.prism(L+[(curve*1.35+w*.2, z+l)]+R, d, (0, 0, 0), c, bevel=.03, glow=g)
    if edge: m.prism([(x*.4+curve*.0+(curve*(i/n)**2)*.6, zz) for i, (x, zz) in enumerate(L)]+[(x*.4+(curve*((n-i)/n)**2)*.6, zz) for i, (x, zz) in enumerate(R)], d*1.25, (0, 0, 0), edge, bevel=0, glow=max(g, .5))

T = [
 lambda m: (handle(m, 1.1), m.sph(.24, (0, -.02, .95), (W1, '#d9a56a'), seg=12, rings=8, fn=lambda v: (v.x, v.y*.7+max(0, .1-abs(v.x))*.0, v.z*1.2)), m.sph(.18, (0, -.13, .97), '#6b4226', seg=10, rings=7, scale=(1, .5, 1.2))),
 lambda m: (handle(m, 1.6), m.box((.75, .09, .1), (0, 0, 1.25), '#d9483b', bevel=.03), [m.tube([(x, 0, 1.25), (x, -.05, 1.45), (x, -.2, 1.55)], .025, ST, sides=6) for x in (-.32, -.16, 0, .16, .32)]),
 lambda m: (m.mirror(lambda s: (m.torus(.15, .04, (.14, 0, -.2), '#ff5a7a', seg=14, rot=(pi/2, 0, 0)), m.prism([(-.02, 0), (.1, .1), (.06, .95), (-.05, 1.05)], .05, (0, .03*s, 0), (ST, ST2), rot=(0, .16, 0)))), m.sph(.06, (0, 0, .12), GO2, seg=8, rings=6)),
 lambda m: (handle(m, 1.2, ('#3a7ad0', '#6ab0ff')), m.cyl(.12, .16, .2, (0, 0, .8), GO2, bevel=.03), m.cyl(.16, .24, .4, (0, 0, 1.0), ('#fff', '#ffe07a'), cuts=2, bevel=.05), m.ring(8, lambda i, a, p: m.cyl(.05, .02, .16, (p.x, p.y, 1.36), '#ffc93c', seg=6), r=.16)),
 lambda m: ([m.cyl(.055, .055, .36, (0, 0, -.35+.36*i), ('#8fae3f', '#b8d060'), seg=9, bevel=.015) for i in range(4)], [m.torus(.055, .015, (0, 0, -.35+.36*i), '#6a8a2f', seg=9, sides=5) for i in range(5)], m.cyl(.1, .32, .55, (0, 0, 1.05), ('#c9a24a', '#f0d780'), seg=12, cuts=2), m.torus(.14, .03, (0, 0, 1.15), '#d9483b', sides=6)),
 lambda m: (handle(m, 1.2), [m.torus(r, .065, (0, 0, .85+.12*i), (W1, '#d9a56a'), seg=14, sides=8) for i, r in enumerate((.14, .2, .23, .2, .13))], m.sph(.17, (0, 0, 1.1), '#ffb01f', seg=10, rings=8, scale=(1, 1, 1.6), glow=.25), m.cyl(.03, .005, .2, (.12, 0, .62), '#ffb01f', seg=6, rot=(pi, 0, 0), glow=.3)),
 lambda m: (handle(m, 1.3, ('#5a8a4a', '#8fc46a')), m.torus(.36, .035, (0, 0, 1.3), ST2, seg=22, sides=7, rot=(pi/2, 0, 0)), m.sph(.35, (0, .02, 1.3), '#e8fff4', seg=12, rings=8, rot=(-pi/2, 0, 0), fn=lambda v: (v.x*(1 if v.z < .02 else 1-v.z), v.y*(1 if v.z < .02 else 1-v.z), max(v.z*2.3, 0))), [m.torus(.35-.1*i, .012, (0, .02+.22*i, 1.3), '#9fd8c0', seg=16, sides=4, rot=(pi/2, 0, 0)) for i in range(3)]),
 lambda m: (handle(m, 1.3), m.prism([(-.3, 0), (.3, 0), (.3, .35), (0, .68), (-.3, .35)], .08, (0, 0, .9), (ST, ST2), bevel=.03), m.prism(ngon(6, .13), .11, (0, 0, 1.2), GO2), m.cyl(.09, .09, .16, (0, 0, .8), ST, bevel=.02)),
 lambda m: (handle(m, 1.4, wrap='#e8433f'), m.cyl(.3, .3, .85, (-.42, 0, 1.2), (GO, GO2), seg=6, rot=(0, pi/2, 0), bevel=.05), [m.cyl(.24, .24, .06, (x, 0, 1.2), '#ffb01f', seg=6, rot=(0, pi/2, 0), glow=.3) for x in (-.46, .42)]),
 lambda m: (handle(m, 1.5, ('#4a8a35', '#7ac04a')), m.ring(14, lambda i, a, p: m.petal(.34, .16, (.2*math.cos(a), -.03, 1.4+.2*math.sin(a)), '#ffc21f', rot=(pi/2, 0, 0) if 0 else (0, -a, 0), curl=0)), m.sph(.25, (0, -.03, 1.4), ('#5a3418', '#8a5528'), seg=12, rings=8, scale=(1, .4, 1)), m.petal(.35, .2, (0, 0, .7), '#66b840', rot=(0, -.5, 0)), m.petal(.35, .2, (0, 0, .5), '#66b840', rot=(0, -.5, pi))),
 lambda m: (m.cyl(.07, .09, 1.3, (0, 0, -.35), ('#d8c8a8', '#fff4e0')), m.sph(.42, (0, 0, .9), '#e8433f', seg=16, rings=10, fn=lambda v: (v.x, v.y, max(v.z, -.04))), [m.sph(.08, (.32*math.cos(a), .32*math.sin(a), 1.14), '#fff', seg=8, rings=5) for a in (0, 1.3, 2.6, 3.8, 5.1)], m.sph(.1, (0, 0, 1.31), '#fff', seg=8, rings=5, scale=(1, 1, .5))),
 lambda m: (m.cyl(.06, .06, 1.0, (0, 0, -.25), ST), m.box((.3, .36, .44), (0, 0, .35), ('#c8303a', '#ff5a5a'), bevel=.1), m.cyl(.1, .3, .4, (0, 0, .75), (ST, ST2), seg=14, bevel=.02), m.cyl(.24, .24, .02, (0, 0, 1.14), '#2a3040', seg=14), m.sph(.06, (0, -.19, .42), '#4affd2', seg=8, rings=6, glow=1), m.tube([(0, .18, .4), (0, .36, .2), (0, .24, -.1), (0, .05, -.2)], .045, '#3a4458')),
 lambda m: (handle(m, 1.7, ('#5a3fa0', '#8a6ad8')), m.prism([(0, .12), (.35, .16), (.7, .02), (1.0, -.35), (.68, -.16), (.35, -.06), (0, -.1)], .1, (0, 0, 1.3), ('#b86bff', '#ffb0fa'), glow=.5, bevel=.03), [m.gem(.07, .26, (.15+.2*i, 0, 1.42-.05*i*i), '#ff9bf5', rot=(0, .3+.25*i, 0), glow=.6) for i in range(3)], m.gem(.13, .4, (0, 0, 1.22), '#7fc8ff', glow=.5)),
 lambda m: (handle(m, 1.5, ('#5a9ad0', '#c4ecff')), m.gem(.17, .95, (0, 0, 1.0), '#a8ecff', tip=.7, glow=.4), m.mirror(lambda s: m.gem(.09, .42, (.08, 0, 1.05), '#d4f6ff', tip=.6, rot=(0, .7, 0), glow=.4)), m.torus(.1, .035, (0, 0, 1.02), '#fff', sides=6)),
 lambda m: (handle(m, .9, ('#d8f0e8', '#fff')), [m.petal(.95, .28, (0, .01*i, .5), ('#4ac8b0', '#d4fff0') if i % 2 else ('#2aa890', '#8ff0d8'), rot=(0, -pi/2+(i-3)*.27, 0), curl=0, pt=.75) for i in range(7)], m.sph(.08, (0, -.02, .5), GO2, seg=8, rings=6), m.tube([(0, 0, -.35), (.1, 0, -.5), (.05, 0, -.7)], .025, '#ff5a7a')),
 lambda m: (handle(m, .5, ('#2a1c1c', '#4a3030'), wrap='#ff7a2e'), m.box((.5, .14, .12), (0, 0, .2), GO, bevel=.04), blade(m, .28, 1.35, ('#c42a14', '#ff8a2e'), g=.45, edge='#ffe14a'), m.sph(.07, (0, -.08, .2), '#ff4a2e', glow=1)),
 lambda m: (handle(m, .55, ('#4a2a3a', '#7a3a55'), wrap='#fff'), m.cyl(.17, .17, .05, (0, 0, .18), GO2, bevel=.015), blade(m, .13, 1.6, (ST2, '#ffe0ec'), z=.22, d=.05, curve=.22, tip=.2, edge='#ff8fb5'), m.at((0, -.05, .2), (pi/2, 0, 0), .5), m.ring(5, lambda i, a, p: m.petal(.3, .24, (0, 0, 0), '#ff9dc0', rot=(0, -.2, a), pt=.65)), m.at()),
 lambda m: (handle(m, 1.4, ('#2a1c1c', '#5a3a30'), r=.065), m.box((.95, .5, .5), (0, 0, 1.2), ('#2a1a1a', '#5a3a34'), bevel=.09), [m.box((.97, .06, .06), (0, -.24, 1.1+.14*i), '#ff7a1f', bevel=0, glow=1, rot=(0, .15*(-1)**i, 0)) for i in range(2)], [m.box((.06, .52, .3), (x, 0, 1.2), '#ffb52e', bevel=0, glow=1) for x in (-.3, .3)], flame(m, .4, (0, 0, 1.44), '#ff8a2e', d=.14)),
 lambda m: (handle(m, 1.6, ('#2a4a8f', '#5a8ae0')), m.box((.62, .1, .1), (0, 0, 1.25), GO2, bevel=.03), [m.prism([(-.06, 0), (.06, 0), (.09, .3), (0, h), (-.09, .3)], .07, (x, 0, 1.28), ('#6ac8ff', '#e8faff'), glow=.45) for x, h in ((-.27, .5), (0, .72), (.27, .5))], m.sph(.1, (0, 0, 1.25), '#fff04a', glow=1)),
 lambda m: (handle(m, 1.5, ('#c8d8f0', '#fff')), m.sph(.62, (0, 0, 1.0), ('#a8d0ff', '#ffffff'), seg=16, rings=8, fn=lambda v: (v.x, v.y, max(v.z*.7, .0)+(.03 if v.z < .05 else 0))), m.ring(8, lambda i, a, p: m.sph(.15, (p.x, p.y, 1.03), '#fff', seg=8, rings=6), r=.52), m.sph(.1, (0, 0, 1.47), '#ffe14a', glow=.6)),
 lambda m: (handle(m, 1.0, (GO, GO2)), m.torus(.42, .07, (0, 0, 1.2), GO2, rot=(pi/2, 0, 0), seg=24, glow=.4), m.cyl(.3, .3, .08, (0, .04, 1.2), '#ff9b1f', seg=20, rot=(pi/2, 0, 0), glow=.8), m.ring(10, lambda i, a, p: m.cyl(.07, .004, .24, (p.x, 0, p.y+1.2), '#ffe14a', seg=5, rot=(0, pi/2-a, 0), glow=.8), r=.46)),
 lambda m: (handle(m, 1.7, ('#4a4a8a', '#8a8ad0')), m.prism(moon(.55), .09, (.15, 0, 1.3), ('#c8d4ff', '#fffbe0'), bevel=.03, glow=.6), m.prism(star(5, .13, .06), .1, (.32, 0, 1.3), '#ffe88a', glow=1)),
 lambda m: (handle(m, 1.5, ('#2a1f6a', '#6a4ad8')), m.sph(.26, (0, 0, 1.4), lambda p: (mix('#2a1f9a', '#ff5ad8', .5+.5*math.sin(p.z*14+p.x*9)), .5), seg=14, rings=10), m.torus(.42, .035, (0, 0, 1.4), '#ffe88a', rot=(.5, .3, 0), seg=24, sides=5, glow=.8), m.mirror(lambda s: m.tube([(.04, 0, 1.0), (.25, 0, 1.08), (.33, 0, 1.3)], [.05, .04, .01], '#8a6aff')), [m.prism(star(4, .08, .03), .03, p, '#fff', glow=1) for p in ((.35, -.1, 1.7), (-.38, .05, 1.62), (-.3, -.1, 1.12))]),
 lambda m: (handle(m, 1.8, ('#6a5a30', '#b8924a'), wrap='#7affd0'), m.prism([(0, 0), (.3, .22), (.75, .24), (1.1, 0), (.72, .06), (.3, .0), (.05, -.16)], .09, (0, 0, 1.35), ('#4ac8a0', '#c4ffe8'), glow=.55), m.box((.24, .2, .24), (0, 0, 1.33), '#d0aa5a', bevel=.04), m.box((.12, .22, .12), (0, 0, 1.33), '#7affd0', bevel=.02, glow=1), m.prism([(-.3, 0), (0, .12), (0, -.12)], .07, (0, 0, 1.33), '#d0aa5a')),
 lambda m: (handle(m, .55, (GO, GO2), wrap='#fff'), m.prism([(-.42, .06), (-.3, -.06), (0, -.02), (.3, -.06), (.42, .06), (.1, .12), (-.1, .12)], .16, (0, 0, .22), GO2, glow=.3), blade(m, .34, 1.65, ('#ffb01f', '#fff2a0'), g=.65, d=.1, edge='#ffffff'), m.prism(ngon(6, .12), .2, (0, 0, .24), '#4ae0ff', glow=1), m.mirror(lambda s: m.petal(.6, .22, (.1, 0, .3), '#fff', rot=(0, -.7, 0), curl=.1, glow=.5))),
]
for i, f in enumerate(T): tool(i, f)

# ---- CANTALAR: sirt noktasi (0,0,0), +Y'ye dogru buyur
def straps(m, c, w=.27): m.mirror(lambda s: (m.box((.1, .06, .74), (w, -.53, .02), c, bevel=.02), m.box((.1, .56, .06), (w, -.27, .38), c, bevel=.02)))
def pack(m, w, d, h, c, flap=None, z=0, bevel=.1, st='#5a3a28'): m.box((w, d, h), (0, d/2, z), c, bevel=bevel, seg=3); (m.box((w*1.04, d*1.08, h*.34), (0, d/2, z+h*.36), flap, bevel=bevel*.8, seg=3) if flap else 0); straps(m, st)
def hexes(m, d, z, c='#ffb01f', s=.12, g=.3): [m.prism(ngon(6, s), .05, (x*s*1.8, d, z+zz*s*1.55), c, glow=g) for x, zz in ((0, 0), (-.5, 1), (.5, 1), (1, 0), (-1, 0), (-.5, -1), (.5, -1))]
B = [
 lambda m: (pack(m, .5, .26, .46, (W1, W2), '#d9a56a'), m.sph(.045, (0, .29, .06), GO2, seg=6, rings=5)),
 lambda m: (m.cyl(.34, .4, .62, (0, .32, -.34), ('#a8743a', '#dcae66'), seg=14, cuts=3), [m.torus(.37+.012*i, .03, (0, .32, -.26+.2*i), '#8a5a2a', seg=14, sides=5) for i in range(3)], straps(m, W1), m.sph(.32, (0, .32, .28), '#ffd84a', seg=10, rings=6, scale=(1, 1, .45))),
 lambda m: (pack(m, .66, .36, .7, ('#3a7a4a', '#5aa86a'), '#d9483b'), m.box((.4, .12, .28), (0, .4, -.14), '#4a9a5a', bevel=.05), [m.sph(.04, (x, .4, .1), GO2, seg=6, rings=4) for x in (-.18, .18)]),
 lambda m: (m.cyl(.32, .32, .7, (0, .34, -.36), ('#ffb01f', '#ffd36a'), seg=16, bevel=.1, bseg=2, glow=.15), m.cyl(.27, .27, .12, (0, .34, .32), W2, seg=14, bevel=.03), m.box((.4, .04, .3), (0, .66, -.02), '#fff4d8', bevel=.02), m.prism(ngon(6, .1), .05, (0, .69, -.02), '#ff9b1f'), straps(m, W1)),
 lambda m: (pack(m, .8, .4, .78, ('#2f5fa8', '#5a9ae8'), '#ffd84a'), m.cyl(.13, .13, .84, (-.42, .22, .5), '#e8433f', rot=(0, pi/2, 0), bevel=.03), m.mirror(lambda s: m.box((.14, .3, .34), (.46, .2, -.14), '#3a7ad0', bevel=.05))),
 lambda m: (m.sph(.44, (0, .36, .0), ('#c8303a', '#ff5a5a'), seg=14, rings=10, scale=(1, .8, 1)), m.box((.06, .1, .8), (0, .7, 0), '#2a2030', bevel=.02), [m.sph(.09, (x, .66, z), '#2a2030', seg=8, rings=5, scale=(1, .4, 1)) for x, z in ((.2, .16), (-.2, .16), (.24, -.12), (-.24, -.12))], m.mirror(lambda s: m.tube([(.08, .3, .4), (.18, .25, .6)], .025, '#2a2030')), straps(m, '#2a2030')),
 lambda m: (pack(m, .8, .42, .8, ('#c98a1a', '#ffc93c'), None), hexes(m, .43, 0), m.box((.86, .46, .12), (0, .21, .42), W1, bevel=.04), m.box((.86, .46, .12), (0, .21, -.42), W1, bevel=.04)),
 lambda m: (m.cyl(.16, .24, .4, (0, .34, -.45), ('#d8c8a8', '#fff4e0')), m.sph(.5, (0, .34, -.1), '#e8433f', seg=16, rings=10, fn=lambda v: (v.x, v.y, max(v.z, -.05))), [m.sph(.1, (.4*math.cos(a), .34+.4*math.sin(a), .16), '#fff', seg=8, rings=5) for a in (.3, 1.4, 2.5, 4, 5.4)], m.sph(.12, (0, .34, .4), '#fff', seg=8, rings=5, scale=(1, 1, .5)), straps(m, W1)),
 lambda m: (m.mirror(lambda s: (m.cyl(.2, .2, .74, (.22, .28, -.38), (ST, ST2), seg=14, bevel=.06, bseg=2), m.cyl(.205, .205, .1, (.22, .28, -.05), '#4affd2', seg=14, glow=.9), m.cyl(.07, .07, .1, (.22, .28, .36), '#3a4458'))), m.tube([(-.22, .28, .46), (0, .28, .54), (.22, .28, .46)], .04, '#ff5a4a'), straps(m, '#3a4458')),
 lambda m: (m.box((.7, .3, .3), (0, .18, -.28), ('#4a3a8a', '#7a5ad0'), bevel=.08), [m.gem(r, h, (x, y, -.2), c, rot=(-.15, ry, 0), glow=.5) for r, h, x, y, ry, c in ((.17, .95, 0, .22, 0, '#b86bff'), (.13, .7, .24, .2, .3, '#ff8af0'), (.13, .7, -.24, .2, -.3, '#7fc8ff'), (.1, .5, .1, .34, .1, '#e8c8ff'))], straps(m, '#4a3a8a')),
 lambda m: (m.box((.82, .46, .74), (0, .25, 0), ('#8ad4f8', '#eafaff'), bevel=.07, glow=.15), m.box((.88, .5, .16), (0, .25, .4), '#fff', bevel=.07), [m.gem(.05, .24, (x, .48, .32), '#c4f4ff', rot=(pi, 0, 0), glow=.3) for x in (-.3, -.1, .1, .3)], m.prism(star(6, .2, .08), .04, (0, .5, -.05), '#4aa3e0'), straps(m, '#4aa3e0')),
 lambda m: (m.mirror(lambda s: (m.prism([(.03, -.4), (.3, -.36), (.42, .3), (.03, .4)], .4, (0, .22, 0), ('#ff8fb5', '#ffe0ec'), bevel=.06))), m.at((0, .46, 0), (-pi/2, 0, 0), 1), m.ring(5, lambda i, a, p: m.petal(.3, .26, (0, 0, 0), '#fff', rot=(0, -.2, a), pt=.65)), m.sph(.07, (0, 0, .03), '#ffd84a'), m.at(), straps(m, '#7a3a55')),
 lambda m: (m.box((.84, .46, .84), (0, .25, 0), ('#2a1a1a', '#5a3a34'), bevel=.1), [m.box((.06, .48, .5), (x, .26, z), '#ff7a1f', bevel=0, rot=(0, r, 0), glow=1) for x, z, r in ((-.2, .1, .4), (.18, -.08, -.5), (.02, .2, -.2))], flame(m, .55, (0, .3, .38), '#ffb52e', d=.18), flame(m, .4, (.22, .3, .38), '#ff5a1f', d=.14), straps(m, '#2a1a1a')),
 lambda m: ([m.sph(r, p, ('#c4dcff', '#fff'), seg=12, rings=8) for r, p in ((.36, (0, .36, 0)), (.27, (.32, .32, -.06)), (.27, (-.32, .32, -.06)), (.26, (.14, .36, .28)), (.23, (-.17, .36, .24)), (.22, (0, .5, -.22)))], straps(m, '#8ab8f0')),
 lambda m: (pack(m, .9, .5, .9, ('#8a5a1a', '#e8a83a'), None, st=GO2), hexes(m, .52, 0, '#ffe07a', .14, .6), m.mirror(lambda s: m.cyl(.1, .1, .8, (.5, .25, -.4), '#ffb01f', bevel=.04, glow=.4)), m.prism([(-.36, 0), (-.36, .24), (-.18, .12), (0, .3), (.18, .12), (.36, .24), (.36, 0)], .3, (0, .25, .44), GO2, glow=.3)),
 lambda m: (m.sph(.46, (0, .4, 0), ('#ff8a1f', '#ffe14a'), seg=16, rings=10, glow=.6), m.ring(12, lambda i, a, p: m.cyl(.08, .004, .26, (p.x, .4, p.y), '#ffc83a', seg=5, rot=(0, pi/2-a, 0), glow=.8), r=.48), straps(m, GO)),
 lambda m: (pack(m, .86, .46, .86, ('#24244a', '#5a5ab0'), '#c8d4ff', st='#c8d4ff'), m.prism(moon(.24), .06, (0, .48, -.12), '#fffbe0', glow=.9), [m.prism(star(4, .07, .025), .04, (x, .5, z), '#fff', glow=1) for x, z in ((.28, -.05), (-.28, -.3), (.24, -.32))]),
 lambda m: (m.sph(.48, (0, .42, 0), lambda p: (mix('#1a1258', '#d04ad8', .5+.5*math.sin(p.z*8+p.x*6)), .45), seg=18, rings=12), m.torus(.66, .06, (0, .42, 0), '#ffb0f0', rot=(.4, .25, 0), seg=28, sides=4, scale=(1, 1, .4), glow=.8), m.torus(.78, .03, (0, .42, 0), '#8ac8ff', rot=(.4, .25, 0), seg=28, sides=4, scale=(1, 1, .4), glow=.8), straps(m, '#6a4ad8')),
 lambda m: (m.box((.96, .5, .3), (0, .27, -.3), ('#8a6a35', '#d0aa5a'), bevel=.05), m.box((.8, .44, .3), (0, .27, 0), '#c49a4a', bevel=.05), m.box((.62, .38, .3), (0, .27, .28), '#d8b464', bevel=.05), m.box((.28, .4, .28), (0, .29, .02), '#7affd0', bevel=.04, glow=.9), m.mirror(lambda s: m.box((.1, .2, .5), (.52, .3, -.1), '#5ad0a0', bevel=.03, glow=.6)), straps(m, '#8a6a35')),
 lambda m: (m.cyl(.44, .5, .9, (0, .5, -.48), ('#ff9b1f', '#ffe88a'), seg=18, bevel=.14, bseg=3, glow=.4), m.cyl(.38, .38, .14, (0, .5, .42), GO2, seg=16, bevel=.04, glow=.2), m.ring(6, lambda i, a, p: m.cyl(.07, .004, .24, (p.x, p.y+.5, .54), GO2, seg=6, glow=.5), r=.32), hexes(m, 1.0, 0, '#fff', .13, .7), m.mirror(lambda s: m.petal(.75, .34, (.36, .5, .1), '#fff', rot=(0, -.5, .5), curl=.2, glow=.6)), straps(m, GO2)),
]
for i, f in enumerate(B): m = M(f'bag_{i}', ao=.8); f(m); m.finish()

# ---- MASKELER: bas pivotu; bas kutusu merkezi z=.42, yuz y=-.4
def cap(m, c, r=.5): m.box((1.0, .92, .26), (0, 0, .84), c, bevel=.12, seg=3)
def goggles(m, c, l, z=.45, g=.4): m.box((.94, .1, .1), (0, -.36, z), c, bevel=.02); m.mirror(lambda s: (m.cyl(.17, .17, .1, (.21, -.36, z), c, rot=(pi/2, 0, 0), bevel=.03), m.cyl(.125, .125, .12, (.21, -.36, z), l, rot=(pi/2, 0, 0), glow=g)))
K = [
 lambda m: (m.cyl(.8, .76, .05, (0, 0, .76), '#e9cf86', seg=20, bevel=.02), m.cyl(.47, .38, .3, (0, 0, .78), ('#dcbf70', '#f7e2a8'), seg=16, bevel=.08), m.cyl(.475, .46, .08, (0, 0, .81), '#3a7a4a', seg=16)),
 lambda m: (cap(m, ('#e89a1a', '#ffc93c')), m.box((.7, .4, .06), (0, -.56, .76), '#4a2f24', bevel=.03), m.mirror(lambda s: (m.tube([(.2, 0, .95), (.3, -.05, 1.2), (.4, -.15, 1.3)], .03, '#4a2f24'), m.sph(.09, (.4, -.16, 1.32), '#ffc93c', seg=8, rings=6)))),
 lambda m: (goggles(m, '#7a5230', '#8ff0ff'), cap(m, ('#7a5230', '#a8743a'))),
 lambda m: (m.sph(.72, (0, 0, .62), '#e8433f', seg=18, rings=10, fn=lambda v: (v.x, v.y, max(v.z*.85, .0))), [m.sph(.13, (.58*math.cos(a), .58*math.sin(a), .92), '#fff', seg=8, rings=5) for a in (.2, 1.5, 2.8, 4, 5.2)], m.sph(.15, (0, 0, 1.22), '#fff', scale=(1, 1, .5), seg=8, rings=5)),
 lambda m: m.ring(9, lambda i, a, p: (m.petal(.28, .2, (p.x, p.y, .78), ['#fff', '#ff9dc0', '#ffe14a'][i % 3], rot=(0, -.9, a), curl=.2), m.sph(.07, (p.x*1.02, p.y*1.02, .8), ['#ffd84a', '#fff', '#ff9b3d'][i % 3], seg=6, rings=5), m.petal(.2, .1, (p.x, p.y, .74), '#5ab84a', rot=(0, .3, a+.3))), r=.5),
 lambda m: (m.box((.98, .9, .5), (0, .02, .7), ('#3a4458', '#7a8aa0'), bevel=.14, seg=3), m.box((.8, .1, .24), (0, -.44, .47), '#4affd2', bevel=.05, glow=.9), m.mirror(lambda s: m.cyl(.13, .13, .12, (.48, 0, .42), '#ff9b3d', rot=(0, pi/2, 0), bevel=.03)), m.cyl(.02, .02, .3, (.4, .1, .95), '#3a4458'), m.sph(.06, (.4, .1, 1.27), '#ff5a4a', glow=1)),
 lambda m: ([m.gem(.12-.02*abs(i), .5-.09*abs(i), (.19*i, -.3+.05*abs(i), .74), ['#7fc8ff', '#b86bff', '#ff8af0', '#b86bff', '#7fc8ff'][i+2], rot=(.1, .15*i, 0), glow=.5) for i in range(-2, 3)], m.box((.98, .9, .1), (0, 0, .77), '#8a6ad8', bevel=.04)),
 lambda m: (m.box((1.02, .94, .3), (0, .02, .8), ('#4aa3e0', '#a8e0ff'), bevel=.13, seg=3), m.torus(.5, .11, (0, 0, .7), '#fff', seg=18, sides=8, scale=(1, .92, 1)), m.sph(.17, (0, 0, 1.05), '#fff', seg=10, rings=7), m.mirror(lambda s: m.box((.12, .3, .42), (.47, 0, .45), '#fff', bevel=.05))),
 lambda m: (m.prism([(-.44, .0), (.44, 0), (.42, .3), (.1, .22), (0, .3), (-.1, .22), (-.42, .3)], .12, (0, -.42, .36), ('#a8203a', '#ff4a4a'), bevel=.03), m.mirror(lambda s: m.tube([(.3, -.4, .7), (.45, -.45, .95), (.4, -.5, 1.2)], [.09, .06, .005], '#ffe0b0')), m.mirror(lambda s: m.box((.16, .04, .1), (.2, -.49, .5), '#ffe14a', bevel=.01, glow=.9)), m.box((.98, .9, .1), (0, .02, .72), '#3a1c1c', bevel=.04)),
 lambda m: (m.mirror(lambda s: (m.prism([(0, 0), (.3, 0), (.2, .4)], .1, (.12, -.1, .78), '#fff', bevel=.03), m.prism([(.07, .04), (.23, .04), (.18, .26)], .12, (.12, -.1, .78), '#ff9dc0', bevel=0))), m.box((.96, .9, .12), (0, 0, .78), '#fff', bevel=.05), m.prism([(-.4, .1), (.4, .1), (.3, -.1), (0, -.22), (-.3, -.1)], .06, (0, -.42, .32), '#fff', bevel=.02), m.sph(.05, (0, -.47, .32), '#ff5a8f'), m.mirror(lambda s: [m.box((.16, .03, .02), (.26, -.46, .28+.07*i), '#e84a6f', bevel=0, rot=(0, .2*(i-.5), 0)) for i in range(2)])),
 lambda m: ([m.sph(r, p, ('#c4dcff', '#fff'), seg=10, rings=7) for r, p in ((.32, (0, 0, .92)), (.26, (.32, 0, .86)), (.26, (-.32, 0, .86)), (.24, (.15, -.26, .86)), (.24, (-.16, -.26, .88)), (.26, (0, .28, .88)))], m.prism([(x*.5, z*.5) for x, z in BOLT], .07, (.3, -.46, .75), '#ffe14a', glow=1), m.torus(.5, .03, (0, 0, 1.3), '#ffe88a', glow=.9)),
 lambda m: (m.ring(11, lambda i, a, p: m.cyl(.1, .004, .5 if i % 2 else .34, (.5*math.cos(pi*i/10), .1, .5+.55*math.sin(pi*i/10)), '#ffc83a', seg=5, rot=(0, pi/2-pi*i/10, 0), glow=.7)), m.torus(.52, .06, (0, .1, .5), GO2, arc=pi, rot=(pi/2, 0, 0), glow=.4), m.box((.98, .9, .12), (0, 0, .78), GO, bevel=.04), m.sph(.1, (0, -.46, .8), '#ff5a1f', glow=.8)),
 lambda m: (m.box((1.0, .94, .3), (0, .04, .78), ('#1a1430', '#3a2a60'), bevel=.12, seg=3), m.box((.98, .3, .9), (0, .34, .4), '#241c44', bevel=.1), m.mirror(lambda s: (m.tube([(.36, -.1, .85), (.62, -.1, 1.05), (.6, -.2, 1.4)], [.1, .07, .005], '#8a5bff', glow=.5), m.box((.18, .05, .08), (.2, -.42, .46), '#c46bff', bevel=.01, glow=1, rot=(0, -.25, 0)))), m.box((.8, .05, .3), (0, -.41, .2), '#1a1430', bevel=.02)),
 lambda m: (m.sph(.66, (0, 0, .44), lambda p: (mix('#1a1258', '#a03ad8', .5+.5*math.sin(p.x*7+p.z*5)), .3), seg=18, rings=12, fn=lambda v: (v.x, max(v.y, -.3-.25*(abs(v.z) > .42)), v.z)), m.torus(.5, .05, (0, -.31, .44), GO2, rot=(pi/2, 0, 0), seg=20, sides=6, glow=.4), m.torus(.86, .04, (0, 0, .5), '#8ac8ff', rot=(.3, .2, 0), seg=28, sides=4, scale=(1, 1, .5), glow=.9), [m.prism(star(4, .08, .03), .04, p, '#fff', glow=1) for p in ((.4, -.45, .95), (-.5, -.35, .8), (.55, -.3, .2))]),
 lambda m: (m.cyl(.5, .54, .2, (0, 0, .74), GO2, seg=20, bevel=.03, glow=.25), m.ring(8, lambda i, a, p: (m.cyl(.1, .005, .42 if i % 2 == 0 else .3, (p.x, p.y, .92), GO2, seg=6, glow=.35), m.sph(.06, (p.x, p.y, 1.36 if i % 2 == 0 else 1.24), ['#4ae0ff', '#ff4a8f'][i % 2], glow=.9, seg=7, rings=5)), r=.48), m.prism(ngon(6, .15), .1, (0, -.52, .86), '#4ae0ff', glow=1), m.torus(.44, .035, (0, 0, 1.62), '#fff6c8', glow=1)),
]
for i, f in enumerate(K): m = M(f'mask_{i}', ao=.8); f(m); m.finish()

# ---- BOTLAR: kalca pivotu; ayak tabani z=-.86
Z = -.86
def boot(m, c, h=.38, sole='#3a2a24', cuff=None, toe=None, g=0):
    m.box((.46, .5, h), (0, 0, Z+h/2+.05), c, bevel=.09, seg=3, glow=g); m.box((.46, .3, .22), (0, -.3, Z+.15), toe or c, bevel=.09, seg=3, glow=g); m.box((.49, .76, .09), (0, -.12, Z+.045), sole, bevel=.03)
    if cuff: m.box((.51, .55, .11), (0, 0, Z+h+.05), cuff, bevel=.04)
F = [
 lambda m: boot(m, (W1, W2), .28, cuff='#d9a56a'),
 lambda m: (boot(m, ('#2a9a4a', '#5ad07a'), .5, '#1c5a2c', '#ffe14a')),
 lambda m: (boot(m, ('#d9483b', '#ff7a5a'), .26, '#fff', '#fff'), m.box((.48, .2, .05), (0, -.2, Z+.24), '#fff', bevel=.01)),
 lambda m: (boot(m, ('#e8c078', '#fff0c8'), .4, '#8a5a34'), [m.sph(.05, (0, -.27, Z+.2+.1*i), '#e8433f', seg=6, rings=4) for i in range(3)]),
 lambda m: (boot(m, ('#4a4a55', '#8a8a9a'), .42, '#2a2a30', GO2), [m.torus(.13, .025, (0, .3, Z+.1+.06*i), ST2, seg=12, sides=5) for i in range(3)]),
 lambda m: (boot(m, ('#c4a0e8', '#e8d0ff'), .4, '#e8433f', '#fff'), [m.sph(.07, (x, -.38, Z+.22), '#fff', seg=7, rings=5, scale=(1, 1, .5)) for x in (-.1, .12)]),
 lambda m: (boot(m, ('#7a3fe0', '#c98bff'), .42, '#3a2a7a'), [m.gem(.07, .26, (x, .0, Z+.36), '#ff9bf5', rot=(0, r, 0), glow=.6) for x, r in ((.22, .7), (-.22, -.7))]),
 lambda m: (boot(m, ('#5ab8f0', '#d4f4ff'), .5, '#fff', '#fff'), m.box((.05, .95, .1), (0, -.14, Z-.02), ST2, bevel=.01)),
 lambda m: (boot(m, ('#c42a14', '#ff8a2e'), .44, '#2a1414', g=.2), flame(m, .32, (0, .22, Z+.3), '#ffe14a', d=.08, rot=(0, 0, pi/2))),
 lambda m: (boot(m, ('#ff8fb5', '#ffe0ec'), .34, '#8a4a34', '#fff'), m.box((.5, .8, .07), (0, -.12, Z-.03), W2, bevel=.02), m.at((0, -.4, Z+.27), (0, 0, 0), .5), m.ring(5, lambda i, a, p: m.petal(.25, .2, (0, 0, 0), '#fff', rot=(0, -.3, a))), m.at()),
 lambda m: (boot(m, ('#a8d0ff', '#fff'), .36, '#8ab8f0'), [m.sph(.13, p, '#fff', seg=8, rings=6) for p in ((.2, .1, Z+.1), (-.2, .1, Z+.1), (0, .25, Z+.12), (.18, -.25, Z+.08), (-.18, -.25, Z+.08))]),
 lambda m: (boot(m, ('#ffb01f', '#fff2a0'), .42, GO, GO2, g=.3), m.petal(.5, .24, (.22, .1, Z+.4), '#fff', rot=(0, -.6, .7), curl=.2, glow=.5), m.petal(.5, .24, (-.22, .1, Z+.4), '#fff', rot=(0, -.6, pi-.7), curl=.2, glow=.5)),
 lambda m: (boot(m, ('#1a1430', '#4a3a80'), .5, '#0e0a18', '#8a5bff'), [m.box((.5, .1, .04), (0, -.2, Z+.2+.12*i), '#c46bff', bevel=0, glow=1) for i in range(3)]),
 lambda m: (boot(m, ('#2a1f7a', '#d04ad8'), .5, '#8ac8ff', g=.3), m.torus(.38, .035, (0, -.05, Z+.4), '#ffe88a', rot=(.2, .1, 0), sides=5, glow=.9)),
 lambda m: (boot(m, ('#e89a1a', '#ffe88a'), .54, '#fff', '#fff', g=.25), m.prism(ngon(6, .11), .06, (0, -.27, Z+.4), '#4ae0ff', glow=1), m.petal(.65, .3, (.22, .1, Z+.45), '#fff', rot=(0, -.8, .6), curl=.2, glow=.7), m.petal(.65, .3, (-.22, .1, Z+.45), '#fff', rot=(0, -.8, pi-.6), curl=.2, glow=.7)),
]
for i, f in enumerate(F): m = M(f'boot_{i}', ao=.7); f(m); m.finish()

# ---- KANATLAR (sag taraf, +X)
def feathers(m, n, l, w, c1, c2, g): [m.petal(l*(1-.5*abs(i/n-.35)), w, (0, .02*i, .0), mix(c1, c2, i/(n-1)), rot=(pi/2, -1.05+1.5*i/(n-1), .25), curl=.14, pt=.68, glow=g) for i in range(n)]
V = [
 lambda m: (m.petal(1.2, .6, (0, 0, 0), '#e4f8ff', rot=(pi/2, -.6, .3), curl=.1, pt=.65, glow=.15), m.petal(.8, .45, (0, 0, -.05), '#c8f0ff', rot=(pi/2, .15, .3), curl=.1, pt=.65, glow=.15)),
 lambda m: feathers(m, 6, 1.4, .32, '#ffffff', '#a8d8ff', .15),
 lambda m: (m.petal(1.5, 1.0, (0, 0, 0), '#ff8fb5', rot=(pi/2, -.65, .3), curl=.1, pt=.7, glow=.25), m.petal(1.1, .8, (0, 0, -.1), '#ffd0e4', rot=(pi/2, .35, .3), curl=.1, pt=.7, glow=.25), m.sph(.14, (.85, .28, .62), '#fff', scale=(1, .5, 1), glow=.6)),
 lambda m: [m.gem(.14, 1.6-.2*i, (0, .03*i, 0), ['#7fc8ff', '#9b8bff', '#c98bff', '#ff8af0', '#ffc4fa'][i], seg=4, tip=.55, rot=(0, .45+.36*i, .2), glow=.55) for i in range(5)],
 lambda m: (feathers(m, 8, 1.75, .36, '#ffe14a', '#ff3a1f', .75), m.sph(.13, (0, 0, 0), '#fff6c8', glow=1)),
 lambda m: (feathers(m, 9, 2.0, .38, '#ffffff', '#ffd84a', .6), feathers(m, 6, 1.2, .3, '#8ae8ff', '#d08aff', .8), m.prism(star(5, .2, .09), .08, (0, .05, 0), '#fff', glow=1)),
]
for i, f in enumerate(V): m = M(f'wing_{i}', ao=0); f(m); m.finish()

def glider(i, c1, c2, c3, g=0):
    m = M(f'glider_{i}', ao=.4); n = 8
    for s in (-1, 1):
        for k in range(n):
            a, b = k/n, (k+1)/n
            f = lambda t: (s*2.3*t, .35*t*t*2, .55-.35*t*t)
            p, q = f(a), f(b); l = lambda t: 1.35*(1-t*.65)
            bm = bmesh.new(); vs = [bm.verts.new(v) for v in ((p[0], p[1]-.6, p[2]), (q[0], q[1]-.6, q[2]), (q[0], q[1]-.6+l(b), q[2]-.12), (p[0], p[1]-.6+l(a), p[2]-.12))]
            vs2 = [bm.verts.new(v.co+Vector((0, 0, -.05))) for v in vs]
            bm.faces.new(vs if s < 0 else vs[::-1]).normal_flip(); bm.faces.new(vs2[::-1] if s < 0 else vs2).normal_flip()
            for j in range(4): bm.faces.new((vs[j], vs[(j+1) % 4], vs2[(j+1) % 4], vs2[j]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
            m.add(bm, [c1, c2][k % 2] if k < n-1 else c3, glow=g, smooth=False)
    m.mirror(lambda s: m.tube([(0, -.6, .54), (1.1, -.42, .44), (2.3, .1, .2)], .045, W1)); m.tube([(-.55, -.1, -.1), (.55, -.1, -.1)], .045, W1)
    m.mirror(lambda s: m.tube([(.5, -.1, -.1), (.35, -.2, .52)], .03, W2)); m.prism(ngon(6, .22), .06, (0, 0, .56), GO2, rot=(pi/2, 0, 0), glow=.3); m.finish()
glider(0, '#ffc93c', '#4a2f24', '#fff'); glider(1, '#ff8fb5', '#fff', '#ff5a8f', .1); glider(2, '#3a2a8f', '#d04ad8', '#ffe88a', .5)

# ---- ZIRHLAR: _t govde (pivot kalca, govde merkezi z=.42), _s omuz (sol kol pivotu)
def armor(i, c, tr, body=None, sh=None, g=0):
    m = M(f'armor_{i}_t', ao=.7); m.box((1.0, .58, .62), (0, 0, .54), c, bevel=.12, seg=3, glow=g); m.box((1.02, .6, .1), (0, 0, .2), tr, bevel=.03); m.box((.4, .62, .1), (0, 0, .83), tr, bevel=.03)
    if body: body(m)
    m.finish(); s = M(f'armor_{i}_s', ao=.7); s.box((.5, .54, .3), (.03, 0, .0), c, bevel=.12, seg=3, glow=g); s.box((.52, .56, .06), (.03, 0, -.12), tr, bevel=.02)
    if sh: sh(s)
    s.finish()
FR = -.3
armor(0, (W1, W2), '#d9a56a', lambda m: [m.box((.06, .04, .3), (x, FR, .54), '#5a3a28', bevel=.01) for x in (-.2, .2)])
armor(1, ('#e89a1a', '#ffd36a'), '#7a4a2a', lambda m: [m.prism(ngon(6, .12), .06, (x, FR, z), '#ffb01f', glow=.3) for x, z in ((0, .54), (-.21, .54), (.21, .54), (-.1, .72), (.1, .72), (-.1, .36), (.1, .36))])
armor(2, ('#7a8aa0', '#dce6f0'), '#d9483b', lambda m: m.prism([(-.18, .16), (.18, .16), (.18, -.04), (0, -.24), (-.18, -.04)], .06, (0, FR, .56), '#d9483b'), lambda s: s.cyl(.08, .005, .26, (.12, 0, .12), '#eef5fb', seg=6, rot=(0, .5, 0)))
armor(3, ('#6a3fc0', '#c98bff'), '#ff9bf5', lambda m: [m.gem(.1, .34, (x, FR+.04, .4), '#ff9bf5', rot=(.15, r, 0), glow=.6) for x, r in ((0, 0), (.16, .4), (-.16, -.4))], lambda s: [s.gem(.1, .4-.08*k, (.02+.12*k, 0, .08), '#b86bff', rot=(0, .4+.4*k, 0), glow=.6) for k in range(3)], .1)
armor(4, ('#5ab0e8', '#e8faff'), '#fff', lambda m: (m.torus(.46, .13, (0, 0, .84), '#fff', scale=(1, .75, 1)), m.prism(star(6, .2, .07), .06, (0, FR, .5), '#4aa3e0', glow=.5)), lambda s: [s.gem(.06, .3, (.0+.12*k, 0, .1), '#c4f4ff', rot=(0, .2+.3*k, 0), glow=.5) for k in range(3)])
armor(5, ('#2a1414', '#6a3028'), '#ffb52e', lambda m: [m.box((.06, .04, .4), (x, FR, .54), '#ff7a1f', bevel=0, rot=(0, r, 0), glow=1) for x, r in ((-.2, .4), (0, -.2), (.2, -.5))], lambda s: flame(s, .45, (.05, 0, .1), '#ff8a2e', d=.14))
armor(6, ('#1f1660', '#8a4ae0'), '#ffe88a', lambda m: (m.prism(star(5, .2, .09), .06, (0, FR, .54), '#ffe88a', glow=1), [m.prism(star(4, .06, .02), .05, (x, FR, z), '#fff', glow=1) for x, z in ((.3, .7), (-.32, .38), (.28, .36))]), lambda s: s.torus(.34, .03, (.03, 0, .1), '#8ac8ff', rot=(0, .4, 0), glow=1, sides=5), .3)
armor(7, ('#e8a01f', '#fff2a0'), '#fff', lambda m: (m.prism(ngon(6, .2), .07, (0, FR, .54), '#4ae0ff', glow=1), m.mirror(lambda s: m.petal(.4, .2, (.14, FR, .54), '#fff', rot=(0, -.5, 0), curl=.1, glow=.6))), lambda s: [s.petal(.5, .2, (.05, .06*k, .1), '#fff', rot=(0, -.5-.3*k, .2), curl=.1, glow=.5) for k in range(3)], .25)
export('equipment.glb')
