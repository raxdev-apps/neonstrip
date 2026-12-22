"""People for the crowd: MakeHuman base mesh and targets (CC0) -> eight different adults with clothes and hair made here.
All eight share one topology, so the whole crowd is drawn in one go. python3 tools/people/bake.py <makehuman/data> <work dir>, then tools/people/pack.mjs"""
import sys,os,json,numpy as np
from collections import OrderedDict
from scipy.sparse import coo_matrix,diags
from scipy.spatial import cKDTree
D,OUT=sys.argv[1],sys.argv[2];os.makedirs(OUT,exist_ok=True)
V=[];VT=[];G=OrderedDict();g=None
for l in open(f'{D}/3dobjs/base.obj'):
    p=l.split()
    if not p: continue
    if p[0]=='v':V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt':VT.append([float(x) for x in p[1:3]])
    elif p[0]=='g':g=p[1]
    elif p[0]=='f':G.setdefault(g,[]).append([[int(a)-1 for a in q.split('/')[:2]] for q in p[1:]])
V=np.array(V);VT=np.array(VT)
def tgt(n):
    o=np.zeros_like(V)
    for l in open(f'{D}/targets/{n}.target'):
        if l[0]=='#' or not l.strip(): continue
        a=l.split();o[int(a[0])]=[float(x) for x in a[1:4]]
    return o
M='macrodetails/'
# sex, race mix, old, muscle, weight, height
P=[('male',{'caucasian':1},.12,.55,.52,.50),('male',{'african':1},0,.85,.45,.60),('male',{'asian':1},.08,.45,.42,.40),('male',{'caucasian':.7,'african':.3},.55,.4,1.,.46),
   ('female',{'caucasian':1},0,.5,.42,.52),('female',{'african':1},.05,.55,.52,.52),('female',{'asian':1},0,.45,.38,.44),('female',{'caucasian':.6,'asian':.4},.6,.35,.85,.42)]
def tri3(x,a,b,c): return {a:max(0,1-2*x),b:1-abs(2*x-1),c:max(0,2*x-1)}
def person(p):
    s,race,old,mus,wt,ht=p;o=V.copy()
    for ag,aw in (('young',1-old),('old',old)):
        if aw<=0: continue
        for r,rw in race.items(): o+=tgt(f'{M}{r}-{s}-{ag}')*aw*rw
        for mn,mw in tri3(mus,'minmuscle','averagemuscle','maxmuscle').items():
            for wn,ww in tri3(wt,'minweight','averageweight','maxweight').items():
                k=aw*mw*ww
                if k<=.001: continue
                o+=tgt(f'{M}universal-{s}-{ag}-{mn}-{wn}')*k
                h='maxheight' if ht>.5 else 'minheight';f=f'{M}height/{s}-{ag}-{mn}-{wn}-{h}'
                if os.path.exists(f'{D}/targets/{f}.target'): o+=tgt(f)*k*abs(ht-.5)*2
    return o+SMILE
E_='expression/units/caucasian/'
SMILE=sum(tgt(E_+n)*k for n,k in (('mouth-corner-puller',.55),('mouth-elevation',.12),('eye-left-slit',.12),('eye-right-slit',.12)) if os.path.exists(f'{D}/targets/{E_}{n}.target'))+0*V
# ---- skeleton reduced to what the shader turns: arm, forearm, leg, shin, head, foot (weights are smooth)
sk=json.load(open(f'{D}/rigs/default.mhskel'));wj=json.load(open(f'{D}/rigs/default_weights.mhw'))['weights'];B=sk['bones'];nv=len(V)
def W(names):
    o=np.zeros(nv)
    for n in names:
        for i,w in wj.get(n,[]): o[i]+=w
    return o
par={k:v['parent'] for k,v in B.items()}
def sub(root): return [k for k in B if k==root or any(True for _ in iter([0])) and anc(k,root)]
def anc(k,r):
    while k: 
        if k==r: return True
        k=par.get(k)
    return False
tot=np.maximum(1e-6,W(B.keys()));S={}
for n,(l,r) in {'arm':('upperarm01.L','upperarm01.R'),'fore':('lowerarm01.L','lowerarm01.R'),'hand':('wrist.L','wrist.R'),'leg':('upperleg01.L','upperleg01.R'),'shin':('lowerleg01.L','lowerleg01.R'),'foot':('foot.L','foot.R')}.items():
    S[n+'L']=W(sub(l))/tot;S[n+'R']=W(sub(r))/tot
S['clavL']=W(sub('clavicle.L'))/tot;S['clavR']=W(sub('clavicle.R'))/tot;S['neck']=W(sub('neck01'))/tot;S['head']=W(sub('head'))/tot
J=sk['joints'];jt=lambda o,n:o[J[n]].mean(0)
def F(gn): return G[gn]
body=F('body');bv=np.unique([q[0] for f in body for q in f])
# helper meshes have no weights of their own
nb=13380;near=cKDTree(V[:nb]).query(V)[1]
for k in S: S[k]=np.where(np.arange(nv)>=nb,S[k][near],S[k])
def rot(o,c,ax,a,w):
    ax=ax/np.linalg.norm(ax);d=o-c;t=(a*w)[:,None];return c+d*np.cos(t)+np.cross(ax,d)*np.sin(t)+ax*(d@ax)[:,None]*(1-np.cos(t))
