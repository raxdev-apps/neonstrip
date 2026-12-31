"""The film behind the airplane window, taken from the game itself with tools/film/cine.mjs: python3 tools/fly.py [work folder] -> map/fly.mp4, map/fly.jpg.
About an hour of work; pictures that are already in the work folder are not taken again. Run again when the city changes much."""
import http.server,threading,functools,os,subprocess,sys,base64,time
import numpy as np,cv2
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,here+'/film');root=os.environ.get('FLYROOT',here+'/..');d=sys.argv[1] if len(sys.argv)>1 else '/tmp/film';os.makedirs(d,exist_ok=True);http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
FPS,PRE,LONG,MIST,N=24,24,288,20,5 # pictures a second; one second before the start; the flight; how long the cloud takes; samples of a picture
def take():
    todo=[i for i in range(-PRE,LONG+MIST) if not os.path.exists(f'{d}/{i+PRE:04d}.jpg')]
    if not todo: return
    js=d+'/cine%d.js'%todo[0];subprocess.run(['npx','esbuild',here+'/film/cine.mjs','--bundle','--format=iife','--global-name=CINE','--outfile='+js,'--log-level=error'],check=True,cwd=here+'/..')
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':800,'height':1320}).new_page();g.set_default_timeout(600000)
        g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test-let');g.wait_for_function('window.NS');g.add_script_tag(path=js);print(g.evaluate('()=>CINE.init()'),flush=True)
        g.evaluate("(u)=>{for(let i=0;i<4;i++)CINE.shot(u,1)}",todo[0]/FPS);t=time.time()
        for k,i in enumerate(todo):
            a=g.evaluate("([u,n])=>CINE.shot(u,n)",[i/FPS,N]);open(f'{d}/{i+PRE:04d}.tmp','wb').write(base64.b64decode(a.split(',')[1]));os.replace(f'{d}/{i+PRE:04d}.tmp',f'{d}/{i+PRE:04d}.jpg')
            if k%24==0: print(i,round(time.time()-t),'s',flush=True)
        b.close()
def cut(o,w=720,crf=25):
    from grade import grade
    """the film ends in a thin cloud and comes out of it where it begins, so it can go round and round"""
    rd=lambda i:grade(cv2.imread(f'{d}/{i+PRE:04d}.jpg'));H,W=rd(0).shape[:2];rng=np.random.default_rng(4);no=np.zeros((900,1400),np.float32)
    for k,a in((5,1.),(11,.55),(24,.3),(60,.14)): no+=a*cv2.resize(rng.random((k,k*2),dtype=np.float32),(1400,900),interpolation=cv2.INTER_CUBIC)
    no=cv2.normalize(cv2.GaussianBlur(no,(0,0),6),None,0,1,cv2.NORM_MINMAX);h=int(round(w*H/W/2)*2)
    f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryslow','-crf',str(crf),'-maxrate','4200k','-bufsize','6000k','-pix_fmt','yuv420p','-g','96','-movflags','+faststart','-an',o+'.mp4'],stdin=subprocess.PIPE)
    seq=[(i,0) for i in range(LONG)]+[(LONG+j,(j+1)/MIST) for j in range(MIST)]+[(j-PRE,1-(j+1)/(PRE+1)) for j in range(PRE)]
    for n,(i,m) in enumerate(seq):
        p=rd(i)
        if m>0:
            q=n-LONG;x=int(20+q*13);y=int(60+q*3);c=cv2.resize(no[y:y+600,x:x+364],(W,H),interpolation=cv2.INTER_CUBIC);a=np.clip((c+m*1.9-1.25)/.5,0,1)*min(1,m*3);a=(a*a*(3-2*a))[...,None];col=np.array([92,52,74],np.float32)*(.62+.62*c[...,None]);p=np.clip(p*(1-a)+col*a,0,255).astype(np.uint8)
        p=cv2.cvtColor(cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB);f.stdin.write(p.tobytes())
        if n==0: cv2.imwrite(o+'.jpg',cv2.cvtColor(p,cv2.COLOR_RGB2BGR),[1,80])
    f.stdin.close();f.wait();print(os.path.getsize(o+'.mp4')//1024,'KB')
if __name__=='__main__': take();cut(here+'/../map/fly')
