"""Buys, paints and tunes in the showroom, calls the car, races, gives up a race: python3 tools/race.py <folder for pictures>; ends with ERRORS []."""
import http.server,threading,functools,sys,os
from playwright.sync_api import sync_playwright
out=sys.argv[1];os.makedirs(out,exist_ok=True)
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None;s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')));threading.Thread(target=s.serve_forever,daemon=True).start();err=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':384,'height':721},device_scale_factor=1.5,has_touch=True,is_mobile=True).new_page();g.set_default_timeout(200000);g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:300]) if m.type=='error' else None)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject()");url=f'http://127.0.0.1:{s.server_port}/index.html#test'
    def boot(): g.wait_for_function('window.NS',timeout=300000);g.evaluate("()=>{NS.state.hour=14}");g.click('#play');g.wait_for_timeout(300)
    g.goto(url);boot()
    J=lambda js,a=None:g.evaluate(js,a);adv=lambda t,d=.05:J("([n,d])=>{const R=NS.R,r=R.render;R.render=()=>{};for(let i=0;i<n;i++)NS.frame(d);R.render=r;NS.hud()}",[int(t/d),d]);goal=lambda:g.inner_text('#goal').replace('\n',' | ');lit=lambda:(g.wait_for_timeout(500),g.wait_for_function("document.querySelector('#fade').className!=='on'",polling=100),g.wait_for_timeout(300))
    def ok(c,t):
        print('ok' if c else 'BAD',t,flush=True)
        if not c: err.append(t)
    def pic(n): J("()=>{NS.frame(.02);NS.frame(.02);NS.hud()}");g.screenshot(path=f'{out}/{n}.png')
    cash=lambda:round(J("()=>NS.state.cash"))
    J("()=>{NS.state.cash=3000;NS.fame.set(1)}");J("()=>{NS.shopIn(0)}");g.wait_for_function("NS.shop()&&NS.shop().on",polling=100);lit()
    def to(n): J("(n)=>{while(document.querySelector('.sh b').textContent!==n)document.querySelector('[data-b=r]').click()}",n)
    to('Aurora GT');ok(g.is_disabled('.sc [data-b=buy]'),'the best car needs stars');g.click('.sh [data-b=x]');J("()=>NS.salonOut()");g.wait_for_function("!NS.salon()",polling=100);lit();J("()=>{NS.shopIn(2)}");g.wait_for_function("NS.shop().on",polling=100);lit();to('Coyote 900');g.click('[data-b=buy]');ok(cash()==400,'motorbike bought');g.click('[data-t="1"]');g.click('[data-c="1397193"]');ok(cash()==250 and J("()=>NS.state.met.gar.own.moto.c")==1397193,'painted');g.click('[data-t="3"]');ok(g.is_disabled('[data-u=e]'),'no money, no engine')
    J("()=>{NS.bank.add(5000)}");J("()=>NS.shop().redraw()");g.click('[data-u=n]');g.click('[data-u=e]');ok(J("()=>JSON.stringify(NS.state.met.gar.own.moto)")=='{"c":1397193,"g":0,"e":1,"t":0,"n":1}','tuned');pic('shop');g.click('.sh [data-b=x]');g.wait_for_function("!NS.shop().on",polling=100);J("()=>NS.salonOut()");g.wait_for_function("!NS.salon()",polling=100);lit();J("()=>NS.callCar()")
    ok(J("()=>Math.hypot(NS.MYCAR.x-NS.state.me.x,NS.MYCAR.z-NS.state.me.z)")<16,'it waits outside')
    J("async()=>{await NS.go(-30,1150,3.1)}");adv(.2);ok(J("()=>Math.hypot(NS.MYCAR.x-NS.state.me.x,NS.MYCAR.z-NS.state.me.z)")<30,'it comes along on a trip')
    J("()=>{NS.MYCAR.x+=300}");J("()=>NS.shortcut('car:moto')");adv(.1);ok(J("()=>Math.hypot(NS.MYCAR.x-NS.state.me.x,NS.MYCAR.z-NS.state.me.z)")<30,'it can be called')
    J("()=>{const m=NS.state.me,c=NS.MYCAR;m.x=c.x+1.5;m.z=c.z}");adv(.1);J("()=>NS.act()");adv(.1);ok(J("()=>NS.state.me.car===NS.MYCAR") and g.is_visible('#b-nos'),'riding, nitro button there')
    J("()=>NS.raceSheet()");ok('20:00' in g.inner_text('#sheet'),'no race by day');g.click('[data-b=n]');lit();ok(J("()=>[...document.querySelectorAll('#sheet [data-b]')].map(b=>b.disabled).join()")=='false,true,true,false','one star: first course only');c0=cash();g.click('#sheet [data-b="0"]');g.wait_for_function("NS.race().on",polling=100);lit();ok(cash()==c0-60,'entry paid')
    adv(1);ok(J("()=>NS.state.me.v")<.1,'held at the start');print('  ',goal());J("()=>NS.shortcut('casino')");g.wait_for_timeout(200);ok(J("()=>!NS.inside()&&!!NS.race().on"),'no shortcut in a race')
    # along the course gate by gate, one gate left out at first
    adv(3);J("()=>{const q=NS.race().on,m=NS.state.me,C=q.C;window.PUT=(s)=>{let i=0;while(i<C.S.length-1&&C.S[i]<s)i++;Object.assign(m.car,{x:C.D[i][0],z:C.D[i][1],h:C.H[i]});Object.assign(m,{x:C.D[i][0],z:C.D[i][1],h:C.H[i],v:0})}}")
    J("async()=>{PUT(400);await NS.aimed(NS.state.me.x,NS.state.me.z);NS.frame(.05)}");ok(J("()=>NS.race().on.s")<=262,'a missed gate does not count')
    n=J("()=>NS.race().on.G.length")
    for k in range(1,n+1): J("async(k)=>{const q=NS.race().on;PUT(q.G[k-1]+3);await NS.aimed(NS.state.me.x,NS.state.me.z);for(let i=0;i<4;i++)NS.frame(.02)}",k)
    c1=cash();ok(J("()=>!!NS.race().on.fin&&NS.race().on.rank")==1,f'won, cash {c1}');ok(c1==c0-60+260 and J("()=>NS.state.met.race[0].w")==1,'prize paid');adv(6);ok(J("()=>!NS.race().on"),'race over')
    J("()=>{NS.cops().stop();NS.raceGo(0,NS.MYCAR)}");g.wait_for_function("NS.race().on",polling=100);lit();adv(4.2);J("()=>NS.act()");J("()=>{NS.state.me.car=null}");adv(.2);ok(J("()=>!NS.race().on"),'getting out ends the race')
    J("()=>localStorage.setItem('neonstrip.x','1')");k=J("()=>JSON.stringify(NS.state.met.gar)");g.reload();boot();adv(.1);ok(J("()=>JSON.stringify(NS.state.met.gar)")==k and J("()=>NS.MYCAR.t==='moto'&&Math.hypot(NS.MYCAR.x-NS.state.me.x,NS.MYCAR.z-NS.state.me.z)<30"),'kept after a new start, waiting near')
    print('ERRORS',err);b.close()
