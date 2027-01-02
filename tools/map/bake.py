#!/usr/bin/env python3
"""Neon Strip map bake: OpenStreetMap -> game geometry. Units are metres, +x east, +z south, 1:1 scale.
   python3 tools/map/bake.py [folder with the wider .osm tiles]          the first block and the skyline
   BLOCK=s1 python3 tools/map/bake.py <folder with the wider .osm tiles>  another block (see BLOCKS), then light.py and net.py   (needs numpy, opencv, shapely, mapbox_earcut)"""
import xml.etree.ElementTree as E, math, json, sys, glob, os
import numpy as np, cv2, mapbox_earcut as ec
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union, polygonize
from shapely.strtree import STRtree
from shapely.prepared import prep
from functools import lru_cache
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'../../map')
from blocks import BLOCKS,STYLES,HEIGHTS,HIDE
BL=os.environ.get('BLOCK',''); HOME=not BL
if BL: OUT+='/'+BL; os.makedirs(OUT,exist_ok=True)
LON0,LAT0=-115.1730,36.1133; KX=111320*math.cos(math.radians(LAT0)); KY=110940
X0,X1,Y0,Y1=-448,446,-530,520      # block edge, north up
if BL: X0,X1,Y0,Y1=BLOCKS[BL][0],BLOCKS[BL][1],-BLOCKS[BL][3],-BLOCKS[BL][2]
rng=np.random.default_rng(7 if HOME else 120 if BL=='o1' else 121 if BL=='w1' else 122 if BL=='w2' else 100+sorted(k for k in BLOCKS if k not in('o1','w1','w2')).index(BL))
def load(f):
    r=E.parse(f).getroot(); N={};T={}
    for n in r.iter('node'):
        i=n.get('id'); N[i]=((float(n.get('lon'))-LON0)*KX,(float(n.get('lat'))-LAT0)*KY); t={k.get('k'):k.get('v') for k in n.iter('tag')}
        if t: T[i]=t
    W={w.get('id'):([x.get('ref') for x in w.iter('nd') if x.get('ref') in N],{k.get('k'):k.get('v') for k in w.iter('tag')}) for w in r.iter('way')}
    R=[({k.get('k'):k.get('v') for k in w.iter('tag')},[(m.get('ref'),m.get('role')) for m in w.iter('member')]) for w in r.iter('relation')]
    return N,T,W,R
def loadall(files):
    N={};T={};W={};R=[]
    for f in files:
        a,b,c,d=load(f); N.update(a);T.update(b);W.update(c);R+=d
    seen=set();Q=[]
    for t,ms in R:
        k=str(ms)
        if k not in seen: seen.add(k);Q.append((t,ms))
    return N,T,W,Q
N,NT,W,R=load(HERE+'/blok1.osm') if HOME else loadall(sorted(glob.glob(sys.argv[1]+'/*.osm')));
if BL: # only what touches the block
    near=lambda n:any(X0-300<N[q][0]<X1+300 and Y0-300<N[q][1]<Y1+300 for q in n)
    W={i:w for i,w in W.items() if near(w[0])}; R=[(t,ms) for t,ms in R if any(m in W for m,_ in ms)]
