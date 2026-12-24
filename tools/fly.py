"""The short films behind the airplane window, taken from the game itself: python3 tools/fly.py [1 2 3 4] -> map/fly1.mp4, map/fly1.jpg ... Run again when the city or a flight (src/flight.js) changes."""
import http.server,threading,functools,os,subprocess,tempfile,sys
from playwright.sync_api import sync_playwright
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start();FPS,S=20,13
# only the part of the picture that the window shows: 436 x 720 out of 660 x 1092
for n in sys.argv[1:] or '1234':
    d=tempfile.mkdtemp()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':436,'height':720},device_scale_factor=1.5).new_page();g.set_default_timeout(300000)
        g.add_init_script("localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test-let{n}');g.wait_for_function('window.NS')
        g.evaluate("()=>{document.querySelector('#title').style.visibility='hidden';for(let i=0;i<6;i++)NS.frame(.05);const c=NS.cam;c.aspect=660/1092;c.setViewOffset(660,1092,112,54,436,720);c.updateProjectionMatrix();NS.frame(.05)}")
        for i in range(FPS*S): g.evaluate("(u)=>{NS.flight().at(u-1/20);NS.frame(1/20)}",i/FPS);g.screenshot(path=f'{d}/{i:04d}.jpg',type='jpeg',quality=95)
        b.close()
    o=f'{root}/map/fly{n}'
    subprocess.run(['ffmpeg','-y','-v','error','-framerate',str(FPS),'-i',d+'/%04d.jpg','-vf','scale=436:720:flags=area','-c:v','libx264','-preset','veryslow','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart','-an',o+'.mp4'],check=True)
    subprocess.run(['ffmpeg','-y','-v','error','-i',d+'/0000.jpg','-vf','scale=436:720:flags=area','-q:v','6',o+'.jpg'],check=True);print(n,os.path.getsize(o+'.mp4')//1024,'KB',flush=True)
