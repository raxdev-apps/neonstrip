/* The calendar of the game. Day 0 is Saturday, 5 September. The stadium: American football on Sundays from September to January, football friendlies on every second Saturday in June, July and August,
   a great concert on the last Friday of the month from February to August. The orb: every two hours from 13:00 to 23:00. */
const D0 = Date.UTC(2026, 8, 5), at = (d) => new Date(D0 + d * 864e5);
export const HOUR = { am: 17, fo: 19, co: 20 }, KINDS = ['am', 'fo', 'co'], SHOWS = [13, 15, 17, 19, 21, 23], SEC = 75;
export const date = (d) => { const q = at(d); return { w: q.getUTCDay(), d: q.getUTCDate(), m: q.getUTCMonth() }; };
export function kindOn(day) { const q = date(day), { w, d, m } = q; if ((m > 7 || m === 0) && w === 0) return 'am'; if (m > 4 && m < 8 && w === 6 && Math.floor(day / 7) % 2 === 0) return 'fo'; if (m > 0 && m < 8 && w === 5 && date(day + 7).m !== m) return 'co'; return null; }
/* the next event of a kind (or of any kind) that has not begun yet */
export function nextEvent(day, hour, kind) { for (let d = day; d < day + 420; d++) { const k = kindOn(d); if (!k || (kind && k !== kind) || (d === day && hour >= HOUR[k])) continue; return { k, day: d, hour: HOUR[k], left: ((d - day) * 24 + HOUR[k] - hour) * SEC }; } return null; }
/* what is on right now: past = seconds since its start */
export function nowEvent(day, hour) { const k = kindOn(day); return k && hour >= HOUR[k] ? { k, day, hour: HOUR[k], past: (hour - HOUR[k]) * SEC } : null; }
export function nextShow(hour) { const p = SHOWS.filter((h) => h <= hour).pop(), n = SHOWS.find((h) => h > hour) ?? SHOWS[0] + 24, past = p === undefined ? 1e6 : (hour - p) * SEC, left = (n - hour) * SEC, late = past < 25; return { past, left, late, open: late || left < 38, h: (late ? p : n) % 24, next: n }; }
