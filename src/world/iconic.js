/* Shapes on the newer blocks that the map outlines alone cannot give. Built in the worker from materials that the first block already uses. */
import * as THREE from 'three';
import { Bag } from './common.js';
import { glowMat } from './ground.js';
import { guitar } from './guitar.js';
import { facade, IX } from './city.js';
import { york, villas } from './fronts.js';
const W = [1, 1, 1];
export function iconic(id, scene, M, D) {
  const add = (b, m, cast = 1) => { if (!b.p.length) return; const q = new THREE.Mesh(b.build(), m); q.castShadow = !!cast; q.receiveShadow = !!cast; scene.add(q); };
  const body = new Bag(), dark = new Bag(), hot = new Bag();
  let later = null;
  if (id === 's1') {
    /* lit by lamps at night, so it is drawn with the facades */
    const fl = new Bag({ aS: 4, aF: 2 }), E = { aS: [IX.flood, 0.5, 40, 2], aF: [0, 1] }, g0 = fl.geo.bind(fl), b0 = fl.box.bind(fl), body = fl; fl.geo = (g, c) => g0(g, c.map((v) => v * v * 0.9), E); fl.box = (x, y, z, w, h, d, ry = 0, c = [1, 1, 1]) => { if (c !== brick) return b0(x, y, z, w, h, d, ry, c); const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); g0(g.translate(x, y + h / 2, z), [0.46, 0.20, 0.13], { ...E, aS: [IX.floodb, 0.5, 40, 2] }); }; later = () => add(fl, facade()); { const q = new Bag({ aS: 4, aF: 2 }); york(q, hot, E, { aS: [IX.floodb, 0.5, 40, 2], aF: [0, 1] }, D); add(q, facade()); }
    /* corner of the towers: green statue with a torch, red track above the roofs, stone rotunda and two brick turrets */
    const cu = [0.42, 0.66, 0.54], st = [0.42, 0.42, 0.42], cream = [1.05, 0.95, 0.80], brick = [0.72, 0.36, 0.18], teal = [0.16, 0.48, 0.44], cyl = (r0, r1, h, x, y, z, c, n = 14) => body.geo(new THREE.CylinderGeometry(r1, r0, h, n).translate(x, y + h / 2, z), c), ball = (r, x, y, z, c, sx = 1, sy = 1, sz = 1) => body.geo(new THREE.SphereGeometry(r, 14, 10).scale(sx, sy, sz).translate(x, y, z), c);
    { const x = -40, z = 1312; const pb = (dx, y, dz, w, h, d, c) => { const cs = Math.cos(0.5), sn = Math.sin(0.5); body.box(x + dx * cs + dz * sn, y, z - dx * sn + dz * cs, w, h, d, 0.5, c); }, s2 = [0.50, 0.49, 0.47];
      pb(0, 0, 0, 14, 1.1, 14, st); pb(0, 1.1, 0, 13, 1, 13, s2); pb(0, 2.1, 0, 12, 0.8, 12, st); pb(0, 2.9, 0, 9.4, 9.4, 9.4, [0.36, 0.36, 0.36]); pb(0, 12, 0, 11.2, 0.5, 11.2, st); pb(0, 12.5, 0, 12.2, 0.9, 12.2, s2); pb(0, 13.4, 0, 11.2, 0.8, 11.2, st);
      for (const q of [0, 1, 2, 3]) for (let i = 0; i < 5; i++) { const t = -4.6 + i * 2.3, dx = q < 2 ? t : (q === 2 ? -4.75 : 4.75), dz = q < 2 ? (q ? -4.75 : 4.75) : t; pb(dx, 2.9, dz, 1.15, 8.6, 1.15, s2); pb(dx, 11.2, dz, 1.5, 0.6, 1.5, st); pb(dx, 2.9, dz, 1.5, 0.7, 1.5, st); } for (let i = 0; i < 9; i++) pb(0, 3.2 + i, 0, 9.55, 0.12, 9.55, [0.26, 0.26, 0.26]);
      for (const [a, b] of [[-9, 6], [9, -4]]) hot.box(x + a, 0.5, z + b, 0.8, 0.3, 0.8, 0, [0.7, 1, 0.8]); }
    { const x = -86, z = 1322; cyl(9.5, 9.2, 7, x, 0, z, cream, 28); cyl(8.6, 8.6, 1.2, x, 7, z, [0.95, 0.84, 0.7], 28); cyl(5.6, 5.6, 8, x, 8, z, [0.8, 0.7, 0.58], 24); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; cyl(0.5, 0.45, 8, x + Math.cos(a) * 6.9, 8, z + Math.sin(a) * 6.9, cream, 8); } cyl(8, 8, 1.4, x, 16, z, cream, 28); cyl(6, 5.6, 2.4, x, 17.4, z, cream, 24); body.geo(new THREE.SphereGeometry(5.5, 24, 10, 0, 6.3, 0, 1.57).translate(x, 19.8, z), cream); cyl(1.1, 0.9, 2.6, x, 25, z, cream, 10); ball(1, x, 28, z, cream); }
    for (const [x, z] of [[-64, 1311], [-44, 1288]]) { for (let i = 0; i < 9; i++) body.box(x, i * 2.4, z, 7, i % 2 ? 0.9 : 2.4, 7, 0, i % 2 ? [1.05, 1, 0.9] : brick); for (let i = 0; i < 9; i++) body.box(x, i * 2.4 + 1.9, z, 7.2, 0.5, 7.2, 0, [1.05, 1, 0.9]); body.box(x, 21.6, z, 8, 1.1, 8, 0, [1.05, 1, 0.9]); body.geo(new THREE.SphereGeometry(3.9, 18, 9, 0, 6.3, 0, 1.57).scale(1, 1.05, 1).translate(x, 22.7, z), teal); cyl(0.9, 0.7, 1.8, x, 26.6, z, teal, 8); body.geo(new THREE.ConeGeometry(0.3, 2.6, 6).translate(x, 29.6, z), teal); }
    { const pts = [[-70, 24, 1300], [-104, 44, 1322], [-150, 46, 1326], [-196, 30, 1318], [-218, 22, 1290], [-212, 40, 1245], [-206, 26, 1200], [-190, 20, 1150], [-160, 30, 1112], [-118, 24, 1104], [-92, 34, 1130], [-86, 21, 1172], [-82, 42, 1204], [-72, 40, 1216], [-74, 20, 1222], [-80, 30, 1250], [-62, 20, 1276]].map((q) => new THREE.Vector3(...q)), cu2 = new THREE.CatmullRomCurve3(pts, true), red = [0.85, 0.07, 0.08]; for (const o of [-0.65, 0.65]) { const g = new THREE.TubeGeometry(cu2, 260, 0.24, 5, true); g.translate(o * 0.7, 0, o * 0.7); body.geo(g, red); } body.geo(new THREE.TubeGeometry(cu2, 260, 0.34, 5, true).translate(0, -0.9, 0), red); for (let i = 0; i < 46; i++) { const p = cu2.getPointAt(i / 46); if (p.y < 15) continue; cyl(0.32, 0.26, p.y - 1, p.x + 1.6, 0, p.z + 1.2, [1.1, 0.95, 0.72], 6); if (i % 2) cyl(0.32, 0.26, p.y - 1, p.x - 1.6, 0, p.z - 1.2, [1.1, 0.95, 0.72], 6); } for (let i = 0; i < 90; i++) { const p = cu2.getPointAt(i / 90); hot.box(p.x, p.y + 0.5, p.z, 0.22, 0.22, 0.22, 0, [1, 0.25, 0.2]); } }
  }
  if (id === 'n2') { const q = new Bag({ aS: 4, aF: 2 }), E = { aS: [IX.flood, 0.5, 40, 2], aF: [0, 1] }; villas(q, hot, E, { aS: [IX.floodb, 0.5, 40, 2], aF: [0, 1] }, D); add(q, facade()); }
  if (id === 's2') {
    /* obelisk in front */
    body.geo(new THREE.CylinderGeometry(1.7, 2.6, 38, 4).rotateY(0.785).translate(-112, 19, 1962), [0.72, 0.66, 0.58]); body.geo(new THREE.ConeGeometry(1.75, 3.6, 4).rotateY(0.785).translate(-112, 39.8, 1962), [1.1, 0.9, 0.5]);
    /* the castle: round towers with pointed roofs */
    const red = [0.75, 0.13, 0.12], blue = [0.12, 0.25, 0.62], gold = [0.95, 0.68, 0.22], cream = [1.12, 1.08, 1.0]; [[-150, 1532, 7, 40, blue], [-172, 1545, 8.5, 56, red], [-160, 1561, 6, 46, gold], [-190, 1557, 7.5, 62, blue], [-206, 1532, 6.5, 44, red], [-148, 1581, 6, 38, red], [-184, 1583, 8, 52, gold], [-207, 1577, 6, 48, blue], [-284, 1609, 7, 40, red], [-276, 1630, 8, 46, blue], [-287, 1647, 6.5, 38, gold], [-235, 1631, 8, 54, red], [-256, 1647, 6, 46, blue], [-236, 1659, 7, 50, gold], [-265, 1663, 6, 38, red]].forEach(([a, b, q, hh, col]) => { body.geo(new THREE.CylinderGeometry(q, q * 1.04, hh, 16, 1, true).translate(a, hh / 2, b), cream); body.geo(new THREE.CylinderGeometry(q * 1.16, q * 1.02, 3, 16).translate(a, hh - 0.5, b), cream); body.geo(new THREE.ConeGeometry(q * 1.2, q * 3.1, 16).translate(a, hh + 1 + q * 1.55, b), col); hot.geo(new THREE.TorusGeometry(q * 1.18, 0.14, 4, 20).rotateX(Math.PI / 2).translate(a, hh + 1.05, b), [1, 0.75, 0.4]); });
  }
  later && later(); add(body, M.conc); add(dark, M.metal); add(hot, glowMat(0.3, 2.4), 0);
}
/* seen from the whole Strip, so these are built once on the page and always stay: pyramid with its beam and the needle in the north. The great sign at the start of the Strip: sign.js */
export function skyline(scene, M, canvasTex, G) {
  guitar(scene, canvasTex, G);
  const add = (b, m, cast = 1) => { const q = new THREE.Mesh(b.build(), m); q.castShadow = !!cast; q.receiveShadow = !!cast; q.matrixAutoUpdate = false; scene.add(q); return q; }, body = new Bag(), dark = new Bag(), hot = new Bag();
  {
    /* the dark glass pyramid, 111 m, with lit edges and a beam */
    const x = -261, z = 1970, r = 91, h = 111, c = [[-r, -r], [r, -r], [r, r], [-r, r]], top = [x, h, z];
    for (let k = 0; k < 4; k++) { const [a, b] = c[k], [d, e] = c[(k + 1) % 4], A = [x + a, 0, z + b], B = [x + d, 0, z + e], n = new THREE.Vector3((a + d) / 2, r * r / h, (b + e) / 2).normalize(); dark.tri(B, A, top, [n.x, n.y, n.z], [0, 0], [1, 0], [0.5, 1], [0.10, 0.115, 0.15]);
      for (let i = 0; i < 26; i++) { const t = i / 26, u = (i + 0.5) / 26, p = (q) => [x + a * (1 - q), h * q, z + b * (1 - q)], P = p(t), Q = p(u); const g = new THREE.CylinderGeometry(0.28, 0.28, Math.hypot(P[0] - Q[0], P[1] - Q[1], P[2] - Q[2]), 5); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]).normalize()))).translate((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2, (P[2] + Q[2]) / 2); hot.geo(g, [1, 0.93, 0.8]); }
      for (let i = 1; i < 28; i++) { const t = i / 28, s = 1 - t, y = h * t, o = 0.12, A2 = [x + a * s + n.x * o, y, z + b * s + n.z * o], B2 = [x + d * s + n.x * o, y, z + e * s + n.z * o], L = Math.hypot(A2[0] - B2[0], A2[2] - B2[2]); body.box((A2[0] + B2[0]) / 2, y, (A2[2] + B2[2]) / 2, k % 2 ? 0.22 : L, 0.16, k % 2 ? L : 0.22, 0, [0.20, 0.20, 0.21]); } }
  const bm = new THREE.Mesh(new THREE.CylinderGeometry(7, 1.6, 900, 14, 1, true).translate(x, h + 450, z), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { n: G.uNight }, vertexShader: 'varying float y; void main(){ y=uv.y; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying float y; uniform float n; void main(){ gl_FragColor=vec4(vec3(.85,.9,1.)*n*n*.30*pow(max(0.,1.-y),1.7),1.); }' })); bm.matrixAutoUpdate = false; bm.frustumCulled = false; bm.renderOrder = 5; scene.add(bm);
  }
  { /* the needle: 350 m */
    const x = 1565, z = -3794, c = [1.05, 1.02, 0.96]; for (let k = 0; k < 3; k++) { const a = k * 2.0944; body.geo(new THREE.CylinderGeometry(3.2, 6.5, 235, 8).rotateX(0.045).translate(0, 117, 15).rotateY(a).translate(x, 0, z), c); } body.geo(new THREE.CylinderGeometry(7, 7, 244, 12).translate(x, 122, z), c); body.geo(new THREE.CylinderGeometry(21, 11, 15, 28).translate(x, 246, z), c); body.geo(new THREE.CylinderGeometry(19, 21, 17, 28).translate(x, 262, z), [0.5, 0.5, 0.55]); body.geo(new THREE.CylinderGeometry(9, 19, 10, 28).translate(x, 275, z), c); body.geo(new THREE.CylinderGeometry(0.8, 4, 70, 8).translate(x, 314, z), c); for (const [y, q] of [[238.5, 11.6], [253.6, 21.4], [270.6, 19.4]]) hot.geo(new THREE.TorusGeometry(q, 0.55, 5, 40).rotateX(Math.PI / 2).translate(x, y, z), [1, 0.45, 0.75]);
  }
  add(body, M.conc); add(dark, M.conc); add(hot, glowMat(0.3, 2.4), 0);
}
