// node tools/drive.mjs [other drive.js] -> how tight and how fast the car turns, on an empty plain
import { drive } from '../src/drive.js';
const other = process.argv[2] ? (await import(process.argv[2])).drive : null, T = { L: 4.7, W: 1.9 }, env = { at: () => 0, cars: [], seg: [], turn: 5.4 };
const run = (f, t, v0, inp, goal, e = env) => { const c = { t, x: 0, z: 0, h: 0 }, m = { v: v0 }; let T0 = 0, out = 0; for (; T0 < 9 && Math.abs(c.h) < goal; T0 += 1 / 60) { f(c, m, T, inp(T0, m), e, 1 / 60); out = Math.max(out, c.z); } return `${T0 < 9 ? T0.toFixed(1) : '> 9'} s, ${out.toFixed(0)} m deep, ends at ${(m.v * 3.6).toFixed(0)} km/h`; };
for (const [n, f] of [['before', other], ['now', drive]]) { if (!f) continue; console.log(n);
  for (const t of ['sedan', 'sport']) for (const v of [8, 14, 22, 30]) console.log(`  ${t} ${String(v * 3.6 | 0).padStart(3)} km/h, quarter turn: gas ${run(f, t, v, () => ({ steer: 1, gas: 1, brake: 0 }), 1.57)} | coast ${run(f, t, v, () => ({ steer: 1, gas: 0, brake: 0 }), 1.57)} | brake ${run(f, t, v, () => ({ steer: 1, gas: 0, brake: 0.7 }), 1.57)} | handbrake ${run(f, t, v, () => ({ steer: 1, gas: 1, brake: 0, hand: 1 }), 1.57)}`);
  console.log(`  half a thumb at 50 km/h, 45 degrees: ${run(f, 'sedan', 14, () => ({ steer: 0.5, gas: 1, brake: 0 }), 0.785)}`); }
