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
for k,(n,s) in {'road':('clean_asphalt',1024),'pave':('concrete_tiles_02',1024),'bark':('palm_tree_bark',256),'grass':('leafy_grass',512)}.items():
    save(k,get(n,'Diffuse',s),78)
    if k in('road','pave'): save(k+'_n',get(n,'nor_gl',s),82)
# one picture for every wall: red = fine render, green = tooled stone, blue = cracks in the asphalt
S=1024;save('detail',cv2.merge([lum(get('asphalt_02','Diffuse',S),.22),lum(get('granite_tile_03','Diffuse',S),.16),lum(get('white_stucco_02','Diffuse',S),.20)]),82)

# real wall materials for the facades: ten squares one above another. walls = colour against its own mean (0.4 = mean), walls_n = normal x, normal y, roughness
WALL=[('plastered_wall',1.0),('sandstone_blocks_08',1.0),('marble_01',1.0),('large_red_bricks',1.0),('concrete_wall_008',1.0),('granite_tile',1.0),('painted_plaster_wall',1.0),('white_sandstone_blocks_02',1.0),('rosewood_veneer1',1.0),('quatrefoil_jacquard_fabric',1.0)]
S=512;C=[];N=[]
for n,_ in WALL:
    a=get(n,'Diffuse',S).astype(np.float32)/255;a=np.where(a<.04045,a/12.92,((a+.055)/1.055)**2.4);m=a.mean((0,1));l=m.mean();a=np.clip(a/(m**.7*l**.3)*.4,0,1);C.append((np.where(a<.0031308,a*12.92,1.055*a**(1/2.4)-.055)*255).round().astype(np.uint8))
    q=get(n,'nor_gl',S);r=get(n,'Rough',S);N.append(cv2.merge([r[:,:,0],q[:,:,1],q[:,:,2]]))
save('walls',np.vstack(C),84);save('walls_n',np.vstack(N),86)
for k,n in {'soil':'ganges_river_pebbles'}.items(): save(k,get(n,'Diffuse',512),80);save(k+'_n',get(n,'nor_gl',512),82)
