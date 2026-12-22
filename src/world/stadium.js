/* The black glass stadium west of the boulevard, on its real outline. It wakes up when the player passes: ribbon screens, search lights, fireworks.
   Name, screens and show are invented. */
import * as THREE from 'three';
import { Bag, rng } from './common.js';
import { glowMat } from './ground.js';
const X = -929, Z = 2503, RX = 128, RZ = 142;
export const ARENA = [X, Z];
export function stadium(scene, M, canvasTex, G) {
  const N = 72, U = { go: { value: 0 }, t: { value: 0 }, uNight: G.uNight, uT: G.uT }, add = (g, m, o = 0, cast = 0) => { const q = new THREE.Mesh(g, m); q.castShadow = !!cast; q.matrixAutoUpdate = false; q.renderOrder = o; scene.add(q); return q; };
  /* rounded rectangle, like the real footprint; k makes it smaller */
  const P = (i, k, y) => { const a = i / N * 6.2832, c = Math.cos(a), s = Math.sin(a), e = 0.72; return [X + Math.sign(c) * Math.pow(Math.abs(c), e) * RX * k, y, Z + Math.sign(s) * Math.pow(Math.abs(s), e) * RZ * k]; };
  const body = new Bag(), hot = new Bag(), rib = new Bag(), roof = new Bag(), prof = [[0, 0.90], [9, 0.945], [20, 0.985], [34, 1], [46, 0.985], [56, 0.94], [63, 0.87], [67.5, 0.78]];
  const ring = (B, y0, k0, y1, k1, col, uv) => { let d = 0; for (let i = 0; i < N; i++) { const a = P(i, k0, y0), b = P(i + 1, k0, y0), c = P(i + 1, k1, y1), e = P(i, k1, y1), L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).cross(new THREE.Vector3(...e).sub(new THREE.Vector3(...a))).normalize().negate(); B.quad(b, a, e, c, [n.x, n.y, n.z], uv ? [[d + L, 0], [d, 0], [d, 1], [d + L, 1]] : [[0, 0], [1, 0], [1, 1], [0, 1]], col); d += L; } };
  for (let j = 0; j < prof.length - 1; j++) ring(body, ...prof[j], ...prof[j + 1], j % 2 ? [0.055, 0.06, 0.07] : [0.04, 0.043, 0.05]);
  ring(body, 67.5, 0.78, 69.5, 0.70, [0.5, 0.52, 0.55]); for (let i = 0; i < N; i++) roof.tri(P(i + 1, 0.70, 69.5), P(i, 0.70, 69.5), [X, 77, Z], [0, 1, 0], [1, 0], [1, 0], [0, 0], [1, 1, 1]);
  for (const [y, k] of [[9.3, 0.95], [20.2, 0.99], [55.6, 0.948], [67.2, 0.79]]) ring(hot, y, k, y + 0.8, k, [1, 0.96, 0.9]); ring(rib, 24, 1.012, 44, 1.008, [1, 1, 1], 1);
  for (let i = 0; i < 18; i++) { const a = P(i * 4 + 2, 1.02, 0); body.box(a[0], 0, a[2], 2, 46, 2, 0, [0.30, 0.31, 0.33]); }
  add(body.build(), M.conc, 0, 1); add(hot.build(), glowMat(0.25, 1.5));
  const tx = canvasTex(2048, 128, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 2048, 128); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.font = '700 104px Figtree'; g.fillText('ARENA OBSIDIAN', 40, 68); g.fillText('NOCOJ V ŽIVO', 1180, 68); for (const x of [1010, 1960]) { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 20 : 46, a = i * 0.6283 - 1.5708; g.lineTo(x + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.fill(); } }, { wrap: 1 }); U.m = { value: tx };
  add(rib.build(), new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 v; uniform float go,t,uNight,uT; uniform sampler2D m; vec3 hu(float a){ vec3 c=.5+.5*cos(6.2832*(a+vec3(0.,.33,.67))); return c*c; }
    void main(){ float x=-v.x,y=v.y; float w=texture2D(m,vec2(x/320.-uT*.035,y)).r; vec3 idle=vec3(.75,.8,.9)*w*.55+vec3(.02,.022,.028); float n=mod(floor(t/7.),4.); vec3 c;
      if(n<1.) c=hu(floor(x/26.-t*3.)*.17)*step(.12,fract(x/26.-t*3.)); else if(n<2.) c=mix(vec3(.9,.04,.12),vec3(1.,.75,.2),step(.5,fract(x/40.+abs(y-.5)*.9-t*1.4))); else if(n<3.) c=hu(x/420.+t*.12)*(.35+.65*step(y,.25+.7*abs(sin(floor(x/5.)*2.4+t*5.)))); else c=vec3(1.)*step(.82,fract(sin(dot(floor(vec2(x/3.,y*7.))+floor(t*12.),vec2(12.9,78.2)))*43758.5))+vec3(.05,.12,.7);
      c=mix(c*.75,vec3(1.35),w*step(.5,fract(t/14.)+.25)); gl_FragColor=vec4(mix(idle,c,go)*mix(.55,1.7,uNight),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }));
  add(roof.build(), new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying float r; varying vec2 q; void main(){ r=uv.x; q=position.xz; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: `varying float r; varying vec2 q; uniform float go,t,uNight; void main(){ float g=step(.06,abs(fract(q.x/14.)-.5))*.25+.75; vec3 c=mix(vec3(.62,.64,.66),mix(vec3(.10,.11,.14),(.5+.5*cos(6.2832*(t*.25-r*.8+vec3(0.,.33,.67))))*1.3,go*.9+.05),uNight)*g; gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }));
  /* search lights on the rim */
  const bg = new Bag(); for (let i = 0; i < 10; i++) { const p = P(i * 7.2, 0.82, 68); bg.geo(new THREE.CylinderGeometry(15, 1.2, 520, 8, 1, true).translate(0, 260, 0), [p[0], i, p[2]]); }
  const beam = add(bg.build(), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: U, vertexShader: 'attribute vec3 color; uniform float t; varying float y,k; void main(){ y=uv.y; k=color.y; float a=.42*sin(t*.55+k*.63),b=.42*cos(t*.47+k*1.26); vec3 p=position; p.x+=p.y*a; p.z+=p.y*b; gl_Position=projectionMatrix*viewMatrix*vec4(p.x+color.x,p.y+68.,p.z+color.z,1.); }', fragmentShader: 'varying float y,k; uniform float t,go,uNight; void main(){ vec3 c=.55+.45*cos(6.2832*(floor(t/7.)*.23+k*.1+vec3(0.,.33,.67))); gl_FragColor=vec4(c*go*uNight*.20*pow(max(0.,1.-y),1.5),1.); }' }), 5); beam.frustumCulled = false; beam.visible = false;
  /* fireworks: every spark is worked out on the graphics chip from its number and the time */
  const B = 9, K = 110, r = rng(9), pos = new Float32Array(B * K * 3), at = new Float32Array(B * K * 2); for (let b = 0; b < B; b++) for (let i = 0; i < K; i++) { const j = b * K + i, u = r() * 2 - 1, a = r() * 6.2832, q = Math.sqrt(1 - u * u), s = 0.82 + 0.18 * r(); pos.set([Math.cos(a) * q * s, u * s, Math.sin(a) * q * s], j * 3); at.set([b, r()], j * 2); }
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); fg.setAttribute('at', new THREE.BufferAttribute(at, 2)); U.px = { value: 900 };
  const fire = new THREE.Points(fg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U, vertexShader: `attribute vec2 at; uniform float t,px,go; varying vec3 c; float h(float n){ return fract(sin(n*127.1)*43758.5); }
    void main(){ float P=4.05,q=t+at.x*P/9.,n=floor(q/P),f=fract(q/P)*P,s=n*17.+at.x; vec3 o=vec3(${X}.+(h(s)-.5)*230.,190.+h(s+3.)*170.,${Z}.+(h(s+7.)-.5)*250.); float up=.9; vec3 p; float l;
      if(f<up){ float k=f/up; p=o-vec3(0.,(1.-k)*(1.-k)*(o.y-70.),0.)-vec3(0.,at.y*9.*(1.-k),0.); l=.5*(1.-at.y); } else { float e=f-up,R=(62.+36.*h(s+11.))*(1.-exp(-e*2.2)); p=o+position*R-vec3(0.,4.5*e*e,0.); l=1.9*exp(-e*1.25)*(.55+.45*step(.35,h(at.y*91.+floor(t*18.)))); }
      vec3 k1=.55+.45*cos(6.2832*(h(s+5.)+vec3(0.,.33,.67))); c=(f<up?vec3(1.,.75,.4):mix(k1,vec3(1.,.95,.85),exp(-(f-up)*5.)))*l*go; vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=l*go<.03?0.:clamp(px*3.4/-m.z,1.5,9.); }`, fragmentShader: 'varying vec3 c; uniform float uNight; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c*smoothstep(.5,.05,d)*mix(.9,2.6,uNight),1.); }' })); fire.frustumCulled = false; fire.matrixAutoUpdate = false; fire.visible = false; fire.renderOrder = 6; scene.add(fire);
  let left = 0, gap = 0, n0 = -1; const o = { on: false, now: false, sets: [beam, fire],
    /* it starts where the street has a free view: close by, or in the gaps between the hotels on the boulevard. returns the strength of a burst in this frame, for the sound */
    update(dt, x, z, h) { const d = Math.hypot(x - X, z - Z); o.now = false; gap -= dt; if (left <= 0 && gap < 0 && (d < 760 || (d < 1010 && (z > 2540 && z < 2830 || z > 2150 && z < 2200)))) { left = 46; U.t.value = 0; o.now = true; } if (left > 0) { left -= dt; U.t.value += dt; if (left <= 0) gap = 75; } const w = left > 0 ? Math.min(1, left / 3, (46 - left) / 2 + 0.05) : 0; U.go.value += (w - U.go.value) * Math.min(1, dt * 3); o.on = U.go.value > 0.01; beam.visible = (o.on && G.uNight.value > 0.05) || !!o.warm; fire.visible = o.on || !!o.warm; U.px.value = h; const n = Math.floor((U.t.value - 0.9) / 0.45); let b = 0; if (o.on && n !== n0) b = U.go.value * Math.max(0.12, 1 - d / 1300); n0 = n; return b; }, start() { gap = 0; left = 0; } };
  return o;
}
