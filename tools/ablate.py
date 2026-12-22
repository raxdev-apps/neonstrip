"""Which part of the picture costs the time: python3 tools/ablate.py <root> <shot numbers, e.g. 3,1> [quality]
Every variant is measured in turn, several rounds, so drift of the machine cancels out. Software renderer: only ratios count."""
import http.server,threading,functools,sys
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
root=sys.argv[1];shots=[int(x)-1 for x in sys.argv[2].split(',')];q=sys.argv[3] if len(sys.argv)>3 else 'high'
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':384,'height':707});g.on('pageerror',lambda e:print('ERR',e))
    g.add_init_script("localStorage.setItem('neonstrip.q',JSON.stringify('%s'))"%q);g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS',timeout=240000)
    r=g.evaluate("""(shots)=>{const n=NS,T=n.THREE,W=n.W,gl=n.R.getContext(),px=new Uint8Array(4),out={};document.querySelector('#title').hidden=true;n.state.flow=false;window.requestAnimationFrame=()=>0;
     const S=[[21.5,-30,3,150,40,40,-80],[21.5,26,2,-40,-90,45,40],[17.5,28,3,-190,0,30,120],[12.5,-20,60,260,60,20,-60],[21.5,10,7.6,-240,20,25,60],[17.5,30,2.2,230,0,12,-100]];
     const plain=new T.MeshLambertMaterial({color:0xb0a898}),all=[];n.scene.traverse(o=>{if(o.isMesh)all.push(o)});
     const by=k=>all.filter(o=>o.material.customProgramCacheKey&&o.material.customProgramCacheKey()==='lit'+k),hide=l=>()=>{const v=l.map(o=>[o,o.parent]);v.forEach(([o,q])=>q.remove(o));return()=>v.forEach(([o,q])=>q.add(o))},swap=l=>()=>{const v=l.map(o=>[o,o.material]);v.forEach(([o])=>o.material=plain);return()=>v.forEach(([o,m])=>o.material=m)};
     const V={full:()=>()=>{},'facade plain':swap(by('city')),'facade hidden':hide(by('city')),'people hidden':hide(W.crowd.P.sets),'cars hidden':hide(W.cars.sets),'road+walk+beds plain':swap([...by('road'),...by('walk'),...by('beds')]),'plants hidden':hide([...by('leaf'),...by('bush'),...by('trunk')]),'concrete+metal plain':swap([...by('conc'),...by('metal'),...by('stone')]),'shadow off':()=>{const a=n.R.shadowMap.enabled;let u=n.R.shadowMap;const d=Object.getOwnPropertyDescriptor(u,'needsUpdate');Object.defineProperty(u,'needsUpdate',{get:()=>false,set(){},configurable:true});return()=>Object.defineProperty(u,'needsUpdate',d)}};
     for(const i of shots){const s=S[i];n.state.hour=s[0];W.sky.set(s[0],true);n.hook(c=>{c.position.set(s[1],s[2],s[3]+5);c.lookAt(s[4],s[5],s[6]);c.updateMatrixWorld()});for(let k=0;k<6;k++)n.frame(.02);const R={};
      const go=()=>{const t=performance.now();n.frame(.001);n.frame(.001);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return (performance.now()-t)/2};
      for(let k=0;k<6;k++)for(const v in V){const un=V[v]();if(!k)go();go();(R[v]||=[]).push(go());R[v].tri=n.R.info.render.triangles;un()}
      out[i+1]=Object.fromEntries(Object.entries(R).map(([v,a])=>[v,[Math.round(a.slice().sort((x,y)=>x-y)[2]),(a.tri/1e6).toFixed(2)]]))}return out}""",shots)
    for k in r:
        f=r[k]['full'][0];print('shot',k)
        for v,(m,t) in r[k].items(): print(f'  {v:24s}{m:6d} ms {m-f:+5d}  {t} M tri')
    b.close()
