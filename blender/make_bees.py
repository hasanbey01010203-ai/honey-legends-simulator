"""62 ozgun ari. Her ari: <id> govde + <id>_wing (pivot kanat kokunde)."""
from lib import *
reset()

def bee(id, c1, c2, belly=None, wing='#dff4ff', eye='#1b1420', shape=.62, long=1, fat=1, bands=3, fuzz=None, extra=None, wingf='round', glow=0, wglow=.15, face='cute', pattern=None, ant='ball', antc=None):
    m = M(id, ao=.8)
    belly = belly or c1
    def col(p):
        if pattern: return pattern(p)
        y = p.y
        if y < -.16: return (c1, glow) if fuzz is None or p.z < .1 or y < -.3 else (fuzz, glow)
        k = math.floor((y+.16)/(.62/(bands*2-1)))
        return (c2, glow) if k % 2 == 0 else (c1, glow)
    m.sph(.46, (0, 0, 0), col, seg=18, rings=16, e=shape, rot=(pi/2, 0, 0) and (0, 0, 0), scale=(.92*fat, 1.18*long, .88*fat))
    # tuylu yaka
    fz = fuzz or mix(c1, '#ffffff', .45)
    m.ring(9, lambda i, a, p: m.sph(.13, (p.x*fat, -.2*long, p.z if 0 else p.y*fat), fz, seg=8, rings=5, scale=(1, .8, 1)), r=.33)
    y = -.5*long
    if face == 'cute':
        for x in (-1, 1):
            m.sph(.125, (x*.2, y+.03, .07), eye, seg=10, rings=8, scale=(.85, .55, 1.15))
            m.sph(.042, (x*.2-.03, y-.035, .125), '#fff', seg=6, rings=5, glow=.6)
            m.sph(.02, (x*.2+.035, y-.038, .03), '#fff', seg=5, rings=4, glow=.6)
            m.sph(.06, (x*.31, y+.05, -.08), '#ff8fa3', seg=8, rings=5, scale=(1, .4, .6))
    elif face == 'fierce':
        for x in (-1, 1):
            m.prism([(-.12, .0), (.12, .1), (.1, -.1), (-.08, -.12)] if x > 0 else [(.12, .0), (-.12, .1), (-.1, -.1), (.08, -.12)], .08, (x*.2, y+.0, .07), eye, glow=.9)
            m.sph(.03, (x*.18, y-.045, .05), '#fff', seg=5, rings=4, glow=1)
    elif face == 'cyclops':
        m.sph(.2, (0, y+.06, .06), '#fff', seg=12, rings=9, scale=(1, .5, 1)); m.sph(.11, (0, y-.03, .06), eye, seg=10, rings=7, scale=(1, .4, 1), glow=.8); m.sph(.04, (-.04, y-.07, .11), '#fff', seg=6, rings=4, glow=1)
    elif face == 'sleepy':
        for x in (-1, 1): m.torus(.09, .022, (x*.2, y+.0, .07), '#2a2030', seg=8, sides=5, arc=pi, rot=(pi/2, pi, 0)); m.sph(.06, (x*.31, y+.05, -.06), '#ff8fa3', seg=8, rings=5, scale=(1, .4, .6))
    elif face == 'robot':
        m.box((.6, .1, .24), (0, y+.0, .07), '#20283a', bevel=.05); [m.box((.13, .06, .1), (x*.15, y-.05, .07), eye, bevel=.02, glow=1) for x in (-1, 1)]
    if face != 'robot': m.tube([(-.06, y-.0, -.07), (0, y-.02, -.1), (.06, y-.0, -.07)], .014, '#3a2230', sides=5)
    # antenler
    antc = antc or c2
    def an(q):
        m.tube([(.12, -.36*long, .32), (.17, -.46*long, .5), (.24, -.6*long, .58)], [.028, .024, .02], '#2b2230', sides=6)
        t = (.25, -.62*long, .59)
        if ant == 'ball': m.sph(.07, t, antc, seg=8, rings=6, glow=.25)
        elif ant == 'star': m.prism(star(5, .13, .06), .06, t, antc, glow=.7)
        elif ant == 'gem': m.gem(.07, .2, (t[0], t[1], t[2]-.06), antc, glow=.6)
        elif ant == 'heart': m.prism(heart(.12), .07, t, antc, glow=.3)
        elif ant == 'flame': m.prism([(x*.35, z*.35) for x, z in FLAME], .06, (t[0], t[1], t[2]-.08), antc, glow=.8)
        elif ant == 'leaf': m.petal(.24, .15, (t[0], t[1], t[2]), antc)
        elif ant == 'bolt': m.prism([(x*.42, z*.42) for x, z in BOLT], .06, (t[0], t[1], t[2]+.08), antc, glow=.9)
    m.mirror(an)
    m.cyl(.07, .005, .24, (0, .5*long, -.02), '#3a2f3a', seg=8, rot=(-pi/2, 0, 0))
    m.mirror(lambda q: [m.sph(.06, (.2, yy, -.4*fat), '#3a2c34', seg=6, rings=5, scale=(.8, .8, 1.3)) for yy in (-.22, 0, .22)])
    if extra: extra(m)
    m.finish(rays=14)
    w = M(id+'_wing', pivot=(.12, -.05, .36), ao=0)
    ed = mix(wing, '#ffffff', .5)
    if wingf == 'round':
        w.petal(.78, .52, (.12, -.05, .36), wing, th=.02, curl=.16, pt=.62, glow=wglow); w.petal(.5, .36, (.12, .12, .34), ed, th=.02, curl=.1, rot=(0, 0, .55), glow=wglow)
    elif wingf == 'sharp':
        w.petal(.95, .34, (.12, -.05, .36), wing, th=.02, curl=.22, pt=.4, rot=(0, 0, .2), glow=wglow); w.petal(.62, .26, (.12, .08, .34), ed, th=.02, curl=.1, pt=.4, rot=(0, 0, .75), glow=wglow)
    elif wingf == 'crystal':
        for a, l in ((-.15, .85), (.35, .7), (.85, .5)): w.gem(.09, l, (.12, -.05, .36), wing, seg=4, tip=.5, rot=(0, pi/2-.2, a), glow=max(wglow, .3))
    elif wingf == 'feather':
        for i in range(5): w.petal(.9-.11*i, .2, (.12, -.05+.05*i, .36-.01*i), mix(wing, ed, i/4), th=.02, curl=.2, pt=.6, rot=(0, 0, -.1+.27*i), glow=wglow)
    elif wingf == 'butter':
        w.petal(.8, .66, (.12, -.05, .36), wing, th=.02, curl=.2, pt=.7, rot=(0, 0, -.25), glow=wglow); w.petal(.62, .5, (.12, .1, .35), ed, th=.02, curl=.12, pt=.68, rot=(0, 0, .8), glow=wglow); w.sph(.09, (.6, -.2, .45), ed, seg=8, rings=4, scale=(1, 1, .3), glow=.5)
    elif wingf == 'gear':
        w.box((.7, .16, .04), (.45, -.03, .4), wing, bevel=.02); w.box((.5, .12, .03), (.36, .14, .39), ed, bevel=.015); w.sph(.07, (.12, 0, .38), '#ff5a4a', glow=.8, seg=8, rings=6)
    w.finish()

