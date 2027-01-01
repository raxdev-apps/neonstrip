/* Reputation: good work, new places and good clothes make a name on the Strip. Five levels, each opens something real; careless work takes a little back, a level once reached stays. */
export const STEPS = [0, 60, 170, 380, 750], STYLE = [1, 1.05, 1.1, 1.2, 1.35];
export function createFame(state, { save, up }) {
  const M = state.met; if (typeof M.rep !== 'number') { /* what was done before counts too */ M.rep = Math.round((M.taxi?.n || 0) * 7 + (M.valet?.n || 0) * 5 + (M.dealer?.n || 0) * 3 + state.seen.length * 6); M.top = 1; while (M.top < 5 && M.rep >= STEPS[M.top]) M.top++; }
  const lvl = () => M.top || 1;
  return { get v() { return M.rep; }, get lvl() { return lvl(); }, style: () => STYLE[M.fit || 0], tips: () => 1 + (lvl() - 1) * 0.1,
    /* points for something done well; clothes add to a gain, never to a loss */
    add(n) { if (n > 0) window.RXCloud?.progress?.(); /* minutes of play count on after two hours only with progress */ const g = n > 0 ? n * STYLE[M.fit || 0] : n; M.rep = Math.max(STEPS[lvl() - 1], Math.round((M.rep + g) * 10) / 10); let rose = 0; while (lvl() < 5 && M.rep >= STEPS[lvl()]) { M.top = lvl() + 1; rose = 1; } save(); if (rose) up(lvl()); return g; },
    /* only for the test tools */ set(l) { M.top = l; M.rep = STEPS[l - 1]; save(); },
    part() { const l = lvl(); return l > 4 ? 1 : (M.rep - STEPS[l - 1]) / (STEPS[l] - STEPS[l - 1]); } };
}
