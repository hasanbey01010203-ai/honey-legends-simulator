import { mutla } from './systems/makine.js';
import { EQ } from './data/equipment.js';
import { updateBalon } from './world/balon.js';
import * as THREE from 'three';
import * as gP from './systems/progress.js';
import { QUESTS as gQ, questText as gT } from './data/content.js';
import { G, on, emit, fmt, clamp, damp } from './core/state.js';
import { loadAssets, U } from './core/assets.js';
import { Post, GFX } from './core/post.js';
import { initInput, inp } from './core/input.js';
import { initAudio, setVol, sfx, suspend } from './core/audio.js';
import { prestige, prog as questProg, load, save, recalc, tickBuffs, convertTick, questTick, checkAchs, offline, accept, nextQuest, ensureAcc } from './systems/progress.js';
import { QUESTS } from './data/content.js';
import { BEES, EGGS } from './data/bees.js';
import { ZONES, PATHS, BRIDGES, SKYBR } from './data/zones.js';
import { blocked, groundAt, inCave, solids } from './world/physics.js';
import { buildTerrain, terrainY, GAL } from './world/terrain.js';
import { buildSky, setShadow, updateSky } from './world/sky.js';
import { buildWater, updateWater } from './world/water.js';
import { buildGrass, updateGrass } from './world/grass.js';
import { buildWorld, updateProps } from './world/props.js';
import { buildFlowers, updateFlowers } from './world/flowers.js';
import { buildFx, updateFx } from './world/fx.js';
import { buildPlayer, updatePlayer, dress, damage } from './entities/player.js';
import { syncBees, updateBees, bees, ability } from './entities/bees.js';
import { buildEnemies, updateEnemies, hurtEnemy, summon, startArena } from './entities/enemies.js';
import { buildFun, updateFun, startEvent } from './systems/fun.js';
import { buildSurpriz, updateSurpriz, bul } from './systems/surpriz.js';
import { updateRoblox } from './systems/roblox.js';
import { buildSystems, updateSystems, setWeather, startRace, swing } from './systems/world.js';
import { initHud, updateHud, track as gW } from './ui/hud.js';
import { initMenus, open, close } from './ui/menus.js';
import { tickIcons } from './ui/icons.js';
import { dukkanKur } from './systems/dukkan.js';
import { buildOnline, updateOnline } from './systems/online.js';

const $ = s => document.querySelector(s), bar = $('#load i'), txt = $('#load span');
const prog = (k, t) => { bar.style.width = Math.round(k * 100) + '%'; if (t) txt.textContent = t; }, tick = () => new Promise(r => setTimeout(r, 0));
G.fmt = fmt; G.QUESTS = QUESTS; G.weather = { id: 'acik', n: 'Açık', b: {} }; G.windV = 1; let R, post;
const fail = e => { console.error(e); $('#load').innerHTML = `<p class="err">Oyun açılamadı: ${String(e?.message || e)}<br>Tarayıcının donanım hızlandırmasını açıp sayfayı yenile. Dosyayı doğrudan açtıysan <b>oyna.html</b> sürümünü ya da çalıştırma dosyasını kullan.</p>`; };

