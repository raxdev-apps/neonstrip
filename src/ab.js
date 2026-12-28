/* The same drive down the Strip again and again, each time with one thing left out: tells on a real phone what costs frames in real driving.
   Only the counting and the words are here, so tools can check them without a picture; main.js drives and switches things off (abStart). */
export const AB = { x: -16.5, z: 880, h: 0, v: 20, hour: 21.5, len: 15, warm: 3 };
/* the first is everything, the last is everything once more: the difference between the two is the heat of the phone, not the game */
export const LEGS = ['all', 'hud', 'map', 'cars', 'shadow', 'small', 'all'];
export const ABT = {
  sl: { title: 'Vožnja A/B', d: 'ista vožnja sedemkrat, vsakič brez ene stvari; dobri dve minuti', run: 'Merim. Avto vozi sam, telefon pusti pri miru.', stop: 'Merjenje je prekinjeno', late: 'poznih', n: ['vse', 'brez plošče z gumbi', 'brez male mape', 'brez prometa', 'brez senc', 'ločljivost 60 %', 'vse, še enkrat'] },
  en: { title: 'Drive A/B', d: 'the same drive seven times, each time without one thing; just over two minutes', run: 'Measuring. The car drives itself, leave the phone alone.', stop: 'The measurement was stopped', late: 'late', n: ['everything', 'without the buttons', 'without the small map', 'without traffic', 'without shadows', 'resolution 60 %', 'everything again'] }
};
export const newLeg = (k, pace) => ({ k, pace, f: [], js: 0, hud: 0, hn: 0, hl: 0, bl: 0, bn: 0 });
/* one frame: ms = how long it was on the screen, js = script, hud = script for the writing on the screen; wrote / block = what the frame before it did */
export function feed(l, ms, js, hud, wrote, block) { l.f.push(ms); l.js += js; if (hud > 0) { l.hud += hud; l.hn++; } if (block) l.bn++; if (ms > 25) { if (wrote) l.hl++; if (block) l.bl++; } }
export function sum(l) { const f = l.f.slice().sort((a, b) => a - b), n = f.length || 1, t = f.reduce((a, b) => a + b, 0) || 1, w = f.slice(Math.floor(n * 0.99)), late = f.filter((m) => m > 25).length; return { k: l.k, fps: 1000 * f.length / t, low: 1000 * w.length / (w.reduce((a, b) => a + b, 0) || 1), n: f.length, late, pc: 100 * late / n, max: f[f.length - 1] || 0, js: l.js / n, hud: l.hn ? l.hud / l.hn : 0, hn: l.hn, hl: l.hl, bl: l.bl, bn: l.bn, pace: l.pace }; }
/* everything in one line, to be copied */
export const line = (head, legs, T) => `${head} | ` + legs.map((l, i) => { const s = sum(l); return `${T.n[i]}: ${s.fps.toFixed(0)} fps, 1% ${s.low.toFixed(0)}, ${s.late}/${s.n} (${s.pc.toFixed(1)} %), max ${s.max.toFixed(0)} ms, js ${s.js.toFixed(1)}, napisi ${s.hud.toFixed(1)} ms x${s.hn} poz. ${s.hl}, blok ${s.bl}/${s.bn}, telefon ${Math.round(100 * s.pace)} %`; }).join(' | ');
