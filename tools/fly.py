"""The film behind the airplane window, taken from the game itself with tools/film/cine.mjs: python3 tools/fly.py [work folder] -> map/fly.mp4, map/fly.jpg.
About an hour of work; pictures that are already in the work folder are not taken again. Run again when the city changes much.
The landing, one film from the window to just above the street: python3 tools/fly.py land p|w [work folder] -> map/land-p0..2.mp4 (upright screens), map/land-w0..2.mp4 (wide ones). The way is in src/way.js."""
import http.server,threading,functools,os,subprocess,sys,base64,time
import numpy as np,cv2
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,here+'/film');root=os.environ.get('FLYROOT',here+'/..');d=sys.argv[1] if len(sys.argv)>1 and sys.argv[1]!='land' else '/tmp/film';os.makedirs(d,exist_ok=True);http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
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
    f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryslow','-crf',str(crf),'-maxrate','4200k','-bufsize','6000k','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','-g','96','-movflags','+faststart','-an',o+'.mp4'],stdin=subprocess.PIPE)
    seq=[(i,0) for i in range(LONG)]+[(LONG+j,(j+1)/MIST) for j in range(MIST)]+[(j-PRE,1-(j+1)/(PRE+1)) for j in range(PRE)]
    for n,(i,m) in enumerate(seq):
        p=rd(i)
        if m>0:
            q=n-LONG;x=int(20+q*13);y=int(60+q*3);c=cv2.resize(no[y:y+600,x:x+364],(W,H),interpolation=cv2.INTER_CUBIC);a=np.clip((c+m*1.9-1.25)/.5,0,1)*min(1,m*3);a=(a*a*(3-2*a))[...,None];col=np.array([92,52,74],np.float32)*(.62+.62*c[...,None]);p=np.clip(p*(1-a)+col*a,0,255).astype(np.uint8)
        p=cv2.cvtColor(cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB);f.stdin.write(p.tobytes())
        if n==0: cv2.imwrite(o+'.jpg',cv2.cvtColor(p,cv2.COLOR_RGB2BGR),[1,80])
    f.stdin.close();f.wait();print(os.path.getsize(o+'.mp4')//1024,'KB')
LF,LN={'p':(800,1320,.6619,720),'w':(1560,720,.5549,1280)},5 # picture, half height of the lens over the street, width of the film; samples
def land(kind,d):
    os.makedirs(d,exist_ok=True);W,H,end,w=LF[kind];js=d+'/cine.js';subprocess.run(['npx','esbuild',here+'/film/cine.mjs','--bundle','--format=iife','--global-name=CINE','--outfile='+js,'--log-level=error'],check=True,cwd=here+'/..')
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H}).new_page();g.set_default_timeout(600000)
        g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test-let');g.wait_for_function('window.NS');g.add_script_tag(path=js);g.evaluate('()=>CINE.init()');g.evaluate('([w,h])=>CINE.wide(w,h)',[W,H]);t=time.time()
        for B in (2,1,0):
            n=round(g.evaluate('(b)=>CINE.long(b)',B)*30)+1;todo=[i for i in range(n) if not os.path.exists(f'{d}/{B}-{i:03d}.jpg')]
            if todo: g.evaluate("([b,i,e])=>{for(let k=6;k;k--)CINE.land(b,(i-k)/30,1,e)}",[B,todo[0],end])
            for i in todo:
                a=g.evaluate("([b,i,n,e])=>CINE.land(b,i/30,n,e)",[B,i,LN,end]);open(f'{d}/{B}-{i:03d}.tmp','wb').write(base64.b64decode(a.split(',')[1]));os.replace(f'{d}/{B}-{i:03d}.tmp',f'{d}/{B}-{i:03d}.jpg')
                if i%20==0: print(kind,B,i,n,round(time.time()-t),'s',flush=True)
            looks=[g.evaluate('([b,t])=>CINE.look(b,t)',[B,i/30]) for i in range(n)];landcut(kind,B,d,looks,here+f'/../map/land-{kind}{B}.mp4')
        b.close()
def landcut(kind,B,d,looks,o,crf=24):
    from grade import grade
    W,H,_,w=LF[kind];h=int(round(w*H/W/2)*2);f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r','30','-i','-','-c:v','libx264','-preset','veryslow','-crf',str(crf),'-maxrate','5000k','-bufsize','5000k','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','-bf','0','-g','200','-movflags','+faststart','-an',o],stdin=subprocess.PIPE)
    for i,k in enumerate(looks):
        a=cv2.imread(f'{d}/{B}-{i:03d}.jpg');p=(grade(a)*k+a.astype('f4')*(1-k)).clip(0,255).astype('u1') if k>0 else a;f.stdin.write(cv2.cvtColor(cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB).tobytes())
    f.stdin.close();f.wait();print(o,os.path.getsize(o)//1024,'KB',flush=True)
if __name__=='__main__' and 'land' in sys.argv[1:2]: land(sys.argv[2],sys.argv[3] if len(sys.argv)>3 else '/tmp/land_'+sys.argv[2])
elif __name__=='__main__': take();cut(here+'/../map/fly')
