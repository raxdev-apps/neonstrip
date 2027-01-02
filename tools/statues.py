#!/usr/bin/env python3
"""The marble of the house Imperator: python3 tools/statues.py [name ...]. Sculpts our own figures out of round shapes (a distance field), turns them into a fine skin, thins it out and bakes the shade of the folds. Writes map/marble.bin:
uint32 number of figures; per figure: uint32 corners, uint32 triangles, float32 x0 y0 z0 dx dy dz; then per figure: int16 x y z ao (xyz over the box, ao 0..32767), int8 nx ny nz 0, uint16 triangles (padded to 4 bytes).
Figures in order: fortuna, emperor, bust, seahorse, horse, and light ones for outside: horse2, emperor2, seahorse2, fortuna2. map/lion.bin and map/liberty.bin in the same form: lion, lion2; liberty, liberty2. Needs numpy, scikit-image, fast_simplification."""
import sys,numpy as np
from skimage.measure import marching_cubes
import fast_simplification
V=lambda *a:np.array(a,np.float32)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def ln(p): return np.sqrt((p*p).sum(-1))
def sph(p,c,r): return ln(p-V(*c))-r
def rot(ax,ay,az):
    cx,sx,cy,sy,cz,sz=np.cos(ax),np.sin(ax),np.cos(ay),np.sin(ay),np.cos(az),np.sin(az)
    return (np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])).astype(np.float32)
def ell(p,c,r,R=None):
    q=p-V(*c)
    if R is not None: q=q@R
    r=V(*r); k0=ln(q/r); k1=ln(q/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-6)
def cone(p,a,b,ra,rb):
    a=V(*a);b=V(*b);d=b-a;h=np.clip(((p-a)@d)/(d@d),0,1); return ln(p-a-h[...,None]*d)-(ra+(rb-ra)*h)
def chain(p,P,R,k=.02):
    o=None
    for i in range(len(P)-1):
        c=cone(p,P[i],P[i+1],R[i],R[i+1]); o=c if o is None else smin(o,c,k)
    return o
