"""Downtown after BLOCK=z1 bake.py: python3 tools/map/fremont.py <folder with the downtown .osm tiles>
   light and shade map of its own, more lanes for the crowd under the roof, the skyline around it (into far.json) and a painted ground."""
import os,sys,json,math,glob,numpy as np,cv2
import xml.etree.ElementTree as E
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../..'); sys.path.insert(0,H)
from blocks import BLOCKS
LON0,LAT0=-115.1730,36.1133; KX=111320*math.cos(math.radians(LAT0)); KY=110940; X0,X1,Z0,Z1=BLOCKS['z1']; A0,A1,C0,C1=BLOCKS['z2']; V0,V1,Y0,Y1=min(X0,A0),max(X1,A1),min(Z0,C0),max(Z1,C1)  # both blocks share one light map
OX,OZ,UX,UZ=2433.0,-6460.0,.8817,.4719  # where the street begins and which way it runs; the same numbers stand in src/world/fremont.js
P=lambda s,w:(OX+UX*s-UZ*w,OZ+UZ*s+UX*w)
half=lambda i:cv2.resize(i,((V1-V0)//2,(Y1-Y0)//2),interpolation=cv2.INTER_AREA); col=np.zeros((Y1-Y0,V1-V0,3),np.float32)+.1; ao=np.ones((Y1-Y0,V1-V0),np.float32)
for k in('z1','z2'):
    d=np.load(R+f'/.bake_{k}.npz'); b=BLOCKS[k]; y,x=b[2]-Y0,b[0]-V0; h,w=d['ao'].shape; col[y:y+h,x:x+w]=d['col']; ao[y:y+h,x:x+w]=d['ao']
gx,gz=np.meshgrid(np.arange(V0,V1)-OX,np.arange(Y0,Y1)-OZ); S_=gx*UX+gz*UZ; col*=(1-.62*np.clip((S_-700)/200,0,1))[...,None]  # the further east, the darker
WC_=-gx*UZ+gz*UX; col+=(np.array([.075,.08,.12])*np.clip((S_-700)/200,0,1)[...,None])  # what the moon and the city sky leave there
for q,(sx,wx) in enumerate([(760,-11),(812,-9),(842,8),(890,11),(945,-10),(1000,11),(1030,-8),(1090,-10),(1150,10),(1210,-10)]):  # the few lamps that still work
    d2=((S_-sx)**2+(WC_-wx)**2); col+=(np.array([.34,.22,.10])*(np.exp(-d2/(2*6.5**2))+.28*np.exp(-d2/(2*15**2)))[...,None])
m=np.zeros(ao.shape,np.float32); q=np.array([[P(s,w)[0]-V0,P(s,w)[1]-Y0] for s,w in((-26,-13),(414,-13),(414,14),(-26,14))]); cv2.fillPoly(m,[np.round(q).astype(np.int32)],1); m=cv2.GaussianBlur(m,(0,0),5)[...,None]; col=np.maximum(col,m*np.array([.34,.25,.40]))
cv2.imwrite(R+'/map/z1/light.jpg',(half(np.clip(col,0,1))*255).astype(np.uint8)[...,::-1],[1,88]); cv2.imwrite(R+'/map/z1/shade.jpg',(half(ao)*255).astype(np.uint8),[1,86])
D=json.load(open(R+'/map/z1/block.json')); g=cv2.imread(R+'/map/z1/walk.png',0); free=lambda x,z:g[int((z-Z0)*2),int((x-X0)*2)]==0
if not D.get('lanes'):
    D['lanes']=1; pn,pe=D['pn'],D['pe']; last={}; ws=(-9,-5.2,-1.6,1.8,5.4,9.4)
    for a,b in((-26,178),(206,414)):
        prev=None
        for s in np.arange(a,b+.1,(b-a)/round((b-a)/17)):
            row=[]
            for w in ws:
                x,z=P(s,w); ok=all(free(x+i,z+j) for i in(-.7,.7) for j in(-.7,.7)); row.append(len(pn) if ok else None)
                if ok: pn.append([round(x,1),round(z,1),0])
            if prev:
                for i,j in zip(prev,row):
                    if i is not None and j is not None: pe.append([i,j,1.2,0,round(math.dist(pn[i][:2],pn[j][:2]),1)])
            for i,j in zip(row,row[1:]):
                if i is not None and j is not None and prev: pe.append([i,j,.6,0,round(math.dist(pn[i][:2],pn[j][:2]),1)])
            prev=row
    # nothing planted or standing under the roof
    def inside(x,z): dx,dz=x-OX,z-OZ; s=dx*UX+dz*UZ; w=-dx*UZ+dz*UX; return -30<s<530 and abs(w)<17
    import mapbox_earcut as ec # two tall slabs and a core where the old railway station stood
    for i,st,h,s0,s1,w0,w1 in(('ug1','stripe',80,-106,-88,-60,-6),('ug2','stripe',92,-106,-88,6,82),('ug3','velvet',97,-110,-92,-6,6)):
        r=[round(float(c),2) for s,w in((s0,w0),(s1,w0),(s1,w1),(s0,w1)) for c in P(s,w)]; v=np.array(r).reshape(-1,2); D['b_'].append(dict(i=i,s=st,h=h,b=0,k='',r=[r],t=ec.triangulate_float64(v,np.array([4],np.uint32)).tolist()))
    T=D['trees']; D['trees']=[c for i in range(0,len(T),4) if not inside(T[i],T[i+1]) for c in T[i:i+4]]; L=D['lamps']; D['lamps']=[c for i in range(0,len(L),5) if not inside(L[i],L[i+1]) for c in L[i:i+5]]; json.dump(D,open(R+'/map/z1/block.json','w'),separators=(',',':'))
Q=json.load(open(R+'/map/z2/block.json'))
if not Q.get('bare'): # dry lots instead of gardens: no hedges, few trees, most lamps dark
    Q['bare']=1; r=np.random.default_rng(3); T=Q['trees']; Q['trees']=[c for i in range(0,len(T),4) if r.random()<.3 for c in T[i:i+4]]; Q['bush']=Q['bush'][:260]; Q['bedr']=[];
    for b in Q['b_']: # past the first streets the shops have lost their lights
        c=b['r'][0]; e=((sum(c[::2])/len(c[::2]))-OX)*UX+((sum(c[1::2])/len(c[1::2]))-OZ)*UZ
        if b['s']=='shop' and e>715 and r.random()<.8: b['s']='plain'
    json.dump(Q,open(R+'/map/z2/block.json','w'),separators=(',',':'))
# skyline and ground
C=(2613,-6361); F=1250; N=1536; k=N/(2*F); im=np.full((N,N,3),(118,140,158),np.uint8); U=lambda p:np.round((np.array(p)-np.array(C)+F)*k*16).astype(np.int32); far=[];lines=[];seen=set()
num=lambda s:float(''.join(c for c in s if c in '0123456789.') or 0) if s else 0; bi=lambda c:next((list(BLOCKS).index(k)+1 for k in('z1','z2') if BLOCKS[k][0]<=c[0]<=BLOCKS[k][1] and BLOCKS[k][2]<=c[1]<=BLOCKS[k][3]),0)
for f in sorted(glob.glob(sys.argv[1]+'/*.osm')):
    r=E.parse(f).getroot(); nd={n.get('id'):((float(n.get('lon'))-LON0)*KX,-(float(n.get('lat'))-LAT0)*KY) for n in r.iter('node')}
    for w in r.iter('way'):
        if w.get('id') in seen: continue
        seen.add(w.get('id')); t={q.get('k'):q.get('v') for q in w.iter('tag')}; p=[nd[q.get('ref')] for q in w.iter('nd') if q.get('ref') in nd]
        if len(p)<2: continue
        if ('building' in t) and len(p)>3:
            a=cv2.contourArea(np.float32(p)); c=np.mean(p,0); cv2.fillPoly(im,[U(p)],(150,165,178),shift=4); h=num(t.get('height')) or (num(t.get('building:levels'))*3.3+2 if t.get('building:levels') else 11 if a>4000 else 7 if a>700 else 5)
            if t.get('building')=='roof' or a<(90 if h>15 else 380) or h>320: continue
            q=cv2.approxPolyDP(np.float32(p),2,True)[:,0]; b=bi(c); far.append((h*a**.5,[round(h)+b*1000,*[int(round(float(v))) for e in q for v in e]]))
        elif t.get('highway') in('motorway','trunk','primary','secondary','tertiary','residential','unclassified','service','motorway_link'): lines.append((p,t['highway']))
        elif t.get('landuse')=='grass' or t.get('leisure') in('park','pitch'): cv2.fillPoly(im,[U(p)],(74,112,96),shift=4)
        elif t.get('amenity')=='parking' or t.get('landuse')=='railway': cv2.fillPoly(im,[U(p)],(98,100,104),shift=4)
for p,h in lines: cv2.polylines(im,[U(p)],False,(78,76,76),max(1,int({'motorway':20,'primary':14,'secondary':13,'tertiary':10}.get(h,6)*k+.6)),cv2.LINE_AA,4)
cv2.imwrite(R+'/map/z1/ground.webp',im,[cv2.IMWRITE_WEBP_QUALITY,72]); far.sort(key=lambda q:-q[0]); A=[q for q in json.load(open(R+'/map/far.json')) if q[2]>-4500]; far=[q for _,q in far][:760]; json.dump(A+far,open(R+'/map/far.json','w'),separators=(',',':')); print('people lanes',len(D['pe']),'skyline',len(far))
