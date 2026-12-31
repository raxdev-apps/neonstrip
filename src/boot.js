/* What happens before the game itself: the cubes of RAXDEVLAB, then the window of the airplane as soon as its pictures are here, then the big game file. The count from 1 to 100 lives here too:
   it is moved by the graphics chip, so it goes on evenly even while the game is busy building the city; the game only says what share of its work is done. */
(() => {
  const h = location.hash, get = (k, d) => { try { return JSON.parse(localStorage.getItem('neonstrip.' + k)) ?? d; } catch (e) { return d; } }, ses = (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, $ = (s) => document.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const test = /test/.test(h) && !/let/.test(h), fly = !!((!/ulica|test/.test(h) || /let/.test(h) || ses('ns.fly')) && !ses('ns.go')), en = get('lang', 'sl') === 'en', v = $('#fly video'), play = $('#play'); document.documentElement.lang = en ? 'en' : 'sl';
  $('#t-line').textContent = en ? 'Ladies and gentlemen, Las Vegas is below us.' : 'Dame in gospodje, pod nami je Las Vegas.'; const who = get('look', 'f'); document.querySelectorAll('.who button').forEach((b) => { b.textContent = { f: en ? 'Woman' : 'Ženska', m: en ? 'Man' : 'Moški' }[b.dataset.w]; b.classList.toggle('on', b.dataset.w === who); });
  /* One loading for the whole start (nalaganje.js): it begins in the middle of the screen; when the airplane is here, the same cubes and the same number glide down to the place of the button and go on. The game only says what share of its work is done; at 100 the button comes. */
  const X = window.RXL, ok = () => { play.classList.remove('nal'); play.classList.add('ok'); }; window.NS_CNT = { now: () => X?.now() || 0, part(f) { X?.part?.(0.12 + 0.88 * f); }, done() { X?.done && X.el.isConnected ? X.done().then(ok, ok) : ok(); } };
  const js = () => { const s = document.createElement('script'); s.src = 'game.js?v=' + window.NS_V; document.body.append(s); }, title = $('#title'); play.classList.add('nal'); new Image().src = 'img/ui/gumb.webp';
  if (test) { window.RXL?.off(); js(); return; }
  if (X) { X.hand = true; if (!X.known) X.left(9000); }
  if (!fly) { $('#fly').remove(); title.classList.remove('fly'); }
  const img = (e) => (e ? e.decode().catch(() => {}) : 0), need = [img($('#znak')), document.fonts ? Promise.all(['500 16px Figtree', '600 16px Figtree', '700 16px Figtree'].map((f) => document.fonts.load(f, 'Aa'))).catch(() => {}) : 0]; if (fly) { v.src = 'map/fly.mp4'; const p = new Image(); p.src = v.poster; need.push(img($('#fly .kab')), img(p), Promise.race([new Promise((r) => { v.addEventListener('canplay', r, { once: true }); v.addEventListener('error', r, { once: true }); }), wait(1500)])); }
  Promise.race([Promise.all(need), wait(3500)]).then(() => X?.dock($('#t-k'), $('#t-n'))).then(() => { if (fly) { v.play().catch(() => {}); setTimeout(() => $('#fly').classList.add('open'), 160); } setTimeout(js, fly ? 520 : 0); });
})();
