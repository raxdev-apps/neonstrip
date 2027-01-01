"""The adverts of RAXDEVLAB in the city: python3 tools/rxlab.py <folder with Janez's pictures>. Writes map/rxlab_sl.webp and map/rxlab_en.webp, 2048 x 1024:
left at the top the wide one (1024 x 450), under it the long banner (1024 x 173), under that the square with the icon (400 x 400) and beside it the name alone (624 x 106); right the robot RXDEV1 (1024 x 1024). The places are in src/rxlab.js."""
import sys,cv2,numpy as np
R=sys.argv[1];p=lambda a,w,h:cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)
def robot(l):
    big=cv2.imread(f'{R}/veliko-kocke-{l}.jpg').astype('f4');t=big[10:440,768:1792];bg=np.concatenate([t[::-1],t,t[::-1]],0)[:1024] # leather
    y,x=np.mgrid[0:1024,0:1024];g=np.exp(-(((x-512)/430)**2+((y-430)/430)**2))[...,None];bg=bg*(.55+.75*g)+np.array([24,58,26])*g*.55
    w=big[575:875,740:1820];W0=770;h=int(300*W0/1080);x0=512-W0//2;w=cv2.resize(w,(W0,h),interpolation=cv2.INTER_AREA);e=lambda n,k:np.minimum(np.arange(n),np.arange(n)[::-1])/k;m=np.minimum(e(W0,50)[None],e(h,20)[:,None]).clip(0,1)[...,None];y0=782;bg[y0:y0+h,x0:x0+W0]=bg[y0:y0+h,x0:x0+W0]*(1-m)+w*m
    r=cv2.imread(f'{R}/robotek-vesel-zelen.png',-1);H=690;W=round(r.shape[1]*H/r.shape[0]);r=p(r,W,H).astype('f4');a=r[...,3:]/255;X,Y=512-W//2-6,50
    s=cv2.GaussianBlur(np.pad(a[...,0],40),(0,0),16)[...,None]*.55;bg[Y-40+22:Y+H+40+22,X-40+8:X+W+40+8][:s.shape[0]]*=(1-s);bg[Y:Y+H,X:X+W]=bg[Y:Y+H,X:X+W]*(1-a)+r[...,:3]*a;return bg.clip(0,255).astype('u1'),(X,Y,W,H)
def name(l): # only the name, as large as the strip allows
    t=cv2.imread(f'{R}/trak-kocke-{l}.jpg').astype('f4');e=t[:,:560];bg=np.concatenate([e,e[:,::-1]]*2,1)[:,:1120*2];bg=cv2.resize(bg[:,:2240],(1248,212),interpolation=cv2.INTER_AREA)*1.12;big=cv2.imread(f'{R}/veliko-kocke-{l}.jpg').astype('f4')[590:750,745:1815];W0=1110;h=round(160*W0/1070);w=cv2.resize(big,(W0,h),interpolation=cv2.INTER_AREA);e=lambda n,k:np.minimum(np.arange(n),np.arange(n)[::-1])/k;m=np.minimum(e(W0,24)[None],e(h,14)[:,None]).clip(0,1)[...,None];y0=(212-h)//2;x0=(1248-W0)//2;bg[y0:y0+h,x0:x0+W0]=bg[y0:y0+h,x0:x0+W0]*(1-m)+w*m;return p(bg.clip(0,255).astype('u1'),624,106)
for l in('sl','en'):
    o=np.zeros((1024,2048,3),'u1');g=lambda n:cv2.imread(f'{R}/{n}-{l}.jpg')
    o[0:450,0:1024]=p(g('siroko-kocke'),1024,450);o[450:623,0:1024]=p(g('trak-kocke'),1024,173);o[624:1024,0:400]=p(g('kvadrat-ikona'),400,400);o[:,1024:],b=robot(l)
    o[624:730,400:1024]=name(l)
    cv2.imwrite(f'map/rxlab_{l}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,84])
X,Y,W,H=b;s=lambda x,y:((X+x*W/1154)/1024,1-(Y+y*H/1686)/1024);print('shoulder',s(800,1250),'hand',s(1100,1145))
