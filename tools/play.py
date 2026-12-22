"""Plays the game with real input on a phone-sized screen and reports what happened."""
import http.server,threading,functools,os,json,sys
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start()
out=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True);g=c.new_page();errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)));g.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None)
    g.add_init_script("localStorage.setItem('neonstrip.q','\"mid\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS',timeout=240000)
    g.evaluate("()=>{NS.frame(.02);NS.frame(.02)}");g.wait_for_timeout(300);g.screenshot(path=out+'/p0.png');g.click('#play');g.wait_for_timeout(900)
    adv=lambda n,dt=.05:g.evaluate("([n,dt])=>{for(let i=0;i<n;i++)NS.sim(dt);NS.frame(.02);NS.hud()}",[n,dt]);st=lambda:g.evaluate("()=>{const m=NS.state.me;return {x:+m.x.toFixed(1),y:+m.y.toFixed(2),z:+m.z.toFixed(1),v:+m.v.toFixed(1),car:m.car&&m.car.t,cash:NS.state.cash,seen:NS.state.seen,act:document.querySelector('#b-act').hidden?'':document.querySelector('#b-act').textContent}}")
    adv(2);print('start',st());g.screenshot(path=out+'/p1.png')
    g.keyboard.down('KeyW');adv(60);g.keyboard.up('KeyW');print('walk 3 s',st())
    g.evaluate("()=>NS.goto(-21,112,.15,3.14)");adv(3);print('at car',st());g.keyboard.press('KeyE');adv(3);g.keyboard.down('KeyW');adv(80);print('drive 4 s',st());g.screenshot(path=out+'/p2.png');g.keyboard.up('KeyW');g.keyboard.down('Space');adv(80);g.keyboard.up('Space');print('brake',st());g.keyboard.press('KeyE');adv(3);print('out',st())
    # up the stairs by the real map: first stair, walk along it
    r=g.evaluate("""()=>{const o=[];for(const s of NS.W.D.stairs){let [a,b,h0,c,d,h1]=s;if(h0>h1)[a,b,h0,c,d,h1]=[c,d,h1,a,b,h0];const L=Math.hypot(c-a,d-b),ux=(c-a)/L,uz=(d-b)/L;NS.goto(a-ux*.8,b-uz*.8,.15,Math.atan2(ux,uz));NS.view.yaw=NS.state.me.h;NS.key('KeyW',1);let m=0;for(let i=0;i<Math.ceil(L/2.2/.05)+60;i++){NS.sim(.05);NS.view.yaw=Math.atan2(ux,uz);m=Math.max(m,NS.state.me.y)}NS.key('KeyW',0);o.push(+m.toFixed(1))}return o}""");print('stairs reach',r)
    r=g.evaluate("""()=>{const o=[];for(const [x,z] of NS.W.D.lifts){NS.goto(x,z+1,.15,0);NS.sim(.05);NS.hud();NS.act();const u=NS.state.me.y;NS.hud();NS.act();o.push([+u.toFixed(1),+NS.state.me.y.toFixed(1)])}return o}""");print('lifts',r)
    r=g.evaluate("""()=>{const o=[];for(const [x,y,z] of NS.VIEWS){NS.goto(x,z,y>2?6.4:.15,0);NS.sim(.05);NS.hud();o.push([NS.W.walk.at(x,z),+NS.state.me.y.toFixed(1),NS.state.seen.length])}return o}""");print('views',r)
    g.evaluate("()=>{NS.goto(-24.5,60,.15,3.14);NS.startShow()}");adv(60);print('show',g.evaluate("()=>[NS.state.show.toFixed(1),NS.W.jh.toFixed(0)]"));g.screenshot(path=out+'/p3.png')
    g.click('[data-a=drone]');adv(40);g.screenshot(path=out+'/p4.png');g.click('[data-a=drone]');g.click('[data-a=menu]');g.wait_for_timeout(300);g.screenshot(path=out+'/p5.png');g.click('[data-b=x]')
    print('cars moving',g.evaluate("()=>{const a=NS.W.cars.cars.filter(c=>c.alive).map(c=>[c.x,c.z]);for(let i=0;i<200;i++)NS.sim(.05);const l=NS.W.cars.cars.filter(c=>c.alive);let ov=0;l.forEach((a,i)=>l.forEach((b,j)=>{if(j>i&&Math.hypot(a.x-b.x,a.z-b.z)<2)ov++}));return {alive:l.length,mean:l.reduce((s,c)=>s+c.v,0)/l.length,overlap:ov}}"))
    g.click('[data-a=menu]');g.click('[data-b=test]');g.evaluate("()=>{for(let i=0;i<40;i++){NS.frame(.8)}}");g.wait_for_timeout(200);g.screenshot(path=out+'/p6.png');print('meter',g.inner_text('.card').replace('\n',' | '));g.click('[data-x]')
    g.click('[data-a=menu]');g.click('[data-v=en]');g.wait_for_timeout(100);print('en',g.inner_text('.card h2'))
    c2=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True);h=c2.new_page();h.on('pageerror',lambda e:errs.append(str(e)));h.add_init_script("localStorage.setItem('neonstrip.q','\"low\"')");h.goto(f'http://127.0.0.1:{s.server_port}/index.html');h.wait_for_function('window.NS',timeout=240000);h.click('#play');h.wait_for_timeout(6000);h.screenshot(path=out+'/p7.png');print('live loop',h.evaluate("()=>[NS.state.hour.toFixed(2),NS.state.show.toFixed(1),NS.R.info.render.calls,NS.R.info.render.triangles]"))
    print('ERRORS',errs);b.close()
