/* The guitar tower, 201 m: a resort shaped like two guitars back to back, at its real place on the Strip.
   Name, sign and light show are invented. Always on the page, so it is seen from the whole boulevard. */
import * as THREE from 'three';
import { Bag } from './common.js';
import { IX, facade } from './city.js';
const X = 1, Z = -870, Y0 = 9.5, TOP = 201, NECK = 170, FL = 3.5;
/* half width of the outline at a height (m) */
const PTS = [[9.5, 27], [14, 33.5], [21, 40], [31, 45.4], [44, 48], [57, 47.4], [70, 43.6], [83, 37.4], [94, 32.2], [103, 30.4], [112, 31.4], [122, 34.4], [133, 37], [143, 37.2], [151, 34.8], [158, 29.6], [163, 23], [167, 15], [170, 7.4], [201, 6.6]];
function half(y) { let i = 0; while (i < PTS.length - 2 && y > PTS[i + 1][0]) i++; const P = (k) => PTS[Math.max(0, Math.min(PTS.length - 1, k))], a = P(i), b = P(i + 1), t = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0]))), h = b[0] - a[0], s = (p, q) => (q[1] - p[1]) / ((q[0] - p[0]) || 1), m = (k) => { if (k <= 0) return s(P(0), P(1)); if (k >= PTS.length - 2) return s(P(k), P(k + 1)) || 0; const u = s(P(k - 1), P(k)), v = s(P(k), P(k + 1)); return u * v <= 0 ? 0 : 2 * u * v / (u + v); }, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * b[1] + (t3 - t2) * h * m(i + 1); }
/* half depth: a gently curved glass face, thin at the rim */
const deep = (x, w) => 4.6 + 6.2 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(x) / 50), 2))) * Math.min(1, w / 16 + 0.25);

