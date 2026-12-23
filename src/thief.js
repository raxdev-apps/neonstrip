/* A pickpocket in the rough part of the old street, after dark. He comes from behind; turn towards him in time and he gives up, otherwise run after him.
   He takes a tenth of the cash, never more than 150 dollars, and never what is needed for a night in the motel. No weapons, no blows. */
import * as THREE from 'three';
import { ACT, look } from './world/people.js';
const wrap = (a) => { while (a > Math.PI) a -= 6.2832; while (a < -Math.PI) a += 6.2832; return a; };
export function createThief({ scene, W, L, aud, toast, state, bank, G, rough }) {
  const me = state.me, HOOD = look({ who: 1, top: 0x15171c, low: 0x22252c, long: 1, sleeves: 1, cap: 1, skin: 1, hair: 1, style: 10, seed: 0.4 }), pin = new THREE.Mesh(new THREE.OctahedronGeometry(0.3).scale(1, 1.5, 1), new THREE.MeshBasicMaterial({ color: 0xff4a3a })); pin.visible = false; pin.frustumCulled = false; scene.add(pin);
  let t = null, wait = 22; const free = (x, z) => { const f = W.walk.floor(x, z, 0.3); return f !== null && f < 1 && W.walk.at(x, z) < 3 && !(W.fre && W.fre.blocks(x, z)); };
  /* the best free way close to the wanted heading */
  const go = (h, v, dt) => { for (const a of [0, 0.35, -0.35, 0.75, -0.75, 1.3, -1.3, 2, -2, 3.1]) { const k = h + a; if (free(t.x + Math.sin(k) * 1.1, t.z + Math.cos(k) * 1.1) && free(t.x + Math.sin(k) * 0.4, t.z + Math.cos(k) * 0.4)) { t.h += wrap(k - t.h) * Math.min(1, dt * 7); t.x += Math.sin(k) * v * dt; t.z += Math.cos(k) * v * dt; t.v = v; t.ph += v * dt * 3.1416 / (0.9 + 0.17 * v); return true; } } t.v = 0; return false; };
  const end = (w) => { t = null; pin.visible = false; wait = w; };
  return { get on() { return t; }, soon() { wait = 0; }, stop() { if (t) end(40); }, dot: () => t && t.s !== 'come' && [t.x, t.z],
    panel() { return t && t.s === 'run' ? [L().thief.run, `$${t.cash} · ${Math.round(Math.hypot(t.x - me.x, t.z - me.z))} m`] : null; },
    update(dt) {
      if (!t) { if (!rough() || me.car || me.zip || G.uNight.value < 0.5 || state.cash < 70) return; if ((wait -= dt) > 0) return; for (let i = 0; i < 14; i++) { const h = me.h + Math.PI + (Math.random() - 0.5) * 1.6, d = 16 + Math.random() * 8, x = me.x + Math.sin(h) * d, z = me.z + Math.cos(h) * d; if (free(x, z)) { t = { s: 'come', x, z, h: h + Math.PI, v: 0, ph: 0, t: 0, cash: 0 }; return; } } wait = 4; return; }
      t.t += dt; const dx = me.x - t.x, dz = me.z - t.z, d = Math.hypot(dx, dz), to = Math.atan2(dx, dz);
      if (t.s === 'come') { if (me.car || t.t > 26 || d > 60) return end(30); go(to, d > 7 ? 4.3 : 3.2, dt); if (d < 7.5 && !t.heard) { t.heard = 1; aud.step(1.6); aud.step(1.6); toast('', L().thief.hear, 2200); }
        if (d < 7 && Math.cos(wrap(Math.atan2(-dx, -dz) - me.h)) > 0.35) { t.s = 'off'; t.t = 0; state.fame?.add(2); toast(L().thief.seen, L().thief.seenT, 4200); aud.ding(); return; }
        if (d < 1.05) { t.cash = Math.max(5, Math.min(150, Math.round(state.cash * 0.1), Math.floor(state.cash - 45))); bank.add(-t.cash); t.s = 'run'; t.t = 0; t.way = me.h + (Math.random() < 0.5 ? 0.3 : -0.3); aud.stop(); aud.blip(220, 0.05, 0.3, 0.1, 'sawtooth'); toast(`-$${t.cash}`, L().thief.took, 5000); } }
      else if (t.s === 'off') { go(to + Math.PI, 5, dt); if (t.t > 7) end(45 + Math.random() * 40); }
      else { /* he looks for the open side, tires after a while */ const v = t.t < 2.2 ? 8 : t.t < 12 ? 5.7 : 4.9; if (d < 14) t.way += wrap(to + Math.PI - t.way) * Math.min(1, dt * 0.8); if (!go(t.way, v, dt)) t.way += 2; else t.way += wrap(t.h - t.way) * Math.min(1, dt * 2);
        if (d < 1.5 && t.t > 1.5) { bank.add(t.cash); state.fame?.add(6); aud.win(4); toast(L().thief.got, `+$${t.cash} · ${L().fame.title} +6`, 5000); t.s = 'off'; t.t = 2; return; } if (t.t > 32 || d > 75) { toast('', L().thief.lost, 4200); end(60 + Math.random() * 40); return; } }
      if (t) { pin.visible = t.s === 'run'; pin.position.set(t.x, 2.6 + Math.sin(t.t * 5) * 0.12, t.z); pin.rotation.y += dt * 3; } },
    draw(put) { if (t) put(HOOD, t.x, W.walk.floor(t.x, t.z, 0.3) ?? 0.15, t.z, t.h, t.v > 3.6 ? ACT.run : t.v > 0.1 ? ACT.walk : ACT.idle, t.ph, t.v > 3.6 ? 1 : 0.9); } };
}
