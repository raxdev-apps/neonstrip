"""The names of the guitar house: python3 tools/struna.py. Writes map/struna.webp, 1024 x 512: STRUNA above, STRUNA LIVE below, letters Tilt Neon (OFL, in fonts/). Names are our own."""
import base64,glob,cv2
from playwright.sync_api import sync_playwright
f=base64.b64encode(open([q for q in glob.glob('fonts/*') if 'tilt' in q.lower() and '-ext-' not in q][0],'rb').read()).decode()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1024,'height':512});g.set_content(f'<style>@font-face{{font-family:A;src:url(data:font/woff2;base64,{f})}}*{{margin:0}}div{{height:256px;width:1024px;display:grid;place-items:center;font:214px/256px A;letter-spacing:10px;color:#fff;white-space:nowrap}}#b{{font-size:150px;letter-spacing:5px}}</style><div>STRUNA</div><div id="b">STRUNA&nbsp;LIVE</div>');g.wait_for_timeout(600);g.screenshot(path='/tmp/struna.png',omit_background=True);b.close()
cv2.imwrite('map/struna.webp',cv2.imread('/tmp/struna.png',cv2.IMREAD_UNCHANGED),[cv2.IMWRITE_WEBP_QUALITY,90])