def box(p,c,h,r=.0,R=None):
    q=p-V(*c)
    if R is not None: q=q@R
    q=np.abs(q)-V(*h)+r; return ln(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def face(p,c,s=1,hair=1,turn=0,beard=0):
    """a head of classical build, looking to +z"""
    R=rot(0,turn,0);q=(p-V(*c))@R/s;X,Y,Z=q[...,0],q[...,1],q[...,2];A=np.abs(X);m=np.stack([A,Y,Z],-1)
    d=ell(q,(0,.03,-.01),(.078,.098,.096)); d=smin(d,ell(q,(0,-.045,.022),(.056,.075,.066)),.03); d=smin(d,ell(q,(0,-.098,.056),(.022,.017,.018)),.022)
    d=smin(d,cone(m,(.016,.032,.078),(.056,.030,.055),.010,.010),.018)             # brow
    d=smax(d,-ell(m,(.032,.011,.090),(.020,.012,.017)),.010); d=smin(d,ell(m,(.031,.010,.0665),(.0135,.0115,.013)),.002); d=smin(d,cone(m,(.018,.0185,.0775),(.046,.0165,.068),.0032,.0032),.002); d=smin(d,cone(m,(.019,.0015,.0765),(.044,.003,.068),.0026,.0026),.002)  # eyes
    d=smin(d,cone(q,(0,.030,.084),(0,-.022,.104),.0075,.0125),.010); d=smin(d,ell(m,(.011,-.026,.093),(.009,.007,.010)),.006)
    d=smin(d,ell(q,(0,-.060,.074),(.026,.020,.016)),.014); d=smin(d,ell(m,(.007,-.0535,.0885),(.014,.0048,.006)),.003); d=smin(d,ell(q,(0,-.0655,.0875),(.015,.0055,.006)),.003); d=smax(d,-ell(q,(0,-.0592,.0945),(.021,.0016,.006)),.002); d=smin(d,ell(m,(.045,-.030,.048),(.024,.024,.026)),.03)
    d=smin(d,ell(m,(.080,.002,-.008),(.010,.030,.018)),.006)
    w=.006*np.sin(Y*95+X*40*np.sin(Z*30)+Z*60)+.004*np.sin(X*120+Z*80)
    if hair==1: # parted, drawn back into a knot
        h=ell(q,(0,.052,-.022),(.094,.096,.104))+w; h=smax(h,(Z*.9+Y*-.55-.030)+.10*A,.012); d=smin(d,h,.006); d=smin(d,ell(q,(0,.040,-.135),(.046,.044,.045))+w,.015); d=smin(d,ell(q,(0,.125,-.02),(.034,.030,.034))+w*.7,.02)
        t=np.abs(Z*.35-(Y-.092))-.010; d=np.minimum(d,smax(ell(q,(0,.05,-.018),(.104,.108,.112)),t,.004))
    if hair==2: # short locks and a wreath
        h=ell(q,(0,.050,-.018),(.088,.094,.102))+w*1.2; h=smax(h,(Z*.9+Y*-.75-.014),.010); d=smin(d,h,.005)
        for i in range(26):
            a=(i+.5)/26*5.5+.39-3.14; y=.072+.014*np.cos(a); c=(np.sin(a+3.14)*.094,y,-np.cos(a+3.14)*-.100-.014); d=np.minimum(d,ell(q,c,(.011,.030,.019),rot(0,a,.5*(1 if i%2 else -1))))
    if beard: d=smin(d,ell(q,(0,-.085,.045),(.058,.055,.045))+w*1.3,.02)
    return d*s
def wing(p,root,s):
    """three rows of feathers that fan out from a lifted arm; s = side"""
    A=[np.array(q,np.float32) for q in ((0,0,0),(s*.17,.24,-.05),(s*.37,.44,-.08),(s*.47,.50,-.09))]; o=None
    at=lambda t:(A[3]*(1-t*3)+A[2]*t*3) if t<1/3 else (A[2]*(2-t*3)+A[1]*(t*3-1)) if t<2/3 else (A[1]*(3-t*3)+A[0]*(t*3-2))
    for row,(n,L,w,z) in enumerate([(13,.72,.050,-.035),(12,.46,.046,-.012),(10,.24,.042,.010)]):
        for i in range(n):
            t=i/(n-1); a=1.32-2.55*t**.85; l=L*(1-.38*t); b=at(t)+V(*root); dx,dy=s*np.cos(a),np.sin(a); R=rot(0,0,np.arctan2(dy,dx))@rot(.35*s,0,0); e=(b[0]+dx*l*.5,b[1]+dy*l*.5,b[2]+z-.10*t)
            c=ell(p,e,(l*.56,w*(1-.2*t),.013),R); q=(p-V(*e))@R; c=c+.004*np.exp(-(q[...,1]/.006)**2); o=c if o is None else smin(o,c,.006)
    return smin(o,chain(p,[a+V(*root) for a in A],[.07,.062,.050,.030],.03),.025)
def fortuna(p):
    X,Y,Z=p[...,0],p[...,1],p[...,2]
    # torso under a thin dress, weight on the right leg
    d=ell(p,(.01,1.30,0),(.155,.20,.108)); d=smin(d,ell(p,(0,1.10,0),(.118,.16,.092)),.06); d=smin(d,ell(p,(-.015,.93,-.005),(.172,.15,.128)),.08)
    for s in(-1,1): d=smin(d,ell(p,(s*.072,1.335,.088),(.062,.064,.060)),.025); d=smin(d,sph(p,(s*.165,1.435,-.005),.058),.05)
    d=smin(d,cone(p,(0,1.42,-.005),(.01,1.575,.012),.056,.047),.04)
    # skirt: two thighs under cloth, folds running down, wind from the front
    sk=cone(p,(-.085,.90,.0),(-.10,.08,-.02),.125,.150); sk=smin(sk,cone(p,(.085,.90,.02),(.12,.52,.12),.118,.098),.10); sk=smin(sk,cone(p,(.12,.52,.12),(.11,.06,-.01),.098,.150),.10); sk=smin(sk,cone(p,(0,.80,-.06),(.03,.06,-.20),.12,.19),.16)
    a=np.arctan2(X,Z+.05); g=np.clip((1.0-Y)/.9,0,1); f=np.sin(a*15+Y*3+1.4*np.sin(Y*3.1+a*2)); f2=np.sin(a*31-Y*5+f); k=np.clip(1-np.exp(-((X-.11)**2+(Y-.56)**2)*26)*.95,0,1)*np.clip(1.15-np.exp(-((X-.09)**2+(Y-.78)**2)*20)*.9,0,1); d=smin(d,sk-(.024*f+.007*f2)*g*k,.05)
    d=smax(d,-(Y-.015),.01)
    cr=np.exp(-((Y-1.18)/.16)**2); d=d-.006*np.sin(Y*130+X*30*np.sin(X*9))*np.exp(-((Y-1.02)/.07)**2)-.006*np.sin(a*26+Y*12)*cr
    d=np.minimum(d,smax(np.abs(Y-1.145-.01*np.cos(a))-.012,ell(p,(0,1.14,0),(.140,.20,.114)),.006))    # girdle
    # mantle: a thick roll across the hips, over the left arm and blown behind
    t=np.linspace(0,1,9); M=[(-.19+.40*q,.90+.10*np.sin(q*3)+.13*q,.10*np.sin(q*3.14)+.07) for q in t]; d=smin(d,chain(p,M,[.045]*9,.03)-.010*np.sin((X*.8+Y)*95+Z*40),.02)
    M=[(.21,1.02,.02),(.30,.86,-.05),(.33,.60,-.14),(.31,.34,-.20),(.36,.12,-.26)]; d=smin(d,chain(p,M,[.05,.06,.055,.07,.03],.05)-.014*np.sin(X*75+Z*55+Y*7),.03)
    M=[(-.18,1.42,-.07),(-.10,1.20,-.17),(-.16,.85,-.24),(-.10,.45,-.30),(-.20,.12,-.34)]; d=smin(d,chain(p,M,[.05,.10,.13,.15,.05],.08)-.018*np.sin(X*60+Y*6),.05)
    # right arm lifted with a coin, left arm round the horn of plenty
    arm=chain(p,[(-.170,1.435,0),(-.335,1.55,.07),(-.350,1.80,.15)],[.050,.041,.027],.02); arm=smin(arm,ell(p,(-.352,1.855,.165),(.026,.044,.018)),.015)
    for i in range(4): arm=smin(arm,cone(p,(-.368+.011*i,1.885,.168),(-.376+.016*i,1.935+.006*(i%3),.172),.0085,.0065),.006)
    arm=smin(arm,cone(p,(-.332,1.85,.172),(-.310,1.895,.185),.009,.007),.006); d=smin(d,arm,.02); q=(p-V(-.352,1.985,.185))@rot(1.35,0,.2); d=np.minimum(d,np.maximum(np.hypot(q[...,0],q[...,2])-.068,np.abs(q[...,1])-.010)); d=np.minimum(d,np.maximum(np.abs(np.hypot(q[...,0],q[...,2])-.060)-.006,np.abs(q[...,1])-.015))
    arm=chain(p,[(.170,1.435,0),(.262,1.20,-.01),(.200,1.13,.185)],[.050,.042,.028],.02); arm=smin(arm,ell(p,(.180,1.135,.215),(.032,.022,.034)),.015); d=smin(d,arm,.02)
    H=[(.10,.93,.215),(.17,1.00,.235),(.235,1.15,.215),(.275,1.34,.175),(.305,1.52,.150)]; h=chain(p,H,[.012,.032,.056,.080,.105],.03); h=h-.005*np.sin((Y*.9+X*.5)*120); d=np.minimum(d,h)
    rs=np.random.RandomState(4)
    for i in range(24):
        u=rs.rand()*6.28;v=rs.rand()**.6*.105; d=np.minimum(d,sph(p,(.315+np.cos(u)*v,1.60+rs.rand()*.10*(1-v/.11),.147+np.sin(u)*v),.026+rs.rand()*.016))
    for i in range(7): a_=i*.9; d=np.minimum(d,ell(p,(.315+np.cos(a_)*.115,1.57,.147+np.sin(a_)*.115),(.018,.050,.030),rot(0,-a_,-.7*np.cos(a_))))
    d=smin(d,wing(p,(-.06,1.36,-.11),-1),.02); d=smin(d,wing(p,(.06,1.36,-.11),1),.02)
    for s,x,z in((-1,-.10,.14),(1,.13,.17)): d=smin(d,ell(p,(x,.030,z),(.042,.030,.085)),.02)
    # she stands on the globe with a belt of stars
    gl=sph(p,(0,-.40,0),.42); gl=np.minimum(gl,smax(np.abs(p@V(.35,.92,.17)+.37)-.045,sph(p,(0,-.40,0),.435),.01))
    for i in range(14):
        a_=i/14*6.283; n=V(.35,.92,.17);n/=np.sqrt(n@n);u=np.cross(n,V(0,0,1));u/=np.sqrt(u@u);v=np.cross(n,u);c=V(0,-.40,0)+(u*np.cos(a_)+v*np.sin(a_))*.433; gl=np.minimum(gl,sph(p,c,.018))
    return np.minimum(smax(d,-sph(p,(0,-.40,0),.40),.01),gl)
def emperor(p,cut=0):
    X,Y,Z=p[...,0],p[...,1],p[...,2];a=np.arctan2(X,Z)
    d=ell(p,(0,1.33,0),(.195,.205,.130)); d=smin(d,ell(p,(0,1.12,0),(.152,.17,.112)),.07); d=smin(d,ell(p,(0,.99,0),(.168,.11,.120)),.05)
    for s in(-1,1): d=smin(d,ell(p,(s*.082,1.375,.085),(.085,.062,.052)),.018); d=smin(d,sph(p,(s*.215,1.455,-.005),.078),.05)
    for y in(1.20,1.135,1.07):
        for s in(-1,1): d=smin(d,ell(p,(s*.038,y,.098),(.036,.028,.022)),.010)
    for s in(-1,1): d=smin(d,cone(p,(s*.13,1.24,.07),(s*.06,1.02,.105),.018,.012),.02)
    d=np.minimum(d,smax(np.abs(Y-.985+.02*np.cos(a))-.016,ell(p,(0,.98,0),(.188,.2,.138)),.006)); d=np.minimum(d,ell(p,(0,1.30,.128),(.030,.034,.014)))   # belt, a sun on the breast
    for i in range(12): b=i/12*6.283; d=np.minimum(d,cone(p,(0,1.30,.133),(np.cos(b)*.052,1.30+np.sin(b)*.052,.128),.006,.003))
    d=smin(d,cone(p,(0,1.45,-.005),(0,1.585,.01),.068,.060),.04)
    for s in(-1,1):   # leather strips at the shoulders
        for i in range(7):
            b=-1.2+i*.4; d=np.minimum(d,box(p,(s*(.285+.0*i),1.375,.075*np.sin(b)*1.15-.005),(.010,.075,.021),.006,rot(0,0,s*.28)))
    # strips of the skirt in two rows, tunic below
    sk=cone(p,(0,.95,0),(0,.60,0),.165,.215); sk=smax(smax(sk,-(Y-.60),.01),Y-.98,.01); d=smin(d,sk-.014*np.sin(a*17)*np.clip((.95-Y)*4,0,1),.02)
    for row,(n,y0,y1,r0,r1) in enumerate([(20,.97,.80,.178,.205),(20,.95,.67,.172,.222)]):
        for i in range(n):
            b=(i+row*.5)/n*6.283; u=V(np.sin(b),0,np.cos(b)*.82); m=(y0+y1)/2; r=(r0+r1)/2+.006*(1-row); c=(u[0]*r,m,u[2]*r); d=np.minimum(d,box(p,c,(.024,(y0-y1)/2,.008),.006,rot(0,b,0)@rot((r1-r0)/(y0-y1)*-1,0,0)))
    # legs: standing right, left set back; boots
    d=smin(d,chain(p,[(-.095,.75,.01),(-.105,.48,.035),(-.108,.42,.03),(-.115,.30,-.0),(-.115,.09,.0)],[.088,.062,.056,.062,.036],.03),.02); d=smin(d,chain(p,[(.095,.75,.0),(.135,.49,.05),(.14,.43,.035),(.155,.30,-.07),(.16,.10,-.13)],[.088,.062,.056,.061,.036],.03),.02)
    for x,z,t,h in((-.118,.035,-.15,.03),(.165,-.085,.35,.045)): R=rot(.16 if x>0 else 0,t,0); d=smin(d,ell(p,(x,h,z+.02),(.044,.036,.115),R),.03); 
    for x,z,y in((-.115,0,.30),(.155,-.07,.30)): d=np.minimum(d,smax(np.abs(Y-y-.02)-.016,ln(p[...,[0,2]]-V(x,z))-.070,.008))
    d=np.minimum(d,chain(p,[(-.26,.0,-.10),(-.25,.35,-.10),(-.22,.62,-.08)],[.085,.070,.055],.05)-.006*np.sin(Y*60+a*6))   # the trunk every marble needs
    # right arm lifted to greet, left arm with the staff and the cloak
    arm=chain(p,[(-.215,1.455,0),(-.420,1.50,.10),(-.545,1.70,.25)],[.066,.050,.033],.02); arm=smin(arm,ell(p,(-.570,1.755,.287),(.030,.046,.022),rot(.3,0,.25)),.015)
    for i in range(4): arm=smin(arm,cone(p,(-.592+.014*i,1.785,.305),(-.606+.019*i,1.845+.008*(i%3),.325),.0105,.008),.006)
    arm=smin(arm,cone(p,(-.548,1.752,.30),(-.520,1.795,.325),.011,.009),.006); d=smin(d,arm,.02)
    arm=chain(p,[(.215,1.455,0),(.325,1.20,-.01),(.335,1.10,.20)],[.066,.052,.034],.02); arm=smin(arm,sph(p,(.335,1.10,.245),.040),.015); d=smin(d,arm,.02); d=np.minimum(d,cone(p,(.335,.03,.25),(.335,1.80,.25),.0135,.0135)); d=np.minimum(d,sph(p,(.335,1.83,.25),.036)); d=np.minimum(d,ell(p,(.335,1.90,.25),(.018,.05,.018)))
    f=.014*np.sin((X*.7+Y*.35-Z*.5)*85); M=[(-.19,1.50,.03),(-.06,1.46,.11),(.10,1.49,.10),(.22,1.53,.02)]; d=smin(d,chain(p,M,[.035,.040,.045,.060],.03)-f*.8,.015); d=np.minimum(d,ell(p,(-.17,1.475,.085),(.030,.030,.014)))
    M=[(.20,1.50,-.07),(.10,1.30,-.16),(.10,.90,-.21),(.12,.50,-.25),(.15,.22,-.27)]; c=chain(p,M,[.07,.13,.16,.19,.16],.08); c=smin(c,chain(p,[(-.12,1.47,-.08),(-.06,1.1,-.17),(-.04,.6,-.22),(-.03,.25,-.25)],[.05,.11,.14,.13],.08),.1); c=smax(c,-(Y-.16-.05*np.sin(X*9)),.02); d=smin(d,c-.020*np.sin(X*52+Y*5+2*np.sin(Y*2.5)),.03)
    M=[(.30,1.28,-.06),(.37,1.16,.06),(.375,.95,.02),(.36,.70,-.04),(.37,.52,-.04)]; d=smin(d,chain(p,M,[.05,.055,.06,.07,.03],.05)-.014*np.sin(X*70+Z*50+Y*5),.02)
    d=np.minimum(d,smax(np.maximum(np.hypot(X,Z+.03)-.44,np.abs(Y+.03)-.035),-9,.01))
    return d
def bust(p):
    X,Y,Z=p[...,0],p[...,1],p[...,2]; d=emperor(p); keep=ell(p,(0,1.56,0),(.245,.36,.30)); d=smax(d,keep,.01)
    d=np.minimum(d,chain(p,[(0,1.26,-.01),(0,1.17,-.01),(0,1.13,-.01)],[.06,.045,.06],.02)); return np.minimum(d,np.maximum(np.hypot(X,Z+.01)-.115,np.abs(Y-1.085)-.028))
def horsefront(p,pose):
    """chest, neck, head and mane of a horse that looks to +z and throws up its head"""
    X,Y,Z=p[...,0],p[...,1],p[...,2];A=np.abs(X);m=np.stack([A,Y,Z],-1)
    nk=chain(p,[(0,1.30,.34),(0,1.62,.52),(0,1.92,.62),(0,2.10,.70)],[.245,.185,.135,.105],.08); nk=smin(nk,ell(m,(.06,1.26,.44),(.16,.21,.17)),.06)
    hd=chain(p,[(0,2.11,.70),(0,2.06,.88),(0,1.93,1.10),(0,1.875,1.19)],[.105,.095,.062,.060],.03); hd=smin(hd,ell(m,(.035,2.00,.82),(.050,.095,.090)),.03); hd=smin(hd,ell(p,(0,1.845,1.165),(.045,.040,.062)),.02)
    hd=smin(hd,ell(m,(.070,2.100,.875),(.024,.022,.034)),.012); hd=smin(hd,cone(m,(.045,2.155,.90),(.085,2.135,.84),.016,.014),.014); hd=smax(hd,-ell(m,(.042,1.905,1.235),(.013,.018,.016)),.010); hd=smax(hd,-box(p,(0,1.862,1.215),(.07,.006,.06),.003,rot(.45,0,0)),.006)
    hd=smin(hd,ell(m,(.060,2.235,.675),(.020,.070,.032),rot(-.25,0,-.15)),.012); d=smin(nk,hd,.04)
    for s in(-1,1): d=smin(d,chain(p,[(s*.055,2.05,1.0),(s*.045,1.95,1.14)],[.02,.012]),.01)
    for i in range(13):   # locks of the mane, blown back
        t=i/12; y=2.22-.80*t; z=.60-.30*t-.16*t*t; w=.13*np.sin(i*2.1); q=chain(p,[(0,y,z+.05),(w*.6,y+.07,z-.12),(w*1.2,y+.03+.05*np.sin(i*1.7),z-.27),(w*1.5,y-.03+.09*np.sin(i*1.3),z-.40)],[.050,.052,.034,.010],.03); d=smin(d,q-.007*np.sin((Y-Z*.4)*130),.02)
    for i in range(3): d=smin(d,chain(p,[(0,2.20,.70),((i-1)*.035,2.22,.80),((i-1)*.055,2.14,.90)],[.03,.026,.008],.02),.01)
    return d
def leg(p,P,k=.04): # shoulder, elbow/knee, pastern, hoof
    d=chain(p,P,[.13,.078,.050,.060,.040,.046][:len(P)],k); a,b=np.array(P[-2]),np.array(P[-1]); v=(b-a)/np.linalg.norm(b-a); return smin(d,cone(p,b,b+v*.085,.052,.072),.012)
def seahorse(p):
    X,Y,Z=p[...,0],p[...,1],p[...,2]; d=horsefront(p,0); d=smin(d,ell(p,(0,1.10,.18),(.27,.36,.34)),.12)
    T=[(0,1.10,.10),(0,.72,-.10),(0,.40,-.42),(.05,.28,-.82),(.18,.46,-1.18),(.20,.86,-1.34),(.10,1.16,-1.22)]; R=[.30,.27,.235,.185,.130,.085,.050]; t=chain(p,T,R,.10)
    s=.012*np.maximum(0,np.sin((Y*.8-Z)*34+np.cos(X*26)*1.3))*np.clip((.95-Y)*3,0,1); d=smin(d,t-s,.10)
    for s_ in(-1,1):
        d=smin(d,leg(p,[(s_*.15,1.10,.40),(s_*.19,1.18,.80),(s_*.19,.98,.98),(s_*.19,.80,.86)]) if s_>0 else leg(p,[(s_*.15,1.12,.40),(s_*.20,1.34,.80),(s_*.20,1.22,1.04),(s_*.20,1.00,1.04)]),.05)
        for i in range(5): a=.5+i*.34; d=smin(d,ell(p,(s_*(.24+.15*np.sin(a)),.62+.16*np.cos(a),-.02-.20*np.sin(a)),(.018,.17,.045),rot(-.9*a+.4,0,-s_*.7)),.02)    # fins behind the legs
    d=smin(d,ell(p,(.10,1.25,-1.18),(.075,.14,.055)),.05)
    for i in range(7): a=-1.25+i*.42; c=(.10+.32*np.sin(a)*.9,1.24+.30*np.cos(a),-1.16); d=smin(d,ell(p,c,(.050,.24,.020),rot(0,0,-a)),.03)
    for i in range(7): z=-.10-i*.14; y=1.02-.55*np.sin(min(1,i/4)*1.3)+(.05*max(0,i-4)); d=smin(d,ell(p,(.02*i*.5,y,z-.08),(.014,.12,.055),rot(-.7,0,0)),.02)
    return smax(d,-(Y-.06),.02)
def horse(p):
    """on its hind legs"""
    c,s=np.cos(-.62),np.sin(-.62); q=p-V(0,.95,-.62); q=np.stack([q[...,0],q[...,1]*c+q[...,2]*s,-q[...,1]*s+q[...,2]*c],-1)+V(0,1.05,-.72); X,Y,Z=p[...,0],p[...,1],p[...,2]
    d=horsefront(q,1); b=ell(q,(0,1.14,-.16),(.27,.285,.58)); b=smin(b,ell(q,(0,1.20,-.66),(.27,.30,.32)),.10); b=smin(b,ell(q,(0,1.16,.26),(.25,.30,.28)),.10); d=smin(d,b,.10)
    for s_ in(-1,1): d=smin(d,leg(q,[(s_*.15,1.02,.32),(s_*.18,.92+.10*s_,.72),(s_*.18,.66+.14*s_,.74),(s_*.18,.48+.16*s_,.55)]),.05)
    for s_ in(-1,1): w=s_*.10; d=smin(d,chain(p,[(s_*.15,.98,-.66),(s_*.19,.72,-.42+w),(s_*.19,.48,-.78+w),(s_*.19,.16,-.66+w),(s_*.19,.10,-.60+w)],[.20,.115,.062,.046,.050],.05),.06); d=smin(d,cone(p,(s_*.19,.10,-.60+w),(s_*.19,.03,-.56+w),.054,.078),.012)
    for i in range(7): w=(i-3)*.035; d=smin(d,chain(p,[(0,1.12,-.98),(w*.6,1.14,-1.20),(w*1.4,.82,-1.38),(w*1.8,.36,-1.36+.05*np.sin(i*2)),(w*1.4,.03,-1.28)],[.05,.055,.055,.045,.03],.03)-.006*np.sin(X*110+Y*9),.025)
    return smax(d,-Y,.01)
def lionhead(p):
    """broad brow, short strong muzzle, open proud look; y up, looks to +z; the middle of the skull is the origin; a head is about 0.5 high"""
    X,Y,Z=p[...,0],p[...,1],p[...,2];A=np.abs(X);m=np.stack([A,Y,Z],-1)
    d=ell(p,(0,.02,-.02),(.150,.150,.170)); d=smin(d,ell(m,(.055,.065,.085),(.070,.055,.060)),.035); d=smin(d,chain(p,[(0,.055,.10),(0,-.005,.225)],[.062,.050],.03),.03)     # brow, bridge of the nose
    d=smin(d,ell(m,(.046,-.060,.205),(.058,.050,.066)),.028); d=smin(d,ell(p,(0,-.125,.165),(.060,.042,.072)),.028); d=smin(d,ell(m,(.105,-.045,.075),(.055,.070,.075)),.04)   # lips, chin, cheeks
    d=smin(d,ell(p,(0,-.010,.262),(.042,.024,.022)),.010); d=smax(d,-ell(m,(.022,-.022,.282),(.010,.008,.012)),.006)                                                     # nose
    d=smax(d,-cone(p,(0,-.040,.285),(0,-.085,.262),.005,.005),.006); d=smax(d,-chain(m,[(0,-.088,.262),(.045,-.098,.235),(.085,-.082,.165)],[.007,.008,.005],.005),.006)   # the line of the mouth
    d=smax(d,-ell(m,(.070,.030,.150),(.034,.019,.030),rot(0,.4,-.25)),.012); d=smin(d,ell(m,(.068,.029,.126),(.023,.016,.020)),.003); d=smin(d,cone(m,(.030,.036,.168),(.105,.064,.120),.012,.014),.012)   # eyes under heavy lids
    d=smin(d,ell(m,(.135,.145,-.015),(.045,.055,.026),rot(0,.5,-.5)),.02); d=smax(d,-ell(m,(.137,.143,.012),(.026,.034,.018),rot(0,.5,-.5)),.012)                                # ears
    for i in range(3):
        for j in range(2): d=smax(d,-sph(m,(.062+.016*i,-.058-.018*j,.262-.014*i-.006*j),.0035),.003)
    return d
def lion(p):
    """he sits upright, one paw on a globe; the mane is a fire of long locks"""
    X,Y,Z=p[...,0],p[...,1],p[...,2]
    d=chain(p,[(0,1.16,.20),(0,.92,.10),(0,.62,-.16),(0,.42,-.38)],[.245,.285,.285,.300],.12); d=smin(d,ell(p,(0,1.00,.27),(.215,.28,.17)),.08)          # back and chest
    for s in(-1,1):
        d=smin(d,ell(p,(s*.245,.36,-.26),(.155,.300,.335),rot(.55,0,0)),.05); d=smin(d,chain(p,[(s*.285,.20,-.02),(s*.290,.10,-.26),(s*.285,.075,-.05),(s*.280,.065,.16)],[.125,.085,.078,.070],.05),.05)   # hind legs
        for k in(-1,0,1): d=smin(d,ell(p,(s*.280+k*.042,.050,.235+.012*(1-abs(k))),(.030,.040,.052)),.014)
        d=smin(d,ell(p,(s*.205,1.02,.17),(.120,.245,.185)),.07)
    L=[(.165,.92,.26),(.175,.56,.28),(.170,.42,.285),(.170,.12,.30),(.170,.065,.36)]; d=smin(d,chain(p,L,[.125,.098,.084,.072,.080],.04),.05)                     # standing foreleg
    for k in(-1.5,-.5,.5,1.5): d=smin(d,ell(p,(.170+k*.036,.050,.435-.010*abs(k)),(.027,.042,.050)),.012)
    L=[(-.165,.92,.26),(-.190,.66,.46),(-.195,.60,.54),(-.200,.57,.74),(-.200,.585,.80)]; d=smin(d,chain(p,L,[.125,.098,.084,.070,.078],.04),.05)                # lifted foreleg
    for k in(-1.5,-.5,.5,1.5): d=smin(d,ell(p,(-.200+k*.036,.560-.008*abs(k),.868-.010*abs(k)),(.027,.045,.046)),.012); d=np.minimum(d,cone(p,(-.200+k*.036,.535,.905),(-.200+k*.036,.505,.915),.009,.004))
    for s in(-1,1):
        for k in(0,1,2): d=smax(d,-chain(p,[(s*(.10+.05*k),1.02-.10*k,-.06-.10*k),(s*(.255+.01*k),.84-.08*k,-.02-.11*k)],[.006,.010],.01),.02)                     # a hint of ribs
    d=smin(d,chain(p,[(0,.16,-.62),(.20,.07,-.74),(.44,.07,-.56),(.52,.07,-.22),(.47,.075,.08),(.40,.08,.26)],[.055,.050,.046,.042,.038,.034],.04),.03)              # tail laid round him
    for i in range(7): a=i*.9; d=smin(d,cone(p,(.41,.085,.24),(.37+.05*np.cos(a),.085+.045*np.sin(a),.42),.040,.012),.02)
    hp=p-V(0,1.60,.36); d=smin(d,chain(p,[(0,1.20,.16),(0,1.50,.26)],[.24,.20],.05),.08)
    m=None; rs=np.random.RandomState(11)                                                                                                                # the mane
    def lock(P,R):
        nonlocal m; c=chain(p,P,R,.03)-.006*np.sin((p@V(.5,1.,.35))*85+P[0][0]*30); m=c if m is None else smin(m,c,.014)
    for ring_,(n,r0,z0,lg) in enumerate([(17,.215,.070,.28),(19,.235,-.04,.38),(19,.220,-.16,.44)]):
        for i in range(n):
            a=(i+.5*(ring_%2))/n*6.2832; u=np.array([np.sin(a),np.cos(a)]); dn=.5-.5*u[1]; l=lg*(.72+.55*dn)*(.9+.2*rs.rand()); w=.5*np.sin(i*2.3+ring_)
            b=np.array([u[0]*r0,1.62+u[1]*r0*1.02,.36+z0]); t=np.array([u[1],-u[0]]); q=lambda f,k,g:(b[0]+u[0]*l*f+t[0]*w*l*k,b[1]+u[1]*l*f*(.80 if u[1]>0 else 1)-l*.30*g+t[1]*w*l*k,b[2]-l*(.16+.22*(1-dn))*f*1.5+.03*np.sin(f*6))
            lock([q(0,0,0),q(.34,.10,.05),q(.70,.02,.22),q(1.0,.26,.50)],[.052,.060,.042,.008])
    for row in range(5):                                                                                                                                     # and down over the chest
        n=7-(row>2)
        for i in range(n):
            x=(i-(n-1)/2)*.075*(1-.08*row); y=1.36-.125*row; z=.44-.018*row-.9*x*x; w=.05*np.sin(i*1.9+row*2.2); lock([(x,y+.06,z-.03),(x+w*.5,y-.04,z+.028),(x+w,y-.14,z+.012),(x+w*.4,y-.25,z-.012)],[.046,.050,.036,.007])
    for i in range(5): lock([((i-2)*.055,1.83,.44),((i-2)*.085,1.895,.455),((i-2)*.12,1.91,.36),((i-2)*.15,1.84,.22)],[.036,.042,.040,.02])
    for row in range(5):                                                                                                                                     # the back of the neck
        n=6-(row>2)
        for i in range(n): x=(i-(n-1)/2)*.085; y=1.74-.145*row; z=.15-.075*row; w=.05*np.sin(i*2.1+row); lock([(x,y+.04,z+.05),(x*1.15+w*.4,y-.05,z-.055),(x*1.25+w,y-.16,z-.085),(x*1.2+w*.4,y-.29,z-.10)],[.052,.058,.044,.008])
    d=smin(d,m,.02); d=np.minimum(d,smax(np.maximum(np.abs(X)-.52,np.abs(Z-.02)-.86)-.02,np.abs(Y+.035)-.045,.012)); return d
headL=lambda p:lionhead((p-V(0,1.60,.40))/1.46)*1.46
headF=lambda p:face(p,(.012,1.675,.03),1.0,1,-.28)
headE=lambda p:smin(face(p,(0,1.690,.025),1.06,2,.22),cone(p,(0,1.54,.0),(0,1.60,.012),.058,.058),.02)
def headB(p):
    """the head with the band and seven rays"""
    d=face(p,(0,1.690,.030),1.0,1,.0); q=(p-V(0,1.752,.014))@rot(.24,0,0); r=np.hypot(q[...,0]/.094,q[...,2]/.108)
    d=np.minimum(d,smax(np.abs(r-1)*.10-.009,np.abs(q[...,1]-.012)-.017,.006)); d=np.minimum(d,smax(np.abs(r-1.02)*.10-.011,np.abs(q[...,1]-.031)-.005,.004))
    for i in range(7):
        a=(i-3)*.50; c=np.array([np.sin(a)*.085,.045+np.cos(a)*.030,.030],np.float32); e=c+np.array([np.sin(a)*.205,.045+np.cos(a)*.175,.055*np.cos(a)+.01],np.float32); u=e-c; L=float(np.sqrt(u@u)); u=u/L; z=V(0,0,1)-u*u[2]; z=z/np.sqrt(z@z); x=np.cross(u,z); m=q-c; t=np.clip(m@u/L,0,1); d=np.minimum(d,np.maximum(np.abs(m@x)+np.abs(m@z)*1.3-.0185*(1-t*.93),np.abs(m@u-L/2)-L/2))
    d=smin(d,chain(p,[(0,1.70,-.095),(0,1.60,-.095),(0,1.50,-.085)],[.050,.042,.022],.03)-.004*np.sin(p[...,1]*120),.02); d=np.minimum(d,ell(p,(0,1.775,.010),(.098,.062,.106)))   # hair at the back, the crown of the head
    return d
def liberty(p):
    """a tall woman in a heavy robe: torch lifted, tablet on the left arm"""
    X,Y,Z=p[...,0],p[...,1],p[...,2]; a=np.arctan2(X,Z+.02)
    d=ell(p,(0,1.28,0),(.170,.23,.122)); d=smin(d,ell(p,(0,1.04,-.005),(.160,.20,.125)),.08)
    for s in(-1,1): d=smin(d,ell(p,(s*.074,1.315,.085),(.066,.068,.062)),.035); d=smin(d,sph(p,(s*.170,1.425,-.005),.066),.05)
    d=smin(d,cone(p,(0,1.40,-.005),(.0,1.60,.018),.066,.055),.045)
    sk=cone(p,(.03,.95,-.005),(.03,.04,-.02),.150,.205); sk=smin(sk,cone(p,(-.075,.92,.02),(-.095,.50,.135),.115,.100),.08); sk=smin(sk,cone(p,(-.095,.50,.135),(-.10,.03,.03),.100,.135),.08); sk=smin(sk,cone(p,(.10,.90,-.01),(.15,.04,.03),.110,.135),.10)
    # the long robe: deep folds to the ground, drawn flat over the bent knee
    k=1-.9*np.exp(-((X+.10)**2+(Y-.56)**2*.6)*55); g=np.clip((1.02-Y)/.55,0,1); f=np.sin(a*12+.9*np.sin(Y*3.4+a*3)+Y*1.3); f=np.sign(f)*np.abs(f)**.8; d=smin(d,sk-(.026*f+.008*np.sin(a*27-Y*4+f))*g*k,.06)
    ch=np.exp(-((Y-1.25)/.17)**2); d=d-.011*np.sin(X*70+Y*24*np.sign(X+.02)+1.5*np.sin(Y*9))*ch*np.clip(Z*12,0,1)                       # the breast of the robe
    d=np.minimum(d,smax(np.abs(Y-1.085-.02*X)-.014,d-.012,.006))                                                                          # cord
    # the mantle: over the left shoulder, round the back and across the front in hanging folds
    u=Y-.62*X+.95*X*X-.10*np.sin(a*2.); w=np.sin(u*37+.7*np.sin(X*7+1)); w=np.sign(w)*np.abs(w)**.75; top=Y-(1.13+1.75*(X+.045)); top=np.where(Z<-.03,Y-1.43,top); hem=.43-.62*X+.035*np.sin(a*9)-.10*np.clip(-Z*5,0,1)
    m=d-.036-.018*w*np.clip((Z+.08)*8,.15,1)-.013*np.sin(a*10+Y*2)*np.clip(1-(Z+.02)*9,.2,1); m=smax(m,top*.50,.022); m=smax(m,(hem-Y)*.82,.018); d=smin(d,m,.010)
    e=chain(p,[(-.172,.97,.045),(-.07,1.085,.150),(.045,1.235,.165),(.120,1.385,.075),(.150,1.452,-.02),(.13,1.40,-.10)],[.034,.036,.034,.030,.026,.026],.03)-.007*np.sin((X-Y*.6)*110); d=smin(d,e,.018)                # the rolled upper edge
    c=chain(p,[(.265,1.19,.03),(.285,.98,.06),(.275,.72,.05),(.25,.50,.04)],[.05,.062,.060,.022],.05)-.016*np.sin(X*80+Z*65+Y*3); d=smin(d,c,.03)    # the end of it falls from the left arm
    # right arm with the torch, its sleeve slipped back
    A=chain(p,[(-.172,1.430,0),(-.262,1.640,.015),(-.285,1.905,.045)],[.060,.046,.030],.025); S=chain(p,[(-.150,1.36,0),(-.205,1.50,.005),(-.238,1.585,.01)],[.085,.072,.060],.04)-.007*np.sin(Y*90+X*60); A=smin(A,S,.012); A=smin(A,ell(p,(-.288,1.955,.052),(.030,.042,.028)),.015)
    for i in range(4): A=smin(A,cone(p,(-.305+.002*i,1.935+.017*i,.080),(-.268+.002*i,1.938+.017*i,.084),.0100,.0090),.005)
    d=smin(d,A,.025); t=lambda y0,y1,r0,r1:cone(p,(-.289,y0,.056),(-.289,y1,.056),r0,r1); R=np.hypot(X+.289,Z-.056); T=t(1.86,2.085,.014,.024); disc=lambda y,h,r:np.maximum(R-r,np.abs(Y-y)-h)
    T=np.minimum(T,disc(2.10,.010,.046)); T=np.minimum(T,disc(2.125,.016,.036)); T=np.minimum(T,np.maximum(disc(2.155,.016,.068),-disc(2.165,.012,.060))); T=np.minimum(T,disc(2.16,.03,.030)); T=np.minimum(T,np.maximum(np.maximum(disc(2.165,.006,.071),-disc(2.165,.02,.064)),-1)); d=np.minimum(d,T)
    fl=ell(p,(-.289,2.235,.056),(.046,.066,.046)); fl=smin(fl,ell(p,(-.283,2.300,.056),(.024,.050,.024)),.02); d=np.minimum(d,fl-.006*np.sin(np.arctan2(X+.289,Z-.056)*5+Y*34))
    # left arm round the tablet
    A=chain(p,[(.172,1.430,0),(.268,1.185,.02),(.235,1.075,.190)],[.060,.050,.032],.025)-.004*np.sin(Y*85); A=smin(A,ell(p,(.222,1.065,.222),(.034,.024,.036)),.015); d=smin(d,A,.025)
    B=rot(-.22,.42,-.16); d=np.minimum(d,box(p,(.245,1.185,.212),(.082,.145,.017),.004,B)); d=np.minimum(d,smax(box(p,(.245,1.185,.212),(.088,.151,.011),.004,B),-box(p,(.245,1.185,.212),(.074,.137,.03),.0,B),.003))
    for i in range(4): d=smin(d,cone(p,(.170+.010*i,1.050+.002*i,.228),(.188+.014*i,1.062,.262),.0095,.0085),.005)
    for x,z in((-.11,.155),(.10,.15)): d=smin(d,ell(p,(x,.020,z),(.040,.026,.080)),.015)
    d=smax(d,-(Y-.004),.008); return np.minimum(d,np.minimum(box(p,(0,-.03,0),(.30,.035,.28),.01),box(p,(0,-.085,0),(.33,.025,.31),.01)))
HEAD={'liberty':(headB,(-.33,1.50,-.16),(.33,2.07,.20),8600),'lion':(headL,(-.34,1.28,.06),(.34,1.96,.86),4200),'lion2':(headL,(-.34,1.28,.06),(.34,1.96,.86),900),'fortuna':(headF,(-.14,1.52,-.20),(.16,1.86,.19),3400),'emperor':(headE,(-.17,1.50,-.16),(.17,1.87,.20),3200),'bust':(headE,(-.17,1.50,-.16),(.17,1.87,.20),5200)}
FIG=[('fortuna',fortuna,(-1.25,-.86,-.62),(1.25,2.72,.50),.0095,12000),('emperor',emperor,(-.72,-.07,-.52),(.52,1.98,.50),.0085,9000),('bust',bust,(-.32,1.04,-.34),(.32,1.92,.34),.0055,3000),('seahorse',seahorse,(-.60,.02,-1.50),(.60,2.42,1.38),.0125,7000),('horse',horse,(-.50,-.02,-1.60),(.50,2.95,1.00),.0125,7000),('horse2',horse,(-.50,-.02,-1.60),(.50,2.95,1.00),.016,1900),('emperor2',emperor,(-.72,-.07,-.52),(.52,1.98,.50),.012,2600),('seahorse2',seahorse,(-.60,.02,-1.50),(.60,2.42,1.38),.016,2000),('fortuna2',lambda p:np.minimum(fortuna(p),headF(p)),(-1.25,-.86,-.62),(1.25,2.72,.50),.014,3200)]
def make(f,lo,hi,h,n,g=None):
    g0=f if g is None else g
    ax=[np.arange(a,b+h,h,np.float32) for a,b in zip(lo,hi)]; F=np.empty([len(a) for a in ax],np.float32)
    for i in range(0,len(ax[0]),12): F[i:i+12]=f(np.stack(np.meshgrid(ax[0][i:i+12],ax[1],ax[2],indexing='ij'),-1))
    v,t,_,_=marching_cubes(F,0,spacing=(h,h,h)); v=(v+V(*lo)).astype(np.float32); t=t.astype(np.int32); print('  raw',len(t),end=' ')
    # drop crumbs
    import scipy.sparse as sp; from scipy.sparse.csgraph import connected_components as cc
    A=sp.coo_matrix((np.ones(len(t)*2),(np.r_[t[:,0],t[:,1]],np.r_[t[:,1],t[:,2]])),(len(v),)*2); c,l=cc(A,False); s=np.bincount(l); k=s[l]>200; t=t[k[t[:,0]]]
    v,t=fast_simplification.simplify(v,t,target_count=n,agg=4); v=v.astype(np.float32)
    e=h*.8; g=lambda q:np.concatenate([g0(q[i:i+40000]) for i in range(0,len(q),40000)]); N=np.stack([g(v+e*V(*(np.arange(3)==i)))-g(v-e*V(*(np.arange(3)==i))) for i in range(3)],-1); N/=np.maximum(ln(N)[:,None],1e-9)
    w=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); 
    if (w*N[t[:,0]]).sum(-1).mean()<0: t=t[:,[0,2,1]]
    ao=np.ones(len(v),np.float32); k=.5
    for d in(.012,.03,.07,.15): ao-=k*np.clip(d-g(v+N*d),0,d)/d; k*=.62
    ao*=.82+.18*np.clip(N[:,1]*.5+.5,0,1); return v,N,np.clip(ao,0,1),t