def crown(m, c='#ffcf3a', z=.42, r=.2, g=.15, gem='#ff4a6a'):
    m.cyl(r, r*1.08, .1, (0, -.16, z-.04), c, seg=12, bevel=.015, glow=g)
    m.ring(6, lambda i, a, p: (m.cyl(.055, .004, .17, (p.x, p.y-.16, z+.05), c, seg=6, glow=g), m.sph(.03, (p.x, p.y-.16, z+.22), gem, seg=6, rings=4, glow=.5)), r=r*.95)
def spikes(m, c, n=4, h=.3, g=.4, r=.08, y0=-.1, y1=.4, z=.36): [m.gem(r*(1-.12*i), h*(1-.13*i), (0, y0+(y1-y0)*i/(n-1), z-.05*i-.02), c, seg=5, tip=.6, rot=(-.45, 0, 0), glow=g) for i in range(n)]
def halo(m, c, z=.72, r=.26, g=1): m.torus(r, .03, (0, -.15, z), c, seg=20, sides=6, glow=g)
def horns(m, c, g=.1, l=.34): m.mirror(lambda q: m.tube([(.16, -.2, .36), (.3, -.2, .5), (.32, -.26, .5+l*.7)], [.075, .055, .005], c, sides=7, glow=g))
def bow(m, c): m.mirror(lambda q: m.sph(.12, (.13, -.2, .5), c, seg=8, rings=6, scale=(1.1, .5, .8), rot=(0, .3, 0))); m.sph(.055, (0, -.24, .5), mix(c, '#fff', .4), seg=8, rings=6)
def hat(m, c, b, h=.26): m.cyl(.3, .3, .04, (0, -.12, .38), c, bevel=.015); m.cyl(.19, .17, h, (0, -.12, .4), c, bevel=.03); m.cyl(.196, .194, .07, (0, -.12, .42), b)

