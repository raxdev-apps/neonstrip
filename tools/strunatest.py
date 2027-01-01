#!/usr/bin/env python3
# python3 tools/strunatest.py <folder> [picture prefix] : Struna by finger: in at the hall, through the whole house on foot, play, bar, four tunes on the stage (perfect, untouched, paid, practice), a jump in the middle of a tune, out beside the stage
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
    for k, (n, px, pz, h) in enumerate([('Vstopi v Struno', 52.6, -869.8, -1.5708), ('V Struna Live', -33.4, -805, -1.5708)]):
        r = g.evaluate("async([x,z,h])=>{await NS.near_go(x,z,h);Object.assign(NS.state.me,{x,z,h,v:0,car:null});NS.view.yaw=h;return [NS.W.walk.at(x,z),NS.W.walk.floor(x,z,.5)]}", [px, pz, h]); step(4); ok(f'vrata {n}', n in act() and r[1] is not None, (r, act())); pic('d%d' % k)
    r = g.evaluate("()=>{const o=[];for(const p of NS.W.struna.posts)o.push(!!NS.W.things.hard(p.x,p.z,.3));return [o.length,o.every(q=>q)]}"); ok('kitare, lučke in tabla so trdi', r[1] and r[0] == 26, r)
    tap('#b-act'); inn(); g.wait_for_timeout(900); step(); ok('v dvorano k odru', g.evaluate('()=>NS.state.me.z') < 5000); pic('c')
    r = g.evaluate("""()=>{const R=NS.room(),W=R.walk,Q=[[R.start2[0],R.start2[1]]],seen=new Set(),got={};let far=-1e9;for(let n=0;n<Q.length;n++){const [x,z]=Q[n],s=R.near(x,z);far=Math.max(far,z);if(s)got[s.k+(s.z>0?'A':'C')]=(got[s.k+(s.z>0?'A':'C')]||0)+1;for(const [a,b] of [[.4,0],[-.4,0],[0,.4],[0,-.4]]){const X=x+a,Z=z+b,k=Math.round((X-R.start2[0])*2.5)+','+Math.round((Z-R.start2[1])*2.5);if(seen.has(k)||[[0,0],[.32,0],[-.32,0],[0,.32],[0,-.32]].some(([u,v])=>W.floor(X+u,Z+v)===null))continue;seen.add(k);Q.push([X,Z])}}return [far-5000,Object.keys(got).sort()]}"""); ok('peš skozi vso hišo, do vseh iger, bara, odra in vrat', r[0] > 43 and {k[:-1] for k in r[1]} >= {'slot', 'roulette', 'blackjack', 'bar', 'stage', 'exit', 'exit2'}, r)
    def stand(k, s): g.evaluate("""([k,s])=>{const R=NS.room(),q=R.spots.filter(e=>e.k===k&&(e.z>0)===(s>0))[0],me=NS.state.me;for(let d=0;d<q.r;d+=.1)for(let a=0;a<6.28;a+=.2){const x=5000+q.x+Math.sin(a)*d,z=5000+q.z+Math.cos(a)*d;if([[0,0],[.33,0],[-.33,0],[0,.33],[0,-.33]].every(([u,v])=>R.walk.floor(x+u,z+v)===0)&&R.near(x,z)===q){Object.assign(me,{x,z,h:0,v:0});return 1}}throw new Error('ni mesta '+k)}""", [k, s]); step(4)
    for k, s in [('slot', 1), ('roulette', 1), ('blackjack', 1)]: stand(k, s); tap('#b-act'); g.wait_for_timeout(200); ok(f'igra {k}', g.evaluate("()=>!!document.querySelector('.card .game')")); pic('g' + k); tap('.gx')
    stand('bar', 1); ok('Bar Trzalica', 'Trzalica' in act(), act()); pic('b')
    money = lambda: g.evaluate("()=>{NS.hud();return +JSON.parse(localStorage.getItem('neonstrip.cash')||'0')}"); rep = lambda: g.evaluate('()=>NS.state.met.rep')
    def play(n, skill, stop=99):
        """skill 1: every note in time, 0: no touch; the clock of the sound stands still in this test"""
        stand('stage', -1); ok('pri odru je gumb', 'Zaigraj' in act(), act()); p0 = g.evaluate('()=>[NS.state.me.x,NS.state.me.z]'); tap('#b-act'); g.wait_for_timeout(150); pic('r1'); tap(f'.card [data-b="{n}"]'); q = g.evaluate('()=>[!!NS.riff.on,NS.state.me.y,NS.state.me.act,NS.room().show_.solo,document.querySelectorAll("canvas").length]'); ok('igralec je na odru z kitaro', q[0] and q[1] > 1 and q[3] == 1, q)
        for i in range(30):
            r = g.evaluate("""(k)=>{for(let i=0;i<30;i++){const r=NS.riff.on;if(!r)return 0;if(k)for(const n of r.L)if(!n.st&&Math.abs(n.b-r.now)*r.sec<.055)NS.riff.tap(n.l);NS.frame(1/20)}return 1}""", skill)
            if i == 9: pic('r2')
            if not r or i >= stop: break
        return p0
    a, f = money(), rep(); p0 = play(0, 1); g.wait_for_timeout(100); q = g.evaluate('()=>[!!NS.riff.on,NS.state.met.riff,NS.state.me.x,NS.state.me.z,NS.state.me.y,NS.state.me.act??null,NS.room().show_.solo]'); ok('pesem se konča, igralec je spet pred odrom', not q[0] and abs(q[2] - p0[0]) < .1 and q[4] == 0 and q[5] is None and q[6] == 0, q); ok('odličen nastop: 100 %, plačilo in ugled', q[1]['top'][0] == 100 and money() == a + 60 and rep() > f, (q[1], a, money(), f, rep())); pic('r3')
    a = money(); play(2, 0); q = g.evaluate('()=>NS.state.met.riff'); ok('brez dotika ni plačila', q['top'][2] == 0 and money() == a and q['n'] == 2, (q, a, money()))
    a = money(); play(1, 1); ok('tretji nastop plačan po težavnosti', money() == a + 90, (a, money())); a = money(); play(0, 1); ok('četrti nastop je vaja', money() == a, (a, money()))
    play(1, 1, 3); ok('sredi pesmi', g.evaluate('()=>!!NS.riff.on')); g.evaluate("()=>NS.shortcut('struna')"); g.wait_for_timeout(3000); step(4); ok('skok z zemljevida sredi pesmi: oder je prost', g.evaluate('()=>!NS.riff.on&&!NS.state.me.act&&NS.state.me.y<1&&!document.body.classList.contains("seat")'))
    r = g.evaluate("()=>{const t=[];for(const z of [44,29,18,3,-8,-40]){NS.hook(q=>{q.position.set(5000,2.2,5000+z);q.lookAt(5000,2,5000+z-10);q.updateMatrixWorld()});NS.frame(.02);NS.frame(.02);t.push([z,NS.R.info.render.calls,Math.round(NS.R.info.render.triangles/1000)])}NS.hook(null);return t}") if g.evaluate('()=>!!NS.R') else 'brez R'; print('risanje (z, klici, tisoč trikotnikov)', r)
    f0 = g.evaluate('()=>NS.state.met.rep'); stand('exit2', -1); pic('v'); tap('#b-act'); inn(0); g.wait_for_timeout(900); step(); r = g.evaluate("()=>{const m=NS.state.me;return [Math.hypot(m.x+36.95,m.z+805),NS.W.walk.floor(m.x,m.z,.5),NS.state.met.struna,NS.state.met.rep]}"); ok('na drugi strani ven pri odru, nagrada za sprehod', r[0] < 9.5 and r[1] is not None and r[2] == 2 and r[3] > f0, (f0, r)); pic('z')
    g.evaluate("()=>NS.shortcut('struna')"); inn(); g.wait_for_timeout(600); ok('z zemljevida v dvorano', g.evaluate('()=>NS.state.me.z') > 5030); pic('a')
    b.close()
print('ERRORS', errors); sys.exit(1 if bad or errors else 0)