P=lambda i:[N[n] for n in W[i][0]]
num=lambda s,d=None:(float(''.join(c for c in s if c in '0123456789.')) if s else d)
polys=lambda g:[] if g.is_empty else [g] if g.geom_type=='Polygon' else [p for p in getattr(g,'geoms',[]) if p.geom_type=='Polygon']
AREA=box(X0,Y0,X1,Y1)
def tri(g,mn=.3):
    """flat triangles of a (multi)polygon: [x,z,...], [i,...]"""
    V=[];I=[]
    for p in polys(g):
        if p.area<mn: continue
        rings=[np.array(r.coords)[:-1] for r in [p.exterior,*p.interiors]]; v=np.vstack(rings); e=np.cumsum([len(r) for r in rings]).astype(np.uint32); t=ec.triangulate_float64(v,e); I+= (t+len(V)//2).tolist()
        for a in v: V+=[round(float(a[0]),2),round(float(-a[1]),2)]
    return {'v':V,'i':I}
def ring(r): return [round(float(c),2) for q in list(r.coords)[:-1] for c in (q[0],-q[1])]

# ---------------------------------------------------------------- roads
drive=[];foot={}
for i,(n,t) in W.items():
    h=t.get('highway'); 
    if not h or len(n)<2: continue
    if h in('footway','pedestrian','steps','corridor','path'): foot[i]=t; continue
    if BL in('z1','z2') and not (t.get('layer') or '0').startswith('-'): t={k:v for k,v in t.items() if k not in('covered','tunnel')}; h='secondary' if h=='tertiary' else h; t['highway']=h; t.setdefault('lanes','2') # downtown the streets run under roofs and bridges
    if t.get('tunnel') or t.get('covered')=='yes' or t.get('indoor')=='yes' or int(num(t.get('layer'),0) if (t.get('layer') or '0').lstrip('-').replace('.','').isdigit() else 0)*(-1 if (t.get('layer') or '').startswith('-') else 1)<0: continue
    if BL=='w1' and h in('tertiary','unclassified') and 'Davis' in t.get('name','')+t.get('name','').replace('Stadium Way','Davis'): h='secondary'; t={**t,'highway':h} # the ways to the stadium are drawn as real streets
    b=h.replace('_link',''); L=int(num((t.get('lanes') or '0').split(';')[0],0) or 0)
    if b in('primary','secondary','motorway'): w=(L or (3 if b=='primary' else 2))*3.4+.8
    elif b in('unclassified','residential','tertiary'): w=(L or 2)*3.5+.6
    elif b=='service': w={'parking_aisle':5.5,'driveway':6}.get(t.get('service'),6)
    else: continue
    drive.append((i,b,h,L,w,t))
B=[] # buildings first: service roads inside a podium are garages
SKIP={'27831699','114697072','114697073','114697074','364846544','364846541'}
H={'116867081':14,'115672893':13,'116761428':13,'33974140':15,'1212809711':27,'61239326':42,'472669744':50,'52134608':30,'115670777':22,'115773426':66,'115771295':17,'115771879':20,'543422869':11,'134932949':165,'402543935':14,'402543936':14,'52175576':20,'1481167211':14,'1436542141':7,'1255028419':19,'532400109':12,'1582510992':16,'1582510990':16,'34000287':9,'1421481100':12,'395437079':9,'114703383':13,'133878941':18,'133879041':183,'1423439012':8,'310585854':9,'25718288':14,'460':0}
S={ # facade by building
 'lago':['25723909','25723910','114716301','114703388'],'lagopod':['114703383','111367834','114721151','114718351','114716305','25718288','374989480','114714407','114714409','114714410','114714411','114714412','114716303','114719020','114719021','114719022','114719023','532400107','532400108','532400109','114717629','114717630'],
 'lumiere':['27831697'],'lumpod':['33974140','33974142','114722037','1436542141'],
 'imperator':['1176928048','126267789','134944648','134949098','134949101','134949102','134949402'],'imppod':['115672893','115672897','134949710','134949713','1168128300','364846540'],
 'nova':['27897905','134795273'],'novapod':['1212809711','472669744','699020450','699020451','699020452','699020453','699020449','27897904'],
 'rosada':['115766957','115766962','116761280'],'rospod':['116761428','116761035','310585854'],
 'spur':['27897921','27897922'],'spurpod':['116867081','1582510992','1582510990','543422869'],
 'star':['134921373','134921371','134921379'],'starpod':['115670770','115670777','133878941'],
 'glass':['134930088','134930090','134932949','52175577','134932948','133879041','1582512320'],'metal':['52134608','52175576','1481167211'],
 'velvet':['61239326'],'loop':['115773426','115771295','115768620','115768623','115769438'],
 'park':['115771879','115768211','1460759003','543423255'] }
ST={i:k for k,v in [*S.items(),*STYLES.items()] for i in v}; H.update(HEIGHTS); SKIP|=HIDE|{'1428180251','1305498805'} # the light roof is drawn by fremont.js
def addb(i,g,t):
    if i in SKIP or g.area<14: return
    if BL=='w1' and i!='691478555' and g.intersects(Polygon(P('691478555')).buffer(2)): return # the letters on the roof
    lv=num(t.get('building:levels')); h=H.get(i) or num(t.get('height')) or (lv*3.3+1.5 if lv else (10 if g.area>1500 else 6.5 if g.area>200 else 4.5)); ml=num(t.get('building:min_level'),0) or 0
    kind=t.get('building') if t.get('building') in('roof','bridge') else 'roof' if t.get('building:part')=='roof' and not ST.get(i) else ''
    base=ml*3.3; 
    if i=='374989480': base,h=5.6,11
    if i=='1082941297': base,h=6,12
    if kind=='roof': h=min(h,9); base=h-.6
    if h<2.5: h=3
    B.append(dict(id=i,g=g,h=h,b=base,k=kind,s=ST.get(i) or ('shop' if g.area<2600 else 'plain'),n=t.get('name','')))
inrel={m for t,ms in R if 'building' in t for m,_ in ms}
for i,(n,t) in W.items():
    if ('building' in t or 'building:part' in t) and len(n)>3 and n[0]==n[-1]:
        g=Polygon(P(i)).buffer(0)
        if g.geom_type=='MultiPolygon': g=max(g.geoms,key=lambda q:q.area)
        if g.intersects(AREA): addb(i,g.simplify(.12),t)
for t,ms in R:
    if 'building' in t and t.get('name')!='Vdara Hotel & Spa':
        o=[m for m,r in ms if r=='outer' and m in W and len(W[m][0])>3]
        if not o: continue
        g=Polygon(P(o[0])).buffer(0)
        for m,r in ms:
            if r=='inner' and m in W and len(W[m][0])>3: g=g.difference(Polygon(P(m)).buffer(0))
        if g.geom_type=='MultiPolygon': g=max(g.geoms,key=lambda q:q.area)
        if HOME or (g.intersects(AREA) and o[0] not in {b['id'] for b in B}): addb(o[0],g.simplify(.12),t)
if BL: # a building belongs to the block that holds its middle; towers inside a low outline stay as they are
    ALL=B; B=[b for b in B if AREA.contains(b['g'].centroid)]
solid=unary_union([b['g'] for b in (ALL if BL in('o1','w1','w2') else B) if b['b']<1 and not b['k']]+[Polygon(P(i)).buffer(0) for i in HIDE if BL and i in W and Polygon(P(i)).intersects(AREA)])
water=[];pool=[]
for i,(n,t) in W.items():
    if len(n)>3 and n[0]==n[-1] and (t.get('natural')=='water' or t.get('amenity')=='fountain' or t.get('leisure')=='swimming_pool'):
        g=Polygon(P(i)).buffer(0)
        if not g.intersects(AREA) or g.area<4: continue
        (water if HOME and i=='22971030' else pool).append((i,g))
LAKE=water[0][1].simplify(.05) if HOME else Polygon()
BV=unary_union([LineString(P(i)) for i,(n,t) in W.items() if 'Las Vegas Boulevard' in t.get('name','') and t.get('highway') in('primary','secondary','trunk') and len(n)>1])
offS=lambda q:abs(q.x-10) if HOME else BV.distance(q)+4      # metres from the middle of the Strip
main=unary_union([LineString(P(i)).buffer(w/2,cap_style='flat',join_style='round') for i,b,h,L,w,t in drive if b in('primary','secondary')]).buffer(1.2).buffer(-1.2)
side=unary_union([LineString(P(i)).buffer(w/2,cap_style='round') for i,b,h,L,w,t in drive if b in(('unclassified','service','motorway') if BL in('w1','w2') else ('unclassified','service'))]).buffer(1.5).buffer(-1.5)
road=unary_union([main,side.difference(solid.buffer(.4))]).difference(LAKE.buffer(2)).intersection(AREA).simplify(.06)
road=unary_union([p for p in polys(road) if p.area>60])
pools=[(i,g) for i,g in pool if g.difference(solid).area>.8*g.area and g.difference(road).area>.8*g.area]
med=main.buffer(4.2).buffer(-4.2).difference(main).difference(solid); med=unary_union([p.buffer(-.35) for p in polys(med) if p.area>25]).intersection(AREA)
med=unary_union([p for p in polys(med) if p.area>10])
paths=unary_union([LineString(P(i)).buffer(3.2) for i,t in foot.items() if len(W[i][0])>1])
if BL in('z1','z2'): paths=unary_union([paths]+[Polygon(P(i)).buffer(0).buffer(4) for i,t in foot.items() if len(W[i][0])>3 and W[i][0][0]==W[i][0][-1]]) # squares and the covered street
green=[Polygon(P(i)).buffer(0) for i,(n,t) in W.items() if len(n)>3 and n[0]==n[-1] and (t.get('leisure') in('garden','park') or t.get('landuse')=='grass')]
land=AREA.difference(unary_union([road,solid.buffer(.3),LAKE.buffer(4),paths.buffer(.6),unary_union([g for _,g in pools]).buffer(3)]))
beds=land.buffer(-3.2).buffer(2.2)                       # leftover ground away from paths, walls and kerbs becomes planting
strip=box(-60,Y0,60,Y1); beds=unary_union([p.simplify(.2) for p in polys(beds.difference(box(20,40,235,140) if HOME else Polygon())) if p.area>45]+[g.intersection(land.buffer(-.8)) for g in green if g.intersects(AREA)])
beds=unary_union([p for p in polys(beds) if p.area>20]+polys(med))
if BL=='w1': beds=beds.difference(Polygon(P('691478555')).buffer(38)) # paved around the stadium
if BL=='o1': beds=beds.difference(Point(983,881).buffer(114)) # paved all around the orb
walk=AREA.difference(unary_union([road,LAKE,unary_union([g for _,g in pools])]))

# ---------------------------------------------------------------- paint
MK=[] # x,z,dx,dz(half length),halfwidth,kind 0 white 1 yellow
roadQ=prep(road)
def dash(ls,off,l,g,w,c,trim=0):
    q=ls.parallel_offset(off,'left') if abs(off)>.01 else ls
    if q.is_empty or q.geom_type!='LineString': return
    d=trim
    while d<q.length-trim-.5:
        e=min(d+l,q.length-trim); a,b=q.interpolate(d),q.interpolate(e); L=math.hypot(b.x-a.x,b.y-a.y)
        if L>.3 and roadQ.contains(Point((a.x+b.x)/2,(a.y+b.y)/2)): MK.append([round((a.x+b.x)/2,2),round(-(a.y+b.y)/2,2),round((b.x-a.x)/2,2),round(-(b.y-a.y)/2,2),w,c])
        d+=l+g
cross=[]
for i,t in foot.items():
    if t.get('footway')=='crossing' and not t.get('bridge'):
        ls=LineString(P(i)); 
        for s in ([ls.intersection(road)] if ls.intersects(road) else []):
            for q in ([s] if s.geom_type=='LineString' else getattr(s,'geoms',[])):
                if q.geom_type=='LineString' and q.length>4: cross.append(q)
xz=unary_union([c.buffer(3.4,cap_style='flat') for c in cross]) if cross else Polygon()
junction=[]
cen={i:LineString(P(i)) for i,*_ in drive}
mains=[(i,L,t) for i,b,h,L,w,t in drive if b in('primary','secondary') and not h.endswith('_link')]
for a in range(len(mains)):
    for b in range(a+1,len(mains)):
        p,q=cen[mains[a][0]],cen[mains[b][0]]
        d1=np.subtract(p.coords[-1],p.coords[0]);d2=np.subtract(q.coords[-1],q.coords[0]); s=abs(np.cross(np.append(d1,0),np.append(d2,0))[2])/(np.hypot(*d1)*np.hypot(*d2)+1e-6)
        if s>.5 and p.intersects(q): junction.append(p.intersection(q).centroid)
jz=unary_union([p.buffer(17) for p in junction]) if junction else Polygon()
for i,L,t in mains:
    ls=LineString(P(i)); L=L or 4; w=3.4
    for part in [ls.difference(jz)]:
        for q in ([part] if part.geom_type=='LineString' else getattr(part,'geoms',[])):
            if q.length<3: continue
            for k in range(1,L): dash(q,(L/2-k)*w,3,6,.07,0)
            if t.get('oneway')=='yes': dash(q,L/2*w+.05,40,0,.07,1); dash(q,-L/2*w-.05,40,0,.07,0)
for q in cross:
    n=int(q.length/1.25); a=np.array(q.coords[0]);b=np.array(q.coords[-1]);u=(b-a)/np.hypot(*(b-a)); v=np.array([-u[1],u[0]])
    for k in range(n):
        c=q.interpolate((k+.5)*q.length/n); MK.append([round(c.x,2),round(-c.y,2),round(v[0]*1.6,2),round(-v[1]*1.6,2),.3,0])

# ---------------------------------------------------------------- footbridges, stairs
HB=6.4; deckw=[]; hn={}
for i,t in foot.items():
    if t.get('bridge')=='yes' and t.get('highway')!='steps' and BL not in('w1','w2'):
        for n in W[i][0]: hn[n]=HB
decks=[]; dl=[]
for i,t in foot.items():
    if t.get('bridge')=='yes' and t.get('highway') in('footway','corridor','pedestrian'):
        g=LineString(P(i)); 
        if g.length>.8 and BL not in('w1','w2'): dl.append(g)
deck=unary_union([g.buffer(2.5,cap_style='square',join_style='mitre') for g in dl]).difference(solid.buffer(.05)).intersection(AREA.buffer(-1)); deck=unary_union([p.simplify(.05) for p in polys(deck) if p.area>12])
stairs=[]
dn=[Point(N[n]) for n in hn]; 
for i,t in foot.items():
    if t.get('highway')!='steps': continue
    p=P(i); a,b=p[0],p[-1]; L=math.dist(a,b)
    if L<1: continue
    za=HB if W[i][0][0] in hn or (deck.distance(Point(a))<.6) else 0; zb=HB if W[i][0][-1] in hn or (deck.distance(Point(b))<.6) else 0
    if za==zb or L<6: continue
    stairs.append([a[0],-a[1],za,b[0],-b[1],zb,1.0 if t.get('conveying') else 1.35,1 if t.get('conveying') else 0])
stairs=[s for s in stairs if AREA.contains(Point(s[0],-s[1]))]
lifts=[[round(N[n][0],1),round(-N[n][1],1)] for n,t in NT.items() if t.get('highway')=='elevator' and deck.distance(Point(N[n]))<5 and AREA.contains(Point(N[n]))]
print('deck',round(deck.area),'stairs',len(stairs),'lifts',len(lifts))
rail=[]
sg=unary_union([LineString([(s[0],-s[1]),(s[3],-s[4])]).buffer(1.5) for s in stairs]) if stairs else Polygon()
for p in polys(deck):
    for r in [p.exterior,*p.interiors]:
        q=LineString(r.coords).difference(sg.buffer(.25)).difference(solid.buffer(.8)); 
        for l in ([q] if q.geom_type=='LineString' else getattr(q,'geoms',[])):
            if l.length>.5: rail.append([round(float(c),2) for z in l.coords for c in (z[0],-z[1])])
piers=[]
for g in dl:
    if g.length<9: continue
    for d in np.arange(4,g.length,15):
        c=g.interpolate(d)
        if not main.buffer(1).contains(c) and not side.contains(c) and not solid.buffer(1).contains(c) and deck.contains(c) and all(math.dist((c.x,c.y),(q[0],-q[1]))>9 for q in piers): piers.append([round(c.x,1),round(-c.y,1)])

# ---------------------------------------------------------------- walk grid, 0.5 m: 0 pavement 60 road 120 planting 180 water 255 wall
G=2; gw,gh=int((X1-X0)*G),int((Y1-Y0)*G); grid=np.zeros((gh,gw),np.uint8)
def fill(g,v,im=grid,s=G):
    for p in polys(g):
        m=np.zeros(im.shape[:2],np.uint8); q=lambda r:np.round((np.array(r.coords)*[1,-1]+[-X0,Y1])*s*16).astype(np.int32)
        cv2.fillPoly(m,[q(p.exterior)],1,shift=4); [cv2.fillPoly(m,[q(r)],0,shift=4) for r in p.interiors]; im[m>0]=v
fill(road,60);fill(beds,120)
for _,g in pools: fill(g,180)
fill(LAKE,180); fill(LAKE.buffer(.7).difference(LAKE),255); fill(solid,255)
if BL=='w1': # walls of the bridge over the freeway; the roads below end at them
    for z in(2185.5,2212.5): fill(box(-776,-z-.4,-611,-z+.4),255)
if BL=='w2': # the same where the cross street passes over the freeway; freeway pieces and the walls go to the game through block.json
    FWY=unary_union([LineString(P(i)).buffer(w/2+1.5,cap_style='flat') for i,b,h,L,w,t in drive if b=='motorway' and not h.endswith('_link')]); CS=unary_union([LineString(P(i)).buffer(w/2,cap_style='flat',join_style='round') for i,b,h,L,w,t in drive if b=='primary' and 'Flamingo' in t.get('name','')]).buffer(6).buffer(-5)
    WAL=CS.exterior.intersection(FWY) if CS.geom_type=='Polygon' else unary_union([p.exterior for p in polys(CS)]).intersection(FWY); WAL=[g for g in ([WAL] if WAL.geom_type=='LineString' else WAL.geoms) if g.length>3]; fill(unary_union([g.buffer(.4) for g in WAL]),255); print('walls',[[round(c) for q in g.coords for c in (q[0],-q[1])] for g in WAL])
cv2.imwrite(OUT+'/walk.png',grid)

# ---------------------------------------------------------------- trees and street furniture
# palms that would hide the great sign (src/world/sign.js)
SIGNGAP=[(15.7,3461.4),(25.0,3461.1),(22.2,3474.0),(12.2,3470.8),(14.4,3444.3)]
TR=[] # x z kind(0 fan palm 1 date palm 2 cypress 3 round) size
solP=lru_cache(None)(lambda r:prep(solid.buffer(r))); roadP=prep(road.buffer(.3)); lakeP=prep(LAKE.buffer(.6)); areaP=prep(AREA); deckP=prep(deck.buffer(1)); SR=unary_union([solid,road])
free=lambda x,y,r=.8:areaP.contains(Point(x,y)) and not roadP.contains(Point(x,y)) and not solP(r).contains(Point(x,y)) and not lakeP.contains(Point(x,y)) and not deckP.contains(Point(x,y))
def tree(x,y,k,s=None):
    if BL=='w1' and abs(x+929)<24 and 2270<-y<2366: return # a free view of the great gate
    if free(x,y) and all((x-a[0])**2+(y+a[1])**2>9 for a in TR): TR.append([round(x,1),round(-y,1),k,round(float(s or rng.uniform(.82,1.18)),2)])
for n,t in NT.items():
    if t.get('natural')=='tree': tree(*N[n],2 if HOME and N[n][0]<-20 and -220<N[n][1]<110 else 1)
for i,(n,t) in W.items():
    if t.get('natural')=='tree_row':
        l=LineString(P(i)); [tree(l.interpolate(d).x,l.interpolate(d).y,2 if HOME and l.centroid.x<-20 and abs(l.centroid.y+50)<170 else 0) for d in np.arange(0,l.length,8)]
for p in polys(med):                                             # palms down the median
    b=p.minimum_rotated_rectangle; c=np.array(b.exterior.coords); e=sorted([(math.dist(c[k],c[k+1]),k) for k in range(4)],reverse=True)[0][1]; a,d=(c[e]+c[(e+3)%4])/2,(c[e+1]+c[(e+2)%4])/2; n=int(math.dist(a,d)/9.5)
    for k in range(n):
        q=a+(d-a)*(k+.5)/max(n,1)
        if p.buffer(-.4).contains(Point(q)): tree(*q,0)
edge=main.buffer(2.0).exterior if main.geom_type=='Polygon' else None
for p in polys(main.buffer(1.9)):
    l=LineString(p.exterior.coords)
    for d in np.arange(0,l.length,11.5):
        q=l.interpolate(d)
        if walk.contains(q) and offS(q)<60: tree(q.x,q.y,0)
MP=polys(med)
for p in polys(beds):
    pin=prep(p.buffer(-1.2))
    if p in MP: continue
    x0,y0,x1,y1=p.bounds
    for _ in range(int(min(60,p.area/62))):
        q=Point(rng.uniform(x0,x1),rng.uniform(y0,y1))
        if pin.contains(q): tree(q.x,q.y,int(rng.choice([0,1,2,3],p=[.34,.24,.18,.24])))
l=LineString(LAKE.buffer(5.2).exterior.coords)
for d in np.arange(0,l.length,10):
    q=l.interpolate(d)
    if q.x<-45: tree(q.x,q.y,int(rng.choice([2,3])),1.05)
LP=[] # street lamps x z dirx dirz kind
for p in polys(main.buffer(.9)):
    l=LineString(p.exterior.coords)
    for d in np.arange(3,l.length,27):
        q=l.interpolate(d);e=l.interpolate(min(d+.5,l.length)); u=np.array([e.x-q.x,e.y-q.y]);u/=np.hypot(*u)+1e-9
        if walk.contains(q) and free(q.x,q.y,.4) and not med.buffer(1).contains(q):
            v=np.array([-u[1],u[0]]); v=v if main.contains(Point(q.x+v[0]*4,q.y+v[1]*4)) else -v; LP.append([round(q.x,1),round(-q.y,1),round(v[0],2),round(-v[1],2),0])
l=LineString(LAKE.buffer(3.4).exterior.coords)
for d in np.arange(2,l.length,13):
    q=l.interpolate(d)
    if free(q.x,q.y,.4): LP.append([round(q.x,1),round(-q.y,1),0,0,1])
BO=[] # bollards along the Strip kerb
medP,xzP,sideP,deckI,walkP=prep(med.buffer(2)),prep(xz.buffer(1.2)),prep(side.buffer(1)),prep(deck.buffer(-1)),prep(walk)
for p in polys(main.buffer(.55)):
    l=LineString(p.exterior.coords)
    for d in np.arange(0,l.length,1.75):
        q=l.interpolate(d)
        if walkP.contains(q) and not medP.contains(q) and not xzP.contains(q) and (abs(q.x-9)<34 if HOME else BV.distance(q)<30) and not sideP.contains(q) and not deckI.contains(q): BO.append([round(q.x,1),round(-q.y,1)])
print('trees',len(TR),'lamps',len(LP),'bollards',len(BO),'marks',len(MK))

# ---------------------------------------------------------------- traffic graph: ways cut where they meet
dr=[(i,b,h,L,w,t) for i,b,h,L,w,t in drive if b in('primary','secondary') and not (BL in('w1','w2') and t.get('name') in('Dean Martin Drive','Frank Sinatra Drive'))]
use={}
for i,*_ in dr:
    for n in W[i][0]: use[n]=use.get(n,0)+1
SG=[];start={}
for i,b,h,L,w,t in dr:
    n=W[i][0]; cur=[n[0]]
    for q in n[1:]:
        cur.append(q)
        if use[q]>1 or q==n[-1]:
            if len(cur)>1: SG.append(dict(n=cur,L=max(1,L or 4),l=h.endswith('_link'))); start.setdefault(cur[0],[]).append(len(SG)-1)
            cur=[q]
SI={n for n,t in NT.items() if t.get('highway')=='traffic_signals'}
seg=[]
for s in SG:
    p=[N[q] for q in s['n']]; sig=0
    if s['n'][-1] in SI:
        d=np.subtract(p[-1],p[-2]); sig=1 if abs(d[1])>abs(d[0]) else 2
    seg.append(dict(p=[round(float(c),1) for q in p for c in (q[0],-q[1])],L=s['L'],k=int(s['l']),n=start.get(s['n'][-1],[]),s=sig))
sigs=[]
for n in SI:
    p=N[n]
    if AREA.contains(Point(p)) and main.contains(Point(p)): sigs.append([round(p[0],1),round(-p[1],1)])
# ---------------------------------------------------------------- pedestrian graph
PN={};PE=[]
def pn(n):
    if n not in PN: PN[n]=len(PN)
    return PN[n]
for i,t in foot.items():
    if t.get('indoor')=='yes' or t.get('highway')=='corridor' or t.get('level','0') not in('0','1','0;1',''): continue
    for a,b in zip(W[i][0],W[i][0][1:]):
        pa,pb=N[a],N[b]
        if not(AREA.buffer(-3).contains(Point(pa)) and AREA.buffer(-3).contains(Point(pb))): continue
        l=LineString([pa,pb]); br=t.get('bridge')=='yes' and BL not in('w1','w2'); st=t.get('highway')=='steps'
        if not br and (l.buffer(.5).intersection(solid).area>.3): continue
        if not br and not st and l.intersection(main).length>2: continue     # across the big roads people take the bridges
        za=HB if a in hn else 0; zb=HB if b in hn else 0
        if not st and za!=zb: za=zb=HB if br else 0
        if st and za==zb: continue
        w=1.7 if br else .45 if st else 1.7 if l.buffer(2.2).intersection(SR).area<2 else .8
        PE.append([pn(a),pn(b),w,1 if br else 2 if st else 0,round(l.length,1)])
pnodes=[None]*len(PN)
for n,k in PN.items(): pnodes[k]=[round(N[n][0],1),round(-N[n][1],1),HB if n in hn else 0]

# ---------------------------------------------------------------- light map: soft night light and daytime contact shade
s=1.0; lw,lh=int(X1-X0),int(Y1-Y0); col=np.zeros((lh,lw,3),np.float32)
GL={'lago':(1,.72,.38),'lagopod':(1,.7,.36),'lumpod':(1,.66,.3),'lumiere':(.9,.7,.5),'imppod':(.95,.82,.62),'imperator':(.7,.75,.9),'novapod':(.55,.45,1),'nova':(.5,.45,.9),'rospod':(1,.25,.5),'rosada':(1,.35,.6),'spurpod':(1,.45,.2),'starpod':(1,.2,.45),'velvet':(.85,.35,.8),'loop':(.4,.6,1),'shop':(1,.62,.35),'metal':(.75,.8,1),'plain':(.7,.6,.5),'park':(.5,.5,.45),'glass':(.5,.6,.75)}
for b in B:
    m=np.zeros((lh,lw),np.uint8); fill(b['g'].buffer(3.5),1,m,1); fill(b['g'].buffer(-.5),0,m,1); q=GL.get(b['s'],(.7,.6,.5)); near=np.zeros((lh,lw),np.float32); near[m>0]=1.0
    d=offS(b['g'].centroid)-math.sqrt(b['g'].area)/2; k=1.0 if d<90 else .45
    for c in range(3): col[...,c]=np.maximum(col[...,c],near*q[c]*k)
col=cv2.GaussianBlur(col,(0,0),7)*1.25+cv2.GaussianBlur(col,(0,0),22)*.7
sp=np.zeros((lh,lw,3),np.float32)
for x,z,dx,dz,k in LP: 
    u,v=int(x+dx*3-X0),int(z+dz*3+Y1)
    if 0<=u<lw and 0<=v<lh: sp[v,u]+=np.array([1,.74,.46])*(150 if k==0 else 60)
col+=cv2.GaussianBlur(sp,(0,0),5.5); col+=np.array([.035,.03,.05])
if BL=='o1': # the orb lights its square, the show itself is added by the game
    gy,gx=np.mgrid[0:lh,0:lw]; d=np.hypot(gx+X0-983,gy-Y1+881); col+=(np.array([.16,.22,.42])*np.clip(1-(d-86)/70,0,1)[...,None]**1.6)
ao=np.ones((lh,lw),np.float32); m=np.zeros((lh,lw),np.uint8); fill(solid,1,m,1); ao-=cv2.GaussianBlur(m.astype(np.float32),(0,0),2.2)*.62
if BL: np.savez_compressed(OUT+'/../../.bake_'+BL+'.npz',col=np.clip(col/2.2,0,1)**.5,ao=np.clip(ao,0,1))
else: cv2.imwrite(OUT+'/light.jpg',(np.clip(col/2.2,0,1)**.5*255).astype(np.uint8)[...,::-1],[1,90]); cv2.imwrite(OUT+'/shade.jpg',(np.clip(ao,0,1)*255).astype(np.uint8),[1,88])

# ---------------------------------------------------------------- wider city: silhouettes and a painted ground
far=[];seen=set(W)
if HOME and len(sys.argv)>1:
    FR=4000; im=np.full((3072,3072,3),(118,140,158),np.uint8); k=3072/(2*FR); U=lambda p:np.round((np.array(p)*[1,-1]+FR)*k*16).astype(np.int32); lines=[]
    for f in sorted(glob.glob(sys.argv[1]+'/*.osm')):
        fn,ft,fw,fr=load(f)
        for t,ms in fr:
            if 'building' in t:
                for m,r in ms:
                    if r=='outer' and m in fw and 'building' not in fw[m][1]: fw[m]=(fw[m][0],{**fw[m][1],**t})
        for i,(n,t) in fw.items():
            if i in seen or len(n)<2: continue
            seen.add(i); p=[fn[q] for q in n]; c=np.mean(p,0)
            if ('building' in t or 'building:part' in t) and len(n)>3:
                g=Polygon(p).buffer(0)
                if g.is_empty: continue
                g=max(polys(g),key=lambda q:q.area); lv=num(t.get('building:levels')); h=num(t.get('height')) or (lv*3.3+2 if lv else 0); a=g.area
                cv2.fillPoly(im,[U(g.exterior.coords)],(150,165,178),shift=4)
                if t.get('building')=='roof' and h<20: continue
                if h<1: h=11 if a>4000 else 7 if a>700 else 5
                if h>320 or a<(90 if h>15 else 420): continue
                if abs(c[0])>FR or abs(c[1])>FR: continue
                g=g.simplify(1.2 if h>40 else 2.5); bk=next((j for j,(a0,a1,z0,z1) in enumerate(BLOCKS.values(),1) if a0<=c[0]<=a1 and z0<=-c[1]<=z1),0)
                far.append((h,a,t.get('name',''),ring(g.exterior),bk))
            elif t.get('highway') in('motorway','trunk','primary','secondary','tertiary','residential','unclassified','service','motorway_link'): lines.append((p,t))
            elif t.get('landuse')=='grass' or t.get('leisure') in('park','golf_course','pitch'): cv2.fillPoly(im,[U(p)],(74,112,96),shift=4)
            elif t.get('amenity')=='parking' or t.get('landuse')in('railway',): cv2.fillPoly(im,[U(p)],(98,100,104),shift=4)
    for p,t in lines:
        w={'motorway':20,'motorway_link':9,'trunk':18,'primary':14,'secondary':13,'tertiary':10}.get(t['highway'],6); cv2.polylines(im,[U(p)],False,(78,76,76),max(1,int(w*k+.6)),cv2.LINE_AA,4)
    cv2.imwrite(OUT+'/far.jpg',cv2.GaussianBlur(im,(0,0),.6),[1,80]); far.sort(key=lambda q:-q[0]*q[1]**.5); print('far',len(far),[ (f[2],f[0]) for f in far[:14]]); far=far[:5200]
# ---------------------------------------------------------------- small map for the HUD
ms=2; mm=np.full((int((Y1-Y0)*ms),int((X1-X0)*ms),3),(58,44,40),np.uint8)
fill(road,(96,82,78),mm,ms); fill(beds,(66,84,52),mm,ms); fill(unary_union([b['g'] for b in B]),(92,62,74),mm,ms); fill(LAKE,(196,146,54),mm,ms)
for _,g in pools: fill(g,(190,150,70),mm,ms)
fill(deck,(150,150,170),mm,ms); cv2.imwrite(OUT+'/mini.webp',mm,[cv2.IMWRITE_WEBP_QUALITY,82])
fount=[[round(N[n][0],1),round(-N[n][1],1)] for n,t in NT.items() if t.get('amenity')=='fountain' and LAKE.contains(Point(N[n]))]
D=dict(b=[X0,-Y1,X1,-Y0],road=tri(road),curb=[ring(r) for p in polys(road) for r in [p.exterior,*p.interiors]],walk=tri(walk),beds=tri(beds),bedr=[ring(r) for p in polys(beds) for r in [p.exterior]],lake=tri(LAKE),laker=ring(LAKE.exterior),
  pools=[dict(t=tri(g.simplify(.08)),r=ring(g.simplify(.08).exterior)) for _,g in pools],mark=[c for m in MK for c in m],deck=tri(deck),deckr=[ring(r) for p in polys(deck) for r in [p.exterior,*p.interiors]],rail=rail,stairs=[[round(float(c),2) for c in s] for s in stairs],lifts=lifts,piers=piers,
  b_=[],trees=[c for t in TR if not any(abs(t[0]-x)<.12 and abs(t[1]-z)<.12 for x,z in SIGNGAP) for c in t],lamps=[c for t in LP for c in t],boll=[c for t in BO for c in t],seg=seg,sig=sigs,pn=pnodes,pe=PE,jets=fount,HB=HB)
for b in sorted(B,key=lambda b:-b['g'].area):
    for p in polys(b['g']): D['b_'].append(dict(i=b['id'],s=b['s'],h=round(b['h'],1),b=round(b['b'],1),k=b['k'],r=[ring(p.exterior)]+[ring(r) for r in p.interiors],t=tri(p)['i']))
if BL=='w2': D['wall']=[[round(float(c),2) for q in g.coords for c in (q[0],-q[1])] for g in WAL]
if BL: # low planting is scattered here, the game only draws it
    bu=[]; bg=np.zeros_like(grid); fill(beds.buffer(-.7),1,bg)
    for _ in range(60000):
        if len(bu)>=3600: break
        x,y=rng.uniform(X0,X1),rng.uniform(Y0,Y1)
        if bg[int((Y1-y)*G),int((x-X0)*G)] and (offS(Point(x,y))<230 or rng.random()<.35): bu+=[round(x,1),round(-y,1)]
    D['bush']=bu; D['v']=[[q[0],round(-q[1],1)] for q in []]
json.dump(D,open(OUT+'/block.json','w'),separators=(',',':'))
if HOME and len(sys.argv)>1: json.dump([[round(f[0])+f[4]*1000,*[round(c) for c in f[3]]] for f in far],open(OUT+'/far.json','w'),separators=(',',':'))
print('buildings',len(D['b_']),'road',round(road.area),'jets',len(fount),'seg',len(seg),'ped',len(PE),'sig',len(sigs)); os.system(f'ls -la {OUT}')
