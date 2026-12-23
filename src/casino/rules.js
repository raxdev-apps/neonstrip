/* The rules of the three games, without any picture, so they can be tested in Node (tools/rules.mjs). Play money only. */
export const rnd = (n) => { const a = new Uint32Array(1), m = Math.floor(4294967296 / n) * n; do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; };

/* ---- slot: three reels, one line. Symbols: 0 cherry 1 palm 2 bell 3 star 4 diamond 5 seven */
export const REEL = [0, 1, 2, 0, 3, 1, 0, 2, 1, 4, 0, 1, 3, 2, 0, 1, 5, 0, 2, 1], PAY3 = [5, 7, 14, 40, 150, 500];
export const slotPay = (l) => { if (l[0] === l[1] && l[1] === l[2]) return PAY3[l[0]]; const c = l.filter((s) => s === 0).length; return c === 2 ? 2 : 0; };
export const slotSpin = () => { const stop = [rnd(REEL.length), rnd(REEL.length), rnd(REEL.length)], line = stop.map((i) => REEL[i]); return { stop, line, pay: slotPay(line) }; };

/* ---- roulette, one zero. A bet: {k:'n',n} or red black even odd low high d1 d2 d3 */
export const WHEEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]); export const isRed = (n) => RED.has(n);
/* how many times the stake comes back, the stake included */
export const roulettePay = (k, n) => k[0] === 'n' ? (+k.slice(1) === n ? 36 : 0) : n === 0 ? 0 : k === 'red' ? (isRed(n) ? 2 : 0) : k === 'black' ? (isRed(n) ? 0 : 2) : k === 'even' ? (n % 2 ? 0 : 2) : k === 'odd' ? (n % 2 ? 2 : 0) : k === 'low' ? (n < 19 ? 2 : 0) : k === 'high' ? (n > 18 ? 2 : 0) : Math.ceil(n / 12) === +k[1] ? 3 : 0;

/* ---- blackjack: six decks, dealer stands on every 17, blackjack pays 3 to 2, double on the first two cards. A card is 0..51, rank = c % 13 (0 ace) */
export const shoe = () => { const s = []; for (let d = 0; d < 6; d++) for (let c = 0; c < 52; c++) s.push(c); for (let i = s.length - 1; i > 0; i--) { const j = rnd(i + 1); [s[i], s[j]] = [s[j], s[i]]; } return s; };
export const count = (h) => { let v = 0, a = 0; for (const c of h) { const r = c % 13; v += r === 0 ? 11 : Math.min(10, r + 1); if (r === 0) a++; } while (v > 21 && a) { v -= 10; a--; } return { v, soft: a > 0 }; };
export const natural = (h) => h.length === 2 && count(h).v === 21;
export const dealer = (h, s) => { while (count(h).v < 17) h.push(s.pop()); return h; };
/* what comes back for a stake of 1 */
export const settle = (me, de) => { const a = count(me).v, b = count(de).v; if (a > 21) return 0; if (natural(me)) return natural(de) ? 1 : 2.5; if (natural(de)) return 0; return b > 21 || a > b ? 2 : a === b ? 1 : 0; };

/* ---- wheel of fortune: a standing wheel with 54 fields. The number says how many times the stake comes back, the stake included */
export const SIX = { 2: 26, 4: 13, 7: 7, 10: 5, 25: 2, 50: 1 };
export const RIM = (() => { const o = [], left = {}; for (let i = 0; i < 54; i++) { let b = null, bd = -9; for (const k in SIX) { const d = SIX[k] * (i + 0.5) / 54 - (left[k] || 0); if (d > bd && !(o[i - 1] === +k && k !== '2')) { bd = d; b = k; } } left[b] = (left[b] || 0) + 1; o.push(+b); } return o; })();
export const sixPay = (k, i) => (RIM[i] === +k ? RIM[i] : 0);