export function guitar(scene, canvasTex, G) {
  const g = new Bag({ aS: 4, aF: 2 }), hot = new Bag(), si = IX.guitar, H = TOP - Y0, S = (p, f) => ({ aS: [si, 0.37, H, p], aF: [0, f] }), rows = [], NX = 14;
  for (let y = Y0; y < NECK - 1; y += FL) rows.push(y); rows.push(NECK); for (let y = NECK + FL; y < TOP - 1; y += FL) rows.push(y); rows.push(TOP);
  const nrm = (x, w, s) => { const e = 0.5, d = (deep(x + e, w) - deep(x - e, w)) / (2 * e), l = Math.hypot(d, 1); return [-d / l, 0, s / l]; };
  for (let r = 0; r < rows.length - 1; r++) { const y0 = rows[r], y1 = rows[r + 1], w0 = half(y0), w1 = half(y1), nx = y0 >= NECK ? 2 : NX;
    for (const s of [1, -1]) for (let i = 0; i < nx; i++) { const a = -1 + 2 * i / nx, b = -1 + 2 * (i + 1) / nx, P = (t, w, y) => [X + t * w, y, Z + s * deep(t * w, w)], A = P(a, w0, y0), B = P(b, w0, y0), C = P(b, w1, y1), D = P(a, w1, y1), n = nrm((a + b) / 2 * w0, w0, s), uv = [A, B, C, D].map((p) => [p[0] - X + 60, p[1] - Y0]), c = [1, 1, 1], E = S(0, -s);
      if (s > 0) g.quad(A, B, C, D, n, uv, c, E); else g.quad(B, A, D, C, n, [uv[1], uv[0], uv[3], uv[2]], c, E); }
    for (const s of [1, -1]) { const d0 = deep(w0, w0), d1 = deep(w1, w1), A = [X + s * w0, y0, Z + d0], B = [X + s * w0, y0, Z - d0], C = [X + s * w1, y1, Z - d1], D = [X + s * w1, y1, Z + d1], k = y1 - y0, l = Math.hypot(k, w1 - w0), n = [s * k / l, (w0 - w1) / l, 0], u = [[0, 0], [1, 0], [1, 1], [0, 1]], E = S(2, 1), c = [0.42, 0.46, 0.52]; if (s > 0) g.quad(A, B, C, D, n, u, c, E); else g.quad(B, A, D, C, n, u, c, E); } }
  { const w = half(TOP), d = deep(w, w); g.quad([X - w, TOP, Z + d], [X + w, TOP, Z + d], [X + w, TOP, Z - d], [X - w, TOP, Z - d], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1], S(1, 1)); }
  /* light: a strip between two points on a face, facing out. colour r = which part, g = place along it, b = brightness */
  const seg = (x0, y0, z0, x1, y1, z1, t, s, part, k0, k1) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, ox = -dy / l * t / 2, oy = dx / l * t / 2, q = [[x0 - ox, y0 - oy, z0], [x1 - ox, y1 - oy, z1], [x1 + ox, y1 + oy, z1], [x0 + ox, y0 + oy, z0]], C = (k) => [part, k, 1], N = [0, 0, s], u = [0, 0]; const T = (a, b, c, ka, kb, kc) => { hot.tri(a, b, c, N, u, u, u, C(ka)); const m = hot.c.length - 9; hot.c.splice(m, 9, ...C(ka), ...C(kb), ...C(kc)); }; if (s > 0) { T(q[0], q[1], q[2], k0, k1, k1); T(q[0], q[2], q[3], k0, k1, k0); } else { T(q[1], q[0], q[3], k1, k0, k0); T(q[1], q[3], q[2], k1, k0, k1); } };
  const on = (x, y, o) => deep(x, half(y)) + o;
  for (const s of [1, -1]) {
    for (const e of [1, -1]) for (let r = 0; r < rows.length - 1; r++) { const y0 = rows[r], y1 = rows[r + 1], a = half(y0) - 0.5, b = half(y1) - 0.5; seg(X + e * a, y0, Z + s * on(a, y0, 0.5), X + e * b, y1, Z + s * on(b, y1, 0.5), 1.1, s, 0, y0 / TOP, y1 / TOP); }
    for (let k = 0; k < 6; k++) { const f = (k - 2.5) / 2.5; for (let i = 0; i < 40; i++) { const y0 = 52 + i * 3.7, y1 = y0 + 3.7, q = (y) => { const t = (y - 52) / 148; return f * (6.6 - 1.9 * t); }; seg(X + q(y0), y0, Z + s * on(q(y0), y0, 0.9), X + q(y1), y1, Z + s * on(q(y1), y1, 0.9), 0.42, s, 0.2 + k * 0.08, y0 / TOP, y1 / TOP); } }
    for (const [R, t] of [[13.5, 1.0], [11.4, 0.45]]) for (let i = 0; i < 44; i++) { const p = (j) => { const a = j / 44 * 6.2832; return [Math.cos(a) * R, 105 + Math.sin(a) * R]; }, a = p(i), b = p(i + 1); seg(X + a[0], a[1], Z + s * on(a[0], a[1], 0.7), X + b[0], b[1], Z + s * on(b[0], b[1], 0.7), t, s, 0.8, i / 44, (i + 1) / 44); }
    for (const [y, w, t] of [[51.4, 13, 1.5], [48.6, 11, 0.7]]) for (let i = 0; i < 4; i++) { const a = -w + i * w / 2, b = a + w / 2; seg(X + a, y, Z + s * on(a, y, 0.8), X + b, y, Z + s * on(b, y, 0.8), t, s, 0.8, 0.5, 0.5); }
    for (let i = 0, y = 124; y < 199; i++, y += 7.4 - i * 0.16) { const w = 5.9; seg(X - w, y, Z + s * on(w, y, 0.7), X + w, y, Z + s * on(w, y, 0.7), 0.3, s, 0.9, 0.5, 0.5); }
  }
  const add = (geo, m, cast, order) => { const q = new THREE.Mesh(geo, m); q.castShadow = cast; q.receiveShadow = cast; q.matrixAutoUpdate = false; if (order) q.renderOrder = order; scene.add(q); return q; };
  add(g.build(), facade(), true);
  /* the show: colour runs up the strings, now and then a string is struck; the outline breathes slowly */
  const lm = new THREE.MeshBasicMaterial({ vertexColors: true }); lm.name = 'guitarlight'; lm.customProgramCacheKey = () => 'guitarlight';
  lm.onBeforeCompile = (q) => { q.uniforms.uNight = G.uNight; q.uniforms.uT = G.uT; q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>
    uniform float uNight,uT; vec3 hu(float a){ vec3 c=.5+.5*cos(6.2832*(a+vec3(0.,.36,.64))); return c*c*1.25+.015; }`).replace('#include <color_fragment>', `float p=vColor.r,y=vColor.g; vec3 k; float T=uT*.035;
    vec3 A=hu(floor(T)*.29+.02),B=hu(floor(T+1.)*.29+.02),M=mix(A,B,smoothstep(.75,1.,fract(T)));
    if(p<.1) k=mix(M,vec3(1.,.93,.82),.06)*(.75+.45*pow(.5+.5*cos(6.2832*(y*1.5-uT*.16)),4.));
    else if(p<.7){ float n=floor((p-.2)/.08+.5),b=fract(uT*.42+n*.381),h=exp(-b*3.2); k=mix(vec3(1.,.62,.26),M.gbr,.25+.6*h)*(.30+1.1*h*(.6+.4*cos(y*90.-uT*22.))+.9*pow(.5+.5*cos(6.2832*(y*2.-uT*.5+n*.13)),10.)); }
    else if(p<.85) k=mix(M,vec3(1.,.6,.25),.35)*(.8+.3*cos(6.2832*(y*3.-uT*.25)));
    else k=vec3(1.,.66,.32)*.3;
    diffuseColor.rgb=k*mix(.5,1.75,uNight);`); };
  add(hot.build(), lm, false);
  /* six strings of light go on into the sky */
  const bg = new Bag(); for (let k = 0; k < 6; k++) { const f = (k - 2.5) / 2.5, c = new THREE.CylinderGeometry(1.5, 0.45, 620, 6, 1, true).translate(0, 310, 0).applyMatrix4(new THREE.Matrix4().makeShear(0, 0, 0.012 * f, 0, 0, 0)).translate(X + f * 4.6, TOP, Z); bg.geo(c, [k / 6, 0, 0]); }
  const bm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { n: G.uNight, t: G.uT }, vertexShader: 'attribute vec3 color; varying vec2 v; void main(){ v=vec2(uv.y,color.r*6.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; uniform float n,t; void main(){ float T=t*.035; vec3 h=.5+.5*cos(6.2832*(floor(T+.12)*.29+.02+vec3(0.,.36,.64))); float b=exp(-fract(t*.42+floor(v.y+.5)*.381)*3.2); gl_FragColor=vec4(mix(vec3(1.,.9,.75),h,.6)*n*n*(.10+.22*b)*pow(max(0.,1.-v.x),1.8),1.); }' });
  const q = add(bg.build(), bm, false, 5); q.frustumCulled = false;
  /* the name, low on the body */
  const t = canvasTex(1024, 256, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 1024, 256); c.textAlign = 'center'; c.font = '400 190px "Tilt Neon", Figtree'; c.lineJoin = 'round'; c.shadowColor = '#ff7a2a'; c.shadowBlur = 26; c.fillStyle = '#ffd9a0'; c.fillText('Struna', 512, 190); }), sg = new Bag();
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const w = 26, a = -w + i * w / 2, b = a + w / 2, P = (x, y) => [X + s * x, y, Z + s * on(x, 31, 1)]; sg.quad(P(a, 31), P(b, 31), P(b, 44), P(a, 44), [0, 0, s], [[i / 4, 0], [(i + 1) / 4, 0], [(i + 1) / 4, 1], [i / 4, 1]]); }
  const sm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { n: G.uNight, m: { value: t } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; uniform float n; uniform sampler2D m; void main(){ gl_FragColor=vec4(texture2D(m,v).rgb*mix(.75,2.6,n),1.); }' }); add(sg.build(), sm, false, 4);
}
