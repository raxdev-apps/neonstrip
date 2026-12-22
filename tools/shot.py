"""Screenshots of fixed places: python3 tools/shot.py out_dir name:hour:x,y,z:lx,ly,lz[:show] ..."""
import sys,http.server,threading,functools,os
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=s.serve_forever,daemon=True).start()
out=sys.argv[1];os.makedirs(out,exist_ok=True);W,HH=map(int,os.environ.get('SIZE','1280x720').split('x'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':W,'height':HH});g.on('console',lambda m:print('LOG',m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text else None);g.on('pageerror',lambda e:print('ERR',str(e)[:900]))
    g.add_init_script("localStorage.setItem('neonstrip.q','\"%s\"')"%os.environ.get('Q','high'))
    g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS',timeout=240000);print('loaded',g.evaluate('performance.now()')|0 if False else '')
    for a in sys.argv[2:]:
        n,h,c,l,*e=a.split(':');c=[float(q) for q in c.split(',')];l=[float(q) for q in l.split(',')]
        r=g.evaluate("""([h,c,l,show])=>{const n=NS;document.querySelector('#title').hidden=true;n.state.hour=h;n.state.flow=false;n.W.sky.set(h,true);n.W.crowd.ready=false;n.state.show=show||-1;n.hook(q=>{q.position.set(...c);q.fov=58;q.updateProjectionMatrix();q.lookAt(...l);q.updateMatrixWorld()});
          if(show)for(let i=0;i<50;i++)n.W.lake.update(.05,show+i*.05,n.aud.BT,1);n.frame(.05);n.frame(.05);return [n.R.info.render.calls,n.R.info.render.triangles]}""",[float(h),c,l,float(e[0]) if e else 0])
        g.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>r()))");g.screenshot(path=f'{out}/{n}.jpg',type='jpeg',quality=88);print(n,r,flush=True)
    b.close()
