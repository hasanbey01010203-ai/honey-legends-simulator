// dist/ -> release/honey-legends-netlify.zip + release/oyna.html (tek dosya, kurulum gerekmez)
import fs from 'node:fs'; import path from 'node:path'; import { zipSync } from 'three/examples/jsm/libs/fflate.module.js';
const D = 'dist', R = 'release'; fs.mkdirSync(R, { recursive: true }); const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = {}; for (const f of walk(D)) files[path.relative(D, f).split(path.sep).join('/')] = [fs.readFileSync(f), { level: 6 }]; fs.writeFileSync(`${R}/honey-legends-netlify.zip`, zipSync(files));
const b64 = f => fs.readFileSync(f).toString('base64'); let html = fs.readFileSync(`${D}/index.html`, 'utf8'); const assets = {}; for (const f of fs.readdirSync(`${D}/models`)) if (f.endsWith('.glb')) assets[f.slice(0, -4)] = b64(`${D}/models/${f}`); for (const f of fs.readdirSync(`${D}/textures`)) if (f.endsWith('.png')) assets[f.slice(0, -4)] = b64(`${D}/textures/${f}`);
html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/, (_, f) => `<style>${fs.readFileSync(`${D}/${f}`, 'utf8').replace(/url\(\.\.\/fonts\/([^)]+)\)/g, (_, n) => `url(data:font/woff2;base64,${b64(`${D}/fonts/${n}`)})`)}</style>`);
let js = ''; html = html.replace(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/, (_, f) => ((js = fs.readFileSync(`${D}/${f}`, 'utf8').replace(/<\/script/g, '<\\/script')), ''));
if (!js || !html.includes('<style>')) throw new Error('paketleme: css/js bulunamadı');
html = html.replace('</body>', () => `<script>window.__HL_ASSETS=${JSON.stringify(assets)}</script>\n<script type="module">${js}</script>\n</body>`); fs.writeFileSync(`${R}/oyna.html`, html);
for (const f of fs.readdirSync(R)) console.log(f, (fs.statSync(`${R}/${f}`).size / 1048576).toFixed(1) + ' MB');
