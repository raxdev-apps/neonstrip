#!/usr/bin/env python3
# python3 tools/smertest.py <folder> [picture prefix] : Smeraldo by finger: in at the ring, through the whole house on foot, play, bar, bouts of the robots with bets won, lost and left, out beside the lion
import http.server, threading, functools, sys
from playwright.sync_api import sync_playwright
root = sys.argv[1] if len(sys.argv) > 1 else '.'; shots = sys.argv[2] if len(sys.argv) > 2 else None
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)); threading.Thread(target=srv.serve_forever, daemon=True).start()
errors = []; bad = []
def ok(n, k, t=''):
    print('ok    ' if k else 'NAROBE', n, t, flush=True)
    if not k: bad.append(n)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); x = b.new_context(viewport={'width': 412, 'height': 780}, device_scale_factor=1 if shots else .3, is_mobile=True, has_touch=True); g = x.new_page(); g.set_default_timeout(300000)
    g.on('pageerror', lambda e: errors.append(str(e))); g.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None); g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"');if(!localStorage.getItem('neonstrip.met'))localStorage.setItem('neonstrip.cash','1000')")
    g.goto(f'http://127.0.0.1:{srv.server_port}/index.html#test'); g.wait_for_function('window.NS'); g.evaluate("()=>document.querySelector('#play').click()"); g.wait_for_timeout(400)
    def step(n=6): g.evaluate('(n)=>{for(let i=0;i<n;i++)NS.frame(1/30);NS.hud()}', n)
    def pic(n):
        if shots: g.wait_for_timeout(2600); g.evaluate('NS.frame(.02)'); g.screenshot(path=f'{shots}{n}.png')
    def act(): return g.evaluate("()=>document.querySelector('#b-act').hidden?'':document.querySelector('#b-act').textContent")
    def tap(sel): g.evaluate('(s)=>{const e=document.querySelector(s);if(!e)throw new Error("ni "+s);e.click()}', sel)
    inn = lambda v=1: g.wait_for_function(f"()=>document.body.classList.contains('in')==={'true' if v else 'false'}")
    for k, (n, px, pz, h) in enumerate([('Vstopi v Smeraldo', 45.55 - .8771 * 3.4, 1312.3 + .4803 * 3.4, 2.0716), ('V Ring Smeraldo', 94.6, 1347.3 + 3.2, 3.1416)]):
        r = g.evaluate("async([x,z,h])=>{await NS.near_go(x,z,h);Object.assign(NS.state.me,{x,z,h,v:0,car:null});NS.view.yaw=h;return [NS.W.walk.at(x,z),NS.W.walk.floor(x,z,.5)]}", [px, pz, h]); step(4); ok(f'vrata {n}', n in act() and r[1] is not None, (r, act())); pic('d%d' % k)
    r = g.evaluate("()=>{const o=[];for(const p of NS.W.smer.posts)o.push(!!NS.W.things.hard(p.x,p.z,.3));return [o.length,o.every(q=>q)]}"); ok('stebri in lev so trdi', r[1] and r[0] == 30, r)
    tap('#b-act'); inn(); g.wait_for_timeout(900); step(); ok('s prečne ulice k ringu', g.evaluate('()=>NS.state.me.z') < 5000); pic('c')
    r = g.evaluate("""()=>{const R=NS.room(),W=R.walk,Q=[[R.start2[0],R.start2[1]]],seen=new Set(),got={};let far=-1e9;for(let n=0;n<Q.length;n++){const [x,z]=Q[n],s=R.near(x,z);far=Math.max(far,z);if(s)got[s.k+(s.z>0?'A':'C')]=(got[s.k+(s.z>0?'A':'C')]||0)+1;for(const [a,b] of [[.4,0],[-.4,0],[0,.4],[0,-.4]]){const X=x+a,Z=z+b,k=Math.round((X-R.start2[0])*2.5)+','+Math.round((Z-R.start2[1])*2.5);if(seen.has(k)||[[0,0],[.32,0],[-.32,0],[0,.32],[0,-.32]].some(([u,v])=>W.floor(X+u,Z+v)===null))continue;seen.add(k);Q.push([X,Z])}}return [far-5000,Object.keys(got).sort()]}"""); ok('peš skozi vso hišo, do vseh iger, bara, ringa in vrat', r[0] > 43 and {k[:-1] for k in r[1]} >= {'slot', 'roulette', 'blackjack', 'bar', 'ring', 'exit', 'exit2'}, r)
    def stand(k, s): g.evaluate("""([k,s])=>{const R=NS.room(),q=R.spots.filter(e=>e.k===k&&(e.z>0)===(s>0))[0],me=NS.state.me;for(let d=0;d<q.r;d+=.1)for(let a=0;a<6.28;a+=.2){const x=5000+q.x+Math.sin(a)*d,z=5000+q.z+Math.cos(a)*d;if([[0,0],[.33,0],[-.33,0],[0,.33],[0,-.33]].every(([u,v])=>R.walk.floor(x+u,z+v)===0)&&R.near(x,z)===q){Object.assign(me,{x,z,h:0,v:0});return 1}}throw new Error('ni mesta '+k)}""", [k, s]); step(4)
    for k, s in [('slot', 1), ('roulette', 1), ('blackjack', 1)]: stand(k, s); tap('#b-act'); g.wait_for_timeout(200); ok(f'igra {k}', g.evaluate("()=>!!document.querySelector('.card .game')")); pic('g' + k); tap('.gx')
    stand('bar', 1); ok('Bar Griva', 'Griva' in act(), act()); pic('b')
    money = lambda: g.evaluate("()=>{NS.hud();return +JSON.parse(localStorage.getItem('neonstrip.cash')||'0')}")
    def bet(stake, k, rnd):
        stand('ring', -1); ok('ob ringu je gumb', 'Stavi' in act(), act()); tap('#b-act'); g.wait_for_timeout(150)
        if stake != 10: tap(f'[data-s="{stake}"]'); g.wait_for_timeout(150)
        t = g.evaluate("(k)=>document.querySelector(`.card [data-b=\"${k}\"]`).textContent", k); pic('r1'); a = money(); g.evaluate("(v)=>{const q=Math.random;let n=0;Math.random=()=>n++?q():v}", rnd); tap(f'.card [data-b="{k}"]'); return t, a
    def run(sec):
        for _ in range(int(sec * 30 / 60)): step(60)
    for stake, k, rnd, wins in [(50, '0', 0.001, True), (100, '0', 0.999, False), (10, '1', 0.999, True)]:
        t, a = bet(stake, k, rnd); b1 = money(); pay = int(t.split('$')[-1]); step(20); ok(f'vložek ${stake} odštet, med dvobojem ni stave', a - b1 == stake and 'Stavi' not in act(), (t, a, b1, act())); run(10)
        for _ in range(8):  # who hits first is chance
            q = g.evaluate('()=>[NS.room().box.on,...NS.room().box.hp]')
            if q[1] < 1 and q[2] < 1: break
            run(2)
        q = g.evaluate('()=>[NS.room().box.on,...NS.room().box.hp]'); ok('dvoboj teče, oba prejemata udarce', q[0] and 0 < q[1] < 1 and 0 < q[2] < 1, q); pic('r2'); run(21); q = g.evaluate('()=>[NS.room().box.win,...NS.room().box.hp,NS.state.met.ring]'); c = money(); ok('konec: ' + ('zmaga izplačana' if wins else 'izgubljeno'), q[0] == (0 if rnd < .5 else 1) and q[2 - q[0]] == 0 and q[1 + q[0]] > .1 and c - b1 == (pay if wins else 0) and q[3] is None, (q, b1, c, pay)); pic('r3'); run(8); ok('po zmagi spet vadita', not g.evaluate('()=>NS.room().box.on'))
    a = money(); tap('#b-act') if 'Stavi' in act() else bet(10, 'w', .3); g.wait_for_timeout(150)
    if g.evaluate("()=>!!document.querySelector('.card [data-b=\"w\"]')"): tap('.card [data-b="w"]')
    step(30); ok('samo gledanje je zastonj', money() == a and g.evaluate('()=>NS.room().box.on'))
    see = lambda: g.evaluate("()=>{let d;NS.R.render;const c=NS.cam?.position;return [!document.querySelector('#duel').hidden,document.querySelector('#duel').textContent,c?Math.hypot(c.x-5000,c.z-4975):-1]}"); q = see(); ok('kamera ob vrveh in moč obeh', q[0] and q[1] == 'SMARAGDRUBIN' and (q[2] < 5.5), q); g.evaluate('()=>{for(let i=0;i<8;i++){NS.state.me.v=1.5;NS.frame(1/30)}}'); q2 = see(); ok('korak vrne kamero igralcu', q2[2] < 0 or abs(q2[2] - q[2]) > .8, (q, q2)); run(40); ok('moč izgine po dvoboju', not see()[0])
    t, a = bet(50, '0', 0.001); pay = int(t.split('$')[-1]); run(4); stand('exit2', -1); tap('#b-act'); inn(0); g.wait_for_timeout(900); step(); ok('odhod med dvobojem: zmaga je vseeno izplačana', money() == a - 50 + pay, (a, pay, money())); step(4); tap('#b-act'); inn(); g.wait_for_timeout(900); step(); ok('znova noter, robota sta cela', g.evaluate('()=>!NS.room().box.on&&NS.room().box.hp.join()') == '1,1')
    r = g.evaluate("()=>{const t=[];for(const z of [44,29,18,3,-8,-40]){NS.hook(q=>{q.position.set(5000,2.2,5000+z);q.lookAt(5000,2,5000+z-10);q.updateMatrixWorld()});NS.frame(.02);NS.frame(.02);t.push([z,NS.R.info.render.calls,Math.round(NS.R.info.render.triangles/1000)])}NS.hook(null);return t}") if g.evaluate('()=>!!NS.R') else 'brez R'; print('risanje (z, klici, tisoč trikotnikov)', r)
    f0 = g.evaluate('()=>NS.state.met.rep'); stand('exit', 1); pic('v'); tap('#b-act'); inn(0); g.wait_for_timeout(900); step(); r = g.evaluate("()=>{const m=NS.state.me;return [Math.hypot(m.x-45.55,m.z-1312.3),NS.W.walk.floor(m.x,m.z,.5),NS.state.met.smer,NS.state.met.rep]}"); ok('na drugi strani ven pri levu, nagrada za sprehod', r[0] < 4 and r[1] is not None and r[2] == 2 and r[3] > f0, (f0, r)); pic('z')
    g.evaluate("()=>NS.shortcut('smer')"); inn(); g.wait_for_timeout(600); ok('z zemljevida v dvorano', g.evaluate('()=>NS.state.me.z') > 5030); pic('a')
    b.close()
print('ERRORS', errors); sys.exit(1 if bad or errors else 0)
