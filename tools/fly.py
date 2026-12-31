"""The film behind the airplane window, taken from the game itself with tools/film/cine.mjs: python3 tools/fly.py [work folder] -> map/fly.mp4, map/hold.mp4, map/fly.jpg.
About an hour of work; pictures that are already in the work folder are not taken again. Run again when the city changes much.
The landing, one film from the window to the pavement: python3 tools/fly.py land p|w [work folder] -> map/land-p0..2.mp4 and land-p.json (upright screens), the same with w (wide ones). The way is in src/way.js."""
import http.server,threading,functools,os,subprocess,sys,base64,time
import numpy as np,cv2
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,here+'/film');root=os.environ.get('FLYROOT',here+'/..');d=sys.argv[1] if len(sys.argv)>1 and sys.argv[1]!='land' else '/tmp/film';os.makedirs(d,exist_ok=True);http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
FPS,PRE,REST,MIX,HOLD,N=24,24,298,19,192,5 # pictures a second; numbering starts at 24; picture from which the plane rests; pictures of the soft change; length of the round; samples
END=REST+MIX+HOLD
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
def serve():
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start();return s.server_port
def bundle(js): subprocess.run(['npx','esbuild',here+'/film/cine.mjs','--bundle','--format=iife','--global-name=CINE','--outfile='+js,'--log-level=error'],check=True,cwd=here+'/..')
def page(p,W,H,js):
    b=p.chromium.launch(args=ARGS);g=b.new_context(viewport={'width':W,'height':H}).new_page();g.set_default_timeout(600000)
    g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{serve()}/index.html#test-let');g.wait_for_function('window.NS');g.add_script_tag(path=js);print(g.evaluate('()=>CINE.init()'),flush=True);return b,g
def keep(f,a): open(f+'.tmp','wb').write(base64.b64decode(a.split(',')[1]));os.replace(f+'.tmp',f+'.jpg')
def take():
    todo=[i for i in range(0,END) if not os.path.exists(f'{d}/{i+PRE:04d}.jpg')]
    if not todo: return
    js=d+'/cine%d.js'%todo[0];bundle(js)
    with sync_playwright() as p:
        b,g=page(p,800,1320,js);g.evaluate("(u)=>{for(let i=0;i<4;i++)CINE.shot(u,1)}",todo[0]/FPS);t=time.time()
        for k,i in enumerate(todo):
            keep(f'{d}/{i+PRE:04d}',g.evaluate("([u,n])=>CINE.shot(u,n)",[i/FPS,N if i<REST else N-1]))
            if k%24==0: print(i,END,round(time.time()-t),'s',flush=True)
        b.close()
X264=['-c:v','libx264','-preset','veryslow','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','iec61966-2-1','-vf','scale=out_color_matrix=bt709','-movflags','+faststart','-an']
def enc(o,w,h,fps,*a): return subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(fps),'-i','-',*X264,*a,o],stdin=subprocess.PIPE)
def put(f,p,w,h):
    if p.shape[1]!=w: p=cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA if p.shape[1]>w else cv2.INTER_CUBIC)
    f.stdin.write(cv2.cvtColor(p,cv2.COLOR_BGR2RGB).tobytes())
