#!/usr/bin/env python3
# python3 tools/storetest.py <folder> [picture prefix] : the shop on Fremont by finger: from the map, in, to every card, buy, album, out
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
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); x = b.new_context(viewport={'width': 412, 'height': 780}, device_scale_factor=1 if shots else .3, is_mobile=True, has_touch=True); g = x.new_page(); g.set_default_timeout(240000)
    g.on('pageerror', lambda e: errors.append(str(e))); g.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None); g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"');if(!localStorage.getItem('neonstrip.met'))localStorage.setItem('neonstrip.cash','1000')")
    g.goto(f'http://127.0.0.1:{srv.server_port}/index.html#test'); g.wait_for_function('window.NS'); g.evaluate("()=>document.querySelector('#play').click()"); g.wait_for_timeout(400)
    def step(n=6): g.evaluate('(n)=>{for(let i=0;i<n;i++)NS.frame(1/30);NS.hud()}', n)
    def pic(n):
        if shots: g.wait_for_timeout(2600); g.evaluate('NS.frame(.02)'); g.screenshot(path=f'{shots}{n}.png')
    def tap(sel): g.evaluate('(s)=>{const e=document.querySelector(s);if(!e)throw new Error("ni "+s);e.click()}', sel)
    def idle(): g.wait_for_timeout(500); g.wait_for_function("()=>!NS.gar().passing"); g.wait_for_timeout(700); step(3)
    act = lambda: g.evaluate("()=>document.querySelector('#b-act').hidden?'':document.querySelector('#b-act').textContent")
    g.evaluate("async()=>{await NS.near_go(2456,-6440,0);const S=NS.STORE;Object.assign(NS.state.me,{x:S.at[0],z:S.at[1],h:S.a+3.14,v:0,car:null});NS.view&&0}"); idle(); ok('gumb pri vratih', 'RAXDEVLAB' in act(), act()); pic('v')
    tap('#b-act'); g.wait_for_function('()=>NS.salon()'); idle(); g.wait_for_timeout(1500); step(); pic('n')
    r = g.evaluate("""()=>{const h=NS.salon(),W=h.walk,Q=[[h.O+h.start[0],h.O+h.start[1]]],seen=new Set(),got=new Set();let desk=0;for(let n=0;n<Q.length;n++){const [x,z]=Q[n],c=h.near(x,z);if(c)got.add(c.id);if(Math.hypot(x-h.desk[0],z-h.desk[1])<2.4)desk=1;for(const [a,b] of [[.4,0],[-.4,0],[0,.4],[0,-.4]]){const X=x+a,Z=z+b,k=Math.round(X*2.5)+','+Math.round(Z*2.5);if(seen.has(k)||[[0,0],[.32,0],[-.32,0],[0,.32],[0,-.32]].some(([u,v])=>W.floor(X+u,Z+v)===null))continue;seen.add(k);Q.push([X,Z])}}return {got:got.size,desk,n:NS.CARDS.length}}"""); ok('do vsake kartice in do prodajalca se da peš', r['got'] == r['n'] == 7 and r['desk'], r)
    def stand(i): g.evaluate("""(id)=>{const h=NS.salon(),p=h.at.find(q=>q.id===id),me=NS.state.me;for(let d=.9;d<2;d+=.05)for(let a=0;a<6.28;a+=.1){const x=h.O+p.x+Math.sin(a)*d,z=h.O+p.z+Math.cos(a)*d;if([[0,0],[.33,0],[-.33,0],[0,.33],[0,-.33]].every(([u,v])=>h.walk.floor(x+u,z+v)===0)&&h.near(x,z)===p){Object.assign(me,{x,z,h:a+3.14,v:0});return 1}}throw new Error('ni mesta')}""", i); step(4)
    stand('ratescape'); ok('ob vitrini je gumb z imenom in ceno', 'Ratescape' in act() and '$500' in act(), act()); pic('k'); tap('#b-act'); ok('okno kartice', g.evaluate("()=>document.querySelector('.lea h2').textContent") == 'Ratescape'); pic('o')
    ok('Igraj odpre pravo igro', g.evaluate("()=>document.querySelector('.lea a').href") == 'https://raxdevlab.com/ratescape/')
    g.evaluate("()=>{const e=document.querySelector('.lea [data-b=buy]');e.click();e.click()}"); step(); r = g.evaluate("()=>[NS.state.cash,NS.cards()]"); ok('nakup: dvojni klik plača enkrat', r == [500, ['ratescape']], r)
    stand('ratescape'); ok('na vitrini piše, da je v albumu', 'album' in act().lower(), act()); stand('casino-tycoon'); tap('#b-act'); ok('premalo denarja: gumb je zaklenjen', g.evaluate("()=>document.querySelector('.lea [data-b=buy]').disabled")); tap('.lea [data-b=x]')
    g.evaluate("()=>{const h=NS.salon();Object.assign(NS.state.me,{x:h.desk[0],z:h.desk[1]+2.0,h:3.14,v:0})}"); step(4); ok('prodajalec', act() != '', act()); tap('#b-act'); ok('album ima sedem mest, ena je polna', g.evaluate("()=>[document.querySelectorAll('.alb i').length,document.querySelectorAll('.alb i.no').length]") == [7, 6]); pic('p'); tap('.lea [data-b=x]')
    g.evaluate("()=>{NS.state.cash=20000;for(const c of NS.CARDS){if(NS.cards().includes(c.id))continue;NS.cardSheet(c.id);document.querySelector('.lea [data-b=buy]').click()}}"); step(); r = g.evaluate("()=>[NS.state.cash,NS.cards().length,JSON.parse(localStorage.getItem('neonstrip.met')).cards.length,document.querySelector('#toast').textContent]"); ok('poln album', r[0] == 20000 - 6750 and r[1] == r[2] == 7 and 'poln' in r[3], r)
    g.evaluate("()=>{const me=NS.state.me;Object.assign(me,{x:8000,z:8006.9,h:0,v:0})}"); g.evaluate("()=>{NS.view_&&0;dispatchEvent(new KeyboardEvent('keydown',{code:'KeyS'}));for(let i=0;i<50;i++)NS.frame(1/30);dispatchEvent(new KeyboardEvent('keyup',{code:'KeyS'}))}"); g.wait_for_function('()=>!NS.salon()'); idle(); r = g.evaluate("()=>{const me=NS.state.me,S=NS.STORE;return [Math.hypot(me.x-S.at[0],me.z-S.at[1]),NS.gar().inG,NS.W.walk.floor(me.x,me.z,.5)]}"); ok('skozi vrata prideš na Fremont', r[0] < 3 and not r[1] and r[2] is not None, r); pic('z')
    g.evaluate("()=>NS.shortcut('store')"); g.wait_for_function('()=>NS.salon()'); ok('z zemljevida naravnost v trgovino', True)
    b.close()
print('ERRORS', errors); sys.exit(1 if bad or errors else 0)
