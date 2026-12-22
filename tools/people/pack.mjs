/* parts of bake.py -> map/people.bin: two levels of detail that share one vertex table for all eight adults. node tools/people/pack.mjs <work dir> */
import { readFileSync as rd, writeFileSync as wr } from 'node:fs';
import { MeshoptSimplifier as S } from 'meshoptimizer';
await S.ready; const D = process.argv[2], J = JSON.parse(rd(D + '/people.json')), V = 8;
const HI = { head: 1500, arm: 260, hand: 620, leg: 300, shirt: 900, sleeve: 300, shorts: 380, trousers: 620, skirt: 400, shoe: 520, eye: 160, hair_short: 420, hair_crop: 300, hair_cap: 420, hair_long: 460, hair_bob: 400, hair_tail: 300, cap: 220, sunhat: 260, shades: 34, phone: 12, pack: 160, purse: 12 };
const LO = { head: 130, arm: 40, hand: 44, leg: 44, shirt: 130, sleeve: 48, shorts: 56, trousers: 96, skirt: 70, shoe: 56, eye: 0, hair_short: 60, hair_crop: 40, hair_cap: 56, hair_long: 60, hair_bob: 56, hair_tail: 36, cap: 50, sunhat: 60, shades: 0, phone: 0, pack: 44, purse: 12 };
const out = { hi: null, lo: null, joints: J.joints, face: J.face }, bufs = []; let off = 0;
const put = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), pad = (4 - b.length % 4) % 4, o = off; bufs.push(b, Buffer.alloc(pad)); off += b.length + pad; return [o, a.length]; };
for (const [lod, T] of [['hi', HI], ['lo', LO]]) {
  const P = [], N = [], U = [], W = [], A = [], M = [], I = []; let base = 0;
  for (const p of J.parts) {
    if (!T[p.name]) continue; const b = rd(`${D}/${p.name}.bin`), f = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), n = p.n; let o = 0; const g = (k) => { const a = f.subarray(o, o + k); o += k; return a; };
    const pos = g(V * n * 3), nor = g(V * n * 3), uv = g(2 * n), w = g(8 * n), ao = g(n), ex = g(n), slot = g(n), tri = new Uint32Array(g(p.t * 3)); const ref = new Float32Array(n * 3), at = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) { ref[i * 3 + c] = (pos[i * 3 + c] + pos[(4 * n + i) * 3 + c]) / 2; at[i * 6 + c] = nor[i * 3 + c]; at[i * 6 + 3 + c] = nor[(4 * n + i) * 3 + c]; }
      if (p.name === 'head') { const e = J.eye, k = 1 + 1.6 * Math.exp(-((ref[i * 3 + 1] - e[1] + 0.03) ** 2 / 0.0032 + ref[i * 3] ** 2 / 0.0028)) * (ref[i * 3 + 2] > 0.1 ? 1 : 0); for (let c = 0; c < 6; c++) at[i * 6 + c] *= k; } }
    let ind = tri; if (p.t > T[p.name]) ind = S.simplifyWithAttributes(tri, ref, 3, at, 6, lod === 'hi' ? [0.35, 0.35, 0.35, 0.35, 0.35, 0.35] : [0.2, 0.2, 0.2, 0.2, 0.2, 0.2], null, T[p.name] * 3, 1, p.name === 'eye' ? [] : [])[0];
    if (ind.length / 3 > T[p.name] * 1.35) ind = S.simplifySloppy ? S.simplify(ind, ref, 3, T[p.name] * 3, 1, ['Prune'])[0] : ind;
    const map = new Map(); for (const i of ind) { if (!map.has(i)) map.set(i, map.size); I.push(base + map.get(i)); } const ids = [...map.keys()];
    for (let v = 0; v < V; v++) { P[v] ||= []; N[v] ||= []; for (const i of ids) for (let c = 0; c < 3; c++) { P[v].push(Math.round(pos[(v * n + i) * 3 + c] * 16000)); N[v].push(Math.round(nor[(v * n + i) * 3 + c] * 127)); } }
    for (const i of ids) { U.push(uv[i * 2], uv[i * 2 + 1]); for (let c = 0; c < 8; c++) W.push(Math.round(w[i * 8 + c] * 127)); A.push(Math.round(ao[i] * 255), Math.round(ex[i] * 255)); M.push(p.feat, slot[i]); } base += ids.length; console.log(lod, p.name, ids.length, ind.length / 3);
  }
  out[lod] = { n: base, t: I.length / 3, pos: put(new Int16Array(P.flat())), nor: put(new Int8Array(N.flat())), w: put(new Int8Array(W)), a: put(new Uint8Array(A)), m: put(new Uint8Array(M)), i: put(new Uint16Array(I)) }; if (lod === 'hi') out[lod].uv = put(new Float32Array(U)); console.log(lod, 'total', base, I.length / 3);
}
const h = Buffer.from(JSON.stringify(out)), pad = (4 - (h.length + 4) % 4) % 4, H = Buffer.concat([Buffer.from(new Uint32Array([h.length + pad]).buffer), h, Buffer.alloc(pad, 32)]); wr(new URL('../../map/people.bin', import.meta.url), Buffer.concat([H, ...bufs])); console.log('KB', (H.length + off) / 1024 | 0);
