"""The street seen from inside through the doors of the great houses: python3 tools/street.py. Night (18:54) on the left half, day (13:00) on the right half: map/grand2.webp (Solenne and Da Capo), map/lago2.webp and map/lago3.webp (the two doors of Lago Grande), map/imper2.webp and map/imper3.webp (Imperator), map/smer2.webp and map/smer3.webp (Smeraldo), map/struna2.webp and map/struna3.webp (Struna). Names as arguments make only those. Our own pictures of our own city."""
import http.server,threading,functools,sys,cv2,numpy as np
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='.'));threading.Thread(target=sv.serve_forever,daemon=True).start()
V={'grand2':([515.7,2.0,-1648.4],[415,9,-1699]),'lago2':([-226.5,2.0,143.5],[-126,9,143.5]),'struna2':([52.6,2.1,-869.8],[150,10,-869.8]),'struna3':([-33.4,2.1,-805.0],[60,8,-805.0]),'smer2':([42.2,2.1,1314.1],[-45.5,8,1362.2]),'smer3':([94.6,2.1,1350.6],[94.6,8,1450]),'imper2':([-118.6,2.3,-316.0],[-20,8,-316]),'imper3':([-73.4,2.1,-425.7],[26,8,-425.7]),'lago3':([-32.0,2.0,-105.0],[66,9,-84.8])}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':900,'height':600});g.set_default_timeout(500000)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{sv.server_port}/index.html#test');g.wait_for_function('window.NS');g.wait_for_timeout(1200);g.evaluate("()=>{document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=true}")
    for n,(c,l) in V.items():
        if len(sys.argv)>1 and n not in sys.argv[1:]: continue
        H=[]
        for h in (18.9,13):
            g.evaluate("""async([h,c,l])=>{const N=NS,W=N.W;N.state.hour=h;N.state.flow=false;W.sky.set(h,true);await N.aimed(c[0],c[2]);const d=Math.hypot(l[0]-c[0],l[2]-c[2]);Object.assign(N.state.me,{x:c[0]-(l[0]-c[0])/d*3,z:c[2]-(l[2]-c[2])/d*3});N.hook(q=>{q.position.set(...c);q.fov=62;q.updateProjectionMatrix();q.lookAt(...l);q.updateMatrixWorld()});for(let i=0;i<6;i++)N.frame(.02);await new Promise(r=>setTimeout(r,1500));N.frame(.02);N.frame(.02)}""",[h,c,l])
            H.append(cv2.resize(cv2.imdecode(np.frombuffer(g.screenshot(),'u1'),1)[20:590,155:772],(520,480),interpolation=cv2.INTER_AREA))
        cv2.imwrite(f'map/{n}.webp',np.hstack(H),[cv2.IMWRITE_WEBP_QUALITY,80])
    b.close()