G.applyGfx = id => {
  const q = GFX[id]; G.gfx = q; G.gfxId = id; G.prScale = 1; setShadow(q.shadow, q.range); buildGrass(q.grass, q.gr); G.scene.traverse(o => { if (o.isLOD) o.levels.forEach((l, i) => (l.distance = [0, 130, 260][i] * q.lod)); }); G.camera.far = 1000; resize();
};
function resize() { const w = innerWidth, h = innerHeight, q = G.gfx, d = devicePixelRatio || 1; R.setPixelRatio((q.pr < 1 ? q.pr * Math.min(d, 1.5) : Math.min(d, q.pr)) * (G.prScale || 1)); R.setSize(w, h); G.camera.aspect = w / h; G.camera.updateProjectionMatrix(); post.setup(q); if (G.ptScale) G.ptScale.value = R.domElement.height / (2 * Math.tan((G.camera.fov * Math.PI) / 360)); }
function autoGfx() { const gl = R.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'), n = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; if (/swiftshader|llvmpipe|software|basic render/i.test(n)) return 'low'; const kc = window.KRYZE_C; if (kc) return kc.cihaz === 'mobil' ? 'med' : kc.guc > 1 ? 'ultra' : 'high'; if (matchMedia('(pointer: coarse)').matches) return /apple gpu|adreno \(tm\) [678]|mali-g[67]|xclipse|immortalis/i.test(n) ? 'med' : 'low'; if (/intel|uhd|iris|radeon\(tm\) graphics|vega [38]/i.test(n)) return 'med'; return 'high'; }

async function boot() {
  load(); G.newAcc = ensureAcc(); if (window.KRYZE_C?.ad) G.save.acc.name = window.KRYZE_C.ad; R = G.renderer = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: false, powerPreference: 'high-performance', stencil: false }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.info.autoReset = false;
  G.scene = new THREE.Scene(); G.camera = new THREE.PerspectiveCamera(62, 1, 0.15, 1000); G.camera.layers.enable(1); post = new Post(R); const kc = window.KRYZE_C; if (kc?.yeni) G.save.set.gfx = ''; const p = new URLSearchParams(location.search).get('gfx'); G.gfxId = GFX[p] ? p : GFX[G.save.set.gfx] ? G.save.set.gfx : autoGfx(); G.gfx = GFX[G.gfxId];
  await loadAssets((k, t) => prog(k * 0.55, 'Modeller yükleniyor...'));
  const steps = [['Vadi şekilleniyor...', buildTerrain], ['Güneş doğuyor...', buildSky], ['Nehirler akıyor...', buildWater], ['Evler kuruluyor...', buildWorld], ['Çiçekler açıyor...', buildFlowers], ['Polen uçuşuyor...', buildFx], ['Arılar uyanıyor...', () => { recalc(); buildPlayer(); syncBees(); buildEnemies(); }], ['Köylüler geliyor...', () => { buildSystems(); buildFun(); buildSurpriz(); }]];
  for (let i = 0; i < steps.length; i++) { prog(0.55 + (i / steps.length) * 0.35, steps[i][0]); await tick(); steps[i][1](); }
  G.zone = ZONES[0]; initInput(R.domElement); initMenus(); initHud(); G.applyGfx(G.gfxId); prog(0.92, 'Işıklar ayarlanıyor...'); await tick();
  G.player.hp = G.stats.hp; if (G.isNew && !Object.keys(G.save.q.act).length) accept(nextQuest('arda')); step(0.016); try { await Promise.race([R.compileAsync(G.scene, G.camera), new Promise(r => setTimeout(r, 6000))]); } catch {}
  prog(1, 'Hazır!'); $('#load').hidden = true; $('#sbtn').hidden = false; G.accCard(); buildOnline(); dukkanKur(); last = performance.now(); requestAnimationFrame(loop); G.ready = true;
}
export function play() { if (G.started) return; initAudio(); setVol(); G.started = true; document.body.classList.add('playing'); $('#start').classList.add('out'); setTimeout(() => ($('#start').hidden = true), 700); $('#hud').hidden = false; G.camSnap = true; R.domElement.focus(); const o = offline(); if (o && o.h > 1) emit('offline', o); emit('start'); save(); }
G.play = play;
// AFK acikken sekme arkaya gecse de oyun ilerler (cizim yapmadan)
let bg = 0, bgSave = 0; setInterval(() => { const t = performance.now(), el = bg ? Math.min((t - bg) / 1000, 2) : 0; if (!document.hidden || !G.afk || !G.started) { bg = 0; return; } bg = t; for (let i = 0; i < el * 20; i++) step(0.05); if ((bgSave += el) > 12) { bgSave = 0; questTick(); checkAchs(); save(); } }, 250);
G.accCard = () => { const a = G.save.acc; $('#acc').innerHTML = `<p>${G.newAcc ? 'Hesabın hazır! Giriş yapman gerekmez.' : 'Tekrar hoş geldin!'}</p><b>${a.name}</b><span>Seviye ${G.save.lvl} · ${a.id}</span>`; };
setTimeout(() => $('#credit').classList.add('out'), 3200); setTimeout(() => $('#credit').remove(), 3900);
let boy = null, last = 0, sv = 0, qt = 0, ft = 0, fn = 0, slow = 0; const camT = new THREE.Vector3();
function step(dt) {
  G.dt = dt; G.time += dt; U.time.value = G.time; updatePlayer(dt);
  if (!G.started) { const a = 2.35 + Math.sin(G.time * 0.09) * 0.42, c = G.camera; c.position.set(-4 + Math.cos(a) * 34, 17 + Math.sin(a * 0.7) * 3, 34 + Math.sin(a) * 34); camT.set(-6, 6, 36); c.lookAt(camT); G.player.rig.g.visible = true; }
  updateSystems(dt); updateFun(dt); updateRoblox(dt); updateSurpriz(dt); updateBees(dt); updateEnemies(dt); updateFlowers(dt); convertTick(dt); tickBuffs(dt); updateSky(dt); updateProps(dt); updateBalon(dt); updateGrass(); updateFx(dt); updateOnline(dt);
}
function loop(now) {
  requestAnimationFrame(loop); const raw = (now - last) / 1000; last = now; const dt = clamp(raw, 0.001, 0.05); if (document.hidden) return; if (boy) { boy(); boy = null; } R.info.reset(); // boyut çizimden hemen önce değişir, yoksa ekran bir kare boş kalır
  step(dt); updateWater(); post.render(G.scene, G.camera); G.draw = { c: R.info.render.calls, t: R.info.render.triangles };
  updateHud(dt); tickIcons(G.uiOpen ? 3 : 1); if (!G.started) return; if ((sv += dt) > 12) { sv = 0; save(); } if ((qt += dt) > 0.5) { qt = 0; questTick(); checkAchs(); }
  fn++; ft += raw; if (ft >= 0.5) { G.fps = Math.round(fn / ft); fn = ft = 0; // dinamik cozunurluk: kare hizi duserse kademeli azalt
    if (G.save.set.auto !== false) { slow = G.fps < 48 ? slow + 1 : G.fps > 57 ? slow - 0.34 : 0; if (slow > 5 && G.prScale > 0.6) { G.prScale -= 0.1; slow = 0; boy = resize; } else if (slow > 7 && G.fps < 34 && G.prScale <= 0.61 && !G.save.set.gfx && G.gfxId !== 'low') { slow = 0; const y = { ultra: 'high', high: 'med', med: 'low' }[G.gfxId]; boy = () => G.applyGfx(y); } else if (slow < -12 && G.prScale < 1) { G.prScale = Math.min(1, G.prScale + 0.1); slow = 0; boy = resize; } } }
}
const gorev = { P: gP, Q: gQ, T: gT, W: gW }; G.step = step; G.dbg = { mutla, EQ, EGGS, gorev, bul, solids, GAL, on, prestige, prog: questProg, startEvent, summon, startRace, startArena, dress: () => emit('dress'), swing, PATHS, BRIDGES, SKYBR, ZONES, blocked, groundAt, terrainY, inCave, setWeather, hurtEnemy, damage, ability, syncBees, BEES, get bees() { return bees; } }; on('dress', () => dress()); addEventListener('resize', () => G.gfx && G.camera && post && resize()); addEventListener('orientationchange', () => setTimeout(() => G.ready && resize(), 300));
addEventListener('pagehide', save); addEventListener('beforeunload', save); document.addEventListener('visibilitychange', () => { if (document.hidden) save(); suspend(document.hidden); last = performance.now(); });
boot().catch(fail);
