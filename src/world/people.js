/* People: one jointed body, drawn hundreds of times. Joints turn in the vertex shader, so a moving crowd costs the
   same as a still one. Two levels of detail share the same skeleton. Model is in metres, facing +z. */
import * as THREE from 'three';
import { G, LIGHT } from './common.js';

export const ACT = { idle: 0, walk: 1, sit: 2, eat: 3, grill: 4, pump: 5, ride: 6, lie: 7, photo: 8, hammer: 9, wave: 10, edge: 11, note: 12, swim: 13, jump: 14, talk: 15, mend: 16, sing: 17, throw: 18 };
const SKIN = [0xf0c8a4, 0xe2b48c, 0xc98f66, 0xf6d6b8, 0x9c6844, 0x6f4730], HAIR = [0x2a1d16, 0x4a3122, 0x7a5230, 0xc79a5a, 0x1b1a1c, 0x9b9a98];
const KIT = 1.02;

/* bones: 0 torso 1 head 2/3 left arm 4/5 right arm 6/7 left leg 8/9 right leg 10 tray. slots: 0 fixed 1 shirt 2 trousers 3 skin 4 hair 5 shin 6 forearm
   features: 0 always 1 her hair 2 his hair 3 sun hat 4 apron 5 tray 6 skirt */
class Body {
  constructor() { this.p = []; this.n = []; this.c = []; this.b = []; }
  add(g, bone, slot, feat = 0, color = 0xffffff) { g = g.index ? g.toNonIndexed() : g; const P = g.attributes.position, N = g.attributes.normal, c = new THREE.Color(color); for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(c.r, c.g, c.b); this.b.push(bone, slot, feat); } return this; }
  geo(n) {
    const g = new THREE.InstancedBufferGeometry(), f = (a, k) => new THREE.Float32BufferAttribute(a, k); g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3)); g.setAttribute('bone', f(this.b, 3));
    for (const k of ['aPose', 'aTop', 'aLow', 'aLook']) { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } return g;
  }
}
const cyl = (r1, r0, y1, y0, x, z, s, open) => new THREE.CylinderGeometry(r1, r0, y1 - y0, s, 1, !!open).translate(x, (y0 + y1) / 2, z), ball = (r, x, y, z, sx, sy, sz, a = 8, b = 6) => new THREE.SphereGeometry(r, a, b).scale(sx, sy, sz).translate(x, y, z);
const lathe = (pts, s, zs) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), s).scale(1, 1, zs);
const HC = 1.672, HR0 = 0.152;   // head: a little larger than life, that is where the warmth comes from
function build(hi) {
  const B = new Body(), S = hi ? 14 : 7, L = hi ? 9 : 4, sp = (r, x, y, z, sx = 1, sy = 1, sz = 1, a = hi ? 9 : 5, b = hi ? 7 : 3) => ball(r, x, y, z, sx, sy, sz, a, b);
  /* soft, rounded body: one smooth pear for the shirt, one for the hips */
  B.add(lathe([[0.02, 0.905], [0.12, 0.915], [0.168, 0.96], [0.174, 1.04], [0.166, 1.14], [0.166, 1.24], [0.166, 1.315], [0.152, 1.38], [0.112, 1.428], [0.058, 1.455]], S, 0.76), 0, 1); B.add(lathe([[0.01, 0.77], [0.09, 0.785], [0.146, 0.83], [0.17, 0.9], [0.171, 0.975]], S, 0.8), 0, 2);
  B.add(cyl(0.05, 0.058, 1.56, 1.42, 0, 0.002, hi ? 12 : 5, 1), 0, 3); if (hi) { B.add(new THREE.TorusGeometry(0.066, 0.014, 5, 14).rotateX(1.5).scale(1, 1, 0.92).translate(0, 1.45, 0.004), 0, 1); }
  /* head: round, with soft cheeks and chin */
  B.add(lathe([[0.001, -0.16], [0.055, -0.154], [0.1, -0.131], [0.133, -0.09], [0.149, -0.036], [0.15, 0.022], [0.137, 0.078], [0.106, 0.122], [0.06, 0.15], [0.001, 0.158]].map(([a, b]) => [a, HC + b]), hi ? 20 : 8, 0.96), 1, 3);
  if (hi) {
    for (const s of [-1, 1]) {
      B.add(sp(0.0235, s * 0.053, HC + 0.004, 0.131, 0.86, 1.22, 0.52), 1, 8, 0, 0x2b1c14); B.add(sp(0.0072, s * 0.053 + 0.007, HC + 0.014, 0.1435, 1, 1, 0.5, 8, 6), 1, 8, 0, 0xffffff);   // big dark eyes with a light in them
      B.add(new THREE.CapsuleGeometry(0.0062, 0.03, 2, 5).rotateZ(Math.PI / 2 - s * 0.16).rotateY(s * 0.36).translate(s * 0.055, HC + 0.052, 0.133), 1, 4);
      B.add(sp(0.028, s * 0.146, HC - 0.012, -0.004, 0.5, 1.15, 0.85, 10, 8), 1, 3); B.add(sp(0.026, s * 0.087, HC - 0.045, 0.1045, 1.05, 0.72, 0.36), 1, 7);
    }
    B.add(sp(0.0195, 0, HC - 0.026, 0.146, 1.05, 0.85, 0.85), 1, 3); B.add(new THREE.TorusGeometry(0.034, 0.0055, 5, 10, 1.7).rotateZ(-2.42).rotateX(0.1).translate(0, HC - 0.05, 0.1395), 1, 0, 0, 0xa84a42);
  } else for (const s of [-1, 1]) B.add(sp(0.024, s * 0.052, HC + 0.004, 0.13, 0.9, 1.2, 0.5, 4, 3), 1, 0, 0, 0x2b1c14);
  /* hair: his, hers, bob, ponytail, bald crown with sides */
  const cap = (q, t, tilt, sx = 1, sy = 1, sz = 1) => new THREE.SphereGeometry(HR0 * q, hi ? 15 : 7, hi ? 7 : 3, 0, 6.2832, 0, t).scale(0.97 * sx, 1.05 * sy, 0.97 * sz).rotateX(tilt).translate(0, HC + 0.004, -0.004);
  B.add(cap(1.075, 1.36, -0.4), 1, 4, 2); if (hi) for (let i = 0; i < 7; i++) B.add(sp(0.046, (i - 3) * 0.034, HC + 0.128 - Math.abs(i - 3) * 0.011, 0.072 - Math.abs(i - 3) * 0.008, 1, 0.72, 1.1), 1, 4, 14);
  B.add(cap(1.09, 1.55, -0.5), 1, 4, 1); B.add(sp(0.125, 0, HC - 0.045, -0.085, 1.08, 1.12, 0.6), 1, 4, 1); if (hi) for (const s of [-1, 1]) B.add(sp(0.04, s * 0.138, HC + 0.028, 0.03, 0.5, 1.5, 0.9), 1, 4, 1);
  B.add(sp(0.062, 0, HC + 0.158, -0.075, 1.1, 0.92, 1), 1, 4, 10);                                                       // bun
  B.add(sp(0.05, 0, HC + 0.06, -0.165, 1, 1, 1), 1, 4, 9); B.add(sp(0.052, 0, HC - 0.06, -0.195, 0.85, 2.1, 0.8), 1, 4, 9);   // ponytail
  for (const s of [-1, 1]) B.add(sp(0.075, s * 0.108, HC - 0.012, -0.05, 0.62, 1.05, 1.15), 1, 4, 11); B.add(sp(0.1, 0, HC - 0.03, -0.09, 1.05, 0.8, 0.7), 1, 4, 11);   // grey sides
  B.add(sp(0.098, 0, HC - 0.088, 0.062, 1.08, 0.72, 0.86), 1, 4, 8); if (hi) for (const s of [-1, 1]) B.add(sp(0.028, s * 0.024, HC - 0.05, 0.139, 1.2, 0.5, 0.55), 1, 4, 8);   // beard and moustache
  /* hats and things */
  B.add(cyl(0.262, 0.275, HC + 0.092, HC + 0.076, 0, 0, hi ? 22 : 8), 1, 0, 3, 0xecd9a8); B.add(new THREE.SphereGeometry(0.172, hi ? 18 : 7, hi ? 8 : 3, 0, 6.2832, 0, 1.5).scale(1, 0.95, 1).translate(0, HC + 0.072, 0), 1, 0, 3, 0xecd9a8); B.add(cyl(0.173, 0.175, HC + 0.118, HC + 0.084, 0, 0, hi ? 18 : 7, 1), 1, 0, 3, 0xb5553f);
  B.add(new THREE.SphereGeometry(0.177, hi ? 18 : 7, hi ? 8 : 3, 0, 6.2832, 0, 1.32).rotateX(-0.14).translate(0, HC + 0.012, 0), 1, 0, 12, 0x2f4a63); B.add(sp(0.088, 0, HC + 0.055, 0.148, 1.15, 0.2, 0.9), 1, 0, 12, 0x22384c);   // cap
  if (hi) for (const s of [-1, 1]) { B.add(sp(0.036, s * 0.053, HC + 0.003, 0.139, 1, 0.86, 0.35), 1, 0, 13, 0x1d252c); } B.add(new THREE.BoxGeometry(0.2, 0.011, 0.012).translate(0, HC + 0.014, 0.137), 1, 0, 13, 0x1d252c);   // sunglasses
  B.add(new THREE.CapsuleGeometry(0.108, 0.17, 4, hi ? 12 : 6).scale(1.05, 1, 0.68).translate(0, 1.2, -0.185), 0, 0, 7, 0xd9803f); if (hi) { B.add(sp(0.07, 0, 1.13, -0.265, 1.1, 0.8, 0.5), 0, 0, 7, 0xb8632b); for (const s of [-1, 1]) B.add(cyl(0.017, 0.017, 1.4, 1.05, s * 0.095, 0.115, 6), 0, 0, 7, 0xb8632b); }   // backpack
  for (const s of [1, -1]) { // s 1: her or his left, on +x
    const a = s > 0 ? 2 : 4, l = s > 0 ? 6 : 8, x = s * 0.19, h = s * 0.084;
    B.add(sp(0.057, x - s * 0.026, 1.362, 0, 1.08, 0.95, 1, hi ? 11 : 5, hi ? 8 : 3), a, 1); B.add(cyl(0.055, 0.057, 1.362, 1.23, x - s * 0.004, 0, L, 1), a, 1); if (hi) B.add(new THREE.TorusGeometry(0.0545, 0.008, 4, 10).rotateX(Math.PI / 2).translate(x - s * 0.004, 1.232, 0), a, 1); B.add(cyl(0.045, 0.043, 1.25, 1.13, x, 0, L, 1), a, 6); if (hi) B.add(sp(0.044, x, 1.14, 0), a, 6); B.add(cyl(0.043, 0.036, 1.145, 0.92, x, 0, L, 1), a + 1, 6);
    B.add(sp(0.047, x, 0.885, 0.006, 0.82, 1.15, 0.95), a + 1, 3); if (hi) B.add(sp(0.019, x - s * 0.018, 0.9, 0.038, 0.95, 1.5, 0.95), a + 1, 3);
    B.add(cyl(0.092, 0.075, 0.91, 0.5, h, 0, L, 1), l, 2); if (hi) { B.add(new THREE.TorusGeometry(0.075, 0.0085, 4, 10).rotateX(Math.PI / 2).translate(h, 0.503, 0), l, 2); } B.add(sp(0.066, h, 0.49, 0), l, 5); B.add(cyl(0.066, 0.05, 0.5, 0.1, h, 0, L, 1), l + 1, 5); B.add(sp(0.069, h, 0.052, 0.042, 0.92, 0.78, 1.78), l + 1, 9); if (hi) B.add(sp(0.071, h, 0.022, 0.042, 0.95, 0.35, 1.82), l + 1, 0, 0, 0xf6f1e6);
  }
  B.add(new THREE.CylinderGeometry(0.183, 0.205, 0.62, hi ? 14 : 6, 1, true, -1.15, 2.3).scale(1, 1, 0.84).translate(0, 0.93, 0.014), 0, 10, 4); B.add(lathe([[0.172, 0.97], [0.2, 0.82], [0.262, 0.56]], S, 0.86), 0, 2, 6);
  B.add(cyl(0.2, 0.18, 1.325, 1.31, -0.3, 0.3, hi ? 18 : 7), 10, 0, 5, 0xb9bec2); B.add(cyl(0.085, 0.06, 1.345, 1.325, -0.36, 0.33, hi ? 12 : 5), 10, 0, 5, 0xffffff); if (hi) { B.add(ball(0.045, -0.36, 1.35, 0.33, 1.3, 0.5, 0.8, 9, 6), 10, 0, 5, 0xe2904a); B.add(cyl(0.028, 0.022, 1.42, 1.325, -0.23, 0.24, 8), 10, 0, 5, 0xe9c35f); }
  return B;
}
const lin = (a) => a.map((h) => { const c = new THREE.Color(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; }).join(',');
/* aPose: action, phase, amount, drop. aTop: shirt rgb, skin. aLow: trousers rgb, hair. aLook: gender (1 her), outfit bits, tray, bare legs */
const HEAD = `attribute vec3 bone; attribute vec4 aPose,aTop,aLow,aLook; vec3 pP,pN;
  void rx(vec2 o,float a){ float c=cos(a),s=sin(a); vec2 q=pP.yz-o; pP.yz=o+vec2(q.x*c-q.y*s,q.x*s+q.y*c); pN.yz=vec2(pN.y*c-pN.z*s,pN.y*s+pN.z*c); }
  void rz(vec2 o,float a){ float c=cos(a),s=sin(a); vec2 q=pP.xy-o; pP.xy=o+vec2(q.x*c-q.y*s,q.x*s+q.y*c); pN.xy=vec2(pN.x*c-pN.y*s,pN.x*s+pN.y*c); }
  void ry(float a){ float c=cos(a),s=sin(a); pP.xz=vec2(pP.x*c+pP.z*s,-pP.x*s+pP.z*c); pN.xz=vec2(pN.x*c+pN.z*s,-pN.x*s+pN.z*c); }
  bool has(float b){ return mod(floor(aLook.y/b),2.)>.5; }
  void pose(){ float A=aPose.x,w=aPose.y,m=aPose.z,B=bone.x,s=sin(w),c=cos(w); float hL=0.,hR=0.,kL=0.,kR=0.,sL=.06,sR=.06,eL=-.18,eR=-.18,ln=0.,dy=0.,hd=0.,ot=.075,fl=0.,hy=0.,tl=0.;
    if(A<.5||(A>1.5&&A<3.5)) hy=.62*smoothstep(.2,.9,sin(w*.11+1.))-.55*smoothstep(.3,.95,sin(w*.083+4.));
    if(A<.5){ dy=.004*sin(w*.55); tl=.035*sin(w*.14); ln=.015*sin(w*.23); sL+=.05*sin(w*.21); sR-=.05*sin(w*.19); hd=.06*sin(w*.13); hR=-.05; }
    else if(A<1.5){ hL=-.55*s*m; hR=.55*s*m; kL=.95*max(0.,c)*m; kR=.95*max(0.,-c)*m; sL=.5*s*m; sR=-.5*s*m; eL=-.25-.2*m; eR=eL; ln=.05*m; dy=-.022*abs(s)*m; }
    else if(A<3.5){ hL=-1.5; hR=-1.44; kL=1.46; kR=1.4; sL=-.62; eL=-1.05; sR=-.62; eR=-1.05; dy=-.4; ln=.03*sin(w*.2); if(A>2.5){ float e=smoothstep(.55,1.,sin(w*.55)); sR=mix(-.62,-.95,e); eR=mix(-1.05,-2.05,e); hd=.1*e; } }
    else if(A<4.5){ ln=.16; sR=-.95+.28*sin(w*.9); eR=-.75; sL=-.35; eL=-.9; hd=.28; }
    else if(A<5.5){ float u=sin(w*1.5); ln=.72+.14*u; sL=-1.-.1*u; sR=sL; eL=-.25-.25*(1.+u); eR=eL; hL=-.42; hR=.1; kL=.55; kR=.12; dy=-.06; ot=-.12; hd=-.3; }
    else if(A<6.5){ hL=-1.05-.5*s; hR=-1.05+.5*s; kL=1.25-.55*c; kR=1.25+.55*c; ln=.5; sL=-1.2; sR=-1.2; eL=-.2; eR=-.2; dy=.05; hd=-.42; }
    else if(A<7.5){ kL=.35+.05*sin(w*.2); hL=-.3; sL=-2.7; eL=-1.3; sR=.1; fl=1.; }
    else if(A<8.5){ sL=-1.15; sR=-1.15; eL=-1.15; eR=-1.15; ot=-.2; hd=-.08; ln=-.04; }
    else if(A<9.5){ float u=pow(.5+.5*sin(w*1.7),3.); ln=.3; sR=-1.9+1.25*u; eR=-.75; sL=-.75; eL=-.6; hL=-.3; kL=.3; hd=.25; }
    else if(A<10.5){ sR=-2.75; eR=-.35; hd=.03*sin(w*.5); ln=-.02; }
    else if(A<11.5){ hL=-1.45; hR=-1.45; kL=1.25+.22*sin(w*.35); kR=1.25-.22*sin(w*.35); dy=-.86; ln=-.12; sL=.42; sR=.42; eL=-.1; eR=-.1; }
    else if(A>12.5&&A<13.5){ sL=-1.6-1.5*s; sR=-1.6+1.5*s; eL=-.35-.35*c; eR=-.35+.35*c; hL=.12*sin(w*2.4); hR=-hL; kL=.15; kR=.15; hd=-.55; fl=2.; }
    else if(A>17.5){ float u=fract(w*.05),q=smoothstep(0.,.35,u)-smoothstep(.4,.55,u); sR=.9*q-1.5*smoothstep(.42,.55,u)*(1.-smoothstep(.7,.95,u)); eR=-.25; ln=.12+.2*smoothstep(.4,.55,u)*(1.-smoothstep(.7,.95,u)); hL=-.35*smoothstep(.4,.55,u)*(1.-smoothstep(.7,.95,u)); }
    else if(A>16.5){ sL=-.35; eL=-1.7; sR=-.55-.25*max(0.,sin(w*.21)); eR=-1.2; hd=-.12+.05*sin(w*.4); tl=.06*sin(w*.2); ot=.16; }
    else if(A>15.5){ hL=-1.5; hR=-1.44; kL=1.46; kR=1.4; dy=-.4; sL=-.72+.12*sin(w); eL=-.95; sR=-.72+.16*sin(w*1.1+1.6); eR=-.95-.2*sin(w*1.1); hd=.34; ln=.1; }
    else if(A>14.5){ sR=-.55+.35*sin(w*.7); eR=-1.25-.35*sin(w*.7+.8); sL=-.2+.18*sin(w*.5+2.); eL=-.9; hy=.18*sin(w*.33); hd=.05*sin(w*.9); tl=.05*sin(w*.37); dy=.004*sin(w*.55); }
    else if(A>13.5){ sL=-2.5; sR=-2.5; eL=-.3; eR=-.3; ot=-.5; hL=-1.15*m; hR=-.8*m; kL=1.5*m; kR=1.2*m; ln=.12; }
    else { sL=-.75; eL=-1.35; sR=-.7+.05*sin(w*2.6); eR=-1.5; ot=-.14; hd=.3; ln=.06; }
    if(aLook.z>.5&&A<1.5){ sR=-.55; eR=-1.75; ot=.16; }
    pP=position; pN=normal; if(B==1.) pP=vec3(0.,1.5,0.)+(pP-vec3(0.,1.5,0.))*.84; float F=bone.z, fem=aLook.x;
    bool hatty=has(2.)||has(64.), bald=has(512.); if((F==1.&&(fem<.5||bald))||(F==2.&&(fem>.5||bald))||(F==3.&&!has(2.))||(F==4.&&!has(1.))||(F==5.&&aLook.z<.5)||(F==6.&&!has(4.))||(F==7.&&!has(16.))||(F==8.&&!has(32.))||(F==12.&&!has(64.))||(F==9.&&!has(128.))||(F==10.&&(fem<.5||has(128.)||has(256.)||hatty||bald))||(F==11.&&!bald)||(F==13.&&!has(1024.))||(F==14.&&(fem>.5||bald||hatty))){ pP=vec3(0.,1.2,0.); pN=vec3(0.,1.,0.); }
    if(fem>.5){ if(B<.5&&bone.z!=7.){ float wa=1.-.12*(1.-smoothstep(.0,.15,abs(pP.y-1.1))); pP.x*=wa*mix(1.02,.9,smoothstep(1.08,1.3,pP.y)); pP.z*=wa+.13*(1.-smoothstep(0.,.12,abs(pP.y-1.27)))*step(0.,pP.z); } else if(B>1.5&&B<5.5) pP.x*=.88; if(B>1.5&&B<9.5&&B!=6.&&B!=8.) pP.x*=.985; }
    if(B>5.5&&B<9.5){ bool R=B>7.5; if(B==7.||B==9.) rx(vec2(.49,0.),R?kR:kL); rx(vec2(.9,0.),R?hR:hL); }
    else { if(B>1.5&&B<5.5){ bool R=B>3.5; float sd=R?-1.:1.; if(B==3.||B==5.) rx(vec2(1.14,0.),R?eR:eL); rx(vec2(1.4,0.),R?sR:sL); rz(vec2(sd*.185,1.4),sd*(ot+(A>9.5&&A<10.5&&R?-.25-.3*sin(w*1.6):0.))); if(A>9.5&&A<10.5&&R) pP.x-=.02; }
      if(B==1.){ if(bone.y==8.){ float bl=step(.965,fract(w*.037+aTop.w*.21+aLow.r)); pP.y=mix(pP.y,1.676,bl*.86); } rz(vec2(0.,1.5),tl); ry(hy); rx(vec2(1.5,0.),hd); } if(B>9.5) pP.y+=.012*abs(s)*m; rx(vec2(.94,0.),ln); }
    pP.y+=dy; if(fl>1.5){ rx(vec2(1.1,0.),1.42); pP.y-=1.12; } else if(fl>.5){ rx(vec2(0.,0.),-1.5708); pP.y+=.13; pP.z+=.85; } }
  const vec3 SK[6]=vec3[6](${lin(SKIN)}); const vec3 HR[6]=vec3[6](${lin(HAIR)});
  vec3 tint(vec3 c){ float S=bone.y; vec3 k=SK[int(aTop.w+.5)]; if(S==7.) return k*vec3(1.03,.74,.66); if(S==8.) return c; if(S==9.) return mix(vec3(.62,.42,.27),aTop.rgb*.55+.12,step(.5,fract(aLow.r*7.3))); if(S==10.) return aLow.a>9.?c:mix(vec3(.03,.09,.16),vec3(.75,.72,.64),step(.62,fract(aTop.r*3.7))); return S<.5?c:S<1.5?aTop.rgb:S<2.5?aLow.rgb:S<3.5?k:S<4.5?HR[int(aLow.w+.5)]:S<5.5?(aLook.w>.5?k:aLow.rgb):(has(8.)?aTop.rgb:k); }`;

export const look = (o = {}) => { const top = new THREE.Color(o.top ?? 0xf2efe6), low = new THREE.Color(o.low ?? 0x3a4654); return { g: o.g ? 1 : 0, top, low, skin: o.skin ?? 1, hair: o.hair ?? 1, bits: (o.apron ? 1 : 0) + (o.hat ? 2 : 0) + (o.skirt ? 4 : 0) + (o.sleeves ? 8 : 0) + (o.pack ? 16 : 0) + (o.beard ? 32 : 0) + (o.cap ? 64 : 0) + (o.pony ? 128 : 0) + (o.bob ? 256 : 0) + (o.bald ? 512 : 0) + (o.shades ? 1024 : 0), sc: o.sc || 1, bare: o.bare ? 1 : 0, tray: 0 }; };
const TOPS = [0xe2725b, 0xf2efe6, 0x3b7ea1, 0xf0b44c, 0x5aa58c, 0xd96a8a, 0x4d5f8f, 0xffffff, 0x9bc4d8, 0xc94f4f, 0x8fb573, 0xf4d9c6], LOWS = [0x3a4c63, 0xd9ccb2, 0x6b7a86, 0xf2efe6, 0x2f3a44, 0xb98f6a, 0x7c96a8];
export function guest(r, kid) { const g = r() < 0.5, h = r(), old = !kid && r() < 0.16, x = r(); return look({ g, top: TOPS[(r() * TOPS.length) | 0], low: LOWS[(r() * LOWS.length) | 0], skin: [0, 0, 1, 1, 1, 2, 3, 3, 4, 5][(r() * 10) | 0], hair: old ? 5 : (r() * 5) | 0, hat: h < 0.2, cap: h > 0.86, bare: r() < 0.8, skirt: g && r() < 0.45, pony: g && x < 0.34, bob: g && x > 0.7, bald: !g && old && x < 0.6, beard: !g && !kid && r() < 0.3, pack: !kid && r() < 0.2, shades: !kid && h >= 0.2 && r() < 0.28 }); }
export const PLAYER = { f: look({ g: 1, top: 0xf6f1e4, low: 0x2f5f7d, skin: 0, hair: 2, bare: 1, pony: 1 }), m: look({ top: 0x2f7f86, low: 0xd8c9a8, skin: 0, hair: 1, bare: 1 }) };
export const WORK = { waiter: (p) => ({ ...p, top: new THREE.Color(0xfbfaf5), low: new THREE.Color(0x20262c), bare: 0, bits: (p.bits & 128) | 1 }), cook: (p) => ({ ...p, top: new THREE.Color(0xfbfaf5), low: new THREE.Color(0x39424a), bare: 0, bits: (p.bits & 128) | 9 }), bikes: (p) => ({ ...p, top: new THREE.Color(0xf0b44c), bits: p.bits & 128 }), shop: (p) => ({ ...p, top: new THREE.Color(0x7d9c6a), bare: 0, bits: (p.bits & 128) | 9 }), fisher: (p) => ({ ...p, top: new THREE.Color(0xe8b52f), low: new THREE.Color(0x33424c), bare: 0, bits: (p.bits & 128) | 72 }), dock: (p) => ({ ...p, top: new THREE.Color(0xf6f2e8), low: new THREE.Color(0x24415c), bits: (p.bits & 128) | 64 }), storm: (p) => ({ ...p, top: new THREE.Color(0xf2b61f), low: new THREE.Color(0xd49a18), bare: 0, bits: (p.bits & 128) | 72 }) };

export function createPeople(scene, few) {
  const NH = few ? 10 : 22, NL = few ? 150 : 380, sets = [[build(true), NH], [build(false), NL]].map(([B, n]) => {
    const patch = (m, depth) => { m.onBeforeCompile = (s) => { if (!depth) { Object.assign(s.uniforms, G); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n varying vec3 vWp;').replace('#include <project_vertex>', 'vWp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + LIGHT).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*(cityGlow(vWp)*.85+vec3(.035,.03,.045))*uNight*(.55+.45*clamp(normalize(vNormal).y*.5+.5,0.,1.));'); } s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <begin_vertex>', (depth ? 'pose();' : '') + 'vec3 transformed=pP;'); if (!depth) s.vertexShader = s.vertexShader.replace('#include <color_vertex>', 'vColor=vec4(tint(color.rgb),1.);').replace('#include <beginnormal_vertex>', 'pose(); vec3 objectNormal=pN;'); if (!depth) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float rim=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.); outgoingLight*=1.+.42*rim*rim; outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.05,1.,.95),.6);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'people' + (depth ? 'd' : ''); return m; };
    const g = B.geo(n), m = new THREE.InstancedMesh(g, patch(new THREE.MeshLambertMaterial({ vertexColors: true })), n); m.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), 1); m.castShadow = n === NH; m.receiveShadow = true; m.frustumCulled = false; m.matrixAutoUpdate = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m);
    return { m, n, k: 0, M: m.instanceMatrix.array, a: ['aPose', 'aTop', 'aLow', 'aLook'].map((k) => g.attributes[k]) };
  });
  const MAX = NH + NL, keys = new Array(MAX).fill(null), pos = new Float32Array(MAX * 3), dir = new Float32Array(MAX); let n = 0, cx = 0, cy = 0, cz = 0, near = 0;
  return {
    sets: sets.map((s) => s.m), pos, keys, dir, get count() { return n; }, near2: () => near,
    begin(cam) { n = 0; for (const s of sets) s.k = 0; cx = cam.position.x; cy = cam.position.y; cz = cam.position.z; near = few ? 11 * 11 : 19 * 19; },
    /* one person: key for tapping, place, heading, action, phase, how strongly, look, tray, scale */
    put(key, x, y, z, ry, act, ph, amt, l, tray = 0, sc = 1) {
      const d = (x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2; let s = d < near && sets[0].k < sets[0].n ? sets[0] : sets[1]; if (s.k >= s.n) return false; const i = s.k++, o = i * 16, f = KIT * sc * (l.g ? 0.95 : 1), c = Math.cos(ry) * f, q = Math.sin(ry) * f, M = s.M, [P, T, W, K] = s.a, j = i * 4;
      M[o] = c; M[o + 1] = 0; M[o + 2] = -q; M[o + 3] = 0; M[o + 4] = 0; M[o + 5] = f; M[o + 6] = 0; M[o + 7] = 0; M[o + 8] = q; M[o + 9] = 0; M[o + 10] = c; M[o + 11] = 0; M[o + 12] = x; M[o + 13] = y; M[o + 14] = z; M[o + 15] = 1;
      let a = P.array; a[j] = act; a[j + 1] = ph % 6283.18; a[j + 2] = amt; a = T.array; a[j] = l.top.r; a[j + 1] = l.top.g; a[j + 2] = l.top.b; a[j + 3] = l.skin; a = W.array; a[j] = l.low.r; a[j + 1] = l.low.g; a[j + 2] = l.low.b; a[j + 3] = l.hair; a = K.array; a[j] = l.g; a[j + 1] = l.bits; a[j + 2] = tray; a[j + 3] = l.bare;
      if (n < MAX) { keys[n] = key; dir[n] = ry; pos[n * 3] = x; pos[n * 3 + 1] = y + 0.5; pos[n * 3 + 2] = z; n++; } return true;
    },
    end() { for (const s of sets) { s.m.count = s.k; s.m.visible = s.k > 0; if (s.k) { s.m.instanceMatrix.needsUpdate = true; for (const a of s.a) a.needsUpdate = true; } } },
    /* something to tap that is drawn elsewhere, like a cat */
    note(key, x, y, z) { if (n < MAX) { keys[n] = key; pos[n * 3] = x; pos[n * 3 + 1] = y; pos[n * 3 + 2] = z; n++; } },
    find(key) { for (let i = 0; i < n; i++) if (keys[i] === key) return i; return -1; }, tris: () => sets.map((s) => s.m.geometry.attributes.position.count / 3)
  };
}
