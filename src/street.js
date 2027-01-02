/* What paint, chrome and glass of the cars mirror: the two sides of the Strip as they really stand there (map/refl_*.webp, taken by tools/refl.py). The mirrored ray is followed to the row of houses, so lamps and neon glide over a car as it drives.
   In other streets the same houses stand along both directions of the grid. */
import * as THREE from 'three';
const Z = -3050, ST = 250, X = [1232, 1103, 970, 838, 706, 573, 440, 305, 169, 65, 15, 10, 8, 3.5, 2.5, -1, 4, 4, 3, 3.5, 6.5, 8, 9.5, 9.5, 11, 15, 20, 22];
/* middle of the Strip at z: x and how much it leans */
export const AX = (z) => { const k = Math.max(0, Math.min(X.length - 1.001, (z - Z) / ST)), i = Math.floor(k), t = k - i, g = (j) => X[Math.max(0, Math.min(X.length - 1, j))], a = X[i], b = X[i + 1], ma = (g(i + 1) - g(i - 1)) / 2, mb = (g(i + 2) - a) / 2, t2 = t * t, t3 = t2 * t; return [a * (2 * t3 - 3 * t2 + 1) + ma * (t3 - 2 * t2 + t) + b * (3 * t2 - 2 * t3) + mb * (t3 - t2), (a * (6 * t2 - 6 * t) + ma * (3 * t2 - 4 * t + 1) + b * (6 * t - 6 * t2) + mb * (3 * t2 - 2 * t)) / ST]; };
export const SU = { uRn: { value: null }, uRd: { value: null }, uRk: { value: 0 }, uRday: { value: new THREE.Vector3(1, 1, 1) }, uAxT: { value: X } };
/* light and house (alpha) in the direction Q from p; b: how blurred, 0 a mirror */
export const ST_V = `uniform float uAxT[${X.length}]; varying vec4 vAx; varying float vOut;`;
export const ST_VERT = `{ mat4 mq=modelMatrix;
#ifdef USE_INSTANCING
 mq=modelMatrix*instanceMatrix;
#endif
 vec3 o0=mq[3].xyz; float k0=clamp((o0.z+${-Z}.)/${ST}.,0.,${X.length - 1.001}); int i0=int(k0); float a0=uAxT[i0],b0=uAxT[i0+1]; vAx.x=mix(a0,b0,k0-float(i0)); vAx.y=(b0-a0)/${ST}.; vAx.z=smoothstep(78.,44.,abs(o0.x-vAx.x))*step(-3040.,o0.z)*step(o0.z,3600.); vec2 hd=normalize(mq[2].xz+vec2(1e-5)); vAx.w=smoothstep(.2,.8,hd.y*hd.y); /* halls and garages stand far off the map and have lamps of their own */ vOut=step(abs(o0.x),5000.)*step(abs(o0.z),9000.); }`;
const ROW = `uniform sampler2D uRn,uRd; uniform float uRk; uniform vec3 uRday;
vec4 stRow(vec2 p,vec2 q,float y,float qy,float b){ float sd=q.x<0.?-1.:1.,d=min((30.-sd*clamp(p.x,-22.,22.))/max(abs(q.x),.02),150.),s=p.y+q.y*d,t=(y-1.2+qy*d)/30.; float fw=length(vec2(dFdx(s),dFdy(s))),l=clamp(max(b,log2(fw*.62+.001)),0.,6.); float v=sqrt(clamp((t+.1)/2.7,.0006,1.)); vec2 u=vec2((s+3040.)/6656.,(sd>0.?0.:.5)+clamp(v*.5,.008+.002*l*l,.492-.002*l*l)); vec4 c=vec4(0.); if(uNight>.01){ vec4 e=textureLod(uRn,u,l); c+=vec4(e.rgb*e.rgb*8.*uNight,e.a*uNight); } if(uNight<.99){ vec4 e=textureLod(uRd,u,l); c+=vec4(e.rgb*e.rgb*8.*uRday*(1.-uNight),e.a*(1.-uNight)); } return c*smoothstep(2.6,2.2,t); }
`;
export const ST_F = 'varying vec4 vAx; varying float vOut;\n' + ROW + `vec4 street(vec3 p,vec3 Q,float b){ vec4 c=vec4(0.); /* straight down the street one side does not end where the other begins */ if(vAx.z>.01){ vec2 a=normalize(vec2(vAx.y,1.)); vec2 r=vec2(p.x-vAx.x,0.); vec2 q=vec2(Q.x*a.y-Q.z*a.x,Q.x*a.x+Q.z*a.y); float fx=smoothstep(0.,.16,abs(q.x)); c+=vAx.z*fx*stRow(vec2(r.x*a.y,p.z),q,p.y,Q.y,b); }
  if(vAx.z<.99){ vec4 e=vec4(0.); if(vAx.w>.01) e+=vAx.w*stRow(vec2(0.,mod(p.z,2400.)-600.),Q.xz,p.y,Q.y,b); if(vAx.w<.99) e+=(1.-vAx.w)*stRow(vec2(0.,mod(p.x,2400.)-600.),vec2(-Q.z,Q.x),p.y,Q.y,b); c+=e*.75*(1.-vAx.z); } return c; }`;
/* for the ground: where the middle of the Strip lies at p (x), how much it leans (y) and how surely p is on it (z) */
export const ST_G = `uniform float uAxT[${X.length}];\n` + ROW + `vec3 axis(vec3 p){ float k=clamp((p.z+${-Z}.)/${ST}.,0.,${X.length - 1.001}); int i=int(k); float a=uAxT[i],b=uAxT[i+1]; float x=mix(a,b,k-float(i)); return vec3(x,(b-a)/${ST}.,smoothstep(44.,27.,abs(p.x-x))*step(-3040.,p.z)*step(p.z,3600.)); }
vec2 along(vec3 ax,vec2 q){ vec2 a=normalize(vec2(ax.y,1.)); return vec2(q.x*a.y-q.y*a.x,q.x*a.x+q.y*a.y); }`;
export const target = (w, h) => new THREE.WebGLRenderTarget(w, h, { type: THREE.FloatType, samples: 4 });
