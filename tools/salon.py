#!/usr/bin/env python3
# python3 tools/salon.py <folder> [picture prefix] : the three showrooms by finger: enter, walk, look, test drive, buy, repair, drive off
import http.server, threading, functools, sys
from playwright.sync_api import sync_playwright
root = sys.argv[1] if len(sys.argv) > 1 else '.'; shots = sys.argv[2] if len(sys.argv) > 2 else None
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)); threading.Thread(target=srv.serve_forever, daemon=True).start()
errors = []; bad = []
def ok(n, k, t=''):
    print('ok    ' if k else 'NAROBE', n, t, flush=True)
    if not k: bad.append(n)
READY = "()=>!NS.gar().passing&&!NS.busy_?.()"
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); x = b.new_context(viewport={'width': 412, 'height': 732}, device_scale_factor=1 if shots else .3, is_mobile=True, has_touch=True); g = x.new_page(); g.set_default_timeout(120000)
    g.on('pageerror', lambda e: errors.append(str(e))); g.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None); g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();if(!localStorage.getItem('neonstrip.met')){localStorage.setItem('neonstrip.q','\"high\"');localStorage.setItem('neonstrip.cash','120000')}")
    g.goto(f'http://127.0.0.1:{srv.server_port}/index.html#test'); g.wait_for_function('window.NS'); g.click('#play'); g.wait_for_timeout(400)
    def pic(n):
        if shots: g.wait_for_timeout(250); g.evaluate('NS.frame(.02)'); g.screenshot(path=f'{shots}{n}.png')
    def step(n=6): g.evaluate('(n)=>{for(let i=0;i<n;i++)NS.frame(1/30);NS.hud()}', n)
    def tap(sel): g.evaluate('(s)=>{const e=document.querySelector(s);if(!e)throw new Error("ni "+s);e.click()}', sel)
    def idle(): g.wait_for_timeout(300); g.wait_for_function(READY); g.wait_for_timeout(700); g.wait_for_function(READY); step(3)
    r = g.evaluate("()=>{const T=NS.W.cars.TYPES,S=NS.SALONS.flatMap(s=>s.cars),C=NS.CATALOG;return {n:C.length,miss:C.filter(q=>!T[q.k]||S.filter(k=>k===q.k).length!==1).map(q=>q.k),nan:C.filter(q=>[0,1].some(l=>{const a=NS.W.cars.shape(q.k,l).attributes;return Object.values(a).some(v=>v.array.some(e=>e!==e))})).map(q=>q.k)}}"); ok('vsa vozila so narejena, vsako v enem salonu', not r['miss'] and not r['nan'], r)
    r = g.evaluate("()=>{const W=NS.W,o=[];for(const q of NS.CATALOG){const T=W.cars.TYPES[q.k],c={t:q.k,x:0,z:0,h:0,y:0,v:0,c:0};const a=W.dmg.hit(c,0,T.L/2,0,-1,12,{vx:0,vz:0});if(!a||!(c.dm.sum>.05))o.push(q.k);W.dmg.mend(c)}return o}"); ok('vsako vozilo se da poškodovati', not r, r)
    for i in range(5):
        if i == 3: g.evaluate('()=>{NS.state.met.top=5;NS.state.cash=120000}')  # the finest cars ask for a name
        g.evaluate("async(i)=>{const S=NS.SALONS[i];await NS.near_go(S.at[0]+S.f*1,S.at[1],-S.f*1.57);Object.assign(NS.state.me,{x:S.at[0],z:S.at[1],v:0,car:null})}", i); idle()
        t = g.evaluate("()=>document.querySelector('#b-act').textContent"); ok(f'salon {i}: gumb pri vratih', g.evaluate("(i)=>document.querySelector('#b-act').textContent.includes(NS.SALONS[i].n)", i), t); pic(f'v{i}')
        tap('#b-act'); g.wait_for_function('()=>NS.salon()'); idle(); pic(f's{i}')
        # walk to every car: from the door towards it, round what is in the way is not needed, only that one can stand beside it
        r = g.evaluate("""()=>{const h=NS.salon(),o=[],W=h.walk,Q=[[h.O+h.start[0],h.O+h.start[1]]],seen=new Set(),got=new Set();for(let n=0;n<Q.length;n++){const [x,z]=Q[n];const c=h.near(x,z);if(c)got.add(c.t);for(const [a,b] of [[.5,0],[-.5,0],[0,.5],[0,-.5]]){const X=x+a,Z=z+b,k=Math.round(X*2)+','+Math.round(Z*2);if(seen.has(k)||[[0,0],[.32,0],[-.32,0],[0,.32],[0,-.32]].some(([u,v])=>W.floor(X+u,Z+v)===null))continue;seen.add(k);Q.push([X,Z])}}return {all:h.cars.length,got:got.size,door:[...seen].length}}"""); ok(f'salon {i}: do vsakega vozila se da peš', r['got'] == r['all'], r)
        r = g.evaluate("()=>{const h=NS.salon(),c=h.cars[1],me=NS.state.me;for(let a=0;a<6.28;a+=.1)for(let d=1;d<4.4;d+=.1){const x=c.x+Math.sin(a)*d,z=c.z+Math.cos(a)*d;if([[0,0],[.33,0],[-.33,0],[0,.33],[0,-.33]].every(([u,v])=>h.walk.floor(x+u,z+v)===0)&&h.near(x,z)===c){Object.assign(me,{x,z,h:a+3.14,v:0});return c.t}}}"); step(4); t = g.evaluate("()=>document.querySelector('#b-act').textContent"); ok(f'salon {i}: ob avtu je gumb s ceno', '$' in t, (r, t)); pic(f'p{i}')
        tap('#b-act'); step(); ok(f'salon {i}: kartica je odprta', g.evaluate("()=>NS.shop().on&&!document.querySelector('#shop').hidden"))
        n = g.evaluate("()=>NS.salon().cars.length"); names = set()
        for k in range(n): names.add(g.evaluate("()=>document.querySelector('#shop .sh b').textContent")); tap('#shop [data-b=r]'); step(2)
        ok(f'salon {i}: puščica pokaže vsa vozila', len(names) == n, sorted(names))
        r = g.evaluate("()=>{const h=NS.salon(),o=[];for(const q of h.cars){NS.shop().open(h,q.t);for(let i=0;i<220;i++)NS.shop().update(1/30,.56);const c=NS.shop().cam.position;if(!h.inside(c.x,c.z,.2)||Math.hypot(c.x-q.x,c.z-q.z)<2.4)o.push([q.t,c.x-h.O,c.z-h.O])}return o}"); ok(f'salon {i}: kamera ostane v dvorani', not r, r)
        if i == 1:
            g.evaluate("()=>NS.shop().open(NS.salon(),'pickup')"); step(); c0 = g.evaluate('NS.state.cash'); tap('#shop [data-b=test]'); g.wait_for_function('()=>NS.demo()&&!NS.salon()'); idle(); r = g.evaluate("()=>{const c=NS.state.me.car;return {t:c&&c.t,at:c&&NS.W.walk.at(c.x,c.z),goal:document.querySelector('#goal').textContent}}"); ok('testna vožnja: sediš v avtu na cesti, čas teče', r['t'] == 'pickup' and r['at'] <= 1 and 'Cargador' in r['goal'], r); pic('t1')
            g.evaluate("()=>{NS.W.dmg.hit(NS.demo(),0,2.7,0,-1,14,{vx:0,vz:0});NS.demo().left=.4;NS.sim(.3);NS.frame(.2)}"); step(8); g.wait_for_function('()=>NS.salon()'); idle(); r = g.evaluate("()=>[NS.salon().i,!!NS.demo(),NS.state.cash,NS.W.cars.parked.some(p=>p.demo)]"); ok('po testu si spet v salonu, škoda se plača', r[0] == 1 and not r[1] and c0 - 700 < r[2] < c0 and not r[3], (c0, r))
        g.evaluate("(k)=>NS.shop().open(NS.salon(),k)", ['coupe', 'pickup', 'moto', 'kaiser', 'mast'][i]); step(); tap('#shop [data-t="1"]'); step(2); tap('#shop [data-c="13769338"], #shop .sw button:nth-child(9)'); step(2); tap('#shop [data-t="0"]'); step(2)
        c0 = g.evaluate('NS.state.cash'); tap('#shop [data-b=buy]'); step(); r = g.evaluate("()=>[NS.state.met.gar.now,NS.state.cash,!!document.querySelector('#shop [data-b=go]')]"); k = ['coupe', 'pickup', 'moto', 'kaiser', 'mast'][i]; ok(f'salon {i}: nakup', r[0] == k and r[1] < c0 and r[2], (c0, r)); pic(f'b{i}')
        if i == 2:
            g.evaluate("()=>{NS.shop().close(1);NS.state.met.gar.now='pickup';NS.syncCar(0);NS.W.dmg.hit(NS.MYCAR,0,2.7,0,-1,14,{vx:0,vz:0});NS.keepWreck();NS.shop().open(NS.salon(),'pickup')}"); step(); c0 = g.evaluate('NS.state.cash'); pic('f0'); tap('#shop [data-b=fix]'); step(); r = g.evaluate("()=>[NS.state.cash,NS.MYCAR.dm?NS.MYCAR.dm.sum:0,NS.state.met.gar.own.pickup.d||0,!!document.querySelector('#shop [data-b=fix]')]"); ok('popravilo v salonu', r[0] < c0 and r[1] < .01 and not r[2] and not r[3], (c0, r))
        tap('#shop [data-b=go]'); g.wait_for_function('()=>!NS.salon()'); idle(); r = g.evaluate("()=>{const c=NS.state.me.car;return [c===NS.MYCAR,c&&c.t,c&&NS.W.walk.at(c.x,c.z),NS.W.cars.parked.filter(p=>p!==c&&Math.hypot(p.x-c.x,p.z-c.z)<5).length]}"); ok(f'salon {i}: odpelješ se s svojim', r[0] and r[2] <= 1 and not r[3], r); pic(f'g{i}'); g.evaluate("()=>{NS.state.me.car=null}")
    g.evaluate("()=>NS.shopIn(0)"); g.wait_for_function('()=>NS.shop().on'); idle(); tap('#shop [data-b=x]'); step(); g.evaluate("()=>{const me=NS.state.me;Object.assign(me,{x:8000,z:8015,h:0,v:0})}"); g.evaluate("()=>{dispatchEvent(new KeyboardEvent('keydown',{code:'KeyS'}));for(let i=0;i<40;i++)NS.frame(1/30);dispatchEvent(new KeyboardEvent('keyup',{code:'KeyS'}))}"); g.wait_for_function('()=>!NS.salon()'); idle(); r = g.evaluate("()=>{const me=NS.state.me,S=NS.SALONS[0];return [Math.hypot(me.x-S.at[0],me.z-S.at[1]),!!me.car,NS.gar().inG]}"); ok('skozi vrata prideš peš na pločnik', r[0] < 3 and not r[1] and not r[2], r)
    b.close()
print('ERRORS', errors); sys.exit(1 if bad or errors else 0)
