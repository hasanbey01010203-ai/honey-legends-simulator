import { G, emit } from './state.js';
export const K = {}, inp = { mx: 0, my: 0, run: false, jump: false, jumpEdge: false, collect: false, dx: 0, dy: 0, zoom: 0, touch: false, joy: null };
const el = id => document.getElementById(id);
export function initInput(canvas) {
  const ui = () => G.uiOpen || !G.started;
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
    if (!e.repeat) { if (e.code === 'Space') inp.jumpEdge = true; emit('key', e.code); } K[e.code] = true;
  });
  addEventListener('keyup', e => { K[e.code] = false; }); addEventListener('blur', () => { for (const k in K) K[k] = false; inp.collect = false; drag = null; });
  let drag = null; canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('mousedown', e => { if (ui()) return; if (e.button === 0) inp.collect = true; if (e.button === 2 || e.button === 1) { drag = 1; e.preventDefault(); } if (e.button === 2 && G.save?.set.lock && canvas.requestPointerLock) canvas.requestPointerLock()?.catch?.(() => {}); });
  addEventListener('mouseup', e => { if (e.button === 0) inp.collect = false; else { drag = null; } });
  addEventListener('mousemove', e => { if (document.pointerLockElement || drag) { inp.dx += e.movementX; inp.dy += e.movementY; } });
  document.addEventListener('pointerlockchange', () => { inp.locked = !!document.pointerLockElement; });
  canvas.addEventListener('wheel', e => { e.preventDefault(); inp.zoom += Math.sign(e.deltaY); }, { passive: false });
  // --- dokunmatik
  const touch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window && navigator.maxTouchPoints > 0 || window.KRYZE_C?.cihaz === 'mobil'; if (touch) setTouch();
  addEventListener('touchstart', () => { if (!inp.touch) setTouch(); }, { passive: true, once: true });
  function setTouch() { inp.touch = true; document.body.classList.add('touch'); }
  const joy = el('joy'), knob = el('knob'); let jid = null, lid = null, lx = 0, ly = 0, pinch = 0;
  const jm = t => { const r = joy.getBoundingClientRect(), R = r.width / 2; let x = (t.clientX - r.left - R) / R, y = (t.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } inp.joy = { x, y, l: Math.min(1, l) }; knob.style.transform = `translate(${x * R * 0.6}px,${y * R * 0.6}px)`; };
  joy.addEventListener('touchstart', e => { e.preventDefault(); jid = e.changedTouches[0].identifier; jm(e.changedTouches[0]); }, { passive: false });
  canvas.addEventListener('touchstart', e => { e.preventDefault(); if (ui()) return; for (const t of e.changedTouches) if (lid === null) { lid = t.identifier; lx = t.clientX; ly = t.clientY; } if (e.targetTouches.length === 2) pinch = Math.hypot(e.targetTouches[0].clientX - e.targetTouches[1].clientX, e.targetTouches[0].clientY - e.targetTouches[1].clientY); }, { passive: false });
  addEventListener('touchmove', e => { for (const t of e.changedTouches) { if (t.identifier === jid) jm(t); else if (t.identifier === lid && e.targetTouches.length < 2) { inp.dx += (t.clientX - lx) * 1.7; inp.dy += (t.clientY - ly) * 1.7; lx = t.clientX; ly = t.clientY; } } if (e.target === canvas && e.targetTouches.length === 2) { const d = Math.hypot(e.targetTouches[0].clientX - e.targetTouches[1].clientX, e.targetTouches[0].clientY - e.targetTouches[1].clientY); if (Math.abs(d - pinch) > 18) { inp.zoom += d > pinch ? -1 : 1; pinch = d; } } }, { passive: true });
  const te = e => { for (const t of e.changedTouches) { if (t.identifier === jid) { jid = null; inp.joy = null; knob.style.transform = ''; } if (t.identifier === lid) lid = null; } }; addEventListener('touchend', te); addEventListener('touchcancel', te);
  const hold = (id, a, b) => { const n = el(id); n.addEventListener('touchstart', e => { e.preventDefault(); n.classList.add('on'); a(); }, { passive: false }); for (const v of ['touchend', 'touchcancel']) n.addEventListener(v, e => { e.preventDefault(); n.classList.remove('on'); b?.(); }); };
  hold('tCollect', () => (inp.collect = true), () => (inp.collect = false)); hold('tJump', () => { inp.jumpEdge = true; inp.tj = true; }, () => (inp.tj = false)); hold('tUse', () => emit('key', 'KeyE')); hold('tRun', () => { inp.run = !inp.run; el('tRun').classList.toggle('lit', inp.run); }); hold('tDash', () => emit('key', 'KeyQ'));
}
export function readMove() {
  let x = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0), y = (K.KeyW || K.ArrowUp ? 1 : 0) - (K.KeyS || K.ArrowDown ? 1 : 0); let l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
  if (inp.joy) { x = inp.joy.x; y = -inp.joy.y; } inp.mx = x; inp.my = y; inp.running = K.ShiftLeft || K.ShiftRight || inp.run; inp.jump = K.Space || inp.tj;
}
