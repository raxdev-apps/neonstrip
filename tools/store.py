"""The picture behind the glass of the shop on Fremont: python3 tools/store.py. Looks into the hall from the street and writes map/store.webp. Again when the hall changes (src/store.js)."""
import http.server,threading,functools,io,cv2,numpy as np
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='.'));threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1680,'height':512});g.set_default_timeout(300000)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{sv.server_port}/index.html#test');g.wait_for_function('window.NS');g.click('#play');g.wait_for_timeout(500);g.evaluate("()=>NS.salonIn(5)");g.wait_for_function("()=>NS.salon()");g.wait_for_timeout(6000)
    # the hall is 21 m wide; the picture lies 6 m behind the glass and is seen from 3 m in front of it
    g.evaluate("()=>{for(const s of ['#hud','#toast','#fade'])document.querySelector(s).style.display='none';NS.state.me.x=8009;NS.state.me.z=8007.6;NS.hook(q=>{q.position.set(8000,1.7,8011.5);q.rotation.set(0,0,0);q.updateMatrixWorld();const n=.1,k=n/9;q.projectionMatrix.makePerspective(-10.5*k,10.5*k,3.8*k,-2.6*k,n,200);q.projectionMatrixInverse.copy(q.projectionMatrix).invert()});for(let i=0;i<4;i++)NS.frame(.02)}")
    cv2.imwrite('map/store.webp',cv2.resize(cv2.imdecode(np.frombuffer(g.screenshot(),'u1'),1),(1344,410),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,80]);b.close()