# ---- COMMON (10)
bee('b_basic', '#ffc93c', '#4a2f24')
bee('b_honey', '#ffb01f', '#c2590c', fuzz='#ffe7a8', extra=lambda m: (m.sph(.17, (0, .1, .46), '#ffa511', seg=10, rings=7, scale=(1.3, 1.3, .5), glow=.2), m.tube([(.2, .1, .44), (.33, .1, .3), (.35, .1, .12)], [.05, .05, .07], '#ffa511', glow=.2)))
bee('b_clover', '#8fd94f', '#3a7a35', ant='leaf', antc='#4fbf4a', fuzz='#e4ffc4', extra=lambda m: [m.prism(heart(.13), .05, (.13*math.cos(a), -.3, .55+.13*math.sin(a)), '#4fc24d', rot=(0, pi/2-a, 0)) for a in (0, pi/2, pi, 3*pi/2)])
bee('b_daisy', '#fff6e0', '#f2b632', fuzz='#ffffff', extra=lambda m: (m.ring(8, lambda i, a, p: m.petal(.2, .1, (0, -.1, .43), '#fff', rot=(0, -.2, a), curl=.1)), m.sph(.08, (0, -.1, .46), '#ffc21f', seg=8, rings=5)))
bee('b_farmer', '#e8b04a', '#7a4a2a', extra=lambda m: (m.cyl(.46, .42, .03, (0, -.12, .38), '#e9cf86', bevel=.01), m.cyl(.24, .19, .2, (0, -.12, .39), '#f0d995', bevel=.04), m.cyl(.246, .236, .06, (0, -.12, .4), '#d9483b')))
bee('b_scout', '#5fb0e8', '#23456e', extra=lambda m: (m.mirror(lambda q: m.cyl(.1, .1, .07, (.2, -.38, .3), '#7a5230', rot=(pi/2-.2, 0, 0))), m.mirror(lambda q: m.cyl(.075, .075, .075, (.2, -.39, .3), '#aef0ff', rot=(pi/2-.2, 0, 0), glow=.4)), m.torus(.4, .035, (0, -.12, .16), '#7a5230', rot=(1.1, 0, 0))))
bee('b_sprout', '#c9e86a', '#7b9a35', shape=.8, extra=lambda m: (m.tube([(0, -.1, .38), (.02, -.1, .58)], .03, '#5aa83a'), m.petal(.32, .2, (.02, -.1, .58), '#66cf45', rot=(0, -.3, .3)), m.petal(.32, .2, (.02, -.1, .58), '#7ee05a', rot=(0, -.3, pi+.3))))
bee('b_brick', '#d9694a', '#a33d2a', shape=.32, long=.95, wing='#f7d9c4', bands=2, extra=lambda m: [m.box((.24, .26, .13), (x, y, .45), c, bevel=.03) for x, y, c in ((-.14, -.05, '#c9563a'), (.14, -.05, '#e07a55'), (0, .23, '#d9694a'))])
bee('b_sleepy', '#b9a4e8', '#6a55a8', face='sleepy', fat=1.06, extra=lambda m: (m.cyl(.27, .05, .42, (0, -.1, .36), '#5b7be0', seg=12, cuts=3, fn=lambda v: (v.x+v.z*v.z*.9, v.y, v.z)), m.torus(.26, .06, (0, -.1, .38), '#fff', sides=6), m.sph(.08, (.17, -.1, .8), '#fff', seg=8, rings=6)))
bee('b_berry', '#e84a6f', '#8f1f45', fuzz='#ffc4d2', shape=.75, ant='leaf', antc='#4fae4a', extra=lambda m: ([m.sph(.022, (.41*math.sin(a)*math.cos(b), .5*math.sin(b)*.9, .4*math.cos(a)), '#ffe08a', seg=5, rings=4) for a in (-1.2, -.6, .6, 1.2) for b in (-.1, .35, .7)], m.ring(6, lambda i, a, p: m.petal(.2, .1, (0, -.02, .39), '#56b84c', rot=(0, .15, a)))))
# ---- RARE (9)
bee('b_frost', '#bfeaff', '#4aa3e0', wing='#e6fbff', wingf='crystal', fuzz='#ffffff', ant='gem', antc='#8fe3ff', extra=lambda m: spikes(m, '#a8ecff', 4, .4))
bee('b_ember', '#ff7a2e', '#5a1f18', wing='#ffd0a0', ant='flame', antc='#ffb02e', extra=lambda m: [m.prism([(x*.5, z*.5) for x, z in FLAME], .07, (0, y, .36), '#ff5a1f' if i % 2 else '#ffb52e', rot=(0, 0, .8*i), glow=.8) for i, y in enumerate((-.1, .12, .3))])
bee('b_aqua', '#3fd0d8', '#1c6fa8', wing='#c4fbff', wingf='butter', extra=lambda m: (m.prism([(-.05, 0), (.3, 0), (.36, .34), (.12, .2)], .06, (0, .08, .38), '#1c8fc8', rot=(0, 0, pi/2)), m.mirror(lambda q: m.petal(.3, .2, (.36, 0, 0), '#8ff0ff', rot=(0, .3, .5)))))
bee('b_ninja', '#33384a', '#15171f', wingf='sharp', wing='#aeb8d8', face='fierce', eye='#ff4a4a', fuzz='#c43040', extra=lambda m: (m.torus(.43, .06, (0, -.3, .13), '#d8324a', rot=(pi/2-.1, 0, 0), scale=(.95, .95, 1)), m.petal(.5, .14, (.1, .08, .34), '#d8324a', rot=(0, -.4, 1.2)), m.petal(.45, .12, (.1, .08, .34), '#b8203a', rot=(0, -.1, 1.7)), m.at((-.1, .2, .42), (0, .9, 0)), m.box((.05, .05, .7), (0, 0, 0), '#c8d0e0', bevel=.01), m.box((.16, .1, .04), (0, 0, .3), '#ffcf3a', bevel=.01), m.at()))
bee('b_mush', '#fff0dc', '#c8a988', fuzz='#fff', shape=.85, extra=lambda m: (m.sph(.42, (0, -.05, .34), '#e8433f', seg=16, rings=10, fn=lambda v: (v.x, v.y, max(v.z*.8, -.03))), [m.sph(.075, (.34*math.cos(a)*.8, -.05+.34*math.sin(a)*.8, .51), '#fff', seg=8, rings=5, scale=(1, 1, .5)) for a in (0, 1.25, 2.5, 3.8, 5)], m.sph(.09, (0, -.05, .66), '#fff', seg=8, rings=5, scale=(1, 1, .5))))
bee('b_music', '#ff7ac8', '#7a3a9a', ant='heart', antc='#ffe14a', extra=lambda m: (m.torus(.4, .045, (0, -.12, .1), '#fff', arc=pi, rot=(pi/2, 0, 0)), m.mirror(lambda q: (m.cyl(.16, .16, .12, (.36, -.12, .08), '#6a5bff', bevel=.03, rot=(0, pi/2, 0)), m.cyl(.09, .09, .13, (.37, -.12, .08), '#fff', rot=(0, pi/2, 0), glow=.4)))))
bee('b_cactus', '#6cc45a', '#3f8f45', shape=.7, fuzz='#ffd0e4', extra=lambda m: ([m.cyl(.015, .002, .12, (.42*math.sin(a), y, .4*math.cos(a)), '#fff8dc', seg=5, rot=(0, a, 0)) for a in (-1.6, -1, -.5, .5, 1, 1.6) for y in (-.05, .2, .38)], m.ring(6, lambda i, a, p: m.petal(.17, .11, (0, -.05, .42), '#ff6ab0', rot=(0, -.6, a))), m.sph(.05, (0, -.05, .47), '#ffe14a', seg=6, rings=4)))
bee('b_pirate', '#e8c15a', '#2a2433', face='cute', extra=lambda m: (m.prism([(-.5, 0), (-.34, .26), (0, .36), (.34, .26), (.5, 0), (0, .08)], .14, (0, -.22, .36), '#22202c', bevel=.03), m.prism(ngon(8, .08), .05, (0, -.32, .54), '#fff'), m.box((.22, .06, .2), (.2, -.55, .07), '#15131a', bevel=.03), m.tube([(-.3, -.42, .3), (.1, -.52, .2), (.36, -.38, .1)], .018, '#15131a', sides=5)))
bee('b_bubble', '#c9f2ff', '#ffb3e6', wing='#ffffff', wingf='butter', shape=1, fuzz='#ffe8fa', extra=lambda m: [m.sph(r, p, c, seg=10, rings=7, glow=.45) for r, p, c in ((.12, (.32, .2, .42), '#a8ecff'), (.08, (-.34, .1, .46), '#ffc4f0'), (.1, (-.1, .35, .5), '#d4c4ff'), (.06, (.1, -.02, .6), '#c4ffe8'))])
# ---- EPIC (8)
bee('b_thunder', '#ffe14a', '#3a3f6e', wingf='sharp', wing='#fff6a8', wglow=.5, ant='bolt', antc='#fff04a', face='fierce', eye='#6ae8ff', extra=lambda m: (m.mirror(lambda q: m.prism([(x*.8, z*.8) for x, z in BOLT], .08, (.36, .16, .44), '#fff04a', rot=(0, .5, .3), glow=.9)), m.prism([(x*.9, z*.9) for x, z in BOLT], .09, (0, .14, .66), '#ffd91f', glow=.9, rot=(0, 0, pi/2))))
bee('b_crystal', '#c98bff', '#7a3fe0', wingf='crystal', wing='#e8c8ff', ant='gem', antc='#ff9bf5', fuzz='#efdcff', extra=lambda m: [m.gem(r, h, (x, y, .3), c, rot=(rx, ry, 0), glow=.45) for r, h, x, y, rx, ry, c in ((.12, .55, 0, .1, -.2, 0, '#b86bff'), (.09, .4, .2, .05, -.1, .5, '#ff8af0'), (.09, .4, -.2, .05, -.1, -.5, '#7fc8ff'), (.08, .35, .08, .32, -.7, .2, '#d9a8ff'), (.08, .32, -.1, .3, -.6, -.3, '#9b8bff'))])
bee('b_sakura', '#ffc4d9', '#d9658f', wing='#ffe4ee', wingf='butter', fuzz='#fff', ant='heart', antc='#ff8fb5', extra=lambda m: [(m.at(p, (0, 0, 0), s), m.ring(5, lambda i, a, q: m.petal(.24, .2, (0, 0, 0), '#ff9dc0', rot=(0, -.35, a), pt=.65)), m.sph(.05, (0, 0, .03), '#ffe14a', seg=6, rings=4), m.at()) for p, s in (((0, -.1, .44), 1), ((.22, .16, .38), .65), ((-.22, .2, .36), .6))])
bee('b_robot', '#aab8c8', '#4a5a70', shape=.35, wingf='gear', wing='#8fa3b8', face='robot', eye='#4affd2', bands=2, fuzz='#7a8aa0', ant='ball', antc='#ff5a4a', extra=lambda m: (m.box((.4, .3, .14), (0, .1, .43), '#5a6a80', bevel=.04), m.cyl(.1, .1, .1, (0, .1, .5), '#4affd2', glow=.9, bevel=.02), m.mirror(lambda q: m.cyl(.07, .09, .25, (.3, .42, 0), '#ff9b3d', rot=(-pi/2, 0, 0), bevel=.01))))
bee('b_vampire', '#5a4668', '#241a30', wing='#8a2a4a', wingf='sharp', face='fierce', eye='#ff3a5a', fuzz='#d8cce8', extra=lambda m: (m.mirror(lambda q: (m.prism([(0, 0), (.24, .1), (.3, .44), (.06, .3)], .05, (.1, .02, .28), '#2a1a38'), m.cyl(.03, .002, .12, (.06, -.53, -.12), '#fff', seg=6, rot=(pi, 0, 0)))), m.petal(.7, .7, (0, -.05, .36), '#a81f3f', rot=(0, .25, pi/2), curl=-.2)))
bee('b_chef', '#ffe0b0', '#c87a4a', fuzz='#fff', extra=lambda m: (m.cyl(.22, .22, .18, (0, -.12, .36), '#fff', bevel=.02), m.ring(6, lambda i, a, p: m.sph(.15, (p.x, p.y-.12, .6), '#fff', seg=8, rings=6), r=.14), m.sph(.16, (0, -.12, .68), '#fff', seg=8, rings=6), m.sph(.08, (0, -.5, -.3), '#e8433f', seg=8, rings=5), m.mirror(lambda q: m.sph(.09, (.1, -.48, -.3), '#e8433f', seg=6, rings=5, scale=(1, .5, .8)))))
bee('b_panda', '#ffffff', '#26242c', bands=2, fuzz='#fff', fat=1.08, face='cute', extra=lambda m: (m.mirror(lambda q: (m.sph(.13, (.26, -.22, .38), '#26242c', seg=10, rings=7), m.sph(.15, (.2, -.46, .06), '#26242c', seg=10, rings=7, scale=(1, .5, 1.1)))), m.tube([(-.4, -.55, -.2), (.3, -.62, -.12)], .04, '#6fc24a'), m.petal(.2, .1, (.3, -.62, -.12), '#8fe05a')))
bee('b_ghost', '#e8f0ff', '#b8c8f0', shape=.9, wing='#d0e0ff', glow=.25, face='cute', eye='#3a4a8a', extra=lambda m: (halo(m, '#a8d0ff'), [m.sph(.1, (.25*math.cos(a), .46+.05*i, -.1+.2*math.sin(a)), '#d8e6ff', seg=8, rings=6, scale=(1, 1.9, 1), glow=.35) for i, a in enumerate((0, 2.1, 4.2))]))
# ---- LEGENDARY (6)
bee('b_inferno', '#ff4a1f', '#2a0f12', wing='#ffb02e', wingf='feather', wglow=.7, face='fierce', eye='#ffe14a', ant='flame', antc='#ffe14a', fuzz='#ffb52e', extra=lambda m: (horns(m, '#2a0f12'), [m.prism([(x*s, z*s) for x, z in FLAME], .1, (0, y, .32), c, rot=(-.3, 0, .5*i), glow=.9) for i, (y, s, c) in enumerate(((-.12, .7, '#ff7a1f'), (.08, .85, '#ffc83a'), (.26, .7, '#ff5a1f'), (.42, .5, '#ffe14a')))]))
bee('b_solar', '#ffd23a', '#ff8a1f', wing='#fff2b0', wingf='feather', wglow=.7, fuzz='#fff6c8', ant='star', antc='#ffe14a', extra=lambda m: (m.torus(.62, .035, (0, .1, .1), '#ffe88a', rot=(pi/2, 0, 0), seg=28, glow=1), m.ring(12, lambda i, a, p: m.cyl(.06, .004, .26 if i % 2 else .18, (p.x, .1, p.y+.1), '#ffc83a', seg=5, rot=(0, pi/2-a, 0), glow=.9), r=.64)))
bee('b_shadow', '#2c2440', '#0e0a18', wing='#6a4ab8', wingf='sharp', wglow=.5, face='fierce', eye='#c46bff', fuzz='#4a3a6e', extra=lambda m: (horns(m, '#5a3fa8', .5, .5), [m.petal(.5, .2, (.2*math.cos(a), .35, .2*math.sin(a)), '#3a2a60', rot=(0, -.2*math.sin(a), pi/2+.5*math.cos(a)), curl=.4) for a in (0, 1.2, 2.4, 3.6, 4.9)], spikes(m, '#8a5bff', 3, .3, .7)))
bee('b_knight', '#d8e0ea', '#8a98ac', shape=.5, wing='#cfe0ff', wingf='feather', fuzz='#c43a4a', extra=lambda m: (m.sph(.47, (0, -.2, .1), ('#aab8c8', '#eef4fa'), seg=16, rings=10, fn=lambda v: (v.x, v.y*.9, max(v.z, .05))), m.petal(.6, .2, (0, -.35, .56), '#e83a4a', rot=(0, -.5, pi/2), curl=-.3), m.box((.08, .08, .5), (0, -.52, .26), '#ffcf3a', bevel=.02), m.at((.52, -.3, -.05), (.3, 0, 0)), m.box((.09, .04, .8), (0, 0, .35), '#eef6ff', bevel=.015), m.box((.3, .08, .06), (0, 0, -.05), '#ffcf3a', bevel=.02), m.at()))
bee('b_dragon', '#3fbf7a', '#1d7a55', belly='#ffe8a0', wing='#ff8a4a', wingf='sharp', face='fierce', eye='#ffe14a', long=1.1, fuzz='#a8f0c0', extra=lambda m: (horns(m, '#ffe8a0', 0, .5), spikes(m, '#ff8a4a', 5, .34, .2, .09, -.15, .5), m.sph(.2, (0, -.55, -.08), '#7fe0a0', seg=10, rings=7, scale=(1.1, .8, .65)), m.tube([(0, .5, 0), (0, .8, .1), (.1, 1.0, .3)], [.16, .1, .03], '#3fbf7a'), m.prism([(-.12, 0), (0, .24), (.12, 0)], .05, (.1, 1.02, .3), '#ff8a4a')))
bee('b_queen', '#ffc93c', '#8f2f5a', wing='#ffe0f0', wingf='butter', fat=1.12, long=1.12, fuzz='#fff', ant='heart', antc='#ff5a8f', extra=lambda m: (crown(m, z=.44, r=.23), m.ring(10, lambda i, a, p: m.sph(.09, (p.x, -.24, p.y), '#fff', seg=7, rings=5), r=.45)))
# ---- MYTHIC (5)
def stars(m, n=9, c='#ffffff', R=.44, s=.05): [m.prism(star(4, s, s*.35), .02, (R*math.sin(a)*.95, -.1+.5*((i*.37) % 1), R*math.cos(a)*.95), c, rot=(pi/2, a, 0), glow=1) for i, a in enumerate([-1.9+3.8*k/(n-1) for k in range(n)])]
bee('b_galaxy', '#3a2a8f', '#8f3fd0', wing='#b08aff', wingf='butter', wglow=.6, ant='star', antc='#ffe88a', fuzz='#6a4ad8', eye='#ffffff', pattern=lambda p: (mix('#2a1f7a', '#d04ad8', .5+.5*math.sin(p.y*7+p.x*4+p.z*3)), .25), face='cute', extra=lambda m: (stars(m, 11), m.torus(.66, .05, (0, .05, .02), '#ffb0f0', rot=(.35, .3, 0), seg=30, sides=4, scale=(1, 1.1, .4), glow=.8), m.torus(.78, .03, (0, .05, .02), '#8ac8ff', rot=(.35, .3, 0), seg=30, sides=4, scale=(1, 1.1, .4), glow=.8)))
bee('b_rainbow', '#ffffff', '#fff', wing='#ffffff', wingf='feather', wglow=.5, fuzz='#ffffff', ant='star', antc='#ffe14a', pattern=lambda p: (RAIN[max(0, min(5, int((p.y+.5)/1.05*6)))], .12), extra=lambda m: [m.torus(.62-.07*i, .036, (0, .25, .1), RAIN[i], arc=pi, rot=(pi/2, 0, 0), seg=18, sides=6, glow=.5) for i in range(5)])
bee('b_phoenix', '#ff8a2e', '#d8321f', wing='#ffd23a', wingf='feather', wglow=.9, fuzz='#ffe88a', face='fierce', eye='#fff6c8', ant='flame', antc='#ff5a1f', extra=lambda m: ([m.petal(.95-abs(i)*.12, .2, (.07*i, .42, .05), '#ffb52e' if i % 2 else '#ff5a1f', rot=(0, -.35, pi/2-.24*i), curl=.4, pt=.75, glow=.7) for i in range(-3, 4)], [m.prism([(x*.55, z*.55) for x, z in FLAME], .06, (0, -.1+.1*i, .38), '#ffe14a', rot=(-.4, 0, 0), glow=.9) for i in range(3)], m.cyl(.07, .004, .2, (0, -.52, -.02), '#ffcf3a', seg=6, rot=(pi/2, 0, 0))))
bee('b_storm', '#4a5a8f', '#8ac0ff', wing='#c8e8ff', wingf='sharp', wglow=.6, face='fierce', eye='#fff04a', fuzz='#e8f0ff', extra=lambda m: ([m.sph(r, p, ('#8a9ac8', '#f0f6ff'), seg=10, rings=7) for r, p in ((.22, (0, .05, .5)), (.17, (.22, .1, .45)), (.17, (-.22, .1, .45)), (.15, (.05, .28, .46)))], [m.prism([(x*.5, z*.5) for x, z in BOLT], .06, (x, .1, .14), '#fff04a', glow=1) for x in (-.52, .52)]))
bee('b_kraken', '#7a3fd0', '#2a8fb0', wing='#4ae0d0', wingf='butter', wglow=.4, face='cyclops', eye='#3a1f8a', shape=.9, fuzz='#b08aff', extra=lambda m: [m.tube([(.28*math.cos(a), .3, .22*math.sin(a)), (.42*math.cos(a), .6, .3*math.sin(a)), (.34*math.cos(a+.4), .85, .26*math.sin(a+.4)), (.46*math.cos(a+.7), 1.02, .36*math.sin(a+.7))], [.09, .07, .05, .02], ('#4a2aa0', '#c07aff'), sides=7) for a in (0, 1.05, 2.1, 3.15, 4.2, 5.25)])
# ---- CELESTIAL (4)
bee('b_angel', '#fffaf0', '#ffe08a', wing='#ffffff', wingf='feather', wglow=.6, fuzz='#ffffff', ant='star', antc='#ffe88a', extra=lambda m: (halo(m, '#ffe88a', .82, .3), m.mirror(lambda q: [m.petal(.6-.1*i, .17, (.12, .22+.05*i, .32), '#fff', rot=(0, -.45, .5+.25*i), curl=.2, glow=.4) for i in range(3)])))
bee('b_moon', '#c8d4ff', '#5a6ab8', wing='#e8eeff', wingf='butter', wglow=.6, fuzz='#f4f6ff', ant='star', antc='#fff', face='sleepy', extra=lambda m: (m.prism(moon(.42), .1, (0, .1, .78), '#fff6c8', glow=.8, bevel=.03), stars(m, 7, '#fff')))
bee('b_nebula', '#ff6ac8', '#3a4ae0', wing='#8affea', wingf='crystal', wglow=.7, fuzz='#c8a0ff', ant='gem', antc='#8affea', eye='#ffffff', pattern=lambda p: (mix('#ff5ab8', '#3a5aff', .5+.5*math.sin(p.x*6-p.y*5+p.z*6)), .35), extra=lambda m: ([m.sph(.06+.02*(i % 3), (.7*math.cos(a), .05+.5*math.sin(a), .12*math.sin(a*2)), c, seg=8, rings=6, glow=.8) for i, (a, c) in enumerate(zip([k*pi/3.5 for k in range(7)], RAIN+['#fff']))], m.torus(.7, .015, (0, .05, 0), '#c8f0ff', seg=30, sides=4, scale=(1, .75, 1), glow=1)))
bee('b_chrono', '#ffcf5a', '#5a3a2a', wingf='gear', wing='#ffe0a0', shape=.55, fuzz='#c88a3a', ant='gem', antc='#6affea', extra=lambda m: (m.cyl(.34, .34, .1, (0, .08, .42), '#ffcf5a', seg=20, bevel=.03), m.cyl(.28, .28, .11, (0, .08, .43), '#fff8e8', seg=20), m.box((.035, .2, .02), (0, .0, .55), '#2a2030', bevel=0), m.box((.14, .035, .02), (.06, .08, .55), '#e8433f', bevel=0), m.ring(10, lambda i, a, p: m.box((.09, .09, .09), (p.x, p.y+.08, .47), '#d89a3a', bevel=.015, rot=(0, 0, a)), r=.37)))
# ---- SECRET (4)
bee('b_ancient', '#5ad0a0', '#c8a04a', shape=.4, wing='#7affd0', wingf='crystal', wglow=.8, face='robot', eye='#7affd0', fuzz='#a88a4a', ant='gem', antc='#7affd0', extra=lambda m: (m.box((.5, .5, .12), (0, .05, .42), '#b8924a', bevel=.03), m.box((.36, .36, .12), (0, .05, .52), '#d0aa5a', bevel=.03), m.box((.2, .2, .14), (0, .05, .63), '#7affd0', bevel=.03, glow=.9), m.mirror(lambda q: m.box((.06, .3, .06), (.43, .05, .1), '#7affd0', bevel=.01, glow=.9))))
bee('b_glitch', '#1a1a24', '#00ffa8', shape=.25, wing='#ff2ad0', wingf='gear', face='robot', eye='#00ffa8', bands=4, fuzz='#ff2ad0', ant='ball', antc='#00e0ff', extra=lambda m: [m.box((.12, .12, .12), p, c, bevel=0, glow=.9) for p, c in (((.4, .1, .45), '#ff2ad0'), ((-.44, .22, .4), '#00e0ff'), ((.1, .35, .55), '#00ffa8'), ((-.15, -.05, .6), '#ffe600'), ((.5, .4, .1), '#00e0ff'), ((-.5, .5, .05), '#ff2ad0'))])
bee('b_void', '#08060f', '#1a1030', wing='#ff4ad0', wingf='sharp', wglow=.9, face='cyclops', eye='#ff2a8a', fuzz='#3a1a6a', shape=.8, extra=lambda m: (m.torus(.7, .06, (0, .1, .05), '#ff7ae0', rot=(1.2, .2, 0), seg=32, sides=5, scale=(1, 1, .3), glow=1), m.torus(.58, .05, (0, .1, .05), '#ffd08a', rot=(1.2, .2, 0), seg=32, sides=5, scale=(1, 1, .3), glow=1), horns(m, '#ff4ad0', .8, .4)))
bee('b_legend', '#ffd84a', '#ff9b1f', wing='#fff4c0', wingf='feather', wglow=1, fuzz='#fffbe0', ant='star', antc='#fff', glow=.12, long=1.1, fat=1.08, extra=lambda m: (crown(m, z=.44, r=.25, g=.4, gem='#4ae0ff'), halo(m, '#fff2a0', 1.0, .4), m.mirror(lambda q: [m.petal(.8-.12*i, .2, (.15, .25+.05*i, .25), '#ffe88a', rot=(0, -.3, .4+.28*i), curl=.25, glow=.6) for i in range(4)]), stars(m, 7, '#fff')))