def rest(o):
    """arms down, elbows nearly straight, feet a little apart, metres, soles on the ground"""
    for s,sg in (('L',1),('R',-1)):
        sh=jt(o,f'upperarm01.{s}____head');el=jt(o,f'lowerarm01.{s}____head');d=el-sh;a=np.arctan2(abs(d[0]),-d[1]);o=rot(o,sh,np.array([0,0,1.]),-sg*(a-np.radians(9)),S['arm'+s]*.86+S['clav'+s]*.14)
        el=jt(o,f'lowerarm01.{s}____head');wr=jt(o,f'wrist.{s}____head');d=wr-el;a=np.arctan2(sg*d[0],-d[1]);o=rot(o,el,np.array([0,0,1.]),-sg*(a-np.radians(3)),S['fore'+s])
        d=wr-el;b=np.arctan2(d[2],-d[1]);o=rot(o,el,np.array([1.,0,0]),(b-np.radians(6))*1.,S['fore'+s])
        hp=jt(o,f'upperleg01.{s}____head');kn=jt(o,f'lowerleg01.{s}____head');d=kn-hp;a=np.arctan2(sg*d[0],-d[1]);o=rot(o,hp,np.array([0,0,1.]),-sg*(a-np.radians(1.5)),S['leg'+s])
    o=o*.1;o[:,1]-=o[bv][:,1].min();o[:,2]-=o[J['spine03____head']].mean(0)[2]*.6;return o
TALL=[1.78,1.85,1.73,1.76,1.67,1.71,1.62,1.63]
MESH=[(lambda o,h:o*(h/o[bv][:,1].max()))(rest(person(p)),h) for p,h in zip(P,TALL)];JN=[]
for o in MESH: JN.append([jt(o,n+'____head').tolist() for n in ('upperarm01.L','lowerarm01.L','upperleg01.L','lowerleg01.L','foot.L','neck01','head','wrist.L')]);print('height',o[bv][:,1].max().round(3),[np.round(j,2).tolist() for j in JN[-1][:4]])
# ---- small mesh helpers; every part keeps the same faces for all eight people
def tris(faces): return np.array([[f[0],f[i],f[i+1]] for f in faces for i in range(1,len(f)-1)])
def adj(T,n):
    e=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]);e=np.vstack([e,e[:,::-1]]);A=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)).tocsr();A.data[:]=1;return diags(1/np.maximum(1,np.asarray(A.sum(1)).ravel()))@A
def nrm(p,T):
    a=np.cross(p[T[:,1]]-p[T[:,0]],p[T[:,2]]-p[T[:,0]]);n=np.zeros_like(p)
    for k in range(3): np.add.at(n,T[:,k],a)
    return n/np.maximum(1e-9,np.linalg.norm(n,axis=1))[:,None]
bT_v=tris([[q[0] for q in f] for f in body]);bT_t=tris([[q[1] for q in f] for f in body])
BN=[nrm(o,bT_v) for o in MESH];L=len(P);parts=[]
R=MESH[0];side=np.sign(R[:,0]);arm=np.maximum(S['armL'],S['armR']);fore=np.maximum(S['foreL'],S['foreR']);hand=np.maximum(S['handL'],S['handR']);leg=np.maximum(S['legL'],S['legR']);shin=np.maximum(S['shinL'],S['shinR']);foot=np.maximum(S['footL'],S['footR'])
def rel(o,j,a,b,k=1): return (o[:,k]-j[a][k])/(j[b][k]-j[a][k])
def add(name,feat,slot,idx,T,pos,nor=None,uv=None,shade=None,wt=None,extra=None):
    """idx: base vertex each new vertex takes its weights from; T: triangles in the new numbering; pos: list of 8 arrays"""
    nor=nor or [nrm(p,T) for p in pos];w=wt if wt is not None else np.stack([arm[idx],fore[idx],leg[idx],shin[idx],S['neck'][idx],foot[idx],side[idx],hand[idx]],1)
    parts.append(dict(name=name,feat=feat,slot=slot if np.ndim(slot) else np.full(len(idx),slot),T=T,pos=np.array(pos),nor=np.array(nor),uv=uv if uv is not None else np.zeros((len(idx),2)),w=w,ex=np.zeros(len(idx)) if extra is None else extra));print(name,len(idx),len(T))
