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
use={}
for n,_ in runs:
    for q in n: use[q]=use.get(q,0)+1
SI={n for n,t in NT.items() if t.get("highway")=="traffic_signals"}; SG=[];start={}
for n,t in runs:
    L=int(''.join(c for c in (t.get('lanes') or '0').split(';')[0] if c.isdigit()) or 0) or 4; cur=[n[0]]
    for q in n[1:]:
        cur.append(q)
        if use[q]>1 or q in SI or q==n[-1]:
            SG.append((cur,L,t['highway'].endswith('_link'))); start.setdefault(cur[0],[]).append(len(SG)-1); cur=[q]
seg=[]
for n,L,k in SG:
    p=[N[q] for q in n]; s=0
    if n[-1] in SI and not(use[n[0]]>1 and sum(math.dist(a,b) for a,b in zip(p,p[1:]))<32): d=(p[-1][0]-p[-2][0],p[-1][1]-p[-2][1]); s=1 if abs(d[1])>abs(d[0]) else 2
    seg.append(dict(p=[round(c,1) for q in p for c in (q[0],-q[1])],L=L,k=int(k),n=start.get(n[-1],[]),s=s))
json.dump(seg,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../map/net.json'),'w'),separators=(',',':')); print('lanes',len(seg),'signals',sum(1 for s in seg if s['s']))
