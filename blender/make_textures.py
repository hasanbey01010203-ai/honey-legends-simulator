"""Dongusel (tileable) dokular: numpy ile uretilir, public/textures/*.png"""
import numpy as np, os, zlib, struct
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'textures'); os.makedirs(OUT, exist_ok=True)
def png(name, a):
    a = np.clip(a, 0, 255).astype(np.uint8); h, w = a.shape[:2]; c = 1 if a.ndim == 2 else a.shape[2]; raw = np.concatenate([np.zeros((h, 1), np.uint8), a.reshape(h, w*c)], 1).tobytes()
    ch = lambda t, d: struct.pack('>I', len(d))+t+d+struct.pack('>I', zlib.crc32(t+d))
    open(os.path.join(OUT, name), 'wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, {1: 0, 3: 2, 4: 6}[c], 0, 0, 0))+ch(b'IDAT', zlib.compress(raw, 9))+ch(b'IEND', b''))
def fbm(n, beta, seed, lo=1, hi=1e9):
    r = np.random.default_rng(seed); f = np.fft.fftfreq(n)*n; k = np.hypot(*np.meshgrid(f, f)); k[0, 0] = 1
    s = np.fft.fft2(r.normal(size=(n, n)))*k**(-beta)*((k >= lo) & (k <= hi)); s[0, 0] = 0; x = np.fft.ifft2(s).real; return x/x.std()
def norm(h, s):
    dx = (np.roll(h, -1, 1)-np.roll(h, 1, 1))*s; dy = (np.roll(h, -1, 0)-np.roll(h, 1, 0))*s; l = np.sqrt(dx**2+dy**2+1); return np.stack([-dx/l*127+128, -dy/l*127+128, 1/l*127+128], -1)
def worley(n, k, seed):
    r = np.random.default_rng(seed); p = r.random((k, 2))*n; y, x = np.mgrid[0:n, 0:n]; d = []
    for q in p: dx = np.abs(x-q[0]); dx = np.minimum(dx, n-dx); dy = np.abs(y-q[1]); dy = np.minimum(dy, n-dy); d.append(np.hypot(dx, dy))
    d = np.sort(np.array(d), 0)[:2]; return d[0], d[1]
n = 256
# R: cim, G: kaya, B: kum/toprak, detay carpanlari (128=notr)
g = fbm(n, .7, 1)*.6+fbm(n, 1.6, 2)*.5; a, b = worley(n, 60, 3); rk = np.minimum((b-a)/9, 1)*1.4+fbm(n, 1.4, 4)*.45-1; s = fbm(n, .5, 5)*.5+fbm(n, 1.8, 6)*.6
png('ground.png', np.stack([128+g*20, 128+rk*30, 128+s*15], -1))
png('water_n.png', norm(fbm(n, 1.9, 8, 2, 40), 2.6))
png('noise.png', np.stack([128+fbm(n, 1.7, 11)*48, 128+fbm(n, 1.2, 12)*48, 128+fbm(n, 2.2, 13)*48], -1))
print('dokular tamam')
