"""Poly Haven materials (CC0) -> map/mat/*.webp"""
import json,urllib.request as u,cv2,numpy as np,os,sys
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../map/mat');os.makedirs(O,exist_ok=True)
L={'road':('clean_asphalt',1024),'pave':('concrete_pavers_02',1024),'stone':('marble_01',512),'plaster':('white_plaster_02',512),'soil':('gravel_floor',512),'bark':('palm_tree_bark',256)}
g=lambda s:u.urlopen(u.Request(s,headers={'User-Agent':'RAXDEV neonstrip'}),timeout=60).read()
for k,(n,s) in L.items():
    try: f=json.loads(g('https://api.polyhaven.com/files/'+n))
    except Exception as e: print(k,n,e); continue
    for a,b,q in (('Diffuse','',80),('nor_gl','_n',84)):
        i=cv2.imdecode(np.frombuffer(g(f[a]['1k']['jpg']['url']),np.uint8),1); i=cv2.resize(i,(s,s),interpolation=cv2.INTER_AREA); cv2.imwrite(f'{O}/{k}{b}.webp',i,[cv2.IMWRITE_WEBP_QUALITY,q]); print(k+b,os.path.getsize(f'{O}/{k}{b}.webp')//1000,'KB',i.mean((0,1)).round())
