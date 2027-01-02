"""Every button of the menu: python3 tools/menutest.py. Opens each part, each row, goes back and out, moves the sliders, changes the language, checks that nothing sticks out of the screen and that every button is big enough for a thumb."""
import http.server,threading,functools,os,sys
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=sv.serve_forever,daemon=True).start();bad=0
def ok(c,n,x=''):
    global bad;bad+=not c;print('ok ' if c else 'NO ',n,x,flush=True)
SIZE="""()=>{const o=[],W=innerWidth;for(const b of document.querySelectorAll('#sheet button,#sheet a')){const r=b.getBoundingClientRect();if(!r.width)continue;if(r.left<-1||r.right>W+1)o.push('out '+b.textContent.slice(0,20));if(r.height<43.5&&!b.closest('.rt,.ro,.sx'))o.push('small '+b.textContent.slice(0,20)+Math.round(r.height));if(b.scrollWidth>b.clientWidth+3&&!b.closest('.mti'))o.push('wide '+b.textContent.slice(0,20))}return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[]
    for w,h in ((390,844),(360,640),(844,390)):
        g=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True).new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"low\"')");g.goto(f'http://127.0.0.1:{sv.server_port}/index.html#test');g.wait_for_function('window.NS');g.click('#play');g.wait_for_timeout(300);J=g.evaluate;J("()=>{NS.frame(.02);NS.hud()}")
        shut=lambda:J("()=>document.querySelector('#sheet').hidden");title=lambda:g.inner_text('#sheet h2').split('\n')[0];menu=lambda:(g.click('[data-a=menu]'),g.wait_for_timeout(60));n=f'{w}x{h}'
        menu();ok(title()=='Neon Strip','menu '+n);ok(not J(SIZE),'sizes of the menu',J(SIZE));ok(J("()=>document.querySelectorAll('.mti button').length")==6,'six parts')
        for k in ('jobs','salon','casino','show','mine'):
            g.click(f'[data-p={k}]');s=J(SIZE);ok(not s and J("()=>document.querySelectorAll('#sheet .mr').length")>3,f'{k}: {title()}',s);g.click('[data-m=back]');ok(title()=='Neon Strip','back')
        g.click('[data-p=map]');g.wait_for_timeout(150);ok(title()=='Zemljevid' and not J(SIZE),'map',J(SIZE));g.click('#sheet .gx');ok(shut(),'map closes')
        menu();g.click('[data-p=radio]');ok(title()=='Radio' and not J(SIZE),'radio',J(SIZE));J("()=>document.querySelector('#sheet .kb').scrollTop=9e3");g.click('.kx');ok(shut(),'the head stays and closes')
        menu();g.click('[data-p=fame]');ok(not J(SIZE),'fame',J(SIZE));g.click('.kx');menu();g.click('[data-p=goals]');ok(not J(SIZE),'goals',J(SIZE));g.click('.kx');ok(shut(),'goals close')
        h0=J("()=>NS.state.hour");menu();g.click('[data-p=hour]');ok(shut() and J("()=>NS.state.hour")!=h0,'hour');menu();g.click('[data-p=drone]');ok(J("()=>NS.view.mode")=='drone','drone');menu();g.click('[data-p=drone]');ok(J("()=>NS.view.mode")!='drone','and down')
        menu();g.click('[data-p=photo]');ok(g.is_visible('#unphoto') and not g.is_visible('#hud'),'photo');g.click('#unphoto');ok(g.is_visible('#hud'),'photo ends')
        menu();g.click('[data-p=way]');ok(shut() and bool(J("()=>!!NS.way()")),'shows the way')
        menu();g.click('[data-p=set]');ok(title()=='Nastavitve' and not J(SIZE),'settings',J(SIZE));J("()=>{const i=document.querySelector('[data-r=music]');i.value=.2;i.dispatchEvent(new Event('input',{bubbles:true}))}");ok('20 %' in g.inner_text('.pl') and J("()=>JSON.parse(localStorage.getItem('neonstrip.vol')).music")==.2,'slider')
        f=J("()=>NS.state.flow");g.click('[data-b=flow]');ok(J("()=>NS.state.flow")!=f,'clock');g.click('[data-v=en]');ok(title()=='Settings' and not J(SIZE),'English',J(SIZE));g.click('[data-m=back]');ok('Jobs' in g.inner_text('.mti') and not J(SIZE),'English menu',J(SIZE));g.click('[data-p=set]');g.click('[data-v=sl]');J("()=>{NS.state.me.x=40}");g.click('[data-b=home]');ok(shut() and J("()=>NS.state.me.x")==-25.5,'free me')
        menu();g.click('[data-p=jobs]');g.click('[data-k=biz]');g.wait_for_timeout(80);ok('posli' in title() and not J(SIZE),'a row opens its window',J(SIZE));g.click('.kx');menu();g.click('[data-m=x]');ok(shut(),'out')
        g.close()
    print('ERRORS',er);b.close()
print('V redu' if not bad and not er else f'{bad} napak');sys.exit(1 if bad or er else 0)
