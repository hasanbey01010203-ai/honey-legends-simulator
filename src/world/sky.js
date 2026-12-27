import * as THREE from 'three';
import { G, clamp, smooth, lerp, damp, rand } from '../core/state.js';
import { geo, U, tex } from '../core/assets.js';
import { ZONES, ZBY } from '../data/zones.js';
import { inCave } from './physics.js';

const C = h => new THREE.Color(h), tmp = new THREE.Color(), tmp2 = new THREE.Color();
export const DAY = 720; // sn, tam gun
const KEYS = [ // t, tepe, ufuk, gunes, siddet, yari kure
  [0.0, '#0b1440', '#2a3a78', '#a8c0ff', 0.9, 0.75], [0.17, '#1a2560', '#5a5090', '#b8b8ff', 0.8, 0.75], [0.23, '#4a7ac8', '#ffb088', '#ffc090', 2.0, 1.1], [0.32, '#2f86e0', '#bfe6ff', '#fff0d0', 3.3, 1.5],
  [0.5, '#1f7ae0', '#b8e4ff', '#fff6e4', 3.7, 1.6], [0.7, '#2f86e0', '#c8e6fa', '#ffeac0', 3.3, 1.5], [0.79, '#5a5ab8', '#ff9a6a', '#ffa060', 2.2, 1.1], [0.86, '#1c2868', '#6a4a90', '#a0a8f0', 0.8, 0.8], [1.0, '#0b1440', '#2a3a78', '#a8c0ff', 0.9, 0.75],
].map(k => [k[0], C(k[1]), C(k[2]), C(k[3]), k[4], k[5]]);

