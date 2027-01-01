"""The two signatures of the bronze houses: python3 tools/grand.py <font file Mrs Saint Delafield, woff2, licence OFL (npm @fontsource/mrs-saint-delafield)>. Writes map/grand.webp, 1024 x 512: Solenne above, Da Capo below. Names are our own."""
import sys,base64,cv2
from playwright.sync_api import sync_playwright
f=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1024,'height':512});g.set_content(f'<style>@font-face{{font-family:S;src:url(data:font/woff2;base64,{f})}}*{{margin:0}}div{{height:256px;width:1024px;display:grid;place-items:center;font:210px/256px S;color:#fff;-webkit-text-stroke:5px #fff;white-space:nowrap;padding-bottom:0}}#b{{font-size:196px;line-height:225px}}</style><div>Solenne</div><div id="b">Da&nbsp;Capo</div>');g.wait_for_timeout(500);g.screenshot(path='/tmp/grand.png',omit_background=True);b.close()
cv2.imwrite('map/grand.webp',cv2.imread('/tmp/grand.png',cv2.IMREAD_UNCHANGED),[cv2.IMWRITE_WEBP_QUALITY,90])
