"""Old against new, shot by shot: python3 tools/compare.py <root folder> <quality>"""
import http.server,threading,functools,sys,statistics as st
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
root=sys.argv[1];q=sys.argv[2]
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':384,'height':707});g.on('pageerror',lambda e:print('ERR',e))
    g.add_init_script("localStorage.setItem('neonstrip.q',JSON.stringify('%s'))"%q);g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('window.NS',timeout=240000)
    r=g.evaluate("""()=>{const n=NS,gl=n.R.getContext(),px=new Uint8Array(4),out=[];document.querySelector('#title').hidden=true;n.state.flow=false;window.requestAnimationFrame=()=>0;
     const S=[[21.5,-30,3,150,40,40,-80],[21.5,26,2,-40,-90,45,40],[17.5,28,3,-190,0,30,120],[12.5,-20,60,260,60,20,-60],[21.5,10,7.6,-240,20,25,60],[17.5,30,2.2,230,0,12,-100]];n.startShow();
     for(const s of S){n.state.hour=s[0];n.W.sky.set(s[0],true);const f=[],js=[],pr=[];for(let i=0;i<26;i++){n.hook(c=>{c.position.set(s[1],s[2],s[3]+i*.55);c.lookAt(s[4],s[5],s[6]);c.updateMatrixWorld()});const p0=n.R.info.programs.length,t=performance.now();n.frame(.05);const a=performance.now();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);f.push(performance.now()-t);js.push(a-t);pr.push(n.R.info.programs.length-p0)}
      const m=a=>a.slice(2).sort((x,y)=>x-y);const F=m(f),J=m(js);out.push({gpuMed:Math.round(F[12]),max:Math.round(F[23]),first:f.slice(0,3).map(Math.round),jsMed:+J[12].toFixed(1),jsMax:Math.round(J[23]),newProg:pr.reduce((a,b)=>a+b),tex:n.R.info.memory.textures,geo:n.R.info.memory.geometries})}return out}""")
    for x in r: print(x)
