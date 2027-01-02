"""One light map and one shade map for all blocks, 2 m a pixel: python3 tools/map/light.py [folder with the first block's light.jpg and shade.jpg] (after bake.py of every block)"""
import os,sys,json,numpy as np,cv2
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../..'); sys.path.insert(0,H)
from blocks import BLOCKS
B=[min(v[0] for k,v in BLOCKS.items() if k[0]!='z')-20,min(v[2] for k,v in BLOCKS.items() if k[0]!='z')-20,max(v[1] for k,v in BLOCKS.items() if k[0]!='z')+20,max(v[3] for k,v in BLOCKS.items() if k[0]!='z')+20]; w,h=int(B[2]-B[0]),int(B[3]-B[1])
col=np.zeros((h,w,3),np.float32)+.12; ao=np.ones((h,w),np.float32)
def put(x0,z0,c,a): y,x=int(z0-B[1]),int(x0-B[0]); col[y:y+c.shape[0],x:x+c.shape[1]]=c; ao[y:y+a.shape[0],x:x+a.shape[1]]=a
old=None
try: o=json.load(open(R+'/map/strip.json')); old=(o['b'],cv2.imread(R+'/map/strip_light.jpg')[...,::-1].astype(np.float32)/255,cv2.imread(R+'/map/strip_shade.jpg',0).astype(np.float32)/255)
except Exception: pass
for k,v in BLOCKS.items():
    if k[0]=='z': continue # downtown has its own, see fremont.py
    f=f'{R}/.bake_{k}.npz'
    if os.path.exists(f): d=np.load(f); put(v[0],v[2],d['col'],d['ao'])
    elif old: # not baked now: taken from the map that is there
        x0,z0=int((v[0]-old[0][0])//2),int((v[2]-old[0][1])//2); W,H_=int((v[1]-v[0])//2),int((v[3]-v[2])//2); up=lambda i:cv2.resize(i[z0:z0+H_,x0:x0+W],(W*2,H_*2),interpolation=cv2.INTER_LINEAR); put(v[0],v[2],up(old[1]),up(old[2])); print('kept',k)
    else: print('missing',k)
S=sys.argv[1] if len(sys.argv)>1 else R+'/map'
put(-448,-520,cv2.imread(S+'/light.jpg')[...,::-1].astype(np.float32)/255,cv2.imread(S+'/shade.jpg',0).astype(np.float32)/255)
half=lambda i:cv2.resize(i,(w//2,h//2),interpolation=cv2.INTER_AREA)
col=cv2.GaussianBlur(col,(0,0),1.2); cv2.imwrite(R+'/map/strip_light.jpg',(half(col)*255).astype(np.uint8)[...,::-1],[1,88]); cv2.imwrite(R+'/map/strip_shade.jpg',(half(ao)*255).astype(np.uint8),[1,86])
json.dump(dict(b=B,blocks={k:list(v) for k,v in BLOCKS.items()}),open(R+'/map/strip.json','w'),separators=(',',':')); print(B,w//2,h//2)
