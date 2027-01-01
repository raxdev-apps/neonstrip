"""After blocks.py / bake.py: python3 tools/map/farstyle.py
1. s1: the green house gets its true heights (fourteen floors in the old west wing, then a stair of glass up to the towers, 89 m).
2. every silhouette of the Strip in map/far.json learns the facade of its own house, so the skyline has the true colours from afar too."""
import json,re,math
R=__file__.rsplit('/',3)[0] or '.'
p=f'{R}/map/s1/block.json';D=json.load(open(p))
H={'116770006':20,'115095161':42,'115095160':47,'115095173':54,'115095166':61,'115095174':68,'115095167':75,'115095172':82,'115095169':92}
D['b_']=[b for b in D['b_'] if not b['i'].startswith('z')]
new=[]
for b in D['b_']:
    if b['i'] in H: b['h']=H[b['i']]; b['s']='ivory' if b['i']=='116770006' else 'emerald'
    # one step of the map is two floors and more: two smaller steps in front of it, a hair narrower so that no two walls share a plane
    if b['i'] in H and 47<=H[b['i']]<92:
        for k in (1,2):
            r=[[v-(4.35*k if j%2==0 else 0) for j,v in enumerate(q)] for q in b['r']];zs=b['r'][0][1::2];m=(min(zs)+max(zs))/2;r=[[round(v,2) if j%2==0 else round(m+(v-m)*(1-.008*k),2) for j,v in enumerate(q)] for q in r]
            new.append({**b,'i':f"z{k}{b['i']}",'h':round(b['h']-2.33*k,2),'r':r})
D['b_']+=new;json.dump(D,open(p,'w'),separators=(',',':'))
S=json.load(open(f'{R}/map/net.json')) if 0 else None
own=dict(re.findall(r"(\d{6,}): '(\w+)'",re.search(r'const OWN = \{(.*?)\};',open(f'{R}/src/world/city.js').read(),re.S)[1]))
B={}
import glob
for f in glob.glob(f'{R}/map/*/block.json'):
    for b in json.load(open(f))['b_']:
        if b['i'].startswith('z'): continue
        q=b['r'][0];B.setdefault((round(q[0]/8),round(q[1]/8)),[]).append((b,q))
F=json.load(open(f'{R}/map/far.json'));n=0
for f in F:
    if isinstance(f[-1],str): f.pop()
    if f[0]<1000: continue
    best=None;q=f[1:]
    if len(q)<6: continue
    mx,mz=sum(q[::2])/(len(q)//2),sum(q[1::2])/(len(q)//2)
    for i in range(-4,5):
        for j in range(-4,5):
            for b,o in B.get((round(q[0]/8)+i,round(q[1]/8)+j),[]):
                d=math.hypot(sum(o[::2])/(len(o)//2)-mx,sum(o[1::2])/(len(o)//2)-mz)+abs(b['h']-f[0]%1000)*.05
                if (best is None or d<best[0]) and d<14: best=(d,b)
    if best:
        b=best[1];f[0]=f[0]//1000*1000+round(b['h']) if b['i'] in H else f[0];f.append(own.get(b['i'],b['s']));n+=1
json.dump(F,open(f'{R}/map/far.json','w'),separators=(',',':'));print('silhouettes with a facade',n,'of',sum(f[0]>=1000 for f in F))
