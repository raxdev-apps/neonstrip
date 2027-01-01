"""The names of the green house: python3 tools/smer.py <font Limelight 400, woff2, OFL (npm @fontsource/limelight)>. Writes map/smer.webp, 1024 x 512: SMERALDO above, RING SMERALDO below. Names are our own."""
import sys,base64,cv2
from playwright.sync_api import sync_playwright
f=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1024,'height':512});g.set_content(f'<style>@font-face{{font-family:A;src:url(data:font/woff2;base64,{f})}}*{{margin:0}}div{{height:256px;width:1024px;display:grid;place-items:center;font:172px/256px A;letter-spacing:6px;color:#fff;white-space:nowrap}}#b{{font-size:112px;letter-spacing:3px}}</style><div>SMERALDO</div><div id="b">RING&nbsp;SMERALDO</div>');g.wait_for_timeout(500);g.screenshot(path='/tmp/smer.png',omit_background=True);b.close()
cv2.imwrite('map/smer.webp',cv2.imread('/tmp/smer.png',cv2.IMREAD_UNCHANGED),[cv2.IMWRITE_WEBP_QUALITY,90])
