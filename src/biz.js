/* The player's own businesses. They earn while he plays: a game hour of play brings a share of the day's takings into the safe. Skipping time earns nothing, and the safe holds the takings of two days.
   Days with an event in the stadium bring half as much again to places with guests. No graphics here. */
export const BIZ = [{ k: 'cart', cost: 600, day: 130, star: 1 }, { k: 'bar', cost: 2500, day: 460, star: 2, ev: 1 }, { k: 'club', cost: 9000, day: 1500, star: 3, ev: 1 }, { k: 'share', cost: 30000, day: 4400, star: 4 }], UP = [1, 1.5, 2.2], NIGHT = [{ c: 0, f: 1, e: 1 }, { c: 250, f: 1.4, e: 1.4 }, { c: 700, f: 1.6, e: 2.2 }], HOME_COST = 6000, HOME_STAR = 2;
export function createBiz(state, { save }) {
  const S = () => (state.met.biz ||= { own: {}, safe: 0, sum: 0 }), b = (k) => BIZ.find((q) => q.k === k), lvl = (k) => S().own[k] || 0, day = (k) => Math.round(b(k).day * (UP[lvl(k) - 1] || 0)), total = () => BIZ.reduce((a, q) => a + day(q.k), 0); let t = 0;
  return { S, lvl, day, total, get safe() { return Math.floor(S().safe); }, full: () => total() > 0 && S().safe >= total() * 2 - 1,
    price: (k) => (lvl(k) === 0 ? b(k).cost : lvl(k) < 3 ? Math.round(b(k).cost * [0, 0.45, 0.8][lvl(k)] / 10) * 10 : 0),
    buy(k, stars) { const c = this.price(k); if (!c || state.cash < c || (!lvl(k) && stars < b(k).star)) return 0; S().own[k] = lvl(k) + 1; return c; },
    /* dt = seconds of real play; 1800 of them are one day */
    /* what the club plays today: 0 house DJ, 1 guest, 2 a star who pays off on days with an event */ night: (d) => (S().night?.d === d ? S().night.k : 0), book(d, k) { S().night = { d, k }; save(); },
    tick(dt, event, d) { if (!total()) return; let inc = 0; for (const q of BIZ) inc += day(q.k) * (event && q.ev ? 1.5 : 1) * (q.k === 'club' ? NIGHT[this.night(d)][event ? 'e' : 'f'] : 1); S().safe = Math.min(total() * 2, S().safe + inc * Math.min(dt, 0.25) / 1800); if ((t += dt) > 15) { t = 0; save(); } },
    collect() { const n = Math.floor(S().safe); S().safe -= n; S().sum += n; return n; } };
}
