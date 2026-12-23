"""The short film behind the airplane window, taken from the game itself: python3 tools/fly.py -> map/fly.mp4 and map/fly.jpg. Run again when the city changes."""
import http.server,threading,functools,os,subprocess,tempfile
from playwright.sync_api import sync_playwright
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start();d=tempfile.mkdtemp();F,S=20,16
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':660,'height':1092}).new_page();g.set_default_timeout(300000)
    g.add_init_script("localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test-letalo');g.wait_for_function('window.NS')
    g.evaluate("()=>{document.querySelector('#title').style.visibility='hidden';for(let i=0;i<20;i++)NS.frame(.05)}")
    for i in range(F*S):
        g.evaluate("(u)=>{NS.flight().at(u-1/20);NS.frame(1/20)}",i/F);g.screenshot(path=f'{d}/{i:04d}.jpg',type='jpeg',quality=95,clip={'x':112,'y':54,'width':436,'height':720})
    b.close()
subprocess.run(['ffmpeg','-y','-v','error','-framerate',str(F),'-i',d+'/%04d.jpg','-c:v','libx264','-preset','veryslow','-crf','27','-pix_fmt','yuv420p','-movflags','+faststart','-an',root+'/map/fly.mp4'],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i',d+'/0000.jpg','-q:v','6',root+'/map/fly.jpg'],check=True);print(os.path.getsize(root+'/map/fly.mp4')//1024,'KB',os.path.getsize(root+'/map/fly.jpg')//1024,'KB')