def cut(mask,uvs=False):
    """faces of the body whose corners are all in the mask"""
    k=mask[bT_v].all(1);T,Tt=bT_v[k],bT_t[k]
    if not uvs: u,i=np.unique(T,return_inverse=True);return u,i.reshape(T.shape),None
    key=T.astype(np.int64)*100000+Tt;u,i=np.unique(key,return_inverse=True);return (u//100000).astype(int),i.reshape(T.shape),VT[u%100000]
def lev(f):
    """cut the body along the line f=0 (f>0 stays). New corners on the line are added to every per-vertex table, so hems are clean"""
    global MESH,BN,S,R,side,arm,fore,hand,leg,shin,foot,y,armt,fort,isb,near,hv
    k=(f[bT_v]>0);full=bT_v[k.all(1)];mid=bT_v[k.any(1)&~k.all(1)];new={};n0=len(R);IJ=[];T=[full]
    def pt(i,j):
        a=(min(i,j),max(i,j))
        if a not in new: new[a]=n0+len(IJ);IJ.append((a[0],a[1],f[a[0]]/(f[a[0]]-f[a[1]])))
        return new[a]
    ex=[]
    for t in mid:
        c=[]
        for q in range(3):
            a,b=t[q],t[(q+1)%3]
            if f[a]>0:c.append(a)
            if (f[a]>0)!=(f[b]>0): c.append(pt(a,b))
        ex+=[[c[0],c[i],c[i+1]] for i in range(1,len(c)-1)]
    if ex: T.append(np.array(ex))
    if IJ:
        I=np.array([q[0] for q in IJ]);Jx=np.array([q[1] for q in IJ]);t=np.array([q[2] for q in IJ]);e=lambda a:np.concatenate([a,(a[I].T*(1-t)+a[Jx].T*t).T])
        MESH=[e(o) for o in MESH];BN=[e(o) for o in BN]
        for q in S:S[q]=e(S[q])
        arm,fore,hand,leg,shin,foot,y,armt,fort=map(e,(arm,fore,hand,leg,shin,foot,y,armt,fort));R=MESH[0];side=np.concatenate([side,side[I]]);isb=np.concatenate([isb,np.zeros(len(I),bool)]);hv=np.concatenate([hv,np.zeros(len(I),bool)])
    T=np.vstack(T);u,i=np.unique(T,return_inverse=True);return u,i.reshape(T.shape),None
def pad(a): return np.concatenate([a,np.full(len(R)-len(a),-1.)])
hv=np.zeros(len(R),bool)
y=R[:,1];jr=JN[0];isb=np.arange(nv)<nb
armt=rel(R,jr,0,1);  # 0 shoulder .. 1 elbow
fort=rel(R,jr,1,7);knee=jr[3][1];ank=jr[4][1];hipy=jr[2][1];necky=jr[5][1]
# skin: head and neck, arms below the sleeve, legs below the shorts
sk_head=isb&(S['neck']>.02)|(isb&(arm<.5)&(y>necky-.09)&(abs(R[:,0])<.16));u,T,uv=cut(sk_head,1);add('head',0,3,u,T,[o[u] for o in MESH],[n[u] for n in BN],uv)
m=isb&(arm>.5)&(armt>.42)&(fort<.97);u,T,_=cut(m);add('arm',1,3,u,T,[o[u] for o in MESH],[n[u] for n in BN])          # hidden under long sleeves
m=isb&(fort>.90)&(arm>.5);u,T,_=cut(m);add('hand',0,3,u,T,[o[u] for o in MESH],[n[u] for n in BN])
m=isb&(leg>.5)&(y<knee+.112)&(y>ank-.005);u,T,_=cut(m);add('leg',2,3,u,T,[o[u] for o in MESH],[n[u] for n in BN])       # hidden under long trousers
# ---- cloth hangs: along a limb or trunk each section is at least nearly as wide as the one above
def cloth(mask,ease,hang,axis,iters=6,y0=None,flare=0.):
    """axis(o,j,ys)-> centre xz at height; returns idx, triangles and draped positions"""
    u,T,_=cut(mask);A=adj(T,len(u));out=[]
    bnd=np.zeros(len(u),bool);e=np.sort(np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);q,c=np.unique(e,axis=0,return_counts=True);bnd[q[c==1]]=1
    for v,(o,n) in enumerate(zip(MESH,BN)):
        p=o[u]+n[u]*ease;c=axis(o,JN[v],p[:,1]);d=p[:,[0,2]]-c;r=np.linalg.norm(d,axis=1);th=np.arctan2(d[:,1],d[:,0]);r0=r.copy()
        if hang>0:
            NT,NY=48,70;ys=p[:,1];lo,hi=ys.min(),ys.max();iy=np.clip(((hi-ys)/(hi-lo+1e-9)*(NY-1)),0,NY-1);it=(th+np.pi)/(2*np.pi)*NT;H=np.zeros((NY,NT))
            for dy in (0,1):
                for dt in (-1,0,1,2): np.maximum.at(H,(np.clip(iy.astype(int)+dy,0,NY-1),(it.astype(int)+dt)%NT),r)
            for k in range(1,NY): H[k]=np.maximum(H[k],H[k-1]*hang)
            for _ in range(3): H=(H*2+np.roll(H,1,1)+np.roll(H,-1,1))/4
            i0=iy.astype(int);t0=it.astype(int)%NT;ft=it-it.astype(int);fy=iy-i0;h=lambda a,b:H[np.clip(a,0,NY-1),b%NT];hh=(h(i0,t0)*(1-ft)+h(i0,t0+1)*ft)*(1-fy)+(h(i0+1,t0)*(1-ft)+h(i0+1,t0+1)*ft)*fy
            r=np.maximum(r,hh);p[:,[0,2]]=c+d/np.maximum(1e-6,r0)[:,None]*(r*(1+flare*np.clip(iy/NY-.6,0,1)))[:,None]
        for _ in range(iters): s=A@p;s[bnd]=p[bnd];p=p*.4+s*.6
        q=o[u]+n[u]*ease*.55;out_=((p-q)*n[u]).sum(1);p-=n[u]*np.minimum(0,out_)[:,None]
        for _ in range(2): s=A@p;s[bnd]=p[bnd];p=p*.6+s*.4
        out.append(p)
    return u,T,out,bnd
pel=isb&(arm<.1)&(y<hipy+.09)&(hand<.01)&(foot<.6)
legax=lambda o,j,ys:np.stack([np.interp(ys,[j[4][1],j[3][1],j[2][1]],[j[4][0],j[3][0],j[2][0]]),np.interp(ys,[j[4][1],j[3][1],j[2][1]],[j[4][2],j[3][2],j[2][2]])],1)
TRP={}
def trousers(low,ease,hang,name,feat):
    f=np.minimum(hipy+.02-y,y-low);f=np.where(pad(pel*1.)>0,f,-1.);u,T,_=lev(f);A=adj(T,len(u));out=[];bnd=np.zeros(len(u),bool);e=np.sort(np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);q,c=np.unique(e,axis=0,return_counts=True);bnd[q[c==1]]=1
    for v,(o,n) in enumerate(zip(MESH,BN)):
        fem=P[v][0]=='female';p=o[u]+n[u]*ease*(.6 if fem else 1);j=JN[v];crotch=j[2][1]-.09
        for sg in (1,-1):
            k=np.where((side[u]==sg)&(p[:,1]<crotch+.02))[0];c=legax(o,j,p[k][:,1]);c[:,0]*=sg;d=p[k][:,[0,2]]-c;r=np.linalg.norm(d,axis=1);th=np.arctan2(d[:,1],d[:,0]);NT,NY=28,60;hi,lo=crotch+.02,p[k][:,1].min();iy=(hi-p[k][:,1])/(hi-lo)*(NY-1);it=(th+np.pi)/(2*np.pi)*NT;H=np.zeros((NY,NT))
            for dy in (0,1):
                for dt in (-1,0,1,2): np.maximum.at(H,(np.clip(iy.astype(int)+dy,0,NY-1),(it.astype(int)+dt)%NT),r)
            hg=hang-(.010 if fem else 0)
            for a in range(1,NY): H[a]=np.maximum(H[a],H[a-1]*hg)
            for _ in range(4): H=(H*2+np.roll(H,1,1)+np.roll(H,-1,1))/4;H[1:-1]=(H[1:-1]*2+H[2:]+H[:-2])/4
            i0=np.clip(iy,0,NY-1).astype(int);t0=it.astype(int)%NT;ft=it-it.astype(int);hh=H[i0,t0]*(1-ft)+H[i0,(t0+1)%NT]*ft;w=np.clip(iy/8,0,1);nr=r+(np.maximum(r,hh)-r)*w;q=c+d/np.maximum(1e-6,r)[:,None]*nr[:,None];q[:,0]=np.where(sg*q[:,0]<.004,sg*.004,q[:,0]) if True else q[:,0];p[k,0]=q[:,0];p[k,2]=q[:,1]
        for _ in range(9): s=A@p;s[bnd]=p[bnd];p=p*.45+s*.55
        if name=='trousers':
            a,k=j[4][1]+.03,j[3][1];p[:,1]=np.where(p[:,1]<k,k-(k-p[:,1])*(k-.03)/(k-a),p[:,1]);t=np.clip((.16-p[:,1])/.13,0,1);cx=np.where(side[u]>0,1,-1)*j[4][0];p[:,0]=cx+(p[:,0]-cx)*(1+.10*t);p[:,2]+=.020*t*np.sign(p[:,2]-j[4][2]-.01)+.002*t
        out.append(p)
    TRP[name]=out
    add(name,feat,2,u,T,out,extra=bnd*1.)
trousers(knee+.07,.016,.994,'shorts',4);trousers(ank+.03,.014,.984,'trousers',5)
trunk=lambda o,j,ys:np.stack([np.zeros(len(ys)),np.interp(ys,[j[2][1],j[0][1]],[j[2][2]*.6,j[0][2]*.5])],1)
hem=hipy-.05
okk=pad((isb&(hand<.01)&(leg<.98)&(S['neck']<.9))*1.)>0
trk=np.minimum(y-hem,np.where(arm<.5,necky+.012-y-.060*np.clip(R[:,2]/.08,-.25,1)*(1-np.clip(abs(R[:,0])/.12,0,1)),1.));trk=np.minimum(trk,np.where(arm>.3,(.58-armt)*.25,1.));trk=np.where(okk,trk,-1.)
u,T,_=lev(trk);p=[o[u]+n[u]*.012 for o,n in zip(MESH,BN)]
e=np.sort(np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);q_,c_=np.unique(e,axis=0,return_counts=True);b=np.zeros(len(u),bool);b[q_[c_==1]]=1
def torso_drape(u,p):
    """shirt body: hangs from the chest; the sleeves keep their own shape"""
    out=[]
    for v,q in enumerate(p):
        q=q.copy();k=(arm[u]<.35);c=trunk(MESH[v],JN[v],q[:,1]);d=q[:,[0,2]]-c;r=np.linalg.norm(d,axis=1);th=np.arctan2(d[:,1],d[:,0]);fem=P[v][0]=='female';hang=.991 if not fem else .974;yy=q[:,1];top_=JN[v][0][1]-.10
        NT,NY=40,48;lo=yy.min();iy=np.clip((top_-yy)/(top_-lo)*(NY-1),-1,NY-1);it=(th+np.pi)/(2*np.pi)*NT;H=np.zeros((NY,NT));g=k&(iy>=0)
        for dy in (0,1):
            for dt in (-1,0,1,2): np.maximum.at(H,(np.clip(iy[g].astype(int)+dy,0,NY-1),(it[g].astype(int)+dt)%NT),r[g])
        tq=np.vstack([TRP['shorts'][v],TRP['trousers'][v]]);tq=tq[(tq[:,1]>lo-.01)];cq=trunk(MESH[v],JN[v],tq[:,1]);dq=tq[:,[0,2]]-cq;rq=np.linalg.norm(dq,axis=1)+.007;iq=np.clip((top_-tq[:,1])/(top_-lo)*(NY-1),0,NY-1);ia=(np.arctan2(dq[:,1],dq[:,0])+np.pi)/(2*np.pi)*NT
        for dy in (-1,0,1):
            for dt in (-1,0,1,2): np.maximum.at(H,(np.clip(iq.astype(int)+dy,0,NY-1),(ia.astype(int)+dt)%NT),rq)
        an=np.arange(NT)/NT*2*np.pi-np.pi;dirs=np.stack([np.cos(an),np.sin(an)],1)
        for a in range(NY):                                    # cloth bridges hollows: close to the convex outline of each section
            if H[a].max()<=0: continue
            pt=dirs*H[a][:,None];sup=(pt@dirs.T).max(0);hu=np.min(sup[None,:]/np.maximum(.05,dirs@dirs.T).clip(.05),axis=1);H[a]=np.maximum(H[a],H[a]*.3+hu*.7)
        for a in range(1,NY): H[a]=np.maximum(H[a],H[a-1]*hang)
        for _ in range(3): H=(H*2+np.roll(H,1,1)+np.roll(H,-1,1))/4
        for _ in range(3): H[1:-1]=(H[1:-1]*2+H[2:]+H[:-2])/4
        i0=np.maximum(0,iy).astype(int);t0=it.astype(int)%NT;ft=it-it.astype(int);fy=np.maximum(0,iy)-i0;h=lambda a,b:H[np.clip(a,0,NY-1),b%NT];hh=(h(i0,t0)*(1-ft)+h(i0,t0+1)*ft)*(1-fy)+(h(i0+1,t0)*(1-ft)+h(i0+1,t0+1)*ft)*fy
        w=np.clip(iy/6,0,1)*np.clip((.35-arm[u])/.25,0,1);nr=np.maximum(r,hh);r2=r+(nr-r)*w;q[:,[0,2]]=c+d/np.maximum(1e-6,r)[:,None]*r2[:,None];out.append(q)
    return out
A=adj(T,len(u));p=torso_drape(u,p)
for i in range(L):
    for _ in range(9): s=A@p[i];s[b]=p[i][b];p[i]=p[i]*.4+s*.6;s=A@p[i];s[b]=p[i][b];p[i]=p[i]*1.5-s*.5 if _<8 else p[i]
    if P[i][0]=='female':                                   # the cloth lies softly over the chest
        jy=JN[i][0][1];wb=np.exp(-((p[i][:,1]-(jy-.14))/.12)**2)*(p[i][:,2]>.05)*(arm[u]<.3)
        for _ in range(60): p[i]+=(A@p[i]-p[i])*wb[:,None]*.7
        fz=np.where((arm[u]<.35)&(p[i][:,2]>.0))[0];tq=cKDTree(p[i][fz][:,:2]);src=p[i][:,2].copy();cz=src[fz]
        for a in np.where(wb>.03)[0]:
            nb_=tq.query_ball_point(p[i][a,:2],.075);d2=((p[i][fz[nb_],:2]-p[i][a,:2])**2).sum(1);g=np.exp(-d2/.0022);p[i][a,2]=src[a]+(float((cz[nb_]*g).sum()/g.sum())+.010-src[a])*min(1,wb[a]*1.4)
    p[i]+=nrm(p[i],T)*.004
    sl=np.clip((armt[u]-.1)/.5,0,1)*(arm[u]>.5);p[i]+=BN[i][u]*(sl*(.012 if P[i][0]=='male' else .005))[:,None]      # sleeve stands off the arm
add('shirt',0,1,u,T,p,extra=b*1.)
u,T,_=lev(np.where(pad((isb&(arm>.4))*1.)>0,np.minimum(armt-.44,(.97-fort)),-1.));A=adj(T,len(u));b=np.zeros(len(u),bool);p=[]
for o,n in zip(MESH,BN):
    q=o[u]+n[u]*.014
    for _ in range(8): q=q*.5+(A@q)*.5
    p.append(q+n[u]*.003)
add('sleeve',3,1,u,T,p,extra=b*1.)
# skirt: rings from the waist
def skirt():
    NR,NS=9,36;out=[];idx=[];w=[]
    for v,o in enumerate(MESH):
        j=JN[v];pp=[];hy=j[2][1];k=isb&(arm<.1)&(hand<.01);q=o[k]
        for a in range(NR):
            t=a/(NR-1);yy=hy+.075-(hy+.075-(j[3][1]+.09))*t;sp=parts[[z['name'] for z in parts].index('shirt')]['pos'][v];sp=sp[abs(sp[:,0])<.23];q=np.vstack([o[k],sp[(arm[SU]<.2)[:len(sp)]] if False else sp[(sp[:,1]<hy+.12)]]);s=q[(abs(q[:,1]-max(yy,hy-.06))<.02)];cz=(s[:,2].max()+s[:,2].min())/2;rx=abs(s[:,0]).max()+.012;rz=(s[:,2].max()-s[:,2].min())/2+.014;f=1+.34*max(0,t-.25)
            if a: rx=max(rx,prx*.999);rz=max(rz,prz*.999)
            prx,prz=rx,rz
            for b in range(NS): th=b/NS*2*np.pi;wv=(1+.05*max(0,t-.3)*np.sin(th*9))*(1+.045*np.sin(2*th)**2*(1-t));pp.append([np.cos(th)*rx*f*wv,yy,cz+np.sin(th)*rz*f*wv])
        out.append(np.array(pp))
    T=[]
    for a in range(NR-1):
        for b in range(NS): i,k=a*NS+b,a*NS+(b+1)%NS;T+=[[i,k,i+NS],[k,k+NS,i+NS]]
    n=NR*NS;ii=np.arange(n);t=(ii//NS)/(NR-1);W8=np.zeros((n,8));W8[:,2]=np.clip(t*1.2,0,.8);W8[:,6]=np.clip(np.cos(ii%NS/NS*2*np.pi)*2.5,-1,1);add('skirt',6,2,ii,np.array(T),out,wt=W8,extra=((ii//NS)==NR-1)*1.)
skirt()
# shoes: trainers built around each foot
def shoes():
    NS,ST=18,13;out=[];T=[]
    for v,o in enumerate(MESH):
        pp=[]
        for sg in (1,-1):
            q=o[isb&(foot>.5)&(side==sg)];q=q[q[:,1]<.07];ax=np.array([sg*.16,1.]);ax/=np.linalg.norm(ax);pr=np.array([ax[1],-ax[0]]);c=q[:,[0,2]].mean(0);a=(q[:,[0,2]]-c)@ax;b=(q[:,[0,2]]-c)@pr;z0,z1=a.min()-.012,a.max()+.016;L_=z1-z0;w0=(np.percentile(b,97)-np.percentile(b,3))/2+.006;bc=(np.percentile(b,97)+np.percentile(b,3))/2
            for k in range(ST):
                t=k/(ST-1);tt=.5-.5*np.cos(np.pi*t);z=z0+L_*tt;w=w0*np.interp(tt,[0,.03,.12,.3,.5,.72,.88,.97,1],[.22,.5,.70,.74,.82,1,.9,.5,.16]);h=np.interp(tt,[0,.04,.15,.33,.5,.7,.88,.97,1],[.055,.082,.092,.095,.078,.058,.047,.036,.022]);sh=.012*sg*np.sin(np.pi*tt)*0
                for m_ in range(NS):
                    th=m_/NS*2*np.pi;cx,sy=np.cos(th),np.sin(th);x=np.sign(cx)*abs(cx)**.62*w*(1.06 if sy<0 else 1-.42*max(0,sy)**2);yy=.022+(h-.022)*max(0,sy)**.8 if sy>0 else .022*(1-min(1,-sy*2.2));xy=c+ax*z+pr*(x+bc);pp.append([xy[0],yy,xy[1]])
        out.append(np.array(pp))
    for f in (0,1):
        o0=f*NS*ST
        for k in range(ST-1):
            for m_ in range(NS): a,b=o0+k*NS+m_,o0+k*NS+(m_+1)%NS;T+=[[a,b,a+NS],[b,b+NS,a+NS]]
        for k,fl in ((0,0),(ST-1,1)):
            for m_ in range(1,NS-1): a=o0+k*NS;T.append([a,a+m_,a+m_+1] if fl else [a,a+m_+1,a+m_])
    T=np.array(T);n=nrm(out[0],T);ce=out[0][:NS*ST].mean(0)
    if ((out[0][:NS*ST]-ce)*n[:NS*ST]).sum()<0: T=T[:,::-1]
    n=2*NS*ST;w=np.zeros((n,8));w[:,2]=w[:,3]=w[:,5]=1;w[:,6]=np.where(np.arange(n)<NS*ST,1,-1);add('shoe',0,9,np.arange(n),T,out,wt=w)
shoes()
# ---- hair, grown from the scalp
hd=[JN[v][6] for v in range(L)];crown=[MESH[v][bv][:,1].max() for v in range(L)]
eye=R[14598:14742].mean(0);ey=eye[1];hv=isb&(S['neck']>.6);hc=np.array([0,(crown[0]+ey)/2+.004,R[hv&(y>ey)][:,2].mean()])
az=np.arctan2(R[:,0],R[:,2]-hc[2]);aaz=abs(az)
earp=R[hv&(abs(R[:,0])>.072)&(y>ey-.05)];exz=earp[:,2].mean();print('eye',eye,'crown',crown[0],'ear z',exz,'ear y',earp[:,1].min(),earp[:,1].max(),'hc',hc)
front=ey+.062;lowb=ey-.062                                                         # hairline over the forehead, nape
line=np.interp(aaz,[0,.45,.8,1.15,1.35,1.7,2.1,3.15],[front,front-.002,front-.012,ey+.012,ey-.018,ey+.004,ey-.05,lowb]);dz=R[:,2]-exz;ear=np.sqrt((dz/.030)**2+((y-ey+.014)/.044)**2)-1;ear=np.where(abs(R[:,0])>.045,ear*.03,1.)
y0y=y.copy();hv0=hv.copy()
def rnd(x,s):return np.modf(np.abs(np.sin(x*12.9898+s*78.233))*43758.5453)[0]
def hair(name,feat,line,thick,vol,smooth=5,fall=None):
    ln=np.minimum(y0y-line,ear);ln=np.where(hv0,ln,-1.);u,T,_=lev(np.concatenate([ln,np.full(len(R)-len(ln),-1.)]));A=adj(T,len(u));e=np.sort(np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);q,c=np.unique(e,axis=0,return_counts=True);bnd=np.zeros(len(u),bool);bnd[q[c==1]]=1;ed=bnd*1.
    for _ in range(3): ed=np.maximum(ed,(A@ed)*.95)
    out=[]
    for v,(o,n) in enumerate(zip(MESH,BN)):
        c=np.array([0,crown[v]-(crown[0]-hc[1]),hc[2]+(hd[v][2]-hd[0][2])]);d=o[u]-c;d/=np.linalg.norm(d,axis=1)[:,None];up=np.clip(d[:,1],0,1);fr=np.clip(d[:,2],0,1)
        t=thick+vol*(np.clip(up*1.7,0,1)**1.3*(1-.35*up)+.4*fr*up);t=t*(1-.72*np.clip(ed,0,1));tf=1+.16*np.sin(np.arctan2(d[:,0],d[:,2])*11+d[:,1]*9)+.12*np.sin(d[:,0]*31+d[:,1]*17);p=o[u]+(n[u]*.5+d*.5)*(t*tf)[:,None]
        for _ in range(smooth): s=A@p;s[bnd]=p[bnd];p=p*.5+s*.5
        q=o[u]+n[u]*.0035;dd=((p-q)*n[u]).sum(1);p-=n[u]*np.minimum(0,dd)[:,None]
        out.append(p)
    w=np.zeros((len(u),8));w[:,4]=1;add(name,feat,4,u,T,out,wt=w,extra=bnd*1.);return u
hair('hair_short',10,line,.013,.020);hair('hair_crop',11,line+.004,.005,.004,3)
wl=np.interp(aaz,[0,.5,.9,1.3,3.15],[front+.004,front-.002,ey+.02,ey-.03,lowb]);hair('hair_cap',12,wl,.014,.016)
hv0_=isb&(S['neck']>.3)
def fall_(name,feat,drop,width,tail=False,close=1.):
    """long hair: a curtain of rings that follows the head, neck and shoulders"""
    NR,NS=12,26;out=[];a0=1.12 if not tail else 0
    for v,o in enumerate(MESH):
        cy=crown[v];e0=cy-(crown[0]-ey);cz=hc[2]+(hd[v][2]-hd[0][2]);pp=[];bn=parts[[z['name'] for z in parts].index('shirt')]['pos'][v];bn=np.vstack([bn[abs(bn[:,0])<.17],o[hv0_&(y<ey-.05)]]);cp=parts[[z['name'] for z in parts].index('hair_cap')]['pos'][v]
        for a in range(NR):
            t=a/(NR-1);yy=e0+.055-(drop+.055)*t
            for b in range(NS):
                s=b/(NS-1)*2-1
                if tail: th=(b/(NS-1))*2*np.pi;rr=(.021+.020*np.sin(np.pi*min(1,t*1.15+.08))*width)*(1-.5*t**4);bend=.018*np.sin(t*2.6);pp.append([np.cos(th)*rr*1.1,yy+.03,cz-.108-.052*np.sin(np.pi*min(1,t*1.7))**.8+.02*t+np.sin(th)*rr+bend]);continue
                th=np.pi+s*(np.pi-a0*(1+(.62 if drop>.2 else .02)*min(1,t*1.4)));rx=.088+.012*np.sin(np.pi*min(1,t*1.3))*width;rz=.108;x=np.sin(th)*rx;z=cz+np.cos(th)*rz
                if yy>e0-.045:
                    di=np.array([np.sin(th),np.cos(th)]);ck=cp[abs(cp[:,1]-yy)<.014][:,[0,2]]-[0,cz];k=abs(ck@np.array([-di[1],di[0]]))<.016;k&=(ck@di)>0
                    if k.any(): m_=(ck@di)[k].max()+.0025;u_=np.clip((yy-e0+.045)/.05,0,1);rr=np.hypot(x,z-cz);f=(rr*(1-u_)+m_*u_)/rr;x*=f;z=cz+(z-cz)*f
                sl=bn[(abs(bn[:,1]-yy)<.034)]
                if len(sl) and t>.2:   # stay outside neck and shoulders
                    di=np.array([x,z-cz]);di/=np.linalg.norm(di);q=sl[:,[0,2]]-[0,cz];pr=q@di;of=abs(q@np.array([-di[1],di[0]]))
                    k=(of<.05)&(pr>0)
                    if k.any(): need=pr[k].max()+.020;cur=np.hypot(x,z-cz);f=max(1,min(need,.31 if z<cz else .19)/cur);x*=f;z=cz+(z-cz)*f
                wv=.004*np.sin(th*13+t*5)+.003*np.sin(th*29);x*=1+wv*8*t;z+=wv*t;tip=(1-close*.16*max(0,t-.75)*4*(1 if t>.75 else 0));pp.append([x*tip,yy-.012*np.sin(th*7)*t,z])
        q=np.array(pp).reshape(NR,NS,3)
        for _ in range(3): q[1:-1]=(q[1:-1]*2+q[2:]+q[:-2])/4;q[:,1:-1]=(q[:,1:-1]*2+q[:,2:]+q[:,:-2])/4
        out.append(q.reshape(-1,3))
    T=[]
    for a in range(NR-1):
        for b in range(NS-1): i=a*NS+b;T+=[[i,i+1,i+NS],[i+1,i+NS+1,i+NS]]
    T=np.array(T);n0=nrm(out[4],T);cc=out[4].mean(0)
    if ((out[4]-cc)*n0*[1,0,1]).sum()<0: T=T[:,::-1]
    if not tail: T=np.vstack([T])
    n=NR*NS;w=np.zeros((n,8));tt=(np.arange(n)//NS)/(NR-1);w[:,4]=1-np.clip((tt*(drop+.055)-.13)/.16,0,.75);add(name,feat,4,np.arange(n),T,out,wt=w,extra=(tt>.99)*1.)
fall_('hair_long',13,.30,1.);fall_('hair_bob',14,.115,.75,close=.6);fall_('hair_tail',15,.26,1.,True)
# hats, glasses, phone and bags are simple shapes placed on each head
def place(name,feat,slot,f,wt):
    ps,T,ex=[],None,None
    for v in range(L): p,T,ex=f(v);ps.append(p)
    n=len(ps[0]);w=np.zeros((n,8));w[:]=wt;add(name,feat,slot,np.arange(n),np.array(T),ps,wt=w,extra=ex)
def lathe(pr,ns,sx=1,sz=1,c=(0,0,0)):
    p=[[np.cos(a)*r*sx+c[0],h+c[1],np.sin(a)*r*sz+c[2]] for r,h in pr for a in np.arange(ns)/ns*2*np.pi];T=[]
    for i in range(len(pr)-1):
        for b in range(ns): k,q=i*ns+b,i*ns+(b+1)%ns;T+=[[k,k+ns,q],[q,k+ns,q+ns]]
    return np.array(p),np.array(T)
def headc(v): return crown[v],hc[2]+(hd[v][2]-hd[0][2])
def cap(v):
    c,z=headc(v);c-=.004;p,T=lathe([(.099,-.088),(.1,-.06),(.094,-.03),(.074,0),(.04,.016),(.001,.02)],24,.96,1.24,(0,c,z-.006));k=len(p);q=[];
    for a in range(9): th=(a/8-.5)*2.3;q+=[[np.sin(th)*.088,c-.092,z+np.cos(th)*.112],[np.sin(th)*.098,c-.1-.012*np.cos(th*1.2),z+.105+np.cos(th)*.088]]
    t=[]
    for a in range(8): i=k+a*2;t+=[[i,i+1,i+2],[i+2,i+1,i+3],[i,i+2,i+1],[i+2,i+3,i+1]]
    return np.vstack([p,q]),np.vstack([T,t]),None
place('cap',20,10,cap,[0,0,0,0,1,0,0,0])
def sunhat(v): c,z=headc(v);p,T=lathe([(.170,-.080),(.14,-.070),(.104,-.066),(.1,-.04),(.092,-.005),(.06,.02),(.001,.022)],26,.96,1.2,(0,c,z-.004));T=np.vstack([T,T[:52*2,::-1]]);return p,T,None
place('sunhat',21,11,sunhat,[0,0,0,0,1,0,0,0])
def shades(v):
    o=MESH[v];E=[o[14598:14670].mean(0),o[14670:14742].mean(0)];p=[];T=[]
    for e in E:
        sg=np.sign(e[0]);k=len(p);zf=o[14598:14742][:,2].max()+.011;p.append([e[0]*1.06,e[1]-.002,zf+.004])
        for a in range(12): th=a/12*2*np.pi;sq=lambda q:np.sign(q)*abs(q)**.7;dx=sq(np.cos(th))*.027;p.append([e[0]*1.06+dx,e[1]-.001+sq(np.sin(th))*.0195,zf-.006-.35*max(0,sg*dx)])
        for a in range(12): b=(a+1)%12;T.append([k,k+1+a,k+1+b])
        k=len(p);x0=e[0]*1.06+sg*.027;xe=sg*(abs(o[hv&(abs(y-ey)<.02)][:,0]).max()+.001)
        for (x,z) in ((x0,zf-.014),(xe,exz+.012)): p+=[[x,e[1]+.007,z],[x,e[1]+.001,z]]
        T+=[[k,k+1,k+2],[k+2,k+1,k+3],[k,k+2,k+1],[k+2,k+3,k+1]]
    k=len(p);zf=o[14598:14742][:,2].max()+.008
    for x in (-.008,.008): p+=[[x,E[0][1]+.008,zf+.004],[x,E[0][1]+.003,zf+.004]]
    T+=[[k,k+1,k+2],[k+2,k+1,k+3]];return np.array(p),np.array(T),None
place('shades',22,12,shades,[0,0,0,0,1,0,0,0])
def box(c,s,r=.0):
    p=[];T=[]
    for ax in range(3):
        for sg in (1,-1):
            k=len(p);a,b=(ax+1)%3,(ax+2)%3
            for (i,j) in ((-1,-1),(1,-1),(1,1),(-1,1)): q=np.zeros(3);q[ax]=sg;q[a]=i;q[b]=j;p.append(q*s/2+c)
            T+=[[k,k+1,k+2],[k,k+2,k+3]] if sg>0 else [[k,k+2,k+1],[k,k+3,k+2]]
    return np.array(p),np.array(T)
def phone(v): h=MESH[v][isb&(hand>.9)&(side<0)].mean(0);p,T=box(h+[0.012,-.045,.022],np.array([.012,.145,.07]));return p,T,None
place('phone',23,13,phone,[1,1,0,0,0,0,-1,1])
def pack(v):
    o=MESH[v];s=o[isb&(arm<.3)];sh=JN[v][0][1];q=[];bz=s[abs(s[:,1]-(sh-.15))<.05][:,2].min();pr=[(.02,-.44),(.1,-.43),(.125,-.38),(.128,-.2),(.115,-.05),(.075,.0),(.01,.012)];p,T=lathe(pr,18,1.12,.62,(0,sh+.02,bz-.07));return p,T,None
place('pack',24,14,pack,[0,0,0,0,0,0,0,0])
def purse(v):
    o=MESH[v];h=JN[v][2];x=-(abs(o[isb&(leg>.2)&(abs(y-hipy)<.06)][:,0]).max()+.045);p,T=box(np.array([x,h[1]+.0,h[2]+.01]),np.array([.07,.17,.23]));sh=JN[v][0];k=len(p);a=np.array([[sh[0]*.55,sh[1]+.075,0],[x*.35,sh[1]-.18,.0],[x,h[1]+.08,h[2]]]);q=[];t=[]
    return p,T,None
place('purse',25,14,purse,[0,0,0,0,0,0,0,0])
# eyes
u=np.arange(14598,14742);ef=F('helper-l-eye')+F('helper-r-eye');T0=tris([[q[0] for q in f] for f in ef]);uu,ii=np.unique(T0,return_inverse=True);TT=ii.reshape(T0.shape);ex=np.zeros(len(uu));ps=[o[uu] for o in MESH]
w=np.zeros((len(uu),8));w[:,4]=1;z0=R[uu];cx=np.where(z0[:,0]>0,R[14598:14670][:,0].mean(),R[14670:14742][:,0].mean());cyv=R[14598:14742][:,1].mean();uv=np.stack([(z0[:,0]-cx)/.015,(z0[:,1]-cyv)/.015],1)
add('eye',0,8,uu,TT,ps,uv=uv,wt=w)
# ---- where things press together there is less light
allp=[np.vstack([q['pos'][v] for q in parts if q['feat'] in (0,1,5)]) for v in range(L)];alln=[np.vstack([q['nor'][v] for q in parts if q['feat'] in (0,1,5)]) for v in range(L)]
for q in parts:
    acc=0
    for v in (0,4):
        t=cKDTree(allp[v]);P0,N0=q['pos'][v],q['nor'][v];o=np.zeros(len(P0));dd,ii=t.query(P0+N0*.004,k=160,distance_upper_bound=.13)
        ok=np.isfinite(dd);jj=np.where(ok,ii,0);dv=allp[v][jj]-P0[:,None];l=np.linalg.norm(dv,axis=2)+1e-6;c=np.clip((dv*N0[:,None]).sum(2)/l-.12,0,1)*ok*(l>.012);fc=np.clip(-(alln[v][jj]*dv).sum(2)/l,0,1);o=(c*fc*(1-l/.14).clip(0)).sum(1);acc=acc+o
    m=acc/2;q['ao']=np.clip(1-m/14,.35,1)
print('ao',[(q['name'],round(float(q['ao'].min()),2),round(float(q['ao'].mean()),2)) for q in parts])
lip=np.unique([i for n in ('oris01','oris03.L','oris03.R','oris05','oris07.L','oris07.R') for i,w in wj[n] if w>.6]);FACE=[]
for o in MESH: e=o[14598:14670].mean(0);q=o[lip];FACE.append([float(a) for a in (e[0],e[1],o[14598:14670][:,2].max(),q[:,1].mean(),q[:,2].max(),abs(q[:,0]).max())])
print('face',np.round(FACE,3).tolist())
off=0;js=[]
for q in parts:
    b=np.concatenate([q['pos'].astype('f4').ravel(),q['nor'].astype('f4').ravel(),q['uv'].astype('f4').ravel(),q['w'].astype('f4').ravel(),q['ao'].astype('f4').ravel(),q['ex'].astype('f4').ravel(),q['slot'].astype('f4').ravel(),q['T'].astype('f4').ravel()]);b.tofile(f"{OUT}/{q['name']}.bin");js.append(dict(name=q['name'],feat=q['feat'],n=q['pos'].shape[1],t=len(q['T'])))
json.dump(dict(parts=js,joints=JN,eye=eye.tolist(),crown=crown,face=FACE),open(f'{OUT}/people.json','w'))
