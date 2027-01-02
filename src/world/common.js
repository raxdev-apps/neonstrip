/* Shared light, uniforms and small geometry helpers. 1 unit = 1 metre, +x east, +z south. */
import * as THREE from 'three';
/* what the camera can see sideways, and how far detail reaches (k drops when the phone runs hot) */
export const LOD = { k: 1, p: [0, 0, 0, 0, 0, 0, 0, 0], set(cam) { const m = cam.projectionMatrix.elements, v = cam.matrixWorldInverse.elements, p = this.p; for (let s = 0; s < 2; s++) { const g = s ? -1 : 1, q = [0, 1, 2, 3].map((j) => { let a = 0, w = 0; for (let i = 0; i < 4; i++) { a += m[i * 4] * v[j * 4 + i]; w += m[i * 4 + 3] * v[j * 4 + i]; } return w + g * a; }), l = Math.hypot(q[0], q[1], q[2]) || 1; for (let i = 0; i < 4; i++) p[s * 4 + i] = q[i] / l; } }, see(x, z, r) { const p = this.p; return p[0] * x + p[2] * z + p[3] + Math.max(0, p[1] * 15) > -r && p[4] * x + p[6] * z + p[7] + Math.max(0, p[5] * 15) > -r; } };
export const G = { uNight: { value: 0 }, uT: { value: 0 }, uLM: { value: null }, uSH: { value: null }, uB: { value: new THREE.Vector4() }, uSunD: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color() }, uHaze: { value: new THREE.Color() }, uWarm: { value: 0 }, uFly: { value: 0 }, /* the film light of a talk: where it stands and how strong it is */ uKey: { value: new THREE.Vector4(0, 0, 0, 0) }, uShow: { value: 0 }, /* the lamps of the player's car: where (x, y, z) and how far apart (w, under 0: off); which way (sin, cos) and how strong left and right */ uHa: { value: new THREE.Vector4(0, 0, 0, -1) }, uHb: { value: new THREE.Vector4(0, 1, 0, 0) }, uDet: { value: null }, uShop: { value: null }, uWall: { value: null }, uWallN: { value: null }, /* where a car went through the plants: x, z, radius */ uSq: { value: Array.from({ length: 24 }, () => new THREE.Vector4()) }, uSqN: { value: 0 } };
export const SQ = 'uniform vec4 uSq[24]; uniform float uSqN; float squash(vec2 p){ float k=0.; for(int i=0;i<24;i++){ if(float(i)>=uSqN) break; k=max(k,1.-smoothstep(uSq[i].z*.7,uSq[i].z,distance(p,uSq[i].xy))); } return k; }';
export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const LIGHT = `uniform float uNight,uT; uniform vec4 uHa,uHb; uniform sampler2D uLM,uSH,uDet; uniform vec4 uB; varying vec3 vWp;
  vec3 cityGlow(vec3 p){ vec2 u=(p.xz-uB.xy)*uB.zw; vec2 e=step(vec2(0.),u)*step(u,vec2(1.)); vec3 c=texture2D(uLM,vec2(u.x,1.-u.y)).rgb; return c*c*2.2*e.x*e.y; }
  /* a low beam as on a real car: bright in the middle, cut off at the height of the lamps, a little higher on the right */
  float lamp1(float x,float y,float f){ float x2=x*x,cut=.004+.035*smoothstep(-.02,-.16,x); return smoothstep(cut+.018,cut-.030,y)*(1.5*exp(-x2*26.)*exp(-y*y*60.)+.62*exp(-x2*5.5)*exp(-y*y*9.)); }
  float headLight(vec3 p){ if(uHa.w<0.) return 0.; vec3 d=p-uHa.xyz; float f=dot(d.xz,uHb.xy); if(f<.02||f>62.) return 0.; float s=d.x*uHb.y-d.z*uHb.x,y=d.y/f; if(abs(s)>f*1.3+1.5) return 0.; return (uHb.z*lamp1((s-uHa.w)/f,y,f)+uHb.w*lamp1((s+uHa.w)/f,y,f))*smoothstep(0.,1.1,f)*smoothstep(62.,20.,f)/(1.+f*f*.0035); }
  const vec3 LAMP=vec3(1.,.93,.80);
  float contact(vec3 p){ vec2 u=(p.xz-uB.xy)*uB.zw; vec2 e=step(vec2(0.),u)*step(u,vec2(1.)); return mix(1.,texture2D(uSH,vec2(u.x,1.-u.y)).r,e.x*e.y); }`;
