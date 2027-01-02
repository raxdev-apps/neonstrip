#!/usr/bin/env python3
"""The pools: python3 tools/pooltest.py [folder]. Lies down on a lounger, rests, gets up; people by the water by day, nobody at night; the fountains can be started from the shore."""
import http.server,threading,functools,sys,os
from playwright.sync_api import sync_playwright
R=sys.argv[1] if len(sys.argv)>1 and os.path.isdir(sys.argv[1]) else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(type('A',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda s,*a:None}),directory=R));threading.Thread(target=sv.serve_forever,daemon=True).start(); E=[]
def ok(c,t):
    print('ok ' if c else 'NO ',t)
    if not c: E.append(t)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':480,'height':320});g.set_default_timeout(400000);g.on('pageerror',lambda e:E.append(str(e)[:300]))
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"low\"')");g.goto(f'http://127.0.0.1:{sv.server_port}/index.html#test');g.wait_for_function('window.NS');g.evaluate("()=>document.querySelector('#play').click()");g.wait_for_timeout(500);J=g.evaluate
    run=lambda n:J("(n)=>{for(let i=0;i<n;i++)NS.frame(.05);NS.hud();return document.querySelector('#b-act').textContent}",n)
    J("""async()=>{const N=NS,me=N.state.me,D=N.W.D.lou;N.state.hour=13;await N.go(-380,106,0);let b=0,q=1e9;for(let i=0;i<D.length;i+=4){if(D[i+3]%10)continue;const d=Math.hypot(D[i]+390,D[i+1]-90);if(d<q){q=d;b=i}}Object.assign(me,{x:D[b]+Math.cos(D[b+2])*.95,z:D[b+1]-Math.sin(D[b+2])*.95,y:.15,v:0});N.state.met.en=40}""")
    ok(run(4)=='Uleži se','the lounger is offered'); n=J("()=>NS.W.crowd.P.sets.reduce((a,m)=>a+m.count,0)"); J("()=>NS.act()"); ok(run(60)=='Vstani','lies down'); ok(J("()=>NS.state.met.en")>43,'energy comes back'); J("()=>NS.act()"); ok(run(3)=='Uleži se' and J("()=>!NS.state.me.sun"),'gets up')
    J("()=>{NS.state.hour=3;NS.state.flow=false}"); run(3); m=J("()=>NS.W.crowd.P.sets.reduce((a,m)=>a+m.count,0)"); ok(n>m,f'people by day {n}, at night {m}')
    J("async()=>{NS.state.hour=18;await NS.go(-25.5,146,-2.72);NS.state.show=-1}"); t=run(3); J("()=>NS.act()"); run(2); ok(t=='Zaženi vodomete' and J("()=>NS.state.show>=0"),f'the fountains start from the shore ({t})'); b.close()
print('ERRORS',E); sys.exit(1 if E else 0)
