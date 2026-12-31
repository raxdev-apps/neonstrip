/* The way from the airplane window down to the street, the same for the film (tools/fly.py land) and for the living city that takes over just above the street, so one glides into the other.
   The film behind the window flies in over the Strip and comes to rest above the lake (`fly`), where only the city goes on moving, round and round. The landing begins from there, or from one of two places on the way. Seconds t run from there: first over to the straight glide, then along it to the picture with which play begins. */
export const KEY = [[-3, [425, 178, 1290], [-55, -15, 330]], [0, [342, 154, 1140], [-68, -15, 190]], [4, [252, 130, 905], [-95, -10, 10]], [8, [168, 118, 705], [-85, -4, -130]], [12, [104, 112, 490], [-34, 20, -330]], [15, [80, 114, 330], [20, 38, -560]]];
export const at = (u) => { let i = 1; while (i < KEY.length - 1 && KEY[i + 1][0] <= u) i++; if (u < KEY[1][0]) i = 0; const k = (u - KEY[i][0]) / (KEY[i + 1][0] - KEY[i][0]), h = (c) => { const g = (j) => KEY[Math.max(0, Math.min(KEY.length - 1, j))], y = (j, d) => g(j)[c][d], m = (j, d) => (y(j + 1, d) - y(j - 1, d)) / Math.max(1, g(j + 1)[0] - g(j - 1)[0]), D = KEY[i + 1][0] - KEY[i][0], a = 2 * k ** 3 - 3 * k * k + 1, b = k ** 3 - 2 * k * k + k, e = -2 * k ** 3 + 3 * k * k, f = k ** 3 - k * k; return [0, 1, 2].map((d) => a * y(i, d) + b * D * m(i, d) + e * y(i + 1, d) + f * D * m(i + 1, d)); }; return [h(1), h(2)]; };
/* where the landing leaves the round film, how long it takes from there to the glide, how fast the round film runs before */
export const REST = [128, 114, 578, -2.87, -0.135], SLOW = 4.7, FROM = [3.8, 7.7, 7.7 + SLOW], HEAD = [1.9, 1.5, 2.0], GLIDE = 2.7, LEFT = 1.25, RATE = 2.6;
/* the last pictures of the landing stand still already: there the living city takes over */
export const STAY = 0.35, HOLD = 8;
/* place and direction of the flight at u; from FROM[2] on it rests */
export function fly(u) { const a = FROM[1]; if (u <= a) return loop(u); const h = SLOW, k = Math.min(1, (u - a) / h), d = 0.001, A = loop(a), A2 = loop(a + d); A[3] = turn(A[3], REST[3]); A2[3] = turn(A2[3], REST[3]); const q = [2 * k ** 3 - 3 * k * k + 1, k ** 3 - 2 * k * k + k, -2 * k ** 3 + 3 * k * k]; return A.map((v, i) => q[0] * v + q[1] * h * (A2[i] - v) / d + q[2] * REST[i]); }
/* the picture with which play begins: place, direction (yaw, pitch) */
export const E0 = { p: [-22.99, 1.826, 150.571], yaw: Math.atan2(-0.40907, -0.91212), pit: -0.02625 };
const S = 235, POW = 2.4, mix = (a, b, k) => a + (b - a) * k, soft = (k) => k * k * k * (k * (6 * k - 15) + 10), cl = (x) => Math.max(0, Math.min(1, x));
const glide = (t) => { const k = cl(t / GLIDE), s = S * Math.pow(1 - k, POW), e = soft(k); return [E0.p[0] + 0.40907 * s, E0.p[1] + 0.0263 * s + 46 * Math.pow(s / S, 1.3), E0.p[2] + 0.91212 * s, E0.yaw + 0.16 * (1 - e), mix(-0.21, E0.pit, e)]; };
const loop = (u) => { const [p, l] = at(u), x = l[0] - p[0], y = l[1] - p[1], z = l[2] - p[2]; return [...p, Math.atan2(x, z), Math.atan2(y, Math.hypot(x, z))]; };
const turn = (a, b) => { while (a - b > Math.PI) a -= 2 * Math.PI; while (a - b < -Math.PI) a += 2 * Math.PI; return a; };
/* place and direction at t; b: which of the three */
export function pose(b, t) { const h = HEAD[b], U = FROM[b]; if (t >= h) return glide(t - h); if (t <= 0) return fly(U + t * RATE); const d = 0.001, k = t / h, A = fly(U), A2 = fly(U + d * RATE), B = glide(0), B2 = glide(d); A[3] = turn(A[3], B[3]); A2[3] = turn(A2[3], B[3]); const q = [2 * k ** 3 - 3 * k * k + 1, k ** 3 - 2 * k * k + k, -2 * k ** 3 + 3 * k * k, k ** 3 - k * k]; return A.map((a, i) => q[0] * a + q[1] * h * (A2[i] - a) / d + q[2] * B[i] + q[3] * h * (B2[i] - B[i]) / d); }
/* length of the film and of the whole way */
export const FILM = HEAD.map((h) => h + GLIDE + STAY), WAY = HEAD.map((h) => h + GLIDE);
/* the lens: half height of the picture and how far its middle lies above the axis (tangents); at the window 0.3074 and 0.1127, over the street as in play */
export const lens = (b, t, end) => { const k = soft(cl((t - HEAD[b] + 1.5) / 2.4)); return [mix(0.3074, end, k), mix(0.1127, 0, k)]; };
/* 1 the look of the film, 0 the look of the game */
export const film = (b, t) => 1 - soft(cl((t - HEAD[b] + 0.15) / (GLIDE - LEFT)));
/* fountains: second of the show at t; the same from the glide on, whichever way one came */
export const show = (b, t) => 61.2 + t - HEAD[b];
/* how much of the city the water mirrors: from the plane the lake shines in its own colour */
export const mirror = (b, t) => soft(cl((t - HEAD[b] + 0.2) / 0.9));
