"""All music of the game, composed here: python3 tools/music/compose.py <work folder>
Writes music/*.mp3. Needs fluidsynth, the FluidR3 GM sound font (MIT licence), ffmpeg and mido."""
import sys,random,subprocess,os,mido
W=sys.argv[1];OUT=os.path.join(os.path.dirname(__file__),'../../music');SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';os.makedirs(OUT,exist_ok=True)
T=480
Q={'maj7':(0,4,7,11,14),'m7':(0,3,7,10,14),'7':(0,4,10,14,21),'m9':(0,3,7,10,14),'6':(0,4,7,9,14),'m7b5':(0,3,6,10),'7b9':(0,4,7,10,13),'maj':(0,4,7),'m':(0,3,7),'sus':(0,5,7,10),'dim':(0,3,6,9)}
SC={'maj7':(0,2,4,6,7,9,11),'m7':(0,2,3,5,7,9,10),'7':(0,2,4,5,7,9,10),'m9':(0,2,3,5,7,9,10),'6':(0,2,4,5,7,9,11),'m7b5':(0,1,3,5,6,8,10),'7b9':(0,1,4,5,7,8,10),'maj':(0,2,4,5,7,9,11),'m':(0,2,3,5,7,8,10),'sus':(0,2,5,7,9,10),'dim':(0,2,3,5,6,8,9)}
N={'C':0,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'Gb':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
def ch(s): r,q=s.split(':');return N[r],q
class Song:
    def __init__(s,bpm,seed,swing=0.): s.e=[];s.bpm=bpm;s.r=random.Random(seed);s.sw=swing;s.end=0
    def inst(s,c,prog,vol=100,pan=64,rev=40,cho=0,bank=None):
        s.e.append((0,0,mido.Message('program_change',channel=c,program=prog)))
        for k,v in((7,vol),(10,pan),(91,rev),(93,cho)): s.e.append((0,0,mido.Message('control_change',channel=c,control=k,value=v)))
    def t(s,b):
        i=int(b//1);f=b-i
        if s.sw: f=f*(1+s.sw) if f<=.5 else (.5*(1+s.sw))+(f-.5)*(1-s.sw)
        return i+f
    def n(s,c,b,m,d,v,hum=.008,strum=0):
        b0=max(0,s.t(b)+s.r.gauss(0,hum)+strum);b1=max(b0+.05,s.t(b+d)-.02);v=int(max(8,min(127,v+s.r.gauss(0,4))));m=int(m)
        s.e.append((b0,2,mido.Message('note_on',channel=c,note=m,velocity=v)));s.e.append((b1,1,mido.Message('note_off',channel=c,note=m)));s.end=max(s.end,b1)
    def cc(s,c,b,k,v): s.e.append((b,0,mido.Message('control_change',channel=c,control=k,value=int(v))))
    def d(s,b,m,v): s.n(9,b,m,.2,v,.004)
    def write(s,name,tail=2.5,gain=.5,lufs=-17,bit='112k',eq=''):
        tr=mido.MidiTrack();tr.append(mido.MetaMessage('set_tempo',tempo=int(6e7/s.bpm)));last=0
        for b,_,m in sorted(s.e,key=lambda e:(e[0],e[1])): k=int(round(b*T));tr.append(m.copy(time=max(0,k-last)));last=max(last,k)
        f=mido.MidiFile(ticks_per_beat=T);f.tracks.append(tr);p=f'{W}/{name}';f.save(p+'.mid')
        subprocess.run(['fluidsynth','-ni','-g',str(gain),'-r','44100','-o','synth.reverb.room-size=0.55','-o','synth.reverb.level=0.5','-o','synth.polyphony=400','-F',p+'.wav',SF,p+'.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        L=s.end*60/s.bpm+tail
        subprocess.run(['ffmpeg','-y','-v','error','-i',p+'.wav','-t',f'{L:.3f}','-af',(eq+',' if eq else '')+f'highpass=f=42,bass=g=-5:f=130,equalizer=f=1800:t=q:w=0.9:g=2.5,treble=g=6:f=4500,acompressor=threshold=-20dB:ratio=2:attack=20:release=200,loudnorm=I={lufs}:TP=-2:LRA=9,afade=t=out:st={L-tail*.8:.2f}:d={tail*.8:.2f}','-ar','44100','-c:a','libmp3lame','-b:a',bit,f'{OUT}/{name}.mp3'],check=True)
        print(name,round(L,1),'s',os.path.getsize(f'{OUT}/{name}.mp3')//1024,'KB',flush=True)
def near(m,lo,hi):
    while m<lo: m+=12
    while m>hi: m-=12
    return m
def voice(c,prev,lo=52,hi=74):
    """chord notes close to the last ones, so the chords glide instead of jumping"""
    r,q=c;S=[(r+i)%12 for i in Q[q][(1 if len(Q[q])>4 else 0):]]
    if not prev: return sorted(near(p+48,lo,hi) for p in S)
    o=[]
    for p in S: o.append(min((m for m in range(lo,hi+1) if m%12==p),key=lambda m:min(abs(m-k) for k in prev)+.01*abs(m-63)+(3 if m in o else 0)))
    return sorted(set(o))
def snap(m,c,only=False):
    r,q=c;P={(r+i)%12 for i in (Q[q] if only else SC[q])}
    for d in(0,-1,1,-2,2,-3,3):
        if (m+d)%12 in P: return m+d
    return m
def tune(s,bars,motifs,lo,hi,start):
    """a melody out of a few short motifs that answer each other; long notes sit on the chord. returns (beat,note,length)"""
    o=[];m=start
    for i,c in enumerate(bars):
        for (b,step,d) in motifs[i%len(motifs)]:
            if step is None: continue
            x=m+step
            if x>hi: x-=2*abs(step) or 5
            if x<lo: x+=2*abs(step) or 5
            m=snap(x,c,only=d>=1 or b==0);o.append((i*4+b,m,d))
        m+= -2 if m>(lo+hi)/2+3 else 2 if m<(lo+hi)/2-3 else 0
    return o
R=None
# ---------------------------------------------------------------- 1. late lounge: electric piano, upright bass, brushes, tenor
def lounge(name,seed,bpm,A,B,lead,start,mot,mot2):
    s=Song(bpm,seed,.28);s.inst(0,4,92,50,45,30);s.inst(1,32,112,64,20);s.inst(2,lead,86,74,62);s.inst(3,48,44,64,70);s.inst(4,26,64,88,45);s.inst(9,40,92,64,35)
    form=[('i',A[:4]),('A',A),('A2',A),('B',B),('A',A),('solo',A),('B',B),('A2',A),('o',A[:4])];b=0;pv=None
    for nm,L in form:
        C=[ch(x) for x in L];mel=nm not in('i','o')
        for i,c in enumerate(C):
            t=b+i*4;pv=voice(c,pv);nx=C[(i+1)%len(C)]
            for x,d,v in([(0,1.4,58),(2.5,1.2,50)] if i%2==0 else [(0,.9,54),(1.5,.4,42),(3,.9,50)]):
                for k,m in enumerate(pv): s.n(0,t+x,m,d,v,strum=k*.012)
            r=near(c[0]+24,33,45);five=r+7 if c[1] not in('m7b5','dim') else r+6;ap=near(nx[0]+24,33,45);ap+=1 if s.r.random()<.5 else -1
            for x,m,d in[(0,r,1.7),(2,five,.9),(3,ap,.9)] if nm in('i','o','B') else [(0,r,.95),(1,snap(r+(3 if s.r.random()<.5 else 4),c),.95),(2,five,.95),(3,ap,.95)]: s.n(1,t+x,m,d,88 if x==0 else 76)
            for x in range(4):
                s.d(t+x,51,46 if x%2==0 else 56)
                if x%2: s.d(t+x+.5,51,34);s.d(t+x,44,40);s.d(t+x,38,26)
            if i%4==3 and s.r.random()<.7: s.d(t+3.5,38,30)
            s.d(t,36,40)
            if nm in('B','A2','o'):
                for m in pv[-3:]: s.n(3,t,m+12,3.95,44)
        if mel:
            for x,m,d in tune(s,C,mot2 if nm in('B','solo') else mot,start-9,start+12,start): s.n(4 if nm=='solo' else 2,b+x,m,d,84 if nm!='solo' else 92,.02)
        b+=len(C)*4
    s.n(0,b,pv[0]-12,4,50);[s.n(0,b,m,5,48,strum=k*.05) for k,m in enumerate(pv)];s.n(1,b,near(ch(A[0])[0]+24,33,45),4,80);s.write(name,3)
A1=['D:m9','G:7','C:maj7','A:7b9','D:m9','G:7','E:m7','A:7b9'];B1=['F:maj7','Bb:7','E:m7','A:7b9','D:m9','D:7','G:sus','G:7']
A2=['Eb:maj7','C:m7','F:m9','Bb:7','G:m7','C:7b9','F:m9','Bb:7'];B2=['Ab:maj7','Db:7','G:m7','C:7b9','F:m9','D:m7b5','G:7b9','Bb:sus']
M1=[[(0,0,1.5),(1.5,2,.5),(2,2,1.5)],[(.5,-2,.5),(1,-1,1),(2,-2,2)],[(0,4,1),(1,-2,.5),(1.5,2,.5),(2,3,1.8)],[(1,-3,.5),(1.5,-2,.5),(2,-1,1.5)]]
M2=[[(0,3,2),(2.5,-2,.5),(3,2,.9)],[(0,-1,1),(1,2,.5),(1.5,2,.5),(2,2,1.8)],[(0,-3,.5),(.5,2,.5),(1,2,1),(2,-4,1.5)],[(0,2,3)]]
# ---------------------------------------------------------------- 2. night drive: warm synths
def drive(name,seed,bpm,P,P2,start,mot,mot2):
    s=Song(bpm,seed);s.inst(0,89,70,64,70,60);s.inst(1,38,96,64,8);s.inst(2,81,58,72,64,40);s.inst(3,5,66,40,56,50);s.inst(4,90,60,90,70,60);s.inst(9,24,104,64,28);b=0;pv=None
    for nm,L in[('i',P),('a',P),('a',P),('b',P2),('l',P),('br',P2[:4]),('b',P2),('l',P),('o',P[:4])]:
        C=[ch(x) for x in L]
        for i,c in enumerate(C):
            t=b+i*4;pv=voice(c,pv,55,76);r=near(c[0]+24,31,42)
            for m in pv: s.n(0,t,m,3.95,58);
            if nm in('b','l'): [s.n(4,t,m-12,3.95,46) for m in pv[-2:]]
            if nm not in('i','br'):
                for k in range(8): s.n(1,t+k*.5,r+(12 if k in(3,6) else 0),.42,92 if k%2==0 else 78,.003)
            elif i%2==0 or nm=='br': s.n(1,t,r,3.8,80)
            ar=[pv[0],pv[1],pv[2],pv[-1],pv[2],pv[1],pv[-1],pv[2]]
            if nm!='o': [s.n(3,t+k*.5,ar[k]+12,.45,58 if k%2 else 68,.003) for k in range(8)]
            if nm not in('i','br'):
                for k in range(4): s.d(t+k,36,100);s.d(t+k+.5,42,52);s.d(t+k+.25,42,28);s.d(t+k+.75,42,30)
                for k in(1,3): s.d(t+k,38,92);s.d(t+k,39,54)
                if i%4==3: [s.d(t+3+k*.25,45+2*(3-k),70+k*8) for k in range(4)]
            if i==0 and nm in('b','l'): s.d(t,49,74)
        if nm in('l','b'):
            for x,m,d in tune(s,C,mot2 if nm=='b' else mot,start-7,start+12,start): s.n(2,b+x,m,d,80,.004)
        b+=len(C)*4
    [s.n(0,b,m,6,54) for m in voice(ch(P[0]),pv,55,76)];s.n(1,b,near(ch(P[0])[0]+24,31,42),5,84);s.write(name,3.5)
P1=['A:m','F:maj7','C:maj','G:sus','A:m','F:maj7','D:m7','E:sus'];P1b=['F:maj7','G:7','A:m','C:maj','F:maj7','G:7','C:maj','E:sus']
P3=['F:maj7','A:m7','G:6','E:m7','F:maj7','A:m7','D:m7','G:sus'];P3b=['D:m7','A:m7','F:maj7','G:sus','D:m7','A:m7','C:maj7','G:sus']
L1=[[(0,0,1.5),(1.5,3,1),(2.5,-1,1.4)],[(0,2,2.5),(3,-2,.9)],[(0,3,1.5),(1.5,-2,.5),(2,-2,1.8)],[(0,-1,3.5)]];L2=[[(0,4,1),(1,-2,1),(2,-2,1.9)],[(0,3,1),(1,2,.5),(1.5,-2,2.3)],[(0,2,.5),(.5,2,.5),(1,-3,1),(2,2,1.8)],[(0,-2,3.5)]]
# ---------------------------------------------------------------- 3. sunny funk: guitar, clavinet, brass section
def funk(name,seed,bpm,P,P2,start,mot,mot2,lead):
    s=Song(bpm,seed,.06);s.inst(0,4,80,44,30,40);s.inst(1,33,110,64,12);s.inst(2,61,84,72,40);s.inst(3,28,72,96,26);s.inst(4,lead,82,58,50);s.inst(5,48,46,64,64);s.inst(9,8,104,64,26);b=0;pv=None
    for nm,L in[('i',P[:4]),('a',P),('a',P),('b',P2),('a',P),('s',P),('b',P2),('b',P2),('o',P[:4])]:
        C=[ch(x) for x in L]
        for i,c in enumerate(C):
            t=b+i*4;pv=voice(c,pv,54,75);r=near(c[0]+24,31,43)
            for x,d,v in[(0,.6,66),(1.5,.35,56),(2.75,.3,54),(3.5,.4,60)]: [s.n(0,t+x,m,d,v,.004) for m in pv]
            for x,v in[(.5,60),(1,44),(1.25,56),(2.5,60),(3,44),(3.25,56)]: [s.n(3,t+x,m+12,.14,v,.004) for m in pv[-3:]]
            for x,m,d in[(0,r,.7),(.75,r,.2),(1.5,r+12,.3),(2,r+7,.4),(2.5,r+10 if c[1] in('m7','7','m9') else r+9,.4),(3,r+12,.3),(3.5,r+(5 if i%2 else 7),.4)]: s.n(1,t+x,m,d,96 if x==0 else 82,.004)
            for k in range(8): s.d(t+k*.5,42 if k%2==0 else 46 if k==7 else 42,64 if k%2==0 else 46)
            for x in(0,2,2.75) if i%2 else (0,1.75,2): s.d(t+x,36,96)
            for x in(1,3): s.d(t+x,38,92);s.d(t+x,39,40)
            for k in range(4): s.d(t+k+.5,54,34)
            if i%4==3: s.d(t+3.5,38,74);s.d(t+3.75,38,84)
            if i==0: s.d(t,49,80)
            if nm in('b','o'):
                for x,d in[(0,.35),(.75,.3),(2.5,1.2)] if i%2==0 else [(1.5,.35),(2,.9)]: [s.n(2,t+x,m+(12 if m<64 else 0),d,86,.004) for m in pv[-3:]]
                for m in pv[-2:]: s.n(5,t,m+12,3.9,50)
        if nm in('a','s','b'):
            for x,m,d in tune(s,C,mot2 if nm!='a' else mot,start-9,start+12,start): s.n(4,b+x,m,d*.92,88,.008)
        b+=len(C)*4
    [s.n(k,b,m,.6,92) for k in(0,2) for m in pv];s.n(1,b,near(ch(P[0])[0]+24,31,43),.7,100);s.d(b,49,96);s.d(b,36,100);s.write(name,2)
F1=['E:m9','A:7','D:maj7','B:m7','E:m9','A:7','D:maj7','D:6'];F1b=['G:maj7','Gb:m7','E:m9','A:sus','G:maj7','Gb:m7','B:m7','A:7']
F2=['Bb:maj7','A:m7','D:m9','C:sus','Bb:maj7','A:m7','G:m9','C:7'];F2b=['G:m9','A:m7','Bb:maj7','C:sus','G:m9','A:m7','D:m9','C:7']
K1=[[(0,0,.5),(.75,2,.5),(1.5,2,1),(3,-2,.5),(3.5,2,.5)],[(0,-2,1.5),(2,-1,.5),(2.5,-2,1)],[(0,5,.5),(.5,-1,.5),(1,-2,.5),(1.5,2,1.5)],[(.5,-3,.5),(1,2,2)]];K2=[[(0,4,1),(1.5,-2,.5),(2,2,1.5)],[(0,-1,.5),(.5,-2,.5),(1,2,1),(2.5,2,1)],[(0,2,1.5),(1.5,-3,.5),(2,-2,1)],[(0,3,.5),(.5,-1,.5),(1,-2,2.5)]]
# ---------------------------------------------------------------- 4. big band on the boulevard
def band(name,seed,bpm,A,B,start,show=False):
    s=Song(bpm,seed,.33);s.inst(0,0,84,44,36);s.inst(1,32,116,64,20);s.inst(2,61,96,78,50);s.inst(3,65,88,46,46);s.inst(4,56,84,84,52);s.inst(5,57,80,96,50);s.inst(6,66,82,36,46);s.inst(9,32,106,64,34);b=0;pv=None
    rif=[[(0,1),(1.5,.4),(2.5,1.2)],[(.5,.4),(1.5,1.6)],[(0,.4),(.5,.4),(1.5,.4),(2.5,1.2)],[(1,.5),(1.5,1.5)]]
    mot=[[(0,0,1),(1,2,.5),(1.5,2,1),(3,-2,.9)],[(.5,-2,.5),(1,-1,.5),(1.5,-2,2)],[(0,4,.5),(.5,-2,.5),(1,2,.5),(1.5,3,1.5)],[(1,-3,.5),(1.5,-2,2)]]
    mo2=[[(0,3,.5),(.5,-1,.5),(1,-2,.5),(1.5,2,.5),(2,3,1.5)],[(0,-2,.5),(.5,2,.5),(1,2,1),(2.5,-3,1)],[(0,5,1.5),(1.5,-2,.5),(2,-2,.5),(2.5,-2,1)],[(0,2,3)]]
    for nm,L in[('i',A[:4]),('A',A),('A',A),('B',B),('A2',A),('s',A),('sB',B),('T',A),('T',A)]:
        C=[ch(x) for x in L]
        for i,c in enumerate(C):
            t=b+i*4;pv=voice(c,pv,56,76);nx=C[(i+1)%len(C)];r=near(c[0]+24,33,46)
            w=[r,snap(r+4,c,1),snap(r+7,c,1),near(nx[0]+24,33,46)+(1 if i%2 else -1)] if i%2==0 else [r,snap(r+7,c,1),snap(r+4,c,1),near(nx[0]+24,33,46)-1]
            for k,m in enumerate(w): s.n(1,t+k,m,.92,98 if k%2==0 else 90)
            for k in range(4):
                s.d(t+k,51,60);s.d(t+k,36,30)
                if k%2: s.d(t+k+.5,51,44);s.d(t+k,44,60);s.d(t+k,38,30 if nm!='T' else 74)
            for x in((1.5,3.5) if i%2 else (0,2.5)): [s.n(0,t+x,m,.35,58) for m in pv]
            if nm in('A2','T','B','i'):
                for x,d in rif[i%4]:
                    top=[m+(12 if m<66 else 0) for m in pv]
                    for m in top[-3:]: s.n(2,t+x,m,d,96 if nm=='T' else 80)
                    s.n(5,t+x,pv[0],d,80)
                    if nm=='T': s.n(4,t+x,top[-1]+(12 if top[-1]<72 else 0),d,92)
                    s.d(t+x,38,56)
            if i==len(C)-1: [s.d(t+2+k*.5,[45,47,48,50][k],76+k*8) for k in range(4)];s.d(t+3.5,38,90)
            if i==0 and nm!='i': s.d(t,49,88)
        if nm!='i':
            M=tune(s,C,mo2 if nm in('B','s','sB') else mot,start-8,start+12,start);c2={'A':3,'A2':3,'B':4,'s':4,'sB':6,'T':3}[nm]
            for x,m,d in M:
                s.n(c2,b+x,m,d*.95,94,.012)
                if c2==3: h=snap(m-4,C[int(x//4)],1);s.n(6,b+x,h,d*.95,78,.012)
        b+=len(C)*4
    c=ch(A[0]);
    for k,x in enumerate((0,1.5)): [s.n(q,b+x,m+12,.4 if k==0 else 3,104) for q in(2,3) for m in voice(c,pv,56,76)];s.n(1,b+x,near(c[0]+24,33,46),.5 if k==0 else 3,110);s.d(b+x,49,100);s.d(b+x,36,100)
    s.write(name,2.5)
S1=['F:6','D:7','G:m7','C:7','F:6','D:7','G:m7','C:7'];S1b=['A:7','A:7','D:7','D:7','G:7','G:7','C:7','C:7']
S2=['Bb:6','Bb:7','Eb:6','E:dim','Bb:6','G:7','C:m7','F:7'];S2b=['D:7','D:7','G:m7','G:m7','C:7','C:7','F:7','F:7']
# ---------------------------------------------------------------- the fountains: 80 s at 96 bpm, exactly 128 beats, orchestra that keeps growing
def fountains():
    s=Song(96,5);
    for c,p,v,pan in((0,0,96,56),(1,48,92,50),(2,60,86,74),(3,43,98,64),(4,46,84,40),(5,56,82,84),(6,73,76,48),(7,52,60,64),(8,47,100,64)): s.inst(c,p,v,pan,74)
    s.inst(9,48,100,64,60)
    P=['D:maj','B:m7','G:maj7','A:sus','D:maj','Gb:m7','G:maj7','A:7'];P2=['G:maj7','A:7','Gb:m7','B:m7','E:m9','A:7','D:maj','D:7'];pv=None
    mel=[(0,78,3),(3,76,1),(4,74,2),(6,73,1),(7,74,1),(8,71,3),(11,74,1),(12,76,4),(16,78,3),(19,79,1),(20,81,2),(22,78,2),(24,83,2),(26,81,1),(27,79,1),(28,81,4)];me2=[(0,83,2),(2,81,1),(3,79,1),(4,81,3),(7,83,1),(8,85,2),(10,81,2),(12,78,3),(15,81,1),(16,79,2),(18,78,1),(19,76,1),(20,81,3),(23,83,1),(24,86,4),(28,84,2),(30,81,2)]
    for q in range(4):
        L=P2 if q==2 else P
        for i,x in enumerate(L):
            c=ch(x);t=q*32+i*4;pv=voice(c,pv,55,76);r=near(c[0]+24,33,45);g=q*8+i
            ar=[pv[0]-12,pv[1],pv[2],pv[-1],pv[2]+12 if pv[2]<70 else pv[2],pv[-1],pv[2],pv[1]]
            for k in range(8): s.n(4 if q else 0,t+k*.5,ar[k],.9,58+q*6,.006);
            if q: [s.n(0,t+k*.5,ar[k]+12,.6,40+q*6) for k in range(8)]
            if q>0 or i>3: [s.n(1,t,m,3.95,46+q*14) for m in pv];s.n(3,t,r,3.9,66+q*12)
            if q>1: [s.n(2,t,m-(12 if m>66 else 0),3.9,60+q*10) for m in pv[:3]];[s.n(7,t,m+12,3.9,56) for m in pv[-2:]]
            if q>0: s.d(t,36,60+q*14);s.d(t+2,36,46+q*12)
            if q>1:
                for k in range(8): s.d(t+k*.5,38,28+q*8+(14 if k%2 else 0))
                s.n(8,t,near(c[0]+36,40,51),1.5,90);s.n(8,t+3.5,near(c[0]+36,40,51),.5,80)
            if i%4==0 and q: s.d(t,49 if i==0 else 57,70+q*12)
        M=me2 if q==2 else mel
        for x,m,d in M: s.n([6,1,5,1][q],q*32+x,m,d*.97,[80,92,92,104][q]);
        if q in(1,3): [s.n(5 if q==3 else 6,q*32+x,m,d*.95,88) for x,m,d in M]
        if q==3: [s.n(2,q*32+x,m-12,d*.95,92) for x,m,d in M]
        for k in range(8): s.d(q*32+30+k*.25,38,40+k*9)
    s.end=128;s.write('fountains',.1,bit='128k')
# ---------------------------------------------------------------- the show in the orb: 38 bars of 2.75 s, scenes cut on bars 4, 12, 20, 28 and 34
def orbita():
    s=Song(240/2.75,11)
    for c,p,v,pan in((0,89,92,64),(1,48,92,50),(2,60,88,76),(3,43,100,64),(4,46,86,40),(5,11,78,86),(6,91,74,64),(7,52,72,64),(8,47,104,64),(10,38,92,64),(11,81,62,72),(12,56,84,80)): s.inst(c,p,v,pan,88,30)
    s.inst(9,48,104,64,64); pv=None; B=lambda a,c,m=0:[(a+i,x) for i,x in enumerate(c)]
    H=['D:m','D:m','Bb:maj7','A:sus']+['D:maj','A:maj','B:m7','G:maj7','D:maj','A:maj','G:maj7','A:sus']+['Bb:maj7','F:maj','G:m9','D:m7','Bb:maj7','F:maj','C:sus','C:maj']+['F:maj','C:maj','D:m7','Bb:maj7','F:maj','C:maj','Bb:maj7','A:sus']+['D:m','D:m','F:maj','C:maj','Bb:maj','A:7']+['D:maj','G:maj7','A:7','D:maj']
    for i,x in enumerate(H):
        c=ch(x);t=i*4;pv=voice(c,pv,55,76);r=near(c[0]+24,31,43);sc=0 if i<4 else 1 if i<12 else 2 if i<20 else 3 if i<28 else 4 if i<34 else 5
        [s.n(0,t,m,3.98,[52,58,62,56,60,70][sc]) for m in pv]; s.n(3,t,r,3.95,[58,66,60,72,80,100][sc])
        ar=[pv[0],pv[1],pv[2],pv[-1],pv[2]+12 if pv[2]<70 else pv[2],pv[-1],pv[2],pv[1]]
        if sc==0 and i>1: [s.n(6,t+k*2,pv[k]+12,1.9,54) for k in(0,1)]
        if sc==1:
            [s.n(4,t+k*.5,ar[k],.9,52+(i-4)*3,.006) for k in range(8)]; [s.n(1,t,m,3.95,44+(i-4)*6) for m in pv]
            if i>7: [s.n(2,t,m-(12 if m>66 else 0),3.95,48+(i-8)*10) for m in pv[:3]]; [s.n(7,t,m+12,3.9,54) for m in pv[-2:]]
            if i==11: [s.d(t+k*.25,38,20+k*5) for k in range(16)]; [s.n(8,t+k*.5,near(c[0]+36,40,51),.5,50+k*7) for k in range(8)]
        if sc==2:
            [s.n(5,t+k*.75+.25*(k%2),ar[(k*3)%8]+12,1.2,46,.02) for k in range(5)]; [s.n(6,t,m+12,3.98,44) for m in pv[-2:]]; [s.n(7,t,m,3.98,46) for m in pv[:2]]
            if i%2: s.n(4,t+2,ar[3]+12,2,50)
        if sc==3:
            [s.n(4,t+k*.5,ar[k],.9,56,.006) for k in range(8)]; [s.n(1,t,m,3.95,60+(i-20)*4) for m in pv]; [s.d(t+x,47 if x%2 else 45,58+(i-20)*3) for x in(0,1.5,2,3,3.5)]; s.d(t,36,74)
            if i>23: [s.n(2,t,m-(12 if m>66 else 0),3.9,70) for m in pv[:3]]
        if sc==4:
            for k in range(16): s.n(10,t+k*.25,r+(12 if k%4==2 else 0),.2,84+(i-28)*4,.002); s.n(11,t+k*.25,ar[k%8]+12,.2,52+(i-28)*5,.002)
            for k in range(4): s.d(t+k,36,104); s.d(t+k+.5,42,60)
            for k in(1,3): s.d(t+k,38,92)
            [s.n(1,t,m,3.95,60+(i-28)*7) for m in pv]
            if i==33: [s.d(t+k*.25,38,46+k*4) for k in range(16)]
        if sc==5:
            for q in(1,2,7): [s.n(q,t,m+(12 if q==7 else 0),3.95,100) for m in pv]
            [s.n(4,t+k*.5,ar[k]+12,.9,72,.006) for k in range(8)]; s.d(t,49,112); s.d(t,36,112); s.d(t+2,57,84); s.n(8,t,near(c[0]+36,40,51),2,112); s.n(8,t+3,near(c[0]+36,40,51),.5,96); s.n(8,t+3.5,near(c[0]+36,40,51),.5,104)
    mel=[(0,78,3),(3,76,1),(4,73,3),(7,74,1),(8,78,2),(10,81,2),(12,79,4),(16,81,3),(19,83,1),(20,81,2),(22,76,2),(24,78,2),(26,79,2),(28,76,4)]
    for x,m,d in mel: s.n(1,16+x,m,d*.98,84); s.n(6,16+x,m,d*.98,56)
    for x,m,d in[(0,77,3),(3,74,1),(4,72,4),(8,74,2),(10,77,1),(11,79,1),(12,77,4),(16,82,3),(19,81,1),(20,77,4),(24,79,2),(26,77,2),(28,76,4)]: s.n(6,48+x,m,d*.98,78); s.n(7,48+x,m,d*.98,52)
    for x,m,d in[(0,72,1.5),(1.5,77,2.5),(4,76,1.5),(5.5,79,2.5),(8,81,3),(11,79,1),(12,77,4),(16,81,1.5),(17.5,84,2.5),(20,79,3),(23,81,1),(24,82,2),(26,81,2),(28,76,4)]: s.n(2,80+x,m-0,d*.98,94); s.n(1,80+x,m,d*.98,74)
    for x,m,d in[(0,78,2),(2,81,2),(4,83,2),(6,79,2),(8,85,2),(10,81,1),(11,83,1),(12,86,4)]: s.n(12,136+x,m,d*.98,108); s.n(1,136+x,m,d*.98,100); s.n(7,136+x,m,d*.98,84)
    [s.n(q,152,m,5,92) for q in(0,1,2,7) for m in(50,57,62,66,69,74)]; s.n(3,152,26+12,5,104); s.d(152,49,112); s.d(152,36,112); s.write('orbita',4,.5,-16)
# ---------------------------------------------------------------- the concert in the stadium: 64 bars of 1.875 s (128 bpm); src/show.js cuts its pictures on the same bars
def concert():
    s=Song(128,29)
    for c,p,v,pan in((0,30,84,30),(1,29,80,98),(2,81,84,64),(3,38,108,64),(4,90,74,50),(5,0,84,64),(6,48,78,64),(7,52,82,64),(8,34,100,64),(10,81,70,76),(11,100,60,40),(12,62,86,80)): s.inst(c,p,v,pan,70,24)
    s.inst(9,16,112,64,48);pv=None
    V=['E:m','C:maj','G:maj','D:maj'];H=V*2+V*2+['A:m','C:maj','A:m','D:maj']+['G:maj','D:maj','E:m','C:maj']*3+['C:maj','G:maj','D:maj','E:m','C:maj','G:maj','A:m','D:maj']+['A:m','C:maj','A:m','D:maj']+['G:maj','D:maj','E:m','C:maj']*4+['G:maj','D:maj','C:maj','G:maj']
    S=lambda i:0 if i<8 else 1 if i<16 else 2 if i<20 else 3 if i<32 else 4 if i<40 else 5 if i<44 else 6 if i<60 else 7
    for i,x in enumerate(H):
        c=ch(x);t=i*4;pv=voice(c,pv,55,74);r=near(c[0]+24,28,39);k=S(i);g=near(c[0]+36,40,51)
        ar=[pv[0],pv[2],pv[1],pv[2],pv[0]+12,pv[2],pv[1],pv[2]]
        if k==0:
            [s.n(4,t,m,3.95,50+i*4) for m in pv]
            [s.n(11,t+q*.5,ar[q]+12,.45,46+i*4,.004) for q in range(8)]
            if i>3: [s.d(t+q,36,96) for q in range(4)]; [s.n(8,t+q*.5,r,.45,78,.004) for q in range(8)]
            if i==7: [s.d(t+2+q*.25,38,50+q*8) for q in range(8)]
        if k in(1,2):
            [s.n(8,t+q*.5,r+(12 if q==7 else 0),.45,92,.004) for q in range(8)]; [s.n(q2,t+q*.5,m,.28,70 if q%2 else 82,.006) for q in range(8) for q2,m in((0,g),(1,g+7))]
            if k==1: [s.d(t+q,36,108) for q in(0,1.5,2)]; [s.d(t+q,38,104) for q in(1,3)]; [s.d(t+q*.5,42,66 if q%2 else 80) for q in range(8)]
            else:
                n=[4,4,8,16][i-16]; [s.d(t+q*4/n,38,58+(i-16)*12+q*2) for q in range(n)]; [s.d(t+q,36,100) for q in range(4)]; [s.n(6,t,m,3.95,60+(i-16)*14) for m in pv]
        if k in(3,6,7):
            [s.d(t+q,36,116) for q in range(4)]; [s.d(t+q,38,110) for q in(1,3)]; [s.d(t+q,39,92) for q in(1,3)]; [s.d(t+q+.5,46,78) for q in range(4)]
            if (i-20)%4==0 or i==44: s.d(t,49,116)
            for q in range(4): [s.n(3,t+q+.5,r+12,.42,100,.003)]; s.n(8,t+q,r,.45,104,.003)
            for q2 in(0,1): [s.n(q2,t+b,m,d*.95,96,.006,.004*j) for b,d in((0,1.5),(1.5,1),(2.5,1.5)) for j,m in enumerate((g,g+7,g+12))]
            [s.n(4,t,m,3.95,80) for m in pv]; [s.n(7,t,m+12,3.9,74) for m in pv]
            [s.n(11,t+q*.25,ar[q%8]+12,.2,54,.002) for q in range(16)]
            if i%4==3: [s.d(t+3+q*.25,[47,45,43,38][q],100) for q in range(4)]
        if k==4:
            [s.n(5,t+q*.5,ar[q],1.2,62+(i-32)*2,.01) for q in range(8)]; s.n(5,t,r+12,3.9,70); [s.n(6,t,m,3.95,46+(i-32)*4) for m in pv]
            if i>35: [s.n(7,t,m,3.95,54+(i-36)*7) for m in pv]; s.d(t,36,70)
        if k==5:
            n=[4,8,8,16][i-40]; [s.d(t+q*4/n,38,54+(i-40)*13+q*2) for q in range(n)]; [s.d(t+q,36,104) for q in range(4)]; [s.n(q2,t,m,3.95,66+(i-40)*12) for m in pv for q2 in(4,6)]; [s.n(3,t+q*.25,r+12,.2,70+(i-40)*10,.002) for q in range(16)]
    ver=[(0,71,1.5),(1.5,74,.5),(2,76,2),(4,76,1),(5,74,1),(6,72,2),(8,71,1.5),(9.5,74,.5),(10,79,2),(12,78,1.5),(13.5,76,.5),(14,74,2)]
    hook=[(0,79,1),(1,83,1.5),(2.5,81,.5),(3,79,1),(4,78,1.5),(5.5,79,.5),(6,81,2),(8,83,1),(9,86,1.5),(10.5,83,.5),(11,81,1),(12,79,1.5),(13.5,76,.5),(14,79,2)]
    for b0 in(32,48):
        for x,m,d in ver: s.n(2,b0+x,m,d*.95,92,.006); s.n(10,b0+x,m-12,d*.95,70)
    for b0,h in((80,0),(96,0),(112,0),(176,1),(192,1),(208,1),(224,1)):
        for x,m,d in hook:
            s.n(2,b0+x,m,d*.95,108,.004); s.n(10,b0+x,m,d*.95,86); s.n(12,b0+x,m-12,d*.9,88)
            if h: s.n(7,b0+x,m,d*.95,96); s.n(12,b0+x,m-5 if m%12 in(7,2) else m-8,d*.9,72)
    for x,m,d in[(0,76,3),(3,79,1),(4,74,4),(8,78,3),(11,81,1),(12,79,4),(16,76,2),(18,79,2),(20,83,4),(24,81,3),(27,79,1),(28,78,4)]: s.n(7,128+x,m,d*.98,78); s.n(5,128+x,m+0,d*.98,80)
    [s.n(q,256,m,6,110) for q in(0,1,4,6,7) for m in(43,50,55,59,62,67)]; s.n(8,256,31,6,112); s.d(256,49,120); s.d(256,57,112); s.d(256,36,120); s.write('concert',4,.5,-14)
# ---------------------------------------------------------------- the club: 60 bars at 124 bpm, meant to go round and round; src/dance.js counts its beats
def club():
    s=Song(124,37)
    for c,p,v,pan in((0,4,80,44),(1,38,110,64),(2,90,72,64),(3,81,64,84),(4,62,74,40),(5,87,70,64),(6,48,56,64),(7,53,64,64),(10,39,84,64)): s.inst(c,p,v,pan,62,34)
    s.inst(9,25,112,64,30);pv=None;A=['F:m9','F:m9','Db:maj7','Eb:7'];B=['Db:maj7','Eb:7','F:m9','Ab:maj7'];H=A*4+B*4+['Bb:m7','Bb:m7','Db:maj7','C:7']*2+B*4+A*1
    S=lambda i:0 if i<8 else 1 if i<16 else 2 if i<32 else 3 if i<40 else 4 if i<56 else 5
    for i,x in enumerate(H):
        c=ch(x);t=i*4;pv=voice(c,pv,55,75);r=near(c[0]+24,29,40);k=S(i);full=k in(2,4)
        if k!=3 or i>37:
            for q in range(4): s.d(t+q,36,118)
        for q in range(4):
            if k!=3: s.d(t+q+.5,46,74 if full else 62)
        if k in(1,2,4,5) or i>37: [s.d(t+q,39,96) for q in(1,3)]; [s.d(t+q,38,60) for q in(1,3)]
        for q in range(16):
            if k>0 and k!=3 and q%4!=2: s.d(t+q*.25,42,34+(q%2)*10)
        if k!=3:
            for b,n,d in((.5,0,.35),(1.5,0,.3),(1.75,12,.2),(2.5,0,.35),(3.25,7,.2),(3.5,10,.4)): s.n(1,t+b,r+n,d,104,.003)
            if full: [s.n(10,t+q+.5,r+12,.3,74,.003) for q in range(4)]
        for b in((0,.75,1.5,2.75,3.5) if k in(2,4) else (.75,2.75) if k in(0,1,5) else ()): [s.n(0,t+b,m,.28,82 if full else 64,.004) for m in pv]
        if k in(2,4): [s.n(2,t,m,3.9,58) for m in pv]
        if k==3: [s.n(6,t,m,3.95,60+(i-32)*4) for m in pv]; [s.n(7,t,m,3.95,56+(i-32)*4) for m in pv[-2:]]; [s.n(3,t+q*.5,pv[q%len(pv)]+12,.45,46+(i-32)*7,.004) for q in range(8)]
        if i in(38,39): n=8 if i==38 else 16; [s.d(t+q*4/n,38,50+(i-38)*26+q*2) for q in range(n)]
        if i in(8,16,24,40,48): s.d(t,49,112)
        if i in(15,31): [s.d(t+3+q*.25,[50,47,45,43][q],96) for q in range(4)]
    hook=[(0,72,.5),(.75,75,.5),(1.5,77,1),(3,75,.5),(3.5,72,.5),(4,70,.75),(5,72,.5),(5.5,75,1.5),(8,77,.5),(8.75,80,.5),(9.5,79,1),(11,77,.5),(11.5,75,.5),(12,72,2.5)]
    for b0,h in((64,0),(80,0),(96,1),(112,1),(160,1),(176,1),(192,2),(208,2)):
        for x,m,d in hook:
            s.n(3,b0+x,m,d*.9,92,.004)
            if h: s.n(5,b0+x,m,d*.9,84,.004)
            if h>1: s.n(4,b0+x,m-12,d*.8,86,.004)
    for x,m,d in[(0,77,2),(2,80,2),(4,82,3),(7,80,1),(8,77,4),(12,79,4),(16,77,2),(18,80,2),(20,85,3),(23,84,1),(24,82,4),(28,79,4)]: s.n(7,128+x,m,d*.98,84)
    s.end=240;s.write('club',.02,.5,-14)
import inspect
J={'lounge1':lambda:lounge('lounge1',11,84,A1,B1,66,69,M1,M2),'lounge2':lambda:lounge('lounge2',12,76,A2,B2,11,72,M2,M1),'drive1':lambda:drive('drive1',21,100,P1,P1b,76,L1,L2),'drive2':lambda:drive('drive2',22,92,P3,P3b,72,L2,L1),'funk1':lambda:funk('funk1',31,108,F1,F1b,71,K1,K2,66),'funk2':lambda:funk('funk2',32,114,F2,F2b,74,K2,K1,73),'band1':lambda:band('band1',41,148,S1,S1b,69),'band2':lambda:band('band2',42,164,S2,S2b,67),'fountains':fountains,'orbita':orbita,'concert':concert,'club':club}
for k in (sys.argv[2:] or J): J[k]()
