// Oyun ici TL puan magazasi: pencere sitedeki /site/oyun-magaza.js dosyasinda, burasi yalniz oyuna baglar
import { G, emit } from '../core/state.js';
import { recalc, save } from './progress.js';
import { render } from '../ui/icons.js';
import { inp } from '../core/input.js';
import { sfx } from '../core/audio.js';
import { TLBEES } from '../data/bees.js';
const R = {}, ON = { canta: 'bag_99', jole: 'ic_jelly', jole10: 'ic_jelly', kur: 'ic_treat', ...Object.fromEntries(TLBEES.map(b => [b.id, b.id])) };
export const uiKapa = () => { const m = document.getElementById('modal'), o = document.getElementById('over'); G.uiOpen = !m.hidden || !o.hidden; };
export const uiAc = () => { for (const k of ['mx', 'my']) inp[k] = 0; G.uiOpen = true; };
export function dukkanKur() {
  window.KRYZE_DUKKAN = {
    kayit: () => G.save, acik: () => G.started && !G.uiOpen, once: uiAc, sonra: uiKapa, yer: () => innerHeight <= 560 ? 'right:calc(14px + var(--sr));top:calc(126px + var(--st))' : 'left:calc(14px + var(--sl));top:calc(282px + var(--st))',
    resim: id => { if (id === 'paket') return TLBEES.map(b => window.KRYZE_DUKKAN.resim(b.id)); const n = ON[id]; if (!n) return ''; try { return (R[n] ||= render(n)); } catch (e) { console.error(e); return ''; } },
    bitti() { recalc(); emit('hive'); emit('dress'); sfx('rare'); save(); },
  };
}
