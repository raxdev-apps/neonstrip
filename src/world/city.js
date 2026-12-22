/* Every building of the block and the skyline around it. Walls come from the real outlines; windows, shop fronts,
   rooms behind glass and night lights are drawn by one shader, so the whole city costs a few draw calls. */
import * as THREE from 'three';
import { G, Bag, walls, offset, lit, rng, canvasTex, area2 } from './common.js';

/* wall, glass, [bay, floor, window width, window height], [type, lit rooms, crown neon, bands], neon colour.  type 0 windows 1 glass skin 2 podium 3 car park */
const c = (h) => new THREE.Color(h);
export const STYLE = {
  lago: [0xd9b98c, 0x5a5348, [3.7, 3.3, 0.5, 0.56], [0, 0.42, 0.55, 1], 0xffc46b], lagopod: [0xdcc19a, 0x5b4a3a, [5.2, 5.6, 0.5, 0.6], [2, 0.8, 0.3, 1], 0xffb95e],
  lumiere: [0xd8c9ae, 0x4f5a66, [3.6, 3.2, 0.46, 0.6], [0, 0.45, 0.6, 1], 0x9fc3ff], lumpod: [0xcdbb9b, 0x4a4138, [4.4, 5, 0.52, 0.66], [2, 0.85, 0.35, 1], 0xffce7a],
  imperator: [0xeae6db, 0x5f7688, [4, 3.3, 0.58, 0.58], [0, 0.44, 0.5, 1], 0xcfe0ff], imppod: [0xece7da, 0x5a5144, [6, 6.2, 0.44, 0.62], [2, 0.7, 0.3, 1], 0xffd9a0],
  nova: [0x2f3a48, 0x3e5a76, [3.3, 3.4, 0.86, 0.8], [1, 0.4, 0.8, 0], 0x9b7bff], novapod: [0x363a44, 0x3d5068, [4.2, 5, 0.9, 0.86], [1, 0.7, 0.8, 0], 0xb06cff],
  rosada: [0xd9b6a6, 0x6a5560, [3.6, 3.1, 0.7, 0.5], [0, 0.4, 1.2, 0], 0xff4d8d], rospod: [0xd49a8e, 0x5a3a44, [4.6, 5.2, 0.6, 0.6], [2, 0.8, 1.4, 0], 0xff3d86],
  spur: [0xb9a893, 0x5a4a3c, [3.7, 3.1, 0.62, 0.52], [0, 0.4, 0.9, 0], 0xff7b3a], spurpod: [0xa8917c, 0x4a3a30, [5, 5.4, 0.55, 0.62], [2, 0.8, 1.1, 0], 0xff8a3c],
  star: [0x8a8076, 0x55606a, [3.6, 3.15, 0.72, 0.6], [0, 0.42, 1.1, 0], 0xff3f6c], starpod: [0x7d6f68, 0x42353a, [5, 5.2, 0.7, 0.7], [2, 0.85, 1.4, 0], 0xff4b7a],
  glass: [0x41505c, 0x47687f, [1.7, 3.6, 0.93, 0.84], [1, 0.38, 0.4, 0], 0xcfe4ff], metal: [0xa9aeb4, 0x54636f, [5, 6, 0.9, 0.8], [1, 0.75, 0.3, 0], 0xe8f0ff],
  velvet: [0x6b5b63, 0x4a4454, [3.6, 3.4, 0.6, 0.66], [0, 0.55, 1.2, 1], 0xd77bff], loop: [0xc9cdd1, 0x4d6074, [3.6, 3.1, 0.66, 0.56], [0, 0.42, 1.1, 0], 0x4db8ff],
  shop: [0xb79f86, 0x4c4038, [4.2, 4.6, 0.72, 0.68], [2, 0.9, 0.9, 0], 0xffa94d], plain: [0xb5a690, 0x4e4a44, [4.4, 4.2, 0.5, 0.5], [2, 0.6, 0.2, 0], 0xffc27a], park: [0xa39a8d, 0x15161a, [8, 3.1, 0.94, 0.42], [3, 0.6, 0, 0], 0xffffff],
  far1: [0xc7b092, 0x55534e, [4, 3.2, 0.55, 0.52], [0, 0.4, 0.5, 0], 0xffb765], far2: [0x6e6a68, 0x4c5f70, [3, 3.4, 0.84, 0.74], [1, 0.4, 0.6, 0], 0x9fd0ff], far3: [0xd8d2c6, 0x5b6a74, [4, 3.2, 0.6, 0.5], [0, 0.36, 0.5, 0], 0xff9d8a], gold: [0x9a7434, 0xb98a3c, [1.8, 3.5, 0.95, 0.88], [1, 0.3, 0.6, 0], 0xffcf6b]
};
const KEYS = Object.keys(STYLE), IX = Object.fromEntries(KEYS.map((k, i) => [k, i])), LIN = 'vec3(' , v3 = (h) => { const q = c(h); return `vec3(${q.r.toFixed(4)},${q.g.toFixed(4)},${q.b.toFixed(4)})`; }, v4 = (a) => `vec4(${a.map((x) => x.toFixed(3)).join(',')})`;
const arr = (t, n, f) => `const ${t} ${n}[${KEYS.length}]=${t}[${KEYS.length}](${KEYS.map((k) => f(STYLE[k])).join(',')});`;
/* the look of a resort is read once per corner, not once per pixel */
const VH = `attribute vec4 aS; attribute vec2 aF; varying vec4 vS; varying vec3 vN; varying vec2 vUvc; varying float vStreet,vFl; flat varying vec4 vWa,vGa,vBa,vNa; ${arr('vec3', 'WALL', (s) => v3(s[0]))}${arr('vec3', 'GLASS', (s) => v3(s[1]))}${arr('vec4', 'BAY', (s) => v4(s[2]))}${arr('vec4', 'KIND', (s) => v4(s[3]))}${arr('vec3', 'NEON', (s) => v3(s[4]))}`;
const FH = `varying vec4 vS; varying vec3 vN; uniform vec3 uSunD,uSunC; flat varying vec4 vWa,vGa,vBa,vNa;
  float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
  float fGl=0.,fRo=.86,fLd=1.; vec2 fUv=vec2(0.); vec3 fEm=vec3(0.); vec2 fNr=vec2(0.);
  float bandf(float x,float a,float b,float w){ return clamp((x-a)/w+.5,0.,1.)*(1.-clamp((x-b)/w+.5,0.,1.)); }
  /* a lit room behind the glass: one box per bay, seen in true perspective */
  vec3 room(vec2 uv,vec2 cell,vec3 vd,float seed,out float dep){ vec3 p=vec3(uv,0.); vec3 d=vec3(vd.xy/cell,max(vd.z,.05)/(cell.x*1.5)); d.x+=d.x<0.?-1e-3:1e-3; d.y+=d.y<0.?-1e-3:1e-3; vec3 t=vec3((step(0.,d.x)-p.x)/d.x,(step(0.,d.y)-p.y)/d.y,1./d.z); float m=min(t.x,min(t.y,t.z)); vec3 q=p+d*m; dep=q.z;
    vec3 a=.45+.4*cos(6.283*(seed*vec3(1.,1.3,.8)+vec3(.02,.12,.22))); a=mix(vec3(.95,.70,.42),a,.55); vec3 col; if(m==t.y) col=d.y<0.?vec3(.36,.24,.17)*(.8+.3*step(.5,fract(q.x*3.)+0.)):vec3(1.05,.95,.8)*(1.+1.6*step(abs(fract(q.x*3.)-.5),.12)*step(abs(fract(q.z*3.)-.5),.2)); else if(m==t.x) col=a*.85; else { col=a*(.75+.5*step(.5,fract(q.x*2.5))*step(.32,q.y)*step(q.y,.78)); }
    float fg=step(q.y,.32+.12*h1(floor(vec2(q.x*7.,seed*91.))))*step(.45,h1(floor(vec2(q.x*7.+3.,seed*37.)))); if(m!=t.y) col=mix(col,vec3(.12,.08,.07),fg*.65); return col*(1.-.45*q.z); }`;
