"""Oyuncu + NPC'ler: bas/govde/kol/bacak ayri dugumler, pivotlar eklem noktalarinda."""
from lib import *
reset()
HIP, SH, NK = .86, 1.62, 1.74   # kalca, omuz, boyun yuksekligi

def human(id, skin='#ffd2a8', shirt=('#f2a81d', '#ffc93c'), pants=('#2f4a86', '#4468b4'), shoe='#5a3a28', hair=None, eye='#2a1c28', torso=None, sleeve=.45, head=None, beard=None, brow='#5a3a24'):
    g = group(id)
    t = M(id+'_torso', (0, 0, HIP), parent=g)
    t.box((.92, .5, .84), (0, 0, HIP+.42), shirt, bevel=.11, seg=3)
    if torso: torso(t)
    t.finish()
    h = M(id+'_head', (0, 0, NK), parent=g)
    h.cyl(.15, .15, .14, (0, 0, NK-.08), skin)
    h.box((.88, .8, .78), (0, 0, NK+.42), (mix(skin, '#e08a6a', .12), skin), bevel=.2, seg=4)
    z = NK+.4
    for x in (-1, 1):
        h.box((.15, .06, .23), (x*.2, -.39, z+.02), eye, bevel=.05, seg=2)
        h.box((.055, .03, .07), (x*.2-.03, -.425, z+.08), '#fff', bevel=.015, seg=1, glow=.5)
        h.box((.17, .05, .045), (x*.2, -.395, z+.2), brow, bevel=.02, seg=1, rot=(0, x*-.1, 0))
        h.sph(.07, (x*.33, -.375, z-.12), '#ff9d9a', seg=8, rings=5, scale=(1, .35, .6))
        h.sph(.09, (x*.45, .02, z-.0), skin, seg=8, rings=6, scale=(.6, 1, 1.2))
    h.tube([(-.1, -.395, z-.13), (-.05, -.41, z-.17), (.05, -.41, z-.17), (.1, -.395, z-.13)], .018, '#7a2f35', sides=5)
    if hair: hair(h)
    if beard: beard(h)
    if head: head(h)
    h.finish()
    for s, n in ((1, 'L'), (-1, 'R')):
        a = M(id+'_arm'+n, (s*.63, 0, SH-.02), parent=g); x = s*.63
        a.box((.33, .38, .8), (x, 0, SH-.38), skin, bevel=.09, seg=3)
        a.box((.38, .43, .8*sleeve+.06), (x, 0, SH+.03-.4*sleeve), shirt, bevel=.1, seg=3)
        a.box((.385, .435, .06), (x, 0, SH-.8*sleeve+.02), mix(shirt[1], '#ffffff', .5), bevel=.025)
        a.finish()
        l = M(id+'_leg'+n, (s*.23, 0, HIP), parent=g); x = s*.23
        l.box((.4, .44, .72), (x, 0, HIP-.36), pants, bevel=.08, seg=3)
        l.box((.41, .45, .08), (x, 0, HIP-.64), mix(pants[1], '#ffffff', .3), bevel=.03)
        l.box((.4, .54, .17), (x, -.05, .085), shoe, bevel=.06)
        l.finish()

HX = lambda t, c='#fff', z=1.38, y=-.26, s=.13: t.prism(ngon(6, s), .05, (0, y, z), c)
def overalls(c, b='#ffcf3a'):
    def f(t):
        t.box((.6, .06, .4), (0, -.255, HIP+.34), c, bevel=.05); t.box((.94, .53, .3), (0, 0, HIP+.12), c, bevel=.1)
        for x in (-1, 1):
            t.box((.13, .56, .44), (x*.27, 0, HIP+.63), c, bevel=.04); t.sph(.05, (x*.22, -.29, HIP+.49), b, seg=8, rings=5, scale=(1, .5, 1))
        t.prism(ngon(6, .1), .05, (0, -.3, HIP+.34), '#ffb01f', glow=.1)
    return f
