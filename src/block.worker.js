/* Builds one block of the city away from the main thread: reads its map, makes every mesh and hands over plain arrays.
   The page then sends them to the graphics chip a little at a time, so walking and driving never wait. */
import { materials, createGround } from './world/ground.js';
import { createCity } from './world/city.js';
import { iconic } from './world/iconic.js';
import { weld } from './world/common.js';
import { DataUtils } from 'three';
console.warn = () => {}; /* textures stay on the page, three.js remarks on that */
/* half precision is plenty for colours and looks */
const known = new Map(), half = (v) => { let h = known.get(v); if (h === undefined) { h = DataUtils.toHalfFloat(v); if (known.size < 5000) known.set(v, h); } return h; };
const buf = [], keep = (a) => { if (!buf.includes(a.buffer)) buf.push(a.buffer); return a; };
const pack = (m) => {
  const g = weld(m.geometry), A = {}, noUv = /^(conc|metal|dark)$/.test(m.material.name); if (!g.attributes.position.count) return null; if (!g.boundingSphere) g.computeBoundingSphere();
  for (const k in g.attributes) { if (k === 'uv' && noUv) continue; const a = g.attributes[k]; if (k === 'normal') { const n = a.count, o = new Int8Array(n * 4), s = a.array; for (let i = 0; i < n; i++) { o[i * 4] = s[i * 3] * 127; o[i * 4 + 1] = s[i * 3 + 1] * 127; o[i * 4 + 2] = s[i * 3 + 2] * 127; } A[k] = [keep(o), 4, true]; } else if (k === 'color' || k === 'aS' || k === 'aF') { const s = a.array, o = new Uint16Array(s.length); for (let i = 0; i < s.length; i++) o[i] = half(s[i]); A[k] = [keep(o), a.itemSize, false, 1]; } else A[k] = [keep(a.array), a.itemSize, false]; }
  const o = { mat: m.material.name, A, ix: g.index ? keep(g.index.array) : null, cast: m.castShadow, rec: m.receiveShadow, ro: m.renderOrder, small: !!m.userData.small, sp: g.boundingSphere };
  if (m.isInstancedMesh) { m.computeBoundingSphere(); o.im = keep(m.instanceMatrix.array); o.n = m.count; o.sp2 = m.boundingSphere; } const s = (q) => ({ x: q.center.x, y: q.center.y, z: q.center.z, r: q.radius }); o.sp = s(o.sp); if (o.sp2) o.sp2 = s(o.sp2); return o;
};
onmessage = async ({ data: { id, base, low } }) => {
  try {
    buf.length = 0; const [D, NET, wb, mini] = await Promise.all([fetch(base + 'block.json').then((r) => { if (!r.ok) throw new Error('block ' + id); return r.json(); }), fetch(base + '../net.json').then((r) => r.json()), fetch(base + 'walk.png').then((r) => r.blob()).then((b) => createImageBitmap(b)), fetch(base + 'mini.webp').then((r) => r.blob()).then((b) => createImageBitmap(b))]);
    const c = new OffscreenCanvas(wb.width, wb.height).getContext('2d', { willReadFrequently: true }); c.drawImage(wb, 0, 0); const px = c.getImageData(0, 0, wb.width, wb.height).data, g = keep(new Uint8Array(wb.width * wb.height)); for (let i = 0; i < g.length; i++) { const v = px[i * 4]; g[i] = v > 220 ? 4 : v > 150 ? 3 : v > 90 ? 2 : v > 30 ? 1 : 0; }
    D.seg = NET; const list = [], scene = { add: (...m) => list.push(...m) }, M = materials({}), gr = createGround(scene, D, M, {}, low, 1); createCity(scene, D, [], M, low, 1); iconic(id, scene, M);
    const meshes = list.filter((m) => m.isMesh && m.material.name !== 'signal').map(pack).filter(Boolean); if (meshes.some((m) => !m.mat)) throw new Error('material without a name');
    postMessage({ id, meshes, heads: gr.heads, walk: { g, W: wb.width, H: wb.height }, mini, D: { b: D.b, deck: D.deck, stairs: D.stairs, lifts: D.lifts, trees: D.trees, pn: D.pn, pe: D.pe, bush: D.bush, HB: D.HB } }, [...buf, mini]);
  } catch (e) { postMessage({ id, err: String(e.message || e) }); }
};
