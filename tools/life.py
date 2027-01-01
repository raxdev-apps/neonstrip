"""Street life: every act at its place with its button, all three events played through, the way people make room for a car: python3 tools/life.py <folder for pictures>; ends with ERRORS []."""
import http.server,threading,functools,sys,os
from playwright.sync_api import sync_playwright
out=sys.argv[1];os.makedirs(out,exist_ok=True)
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None;s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')));threading.Thread(target=s.serve_forever,daemon=True).start();err=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':384,'height':721},device_scale_factor=1.5,has_touch=True,is_mobile=True).new_page();g.set_default_timeout(300000);g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:300]) if m.type=='error' else None)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS');g.click('#play');g.wait_for_timeout(300)
    J=lambda js,a=None:g.evaluate(js,a);adv=lambda t,d=.05:J("([n,d])=>{const R=NS.R,r=R.render;R.render=()=>{};for(let i=0;i<n;i++)NS.frame(d);R.render=r;NS.hud()}",[max(1,int(t/d)),d]);act=lambda:g.inner_text('#b-act') if g.is_visible('#b-act') else ''
    def ok(c,t):
        print('ok' if c else 'BAD',t,flush=True)
        if not c: err.append(t)
    def pic(n): J("()=>{document.querySelector('#toast').innerHTML='';NS.frame(.02);NS.frame(.02);NS.hud()}");g.screenshot(path=f'{out}/{n}.png')
    J("()=>{NS.state.cash=300;NS.state.flow=false;NS.state.met.story={m:99,s:0,k:0}}")
    J("()=>{NS.state.hour=12.2;NS.hud()}")
    # each kind once, at the first place that has it at some hour
    seen={}
    for hr in (12.2,15.5,18.5,21.5,0.5):
        q=J("(h)=>NS.life().spots.map((s,i)=>[i,NS.actAt(i,NS.today(),h)])",hr)
        for i,k in q:
            if k and k not in seen and i<9: seen[k]=(i,hr)
    print(seen);ok(len(seen)==5,'all five acts turn up')
    for k,(i,hr) in seen.items():
        J("async([i,h])=>{NS.state.hour=h;NS.W.sky.set(h,true);const s=NS.life().spots[i];await NS.aimed(s.x,s.z);NS.goto(s.x+Math.sin(s.h)*8.6+Math.cos(s.h)*1.2,s.z+Math.cos(s.h)*8.6-Math.sin(s.h)*1.2,.15,s.h+Math.PI);NS.view.dist=4.6}",[i,hr]);adv(6);ok(J("()=>NS.life().cur&&NS.life().cur.k")==k,f'{k} is there');pic(k)
        J("(i)=>{const s=NS.life().spots[i];NS.goto(s.x+Math.sin(s.h)*3,s.z+Math.cos(s.h)*3,.15,s.h+Math.PI)}",i);adv(.3);a=act();c0=J("()=>NS.state.cash");f0=J("()=>NS.fame.v");ok(a!='' ,f'button: {a}');J("()=>NS.act()");adv(9 if k=='break' else .5);print('   cash',c0,'>',J("()=>NS.state.cash"),'fame',f0,'>',J("()=>NS.fame.v"));ok(J("()=>NS.fame.v")>f0,'reputation grows')
        f1=J("()=>NS.fame.v");J("()=>NS.act()");adv(9 if k=='break' else .5);ok(J("()=>NS.fame.v")==f1,'only once')
    # events
    J("async()=>{NS.state.hour=17;NS.W.sky.set(17,true);await NS.aimed(-28,120);NS.goto(-27,120,.15,0)}");adv(1)
    ok(J("()=>{NS.life().end(0);return [1,1,1,1,1,1].some(()=>NS.life().begin(0))}"),'tourists');adv(.5);print('  ',g.inner_text('#goal').replace('\n',' | '));J("()=>{const e=NS.life().ev;NS.goto(e.x+1.6,e.z,.15,-1.57);NS.view.yaw=-1.57}");adv(.4);pic('photo');c0=J("()=>NS.state.cash");J("()=>NS.act()");ok(J("()=>NS.state.cash")>c0,'tip for the picture');adv(4);ok(J("()=>!NS.life().ev"),'over')
    J("()=>NS.goto(-27,120,.15,0)");ok(J("()=>[1,1,1,1,1,1].some(()=>NS.life().begin(1))"),'wallet');adv(5);J("()=>{const e=NS.life().ev;NS.goto(e.x+1,e.z,.15,-1.57)}");adv(.3);pic('purse');print('  ',act());J("()=>NS.act()");adv(.3);print('  ',g.inner_text('#goal').replace('\n',' | '));J("()=>{const e=NS.life().ev.o;NS.goto(e.x+1.4,e.z,.15,-1.57)}");adv(.3);c0=J("()=>NS.state.cash");J("()=>NS.act()");ok(J("()=>NS.state.cash")>c0,'reward');adv(4)
    J("()=>NS.goto(-27,120,.15,0)");J("()=>[1,1,1,1,1,1].some(()=>NS.life().begin(1))");adv(.3);J("()=>{const e=NS.life().ev;NS.goto(e.x+1,e.z,.15,0)}");adv(.2);J("()=>NS.act()");c0=J("()=>[NS.state.cash,NS.fame.v]");adv(42);c1=J("()=>[NS.state.cash,NS.fame.v]");ok(c1[0]>c0[0] and c1[1]<=c0[1],'kept: money up, reputation not')
    J("()=>NS.goto(-27,120,.15,0)");ok(J("()=>[1,1,1,1,1,1].some(()=>NS.life().begin(2))"),'thief');adv(1.2);d=J("()=>{const e=NS.life().ev.o;return e.v}");ok(d>4,'he runs');J("()=>{const e=NS.life().ev.o;NS.goto(e.x-3,e.z-3,.15,.78);NS.view.yaw=.78}");pic('thief');J("()=>{const e=NS.life().ev.o;NS.goto(e.x+.6,e.z,.15,0)}");c0=J("()=>NS.state.cash");adv(.1);ok(J("()=>NS.state.cash")>c0,'caught');adv(4)
    # people: groups, pauses, room for a car
    J("()=>{NS.goto(-24,130,.15,0)}");adv(25,.1);q=J("()=>{const P=NS.W.crowd.ppl.filter(p=>p.x!==undefined);let near=0,all=0;for(const p of P)if(p.g&&p.g.x!==undefined){all++;if(Math.hypot(p.x-p.g.x,p.z-p.g.z)<2.6)near++}return [P.length,all,near,P.filter(p=>p.w>0).length,P.filter(p=>p.j).length]}");print('people, followers, close, standing, joggers',q);ok(q[1]>25 and q[2]>q[1]*.8 and q[3]>3,'groups keep together, some stand');pic('people')
    q=J("""()=>{const c=NS.W.crowd,p=c.ppl.find(p=>p.x!==undefined&&!p.g&&p.y<1&&p.e!==undefined&&Math.hypot(p.x-NS.state.me.x,p.z-NS.state.me.z)<60);const s={x:p.x,z:p.z};const cam=NS.cam;let n=0,out=0;const k0=c.ppl.indexOf(p);for(let i=0;i<30;i++){const z=s.z-13+i*.45;c.danger=[{x:s.x,z,ux:0,uz:1,v:9,l:2.4,w:.95}];if(!c.free)c.free=(x,z)=>NS.W.walk.at(x,z)<3;c.update(.05,cam,{x:s.x,z:s.z-9+i*.2,y:0,car:1,v:9,h:0},false,0);c.end();if(p.dg)n++;if(i<27)out=Math.abs(p.x-s.x)}c.danger=[];return [n,out]}""");print('ran frames, metres aside',q);ok(q[0]>5 and q[1]>1.2,'they jump out of the way of a car')
    # sky and traffic
    J("()=>{NS.state.hour=21.5;NS.W.sky.set(21.5,true)}");adv(3);h=J("()=>{let b=null;for(let T=0;T<64;T+=1){const n=[];NS.life().sky.step(T,{x:0,y:2,z:900});n.push(NS.life().sky.near);if(!b||n[0]<b[1])b=[T,n[0]]}return b}");print('nearest aircraft',h);ok(h[1]<2500,'aircraft come near')
    J("async()=>{await NS.aimed(-14,1000);NS.goto(-14,1000,.15,2.2);NS.view.yaw=2.35;NS.view.pitch=-.35;NS.G.uT.value=64*9+17.5}");pic('plane');n=J("()=>NS.W.cars.cars.filter(c=>c.t==='moto').length");print('motorbikes in traffic',n);ok(n>0,'motorbikes')
    print('ERRORS',err);b.close()
