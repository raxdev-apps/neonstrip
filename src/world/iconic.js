/* Shapes on the newer blocks that the map outlines alone cannot give. Built in the worker from materials that the first block already uses. */
import * as THREE from 'three';
import { Bag } from './common.js';
import { glowMat } from './ground.js';
const W = [1, 1, 1];
export function iconic(id, scene, M) {
  const add = (b, m, cast = 1) => { if (!b.p.length) return; const q = new THREE.Mesh(b.build(), m); q.castShadow = !!cast; q.receiveShadow = !!cast; scene.add(q); };
  const body = new Bag(), dark = new Bag(), hot = new Bag();
  if (id === 's2') {
    /* obelisk in front */
    body.geo(new THREE.CylinderGeometry(1.7, 2.6, 38, 4).rotateY(0.785).translate(-112, 19, 1962), [0.95, 0.80, 0.58]); body.geo(new THREE.ConeGeometry(1.75, 3.6, 4).rotateY(0.785).translate(-112, 39.8, 1962), [1.1, 0.9, 0.5]);
    /* the castle: round towers with pointed roofs */
    const red = [0.75, 0.13, 0.12], blue = [0.12, 0.25, 0.62], gold = [0.95, 0.68, 0.22], cream = [1.12, 1.08, 1.0]; [[-150, 1532, 7, 40, blue], [-172, 1545, 8.5, 56, red], [-160, 1561, 6, 46, gold], [-190, 1557, 7.5, 62, blue], [-206, 1532, 6.5, 44, red], [-148, 1581, 6, 38, red], [-184, 1583, 8, 52, gold], [-207, 1577, 6, 48, blue], [-284, 1609, 7, 40, red], [-276, 1630, 8, 46, blue], [-287, 1647, 6.5, 38, gold], [-235, 1631, 8, 54, red], [-256, 1647, 6, 46, blue], [-236, 1659, 7, 50, gold], [-265, 1663, 6, 38, red]].forEach(([a, b, q, hh, col]) => { body.geo(new THREE.CylinderGeometry(q, q * 1.04, hh, 16, 1, true).translate(a, hh / 2, b), cream); body.geo(new THREE.CylinderGeometry(q * 1.16, q * 1.02, 3, 16).translate(a, hh - 0.5, b), cream); body.geo(new THREE.ConeGeometry(q * 1.2, q * 3.1, 16).translate(a, hh + 1 + q * 1.55, b), col); hot.geo(new THREE.TorusGeometry(q * 1.18, 0.14, 4, 20).rotateX(Math.PI / 2).translate(a, hh + 1.05, b), [1, 0.75, 0.4]); });
  }
  if (id === 's3') {
    /* our own welcome sign on the median: a star over a long diamond on two posts */
    const x = 12.5, z = 3470, s = new THREE.Shape([[-5.2, 0], [-3.4, 2.1], [0, 2.7], [3.4, 2.1], [5.2, 0], [3.4, -2.1], [0, -2.7], [-3.4, -2.1]].map((q) => new THREE.Vector2(...q))); body.geo(new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: false }).translate(x, 6.6, z - 0.25), [1.3, 1.28, 1.2]); for (const o of [-2.6, 2.6]) body.box(x + o, 0, z, 0.34, 9.6, 0.34, 0, [0.35, 0.55, 0.85]);
    const P = s.getPoints(); P.forEach((p, i) => { const q = P[(i + 1) % P.length], L = Math.hypot(q.x - p.x, q.y - p.y), n = Math.max(1, Math.round(L / 0.42)); for (let k = 0; k < n; k++) for (const d of [-0.32, 0.32]) hot.geo(new THREE.OctahedronGeometry(0.11), k % 2 ? [1, 0.8, 0.35] : [1, 0.35, 0.3]) && hot.p.length && (() => { const c = 24 * 3; for (let j = hot.p.length - c; j < hot.p.length; j += 3) { hot.p[j] += x + p.x + (q.x - p.x) * k / n; hot.p[j + 1] += 6.6 + p.y + (q.y - p.y) * k / n; hot.p[j + 2] += z + d; } })(); });
    const st = new THREE.Shape(); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, q = i % 2 ? 0.45 : i % 4 ? 1.1 : 1.9; i ? st.lineTo(Math.sin(a) * q, Math.cos(a) * q) : st.moveTo(0, q); } hot.geo(new THREE.ExtrudeGeometry(st, { depth: 0.3, bevelEnabled: false }).translate(x, 11, z - 0.15), [1, 0.25, 0.2]);
  }
  add(body, M.conc); add(dark, M.metal); add(hot, glowMat(0.3, 2.4), 0);
}
/* seen from the whole Strip, so these are built once on the page and always stay: pyramid with its beam, the needle in the north, the welcome sign's face */
export function skyline(scene, M, canvasTex, G) {
  const add = (b, m, cast = 1) => { const q = new THREE.Mesh(b.build(), m); q.castShadow = !!cast; q.receiveShadow = !!cast; q.matrixAutoUpdate = false; scene.add(q); return q; }, body = new Bag(), dark = new Bag(), hot = new Bag();
  {
    /* the dark glass pyramid, 111 m, with lit edges and a beam */
    const x = -261, z = 1970, r = 91, h = 111, c = [[-r, -r], [r, -r], [r, r], [-r, r]], top = [x, h, z];
    for (let k = 0; k < 4; k++) { const [a, b] = c[k], [d, e] = c[(k + 1) % 4], A = [x + a, 0, z + b], B = [x + d, 0, z + e], n = new THREE.Vector3((a + d) / 2, r * r / h, (b + e) / 2).normalize(); dark.tri(B, A, top, [n.x, n.y, n.z], [0, 0], [1, 0], [0.5, 1], [0.10, 0.115, 0.15]);
      for (let i = 0; i < 26; i++) { const t = i / 26, u = (i + 0.5) / 26, p = (q) => [x + a * (1 - q), h * q, z + b * (1 - q)], P = p(t), Q = p(u); const g = new THREE.CylinderGeometry(0.28, 0.28, Math.hypot(P[0] - Q[0], P[1] - Q[1], P[2] - Q[2]), 5); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]).normalize()))).translate((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2, (P[2] + Q[2]) / 2); hot.geo(g, [1, 0.93, 0.8]); }
      for (let i = 1; i < 28; i++) { const t = i / 28, s = 1 - t, y = h * t, o = 0.12, A2 = [x + a * s + n.x * o, y, z + b * s + n.z * o], B2 = [x + d * s + n.x * o, y, z + e * s + n.z * o], L = Math.hypot(A2[0] - B2[0], A2[2] - B2[2]); body.box((A2[0] + B2[0]) / 2, y, (A2[2] + B2[2]) / 2, k % 2 ? 0.22 : L, 0.16, k % 2 ? L : 0.22, 0, [0.20, 0.20, 0.21]); } }
  const bm = new THREE.Mesh(new THREE.CylinderGeometry(7, 1.6, 900, 14, 1, true).translate(x, h + 450, z), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { n: G.uNight }, vertexShader: 'varying float y; void main(){ y=uv.y; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying float y; uniform float n; void main(){ gl_FragColor=vec4(vec3(.85,.9,1.)*n*n*.30*pow(1.-y,1.7),1.); }' })); bm.matrixAutoUpdate = false; bm.frustumCulled = false; bm.renderOrder = 5; scene.add(bm);
  }
  { /* the needle: 350 m */
    const x = 1565, z = -3794, c = [1.05, 1.02, 0.96]; for (let k = 0; k < 3; k++) { const a = k * 2.0944; body.geo(new THREE.CylinderGeometry(3.2, 6.5, 235, 8).rotateX(0.045).translate(0, 117, 15).rotateY(a).translate(x, 0, z), c); } body.geo(new THREE.CylinderGeometry(7, 7, 244, 12).translate(x, 122, z), c); body.geo(new THREE.CylinderGeometry(21, 11, 15, 28).translate(x, 246, z), c); body.geo(new THREE.CylinderGeometry(19, 21, 17, 28).translate(x, 262, z), [0.5, 0.5, 0.55]); body.geo(new THREE.CylinderGeometry(9, 19, 10, 28).translate(x, 275, z), c); body.geo(new THREE.CylinderGeometry(0.8, 4, 70, 8).translate(x, 314, z), c); for (const [y, q] of [[238.5, 11.6], [253.6, 21.4], [270.6, 19.4]]) hot.geo(new THREE.TorusGeometry(q, 0.55, 5, 40).rotateX(Math.PI / 2).translate(x, y, z), [1, 0.45, 0.75]);
  }
  add(body, M.conc); add(dark, M.conc); add(hot, glowMat(0.3, 2.4), 0);
  const t = canvasTex(1024, 512, (g) => { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, 1024, 512); g.textAlign = 'center'; g.fillStyle = '#2c57a8'; g.font = 'italic 700 74px Georgia'; g.fillText('Dobrodošli na', 512, 152); g.fillStyle = '#d42a35'; g.font = '400 158px "Tilt Neon", Figtree'; g.fillText('Neon Strip', 512, 312); g.fillStyle = '#2c57a8'; g.font = '700 46px Figtree'; g.fillText('MESTO, KI NE SPI', 512, 392); }), f = new Bag(), nm = glowMat(0.95, 1.5); nm.map = t; nm.name = '';
  { const x = 12.5, z = 3470, y = 6.6, w = 3.75, k = 1.95; for (const s of [1, -1]) f.quad([x - w * s, y - k, z + 0.27 * s], [x + w * s, y - k, z + 0.27 * s], [x + w * s, y + k, z + 0.27 * s], [x - w * s, y + k, z + 0.27 * s], [0, 0, s], [[0, 0], [1, 0], [1, 1], [0, 1]]); } add(f, nm, 0);
}
