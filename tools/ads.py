"""Adverts of our own games: python3 tools/ads.py <clone of raxdevlab.com> <folder with the leather pictures>.
Writes map/ads_sl.webp and map/ads_en.webp, 2048 x 2048: seven tall (270 x 512), seven square (384 x 384), seven wide (640 x 384).
Only cards that are locked on the portal are advertised; the list and the order is GAMES. Names, slogans and pictures come from the portal itself. src/rxlab.js, gmAd, reads the same places."""
import sys,base64,json,glob,os,cv2,numpy as np
from playwright.sync_api import sync_playwright
R,L=sys.argv[1:3]
# id: the cut of the key picture (1600 x 1000) for the tall and for the square one: left, top, width
GAMES={'rxhq':((790,100,810),(560,211,1040)),'game11v1':((800,60,800),(800,200,800)),'skitriglave':((780,40,820),(780,150,820)),'ratescape':((870,80,730),(870,330,730)),'casino-tycoon':((760,40,840),(700,80,900)),'avtoplac':((610,10,880),(480,84,1100)),'animata':((790,120,710),(790,120,810))}
D={}
def walk(o):
    if isinstance(o,dict):
        if o.get('id') in GAMES and 'tagline' in o: D.setdefault(o['id'],o)
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
walk(json.load(open(f'{R}/p/data.json')))
url=lambda im,t='.webp',q=92:'data:image/'+t[1:]+';base64,'+base64.b64encode(cv2.imencode(t,im,[cv2.IMWRITE_WEBP_QUALITY,q])[1].tobytes()).decode()
def clean(i,im):
    """RXHQ: the words in the sky are covered with the sky beside them"""
    if i=='avtoplac': # here the words are lifted off a smooth evening sky
        b=im[60:225,40:770];g=b.astype('f4').mean(2);m=((g-cv2.blur(g,(61,61))>14)|(g>150)).astype('u1');m[:,640:][80:]=0;m=cv2.dilate(m,np.ones((19,19),'u1'));o=im.copy();o[60:225,40:770]=cv2.inpaint(b,m*255,7,cv2.INPAINT_TELEA);return o
    if i!='rxhq': return im
    o=im.astype('f4');s=cv2.blur(o[:,800:900],(1,5)).mean(1,keepdims=True);yy,xx=np.mgrid[0:1000,0:1600];m=(np.clip((815-xx)/25,0,1)*np.clip((432-yy)/22,0,1))[...,None]*(xx>200)[...,None];return (o*(1-m)+s*m).clip(0,255).astype('u1')
e=cv2.imread(f'{L}/trak-kocke-sl.jpg');h=e.shape[0];p=e[h//5:h*4//5,20:520];p=np.concatenate([p,p[:,::-1]],1);p=np.concatenate([p,p[::-1]],0);p=cv2.resize(p,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);lea=url((p*.8).astype('u1'))
f=lambda n:'data:font/woff2;base64,'+base64.b64encode(open('fonts/'+n,'rb').read()).decode()
face=''.join(f"@font-face{{font-family:F;font-weight:{n.split('-')[-2]};src:url({f(n)});unicode-range:{'U+100-24F' if 'ext' in n else 'U+0-FF'}}}" for n in map(os.path.basename,glob.glob('fonts/figtree*')))
CSS=face+'''*{margin:0;box-sizing:border-box}body{width:2048px;height:2048px;position:relative;background:#000;font-family:F,sans-serif;color:#fff;overflow:hidden}
.a{position:absolute;overflow:hidden;background:url(LEA)}.a>.p{position:absolute;left:0;top:0;width:100%;object-fit:cover;-webkit-mask:linear-gradient(#000 84%,transparent)}
.t{position:absolute;left:0;right:0;text-align:center}.t b{display:block;font-weight:700;line-height:1;letter-spacing:-.01em;text-shadow:0 2px 6px #000b}.t i{display:block;font-style:normal;font-weight:600;line-height:1.16;text-wrap:balance;text-shadow:0 1px 4px #000}.t u{display:block;text-decoration:none;font-weight:700;letter-spacing:.02em}.t u s{text-decoration:none;color:#5fe39a}
.l{position:absolute;left:0;right:0;height:3px;background:repeating-linear-gradient(90deg,var(--c) 0 11px,transparent 11px 17px);filter:drop-shadow(0 0 3px var(--c))}'''.replace('LEA',lea)
def page(l):
    H=''
    for n,(i,(ct,cs)) in enumerate(GAMES.items()):
        k=cv2.imread(f'{R}/assets/products/{i}/keyart-{l}.webp');c=clean(i,k);d=D[i];tag=d['tagline'][l];nm=d['name'];ic=f'{R}/assets/icons/apps/{i}.png';ic='data:image/png;base64,'+base64.b64encode(open(ic,'rb').read()).decode();ac=d.get('accent','#46C98B')
        def cut(b,w,h): x,y,q=b;g=round(q*h/w);assert y+g<=1000 and x+q<=1600,(i,b,g);return url(c[y:y+g,x:x+q])
        fs=lambda a,b:min(a,int(b/len(nm)))
        foot=lambda top,a,b,s,g,ico:f'<div class="l" style="top:{top}px;--c:{ac}"></div><img src="{ic}" style="position:absolute;width:{ico}px;height:{ico}px;left:calc(50% - {ico/2}px);top:{top-ico*.62}px;filter:drop-shadow(0 4px 8px #000a)"><div class="t" style="top:{top+ico*.38+g}px;padding:0 {b}"><b style="font-size:{a}px">{nm}</b><i style="font-size:{s}px;margin-top:{g}px">{tag}</i><u style="font-size:{s*.86}px;margin-top:{g}px">raxdevlab<s>.com</s></u></div>'
        H+=f'<div class="a" style="left:{n*270}px;top:0;width:270px;height:512px"><img class="p" style="height:318px" src="{cut(ct,270,300)}">{foot(296,fs(40,430),"26px",19,9,84)}</div>'
        x,y=(n*384,512) if n<5 else ((n-5)*384,896)
        H+=f'<div class="a" style="left:{x}px;top:{y}px;width:384px;height:384px"><img class="p" style="height:262px" src="{cut(cs,384,262)}">{foot(238,fs(40,560),"22px",min(19,690/len(tag)),7,74)}</div>'
        x,y=(768+n*640,896) if n<2 else ((n-2)%3*640,1280+(n-2)//3*384)
        H+=f'<img src="{url(k)}" style="position:absolute;left:{x}px;top:{y}px;width:640px;height:384px">'
    return f'<style>{CSS}</style>{H}'
with sync_playwright() as p:
    B=p.chromium.launch();g=B.new_page(viewport={'width':2048,'height':2048})
    for l in('sl','en'):
        g.set_content(page(l));g.wait_for_timeout(1500);g.screenshot(path=f'/tmp/ads_{l}.png');cv2.imwrite(f'map/ads_{l}.webp',cv2.imread(f'/tmp/ads_{l}.png'),[cv2.IMWRITE_WEBP_QUALITY,80])
    B.close()
