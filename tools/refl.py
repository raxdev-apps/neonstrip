"""What the cars mirror: both sides of the Strip, taken from the middle of the road straight across, metre by metre, by day and by night -> map/refl_n.webp, map/refl_d.webp.
Run again when the houses along the Strip change: python3 tools/refl.py [work folder]
A column is 6656/4096 m of the road (z from -3040), upper half the east side, lower half the west side; a row is the slope t=height/D in v=sqrt((t+.1)/2.7) with D=30 m. Colour is sqrt(light/8), alpha says house or sky."""
import sys,http.server,threading,functools,os,json,time
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');d=sys.argv[1] if len(sys.argv)>1 else '/tmp/refl';os.makedirs(d,exist_ok=True)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
Z0,LEN,COL,D,ROW=-3040,6656,4096,30,64;STEP=4;N=LEN//STEP;PX,PY=10,432 # one picture is 4 m of road
TAKE="""async([z0,n,hour,PX,PY,D,STEP])=>{const N=NS,W=N.W,R=N.R,me=N.state.me,AX=N.AX,ax=(z)=>AX(z);N.state.hour=hour;W.cars.none=1;W.cars.cars.forEach(c=>{c.alive=false;c.x=c.z=1e5});W.cars.parked.length=0;
 const m=z0+n*STEP/2,[mx]=ax(m);await N.aimed(mx,m);Object.assign(me,{x:mx,z:m,y:0});W.sky.set(hour,true);
 const RT=window.RT_||(window.RT_=N.target(PX,PY)),out=[];
 for(const side of [1,-1]){for(let i=0;i<n;i++){const z=z0+(i+.5)*STEP,[x,s]=ax(z),l=Math.hypot(1,s),nx=side/l,nz=-s*side/l;
  const c=N.cam;N.hook(q=>{q.position.set(x,1.2,z);q.fov=100;q.aspect=1;q.near=11;q.far=6000;q.updateProjectionMatrix();q.lookAt(x+nx,1.2+.9,z+nz);q.updateMatrixWorld()});if(i%6===0)N.frame(.001);
  c.position.set(x,1.2,z);c.up.set(0,1,0);c.lookAt(x+nx*10,1.2,z+nz*10);c.updateMatrixWorld();const w=STEP/2/D*11;c.near=11;c.projectionMatrix.makePerspective(-w,w,2.6*11,-.1*11,11,6000,c.coordinateSystem);c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  const hid=[W.sky.mesh,...(W.sky.far||[])];W.crowd.hide&&W.crowd.hide(1);const v=hid.map(o=>o&&o.visible);hid.forEach(o=>o&&(o.visible=false));const bg=N.scene.background;N.scene.background=null;R.setRenderTarget(RT);R.setClearColor(0,0);R.clear();const tm=R.toneMapping;R.toneMapping=0;R.render(N.scene,c);R.toneMapping=tm;const a=new Float32Array(PX*PY*4);R.readRenderTargetPixels(RT,0,0,PX,PY,a);R.setRenderTarget(null);N.scene.background=bg;hid.forEach((o,k)=>o&&(o.visible=v[k]));
  const u=new Uint16Array(PX*PY*4);for(let k=0;k<a.length;k++)u[k]=k%4===3?Math.min(1,Math.max(0,a[k]))*65535:Math.sqrt(Math.min(8,Math.max(0,a[k]))/8)*65535;let s_='';const b=new Uint8Array(u.buffer);for(let k=0;k<b.length;k+=32768)s_+=String.fromCharCode(...b.subarray(k,k+32768));out.push(btoa(s_))}}
 N.hook(null);return out}"""
def take(hours):
    import base64
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':320,'height':200});g.set_default_timeout(600000);g.on('pageerror',lambda e:print('ERR',str(e)[:600]))
        g.add_init_script("HTMLMediaElement.prototype.play=()=>Promise.reject();localStorage.setItem('neonstrip.q','\"high\"')");g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS');t=time.time()
        for h,nm in hours:
            for k in range(0,N,16):
                f=f'{d}/{nm}{k:04d}.npy'
                if os.path.exists(f): continue
                o=g.evaluate(TAKE,[Z0+k*STEP,16,h,PX,PY,D,STEP]);np.save(f,np.stack([np.frombuffer(base64.b64decode(x),'<u2').reshape(PY,PX,4) for x in o]).reshape(2,16,PY,PX,4));print(nm,k,N,round(time.time()-t),'s',flush=True)
        b.close()
def pack(nm):
    A=np.concatenate([np.load(f'{d}/{nm}{k:04d}.npy') for k in range(0,N,16)],1).astype('f4')/65535 # side,pic,row(bottom up),px
    A[...,:3]=A[...,:3]**2*8 # light
    out=[]
    for s in range(2):
        a=A[s];a=a if s==0 else a[:,:,::-1] # looking west, +z is on the left
        S=np.concatenate(list(a),1) # row, along z, 4
        W=S.shape[1];rows=[]
        for r in range(ROW):
            v0,v1=r/ROW,(r+1)/ROW;y0,y1=v0*v0*PY,v1*v1*PY;i0,i1=int(y0),max(int(y0)+1,int(np.ceil(y1)));rows.append(S[i0:min(PY,i1)].mean(0))
        R=np.stack(rows);x=np.linspace(0,W,COL+1);C=np.concatenate([np.zeros((ROW,1,4)),np.cumsum(R,1)],1);R=np.stack([(np.stack([np.interp(x[1:],np.arange(W+1),C[r,:,c])-np.interp(x[:-1],np.arange(W+1),C[r,:,c]) for c in range(4)],-1))/(W/COL) for r in range(ROW)]);out.append(R)
    I=np.concatenate(out[::1],0) # row 0 at the bottom of the lower half ...
    al=np.clip(I[...,3:],0,1);rgb=np.sqrt(np.clip(I[...,:3]/8,0,1));P=(np.concatenate([rgb,al],-1)*255+.5).astype('u1')
    Image.fromarray(P,'RGBA').save(os.path.join(root,f'map/refl_{nm}.webp'),quality=86,method=6,exact=True);Image.fromarray(P[...,:3]).save(f'{d}/{nm}.png');print(nm,os.path.getsize(os.path.join(root,f'map/refl_{nm}.webp'))//1024,'KB')
if __name__=='__main__':
    take([(21.3,'n'),(13.0,'d')]);pack('n');pack('d')
