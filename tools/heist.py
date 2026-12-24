"""Plays the robbery through: all three jobs, the escape on foot in other clothes, the bag to Benny, an arrest, blocked doors: python3 tools/heist.py <folder for pictures>; ends with ERRORS []."""
import http.server,threading,functools,sys,os
from playwright.sync_api import sync_playwright
out=sys.argv[1];os.makedirs(out,exist_ok=True)
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None;s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')));threading.Thread(target=s.serve_forever,daemon=True).start();err=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':384,'height':721},device_scale_factor=1.5,has_touch=True,is_mobile=True).new_page();g.set_default_timeout(200000);g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:300]) if m.type=='error' else None)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject()");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS',timeout=300000);g.evaluate("()=>{NS.state.hour=21.5}");g.click('#play');g.wait_for_timeout(300)
    J=lambda js,a=None:g.evaluate(js,a);adv=lambda t,d=.05:J("([n,d])=>{const R=NS.R,r=R.render;R.render=()=>{};for(let i=0;i<n;i++)NS.frame(d);R.render=r;NS.hud()}",[int(t/d),d]);goal=lambda:g.inner_text('#goal').replace('\n',' | ')
    def pic(n): J("()=>{NS.frame(.02);NS.hud()}");g.screenshot(path=f'{out}/{n}.png')
    def ok(c,t):
        print('ok' if c else 'BAD',t,flush=True)
        if not c: err.append(t)
    def jump(): J("()=>NS.shortcut('heist')");g.wait_for_timeout(1500);g.wait_for_function("!NS.inside()&&document.querySelector('#fade').className!=='on'",polling=200);g.wait_for_timeout(700);adv(.5)
    act=lambda:g.inner_text('#b-act') if J("()=>!document.querySelector('#b-act').hidden") else ''
    J("()=>NS.fame.set(1)");jump();J("()=>NS.act()");g.wait_for_timeout(200);ok(J("()=>[...document.querySelectorAll('#sheet [data-b]')].map(b=>b.disabled)")==[False,True,True,False],'one star opens only the first job');g.click('[data-b=x]');J("()=>NS.fame.set(3)")
    total=0
    for n in(0,1,2):
        J("()=>{NS.energy.add(100)}");jump();J("()=>NS.act()");g.wait_for_timeout(200);g.click(f'[data-b="{n}"]');g.wait_for_function("NS.inside()",polling=100);g.wait_for_timeout(900);adv(.3)
        J("()=>{const m=NS.state.me;m.x=5000;m.z=5000-6.9}");adv(.05);ok(J("()=>!!NS.job().dark&&NS.room().q.men.length")==n+1,f'job {n+1}: guards')
        J("()=>{NS.room().q.alarm=0;NS.act();window.S_=setInterval(()=>{const c=document.querySelector('#sheet .card');c&&c.solve&&c.solve()},60)}");g.wait_for_function("document.querySelector('#sheet').hidden",timeout=60000,polling=200);J("()=>clearInterval(S_)");adv(1.8);ok(J("()=>NS.room().q.open>.9"),'the safe opens')
        for x in(-.6,-.2): J("(x)=>{const m=NS.state.me;m.x=5000+x;m.z=5000-11.6}",x);adv(3.4)
        J("()=>{const m=NS.state.me;m.x=5000+4.2;m.z=5000-12}");adv(.1);loot=J("()=>NS.job().loot");ok(loot>0,f'loot {loot}');J("()=>NS.act()");g.wait_for_function("!NS.inside()&&NS.cops().on",polling=100);g.wait_for_timeout(700);ok(J("()=>NS.cops().on")==n+2,'stars')
        adv(.1);J("()=>NS.shortcut('casino')");g.wait_for_timeout(300);ok(not J("()=>NS.inside()"),'no shortcut on the run');adv(1)
        # nobody sees the player: other clothes, then wait
        J("()=>{window.K_=NS.cops().update;const c=NS.cops();c.cars.forEach(q=>{q.wait=99;q.alive=false})}");adv(9);J("()=>NS.cops().cars.forEach(q=>{q.wait=99;q.alive=false})");left=J("()=>NS.cops().left");a=act()
        if n<2: ok('Preobleci' in a,f'mask button ({a}), {left:.0f} s');J("()=>NS.act()");ok(J("()=>NS.cops().left")<left*.6,'clothes shorten the wait')
        else: J("()=>{const m=NS.state.me;m.x+=0}")
        for i in range(60):
            if not J("()=>NS.cops().on"): break
            J("()=>{NS.cops().cars.forEach(q=>{q.wait=99;q.alive=false});if(NS.cops().heli){NS.cops().spot[0]+=400}}");adv(.5)
        ok(J("()=>NS.state.met.loot")==loot,'police gone, bag kept');cash=J("()=>NS.state.cash");print('  ',goal());J("async()=>{await NS.go(64.5,-43,0)}");g.wait_for_timeout(500);adv(.3);ok(abs(J("()=>NS.state.cash")-cash-loot)<1.5 and not J("()=>NS.state.met.loot"),'Benny pays');total+=loot
    jump();J("()=>NS.act()");g.wait_for_timeout(200);ok(J("()=>[...document.querySelectorAll('#sheet [data-b]')].filter(b=>b.disabled).length")==3,'each job once a day');g.click('[data-b=x]')
    # an arrest on foot
    J("()=>NS.cops().start(3)");c0=J("()=>NS.state.cash")
    for i in range(40):
        adv(1)
        if J("()=>!NS.cops().on"): break
    g.wait_for_function("!document.querySelector('#sheet').hidden",polling=200);pic('caught');c1=J("()=>NS.state.cash");ok(i<39 and 0<c0-c1<=500,f'caught after {i} s, fine {c0-c1:.0f}');g.click('#sheet button');adv(.5)
    # a wanted player cannot walk through a door in front of the police, unseen he can
    J("async()=>{await NS.go(39,52.8,1.57)}");J("()=>{NS.cops().start(2)}");adv(.1);J("()=>NS.act()");g.wait_for_timeout(400);ok(not J("()=>NS.inside()"),'door closed while seen');J("()=>NS.cops().stop()")
    print('taken',total);print('ERRORS',err);b.close()
