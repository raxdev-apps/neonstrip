"""The pictures behind the glass of the two great doors: python3 tools/grandpic.py. Looks into the house from the street and writes map/grand0.webp (Solenne) and map/grand1.webp (Da Capo). (map/grand2.webp is the street seen from the doors at 18:54.) Again when src/casino/solenne.js changes."""
import http.server,threading,functools,cv2,numpy as np
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='.'));threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1440,'height':528});g.set_default_timeout(500000)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{sv.server_port}/index.html#test');g.wait_for_function('window.NS');g.evaluate("()=>document.querySelector('#play').click()");g.wait_for_timeout(500);g.evaluate("()=>NS.shortcut('sol')");g.wait_for_function("()=>document.body.classList.contains('in')");g.wait_for_timeout(4000);g.evaluate("()=>{for(const s of ['#hud','#toast','#fade'])document.querySelector(s).style.display='none'}")
    for k in (0,1):
        # 30 m wide, 11 m high, 9 m behind the glass, seen from 4 m in front of it; the doors themselves are cut away
        g.evaluate("(k)=>{NS.state.me.x=5019;NS.state.me.z=5000;NS.hook(q=>{q.position.set(5000,2,5000+(k?-50:50));q.rotation.set(0,k?Math.PI:0,0);q.updateMatrixWorld();const n=4.7,s=n/13;q.projectionMatrix.makePerspective(-15*s,15*s,8*s,-3*s,n,200);q.projectionMatrixInverse.copy(q.projectionMatrix).invert()});for(let i=0;i<4;i++)NS.frame(.02)}",k)
        cv2.imwrite(f'map/grand{k}.webp',cv2.resize(cv2.imdecode(np.frombuffer(g.screenshot(),'u1'),1),(1152,422),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,80])
    b.close()
