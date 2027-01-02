"""Sun loungers, parasols and cabanas round the true swimming pools: python3 tools/map/pools.py <folder with the .osm tiles> -> `lou` in every map/*/block.json (x, z, heading, kind, ...) and `palms` (x, z, kind, size, ...).
kind 0 lounger, 1 lounger with somebody on it, 2 parasol, 3 cabana, 4 a place in the water for a swimmer; + 10 x colour of the house. They stand only where the walking map has paving or planting, away from paths and trunks. Run again after bake.py."""
import sys,glob,json,math,os,xml.etree.ElementTree as E
import numpy as np,cv2
from shapely.geometry import Polygon,Point,LineString
from shapely.ops import unary_union
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../map'); LON0,LAT0=-115.1730,36.1133; KX=111320*math.cos(math.radians(LAT0)); KY=110940
SW=[];seen=set()
for f in sorted(glob.glob(sys.argv[1]+'/*.osm')):
    r=E.parse(f).getroot(); N={n.get('id'):((float(n.get('lon'))-LON0)*KX,-(float(n.get('lat'))-LAT0)*KY) for n in r.iter('node')}
    for w in r.iter('way'):
        t={k.get('k'):k.get('v') for k in w.iter('tag')}
        if t.get('leisure')=='swimming_pool' and w.get('id') not in seen:
            p=[N[x.get('ref')] for x in w.iter('nd') if x.get('ref') in N]
            if len(p)>3: seen.add(w.get('id')); SW.append(Polygon(p).buffer(0))
C=[q.centroid for q in SW]; print('swimming pools',len(SW))
# the villas along the garden of the bronze towers belong to a house whose middle lies outside every block: make its ground solid here (src/world/fronts.js draws them)
def wing(D,g):
    S=Polygon([(824,-1468),(870,-1614),(889,-1608),(851,-1480),(868,-1474),(854,-1431),(857,-1428),(848,-1400),(790,-1400),(795,-1428),(775,-1435),(749,-1491)]).buffer(0); X0,Z0=D['b'][:2]
    cv2.fillPoly(g,[np.int32([((x-X0)*2,(z-Z0)*2) for x,z in S.exterior.coords])],255); T=D['trees']; D['trees']=[v for i in range(0,len(T),4) if not S.buffer(1.4).contains(Point(T[i],T[i+1])) for v in T[i:i+4]]; T=D['bush']; D['bush']=[v for i in range(0,len(T),2) if not S.buffer(.6).contains(Point(T[i],T[i+1])) for v in T[i:i+2]]
    D['pe']=[e for e in D['pe'] if D['pn'][e[0]][:2]==D['pn'][e[1]][:2] or not LineString([D['pn'][e[0]][:2],D['pn'][e[1]][:2]]).intersects(S)]