def cut(o,w=720,crf=25):
    """fly.mp4: in over the Strip until the plane rests; hold.mp4: from there on, round and round without a seam: the camera stands still, only lights, water and cars melt back into the beginning"""
    from grade import grade
    rd=lambda i:grade(cv2.imread(f'{d}/{i+PRE:04d}.jpg'));H,W=rd(0).shape[:2];h=int(round(w*H/W/2)*2);A=['-crf',str(crf),'-maxrate','4200k','-bufsize','6000k','-g','96']
    f=enc(o+'fly.mp4',w,h,FPS,*A)
    for i in range(REST+MIX): put(f,rd(i),w,h)
    f.stdin.close();f.wait();cv2.imwrite(o+'fly.jpg',cv2.resize(rd(0),(w,h),interpolation=cv2.INTER_AREA),[1,80]);f=enc(o+'hold.mp4',w,h,FPS,*A)
    for j in range(HOLD):
        p=rd(REST+MIX+j);k=(j-HOLD+MIX+1)/(MIX+1)
        if k>0: k=k*k*(3-2*k);p=(p*(1-k)+rd(REST+MIX+j-HOLD).astype('f4')*k).clip(0,255).astype('u1')
        put(f,p,w,h)
    f.stdin.close();f.wait();print(*[os.path.getsize(o+n)//1024 for n in('fly.mp4','hold.mp4')],'KB')
"""The landing: a head for each of the three beginnings and one tail for all, in finer pictures because the living city follows it. Pictures: <b>-<nr>.jpg, T-<nr>.jpg; land-<kind>.json is the city at the last moment."""
LF,LN,JOIN={'p':((800,1320),(1080,1782),.6619),'w':((1560,720),(1920,886),.5549)},5,8 # size of the head and the tail, half height of the lens over the street; samples; pictures of the join
def land(kind,d):
    import json
    os.makedirs(d,exist_ok=True);(W,H),(W2,H2),e=LF[kind];js=d+'/cine.js';bundle(js)
    with sync_playwright() as p:
        b,g=page(p,W2,H2,js);t=time.time();h=[round(g.evaluate('(b)=>CINE.head(b)',B)*30) for B in range(3)];n=round(g.evaluate('()=>CINE.glide')*30);last=round(g.evaluate('()=>CINE.long(1)')*30)-h[1]+1
        if not os.path.exists(d+'/land.json'):
            g.evaluate('([w,h])=>CINE.wide(w,h)',[W2,H2]);g.evaluate("([t,e])=>{for(let k=40;k;k--)CINE.land(1,t-k/30,1,e)}",[h[1]/30,e])
            for i in range(last):
                keep(f'{d}/T-{i:03d}',g.evaluate("([t,n,e])=>CINE.land(1,t,n,e)",[(h[1]+i)/30,LN+1,e]))
                if i==n: s=g.evaluate('(t)=>CINE.snap(1,t)',(h[1]+i)/30)
                if i%15==0: print(kind,'tail',i,last,round(time.time()-t),'s',flush=True)
            c=lambda v:{k:c(x) for k,x in v.items() if x is not None} if isinstance(v,dict) else [c(x) for x in v] if isinstance(v,list) else v;json.dump(c(s),open(d+'/land.json','w'),separators=(',',':'))
        b.close();b,g=page(p,W,H,js);g.evaluate('([w,h])=>CINE.wide(w,h)',[W,H])
        for B in (1,2,0):
            todo=[i for i in range(h[B]+JOIN) if not os.path.exists(f'{d}/{B}-{i:03d}.jpg')]
            if todo: g.evaluate("([b,i,e])=>{for(let k=6;k;k--)CINE.land(b,(i-k)/30,1,e)}",[B,todo[0],e])
            for i in todo:
                keep(f'{d}/{B}-{i:03d}',g.evaluate("([b,t,n,e])=>CINE.land(b,t,n,e)",[B,i/30,LN,e]))
                if i%15==0: print(kind,B,i,round(time.time()-t),'s',flush=True)
        look=[g.evaluate('(t)=>CINE.look(1,t)',(h[1]+i)/30) for i in range(last)];b.close()
    open(here+f'/../map/land-{kind}.json','w').write(open(d+'/land.json').read());landcut(kind,d,h,last,look)
def landcut(kind,d,h,last,look,crf=30):
    from grade import grade
    W,H=LF[kind][1]
    def rd(n,k):
        a=cv2.imread(f'{d}/{n}.jpg');a=(grade(a)*k+a.astype('f4')*(1-k)).clip(0,255) if k>0 else a.astype('f4')
        return a if a.shape[1]==W else cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC).clip(0,255)
    tail=[rd(f'T-{i:03d}',look[i]) if i<JOIN else None for i in range(last)]
    for B in range(3):
        o=here+f'/../map/land-{kind}{B}.mp4';f=enc(o,W,H,30,'-crf',str(crf),'-maxrate','7000k','-bufsize','7000k','-bf','0','-g','200','-x264-params',f'zones={h[B]+last-20},{h[B]+last-1},crf=23') # the still end is kept sharp
        for i in range(h[B]+last):
            j=i-h[B]
            if j<0: p=rd(f'{B}-{i:03d}',1)
            elif j<JOIN: k=(j+1)/(JOIN+1);p=rd(f'{B}-{i:03d}',look[j])*(1-k)+tail[j]*k
            else: p=rd(f'T-{j:03d}',look[j])
            put(f,p.astype('u1'),W,H)
        f.stdin.close();f.wait();print(o,os.path.getsize(o)//1024,'KB',flush=True)
if __name__=='__main__' and 'land' in sys.argv[1:2]: land(sys.argv[2],sys.argv[3] if len(sys.argv)>3 else '/tmp/land_'+sys.argv[2])
elif __name__=='__main__': take();cut(here+'/../map/')
