// Ozel son isleme zinciri: sahne (HDR+MSAA+derinlik) -> SSAO -> bulaniklastirma -> birlestirme -> Bloom -> ton esleme
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { G } from './state.js';
const VS = 'varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}';
const sm = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: f, depthTest: false, depthWrite: false, toneMapped: false });
const TONE = `vec3 neutral(vec3 c){float S=.8-.04,D=.15; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<S) return c; float d=1.-S; float n=1.-d*d/(p+d-S); c*=n/p; float g=1.-1./(D*(p-n)+1.); return mix(c,vec3(n),g);} vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))-.055,step(.0031308,c));}`;
export class Post {
  constructor(r) {
    this.r = r; this.quad = new FullScreenQuad(); this.cfg = {};
    this.ao = sm({ tD: { value: null }, res: { value: new THREE.Vector2() }, inv: { value: new THREE.Matrix4() }, prj: { value: new THREE.Matrix4() }, nf: { value: new THREE.Vector2() } }, `varying vec2 v; uniform sampler2D tD; uniform vec2 res,nf; uniform mat4 inv,prj;
      vec3 P(vec2 u){float d=texture2D(tD,u).r; vec4 p=inv*vec4(u*2.-1.,d*2.-1.,1.); return p.xyz/p.w;}
      void main(){ float d0=texture2D(tD,v).r; if(d0>=.99999){gl_FragColor=vec4(1.);return;} vec3 p=P(v); vec2 e=1./res; vec3 l=p-P(v-vec2(e.x,0.)),r=P(v+vec2(e.x,0.))-p,b=p-P(v-vec2(0.,e.y)),t=P(v+vec2(0.,e.y))-p;
        vec3 dx=abs(l.z)<abs(r.z)?l:r, dy=abs(b.z)<abs(t.z)?b:t; vec3 n=normalize(cross(dx,dy)); float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); float R=.95, sr=R*prj[1][1]*.5/max(-p.z,.1); sr=min(sr,.16); float occ=0.;
        for(int i=0;i<12;i++){ float fi=(float(i)+ig)/12.; float a=fi*20.1+ig*6.283; vec2 o=vec2(cos(a),sin(a))*sr*sqrt(fi+.02)*vec2(res.y/res.x,1.); vec3 q=P(v+o)-p; float dd=dot(q,q); float nd=dot(q,n)-.025-(-p.z)*.0012; occ+=max(nd,0.)/(dd+.06)*max(0.,1.-dd/(R*R*1.6)); }
        float ao=clamp(1.-occ*.24,0.,1.); ao=mix(ao,1.,smoothstep(70.,150.,-p.z)); gl_FragColor=vec4(ao,-p.z/400.,0.,1.); }`);
    this.blur = sm({ t: { value: null }, d: { value: new THREE.Vector2() } }, `varying vec2 v; uniform sampler2D t; uniform vec2 d; void main(){vec4 c=texture2D(t,v); float s=c.r,w=1.; for(int i=1;i<=3;i++){for(int k=-1;k<=1;k+=2){vec4 q=texture2D(t,v+d*float(i*k)); float a=max(0.,1.-abs(q.g-c.g)*160.)*(1.-float(i)*.2); s+=q.r*a; w+=a;}} gl_FragColor=vec4(s/w,c.g,0.,1.);}`);
    this.comp = sm({ t: { value: null }, a: { value: null }, k: { value: 1 } }, `varying vec2 v; uniform sampler2D t,a; uniform float k; void main(){vec3 c=texture2D(t,v).rgb; float o=mix(1.,texture2D(a,v).r,k); float l=dot(c,vec3(.3,.6,.1)); o=mix(o,1.,smoothstep(.9,2.2,l)); gl_FragColor=vec4(min(c*mix(vec3(o),vec3(1.),vec3(.0,.02,.1)*(1.-o)),vec3(24.)),1.);}`);
    // gunes isinlari: gokyuzu maskesi gunese dogru toplanir (yarim cozunurluk)
    this.ray = sm({ t: { value: null }, tD: { value: null }, sp: { value: new THREE.Vector2() }, asp: { value: 1 } }, `varying vec2 v; uniform sampler2D t,tD; uniform vec2 sp; uniform float asp; void main(){vec2 d=(sp-v)/28.*.92; float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec2 u=v+d*j; vec3 s=vec3(0.); float w=1.,W=0.; for(int i=0;i<28;i++){float m=step(.99999,texture2D(tD,u).r); vec2 q=(u-sp)*vec2(asp,1.); s+=min(texture2D(t,u).rgb,vec3(3.))*m*exp(-dot(q,q)*5.)*w; W+=w; w*=.965; u+=d;} gl_FragColor=vec4(s/W,1.);}`);
    this.out = sm({ ry: { value: null }, rk: { value: 0 }, t: { value: null }, sat: { value: 1.12 }, vig: { value: 0.22 }, hurt: { value: 0 }, exp: { value: 1.0 }, px: { value: new THREE.Vector2() } }, `varying vec2 v; uniform sampler2D t; uniform sampler2D ry; uniform float rk; uniform float sat,vig,hurt,exp; uniform vec2 px; vec3 lim(vec3 q){return q/(1.+max(q.r,max(q.g,q.b)));} ${TONE} void main(){vec3 c=texture2D(t,v).rgb; vec3 m=lim(c); vec3 b=(lim(texture2D(t,v+vec2(px.x,0.)).rgb)+lim(texture2D(t,v-vec2(px.x,0.)).rgb)+lim(texture2D(t,v+vec2(0.,px.y)).rgb)+lim(texture2D(t,v-vec2(0.,px.y)).rgb))*.25; m=clamp(m+(m-b)*.55,vec3(0.),vec3(.97)); c=m/(1.-max(m.r,max(m.g,m.b)))*exp; if(rk>.001) c+=texture2D(ry,v).rgb*rk; float l=dot(c,vec3(.2126,.7152,.0722)); float ch=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)); c=max(mix(vec3(l),c,sat+.1*(1.-smoothstep(0.,.6,ch))),0.); c*=mix(vec3(.95,.98,1.07),vec3(1.035,1.01,.965),smoothstep(.02,.55,l)); c=neutral(c); vec2 q=v-.5; float r=dot(q,q); c*=1.-vig*smoothstep(.12,.6,r); c=mix(c,vec3(.8,.05,.05),hurt*smoothstep(.08,.5,r)); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5); gl_FragColor=vec4(srgb(c)+(n-.5)/255.,1.);}`);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.34, 0.6, 1.0);
  }
  setup(cfg) { this.cfg = cfg; this.resize(); }
  resize() {
    const s = this.r.getDrawingBufferSize(new THREE.Vector2()), w = Math.max(2, s.x), h = Math.max(2, s.y), c = this.cfg; for (const k of ['main', 'a1', 'a2', 'c1', 'c2', 'g1']) { this[k]?.depthTexture?.dispose(); this[k]?.dispose(); this[k] = null; }
    if (!c.post) return; const o = { type: THREE.HalfFloatType };
    this.main = new THREE.WebGLRenderTarget(w, h, { ...o, samples: c.msaa, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) }); this.c1 = new THREE.WebGLRenderTarget(w, h, o); this.c2 = null;
    const q = c.aoFull ? 1 : 0.5, aw = Math.max(2, (w * q) | 0), ah = Math.max(2, (h * q) | 0); if (c.ao) { this.a1 = new THREE.WebGLRenderTarget(aw, ah, { ...o, depthBuffer: false }); this.a2 = this.a1.clone(); }
    if (c.rays) this.g1 = new THREE.WebGLRenderTarget(Math.max(2, w >> 1), Math.max(2, h >> 1), { ...o, depthBuffer: false });
    if (c.bloom) this.bloom.setSize(w, h);
  }
  pass(m, t) { this.quad.material = m; this.r.setRenderTarget(t); this.quad.render(this.r); }
  render(scene, cam) {
    const r = this.r, c = this.cfg; if (!c.post) { r.setRenderTarget(null); r.toneMapping = THREE.NeutralToneMapping; r.render(scene, cam); return; }
    r.toneMapping = THREE.NoToneMapping; r.setRenderTarget(this.main); r.render(scene, cam); const info = { calls: r.info.render.calls, tris: r.info.render.triangles }; const ac = r.autoClear;
    if (c.ao) {
      const u = this.ao.uniforms; u.tD.value = this.main.depthTexture; u.res.value.set(this.a1.width, this.a1.height); u.inv.value.copy(cam.projectionMatrixInverse); u.prj.value.copy(cam.projectionMatrix); this.pass(this.ao, this.a1);
      this.blur.uniforms.t.value = this.a1.texture; this.blur.uniforms.d.value.set(1.3 / this.a1.width, 0); this.pass(this.blur, this.a2); this.blur.uniforms.t.value = this.a2.texture; this.blur.uniforms.d.value.set(0, 1.3 / this.a1.height); this.pass(this.blur, this.a1);
    }
    let rk = 0; if (c.rays && G.sky && !(G.player?.pos.x > 700)) {
      const sd = G.sky.u.sun.value, p = (this.sv ||= new THREE.Vector3()).copy(sd).multiplyScalar(500).add(cam.position).project(cam), f = cam.getWorldDirection(this.fv ||= new THREE.Vector3()).dot(sd);
      rk = 0.5 * Math.max(0, Math.min(1, (f - 0.25) * 2.2)) * Math.max(0, Math.min(1, sd.y * 7 + 0.35)) * (1 - (G.night || 0)) * (1 - (G.amb?.cave || 0)) * (1 - 0.8 * (G.amb?.storm || 0));
      if (rk > 0.004) { const u = this.ray.uniforms; u.t.value = this.main.texture; u.tD.value = this.main.depthTexture; u.sp.value.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5); u.asp.value = cam.aspect; this.pass(this.ray, this.g1); this.out.uniforms.ry.value = this.g1.texture; } else rk = 0;
    } this.out.uniforms.rk.value = rk;
    this.comp.uniforms.t.value = this.main.texture; this.comp.uniforms.a.value = c.ao ? this.a1.texture : null; this.comp.uniforms.k.value = c.ao ? 1 : 0; this.pass(this.comp, this.c1);
    if (c.bloom) { this.bloom.renderToScreen = false; this.bs = (this.bs ?? 0.34) + ((G.zone?.id === 'buz' && !(G.player?.pos.x > 700) ? 0.12 : 0.34) - (this.bs ?? 0.34)) * 0.04; this.bloom.strength = this.bs; this.bloom.render(r, null, this.c1, 0, false); }
    r.autoClear = ac; this.out.uniforms.t.value = this.c1.texture; this.out.uniforms.px.value.set(1 / this.c1.width, 1 / this.c1.height); this.out.uniforms.hurt.value = G.hurt || 0; this.pass(this.out, null); G.rinfo = info;
  }
}
export const GFX = {
  low: { ari: 24, label: 'Düşük', pr: 0.9, shadow: 1024, range: 26, grass: 5000, gr: 20, refl: 0, post: 0, view: 230, lod: 0.45, parts: 0.35 },
  med: { ari: 40, env: 1, label: 'Orta', pr: 1.25, shadow: 2048, range: 46, grass: 26000, gr: 36, refl: 0, post: 1, msaa: 4, ao: 1, bloom: 1, view: 320, lod: 0.75, parts: 0.7 },
  high: { ari: 80, env: 1, rays: 1, label: 'Yüksek', pr: 1.75, shadow: 4096, range: 70, grass: 95000, gr: 56, refl: 1, post: 1, msaa: 4, ao: 1, bloom: 1, view: 430, lod: 1, parts: 1 },
  ultra: { ari: 80, env: 1, rays: 1, label: 'Ultra', pr: 2, shadow: 4096, range: 85, grass: 170000, gr: 70, refl: 1, post: 1, msaa: 4, ao: 1, aoFull: 1, bloom: 1, view: 560, lod: 1.5, parts: 1.3 },
};
