"""Lanes for the traffic of the whole Strip: python3 tools/map/net.py <folder with the .osm tiles> -> map/net.json. Ways are cut where they meet."""
import sys,glob,json,math,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import xml.etree.ElementTree as E
from blocks import BLOCKS
LON0,LAT0=-115.1730,36.1133; KX=111320*math.cos(math.radians(LAT0)); KY=110940
BOX=[(-448,446,-520,530),*BLOCKS.values()]; inside=lambda p:any(a-60<p[0]<b+60 and c-20<-p[1]<d+20 for a,b,c,d in BOX)
N={};NT={};W={}
for f in sorted(glob.glob(sys.argv[1]+'/*.osm')):
    r=E.parse(f).getroot()
    for n in r.iter('node'):
        N[n.get('id')]=((float(n.get('lon'))-LON0)*KX,(float(n.get('lat'))-LAT0)*KY); t={k.get('k'):k.get('v') for k in n.iter('tag')}
        if t: NT[n.get('id')]=t
    for w in r.iter('way'):
        t={k.get('k'):k.get('v') for k in w.iter('tag')}; h=t.get('highway','').replace('_link','')
        p0=N.get(next(iter([x.get('ref') for x in w.iter('nd')]),''),(0,0))
        if p0[1]>5000 and h=='tertiary': h='secondary'; t['highway']='secondary'
        if t.get('name') in('Al Davis Way','Allegiant Stadium Way'): h='secondary'; t['highway']='secondary'
        if t.get('name') in('Dean Martin Drive','Frank Sinatra Drive') and -p0[1]>1700 and p0[0]<-500: continue # they run under the bridge
        if t.get('name') in('Dean Martin Drive','Frank Sinatra Drive','Hotel Rio Drive') and -700<-p0[1]<400 and p0[0]<-500: continue # the same by the western hotel
        if h in('primary','secondary') and t.get('tunnel')!='yes' and not (t.get('layer') or '0').startswith('-'): W[w.get('id')]=([x.get('ref') for x in w.iter('nd')],t)
runs=[]
for n,t in W.values():
    if t.get('oneway')=='-1': n=n[::-1]
    cur=[]
    for q in n:                      # only the stretch inside the blocks
        if inside(N[q]): cur.append(q)
        else:
            if len(cur)>1: runs.append((cur,t))
            cur=[]
    if len(cur)>1: runs.append((cur,t))
# the streets to the stadium are used in both directions: each way gets its own half of the road
two=[]
for n,t in runs:
    if t.get('oneway')!='yes' and t.get('name') in('West Hacienda Avenue','West Mandalay Bay Road','Al Davis Way','Allegiant Stadium Way','South Valley View Boulevard') and N[n[0]][0]<-440:
        L=int(t.get('lanes','4')); a=dict(t,lanes=str(max(1,L//2)),off=str(max(1,L//2)*1.75)); two+=[(n,a),(n[::-1],a)]
    else: two.append((n,t))
runs=two
use={}
for n,_ in runs:
    for q in n: use[q]=use.get(q,0)+1
SI={n for n,t in NT.items() if t.get("highway")=="traffic_signals"}; SG=[];start={}
for n,t in runs:
    L=int(''.join(c for c in (t.get('lanes') or '0').split(';')[0] if c.isdigit()) or 0) or 4; cur=[n[0]]
    for q in n[1:]:
        cur.append(q)
        if use[q]>1 or q in SI or q==n[-1]:
            SG.append((cur,L,t['highway'].endswith('_link'),float(t.get('off',0)))); start.setdefault(cur[0],[]).append(len(SG)-1); cur=[q]
seg=[]
for n,L,k,off in SG:
    p=[N[q] for q in n]; s=0
    if off: # to the right of the middle line
        o=[]
        for i,q in enumerate(p): a,b=p[max(0,i-1)],p[min(len(p)-1,i+1)]; d=math.dist(a,b) or 1; o.append((q[0]+(b[1]-a[1])/d*off,q[1]-(b[0]-a[0])/d*off))
        p=o
    if n[-1] in SI and not(use[n[0]]>1 and sum(math.dist(a,b) for a,b in zip(p,p[1:]))<32): d=(p[-1][0]-p[-2][0],p[-1][1]-p[-2][1]); s=1 if abs(d[1])>abs(d[0]) else 2
    seg.append(dict(p=[round(c,1) for q in p for c in (q[0],-q[1])],L=L,k=int(k),n=start.get(n[-1],[]),s=s))
# lanes that were there before keep their number: the film of the landing hands its cars over by number
try:
    old=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../map/net.json'))); key=lambda s:tuple(s['p']); K={key(s):i for i,s in enumerate(seg)}; order=[K.get(key(s)) for s in old]; took=set(x for x in order if x is not None); ends=lambda s:tuple(s['p'][:2]); E={}
    for i,s in enumerate(seg):
        if i not in took: E.setdefault(ends(s),[]).append(i)
    for j,x in enumerate(order): # a lane that now runs on further: same beginning
        if x is None:
            c=E.get(ends(old[j]),[])
            if c: order[j]=c.pop(0); took.add(order[j])
    lost=[j for j,x in enumerate(order) if x is None]; print('before',len(old),'changed',sum(1 for j,x in enumerate(order) if x is not None and key(seg[x])!=key(old[j])),'lost',[old[j]['p'] for j in lost])
    full=[x if x is not None else -1 for x in order]+[i for i in range(len(seg)) if i not in took]; num={x:j for j,x in enumerate(full) if x>=0}
    seg=[dict(seg[x],n=[num[q] for q in seg[x]['n']]) if x>=0 else dict(old[j],n=[]) for j,x in enumerate(full)]
except FileNotFoundError: pass
json.dump(seg,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../map/net.json'),'w'),separators=(',',':')); print('lanes',len(seg),'signals',sum(1 for s in seg if s['s']))
