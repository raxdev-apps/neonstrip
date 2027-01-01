"""The game cards for the shop on Fremont: python3 tools/cards.py <clone of raxdevlab.com> <folder with the leather pictures>. Writes map/cards.webp (4 x 2 cells of 350 x 400, the eighth is the back) and src/cards.json.
Only cards that are locked on the portal; the same list as in tools/ads.py."""
import sys,base64,json,glob,os,cv2
from playwright.sync_api import sync_playwright
R=sys.argv[1];L=sys.argv[2];I=['rxhq','game11v1','skitriglave','ratescape','casino-tycoon','avtoplac','animata'];COST={'game11v1':150,'skitriglave':300,'ratescape':500,'avtoplac':800,'animata':1200,'rxhq':1800,'casino-tycoon':2500}
D={}
def walk(o):
    if isinstance(o,dict):
        if o.get('id') in I and 'tagline' in o: D.setdefault(o['id'],o)
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
walk(json.load(open(f'{R}/p/data.json')))
json.dump([{'id':i,'n':D[i]['name'],'u':D[i]['path'] if D[i]['path'].startswith('http') else 'https://raxdevlab.com'+D[i]['path'],'c':D[i].get('accent','#46C98B'),'cost':COST[i],'sl':D[i]['tagline']['sl'],'en':D[i]['tagline']['en'],'dsl':D[i]['desc']['sl'],'den':D[i]['desc']['en']} for i in I],open('src/cards.json','w'),ensure_ascii=False,indent=0)
b=lambda p,t:f'data:{t};base64,'+base64.b64encode(open(p,'rb').read()).decode()
f=lambda n:b('fonts/'+n,'font/woff2');face=''.join(f"@font-face{{font-family:F;font-weight:{n.split('-')[-2]};src:url({f(n)});unicode-range:{'U+100-24F' if 'ext' in n else 'U+0-FF'}}}" for n in map(os.path.basename,glob.glob('fonts/figtree*')))
H=''.join(f'<div><img src="{b(f"{R}/img/pk/{i}.webp","image/webp")}"><b style="font-size:{26 if len(D[i]["name"])<12 else 23}px">{D[i]["name"]}</b></div>' for i in I)
H+=f'<div class="k"><svg viewBox="0 0 340 391" width="340" height="391"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d4a35"/><stop offset="1" stop-color="#0b2118"/></linearGradient></defs><path d="M10 3H276L337 62V381Q337 388 330 388H10Q3 388 3 381V10Q3 3 10 3z" fill="url(#g)" stroke="#3aa869" stroke-width="5"/><path d="M17 12H270L328 68V379H17z" fill="none" stroke="#5fe39a" stroke-width="2.4" stroke-dasharray="9 6"/></svg><img src="{b(L+"/rx-temno-ozadje.png","image/png")}"></div>'
with sync_playwright() as p:
    B=p.chromium.launch();g=B.new_page(viewport={'width':1400,'height':800});g.set_content(f'<style>{face}*{{margin:0}}body{{display:grid;grid-template-columns:repeat(4,350px);grid-auto-rows:400px;font-family:F;color:#fff;background:transparent}}div{{position:relative}}div>img,svg{{position:absolute;left:5px;top:4px}}b{{position:absolute;left:89px;top:300px;line-height:1;transform:translateY(-50%);font-weight:700;letter-spacing:-.01em}}.k>img{{left:75px;top:104px;width:190px;height:190px}}.k svg{{transform:scaleX(-1)}}</style>{H}');g.wait_for_timeout(600);g.screenshot(path='/tmp/cards.png',omit_background=True);B.close()
cv2.imwrite('map/cards.webp',cv2.imread('/tmp/cards.png',cv2.IMREAD_UNCHANGED),[cv2.IMWRITE_WEBP_QUALITY,86])
