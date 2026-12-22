/* People walk the real pavements, stairs and footbridges. */
import { rng } from './common.js';
import { createPeople, guest, look, ACT } from './people.js';
export function createCrowd(scene, D, low, walk, mid, DATA) {
  const P = createPeople(scene, low || mid, DATA, low), r = rng(17), N = D.pn.slice(), E = D.pe.slice(), adj = N.map(() => []); E.forEach((e, i) => { adj[e[0]].push(i); adj[e[1]].push(i); });
  const n = low ? 110 : mid ? 170 : 260, ppl = Array.from({ length: n }, () => ({ l: guest(r, r() < 0.06), sc: 0.94 + r() * 0.12, v: 0.9 + r() * 0.75, ph: r() * 60, o: (r() - 0.5) * 2, on: false })), cells = {}; E.forEach((e, i) => { const x = (N[e[0]][0] + N[e[1]][0]) / 2, z = (N[e[0]][1] + N[e[1]][1]) / 2, k = Math.floor(x / 40) + ',' + Math.floor(z / 40), w = Math.ceil(e[4] / 5) * (Math.abs(x - 8) < 60 ? 2 : 1); for (let q = 0; q < w; q++) (cells[k] ||= []).push(i); });
  const put = (p, c, near) => { for (let t = 0; t < 12; t++) { const a = r() * 6.28, d = near ? r() * 150 : 70 + r() * 85, l = cells[Math.floor((c.x + Math.cos(a) * d) / 40) + ',' + Math.floor((c.z + Math.sin(a) * d) / 40)]; if (!l) continue; p.e = l[(r() * l.length) | 0]; p.f = r() < 0.5; p.t = r() * E[p.e][4]; p.on = true; p.x = undefined; return; } p.on = false; };
  /* spectators at the lake rail */
  const rail = [], R = D.laker; { const m = R.length / 2; let acc = 0; for (let i = 0; i < m; i++) { const j = (i + 1) % m, x0 = R[i * 2], z0 = R[i * 2 + 1], x1 = R[j * 2], z1 = R[j * 2 + 1], L = Math.hypot(x1 - x0, z1 - z0); acc += L; if (acc < 2.4 || (x0 < -35 && r() < 0.5)) continue; const cx = -105 - x0, cz = 40 - z0, q = Math.hypot(cx, cz), nx = -cx / q, nz = -cz / q, x = x0 + nx * (1.05 + r() * 0.5), z = z0 + nz * (1.05 + r() * 0.5); if (walk.at(x, z) !== 0) continue; acc = 0; rail.push({ x, z, h: Math.atan2(cx, cz) + (r() - 0.5) * 0.5, l: guest(r, r() < 0.08), a: [ACT.idle, ACT.text, ACT.photo, ACT.photo, ACT.talk][(r() * 5) | 0], ph: r() * 60, k: r() }); } }
  let t = 0;
  return {
    /* pavements of another block; they stay known, people only ever walk near the player */
    addGraph(G) { const o = N.length, e0 = E.length; G.pn.forEach((p) => { N.push(p); adj.push([]); }); G.pe.forEach((e, i) => { const q = [e[0] + o, e[1] + o, e[2], e[3], e[4]], a = N[q[0]], b = N[q[1]]; E.push(q); adj[q[0]].push(e0 + i); adj[q[1]].push(e0 + i); const k = Math.floor((a[0] + b[0]) / 80) + ',' + Math.floor((a[1] + b[1]) / 80), w = Math.ceil(q[4] / 5); for (let j = 0; j < w; j++) (cells[k] ||= []).push(e0 + i); }); },
    P, ppl, rail,
    update(dt, cam, me, show, night) {
      t += dt; P.begin(cam); const c = me; if (!this.ready) { this.ready = true; ppl.forEach((p) => put(p, c, true)); }
      for (const p of ppl) { if (!p.on) { put(p, c); continue; } let e = E[p.e], a = N[p.f ? e[0] : e[1]], b = N[p.f ? e[1] : e[0]]; p.t += p.v * dt * (e[3] === 2 ? 0.55 : 1); if (p.t >= e[4]) { p.t -= e[4]; const nd = p.f ? e[1] : e[0], l = adj[nd]; let pick = -1, bs = -9; const dx = b[0] - a[0], dz = b[1] - a[1], dl = Math.hypot(dx, dz) || 1; for (const i of l) { if (i === p.e && l.length > 1) continue; const q = E[i], o = N[q[0] === nd ? q[1] : q[0]], ex = o[0] - b[0], ez = o[1] - b[1], el = Math.hypot(ex, ez) || 1, s = (dx * ex + dz * ez) / dl / el + r() * 1.3; if (s > bs) { bs = s; pick = i; } } p.f = E[pick][0] === nd; p.e = pick; e = E[pick]; a = N[p.f ? e[0] : e[1]]; b = N[p.f ? e[1] : e[0]]; }
        const L = e[4] || 1, u = Math.min(1, p.t / L), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, w = p.o * e[2]; let x = a[0] + (b[0] - a[0]) * u - uz * w, z = a[1] + (b[1] - a[1]) * u + ux * w; const y = e[3] === 2 ? 0.15 + Math.max(a[2], b[2]) * 0 + (a[2] || 0.15) + ((b[2] || 0.15) - (a[2] || 0.15)) * u - 0.15 : e[3] === 1 ? 6.4 : 0.15;
        if (p.x === undefined) { p.x = x; p.z = z; p.y = y; p.h = Math.atan2(ux, uz); } const k = 1 - Math.exp(-dt * 3.2); p.x += (x - p.x) * k; p.z += (z - p.z) * k; p.y += (y - p.y) * Math.min(1, dt * 9); let dh = Math.atan2(ux, uz) - p.h; while (dh > Math.PI) dh -= 6.2832; while (dh < -Math.PI) dh += 6.2832; p.h += dh * k; const dm = Math.hypot(p.x - c.x, p.z - c.z); if (dm < 0.7 && Math.abs(p.y - c.y) < 1.5 && !c.car) { const q = Math.max(dm, 0.05); p.x += (p.x - c.x) / q * dt * 1.6; p.z += (p.z - c.z) / q * dt * 1.6; }
        if (dm > 175) { put(p, c); continue; } const am = 0.72 + p.v * 0.2; p.ph += p.v * dt * 4.69 / am * (e[3] === 2 ? 0.55 : 1); P.put(p.x, p.y, p.z, p.h, ACT.walk, p.ph, am, p.l, p.sc); }
      const want = show ? 1 : 0.35 + night * 0.25; for (const q of rail) { if (q.k > want || Math.hypot(q.x - c.x, q.z - c.z) > 170) continue; q.ph += dt * 3; P.put(q.x, 0.15, q.z, q.h, show && q.a === ACT.idle && q.k < 0.2 ? ACT.wave : q.a, q.ph, 1, q.l); }
    },
    me(l, x, y, z, h, act, ph, amt) { P.put(x, y, z, h, act, ph, amt, l); }, end() { P.end(); }, look, ACT
  };
}
