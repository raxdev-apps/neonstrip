"""Poly Haven materials (CC0) -> map/mat/*.webp"""
import json,urllib.request as u,cv2,numpy as np,os
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../map/mat');os.makedirs(O,exist_ok=True)
g=lambda s:u.urlopen(u.Request(s,headers={'User-Agent':'RAXDEV neonstrip'}),timeout=60).read()
def get(n,a,s):
    f=json.loads(g('https://api.polyhaven.com/files/'+n));i=cv2.imdecode(np.frombuffer(g(f[a]['1k']['jpg']['url']),np.uint8),1);return cv2.resize(i,(s,s),interpolation=cv2.INTER_AREA)
def save(k,i,q): p=f'{O}/{k}.webp';cv2.imwrite(p,i,[cv2.IMWRITE_WEBP_QUALITY,q]);print(k,os.path.getsize(p)//1000,'KB',i.mean((0,1)).round())
def lum(i,sp=.20):
    """detail only: large blotches removed, middle grey, even contrast"""
    f=cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32);b=cv2.GaussianBlur(cv2.copyMakeBorder(f,128,128,128,128,cv2.BORDER_WRAP),(0,0),60)[128:-128,128:-128];d=f-b*.75;d=(d-d.mean())/d.std();return np.clip(128+d*255*sp*.6,0,255).astype(np.uint8)
for k,(n,s) in {'road':('clean_asphalt',1024),'pave':('concrete_tiles_02',1024),'soil':('gravel_floor',512),'bark':('palm_tree_bark',256),'grass':('leafy_grass',512)}.items():
    save(k,get(n,'Diffuse',s),78)
    if k in('road','pave','soil'): save(k+'_n',get(n,'nor_gl',s),82)
# one picture for every wall: red = fine render, green = tooled stone, blue = cracks in the asphalt
S=1024;save('detail',cv2.merge([lum(get('asphalt_02','Diffuse',S),.22),lum(get('granite_tile_03','Diffuse',S),.16),lum(get('white_stucco_02','Diffuse',S),.20)]),82)
