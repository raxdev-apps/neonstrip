"""The name of the house by the lake: python3 tools/lago.py <font Cinzel 600, woff2, OFL (npm @fontsource/cinzel)> <font Cormorant Garamond 600 italic, woff2, OFL>. Writes map/lago.webp, 1024 x 512: LAGO GRANDE above, Salon Lago below. Names are our own."""
import sys,base64,cv2
from playwright.sync_api import sync_playwright
f=[base64.b64encode(open(a,'rb').read()).decode() for a in sys.argv[1:3]]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1024,'height':512});g.set_content(f'<style>@font-face{{font-family:A;src:url(data:font/woff2;base64,{f[0]})}}@font-face{{font-family:B;src:url(data:font/woff2;base64,{f[1]})}}*{{margin:0}}div{{height:256px;width:1024px;display:grid;place-items:center;font:122px/256px A;letter-spacing:4px;color:#fff;-webkit-text-stroke:2px #fff;white-space:nowrap}}#b{{font:190px/240px B;letter-spacing:0}}</style><div>LAGO&nbsp;GRANDE</div><div id="b">Salon&nbsp;Lago</div>');g.wait_for_timeout(500);g.screenshot(path='/tmp/lago.png',omit_background=True);b.close()
cv2.imwrite('map/lago.webp',cv2.imread('/tmp/lago.png',cv2.IMREAD_UNCHANGED),[cv2.IMWRITE_WEBP_QUALITY,90])