def hair_player(h):
    c = ('#6b3f22', '#a0622f')
    h.box((.95, .8, .34), (0, .05, NK+.76), c, bevel=.14, seg=3); h.box((.95, .3, .62), (0, .32, NK+.52), c, bevel=.12)
    for x, w, r in ((-.3, .3, .35), (-.02, .34, .1), (.28, .32, -.3)): h.box((w, .16, .26), (x, -.4, NK+.72), c, bevel=.07, rot=(.2, r, 0))
    h.box((.2, .2, .26), (.12, .02, NK+.98), c, bevel=.07, rot=(0, .5, 0))
def long_hair(c):
    def f(h):
        h.box((.97, .86, .3), (0, .04, NK+.76), c, bevel=.14, seg=3); h.box((.98, .3, 1.0), (0, .34, NK+.36), c, bevel=.13)
        for x in (-1, 1): h.box((.14, .5, .8), (x*.46, .1, NK+.4), c, bevel=.06)
        h.box((.8, .14, .2), (0, -.39, NK+.74), c, bevel=.07)
    return f
def bun(c):
    def f(h):
        h.box((.95, .84, .32), (0, .05, NK+.75), c, bevel=.14, seg=3); h.box((.95, .3, .6), (0, .32, NK+.5), c, bevel=.12); h.sph(.24, (0, .2, NK+1.05), c, seg=12, rings=8)
        h.box((.42, .14, .2), (-.22, -.39, NK+.73), c, bevel=.06, rot=(0, .2, 0)); h.box((.42, .14, .2), (.22, -.39, NK+.73), c, bevel=.06, rot=(0, -.2, 0))
    return f
def beard(c): return lambda h: (h.box((.8, .2, .42), (0, -.34, NK+.12), c, bevel=.1), h.box((.42, .1, .1), (0, -.44, NK+.3), c, bevel=.04))