const COLOR = `{ float seed=vS.y,H=vS.z,part=vS.w; vec2 q=vUvc; vec3 wall=vWa.rgb*(.94+.12*seed), gl=vGa.rgb; vec4 B=vBa,K=vec4(vWa.w,vGa.w,vNa.w,vS.x); float fw=max(fwidth(q.x),1e-4),fh=max(fwidth(q.y),1e-4);
  float grime=.93+.07*sin(q.x*.21+seed*40.)*sin(q.y*.13+seed*9.); fLd=1.-smoothstep(.02,.10,max(fw,fh)); fUv=q; vec2 du=part>.5?vWp.xz*.31:q*.29; float d1=fLd>.0?texture2D(uDet,du).r:.5,d2=texture2D(uDet,du*.137+seed).r,d3=texture2D(uDet,vec2(q.x*.55,q.y*.018)).r; grime*=mix(1.,.72+.56*d1,.85*fLd)*(.80+.40*d2)*(1.-.30*smoothstep(.52,.25,d3)*step(part,.5));
  if(part<.5&&(K.x==2.||(K.w>.5&&q.y<13.))&&max(fw,fh)<.14){ float st=texture2D(uDet,q/vec2(3.3,1.75)).g; grime*=mix(1.,.62+.76*st,.8*(1.-smoothstep(.03,.14,max(fw,fh)))); }
  if(part>.5&&part<1.5){ float g=h1(floor(vWp.xz*2.)); wall=mix(vec3(.40,.385,.36),wall,.25)*(.9+.12*g*(1.-smoothstep(.05,.4,fw))); diffuseColor.rgb*=wall; fRo=.95; }
  else if(part>1.5){ diffuseColor.rgb*=wall*1.04; fRo=.8; }
  else { bool shop=vStreet>.5&&K.x!=3.&&q.y<5.&&H>4.2; vec2 bay=B.xy; float base=vStreet>.5&&K.x<1.5&&H>14.?5.:0.;
    if(shop){ bay=vec2(5.2,5.); base=0.; } vec2 g=vec2(q.x/bay.x+seed*7.,(q.y-base)/bay.y), id=floor(g), f=fract(g); vec2 aw=vec2(fw/bay.x,fh/bay.y);
    float ww=shop?.86:B.z, wh=shop?.74:B.w, x0=.5-ww*.5, y0=shop?.05:K.x==1.?.12:.24; float wx=bandf(f.x,x0,x0+ww,aw.x), wy=bandf(f.y,y0,y0+wh,aw.y); float lod=clamp(max(aw.x,aw.y)*1.6-.35,0.,1.); float W=mix(wx*wy,ww*wh,lod);
    vec2 f2=f,g2=(f-vec2(x0,y0))/vec2(ww,wh); float in2=W,lit_=1.,frm=0.; if(lod<1.){ /* recess, frames and sun shadow: only where a window covers a few pixels */
    vec3 Tg=normalize(vec3(-vN.z,0.,vN.x))*vFl,Vw=normalize(vWp-cameraPosition); vec3 vt=vec3(dot(Vw,Tg),Vw.y,max(.12,-dot(Vw,vN))); float dep_=K.x==1.?.10:K.x==3.?.0:K.x==2.?.34:.26; vec2 sh=vt.xy/vt.z*dep_/bay; f2=f+clamp(sh,-.45,.45); in2=bandf(f2.x,x0,x0+ww,aw.x)*bandf(f2.y,y0,y0+wh,aw.y); vec3 sn=vec3(dot(uSunD,Tg),uSunD.y,dot(uSunD,vN)); vec2 f3=f2+(sn.z>.04?clamp(sn.xy/sn.z*dep_/bay,-1.,1.):vec2(9.)); lit_=sn.z>.04?bandf(f3.x,x0,x0+ww,aw.x*1.5)*bandf(f3.y,y0,y0+wh,aw.y*1.5):0.;
    g2=(f2-vec2(x0,y0))/vec2(ww,wh); vec2 np=max(vec2(1.),floor(bay*vec2(ww,wh)/(K.x==2.?vec2(1.15,1.5):vec2(1.25,2.4))+.5)); vec2 pf=abs(fract(g2*np)-.5); vec2 pw=.045*np/(bay*vec2(ww,wh)); vec2 pa=aw*np/vec2(ww,wh); frm=max(smoothstep(.5-pw.x-pa.x,.5-pw.x+pa.x,pf.x),smoothstep(.5-pw.y-pa.y,.5-pw.y+pa.y,pf.y))*(1.-lod)*(shop||K.x==3.?0.:1.); }
    float top=step(H-1.6,q.y); W*=1.-top; if(q.y<base) W=0.; float jam=(shop||K.x==3.)?0.:W*(1.-in2)*(1.-lod);
    float r=h1(id+floor(seed*97.)), r2=h1(id.yx+13.+floor(seed*51.)); 
    vec3 mull=K.x==1.?wall*.8:wall; if(K.x==1.&&!shop){ float m=1.-bandf(fract(g.x*1.),.03,.97,aw.x)*(1.-lod); mull=mix(wall,vec3(.7,.74,.78),.25); }
    if(K.w>.5&&K.x<2.5){ float bd=bandf(f.y,.92,1.02,aw.y)*(1.-lod); mull*=1.+.16*bd; float pil=bandf(f.x,-.02,.06,aw.x)+bandf(f.x,.94,1.02,aw.x); mull*=1.+.08*pil*(1.-lod); }
    float ao=mix(1.,.72+.28*smoothstep(0.,.10,(y0+wh-f.y)),1.-lod); float sill=bandf(f.y,y0-.05,y0,aw.y)*wx*(1.-lod);
    vec3 col=mull*grime*(1.+.12*sill); vec3 gcol=gl*(.55+.5*r)*ao; float cur=step(.55,r2)*(K.x==1.?0.:1.); gcol=mix(gcol,vec3(.55,.5,.44)*ao,cur*.45*(1.-lod));
    if(K.x==3.){ gcol=vec3(.05,.05,.055); }
    if(!shop&&K.x!=3.){ gcol*=mix(1.,.55+.45*lit_,.8*(1.-lod)); float bl=cur*step(1.-.75*r,g2.y); gcol=mix(gcol,vec3(.62,.57,.49)*(.55+.45*lit_)*ao,bl*.55*(1.-lod)*(1.-frm)); gcol=mix(gcol,K.x==1.?vec3(.16,.17,.18):mix(vec3(.13,.115,.10),wall*.9,step(.5,seed)),frm); gcol=mix(gcol,mull*grime*(f2.y>y0+wh?.42:f2.y<y0?1.05:.66),jam); }
    fGl=W*(K.x==3.?0.:1.)*(1.-frm)*(1.-jam); fRo=mix(.86,.10,fGl); 
    float on=step(1.-K.y*.62,r)*uNight; float dimf=mix(1.,.5,smoothstep(120.,700.,length(cameraPosition-vWp))); float fl=1.; 
    vec3 warm=mix(vec3(1.,.62,.30),mix(vec3(1.,.83,.62),vec3(.72,.82,1.),step(.86,r2)),r2); float near=(1.-smoothstep(25.,70.,length(cameraPosition-vWp)));
    if(shop){ vec3 T=normalize(vec3(-vN.z,0.,vN.x)),V=normalize(vWp-cameraPosition); float dep; vec2 iu=vec2((f.x-x0)/ww,(f.y-y0)/wh); vec3 rm=room(clamp(iu,0.,1.),vec2(bay.x*ww,bay.y*wh),vec3(dot(V,T)*sign(vFl),V.y,max(.08,-dot(V,vN))),r,dep); float mu=1.-bandf(fract(iu.x*3.),.02,.98,aw.x*3.5/ww); rm*=1.-.8*mu*wy;
      gcol=rm*.30; rm=mix(vec3(dot(rm,vec3(.333))),rm,.92); fEm+=rm*rm*W*mix(.12,.78,uNight); fRo=mix(.86,.16,W); float sg=bandf(f.y,.82,.97,aw.y)*bandf(f.x,.08,.92,aw.x); vec3 sc=.5+.5*cos(6.283*(r+vec3(0.,.33,.67))); sc=mix(vNa.rgb,sc,.45); float let=step(.35,h1(vec2(floor(f.x*46.),r*77.)))*bandf(f.y,.86,.93,aw.y); col=mix(col,vec3(.07,.06,.07),sg); fEm+=sc*sg*(.12+let*1.5)*mix(.25,1.25,uNight); }
    else if(K.x==3.) fEm+=vec3(1.,.86,.62)*W*uNight*.16*(.6+.6*bandf(f.y,.55,.62,aw.y));
    else { float gx=1.-.55*abs(f.x-.5)*2.*(1.-lod); fEm+=warm*on*W*(1.-frm)*(1.-jam)*(.16+.62*r2*r2)*(1.-cur*.5)*dimf*gx*(K.x==1.?.62:.9); fEm+=vec3(.05,.045,.075)*W*uNight*(1.-on); }
    float wash=exp(-max(q.y-base,0.)*.055)*.24+exp(-(H-q.y)*.10)*.42*K.z; if(H>30.) fEm+=(wall*.8+.06)*vNa.rgb*wash*uNight*(1.-W*.7)*(K.x==1.?1.7:1.25); 
    diffuseColor.rgb*=mix(col,gcol,W); }
  }`;
