/* Builds one block of the city away from the main thread: reads its map, makes every mesh and hands over plain arrays.
   The page then sends them to the graphics chip a little at a time, so walking and driving never wait. */
import { materials, createGround } from './world/ground.js';
import { createCity } from './world/city.js';
import { iconic } from './world/iconic.js';
import { weld } from './world/common.js';
import { body, slim, TYPES } from './world/cars.js';
import { DataUtils } from 'three';
console.warn = () => {}; /* textures stay on the page, three.js remarks on that */
/* half precision is plenty for colours and looks */
const known = new Map(), half = (v) => { let h = known.get(v); if (h === undefined) { h = DataUtils.toHalfFloat(v); if (known.size < 5000) known.set(v, h); } return h; };
const buf = [], keep = (a) => { if (!buf.includes(a.buffer)) buf.push(a.buffer); return a; };
const pack = (m) => {
  const g = weld(m.geometry), A = {}, noUv = /^(conc|metal|dark)$/.test(m.material.name); if (!g.attributes.position.count) return null; if (!g.boundingSphere) g.computeBoundingSphere();
  for (const k in g.attributes) { if (k === 'uv' && noUv) continue; const a = g.attributes[k]; if (k === 'normal') { const n = a.count, o = new Int8Array(n * 4), s = a.array; for (let i = 0; i < n; i++) { o[i * 4] = s[i * 3] * 127; o[i * 4 + 1] = s[i * 3 + 1] * 127; o[i * 4 + 2] = s[i * 3 + 2] * 127; } A[k] = [keep(o), 4, true]; } else if (k === 'color' || k === 'aS' || k === 'aF') { const s = a.array, o = new Uint16Array(s.length); for (let i = 0; i < s.length; i++) o[i] = half(s[i]); A[k] = [keep(o), a.itemSize, false, 1]; } else A[k] = [keep(a.array), a.itemSize, false]; }
  const o = { mat: m.material.name, A, ix: g.index ? keep(g.index.array) : null, cast: m.castShadow, rec: m.receiveShadow, ro: m.renderOrder, small: !!m.userData.small, kd: m.userData.kd, sp: g.boundingSphere };
  if (m.isInstancedMesh) { m.computeBoundingSphere(); o.im = keep(m.instanceMatrix.array); o.n = m.count; o.sp2 = m.boundingSphere; } const s = (q) => ({ x: q.center.x, y: q.center.y, z: q.center.z, r: q.radius }); o.sp = s(o.sp); if (o.sp2) o.sp2 = s(o.sp2); return o;
};
/* a big piece is cut in two, again and again, until every part is small enough to travel to the graphics chip within one frame */
const cut = (o, max = 5.6e5) => {
  let n = o.ix ? o.ix.byteLength : 0; for (const k in o.A) n += o.A[k][0].byteLength; if (o.im || n <= max) return [o];
  const P = o.A.position[0], T = (o.ix ? o.ix.length : P.length / 3) / 3, at = (i) => (o.ix ? o.ix[i] : i); if (T < 200) return [o]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const cx = new Float32Array(T), cz = new Float32Array(T);
  for (let t = 0; t < T; t++) { const a = at(t * 3) * 3, b = at(t * 3 + 1) * 3, c = at(t * 3 + 2) * 3, x = (P[a] + P[b] + P[c]) / 3, z = (P[a + 2] + P[b + 2] + P[c + 2]) / 3; cx[t] = x; cz[t] = z; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  const C = x1 - x0 > z1 - z0 ? cx : cz, mid = C.slice().sort()[T >> 1], out = [];
  for (const s of [0, 1]) { const map = new Map(), src = [], ix = []; for (let t = 0; t < T; t++) if (C[t] < mid !== !!s) for (let j = 0; j < 3; j++) { const v = at(t * 3 + j); let q = map.get(v); if (q === undefined) { q = src.length; map.set(v, q); src.push(v); } ix.push(q); } if (!ix.length) return [o];
    const A = {}; for (const k in o.A) { const [a, z, ...r] = o.A[k], w = a.length / (P.length / 3), b = new a.constructor(src.length * w); for (let i = 0; i < src.length; i++) for (let c = 0; c < w; c++) b[i * w + c] = a[src[i] * w + c]; A[k] = [keep(b), z, ...r]; }
    const q = A.position[0], lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < q.length; i++) { lo[i % 3] = Math.min(lo[i % 3], q[i]); hi[i % 3] = Math.max(hi[i % 3], q[i]); } const m = lo.map((v, i) => (v + hi[i]) / 2); let r = 0; for (let i = 0; i < q.length; i += 3) r = Math.max(r, Math.hypot(q[i] - m[0], q[i + 1] - m[1], q[i + 2] - m[2]));
    out.push(...cut({ ...o, A, ix: keep(src.length < 65536 ? new Uint16Array(ix) : new Uint32Array(ix)), sp: { x: m[0], y: m[1], z: m[2], r } }, max)); }
  return out;
};
onmessage = async ({ data: { id, base, low, car } }) => {
  if (car) { try { const g = slim(weld(body(TYPES[car], 2))), t = Object.values(g.A).map((a) => a[0].buffer); if (g.ix) t.push(g.ix.buffer); postMessage({ car, g }, t); } catch (e) { postMessage({ car, g: null }); } return; }
  try {
    buf.length = 0; const [D, NET, wb, mini] = await Promise.all([fetch(base + 'block.json').then((r) => { if (!r.ok) throw new Error('block ' + id); return r.json(); }), fetch(base + '../net.json').then((r) => r.json()), fetch(base + 'walk.png').then((r) => r.blob()).then((b) => createImageBitmap(b)), fetch(base + 'mini.webp').then((r) => r.blob()).then((b) => createImageBitmap(b))]);
    const c = new OffscreenCanvas(wb.width, wb.height).getContext('2d', { willReadFrequently: true }); c.drawImage(wb, 0, 0); const px = c.getImageData(0, 0, wb.width, wb.height).data, g = keep(new Uint8Array(wb.width * wb.height)); for (let i = 0; i < g.length; i++) { const v = px[i * 4]; g[i] = v > 220 ? 4 : v > 150 ? 3 : v > 90 ? 2 : v > 30 ? 1 : 0; }
    D.seg = NET; const list = [], scene = { add: (...m) => list.push(...m) }, M = materials({}), gr = createGround(scene, D, M, {}, low, 1); createCity(scene, D, [], M, low, 1); iconic(id, scene, M, D);
    const meshes = list.filter((m) => m.isMesh && m.material.name !== 'signal').map(pack).filter(Boolean).flatMap((m) => cut(m)); if (meshes.some((m) => !m.mat)) throw new Error('material without a name');
    postMessage({ id, meshes, heads: gr.heads, walk: { g, W: wb.width, H: wb.height }, mini, D: { b: D.b, deck: D.deck, stairs: D.stairs, lifts: D.lifts, trees: D.trees.concat(D.palms || []), pn: D.pn, pe: D.pe, bush: D.bush, lou: D.lou, HB: D.HB, piers: D.piers, masts: gr.masts } }, [...buf, mini]);
  } catch (e) { postMessage({ id, err: String(e.message || e) }); }
};