# ---- HAYVAN PETLER (16)
def snout(m, c, n='#2a2030', s=1): m.sph(.15*s, (0, -.53, -.05), c, seg=12, rings=8, scale=(1.15, .7, .75)); m.sph(.05*s, (0, -.64, .0), n, seg=8, rings=6, scale=(1.2, .7, .8))
def tri_ears(m, c, inn, h=.32, r=.15, x=.24): m.mirror(lambda q: (m.cyl(r, .015, h, (x, -.2, .28), c, seg=8, rot=(0, .3, 0)), m.cyl(r*.6, .01, h*.75, (x, -.27, .3), inn, seg=8, rot=(0, .3, 0))))
def rnd_ears(m, c, inn, r=.15, x=.3, z=.36): m.mirror(lambda q: (m.sph(r, (x, -.18, z), c, seg=12, rings=8, scale=(1, .55, 1)), m.sph(r*.6, (x, -.25, z), inn, seg=10, rings=6, scale=(1, .4, 1))))
def tail(m, c, tip, r=.09): m.tube([(0, .48, 0), (.05, .7, .12), (.02, .8, .36)], [r*.8, r, r*.7], c, sides=8); m.sph(r*.95, (.02, .8, .4), tip, seg=8, rings=6)
def whisk(m, c='#fff'): m.mirror(lambda q: [m.tube([(.14, -.56, z), (.42, -.56, z*1.8)], .009, c, sides=4) for z in (-.02, -.1)])
P = dict(ant='ball', bands=2)
bee('b_cat', '#ffa94d', '#d9732a', fuzz='#fff0dc', extra=lambda m: (tri_ears(m, '#ffa94d', '#ff9db0'), snout(m, '#fff6ea', '#ff7a94', .85), whisk(m), tail(m, '#ffa94d', '#fff')), **P)
bee('b_dog', '#d99a5a', '#8a5530', fuzz='#fff4e0', extra=lambda m: (m.mirror(lambda q: m.sph(.17, (.4, -.18, .14), '#8a5530', seg=12, rings=8, scale=(.5, .75, 1.5), rot=(0, -.25, 0))), snout(m, '#fff4e0'), m.sph(.06, (0, -.6, -.17), '#ff6a80', seg=8, rings=6, scale=(1, .5, 1.3)), m.torus(.4, .04, (0, -.18, 0), '#e23b4a', rot=(pi/2, 0, 0)), m.sph(.06, (0, -.3, -.4), '#ffd84a', seg=8, rings=6, glow=.3), tail(m, '#d99a5a', '#fff4e0')), **P)
bee('b_bunny', '#ffffff', '#ffd0dc', fuzz='#ffffff', wing='#ffe8f2', wingf='butter', extra=lambda m: (m.mirror(lambda q: (m.sph(.11, (.16, -.14, .66), '#fff', seg=12, rings=9, scale=(1, .55, 2.6), rot=(0, .18, 0)), m.sph(.06, (.165, -.2, .66), '#ff9db8', seg=10, rings=8, scale=(1, .4, 3.2), rot=(0, .18, 0)))), snout(m, '#fff', '#ff7a9a', .75), m.sph(.16, (0, .58, .05), '#fff', seg=10, rings=8), whisk(m, '#d8c8d0')), **P)
bee('b_frog', '#7ed957', '#4aa83a', face='none', fuzz='#c8f59a', belly='#f0ffd0', extra=lambda m: (m.mirror(lambda q: (m.sph(.17, (.22, -.28, .36), '#7ed957', seg=12, rings=9), m.sph(.12, (.22, -.37, .39), '#fff', seg=12, rings=8), m.sph(.07, (.22, -.46, .39), '#1b1420', seg=10, rings=7), m.sph(.05, (.3, -.48, -.02), '#ff9db0', seg=8, rings=5, scale=(1, .4, .7)))), m.tube([(-.24, -.5, .03), (0, -.56, -.05), (.24, -.5, .03)], .018, '#2a5a20', sides=5)), **P)
bee('b_penguin', '#2f3a55', '#1f2840', fuzz='#ffffff', wing='#cfe4ff', extra=lambda m: (m.sph(.34, (0, -.2, -.12), '#fff', seg=14, rings=10, scale=(1, 1.15, .95)), m.mirror(lambda q: m.sph(.16, (.17, -.42, .07), '#fff', seg=12, rings=8, scale=(1, .5, 1.1))), m.cyl(.1, .01, .24, (0, -.5, -.06), '#ffa51f', seg=8, rot=(pi/2, 0, 0)), m.torus(.42, .07, (0, -.12, 0), '#e23b4a', rot=(pi/2, 0, 0)), m.box((.14, .06, .3), (.2, -.3, -.42), '#e23b4a', bevel=.02)), **P)
bee('b_fox', '#ff7a2e', '#c74f16', fuzz='#fff4e6', wingf='sharp', extra=lambda m: (tri_ears(m, '#ff7a2e', '#2a2030', .38), snout(m, '#fff4e6'), m.sph(.2, (0, .68, .14), '#ff7a2e', seg=12, rings=8, scale=(.9, 1.6, .9), rot=(.5, 0, 0)), m.sph(.13, (0, .9, .3), '#fff', seg=10, rings=7, scale=(.9, 1.3, .9), rot=(.5, 0, 0))), **P)
bee('b_koala', '#a8b2c0', '#7f8a9a', fuzz='#ffffff', extra=lambda m: (rnd_ears(m, '#a8b2c0', '#ffd4de', .2, .36, .28), m.sph(.11, (0, -.56, .0), '#2a2c38', seg=12, rings=8, scale=(.8, .6, 1.2)), m.petal(.3, .13, (.1, -.2, .42), '#6cc84a', rot=(0, -.3, .5))), **P)
bee('b_duck', '#ffe45a', '#ffc21f', fuzz='#fff6b8', extra=lambda m: (m.sph(.17, (0, -.56, -.06), '#ff9a2e', seg=12, rings=8, scale=(1.2, .9, .38)), m.petal(.26, .12, (0, -.12, .42), '#ffe45a', rot=(0, -.8, pi/2)), bow(m, '#5ac8ff')), **P)
bee('b_lion', '#ffc05a', '#d98a2a', wingf='feather', wing='#fff0c0', extra=lambda m: (m.ring(14, lambda i, a, p: m.sph(.17, (p.x, -.2, p.y+.02), '#a8501f' if i % 2 else '#c8692a', seg=10, rings=7, scale=(1, .8, 1)), r=.45), rnd_ears(m, '#ffc05a', '#ff9db0', .12, .26, .4), snout(m, '#fff0d4'), whisk(m), tail(m, '#ffc05a', '#a8501f')), **P)
bee('b_bear', '#a8683a', '#7a4524', fuzz='#e8c49a', fat=1.1, extra=lambda m: (rnd_ears(m, '#a8683a', '#e8c49a', .16, .3, .4), snout(m, '#f0d8b4', s=1.15), m.cyl(.17, .15, .24, (0, .12, .42), '#ffb01f', seg=14, bevel=.03, glow=.15), m.cyl(.19, .19, .06, (0, .12, .65), '#fff4d0', bevel=.02), m.sph(.07, (.17, .06, .5), '#ffb01f', seg=8, rings=6, glow=.3)), **P)
bee('b_astro', '#eef4ff', '#5a7af0', wing='#a8e0ff', wingf='sharp', wglow=.5, fuzz='#c8d4ea', antc='#ff5a4a', extra=lambda m: (m.torus(.44, .07, (0, -.16, .04), '#aab8d8', rot=(pi/2, 0, 0)), m.torus(.36, .05, (0, -.4, .05), '#ffb52e', rot=(pi/2, 0, 0), glow=.3), m.mirror(lambda q: (m.cyl(.1, .1, .42, (.14, .1, .36), '#c8d4ea', bevel=.03), m.cyl(.07, .01, .2, (.14, .1, .34), '#ff8a2e', rot=(pi, 0, 0), glow=1)))), **P)
bee('b_unicorn', '#ffffff', '#ffd4f4', wing='#f4d8ff', wingf='feather', wglow=.5, fuzz='#ffffff', antc='#ffb0f0', extra=lambda m: (m.cyl(.09, .006, .5, (0, -.26, .4), '#ffd84a', seg=8, rot=(.35, 0, 0), glow=.6), tri_ears(m, '#fff', '#ffc0e0', .22, .09, .27), [m.sph(.13, (.03*(-1)**i, -.05+.13*i, .44-.03*i), RAIN[i], seg=9, rings=7, glow=.2) for i in range(5)], [m.tube([(0, .46, 0), (.06*(i-1.5), .7, .1), (.11*(i-1.5), .92, -.08)], [.05, .07, .02], RAIN[i+1], sides=6, glow=.2) for i in range(4)]), **P)
bee('b_dino', '#4ac8a0', '#2a8f7a', wing='#c8fff0', wingf='sharp', fuzz='#d8ffe8', long=1.08, extra=lambda m: (spikes(m, '#ffb52e', 5, .32, .15, .1, -.2, .46), m.sph(.21, (0, -.56, -.06), '#7ae0b8', seg=12, rings=8, scale=(1.1, .75, .65)), m.mirror(lambda q: (m.sph(.025, (.07, -.72, -.0), '#1d5a4a', seg=6, rings=4), m.cyl(.025, .004, .08, (.1, -.68, -.12), '#fff', seg=6, rot=(pi, 0, 0)))), m.tube([(0, .46, -.02), (0, .75, -.04), (.08, 1.02, .1)], [.2, .12, .02], '#4ac8a0', sides=9)), **P)
bee('b_tiger', '#eef8ff', '#33486e', bands=4, wing='#b8ecff', wingf='crystal', wglow=.5, fuzz='#ffffff', eye='#1f6ae8', antc='#8fe3ff', extra=lambda m: (rnd_ears(m, '#eef8ff', '#8fc8ff', .14, .28, .4), snout(m, '#fff', '#ff8aa8'), whisk(m, '#b8d8f0'), spikes(m, '#8fe3ff', 3, .3), tail(m, '#eef8ff', '#33486e')), ant='gem', )
bee('b_whale', '#4a8af0', '#2f5ac8', wing='#a8f0ff', wingf='butter', wglow=.6, fuzz='#d8ecff', fat=1.15, long=1.1, eye='#10183a', extra=lambda m: (m.sph(.4, (0, -.12, -.16), '#eaf6ff', seg=14, rings=9, scale=(1, 1.2, .75)), m.tube([(0, .46, 0), (0, .78, .1)], [.18, .08], '#4a8af0', sides=9), m.mirror(lambda q: m.petal(.4, .22, (0, .78, .1), '#4a8af0', rot=(0, -.2, .6), th=.05)), m.tube([(0, -.05, .4), (0, -.05, .62)], .03, '#bff4ff', sides=6, glow=.8), m.ring(5, lambda i, a, p: m.sph(.06, (p.x, p.y-.05, .7), '#bff4ff', seg=8, rings=6, glow=.8), r=.12), [m.prism(star(5, .06, .025), .02, (.5*math.sin(a), -.05+.16*i, .4*math.cos(a)), '#fff6a8', rot=(pi/2, a, 0), glow=1) for i, a in enumerate((-1, 1, -1.2, 1.2))]), ant='star', antc='#fff6a8', bands=2)
bee('b_cicek', '#ff8ac0', '#ffd84a', wing='#fff0fa', wingf='butter', wglow=.8, fuzz='#ffffff', ant='star', antc='#ffe14a', long=1.05, extra=lambda m: (m.ring(12, lambda i, a, p: m.petal(.44, .26, (p.x, -.16, p.y+.02), ('#ff5a9a', '#ffb52e', '#c06bff')[i % 3], rot=(pi/2, -a, 0) if 0 else (pi/2-.25, 0, a), curl=.12, glow=.25), r=.36), crown(m, z=.5, r=.17, g=.4), m.ring(8, lambda i, a, p: m.sph(.055, (p.x*1.5, .1, p.y*1.5), '#fff6a8', seg=8, rings=6, glow=1), r=.44)))
export('bees.glb')