export function facade(env) {
  return lit(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, vertexColors: true, envMapIntensity: 1 }), { key: 'city', name: 'facade', uniforms: { uSunD: G.uSunD, uSunC: G.uSunC }, vh: VH, v: 'int S=int(aS.x+.5); vWa=vec4(WALL[S],KIND[S].x); vGa=vec4(GLASS[S],KIND[S].y); vBa=BAY[S]; vNa=vec4(NEON[S],KIND[S].z); vS=vec4(KIND[S].w,aS.yzw); vN=normal; vUvc=uv; vStreet=aF.x; vFl=aF.y;', fh: 'varying vec2 vUvc; varying float vStreet,vFl;' + FH, color: COLOR, rough: 'roughnessFactor=fRo;', normal: 'if(fLd>.01){ vec3 vT=normalize((viewMatrix*vec4(normalize(vec3(-vN.z,1e-4,vN.x))*vFl,0.)).xyz),vB=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); float e=.004,h0=texture2D(uDet,fUv*.29).r,hx=texture2D(uDet,fUv*.29+vec2(e,0.)).r,hy=texture2D(uDet,fUv*.29+vec2(0.,e)).r; if(vS.w<.5) normal=normalize(normal-(vT*(hx-h0)+vB*(hy-h0))*1.1*fLd*(1.-fGl)); }', metal: 'metalnessFactor=fGl*.55;', emit: 'totalEmissiveRadiance+=fEm; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+.04,fGl*.6);' });
}
const FX = { aS: 4, aF: 2 };
function prism(bag, rings, tri, b, h, si, seed, street, parapet) {
  const y0 = b, H = h - b, wallE = (s, fl) => ({ aS: [si, seed, H, 0], aF: [street, fl] });
  rings.forEach((r, k) => walls(r, k > 0, (x0, z0, x1, z1, nx, nz, L, d) => { const n = [nx, 0, nz], T = (x1 - x0) * -nz + (z1 - z0) * nx > 0 ? 1 : -1, bays = 1; const a = [x0, y0, z0], q = [x1, y0, z1], e = [x1, h, z1], f = [x0, h, z0]; const front = ((x1 - x0) * nz - (z1 - z0) * nx) > 0; const uv = [[d, 0], [d + L, 0], [d + L, H], [d, H]], E = wallE(0, T);
    if (front) bag.quad(a, q, e, f, n, uv, [1, 1, 1], E); else bag.quad(q, a, f, e, n, [uv[1], uv[0], uv[3], uv[2]], [1, 1, 1], E); }));
  const flatv = rings.flat(), R = { aS: [si, seed, H, 1], aF: [0, 1] }, up = [0, 1, 0], P = (i, y) => [flatv[i * 2], y, flatv[i * 2 + 1]], cap = (y, dn) => { for (let i = 0; i < tri.length; i += 3) { let [a, b2, c2] = [tri[i], tri[i + 1], tri[i + 2]]; const pa = P(a, y), pb = P(b2, y), pc = P(c2, y), s = (pb[0] - pa[0]) * (pc[2] - pa[2]) - (pc[0] - pa[0]) * (pb[2] - pa[2]); const o = (s > 0) !== !!dn ? [pa, pc, pb] : [pa, pb, pc]; bag.tri(o[0], o[1], o[2], dn ? [0, -1, 0] : up, [0, 0], [0, 0], [0, 0], [1, 1, 1], R); } };
  cap(h - (parapet ? 0.02 : 0)); if (b > 0.5) cap(b, 1);
}
/* a moulding that follows the outline: the crisp shadow line every real building has */
function band(bag, r, y, t, out, si, seed, col = [1, 1, 1]) { if (r.length < 6 || r.length > 400) return; const o = offset(r, out), n = r.length / 2, E = { aS: [si, seed, t, 2], aF: [0, 1] }; walls(o, false, (x0, z0, x1, z1, nx, nz) => { const f = ((x1 - x0) * nz - (z1 - z0) * nx) > 0, a = [x0, y, z0], b = [x1, y, z1], c2 = [x1, y + t, z1], d = [x0, y + t, z0], u = [[0, 0], [1, 0], [1, 1], [0, 1]]; f ? bag.quad(a, b, c2, d, [nx, 0, nz], u, col, E) : bag.quad(b, a, d, c2, [nx, 0, nz], u, col, E); });
  const s = area2(r) > 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = [r[i * 2], y + t, r[i * 2 + 1]], B = [r[j * 2], y + t, r[j * 2 + 1]], C = [o[j * 2], y + t, o[j * 2 + 1]], D = [o[i * 2], y + t, o[i * 2 + 1]]; const u = [[0, 0], [0, 0], [0, 0], [0, 0]], lo = (p) => [p[0], y, p[2]]; s ? bag.quad(A, B, C, D, [0, 1, 0], u, col, E) : bag.quad(D, C, B, A, [0, 1, 0], u, col, E); s ? bag.quad(lo(D), lo(C), lo(B), lo(A), [0, -1, 0], u, col, E) : bag.quad(lo(A), lo(B), lo(C), lo(D), [0, -1, 0], u, col, E); } }