const WP = `\n vec4 wq=vec4(transformed,1.);\n #ifdef USE_INSTANCING\n wq=instanceMatrix*wq;\n #endif\n vWp=(modelMatrix*wq).xyz;`;
/* every city material goes through here: it receives the baked night light and, on the ground, soft contact shade */
export function lit(m, o = {}) {
  const key = 'lit' + (o.key || ''); m.customProgramCacheKey = () => key; if (o.name) m.name = o.name;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, G, o.uniforms || {});
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n varying vec3 vWp;' + (o.vh || '')).replace('#include <project_vertex>', (o.v || '') + WP + '\n#include <project_vertex>');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + LIGHT + (o.fh || ''))
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (o.color || ''))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (o.rough || ''))
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + (o.metal || ''))
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (o.normal || ''))
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + (o.mirror || ''))
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (o.ground ? 'diffuseColor.rgb*=contact(vWp);' : '') + ` totalEmissiveRadiance+=diffuseColor.rgb*cityGlow(vWp)*uNight*${(o.glow ?? 1).toFixed(2)}*exp(-max(vWp.y,0.)*.045);\n float hl=headLight(vWp); if(hl>.002){ ${o.ground ? '' : 'vec3 hn=inverseTransformDirection(normal,viewMatrix); hl*=smoothstep(-.05,.45,dot(hn,normalize(vec3(-uHb.x,.12,-uHb.y))));'} totalEmissiveRadiance+=diffuseColor.rgb*LAMP*hl*${(o.beam || (o.ground ? 1 : 1.3)).toFixed(2)}; }\n` + (o.emit || ''));
  };
  return m;
}
/* collects triangles, then becomes one mesh */
export class Bag {
  constructor(extra = {}) { this.p = []; this.n = []; this.u = []; this.c = []; this.x = {}; this.xs = extra; for (const k in extra) this.x[k] = []; }
  tri(a, b, c, n, ua, ub, uc, col, ex) { this.p.push(...a, ...b, ...c); this.n.push(...n, ...n, ...n); this.u.push(...ua, ...ub, ...uc); for (let i = 0; i < 3; i++) { this.c.push(col[0], col[1], col[2]); for (const k in this.xs) this.x[k].push(...ex[k]); } }
  quad(a, b, c, d, n, uv, col = [1, 1, 1], ex) { this.tri(a, b, c, n, uv[0], uv[1], uv[2], col, ex); this.tri(a, c, d, n, uv[0], uv[2], uv[3], col, ex); }
  geo(g, col = [1, 1, 1], ex) { g = g.index ? g.toNonIndexed() : g; const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); this.c.push(col[0], col[1], col[2]); for (const k in this.xs) this.x[k].push(...ex[k]); } return this; }
  box(x, y, z, w, h, d, ry = 0, col, ex) { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); g.translate(x, y + h / 2, z); return this.geo(g, col, ex); }
  build() { const g = new THREE.BufferGeometry(), f = (a, k) => new THREE.Float32BufferAttribute(a, k); g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('uv', f(this.u, 2)); g.setAttribute('color', f(this.c, 3)); for (const k in this.xs) g.setAttribute(k, f(this.x[k], this.xs[k])); return g; }
}
/* neighbouring triangles share their corners: the chip works out each corner once and gets about a third less data. The picture stays the same */
export function weld(g) {
  const names = Object.keys(g.attributes); if (g.index || !g.attributes.position || names.some((k) => g.attributes[k].isInstancedBufferAttribute || g.attributes[k].isInterleavedBufferAttribute)) return g;
  const n = g.attributes.position.count, P = g.attributes.position.array, L = names.map((k) => [g.attributes[k].array, g.attributes[k].itemSize]), idx = new Uint32Array(n), src = new Uint32Array(n); let u = 0;
  const same = (a, b) => { for (const [A, s] of L) for (let c = 0; c < s; c++) if (A[a * s + c] !== A[b * s + c]) return false; return true; };
  for (let i = 0; i < n; i++) { let f = -1; for (let j = u - 1; j >= 0 && j >= u - 9; j--) { const q = src[j]; if (P[q * 3] === P[i * 3] && P[q * 3 + 1] === P[i * 3 + 1] && P[q * 3 + 2] === P[i * 3 + 2] && same(q, i)) { f = j; break; } } if (f < 0) { src[u] = i; f = u++; } idx[i] = f; }
  if (u > n * 0.9) return g;
  for (const k of names) { const a = g.attributes[k], s = a.itemSize, A = a.array, o = new A.constructor(u * s); for (let i = 0; i < u; i++) for (let c = 0; c < s; c++) o[i * s + c] = A[src[i] * s + c]; const q = new THREE.BufferAttribute(o, s, a.normalized); q.usage = a.usage; g.setAttribute(k, q); }
  g.setIndex(new THREE.BufferAttribute(u < 65536 ? new Uint16Array(idx) : idx, 1)); return g;
}
/* cuts a merged mesh into tiles, so what is behind the camera is never sent to the graphics chip */
export function tiles(g, size = 210) { g = g.index ? g.toNonIndexed() : g; const A = g.attributes, P = A.position.array, C = {}; for (let i = 0; i < A.position.count; i += 3) { const j = i * 3, k = Math.floor((P[j] + P[j + 3] + P[j + 6]) / 3 / size) + ',' + Math.floor((P[j + 2] + P[j + 5] + P[j + 8]) / 3 / size); (C[k] ||= []).push(i); } return Object.values(C).map((l) => { const o = new THREE.BufferGeometry(); for (const n in A) { const s = A[n].itemSize, a = A[n].array, b = new Float32Array(l.length * 3 * s); l.forEach((i, q) => b.set(a.subarray(i * s, (i + 3) * s), q * 3 * s)); o.setAttribute(n, new THREE.BufferAttribute(b, s)); } o.computeBoundingSphere(); return o; }); }
export const area2 = (r) => { let a = 0; for (let i = 0, n = r.length / 2; i < n; i++) { const j = (i + 1) % n; a += r[i * 2] * r[j * 2 + 1] - r[j * 2] * r[i * 2 + 1]; } return a / 2; };
/* walls of a ring: calls f(x0,z0,x1,z1,nx,nz,len,distance) with the normal pointing out of the solid */
export function walls(r, hole, f) { const s = (area2(r) > 0 ? 1 : -1) * (hole ? -1 : 1); let d = 0; for (let i = 0, n = r.length / 2; i < n; i++) { const j = (i + 1) % n, x0 = r[i * 2], z0 = r[i * 2 + 1], x1 = r[j * 2], z1 = r[j * 2 + 1], L = Math.hypot(x1 - x0, z1 - z0); if (L < 0.02) continue; f(x0, z0, x1, z1, (z1 - z0) / L * s, -(x1 - x0) / L * s, L, d); d += L; } }
export function offset(r, d) { const n = r.length / 2, s = area2(r) > 0 ? 1 : -1, o = []; for (let i = 0; i < n; i++) { const a = (i + n - 1) % n, b = (i + 1) % n; let ax = r[i * 2] - r[a * 2], az = r[i * 2 + 1] - r[a * 2 + 1], bx = r[b * 2] - r[i * 2], bz = r[b * 2 + 1] - r[i * 2 + 1]; const A = Math.hypot(ax, az) || 1, B = Math.hypot(bx, bz) || 1; const n1x = az / A * s, n1z = -ax / A * s, n2x = bz / B * s, n2z = -bx / B * s; let mx = n1x + n2x, mz = n1z + n2z; const k = Math.max(0.45, (mx * n1x + mz * n1z)); o.push(r[i * 2] + mx / k * d, r[i * 2 + 1] + mz / k * d); } return o; }
export function canvasTex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = o.raw ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = o.an || 8; if (o.wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
export const flat = (t, y, uvs = 1) => { const n = t.v.length / 2, p = new Float32Array(n * 3), u = new Float32Array(n * 2), N = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = t.v[i * 2]; p[i * 3 + 1] = y; p[i * 3 + 2] = t.v[i * 2 + 1]; u[i * 2] = t.v[i * 2] * uvs; u[i * 2 + 1] = -t.v[i * 2 + 1] * uvs; N[i * 3 + 1] = 1; } const I = t.i.slice(); for (let i = 0; i < I.length; i += 3) { const a = I[i], b = I[i + 1], c = I[i + 2], q = (p[b * 3] - p[a * 3]) * (p[c * 3 + 2] - p[a * 3 + 2]) - (p[c * 3] - p[a * 3]) * (p[b * 3 + 2] - p[a * 3 + 2]); if (q > 0) { I[i + 1] = c; I[i + 2] = b; } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(I); return g; };

/* A material that is drawn now this way, now that way (many copies or one, with or without shadow) makes three.js work out its program again at every change, thousands of times a minute.
   So each way of drawing gets a material of its own; textures and programs stay shared. Glass seen from both sides is drawn once, not twice. */
const ways = new Map(), depths = {};
export function tidy(o) {
  if (!o.isMesh || o.userData.tidy || Array.isArray(o.material)) return; o.userData.tidy = 1; let m = o.material; if (m.transparent && m.side === THREE.DoubleSide) m.forceSinglePass = true;
  const inst = o.isInstancedMesh ? (o.instanceColor ? 'C' : 'I') : '';
  if (!m.isShaderMaterial) { const key = inst + (m.isMeshBasicMaterial || !o.receiveShadow ? '' : 'R'), w = ways.get(m) || ways.set(m, { first: key }).get(m); if (key !== w.first) { if (!w[key]) { const c = m.clone(); c.name = m.name; c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; c.forceSinglePass = m.forceSinglePass; ways.set(c, { first: key }); w[key] = c; } o.material = m = w[key]; } }
  if (inst && o.castShadow && !o.customDepthMaterial && !m.alphaTest && !m.alphaMap && !m.alphaToCoverage) o.customDepthMaterial = depths[inst] ||= new THREE.MeshDepthMaterial();
}

/* fronts of the car showrooms: x, z of the door, half the width. No cloth awnings there */
export const SHOW_AT = [[-34.2, 405, 13.5], [-30.6, 847.3, 15], [29.6, -490, 14], [-33.8, 356, 14], [28.3, -316, 15]];