FIG+=[('lion',lion,(-.72,-.09,-.92),(.72,2.20,1.02),.0100,15000),('lion2',lion,(-.72,-.09,-.92),(.72,2.20,1.02),.014,3600)]; FIG+=[('liberty',liberty,(-.44,-.13,-.40),(.44,2.40,.42),.0080,14000),('liberty2',lambda p:np.minimum(liberty(p),headB(p)),(-.44,-.13,-.40),(.44,2.40,.42),.011,3000)]; FILES={'marble':FIG[:-4],'lion':FIG[-4:-2],'liberty':FIG[-2:]}
if __name__=='__main__':
    import pickle,os
    for file,fig in FILES.items():
        out=[]
        for n,f,lo,hi,h,c in fig:
            P=f'/tmp/sta/{n}.pkl'
            if len(sys.argv)>1 and n not in sys.argv[1:] and os.path.exists(P): out.append(pickle.load(open(P,'rb'))); continue
            print(n,end=' ',flush=True); m=make(f,lo,hi,h,c)
            if n in HEAD: k=HEAD[n]; q=make(k[0],k[1],k[2],.0028,k[3]); m=(np.r_[m[0],q[0]],np.r_[m[1],q[1]],np.r_[m[2],q[2]],np.r_[m[3],q[3]+len(m[0])])
            print('->',len(m[0]),len(m[3])); os.makedirs('/tmp/sta',exist_ok=True); pickle.dump(m,open(P,'wb')); out.append(m)
        H=[np.uint32([len(out)]).tobytes()];B=[]
        for v,N,ao,t in out:
            lo,hi=v.min(0),v.max(0); H.append(np.uint32([len(v),len(t)]).tobytes()+np.float32([*lo,*(hi-lo)]).tobytes()); q=np.zeros((len(v),4),np.int16); q[:,:3]=np.round((v-lo)/(hi-lo)*32767); q[:,3]=np.round(ao*32767); nn=np.zeros((len(v),4),np.int8); nn[:,:3]=np.round(N*127); i=t.astype(np.uint16).tobytes(); B+=[q.tobytes(),nn.tobytes(),i+b'\0'*(-len(i)%4)]
        open(f'map/{file}.bin','wb').write(b''.join(H+B)); print(f'map/{file}.bin',sum(map(len,H+B))//1024,'KB')