function tube(bag, r, y, t, out, col) { const o = offset(r, out); walls(o, false, (x0, z0, x1, z1, nx, nz) => { const f = ((x1 - x0) * nz - (z1 - z0) * nx) > 0, a = [x0, y, z0], b = [x1, y, z1], c2 = [x1, y + t, z1], d = [x0, y + t, z0], u = [[0, 0], [1, 0], [1, 1], [0, 1]]; f ? bag.quad(a, b, c2, d, [nx, 0, nz], u, col) : bag.quad(b, a, d, c2, [nx, 0, nz], u, col); }); }

export function createCity(scene, D, FAR, mats, low, blk) {
  const mat = facade(), cells = {}, r = rng(5), neon = new Bag(), cols = [], cellOf = (x, z) => { const k = blk ? Math.floor((x - D.b[0]) / 300) + '_' + Math.floor((z - D.b[1]) / 350) : `${x < -60 ? 0 : 1}_${z < -230 ? 0 : z < 110 ? 1 : 2}`; return cells[k] || (cells[k] = new Bag(FX)); };
  for (const b of D.b_) {
    const R = b.r[0]; let cx = 0, cz = 0; for (let i = 0; i < R.length; i += 2) { cx += R[i]; cz += R[i + 1]; } cx /= R.length / 2; cz /= R.length / 2; const bag = cellOf(cx, cz), seed = r(), si = IX[b.s] ?? IX.shop, st = STYLE[b.s] || STYLE.shop, A = Math.abs(area2(R)), street = b.b < 1 && !b.k && b.s !== 'park' ? 1 : 0, y0 = b.b < 1 ? 0 : b.b;
    prism(bag, b.r, b.t, y0, b.h, si, seed, street);
    if (b.k === 'roof') { band(bag, R, b.h - 0.75, 0.9, 0.25, si, seed); let last = [1e9, 0]; if (b.b < 12) walls(R, false, (x0, z0, x1, z1, nx, nz, L) => { const n = Math.max(1, Math.round(L / 9)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t - nx * 0.7, z = z0 + (z1 - z0) * t - nz * 0.7; if (Math.hypot(x - last[0], z - last[1]) > 6) { cols.push([x, 0, z, 0.32, b.b]); last = [x, z]; } } }); continue; }
    const tall = b.h > 30, pod = st[3][0] === 2; band(bag, R, b.h - 0.35, tall ? 1.7 : 1.25, tall ? 0.45 : 0.38, si, seed); if (street && b.h > 7) band(bag, R, 4.95, 0.42, 0.3, si, seed); if (tall && st[3][3] > 0.5) { band(bag, R, b.h - 7.4, 0.6, 0.35, si, seed); band(bag, R, y0 + 13, 0.6, 0.35, si, seed); }
    if (st[3][2] > 0.7) { const q = new THREE.Color(st[4]); const cc = [q.r, q.g, q.b]; tube(neon, R, b.h + (tall ? 0.6 : 0.4), tall ? 0.55 : 0.2, tall ? 0.52 : 0.42, cc); if (pod) { tube(neon, R, b.h - 1.5, 0.12, 0.09, cc); tube(neon, R, 5.42, 0.12, 0.34, cc); } if (b.s === 'rosada') for (let k = 0; k < 3; k++) tube(neon, R, b.h - 5 - k * 2.4, 0.3, 0.1, cc); }
    if (A > 260) { const n = Math.min(26, 2 + A / 420 | 0); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < R.length; i += 2) { x0 = Math.min(x0, R[i]); x1 = Math.max(x1, R[i]); z0 = Math.min(z0, R[i + 1]); z1 = Math.max(z1, R[i + 1]); }
      const inside = (x, z) => { let k = false; for (let i = 0, j = R.length / 2 - 1; i < R.length / 2; j = i++) { if ((R[i * 2 + 1] > z) !== (R[j * 2 + 1] > z) && x < (R[j * 2] - R[i * 2]) * (z - R[i * 2 + 1]) / (R[j * 2 + 1] - R[i * 2 + 1]) + R[i * 2]) k = !k; } return k; };
      for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * r(), z = z0 + (z1 - z0) * r(), w = 2.2 + r() * 4, d = 2 + r() * 3; if (inside(x - w, z - d) && inside(x + w, z + d) && inside(x + w, z - d) && inside(x - w, z + d)) { const v = 0.62 + r() * 0.3; bag.box(x, b.h, z, w, 1.1 + r() * 1.8, d, 0, [v, v, v], { aS: [IX.imperator, 0.5, 2, 2], aF: [0, 1] }); } } }
    /* colonnades where the classical resorts meet the street */
    if ((b.s === 'imppod' || b.s === 'lagopod' || b.s === 'lumpod') && b.h > 10 && b.h < 20) walls(R, false, (x0, z0, x1, z1, nx, nz, L) => { if (L < 14 || Math.abs((x0 + x1) / 2) > 235) return; const n = Math.floor(L / 5.2); for (let i = 0; i <= n; i++) { const t = (i + 0.02) / (n + 0.04); cols.push([x0 + (x1 - x0) * t + nx * 0.75, 0.15, z0 + (z1 - z0) * t + nz * 0.75, 0.42, 4.85]); } });
  }
  const fb = [new Bag(FX), new Bag(FX), new Bag(FX), new Bag(FX)], sb = {}; /* silhouettes of the blocks that are not here yet: h + 1000 x block */
  for (const f of FAR) { const h = f[0] % 1000, bk = Math.floor(f[0] / 1000), R = f.slice(1); if (bk) sb[bk] ||= [new Bag(FX), new Bag()]; if (R.length < 6) continue; const cx = R[0], cz = R[1]; if (Math.abs(h - 112) < 1 && cx > 900 && cz < -600) continue; if (Math.abs(h - 111) < 1 && Math.abs(cx + 261) < 140 && Math.abs(cz - 1970) < 140) continue; /* orb and pyramid are drawn by hand */ const k = (cx > 0 ? 1 : 0) + (cz > 0 ? 2 : 0), pts = []; for (let i = 0; i < R.length; i += 2) pts.push(new THREE.Vector2(R[i], R[i + 1])); const t = THREE.ShapeUtils.triangulateShape(pts, []).flat(), s = r(); const st = h > 150 && cz < -1000 && s < 0.6 ? 'gold' : ['far1', 'far2', 'far3'][(s * 3) | 0]; prism(bk ? sb[bk][0] : fb[k], [R], t, -2.5, h, IX[st], r(), 0); if (h > 60) { const q = new THREE.Color(STYLE[st][4]); tube(bk ? sb[bk][1] : neon, R, h - 0.2, 1.3, 0.3, [q.r, q.g, q.b]); } }
  const out = []; for (const k in cells) { const m = new THREE.Mesh(cells[k].build(), mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m); out.push(m); }
  const far = fb.filter((q) => q.p.length).map((q) => { const m = new THREE.Mesh(q.build(), mat); m.matrixAutoUpdate = false; scene.add(m); return m; });
  const nm = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: true }), nb = new THREE.Mesh(neon.build(), nm); nm.name = 'neon'; nm.onBeforeCompile = (s) => { s.uniforms.uNight = G.uNight; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb*.55+.12,diffuseColor.rgb*3.4+.25,uNight);'); }; nb.matrixAutoUpdate = false; scene.add(nb); const sil = {}; for (const k in sb) sil[k] = sb[k].map((q, i) => { const m = new THREE.Mesh(q.build(), i ? nm : mat); m.matrixAutoUpdate = false; scene.add(m); return m; });
  /* columns: one classical shaft, repeated */
  const sh = new Bag(); sh.geo(new THREE.CylinderGeometry(0.86, 1, 0.9, low ? 6 : 9, 1, true).translate(0, 0.5, 0)); sh.geo(new THREE.BoxGeometry(2.5, 0.05, 2.5).translate(0, 0.975, 0)); sh.geo(new THREE.CylinderGeometry(1.2, 0.86, 0.03, 8, 1, true).translate(0, 0.94, 0)); sh.geo(new THREE.BoxGeometry(2.5, 0.035, 2.5).translate(0, 0.0175, 0));
  const sg = sh.build(), M = new THREE.Matrix4(), cc = {}; cols.forEach((c) => (cc[Math.floor(c[0] / (blk ? 380 : 170)) + ',' + Math.floor(c[2] / (blk ? 380 : 170))] ||= []).push(c)); const cms = Object.values(cc).map((l) => { const cm = new THREE.InstancedMesh(sg, mats.stone, l.length); l.forEach(([x, y, z, w, h], i) => cm.setMatrixAt(i, M.makeScale(w, h, w).setPosition(x, y, z))); cm.castShadow = cm.receiveShadow = true; cm.computeBoundingSphere(); scene.add(cm); return cm; });
  return { mat, cols: cms, sil, near: out, far, neon: nb };
}
