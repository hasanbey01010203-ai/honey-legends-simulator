// Kullanim: node tools/sheet.mjs models/bees.glb cikti.png [regex] [sutun] [boyut]
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import esbuild from 'esbuild'; import fs from 'fs';
const [,, glb, out, re = '.', cols = 8, cell = 190] = process.argv;
const src = `import * as T from 'three'; import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
window.go=async(b64,re,cols,cell)=>{const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));const g=await new GLTFLoader().parseAsync(bin.buffer,'');
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.65});mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vColor.rgb*(1.-vColor.a);')};
g.scene.traverse(o=>{if(o.isMesh)o.material=mat});
const all=g.scene.children.filter(o=>new RegExp(re).test(o.name)&&!/_lod$/.test(o.name));const items=[];for(const o of all){if(/_wing$/.test(o.name))continue;const h=new T.Group();const w=all.find(x=>x.name===o.name+'_wing');h.add(o);if(w){h.add(w);const w2=new T.Group();w2.scale.x=-1;w2.add(w.clone());h.add(w2)}items.push([o.name,h])}
const rows=Math.ceil(items.length/cols);const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(cols*cell,rows*cell);r.toneMapping=T.NeutralToneMapping;document.body.style.margin=0;document.body.append(r.domElement);r.setScissorTest(true);
for(let i=0;i<items.length;i++){const s=new T.Scene();s.background=new T.Color(0x8fc7e8);s.add(new T.HemisphereLight(0xdff0ff,0x9a8a6a,2));const d=new T.DirectionalLight(0xfff0d0,3);d.position.set(2,4,3);s.add(d,items[i][1]);const b=new T.Box3().setFromObject(items[i][1]),c=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3()).length()/2;const cam=new T.PerspectiveCamera(30,1,.01,1e4);const q=z/Math.sin(.26);cam.position.set(c.x+q*.5,c.y+q*.35,c.z+q*.8);cam.lookAt(c);const x=i%cols,y=rows-1-Math.floor(i/cols);r.setViewport(x*cell,y*cell,cell,cell);r.setScissor(x*cell,y*cell,cell,cell);r.render(s,cam);
const t=document.createElement('div');t.textContent=items[i][0];t.style.cssText='position:absolute;font:11px sans-serif;left:'+(x*cell+4)+'px;top:'+(Math.floor(i/cols)*cell+2)+'px';document.body.append(t)}return [cols*cell,rows*cell]}`;
const js = (await esbuild.build({ stdin: { contents: src, resolveDir: process.cwd() }, bundle: true, write: false, format: 'iife', logLevel: 'error' })).outputFiles[0].text;
const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e)); await p.addScriptTag({ content: js });
const [w, h] = await p.evaluate(([a, r, c, s]) => window.go(a, r, c, s), [fs.readFileSync('public/' + glb).toString('base64'), re, +cols, +cell]);
await p.setViewportSize({ width: w, height: h }); await p.screenshot({ path: out }); await b.close();
