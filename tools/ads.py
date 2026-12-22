"""The adverts on the orb: python3 tools/ads.py <clone of raxdev-apps.github.io>. Writes map/ads.webp, 4 x 2 pictures of 512 x 512."""
import sys,base64,cv2,numpy as np
from playwright.sync_api import sync_playwright
R=sys.argv[1];b=lambda p,t:f'data:{t};base64,'+base64.b64encode(open(p,'rb').read()).decode()
A=[(None,'RAXDEV','Igre in aplikacije','#ff7a2f','#7a1450'),('casino-tycoon','Casino Tycoon','Zgradi svoj casino','#b3122e','#2a0620'),('avtoplac','Avtoplac','Kupi. Popravi. Prodaj.','#ff8a2a','#5a1a5e'),('sproxi','Sproxi','Raste s teboj','#7fd05a','#1c6a3a'),('looloot','LooLoot','Služi na stranišču','#14a562','#06402c'),('rakagame','RAKAGAME','Štiri 3D igre','#d99a2e','#3a1c06'),('life-path','Life Path','Tvoja pot do svobode','#ff7d55','#5c1c3a'),('chefdice','ChefDice','Vrzi kocki in skuhaj','#ffc414','#c23a12')]
f=lambda n:b('fonts/'+n,'font/woff2');import glob,os
fig=[os.path.basename(x) for x in glob.glob('fonts/figtree*')];print(fig)
face=''.join(f"@font-face{{font-family:F;font-weight:{n.split('-')[-2]};src:url({f(n)});unicode-range:{'U+100-24F' if 'ext' in n else 'U+0-FF'}}}" for n in fig )
H=''.join(f'''<div style="background:radial-gradient(circle at 50% 38%,{c},{d} 78%)">{f'<img src="{b(f"{R}/assets/icons/apps/{i}.png","image/png")}">' if i else f'<img src="{b(R+"/assets/icons/rx.svg","image/svg+xml")}">'}<b style="font-size:{min(92,int((600 if n.isupper() else 760)/len(n)))}px">{n}</b><i>{t}</i></div>''' for i,n,t,c,d in A)
with sync_playwright() as p:
    B=p.chromium.launch();g=B.new_page(viewport={'width':2048,'height':1024});g.set_content(f'<style>{face}*{{margin:0;box-sizing:border-box}}body{{display:grid;grid-template-columns:repeat(4,512px);grid-auto-rows:512px;font-family:F,sans-serif;color:#fff;text-align:center}}div{{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:hidden}}img{{width:256px;height:256px;border-radius:56px;object-fit:cover;box-shadow:0 14px 40px #0006}}b{{font-weight:700;line-height:1.1;text-shadow:0 4px 18px #0007;white-space:nowrap}}i{{font-style:normal;font-weight:600;font-size:38px;opacity:.95}}</style>{H}');g.wait_for_timeout(500);g.screenshot(path='/tmp/ads.png');B.close()
im=cv2.imread('/tmp/ads.png');cv2.imwrite('map/ads.webp',im,[cv2.IMWRITE_WEBP_QUALITY,82])
