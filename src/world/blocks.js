/* Brings the blocks of the Strip in as the player comes near and lets them go behind him. One worker builds, the page adds at most about a megabyte a frame. */
import * as THREE from 'three';
import { makeWalk } from './ground.js';
/* trees of the map that would stand in a lane are left out */
export const clearTrees = (t, lane) => { const o = []; for (let i = 0; i < t.length; i += 4) if (!lane(t[i], t[i + 1], 0.25)) o.push(t[i], t[i + 1], t[i + 2], t[i + 3]); return o; };
export function createBlocks(scene, W, S, base, low, ver) {
  const names = {}, B = Object.fromEntries(Object.entries(S.blocks).map(([k, b], i) => [k, { id: k, i: i + 1, x0: b[0], x1: b[1], z0: b[2], z1: b[3], on: 0, got: [], q: [] }])), NEAR = low ? 260 : 400, FAR = NEAR + 260; let wk = null, busy = null, up = [], drop = [], small = [], mid = [], jobs = [], hold = 0, fresh = [];
  scene.traverse((o) => { if (o.isMesh && o.material.name) names[o.material.name] = o.material; });
  const dist = (b, x, z) => Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1)), v3 = (s) => new THREE.Sphere(new THREE.Vector3(s.x, s.y, s.z), s.r);
  const free = (a) => a.onUpload(function () { this.array = null; });
  const make = (m) => { const g = new THREE.BufferGeometry(); let n = 0; for (const k in m.A) { const [a, s, nm, hf] = m.A[k]; g.setAttribute(k, free(hf ? new THREE.Float16BufferAttribute(a, s) : new THREE.BufferAttribute(a, s, nm))); n += a.byteLength; } if (m.ix) { g.setIndex(free(new THREE.BufferAttribute(m.ix, 1))); n += m.ix.byteLength; } g.boundingSphere = v3(m.sp); const mat = names[m.mat]; if (!mat) { console.error('no material ' + m.mat); return null; } let q; if (m.im) { q = new THREE.InstancedMesh(g, mat, 0); q.instanceMatrix = new THREE.InstancedBufferAttribute(m.im, 16); q.count = m.n; q.boundingSphere = v3(m.sp2); n += m.im.byteLength; } else q = new THREE.Mesh(g, mat); q.castShadow = m.cast; q.receiveShadow = m.rec; q.renderOrder = m.ro; q.matrixAutoUpdate = false; q.userData = { small: m.small, n, kd: m.kd }; return q; };
  let cars = {}; const worker = () => (wk ||= Object.assign(new Worker(base + 'worker.js?v=' + ver), { onmessage: ({ data }) => { if (data.car) { const f = cars[data.car]; delete cars[data.car]; f?.(data.g); } else got(data); }, onerror: (e) => { console.error('worker', e.message); if (busy) busy.on = 3; busy = null; for (const k in cars) cars[k](null); cars = {}; } }));
  const start = (b) => { busy = b; b.on = 1; worker().postMessage({ id: b.id, base: new URL(base + 'map/' + b.id + '/', location.href).href, low }); };
  const got = (d) => { const b = B[d.id]; busy = null; if (d.err) { console.error(d.err); b.on = 0; b.wait = performance.now() + 15000; return; } b.D = d.D; if (W.lane) b.D.trees = clearTrees(b.D.trees, W.lane); b.mini = d.mini; b.heads = d.heads; b.walk = makeWalk(d.D, d.walk.g, d.walk.W, d.walk.H); up = d.meshes.sort((a, c) => (a.small ? 1 : 0) - (c.small ? 1 : 0)).map((m) => [b, m]); };
  /* the last steps of a new block, one a frame, so none of them can be felt; its far silhouette goes when all is there */
  const done = (b) => { jobs = [() => W.walk.add(b.walk), () => W.things?.add(b.id, b.got, b.D), () => W.pool?.add(b.id, b.D), () => W.flora.add(b.id, b.D.trees), () => { b.bush = W.flora.bush(b.D.bush); if (b.bush) { b.bush.frustumCulled = false; fresh.push(b.bush); scene.add(b.bush); b.got.push(b.bush); W.hide.push(b.bush); } }, () => { b.sig = W.ground.addHeads(b.heads); b.got.push(b.sig.m); }, () => { if (!b.graph) { W.crowd.addGraph(b.D); b.graph = 1; } }, () => { (W.city.sil[b.i] || []).forEach((m) => { m.visible = false; }); b.on = 2; }]; };
  const off = (b) => { b.on = 0; (W.city.sil[b.i] || []).forEach((m) => { m.visible = true; }); W.walk.remove(b.walk); W.things?.remove(b.id); W.pool?.remove(b.id); W.flora.remove(b.id); W.ground.dropHeads(b.sig); const s = new Set(b.got); W.hide = W.hide.filter((m) => !s.has(m)); small = small.filter((m) => !s.has(m)); mid = mid.filter((m) => !s.has(m)); drop.push(...b.got); b.got = []; b.mini?.close?.(); b.mini = b.D = b.walk = b.heads = null; };
  let lx = 1e9, lz = 1e9;
  return {
    B, get busy() { return !!busy || up.length > 0 || jobs.length > 0; }, get left() { return drop.length; }, get heavy() { return up.length > 0 || jobs.length > 0; }, loaded: () => Object.values(B).filter((b) => b.on === 2),
    /* the finest body of a car is made over there too */
    car(k, f) { cars[k] = f; worker().postMessage({ car: k }); },
    addSmall(l) { small.push(...l); },
    /* called every frame: a little work each time */
    update(x, z, all) {
      /* a new piece is drawn once even when it is out of sight: that is when its data really travels to the graphics chip, a little each frame, not all at once at the first glance */
      if (!all && fresh.length) { for (const m of fresh) m.frustumCulled = true; fresh = []; }
      if (hold && !all) return; /* a jump is on: the page still knows only the old place */
      let n = 0; if (all) while (jobs.length) jobs.shift()(); else if (jobs.length) { jobs.shift()(); return; }
      while (up.length && (all || n < 0.12e6)) { const [b, d] = up.shift(), q = make(d); if (q) { q.frustumCulled = false; fresh.push(q); scene.add(q); b.got.push(q); if (q.userData.small) small.push(q); else if (d.mat === 'hedge' || d.mat === 'stone') mid.push(q); if (d.mat !== 'facade') W.hide.push(q); n += q.userData.n; } if (!up.length) done(b); }
      if (all) while (jobs.length) jobs.shift()();
      if (!n && drop.length) { const m = drop.shift(); scene.remove(m); m.geometry.dispose(); m.dispose?.(); }
      if (!busy && !up.length && !jobs.length) { let best = null; for (const b of Object.values(B)) { const d = dist(b, x, z); if (b.on === 0 && d < NEAR && !(b.wait > performance.now()) && (!best || d < best.d)) best = { b, d }; else if (b.on === 2 && d > FAR) { off(b); break; } } if (best) start(best.b); }
      if (Math.hypot(x - lx, z - lz) > 10 || n) { lx = x; lz = z; for (const m of small) { const s = m.boundingSphere || m.geometry.boundingSphere; if (!s) continue; const d = Math.hypot(s.center.x - x, s.center.z - z) - s.radius; m.visible = d < (low ? 260 : 420); m.userData.cast ??= m.castShadow; m.castShadow = m.userData.cast && d < 55; /* the shadow of a bollard is nothing from afar */ } for (const m of mid) { /* a hedge is one metre high: half a kilometre away nobody sees it */ const s = m.boundingSphere || m.geometry.boundingSphere; if (s) m.visible = Math.hypot(s.center.x - x, s.center.z - z) - s.radius < (low ? 320 : 480); } }
    },
    /* waits until everything around a place is there: for the first start and for jumps */
    async ready(x, z) { hold++; try { for (let i = 0; i < 3000; i++) { this.update(x, z, true); if (!this.busy && !Object.values(B).some((b) => b.on === 0 && dist(b, x, z) < NEAR && !(b.wait > performance.now()))) return; await new Promise((r) => setTimeout(r, 20)); } } finally { hold--; } }
  };
}
