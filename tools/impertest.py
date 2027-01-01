#!/usr/bin/env python3
# python3 tools/impertest.py <folder> [picture prefix] : Imperator by finger: in at the street of shops, through the whole house on foot, play, bar, out at the other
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
    for k, (n, px, pz, h) in enumerate([('Vstopi v Imperator', -122 + 3.4, -316, -1.5708), ('Na Via Fortuna', -76.72 + 3.2, -425.7, -1.5708)]):
        r = g.evaluate("async([x,z,h])=>{await NS.near_go(x,z,h);Object.assign(NS.state.me,{x,z,h,v:0,car:null});NS.view.yaw=h;return [NS.W.walk.at(x,z),NS.W.walk.floor(x,z,.5)]}", [px, pz, h]); step(4); ok(f'vrata {n}', n in act() and r[1] is not None, (r, act())); pic('d%d' % k)
    r = g.evaluate("()=>{const o=[];for(const p of NS.W.temple.posts)o.push(!!NS.W.things.hard(p.x,p.z,.3));return [o.length,o.every(q=>q)]}"); ok('stebri in rože so trdi', r[1] and r[0] == 18, r)
    tap('#b-act'); inn(); g.wait_for_timeout(900); step(); ok('skozi slavolok na ulico', g.evaluate('()=>NS.state.me.z') < 5000); pic('c')
    r = g.evaluate("""()=>{const R=NS.room(),W=R.walk,Q=[[R.start2[0],R.start2[1]]],seen=new Set(),got={};let far=-1e9;for(let n=0;n<Q.length;n++){const [x,z]=Q[n],s=R.near(x,z);far=Math.max(far,z);if(s)got[s.k+(s.z>0?'A':'C')]=(got[s.k+(s.z>0?'A':'C')]||0)+1;for(const [a,b] of [[.4,0],[-.4,0],[0,.4],[0,-.4]]){const X=x+a,Z=z+b,k=Math.round((X-R.start2[0])*2.5)+','+Math.round((Z-R.start2[1])*2.5);if(seen.has(k)||[[0,0],[.32,0],[-.32,0],[0,.32],[0,-.32]].some(([u,v])=>W.floor(X+u,Z+v)===null))continue;seen.add(k);Q.push([X,Z])}}return [far-5000,Object.keys(got).sort()]}"""); ok('peš skozi vso hišo, do vseh iger, bara, vodnjaka in vrat', r[0] > 43 and {k[:-1] for k in r[1]} >= {'slot', 'roulette', 'blackjack', 'bar', 'wake', 'exit', 'exit2'}, r)
    def stand(k, s): g.evaluate("""([k,s])=>{const R=NS.room(),q=R.spots.filter(e=>e.k===k&&(e.z>0)===(s>0))[0],me=NS.state.me;for(let d=0;d<q.r;d+=.1)for(let a=0;a<6.28;a+=.2){const x=5000+q.x+Math.sin(a)*d,z=5000+q.z+Math.cos(a)*d;if([[0,0],[.33,0],[-.33,0],[0,.33],[0,-.33]].every(([u,v])=>R.walk.floor(x+u,z+v)===0)&&R.near(x,z)===q){Object.assign(me,{x,z,h:0,v:0});return 1}}throw new Error('ni mesta '+k)}""", [k, s]); step(4)
    for k, s in [('slot', 1), ('roulette', 1), ('blackjack', 1)]: stand(k, s); tap('#b-act'); g.wait_for_timeout(200); ok(f'igra {k}', g.evaluate("()=>!!document.querySelector('.card .game')")); pic('g' + k); tap('.gx')
    stand('bar', 1); ok('Bar Falerno', 'Falerno' in act(), act()); pic('b'); stand('wake', -1); pic('w'); f1 = g.evaluate('()=>NS.state.met.rep'); ok('Fortuna: gumb', 'Fortuno' in act(), act()); tap('#b-act'); step(20); q = g.evaluate('()=>[NS.room().show.t,NS.room().hour.value.w,NS.state.met.rep,NS.state.met.wake]'); ok('predstava teče, noč, ugled', q[0] > .3 and q[1] > .3 and q[2] > f1 and q[3] == 1, q); ok('med predstavo ni gumba', 'Fortuno' not in act(), act()); step(330); pic('s'); step(450); q = g.evaluate('()=>[NS.room().show.t,NS.room().show.k]'); ok('predstava se konča', q[0] < 0 and q[1] < .05 and 'Fortuno' in act(), q)
    r = g.evaluate("()=>{const t=[];for(const z of [44,29,18,3,-8,-36]){NS.hook(q=>{q.position.set(5000,2.2,5000+z);q.lookAt(5000,2,5000+z-10);q.updateMatrixWorld()});NS.frame(.02);NS.frame(.02);t.push([z,NS.R.info.render.calls,Math.round(NS.R.info.render.triangles/1000)])}NS.hook(null);return t}") if g.evaluate('()=>!!NS.R') else 'brez R'; print('risanje (z, klici, tisoč trikotnikov)', r)
    f0 = g.evaluate('()=>NS.state.met.rep'); stand('exit', 1); pic('v'); tap('#b-act'); inn(0); g.wait_for_timeout(900); step(); r = g.evaluate("()=>{const m=NS.state.me;return [Math.hypot(m.x+122,m.z+316),NS.W.walk.floor(m.x,m.z,.5),NS.state.met.imp,NS.state.met.rep]}"); ok('na drugi strani ven pred templjem, nagrada za sprehod', r[0] < 4 and r[1] is not None and r[2] == 2 and r[3] > f0, (f0, r)); pic('z')
    g.evaluate("()=>NS.shortcut('imp')"); inn(); g.wait_for_timeout(600); ok('z zemljevida v dvorano', g.evaluate('()=>NS.state.me.z') > 5030); pic('a')
    b.close()
print('ERRORS', errors); sys.exit(1 if bad or errors else 0)