export function buildSky() {
  const u = { top: { value: C('#2f86e0') }, hor: { value: C('#bfe6ff') }, sun: { value: new THREE.Vector3(0, 1, 0) }, sunC: { value: C('#fff') }, star: { value: 0 }, gal: { value: 0 }, uTime: U.time, nT: { value: tex.noise } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d; void main(){d=normalize(position); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d; uniform vec3 top,hor,sun,sunC; uniform float star,gal,uTime; uniform sampler2D nT;
      float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 n=normalize(d); float h=max(n.y,0.); vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.62)); c=mix(c,hor*.85,smoothstep(0.,-.35,n.y));
        float s=max(dot(n,sun),0.); c+=sunC*(pow(s,900.)*14.+pow(s,60.)*.35+pow(s,8.)*.12)*(1.-gal)*smoothstep(-.12,.02,sun.y);
        vec3 m=-sun; float md=dot(n,m); float disc=smoothstep(.9985,.9988,md); c=mix(c,vec3(1.5,1.5,1.35)*(1.-.4*texture2D(nT,n.xy*7.).r),disc*star*(1.-gal)); c+=vec3(.5,.6,1.)*pow(max(md,0.),200.)*.3*star*(1.-gal);
        vec3 g=floor(n*150.); float r=h31(g); vec3 f=fract(n*150.)-.5; float st=step(.988,r)*smoothstep(.42,.05,length(f))*(.6+.4*sin(uTime*2.+r*900.)); c+=st*max(star,gal)*vec3(1.1,1.15,1.5)*smoothstep(-.1,.2,n.y+gal);
        vec2 q=vec2(atan(n.z,n.x)*.1591549,n.y*.8); float a=textureLod(nT,q*vec2(2.,.7)+uTime*.0006,0.).r, b=textureLod(nT,q*vec2(3.,1.3)+.4,0.).g, e=textureLod(nT,q*vec2(7.,2.6)-.2,0.).b; float neb=smoothstep(.42,.95,a*.65+b*.35+e*.2);
        vec3 nc=mix(vec3(.45,.12,.95),vec3(1.,.3,.75),b)+vec3(.05,.5,.8)*smoothstep(.55,.8,e); vec3 gc=vec3(.018,.01,.07)+nc*neb*.85+pow(max(1.-abs(n.y-.25+.15*sin(q.x*12.56637)),0.),6.)*vec3(.35,.2,.7)*(.4+b*.6);
        c=mix(c,gc+st*1.3,gal); c+=nc*neb*star*.1*(1.-gal); c=mix(c,hor,gal*smoothstep(.09,-.005,n.y)); gl_FragColor=vec4(c,1.);}` }));
  dome.frustumCulled = false; dome.renderOrder = -10; G.scene.add(dome); G.sky = { u, dome };

  const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06; sun.shadow.camera.near = 1; sun.shadow.camera.far = 320; G.scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xcfe8ff, 0x8a9a5a, 1.5); G.scene.add(hemi);
  const pts = [0, 1, 2, 3].map(() => { const p = new THREE.PointLight(0xffd090, 0, 26, 1.6); G.scene.add(p); return p; });
  G.sun = sun; G.hemi = hemi; G.pts = pts; G.lamps ||= [];
  G.scene.fog = new THREE.Fog(0xbfe6ff, 60, 420);

  // Bulutlar: 3 model, ornekli, yavasca suruklenir
  G.cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0xffffff, emissiveIntensity: 0.28 });
  G.clouds = [0, 1, 2].map(k => { const n = 16, m = new THREE.InstancedMesh(geo('cloud_' + k), G.cloudMat, n); m.frustumCulled = false; m.userData.c = [...Array(n)].map(() => ({ x: rand(-560, 560), y: rand(118, 175), z: rand(-600, 500), s: rand(2.2, 5.2), r: rand(6.28), v: rand(1.2, 3.2) })); G.scene.add(m); return m; });
  G.dayT = G.save?.dayT ?? 0.34; G.amb = { cave: 0, gal: 0, fog: C('#bfe3f7'), dark: 0, storm: 0 };
}
export function setShadow(size, range) { const s = G.sun.shadow; G.sun.castShadow = size > 0; if (!size) return; if (s.mapSize.x !== size) { s.mapSize.set(size, size); s.map?.dispose(); s.map = null; } Object.assign(s.camera, { left: -range, right: range, top: range, bottom: -range }); s.camera.updateProjectionMatrix(); G.shadowRange = range; }

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), dir = new THREE.Vector3();
let lampT = 0, yay;
// gokkusagi havasinda ufukta yay
function kusak(P, a) {
  if (a < 0.01) { if (yay) yay.visible = false; return; }
  if (!yay) { yay = new THREE.Mesh(new THREE.RingGeometry(150, 184, 96, 1, 0, Math.PI), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { a: { value: 0 } }, vertexShader: 'varying float r; void main(){ r=(length(position.xy)-150.)/34.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float r; uniform float a; void main(){ vec3 c=clamp(abs(mod(r*4.7+vec3(4.7,2.7,.7)*-1.+6.,6.)-3.)-1.,0.,1.); gl_FragColor=vec4(mix(c,vec3(1.),.25),a*.62*smoothstep(0.,.14,r)*smoothstep(1.,.86,r)); }' })); yay.frustumCulled = false; yay.visible = false; G.scene.add(yay); }
  if (!yay.visible) yay.yon = G.player.yaw; yay.visible = true; yay.material.uniforms.a.value = a; yay.scale.setScalar(0.42); yay.position.set(P.x - Math.sin(yay.yon) * 230, -20, P.z - Math.cos(yay.yon) * 230); yay.rotation.y = yay.yon;
}
export function updateSky(dt) {
  G.dayT = (G.dayT + dt / DAY) % 1; const t = G.dayT, P = G.player.pos, A = G.amb;
  let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] < t) i++; const a = KEYS[i], b = KEYS[i + 1], k = clamp((t - a[0]) / (b[0] - a[0]));
  const night = 1 - smooth(0.2, 0.3, t) + smooth(0.78, 0.87, t); G.night = clamp(night);
  const z = G.zone || ZONES[0], gal = P.x > 700 ? 1 : 0, cave = inCave(P.x, P.y, P.z) ? 1 : 0;
  A.gal = gal; A.cave = damp(A.cave, cave, 3, dt); A.storm = damp(A.storm, G.weather?.dark || 0, 0.8, dt);
  const { u } = G.sky; u.top.value.copy(a[1]).lerp(b[1], k); u.hor.value.copy(a[2]).lerp(b[2], k);
  const lum = lerp(0.25, 1, 1 - G.night);
  tmp.set(z.fog).multiplyScalar(lum); A.fog.lerp(tmp, 1 - Math.exp(-dt * 1.2)); u.hor.value.lerp(A.fog, 0.42);
  const g = 0.55 * lum; tmp2.setRGB(g * 0.75, g * 0.85, g); u.top.value.lerp(tmp2, A.storm * 0.8); u.hor.value.lerp(tmp2, A.storm * 0.7);
  A.kan = damp(A.kan || 0, G.weather?.kan || 0, 0.9, dt); if (A.kan > 0.01) { u.top.value.lerp(tmp2.set('#3a0812'), A.kan * 0.75); u.hor.value.lerp(tmp2.set('#a3202c'), A.kan * 0.6); }
  A.gok = damp(A.gok || 0, G.weather?.gok && !gal && !cave ? 1 : 0, 0.9, dt); kusak(P, A.gok);
  u.star.value = G.night * (1 - A.storm); u.gal.value = gal;
  const ang = t < 0.25 ? -((0.25 - t) / 0.5) * Math.PI : t > 0.8 ? Math.PI + ((t - 0.8) / 0.5) * Math.PI : ((t - 0.25) / 0.55) * Math.PI;
  dir.set(Math.cos(ang) * 0.8, Math.sin(ang), 0.42).normalize(); u.sun.value.copy(dir); u.sunC.value.copy(a[3]).lerp(b[3], k);
  const L = dir.y > 0.04 ? dir : dir.clone().multiplyScalar(-1); if (L.y < 0.25) { L.y = 0.25; L.normalize(); } if (gal) L.set(0.4, 0.8, 0.35).normalize();
  let I = lerp(a[4], b[4], k) * smooth(0, 0.16, Math.abs(dir.y) + 0.06) * (1 - A.storm * 0.6);
  G.sun.color.copy(u.sunC.value); let H = lerp(a[5], b[5], k) * (1 - A.storm * 0.2);
  G.sun.color.lerp(tmp2.set('#ff6a5a'), A.kan * 0.6); if (gal) { G.sun.color.set('#d8c0ff'); I = 2.1; H = 1.5; }
  I *= 1 - A.cave * 0.92; H = lerp(H, 1.25, A.cave);
  G.sun.intensity = I + (G.flash || 0) * 5; G.hemi.intensity = H + (G.flash || 0) * 2; G.flash = Math.max(0, (G.flash || 0) - dt * 4);
  G.hemi.color.set('#d4e8ff').lerp(u.top.value, 0.35).lerp(tmp.set('#9a7aff'), Math.max(A.cave, gal * 0.7)); G.hemi.groundColor.set('#a89a68').multiplyScalar(lerp(0.45, 1, lum)).lerp(tmp.set('#4a3a9a'), Math.max(A.cave, gal));
  U.rim.value.copy(u.hor.value);
  // gokyuzunden cevre isigi: golgeler ve parlak yuzeyler gogun rengini alir
  if (G.gfx?.env && G.renderer) {
    if (!G.envS) { G.envS = new THREE.Scene(); const d = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), G.sky.dome.material); d.frustumCulled = false; G.envS.add(d); G.envP = new THREE.PMREMGenerator(G.renderer); }
    const key = gal * 9 + A.storm * 0.5; if (G.envT === undefined || Math.abs(t - G.envT) > 0.025 || Math.abs(key - G.envK) > 0.3) { G.envT = t; G.envK = key; const o = G.envR; G.envR = G.envP.fromScene(G.envS, 0.03, 0.1, 100); G.scene.environment = G.envR.texture; o?.dispose(); }
    G.scene.environmentIntensity = 0.42 * (1 - A.cave * 0.8); G.hemi.intensity *= 0.78;
  } else G.scene.environment = null;
  // golge kamerasi: texel'e oturt
  const r = G.shadowRange || 60, tx = (2 * r) / (G.sun.shadow.mapSize.x || 2048); _p.copy(P); _p.x = Math.round(_p.x / tx) * tx; _p.z = Math.round(_p.z / tx) * tx; _p.y = Math.round(_p.y / tx) * tx;
  G.sun.target.position.copy(_p); G.sun.position.copy(_p).addScaledVector(L, 150);
  // sis
  const f = G.scene.fog, far = (G.gfx?.view || 420) * (gal ? 1 : lerp(1, 0.55, A.storm)); if (gal) u.hor.value.set('#33206e'); f.color.copy(u.hor.value); f.color.lerp(tmp.set('#2a1c5a'), A.cave * 0.9);
  f.near = lerp(far * 0.25, 18, A.cave); f.far = lerp(far, 130, A.cave);
  // bulutlar
  const cl = 1 - gal; G.cloudMat.emissiveIntensity = lerp(0.07, 0.3, lum) * (1 - A.storm * 0.6); G.cloudMat.color.setScalar(1 - A.storm * 0.45);
  for (const m of G.clouds) { m.visible = !!cl; if (!cl) continue; m.userData.c.forEach((c, n) => { c.x += c.v * dt * U.wind.value; if (c.x > 580) c.x = -580; _m.compose(_p.set(c.x, c.y, c.z), _q.setFromEuler(_e.set(0, c.r, 0)), _s.setScalar(c.s)); m.setMatrixAt(n, _m); }); m.instanceMatrix.needsUpdate = true; }
  // en yakin lambalara isik havuzu
  if ((lampT -= dt) < 0) { lampT = 0.25; const l = G.lamps.map(q => [((q.x - P.x) ** 2 + (q.z - P.z) ** 2 + (q.y - P.y) ** 2) / (q.p || 1), q]).filter(q => q[0] < 2600).sort((m, n) => m[0] - n[0]); G.pts.forEach((p, n) => { const q = l[n]?.[1]; if (q !== p.userData.q) { p.userData.q = q; p.intensity = 0; if (q) { p.position.set(q.x, q.y, q.z); p.color.set(q.c || '#ffc878'); } } }); }
  for (const p of G.pts) { const q = p.userData.q; p.intensity = q ? damp(p.intensity, (q.a ? 1 : G.night) * (q.i || 45), 4, dt) : 0; }
}
