/* Solid bodies on the ground, seen from above: boxes for cars, circles for trunks and posts. Who touches whom, how deep, and what a blow does to both.
   Pure arithmetic: used by the player's car (drive.js), by the traffic (traffic.js) and by tools/solid.mjs. Heading h looks along (sin h, cos h); metres, seconds, tons. */
export const MASS = { sedan: 1.6, taxi: 1.7, police: 1.9, limo: 2.8, sport: 1.45, muscle: 1.8, hyper: 1.4, moto: 0.32, suv: 2.3, bus: 13, hatch: 1.15, lumo: 1.9, coupe: 1.5, roadster: 1.3, gt: 1.65, wedge: 1.4, orbita: 1.3, pickup: 2.4, van: 2.3, regent: 2.7, magnat: 2.2, classic: 2.0, reina: 1.8, rusty: 1.0, duna: 0.8, chopper: 0.38, kobra: 0.28, piccola: 0.2, lord: 2.6, duke: 2.2, halden: 1.7, falk: 1.45, kaiser: 2.1, fels: 2.6, corsa: 1.45, spider: 1.5, raijin: 1.7, mast: 3.9, baja: 2.9, king: 6, bagger: 0.42, furia: 0.27, atlas: 0.34, triton: 0.55 };
const O = { d: 0, nx: 0, nz: 0 };
/* two boxes with half length and half width. Gives the depth (0 when apart) and in O the way out for the first */
export function sat(ax, az, ah, al, aw, bx, bz, bh, bl, bw) {
  const dx = ax - bx, dz = az - bz, R = al + aw + bl + bw; if (dx > R || dx < -R || dz > R || dz < -R) return 0; const s = Math.sin(ah), c = Math.cos(ah), S = Math.sin(bh), C = Math.cos(bh), k = Math.abs(s * S + c * C), q = Math.abs(s * C - c * S); let best = 1e9;
  const ax_ = (x, z, ra, rb) => { const p = dx * x + dz * z, d = ra + rb - Math.abs(p); if (d <= 0) return false; if (d < best) { best = d; const g = p < 0 ? -1 : 1; O.nx = x * g; O.nz = z * g; } return true; };
  if (!ax_(s, c, al, bl * k + bw * q) || !ax_(c, -s, aw, bl * q + bw * k) || !ax_(S, C, al * k + aw * q, bl) || !ax_(C, -S, al * q + aw * k, bw)) return 0; O.d = best; return best;
}
export const way = O;
/* a box against a circle */
export function round(ax, az, ah, al, aw, x, z, r) {
  const s = Math.sin(ah), c = Math.cos(ah), dx = x - ax, dz = z - az, u = dx * c - dz * s, w = dx * s + dz * c, cu = Math.max(-aw, Math.min(aw, u)), cw = Math.max(-al, Math.min(al, w)); let nu = cu - u, nw = cw - w, d = Math.hypot(nu, nw);
  if (d >= r) return 0; if (d < 1e-4) { const a = aw - Math.abs(u), b = al - Math.abs(w); if (a < b) { nu = u > 0 ? -1 : 1; nw = 0; O.d = a + r; } else { nu = 0; nw = w > 0 ? -1 : 1; O.d = b + r; } } else { nu /= d; nw /= d; O.d = r - d; }
  O.nx = nu * c + nw * s; O.nz = -nu * s + nw * c; return O.d;
}
/* where two boxes meet: the middle of the corners that lie in the other one */
const P = [0, 0]; export function meet(ax, az, ah, al, aw, bx, bz, bh, bl, bw) {
  let n = 0, X = 0, Z = 0; const f = (x, z, h, l, w, ox, oz, oh, ol, ow) => { const s = Math.sin(h), c = Math.cos(h), S = Math.sin(oh), C = Math.cos(oh); for (let i = 0; i < 4; i++) { const a = i & 1 ? l : -l, b = i & 2 ? w : -w, px = x + s * a + c * b, pz = z + c * a - s * b, dx = px - ox, dz = pz - oz; if (Math.abs(dx * S + dz * C) <= ol + 0.05 && Math.abs(dx * C - dz * S) <= ow + 0.05) { X += px; Z += pz; n++; } } };
  f(ax, az, ah, al, aw, bx, bz, bh, bl, bw); f(bx, bz, bh, bl, bw, ax, az, ah, al, aw); P[0] = n ? X / n : (ax + bx) / 2; P[1] = n ? Z / n : (az + bz) / 2; return P;
}
/* a blow between A and B along n (which points at A). Each: x,z, vx,vz, w (turn), m, l (half length), b (half width); B.m = 0 cannot be moved. Changes the speeds, gives how hard it was in m/s */
export function blow(A, B, nx, nz, px, pz, back = 0.18, rub = 0.25) {
  const ia = 1 / A.m, ib = B.m ? 1 / B.m : 0, Ia = 3 / (A.m * (A.l * A.l + A.b * A.b)) , Ib = B.m ? 3 / (B.m * (B.l * B.l + B.b * B.b)) : 0, ax = px - A.x, az = pz - A.z, bx = px - B.x, bz = pz - B.z;
  const rx = A.vx + A.w * az - B.vx - B.w * bz, rz = A.vz - A.w * ax - B.vz + B.w * bx, vn = rx * nx + rz * nz; if (vn >= 0) return 0; const ca = az * nx - ax * nz, cb = bz * nx - bx * nz, j = -(1 + back) * vn / (ia + ib + ca * ca * Ia + cb * cb * Ib);
  const tx = -nz, tz = nx, vt = rx * tx + rz * tz, ta = az * tx - ax * tz, tb = bz * tx - bx * tz, jt = Math.max(-rub * j, Math.min(rub * j, -vt / (ia + ib + ta * ta * Ia + tb * tb * Ib) * 0.6)), Jx = j * nx + jt * tx, Jz = j * nz + jt * tz; A.vx += Jx * ia; A.vz += Jz * ia; A.w += (az * Jx - ax * Jz) * Ia; B.vx -= Jx * ib; B.vz -= Jz * ib; B.w -= (bz * Jx - bx * Jz) * Ib; return -vn;
}
/* a car that was struck slides on its tyres until it stands; at(x,z) > 2 is a wall */
export function glide(o, L, W, dt, at) { const v = Math.hypot(o.kx, o.kz); if (v < 0.05 && Math.abs(o.kw) < 0.03) { o.kx = o.kz = o.kw = 0; return false; } const x = o.x + o.kx * dt, z = o.z + o.kz * dt, h = o.h + o.kw * dt, s = Math.sin(h), c = Math.cos(h); let wall = false; if (at) for (let i = 0; i < 8 && !wall; i++) { const a = [1, 1, 1, 0, 0, -1, -1, -1][i] * L / 2, b = [1, 0, -1, 1, -1, 1, 0, -1][i] * W / 2; wall = at(x + s * a + c * b, z + c * a - s * b) > 2; } if (wall) { o.kx *= -0.25; o.kz *= -0.25; o.kw *= 0.4; } else { o.x = x; o.z = z; o.h = h; } const k = Math.max(0, 1 - 8.5 * dt / Math.max(v, 0.01)); o.kx *= k; o.kz *= k; o.kw *= Math.max(0, 1 - dt * 3.2); return true; }
