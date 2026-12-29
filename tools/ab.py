"""The drive A/B by its real button, in the running loop: python3 tools/ab.py <folder for pictures>; ends with ERRORS []."""
import http.server,threading,functools,sys,os
from playwright.sync_api import sync_playwright
out=sys.argv[1];os.makedirs(out,exist_ok=True)
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None;s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')));threading.Thread(target=s.serve_forever,daemon=True).start();err=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':384,'height':721},device_scale_factor=.25,has_touch=True,is_mobile=True).new_page();g.set_default_timeout(900000);g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:300]) if m.type=='error' else None)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS');g.click('#play');g.wait_for_timeout(300)
    J=lambda js,a=None:g.evaluate(js,a)
    def ok(c,t):
        print('ok' if c else 'BAD',t,flush=True)
        if not c: err.append(t)
    J("()=>{NS.state.hour=23;NS.hud();const o=NS.state.met.st||{};window.B0={h:NS.state.hour,day:NS.today(),drive:o.drive||0,cash:NS.state.cash,x:NS.state.me.x,z:NS.state.me.z,s:NS.scale(),flow:NS.state.flow};NS.state.flow=false;B0.flow=false;window.NS_RUN=1}")
    # one whole round: the way, the traffic, the block that comes in
    J("()=>{window.P=[];window.T=setInterval(()=>{const a=NS.ab();if(a&&a.on)P.push([+a.t.toFixed(2),+NS.state.me.x.toFixed(1),+NS.state.me.z.toFixed(1),+NS.state.me.v.toFixed(1),NS.W.blocks.B.s2.on,NS.W.blocks.busy?1:0])},150);window.D=NS.abStart(15,3,['all'])}")
    g.wait_for_function("NS.ab()&&NS.ab().on&&NS.ab().t>4",polling=200);g.screenshot(path=out+'/drive.png');r=J("()=>D");P=J("()=>P");print(r);print(P[::max(1,len(P)//16)])
    z=[q[2] for q in P];v=[q[3] for q in P if q[0]>0];ok(z[-1]>1240 and min(v)>15 and all(a<=b for a,b in zip(z,z[1:])),f'drives on without a stop, to z {z[-1]}, slowest {min(v)}');ok(P[0][4]==0 and P[-1][4]==2,'the block ahead comes in on the way');ok(any(q[5] for q in P if q[0]>0),'and is counted');J("()=>document.querySelector('#sheet [data-x]').click()")
    # the real button, all seven, short
    J("()=>{const f=NS.ab;NS.bigMap('test')}");ok(g.is_visible('[data-z=ab]'),'row in Tests');J("()=>document.querySelector('#sheet').click()");J("()=>{const S=[];window.S=S;window.T2=setInterval(()=>{const a=NS.ab();if(a&&a.on&&a.t>.3&&(!S.length||S[S.length-1][5]!==a.leg))S.push([a.leg.k,document.querySelector('#hud').hidden,document.querySelector('#mini').style.display,NS.W.cars.sets.slice(0,-2).reduce((n,m)=>n+m.count,0),NS.scale(),a.leg])},60);window.B0.s=NS.scale();window.D=NS.abStart(1.5,.4).then(r=>{window.E=NS.scale();return r})}")
    for k in ['hud','map','cars','shadow','small']: g.wait_for_function(f"NS.ab()&&NS.ab().on&&NS.ab().leg.k=='{k}'&&NS.ab().t>.6",polling=60);g.screenshot(path=f'{out}/{k}.png')
    r=J("()=>D");S=J("()=>S.map(q=>q.slice(0,5))");print(r);print(S);ok([q[0] for q in S]==['all','hud','map','cars','shadow','small','all'],'seven rounds');ok(S[1][1] and not S[2][1] and S[2][2]=='none' and S[3][3]<S[0][3] and S[5][4]==.6 and S[6][4]==1,'each leaves out its own thing');g.wait_for_timeout(300);g.screenshot(path=out+'/result.png');ok(r.count(' | ')==7 and '\n' not in r,'one line');J("()=>document.querySelector('#sheet [data-x]').click()")
    e=J("()=>{NS.hud();const m=NS.state.me;return {h:NS.state.hour,day:NS.today(),drive:(NS.state.met.st||{}).drive||0,cash:NS.state.cash,x:m.x,z:m.z,s:window.E,flow:NS.state.flow,car:m.car,ab:NS.ab(),hud:document.querySelector('#hud').hidden,mini:document.querySelector('#mini').style.display,none:NS.W.cars.none,sh:NS.W.sky.sun.shadow.intensity,cls:document.body.className}}");a=J("()=>B0");print(a,e)
    ok(all(a[k]==e[k] for k in ['h','day','cash','flow','s']) and e['drive']-a['drive']<1 and abs(e['x']-a['x'])+abs(e['z']-a['z'])<30 and not e['car'] and not e['ab'] and not e['hud'] and e['mini']=='' and not e['none'] and e['sh']==0 and 'ab' not in e['cls'].split(),'everything is as before')
    # leaving the page stops it
    J("()=>{window.D=NS.abStart(9,.2).then(()=>1)}");g.wait_for_function("NS.ab()&&NS.ab().on",polling=60);J("()=>{NS.ab().quit=1}");J("()=>D");ok(J("()=>!NS.ab()&&document.querySelector('#sheet').hidden&&!NS.state.me.car"),'can be stopped')
    print('ERRORS',err);b.close()