# colours of the cloth by house: 0 white and sand, 1 blue and white, 2 coral and white
def colour(x,z): return 2 if x<-1000 or (-340<x<-300 and z>700 and z<900) else 1 if z>1900 or 600<z<700 or (-480<x<-360 and z<560 and z>0) else 0
tot=0
for f in [R+'/block.json']+sorted(glob.glob(R+'/*/block.json')):
    D=json.load(open(f)); g=cv2.imread(os.path.dirname(f)+'/walk.png',0); X0,Z0,X1,Z1=D['b']; rs=np.random.RandomState(int(abs(X0)+abs(Z0))%9999)
    if f.endswith('n2/block.json'): wing(D,g); cv2.imwrite(os.path.dirname(f)+'/walk.png',g)
    at=lambda x,z:g[int((z-Z0)*2),int((x-X0)*2)] if X0+.5<x<X1-.5 and Z0+.5<z<Z1-.5 else 255
    T=[(D['trees'][i],D['trees'][i+1]) for i in range(0,len(D['trees']),4)]; path=[LineString([D['pn'][a][:2],D['pn'][b][:2]]) for a,b,*_ in D['pe'] if D['pn'][a][:2]!=D['pn'][b][:2]]; path=unary_union(path) if path else None
    wat=unary_union([Polygon(list(zip(p['r'][::2],p['r'][1::2]))).buffer(0) for p in D['pools']]) if D['pools'] else Polygon()
    out=[];put=[];pal=[]
    def free(x,z,r,ground=(0,120)):
        for a in range(8):
            for k in (.5,1):
                if at(x+math.cos(a*.785)*r*k,z+math.sin(a*.785)*r*k) not in ground: return False
        return at(x,z) in ground and not any((x-a)**2+(z-b)**2<(r+.5)**2 for a,b in T) and not (path is not None and path.distance(Point(x,z))<r+.5) and not any((x-a)**2+(z-b)**2<(r+q)**2 for a,b,q in put) and wat.distance(Point(x,z))>r*.5
    for p in D['pools']:
        P=Polygon(list(zip(p['r'][::2],p['r'][1::2]))).buffer(0); c=P.centroid
        p.pop('l',None)
        if P.area>900 and (c.x>380 and c.y<-1300 or c.y>3000) and not any(c.distance(q)<30 or P.intersects(q) for q,_ in ((a,0) for a in C)): p['l']=1   # a lake, not a pool
        if P.area<55 or not any(c.distance(q)<6 for q in C): continue
        col=colour(c.x,c.y); n=0; big=P.area>1500
        l=P.buffer(3.75,join_style=1).exterior; d=2; m=0          # palms between the two rows
        while d<l.length and m<(26 if big else 12):
            q=l.interpolate(d)
            if free(q.x,q.y,.45) and not any((q.x-a)**2+(q.y-b)**2<30 for a,b in T): pal.append((q.x,q.y,0 if rs.rand()<.3 else 1,rs.uniform(.8,1.1))); put.append((q.x,q.y,.35)); m+=1; d+=rs.uniform(7.5,11)
            else: d+=1.5
        for off,step in ((1.95,1.22),(5.3,1.22)):
            l=P.buffer(off,join_style=1).exterior; k=0; d=rs.rand()*2
            while d<l.length-1:
                q=l.interpolate(d); e=l.interpolate(d+.3); near=P.exterior.interpolate(P.exterior.project(q)); h=math.atan2(near.x-q.x,near.y-q.y); i=k%7; k+=1
                if off>4 and (rs.rand()<.35 or n>150): d+=step; continue
                if i==6: d+=1.9; continue           # a way through to the water
                if i in(1,4): # a parasol between two loungers, at their heads
                    x,z=q.x-math.sin(h)*.55,q.y-math.cos(h)*.55
                    if free(x,z,.14): out.append((x,z,h,2+10*col)); put.append((x,z,.12))
                    d+=.95; continue
                if free(q.x,q.y,.52) and rs.rand()>.06: out.append((q.x,q.y,h+rs.uniform(-.05,.05),(1 if rs.rand()<(.30 if off<4 else .16) else 0)+10*col)); put.append((q.x,q.y,.50)); n+=1
                d+=step
        l=P.buffer(8.6,join_style=1).exterior; d=3; m=0
        while d<l.length and m<(14 if big else 7):
            q=l.interpolate(d); near=P.exterior.interpolate(P.exterior.project(q)); h=math.atan2(near.x-q.x,near.y-q.y)
            if free(q.x,q.y,1.9): out.append((q.x,q.y,h,3+10*col)); put.append((q.x,q.y,1.9)); m+=1; d+=6.5
            else: d+=1.5
        I=P.buffer(-1.3); s=0
        for _ in range(400):
            if I.is_empty or s>=min(16,P.area/45): break
            a,b,c2,d2=I.bounds; x,z=rs.uniform(a,c2),rs.uniform(b,d2)
            if I.contains(Point(x,z)) and not any(k%10==4 and (x-u)**2+(z-v)**2<2.2 for u,v,_,k in out): out.append((x,z,rs.rand()*6.28,4)); s+=1
    D['palms']=[round(float(v),2) if k%4!=2 else int(v) for q in pal for k,v in enumerate(q)]; D['lou']=[round(float(v),2) for q in out for v in q]; tot+=len(out); json.dump(D,open(f,'w'),separators=(',',':')); print(os.path.relpath(f,R),{k:sum(1 for q in out if q[3]%10==k) for k in range(5)},'palms',len(pal))
print('all',tot)
