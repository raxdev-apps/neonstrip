/* The maker's own adverts in the city: screens, the orb, the footbridges, taxis and buses. map/rxlab_<language>.webp is made by tools/rxlab.py from Janez's pictures. */
import * as THREE from 'three';
import { AX } from './street.js';
export const RXU = { uRx: { value: null }, uRxOn: { value: 0 } };
let now = ''; export async function rxLang(lang, tex) { const k = lang === 'sl' ? 'sl' : 'en'; if (k === now) return; now = k; try { const t = await tex(`map/rxlab_${k}.webp`, { raw: 1, clamp: 1, an: 8 }); if (now !== k) return; RXU.uRx.value?.dispose(); RXU.uRx.value = t; RXU.uRxOn.value = 1; } catch (e) { now = ''; console.warn(e); } }
/* k: 0 the wide one, 1 the long banner, 2 the square with the icon, 3 the robot, who waves, 4 the name alone */
export const RX_F = `uniform sampler2D uRx; uniform float uRxOn;
vec3 rxAd(int k,vec2 q,vec2 dx,vec2 dy,float t){ q=clamp(q,.004,.996); vec2 o,s; if(k==0){ o=vec2(0.,.5606); s=vec2(.5,.4394); } else if(k==1){ o=vec2(0.,.3926); s=vec2(.5,.1670); } else if(k==2){ o=vec2(0.,.001); s=vec2(.1953,.3886); } else if(k==4){ o=vec2(.1963,.2881); s=vec2(.3037,.1016); } else { o=vec2(.5,0.); s=vec2(.5,1.); vec2 c=vec2(.592,.456),d=q-c; float m=smoothstep(.0,.05,d.x)*smoothstep(.20,.155,length(d)); float a=-.26*m*(.5+.5*sin(t*5.))*smoothstep(-.3,.5,sin(t*.9)); q=c+mat2(cos(a),-sin(a),sin(a),cos(a))*d; } vec3 c=textureGrad(uRx,o+q*s,dx*s,dy*s).rgb; return c*c; }
/* lamps: white parts are held back so they keep their drawing at night */
vec3 rxSoft(vec3 c){ return c*1.25/(1.+2.*max(c.r,max(c.g,c.b))); }
/* on a tall narrow screen the whole robot with his name, leather above and below */
vec3 rxTall(vec2 u,float r,vec2 dx,vec2 dy,float t){ vec2 s=vec2(.80,.80/r),q=(u-.5)*s+.5; float o=max(-q.y,q.y-1.); vec3 c=rxAd(3,q,dx*s,dy*s,t); if(o>-.03){ vec3 l=rxAd(3,vec2(.03+abs(fract(q.x/.36)-.5)*.36,.45+max(o,0.)),dx*s,dy*s,0.)*(q.y>.5?1.14:0.65)*(1.-o); c=mix(c,l,smoothstep(-.03,.0,o)); } return c; }`;
/* banners on the footbridges over the Strip: the edge of each bridge that crosses the road; a banner hangs above the lanes that come towards it */
const E = [[-29.7, 437.5, 32.5, 475, 0.52, -0.86], [29.9, 479.3, -30.6, 442.7, -0.52, 0.86], [32.7, -102.8, -36.5, -103.1, 0, 1], [-35.6, -108.1, 31.9, -107.8, 0, -1], [-3.8, -235.8, 28.7, -211.6, 0.6, -0.8], [28.8, -205.3, -5.9, -231.2, -0.6, 0.8], [-19.5, 1453.1, 26.6, 1453.3, 0, -1], [36.5, 1458.3, -19.3, 1458.1, 0, 1], [33.9, 1301.5, -24.9, 1301.5, 0, 1], [-22.7, 1296.5, 31.6, 1296.5, 0, -1], [-30.7, 994.6, 35.5, 997.6, 0.05, -1], [35.2, 1002.6, -30.9, 999.6, -0.05, 1], [161.1, -1091.9, 206.1, -1071.9, 0.41, -0.91], [203.9, -1067.4, 154.5, -1089.3, -0.41, 0.91]];
export function createBanners(scene, G, Bag, metal) {
  const W = 15, H = W / 5.92, Y = 5.15, b = new Bag(), f = new Bag();
  for (const [x0, z0, x1, z1, nx, nz] of E) { const L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, zm = (z0 + z1) / 2, want = AX(zm)[0] + (nz > 0 ? 12.5 : -12.5), t = Math.max(W / 2 + 0.6, Math.min(L - W / 2 - 0.6, (want - x0) / ux)), o = 0.34, cx = x0 + ux * t + nx * o, cz = z0 + uz * t + nz * o, ry = Math.atan2(nx, nz), c = Math.cos(ry), s = Math.sin(ry), P = (a, h, d) => [cx + a * c + d * s, Y + h, cz - a * s + d * c]; b.quad(P(-W / 2, 0, 0.09), P(W / 2, 0, 0.09), P(W / 2, H, 0.09), P(-W / 2, H, 0.09), [s, 0, c], [[0, 0], [1, 0], [1, 1], [0, 1]]); f.box(cx, Y - 0.09, cz, W + 0.18, H + 0.18, 0.12, ry, [0.05, 0.055, 0.05]); }
  const m = new THREE.Mesh(b.build(), new THREE.ShaderMaterial({ uniforms: { ...RXU, uNight: G.uNight, uSunC: G.uSunC, fogC: { value: scene.fog.color } }, vertexShader: 'varying vec2 u; varying vec3 w; void main(){ u=uv; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 u; varying vec3 w; uniform float uNight; uniform vec3 fogC,uSunC; ${RX_F}
    void main(){ float d=length(cameraPosition-w); if(d>620.) discard; vec3 c=rxAd(4,u,dFdx(u),dFdy(u),0.)*uRxOn; /* lit from below by a row of small lamps */ float l=.75+.5*exp(-u.y*2.2)*(.7+.3*cos((fract(u.x*6.)-.5)*6.283)); c*=mix(vec3(.55)+uSunC*.16,vec3(1.9,1.85,1.75)*l,uNight); gl_FragColor=vec4(mix(c,fogC,1.-exp(-pow(d*.00018,2.))),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })), fm = new THREE.Mesh(f.build(), metal); for (const q of [m, fm]) { q.matrixAutoUpdate = false; scene.add(q); } return m;
}
