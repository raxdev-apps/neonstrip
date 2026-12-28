/* How many points are drawn, 62 to 100 %, in small steps many times a minute, so a heavy corner costs a little sharpness and not a missed frame.
   A single bad moment changes nothing: every change of size can be seen on thin lines of light (0.9.6).
   Fed with the true time between frames; no other parts of the game in here, so tools/res.mjs can try it on a made-up phone. */
export function createRes(start = 0.9, min = 0.62) {
  let k = Math.max(min, Math.min(1, start)), top = 1, n = 0, late = 0, sum = 0, good = 0, hold = 0, from = null, floor = 0, lift = 0, fails = 0, base = start, sus = 0;
  /* fewer points did not help, so the points are not what is slow: give the picture back and leave it alone for a while, longer every time */
  const back = () => { k = Math.max(k, Math.min(0.9, from ? from.k : base)); top = 1; hold = Math.min(180, 60 * ++fails); from = null; floor = 0; good = 0; };
  return { back, get k() { return k; }, get atMin() { return k <= min + 0.005 && hold <= 0; }, reset() { n = late = sum = good = 0; },
    /* returns true when the size changed */
    feed(raw) {
      n++; sum += raw; if (raw > 0.0225) late++; if (sum < 0.5) return false; const l = late, q = late / n, was = k; n = late = 0; const dt = sum; sum = 0; lift += dt; if (hold > 0) { hold -= dt; return false; }
      if (l < 2) sus = Math.max(0, sus - 0.5); else if (l < 6 && ++sus < 2) { good = 0; return false; }
      if (l >= 2) { good = 0; if (!from) { from = { q, k }; base = k; } if (k > min) { top = Math.max(min, Math.min(top, k - 0.02)); k = Math.max(min, k - (l >= 6 ? 0.1 : 0.05)); lift = 0; floor = 0; }
        else if (++floor >= 6 && q < 0.2 && q > from.q * 0.7) back(); }
      else if (!l) { good += dt; if (good > 3 && k < top) { k = Math.min(top, k + 0.02); good = 1.5; } if (good > 6) { from = null; fails = 0; } if (lift > 20 && top < 1) { top = Math.min(1, top + 0.03); lift = 0; } } else good = Math.min(good, 1);
      return k !== was; } };
}
