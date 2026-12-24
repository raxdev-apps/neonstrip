"""Plays the whole story once from the first mission to the last: python3 tools/tale.py <folder for pictures> [first mission] ; ends with ERRORS []."""
import http.server,threading,functools,sys,os,json
from playwright.sync_api import sync_playwright
out=sys.argv[1];os.makedirs(out,exist_ok=True);M0=int(sys.argv[2])-1 if len(sys.argv)>2 else 0;M1=int(sys.argv[3]) if len(sys.argv)>3 else 10
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None;s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')));threading.Thread(target=s.serve_forever,daemon=True).start();err=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':384,'height':721},device_scale_factor=1.5,has_touch=True,is_mobile=True).new_page();g.set_default_timeout(200000);g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:300]) if m.type=='error' else None)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS',timeout=300000);g.evaluate("()=>{NS.state.hour=20.6}");g.click('#play');g.wait_for_timeout(300)
    J=lambda js,a=None:g.evaluate(js,a);quick=lambda on:J("(on)=>{const R=NS.R;R._r=R._r||R.render;R.render=on?()=>{}:R._r}",on);adv=lambda t,d=.05:J("([n,d])=>{for(let i=0;i<n;i++)NS.frame(d);NS.hud()}",[int(t/d),d])
    def pic(n): quick(False);J("()=>{NS.frame(.02);NS.hud()}");g.screenshot(path=f'{out}/{n}.png');quick(True)
    st=lambda:J("()=>[NS.story().S().m,NS.story().S().s,Math.round(NS.story().S().k)]");goal=lambda:g.inner_text('#goal').replace('\n',' | ')
    def talk(n):
        i=0
        while J("()=>!!NS.story().talking"):
            adv(.4);
            if i in(0,1): pic(f'{n}_{i}')
            g.click('#say');i+=1
            if i>12: raise Exception('talk')
        print('   talk',i,'lines',flush=True)
    quick(True)
    if M0: J("(m)=>{NS.state.met.story={m,s:0,k:0};NS.state.cash=500}",M0)
    adv(.5);print('start',st(),goal())
    for turn in range(40):
        m,q,k=st();step=J("()=>{const S=NS.story().S(),x=NS.story().M[S.m]?.s[S.s];return x&&{...x}}")
        if not step or m>=M1: break
        key=next(k for k in('call','who','taxi','den','hall','find','dance','win','race') if k in step) if not step.get('shot') else 'shot';print(m+1,q,key,goal(),flush=True);n=f'{m+1}_{q}'
        if key in('who','find','shot') and J("()=>NS.inside()||NS.den().inM"): J("()=>NS.inside()?NS.leave():NS.denOut()");g.wait_for_timeout(1500);g.wait_for_function("!NS.inside()&&!NS.den().inM&&!NS.den().passing",polling=200)
        if key=='call':
            for i in range(12):
                adv(1)
                if J("()=>NS.story().context(true)"): break
            J("()=>{NS.hud()}");assert not J("()=>document.querySelector('#b-act').hidden"),'no answer button';J("()=>NS.act()");talk(n)
        elif key in('who','find','shot'):
            if key=='find' and k==0: J("()=>{NS.state.hour=12}")
            J("()=>NS.shortcut('story')");g.wait_for_timeout(1200);g.wait_for_function("document.querySelector('#fade').className!=='on'",polling=200);g.wait_for_timeout(900);adv(3)
            J("()=>NS.hud()");print('   at',J("()=>[NS.story().place(),NS.state.me.x,NS.state.me.z].flat(3).map(v=>v&&+v.toFixed(1))"));pic(n)
            if key=='who': J("()=>{const p=NS.story().place()[0],m=NS.state.me;const a=Math.atan2(m.x-p[0],m.z-p[1]);m.x=p[0]+Math.sin(a)*1.9;m.z=p[1]+Math.cos(a)*1.9}");adv(.2);J("()=>NS.act()");talk(n)
            elif key=='find': J("()=>{const p=NS.story().place()[0],m=NS.state.me;m.x=p[0]+1;m.z=p[1]}");adv(.3)
            else:
                J("()=>{const p=NS.story().place(),m=NS.state.me,c=Math.cos(221*Math.PI/180),s=Math.sin(221*Math.PI/180);m.x=p[0][0]+c*13;m.z=p[0][1]+s*13;NS.view.yaw=Math.atan2(-c,-s);NS.view.pitch=.05}");adv(.5);J("()=>document.querySelector('[data-a=photo]').click()");adv(.9);pic(n+'_photo');adv(1);J("()=>document.querySelector('#unphoto').click()")
        elif key=='taxi': J("()=>{NS.W.taxi.S.n+=2}");adv(3)
        elif key=='den': J("()=>NS.shortcut('room')");g.wait_for_function("NS.den().inM&&!NS.den().passing",polling=200);g.wait_for_timeout(900);adv(3)
        elif key=='hall': J("()=>NS.enter('ruby')");g.wait_for_function("NS.inside()",polling=200);g.wait_for_timeout(900);adv(3);pic(n)
        elif key=='dance': J("()=>NS.story().danced(.61)");adv(.2)
        elif key=='win':
            J("()=>NS.shortcut('casino')");g.wait_for_function("NS.inside()",polling=200);g.wait_for_timeout(1500);J("()=>NS.play('slot')");g.wait_for_timeout(600);J("()=>NS.bank.add(90)");g.wait_for_timeout(100);print('   won',st());J("()=>NS.bank.add(150)");g.wait_for_timeout(100);J("()=>{const s=document.querySelector('#sheet');s.dispatchEvent(new MouseEvent('click',{bubbles:true}))}");adv(3)
        elif key=='race':
            J("()=>NS.leave&&NS.inside()&&NS.leave()");g.wait_for_timeout(1500);print('   lights',step['race']);J("()=>{NS.state.me.car=NS.W.cars.parked[0];NS.hud()}")
            for i,(x,z) in enumerate(step['race']):
                J("([x,z])=>{const m=NS.state.me;m.x=m.car.x=x;m.z=m.car.z=z-20;m.car.h=m.h=0}",[x,z]);adv(.1);print('   ',goal())
                if i==1: pic(n)
            J("()=>{NS.state.me.car=null}");adv(3)
        if st()[:2]==[m,q] and st()[2]==k: err.append(f'stuck at {m+1}.{q}');break
    g.wait_for_timeout(1300);pic('end');print('end',st(),J("()=>[NS.biz.lvl('share'),NS.state.cash,document.querySelector('#sheet').innerText]"));print('ERRORS',err);b.close()
