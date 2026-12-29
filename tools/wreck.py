#!/usr/bin/env python3
# python3 tools/wreck.py <folder> [picture prefix] : damage in the real game, from the first dent to the mechanic; people jump aside
import http.server, threading, functools, sys
from playwright.sync_api import sync_playwright
root = sys.argv[1] if len(sys.argv) > 1 else '.'; shots = sys.argv[2] if len(sys.argv) > 2 else None
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)); threading.Thread(target=srv.serve_forever, daemon=True).start()
errors = []; bad = []
def ok(n, k, t=''):
    print('ok    ' if k else 'NAROBE', n, t, flush=True)
    if not k: bad.append(n)
RAM = """async(o)=>{const N=NS,W=N.W,me=N.state.me;N.state.flow=false;const t=W.things.list.filter(t=>t.kd==='tree'&&!t.down).find(t=>{for(let d=3;d<11;d+=.5)for(const u of [-1.1,0,1.1])if(W.walk.at(t.x+u,t.z-d)>1)return false;return W.things.near(t.x,t.z-6,7).filter(q=>q!==t&&Math.abs(q.x-t.x)<1.6&&q.z<t.z).length===0}); W.cars.none=1;W.cars.cars.forEach(c=>{c.alive=false;c.x=c.z=1e5}); const c=N.MYCAR;me.car=c;Object.assign(c,{x:t.x+o.u,z:t.z-9,h:0,y:0});Object.assign(me,{x:c.x,z:c.z,h:0,y:0,v:o.v,st:0,dr:0,kx:0,kz:0,kw:0,rest:0});N.view.yaw=o.yaw??2.4;N.view.dist=6;N.view.pitch=.2;for(let i=0;i<50;i++)N.sim(1/60);for(let i=0;i<3;i++)N.frame(1/60);const D=c.dm;return D&&{gone:D.gone,loose:D.loose,eng:+D.eng.toFixed(2),st:+D.steer.toFixed(2),ty:D.tyres,sum:+D.sum.toFixed(2),lamps:D.lamps,hud:!document.querySelector('#dmg').hidden}}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); x = b.new_context(viewport={'width': 420, 'height': 640}, device_scale_factor=1 if shots else .3, is_mobile=True, has_touch=True); g = x.new_page(); g.set_default_timeout(400000)
    g.on('pageerror', lambda e: errors.append(str(e))); g.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None); g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();if(!localStorage.getItem('neonstrip.met')){localStorage.setItem('neonstrip.q','\"high\"');localStorage.setItem('neonstrip.met',JSON.stringify({gar:{own:{sport:{c:0x1551c9,g:0,e:0,t:0,n:0}},now:'sport'},casino:1}));localStorage.setItem('neonstrip.cash','90000')}")
    def start(again=0):
        g.reload() if again else g.goto(f'http://127.0.0.1:{srv.server_port}/index.html#test'); g.wait_for_function('window.NS'); g.click('#play'); g.wait_for_timeout(400)
    start()
    def pic(n):
        if shots: g.screenshot(path=f'{shots}{n}.png')
    r1 = g.evaluate(RAM, {'u': .2, 'v': 9}); g.evaluate('NS.hud&&NS.hud()'); ok('srednji trk v drevo pusti vdrtino', r1 and r1['sum'] > .05 and r1['eng'] < .4, r1); pic('w1')
    r2 = g.evaluate(RAM, {'u': -.5, 'v': 26}); ok('hud trk: odpadli deli, slabši motor', r2['gone'] > 0 and r2['eng'] > r1['eng'] and abs(r2['st']) > 0, r2); pic('w2')
    r = g.evaluate("""()=>{const N=NS,me=N.state.me,c=N.MYCAR,s=N.drive_?1:0;return [N.W.dmg.list.length,JSON.stringify(N.state.met.gar.own.sport.d||null).length]}"""); ok('škoda se shrani pri avtu', r[1] > 300, r)
    for k in range(7):
        r = g.evaluate(RAM, {'u': 0, 'v': 30, 'yaw': 2.6})
        if r['eng'] >= 1: break
    ok('po več trkih motor odpove', r['eng'] >= 1, (k + 1, r)); pic('w3')
    r = g.evaluate("""()=>{const N=NS,me=N.state.me,c=N.MYCAR;me.v=0;c.z-=6;me.z=c.z;const z=c.z;dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}));for(let i=0;i<90;i++)N.sim(1/60);dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW'}));N.frame(.01);return [+(c.z-z).toFixed(2),+me.v.toFixed(2)]}"""); ok('brez motorja avto ne pelje', abs(r[0]) < .6, r)
    r = g.evaluate("()=>{NS.state.me.v=0;NS.fixSheet();const s=document.querySelector('#sheet');const b=s.querySelector('[data-b=go]');return [!s.hidden,b&&b.textContent,b&&b.disabled,NS.state.cash]}"); ok('mehanik pokaže ceno', r[0] and r[1] and not r[2], r); pic('w4')
    if shots: g.wait_for_timeout(300); pic('w4')
    g.click('#sheet [data-b=go]'); g.wait_for_timeout(2600); q = g.evaluate("()=>[NS.MYCAR.dm?NS.MYCAR.dm.sum:0,NS.state.cash,NS.state.met.gar.own.sport.d||0]"); ok('po popravilu je avto cel', q[0] == 0 and q[1] < r[3] and not q[2], q)
    r = g.evaluate(RAM, {'u': .4, 'v': 18}); g.evaluate("NS.keepWreck();localStorage.setItem('neonstrip.met',JSON.stringify(NS.state.met))"); start(1); q = g.evaluate("()=>{const D=NS.MYCAR.dm;return D&&{gone:D.gone,eng:+D.eng.toFixed(2),sum:+D.sum.toFixed(2),s:D.s}}"); ok('po ponovnem zagonu je avto enako poškodovan', q and q['gone'] == r['gone'] and abs(q['sum'] - r['sum']) < .02 and q['s'] > 0, (r, q))
    r = g.evaluate("""async()=>{const N=NS,W=N.W,me=N.state.me;N.state.flow=false;await N.aimed(-22,60);N.goto(-22,60,.15,0);W.cars.none=1;W.cars.cars.forEach(c=>{c.alive=false;c.x=c.z=1e5});N.frame(.02);const c=N.MYCAR;me.car=c;let inside=0,kinds={},n=0,far=0;for(let round=0;round<6;round++){const v=[8,12,16,20,24,28][round];Object.assign(c,{x:-22,z:40,h:0,y:.15});Object.assign(me,{x:-22,z:40,h:0,v,y:.15,dr:0,st:0,kx:0,kz:0,kw:0});const P=W.crowd.ppl.slice(0,14);P.forEach((p,i)=>Object.assign(p,{on:true,x:-24+((i*7)%10)*.42,z:56+i*1.7,y:.15,h:i,w:0,dg:null,back:0}));for(let i=0;i<60*4;i++){c.h=0;c.x=-22;me.kx=me.kz=me.kw=0;if(c.z<92)me.v=v;else{me.v=0;}N.frame&&N.sim(1/60);for(const p of P){if(p.x===undefined)continue;if(p.dg)kinds[p.dg.k]=(kinds[p.dg.k]||0)+1;const f=Math.abs(p.z-c.z),w=Math.abs(p.x-c.x);if(p.y<1&&me.v>4&&f<2.1&&w<.85){inside++}}}n++}return {inside,kinds}}"""); ok('ljudje odskočijo, nihče ni v avtu', r['inside'] <= 4 and r['kinds'].get('dive', 0) > 0 and r['kinds'].get('step', 0) > 0, r)
    b.close()
print('ERRORS', errors); sys.exit(1 if bad or errors else 0)