human('player', hair=hair_player, torso=overalls(('#2f4a86', '#4468b4')))
def veil(h): h.cyl(.78, .74, .06, (0, 0, NK+.72), '#f0dda0', seg=20, bevel=.02); h.cyl(.46, .38, .3, (0, 0, NK+.74), ('#e6cc80', '#fff0c0'), seg=18, bevel=.08); h.cyl(.465, .45, .09, (0, 0, NK+.77), '#d9483b', seg=18)
human('npc_arda', skin='#f0b98a', shirt=('#e8e2d0', '#fffdf2'), pants=('#8a7a5a', '#b09a70'), hair=lambda h: h.box((.93, .4, .5), (0, .25, NK+.5), '#e8e8ec', bevel=.12), beard=beard('#f0f0f4'), head=veil, torso=lambda t: (HX(t, '#ffb01f'), t.box((.96, .54, .1), (0, 0, HIP+.1), '#7a4a2a', bevel=.03)), brow='#ddd')
human('npc_elif', skin='#ffdcc0', shirt=('#ff8fb5', '#ffc4d9'), pants=('#fff', '#ffe4ee'), hair=long_hair(('#c43a5a', '#ff7a9a')), torso=lambda t: (t.cyl(.72, .46, .42, (0, 0, HIP-.14), ('#ff7aa8', '#ffc4d9'), seg=16, bevel=.03), t.prism(heart(.12), .05, (0, -.26, 1.4), '#fff')), head=lambda h: [h.petal(.16, .13, (.34, -.28, NK+.92), '#fff', rot=(0, -.4, a)) for a in [k*2*pi/5 for k in range(5)]], sleeve=.25)
human('npc_mert', skin='#c98a5a', shirt=('#3f7a4a', '#66b06a'), pants=('#5a4632', '#7a6248'), hair=lambda h: h.box((.94, .82, .24), (0, .05, NK+.78), '#231a18', bevel=.1), head=lambda h: (h.box((1.0, .9, .22), (0, .02, NK+.84), ('#3f6a3f', '#5a9a55'), bevel=.1), h.box((.8, .5, .06), (0, -.55, NK+.76), '#3f6a3f', bevel=.03)), torso=lambda t: (t.box((.2, .58, .9), (.0, 0, 1.3), '#7a4a2a', bevel=.03, rot=(0, .7, 0)), t.sph(.09, (0, -.3, 1.3), '#ffcf3a', scale=(1, .4, 1))))
human('npc_buz', skin='#cfe8ff', shirt=('#4a8fd0', '#a8e0ff'), pants=('#e8f4ff', '#fff'), hair=bun(('#8ac8f0', '#eafaff')), eye='#2a5a9a', torso=lambda t: (t.torus(.42, .13, (0, 0, 1.68), '#fff', sides=8), HX(t, '#e0faff')), sleeve=.8)
human('npc_kor', skin='#8a4a35', shirt=('#3a2422', '#6a3a30'), pants=('#2a1c1c', '#4a3030'), hair=lambda h: [h.prism([(x*.8, z*.8) for x, z in FLAME], .3, (x, y, NK+.7), c, glow=.7) for x, y, c in ((-.25, .1, '#ff5a1f'), (.05, 0, '#ffb52e'), (.3, .15, '#ff7a2e'))], beard=beard('#ff7a2e'), eye='#ffb52e', torso=lambda t: (t.box((.7, .06, .7), (0, -.26, 1.2), '#7a5a40', bevel=.05), t.box((.96, .54, .1), (0, 0, HIP+.08), '#ffb01f', bevel=.03)), sleeve=.2)
human('npc_luna', skin='#e8d0ff', shirt=('#3a2a8f', '#7a4ad0'), pants=('#2a1f60', '#4a3aa0'), hair=long_hair(('#5a3fd0', '#c8a0ff')), eye='#6a2ad0', torso=lambda t: (t.cyl(.74, .46, .5, (0, 0, HIP-.2), ('#2a1f7a', '#7a4ad0'), seg=16), t.prism(star(5, .15, .07), .05, (0, -.27, 1.42), '#ffe88a', glow=.8)), head=lambda h: (h.cyl(.7, .66, .05, (0, 0, NK+.82), '#3a2a8f', seg=18, bevel=.02), h.cyl(.44, .03, .8, (0, 0, NK+.85), ('#3a2a8f', '#8a5ae0'), seg=14, cuts=3, fn=lambda v: (v.x+v.z*v.z*.25, v.y+v.z*v.z*.2, v.z)), h.prism(star(5, .13, .06), .05, (0, -.42, NK+1.0), '#ffe88a', glow=.9)))
human('npc_dukkan', skin='#ffd2a8', shirt=('#d9483b', '#ff7a5a'), pants=('#3a4a6a', '#5a6a90'), hair=lambda h: h.box((.94, .82, .26), (0, .06, NK+.77), ('#3a2418', '#6a4228'), bevel=.1), beard=lambda h: h.box((.44, .1, .1), (0, -.42, NK+.3), '#4a2c1c', bevel=.04), torso=lambda t: (t.box((.68, .06, .86), (0, -.26, 1.18), '#fff', bevel=.05), HX(t, '#ffb01f', y=-.3)), sleeve=.35)
human('npc_ruh', skin='#7ae8c0', shirt=('#a88a4a', '#d8c07a'), pants=('#5a4a2a', '#8a7440'), hair=lambda h: (h.box((1.0, .9, .3), (0, 0, NK+.72), '#d0aa5a', bevel=.06), h.box((.3, .1, .4), (0, -.46, NK+.92), '#7affd0', bevel=.04, glow=.8), [h.box((.12, .6, .5), (x*.52, .1, NK+.45), '#5a8a9a', bevel=.04) for x in (-1, 1)]), eye='#0a4a3a', torso=lambda t: (t.torus(.42, .1, (0, 0, 1.66), '#ffcf5a', sides=6), t.prism(ngon(4, .16), .05, (0, -.27, 1.36), '#7affd0', glow=.9)))
export('characters.glb')
