/* The swimming pools of the hotels: loungers, parasols and cabanas in the colours of the house, people who lie in the sun or stand in the water, and a place to lie down yourself.
   Where everything stands comes from the map (tools/map/pools.py -> D.lou: x, z, heading, kind + 10 x colour). */
import * as THREE from 'three';
import { Bag, LOD, lit, rng } from './common.js';
import { glowMat } from './ground.js';
import { look, ACT } from './people.js';
const SET = [[[0.95, 0.90, 0.80], [0.93, 0.90, 0.84], [0.80, 0.70, 0.52]], [[0.95, 0.95, 0.93], [0.10, 0.30, 0.62], [0.95, 0.95, 0.93]], [[0.95, 0.93, 0.90], [0.86, 0.30, 0.20], [0.95, 0.93, 0.90]]]; /* cushion, cloth, second cloth */
const WOOD = [0.34, 0.20, 0.11], WHITE = [0.86, 0.86, 0.84];
function lounger(C) { const b = new Bag(); for (const s of [-1, 1]) { b.box(s * 0.31, 0.27, 0.05, 0.05, 0.06, 1.92, 0, WHITE); for (const z of [-0.72, 0.84]) b.box(s * 0.31, 0, z, 0.05, 0.28, 0.05, 0, WHITE); } b.box(0, 0.31, 0.42, 0.60, 0.085, 1.16, 0, C[0]); const g = new THREE.BoxGeometry(0.60, 0.085, 0.80).translate(0, 0.0425, -0.40).rotateX(0.42).translate(0, 0.31, -0.16); b.geo(g, C[0]); b.geo(new THREE.BoxGeometry(0.44, 0.07, 0.24).translate(0, 0.11, -0.62).rotateX(0.42).translate(0, 0.31, -0.16), C[1]); return b.build(); }
function parasol(C) { const b = new Bag(), n = 8, R = 1.42; b.geo(new THREE.CylinderGeometry(0.028, 0.028, 2.45, 6).translate(0, 1.22, 0), WOOD); b.geo(new THREE.CylinderGeometry(0.22, 0.25, 0.09, 10).translate(0, 0.045, 0), [0.5, 0.5, 0.48]); for (let i = 0; i < n; i++) { const a = i / n * 6.2832, e = (i + 1) / n * 6.2832, P = (t, r, y) => [Math.sin(t) * r, y, Math.cos(t) * r], c = i % 2 ? C[1] : C[2], m = (a + e) / 2, N = [Math.sin(m) * 0.36, 0.93, Math.cos(m) * 0.36], D = N.map((v) => -v), o = [0, 0]; b.tri([0, 2.62, 0], P(a, R, 2.10), P(e, R, 2.10), N, o, o, o, c); b.tri([0, 2.60, 0], P(e, R, 2.08), P(a, R, 2.08), D, o, o, o, c.map((v) => v * 0.62)); const q = [P(a, R, 1.93), P(e, R, 1.93), P(e, R, 2.10), P(a, R, 2.10)], H = [Math.sin(m), 0, Math.cos(m)]; b.quad(...q, H, [o, o, o, o], c); } b.geo(new THREE.SphereGeometry(0.05, 6, 5).translate(0, 2.66, 0), WOOD); return b.build(); }
function cabana(C) { const b = new Bag(), W = 2.9, D = 2.6, H = 2.45; for (const x of [-1, 1]) for (const z of [-1, 1]) b.box(x * (W / 2 - 0.06), 0, z * (D / 2 - 0.06), 0.11, H, 0.11, 0, WOOD); b.box(0, H, 0, W + 0.24, 0.09, D + 0.24, 0, C[0]); for (const z of [-1, 1]) b.box(0, H - 0.20, z * (D / 2 + 0.07), W + 0.2, 0.22, 0.03, 0, C[1]); for (const x of [-1, 1]) b.box(x * (W / 2 + 0.07), H - 0.20, 0, 0.03, 0.22, D + 0.2, 0, C[1]);
  b.box(0, 0.05, -D / 2 + 0.05, W - 0.2, H - 0.1, 0.04, 0, C[0]); for (const x of [-1, 1]) for (let i = 0; i < 4; i++) b.box(x * (W / 2 - 0.05), 0.05, -D / 2 + 0.18 + i * 0.13, 0.05 + (i % 2) * 0.05, H - 0.15, 0.12, 0, i % 2 ? C[0].map((v) => v * 0.88) : C[0]); for (const x of [-1, 1]) for (let i = 0; i < 2; i++) b.box(x * (W / 2 - 0.05), 0.05, D / 2 - 0.20 - i * 0.12, 0.06 + i * 0.05, H - 0.15, 0.11, 0, C[1]);
  /* a low sofa, two cushions, a table with a bucket */ b.box(0, 0.05, -0.62, 2.2, 0.34, 0.86, 0, WOOD); b.box(0, 0.39, -0.62, 2.16, 0.14, 0.84, 0, C[0]); b.box(0, 0.5, -1.0, 2.16, 0.42, 0.16, 0, C[0]); for (const x of [-0.75, 0.75]) b.box(x, 0.54, -0.84, 0.42, 0.32, 0.12, 0, C[1]); b.box(0.2, 0.05, 0.34, 0.7, 0.34, 0.5, 0, WOOD); b.geo(new THREE.CylinderGeometry(0.10, 0.08, 0.2, 8).translate(0.3, 0.49, 0.34), [0.75, 0.76, 0.78]); return b.build(); }
