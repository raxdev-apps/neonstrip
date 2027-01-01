"""The names of the house Imperator: python3 tools/imper.py <font Cinzel 700, woff2, OFL (npm @fontsource/cinzel)>. Writes map/imper.webp, 1024 x 512: IMPERATOR above, VIA FORTUNA below. Names are our own."""
import sys,base64,cv2
from playwright.sync_api import sync_playwright
f=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1024,'height':512});g.set_content(f'<style>@font-face{{font-family:A;src:url(data:font/woff2;base64,{f})}}*{{margin:0}}div{{height:256px;width:1024px;display:grid;place-items:center;font:138px/256px A;letter-spacing:6px;color:#fff;white-space:nowrap}}#b{{font-size:118px}}</style><div>IMPERATOR</div><div id="b">VIA&nbsp;FORTUNA</div>');g.wait_for_timeout(500);g.screenshot(path='/tmp/imper.png',omit_background=True);b.close()
cv2.imwrite('map/imper.webp',cv2.imread('/tmp/imper.png',cv2.IMREAD_UNCHANGED),[cv2.IMWRITE_WEBP_QUALITY,90])