export const clothMat = () => lit(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0, vertexColors: true }), { key: 'metal', name: 'cloth' });
/* called while a block is made: short groups, so what is far or behind is never sent */
export function poolside(D, add, rims) {
  const L = D.lou || [], M = clothMat(), cell = {}, out = []; for (let i = 0; i < L.length; i += 4) { const k = L[i + 3] % 10, c = (L[i + 3] / 10) | 0; if (k > 3) continue; const t = k === 1 ? 0 : k; (cell[t + '_' + c + '_' + Math.floor(L[i] / 90) + '_' + Math.floor(L[i + 1] / 90)] ||= []).push(i); }
  const geo = {}, M4 = new THREE.Matrix4(); for (const q in cell) { const [t, c] = q.split('_').map(Number), g = (geo[t + '_' + c] ||= [lounger, null, parasol, cabana][t](SET[c] || SET[0])), m = new THREE.InstancedMesh(g, M, cell[q].length); cell[q].forEach((i, n) => m.setMatrixAt(n, M4.makeRotationY(L[i + 2]).setPosition(L[i], 0.15, L[i + 1]))); m.castShadow = m.receiveShadow = true; m.userData.small = 1; if (t !== 3) m.userData.kd = t ? 'paras' : 'loung'; m.computeBoundingSphere(); add(m); out.push(m); }
  /* lamps under the rim light the water by night */
  if (rims.length) { const e = new Bag(), o = [0, 0]; for (const r of rims) { const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n, x0 = r[i * 2], z0 = r[i * 2 + 1], x1 = r[j * 2], z1 = r[j * 2 + 1], l = Math.hypot(x1 - x0, z1 - z0); if (l < 0.05) continue; for (const s of [1, -1]) { const A = [x0, 0.47, z0], B = [x1, 0.47, z1], C = [x1, 0.56, z1], E = [x0, 0.56, z0], N = [(z1 - z0) / l * s, 0, -(x1 - x0) / l * s]; s > 0 ? e.quad(A, B, C, E, N, [o, o, o, o], [0.12, 0.55, 0.62]) : e.quad(B, A, E, C, N, [o, o, o, o], [0.12, 0.55, 0.62]); } } } const m = new THREE.Mesh(e.build(), glowMat(0.35, 3)); m.userData.small = 1; m.matrixAutoUpdate = false; add(m); out.push(m); }
  return out;
}
/* ---- the people by the pool; runs on the page */
const SWIM = [0x1f5f9a, 0xc23a34, 0x14161c, 0xe9a53a, 0x2d8f7a, 0xd05a86, 0x3aa0c8, 0x6a3f86], SK = [0xeec1a2, 0xdba67f, 0xc48a60, 0xa66f49, 0x74492f];
export function createPoolside(W, low) {
  const most = low ? 10 : 18; /* bodies cost more than anything else here */
  const B = {}, r = rng(71), who = []; for (let i = 0; i < 40; i++) { const k = (r() * 8) | 0, f = k > 3, s = [0, 1, 1, 2, 3, 4, 0][(r() * 7) | 0], c = SWIM[(r() * 8) | 0]; who.push(look({ who: k, skin: s, hair: [0, 1, 1, 2, 3, 4][(r() * 6) | 0], top: f ? c : SK[s], low: c, skirt: f && r() < 0.5, style: f ? [13, 14, 15][(r() * 3) | 0] : r() < 0.5 ? 10 : 11, bare: 1, shades: r() < 0.45, hat: r() < 0.14, seed: r(), pat: f && r() < 0.35 ? 5 : 0 })); }
  const near = []; let nx = 1e9, nz = 1e9, me = null;
  return {
    add(id, D) { const L = D.lou || [], l = []; for (let i = 0; i < L.length; i += 4) l.push({ x: L[i], z: L[i + 1], h: L[i + 2], k: L[i + 3] % 10, l: who[(i * 7 + (i >> 4)) % 40], s: (i * 0.137) % 1 }); if (l.length) B[id] = l; nx = 1e9; }, remove(id) { delete B[id]; nx = 1e9; },
    /* the nearest free lounger within reach */
    free(x, z) { let b = null, q = 1.5; for (const p of near) { if (p.k) continue; const d = Math.hypot(p.x - x, p.z - z); if (d < q) { q = d; b = p; } } return b; },
    draw(put, c, t, night, hour) {
      if (Math.hypot(c.x - nx, c.z - nz) > 8) { nx = c.x; nz = c.z; near.length = 0; for (const id in B) for (const p of B[id]) if (Math.abs(p.x - nx) < 85 && Math.abs(p.z - nz) < 85 && p.k < 5 && p.k !== 2 && p.k !== 3) near.push(p); near.sort((a, b) => Math.hypot(a.x - nx, a.z - nz) - Math.hypot(b.x - nx, b.z - nz)); }
      /* busy around noon, a few stay for the evening, nobody at night */ const full = hour > 8 && hour < 20 ? 1 - Math.abs(hour - 14) / 7.5 : hour < 23 && hour >= 20 ? 0.12 : 0; let n = 0;
      for (const p of near) { if (p.k === 0 || p.s > full || n >= most) continue; const d = Math.hypot(p.x - c.x, p.z - c.z); if (d > 70) continue; if (!LOD.see(p.x, p.z, 2)) continue; n++;
        if (p.k === 1) { if (W.things.n && W.things.gone(p.x, p.z)) continue; const s = Math.sin(p.h), q = Math.cos(p.h); put(p.x + s * 0.90, 0.525, p.z + q * 0.90, p.h, ACT.sun, t, 1, p.l, 1, 0, -1.5708); }
        else if (p.s < 0.3) { /* floats on the back and drifts */ const a = t * 0.05 + p.s * 40, x = p.x + Math.sin(a) * 0.5, z = p.z + Math.cos(a * 0.8) * 0.5; put(x, 0.29 + 0.02 * Math.sin(t * 1.1 + p.s * 30), z, a * 0.6, ACT.sun, t, 0, p.l, 1, 0, -1.5708); }
        else { const a = t * 0.09 + p.s * 50; put(p.x + Math.sin(a) * 0.45, -0.72 + 0.02 * Math.sin(t * 1.4 + p.s * 20), p.z + Math.cos(a * 0.7) * 0.45, p.h + 0.5 * Math.sin(a), ACT.swim, t + p.s * 60, 1, p.l); } } }
  };
}
