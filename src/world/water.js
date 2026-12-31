/* The lake and its fountains. Every nozzle stands where it stands on the real map; the choreography is our own. */
import * as THREE from 'three';
import { G, rng, flat, clamp, mix, ss } from './common.js';
export function ripple(n = 256) {
  const r = rng(91), H = new Float32Array(n * n), W = []; for (let i = 0; i < 40; i++) { const a = i * 2.4 + r() * 0.5, f = 4 + Math.pow(r(), 1.3) * 22, x = Math.round(Math.cos(a) * f), y = Math.round(Math.sin(a) * f); if (x || y) W.push([x, y, Math.round(r() * n), 1 / Math.pow(Math.hypot(x, y), 1.25)]); }
  const S = Float32Array.from({ length: n }, (_, i) => Math.sin(i / n * 6.283185)); for (const [x, y, o, a] of W) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) H[j * n + i] += S[(((i * x + j * y + o) % n) + n) % n] * a;
  const d = new Uint8Array(n * n * 4), w = (i) => (i + n) % n; let rm = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) rm += (H[j * n + w(i + 1)] - H[j * n + w(i - 1)]) ** 2; const k = 30 / Math.sqrt(rm / n / n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = (j * n + i) * 4, dx = (H[j * n + w(i + 1)] - H[j * n + w(i - 1)]) * k, dy = (H[w(j + 1) * n + i] - H[w(j - 1) * n + i]) * k; d[q] = clamp(128 - dx, 0, 255); d[q + 1] = clamp(128 - dy, 0, 255); d[q + 2] = 250; d[q + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
export function createLake(scene, D, T, sky, LY) {
  const U = { tR: { value: T.rip }, tM: { value: null }, uMir: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uTop: sky.U.uTop, uHor: sky.U.uHor, uSunC: sky.U.uSunColor, uSun: sky.U.uSun, uSunD: G.uSunD, uNight: G.uNight, uT: G.uT, uShow: G.uShow, uLM: G.uLM, uB: G.uB, fogC: { value: scene.fog.color } };
  const m = new THREE.Mesh(flat(D.lake, LY), new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 p; uniform sampler2D tR,tM,uLM; uniform float uMir,uSun,uNight,uT,uShow; uniform vec2 uRes; uniform vec4 uB; uniform vec3 uTop,uHor,uSunC,uSunD,fogC;
    void main(){ vec3 V=cameraPosition-p; float d=length(V); V/=d; float far=1.-smoothstep(120.,520.,d); vec2 r=(texture2D(tR,p.xz*.071+uT*vec2(.013,.009)).xy-.502)+(texture2D(tR,mat2(.8,.6,-.6,.8)*p.xz*.19-uT*vec2(.017,.012)).xy-.502)*.8+(texture2D(tR,p.zx*.52+uT*.03).xy-.502)*.6*(1.-smoothstep(12.,60.,d)); r*=mix(.12,.26,uShow)*mix(.35,1.,far); vec3 n=normalize(vec3(r.x,1.,r.y));
      float F=.03+.97*pow(1.-max(dot(n,V),0.),5.); F=min(F*1.15,.82); vec3 deep=mix(vec3(.018,.085,.092),vec3(.024,.120,.132),pow(max(V.y,0.),.7)); vec3 li=uSunC*uSun*.34*max(uSunD.y,.1)+uTop*.55; vec3 c=deep*li*1.6*clamp(1.+(r.x+r.y*.6)*mix(3.2,.6,smoothstep(8.,70.,d)),.45,1.9); vec2 u=(p.xz-uB.xy)*uB.zw; vec3 gl=texture2D(uLM,vec2(u.x,1.-u.y)).rgb; c+=vec3(.03,.10,.11)*uNight*(.35+uShow*1.2);
      vec3 R=reflect(-V,n); vec3 rf=mix(uHor,uTop,pow(smoothstep(0.,.6,abs(R.y)),.65)); rf*=mix(vec3(.46,.52,.58),vec3(1.),uMir); if(uMir>.01){ vec2 q=gl_FragCoord.xy/uRes; q.y=1.-q.y; vec4 k=texture2D(tM,clamp(q+n.xz*vec2(.10,.22)*(1.+18./(d+10.)),.002,.998)); rf=mix(rf,k.rgb,k.a*uMir); } c=mix(c,rf*vec3(.94,.97,1.),F);
      vec3 Hh=normalize(uSunD+V); c+=uSunC*uSun*pow(max(dot(n,Hh),0.),900.)*3.; float f=1.-exp(-pow(d*.00018,2.)); gl_FragColor=vec4(mix(c,fogC,f),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); m.matrixAutoUpdate = false; scene.add(m);
  /* asks the graphics chip whether any pixel of the lake was really seen; the answer comes a few frames later, without waiting */
  let qu = null, busy = false; const eye = { seen: true, t: 0 }; m.renderOrder = 70;
  m.onBeforeRender = (R) => { const gl = R.getContext(); if (busy && gl.getQueryParameter(qu, gl.QUERY_RESULT_AVAILABLE)) { if (gl.getQueryParameter(qu, gl.QUERY_RESULT)) eye.t = G.uT.value; eye.seen = G.uT.value - eye.t < 0.6; busy = false; } if (busy) return; qu ||= gl.createQuery(); gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE, qu); eye.open = true; };
  m.onAfterRender = (R) => { if (!eye.open) return; const gl = R.getContext(); gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE); eye.open = false; busy = true; };

  /* nozzles sorted into the long arc, two big rings and two small rings */
  const J = D.jets.map(([x, z]) => ({ x, z })), C = [[-112.4, 38.7], [-89.2, -13.1], [-82.4, 89.4]];
  const g = J.map((j) => { const d = C.map(([x, z]) => Math.hypot(j.x - x, j.z - z)), A = C.map(([x, z]) => Math.atan2(j.z - z, j.x - x) / 6.2832 + 0.5); return d[1] < 11.5 ? [3, A[1]] : d[2] < 11.5 ? [4, A[2]] : Math.abs(d[0] - 28.1) < 1.3 ? [1, A[0]] : Math.abs(d[0] - 19.6) < 1.3 ? [2, A[0]] : [0, (j.z + 62) / 240]; });
  const N = J.length, SEG = 16, base = [], bi = []; for (let i = 0; i <= SEG; i++) base.push(-1, i / SEG, 0, 1, i / SEG, 0); for (let i = 0; i < SEG; i++) { const a = i * 2; bi.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  const ig = new THREE.InstancedBufferGeometry(); ig.setAttribute('position', new THREE.Float32BufferAttribute(base, 3)); ig.setIndex(bi); const aP = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3), aH = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); aH.setUsage(THREE.DynamicDrawUsage); J.forEach((j, i) => aP.setXYZ(i, j.x, LY, j.z)); ig.setAttribute('aP', aP); ig.setAttribute('aH', aH); ig.instanceCount = N;
  const JU = { uT: G.uT, uNight: G.uNight, uSunC: sky.U.uSunColor, uSun: sky.U.uSun, uTop: sky.U.uTop, uHor: sky.U.uHor, uSunD: G.uSunD, fogC: { value: scene.fog.color }, uTint: { value: new THREE.Color(1, 0.86, 0.66) } };
  const jm = new THREE.Mesh(ig, new THREE.ShaderMaterial({ uniforms: JU, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: `attribute vec3 aP; attribute vec4 aH; varying vec2 u; varying float h,sd,ds; void main(){ float t=position.y; h=aH.x; sd=fract(aP.x*.137+aP.z*.311); vec3 w=aP; w.y+=h*(1.6*t-.6*t*t)*1.0; w.xz+=aH.yz*h*t*t; vec3 up=normalize(vec3(aH.y*2.*t,1.6-1.2*t,aH.z*2.*t)+vec3(0.,.01,0.)); vec3 V=normalize(cameraPosition-w); vec3 s=normalize(cross(up,V)); float wd=(.16+h*.0035)+t*t*(.35+h*.030); w+=s*position.x*wd; u=vec2(position.x,t); ds=length(cameraPosition-w); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(h<.15) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: `varying vec2 u; varying float h,sd,ds; uniform float uT,uNight,uSun; uniform vec3 uSunC,uTop,uHor,uTint,fogC; float hh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
      void main(){ float t=u.y, sp=uT*(6.+h*.10); float core=1.-smoothstep(.15,1.,abs(u.x)); if(core*(1.-smoothstep(.72,1.17,t))<.03) discard; float a=n(vec2(u.x*3.+sd*50.,t*h*.42-sp*.55)), b=ds>90.?a:n(vec2(u.x*7.+sd*90.,t*h*1.1-sp)); float br=mix(1.,smoothstep(.22,.72,a*.6+b*.5),smoothstep(.05,.5,t)); float al=core*br*(1.-smoothstep(.72,1.,t+(a-.5)*.35))*mix(.95,.62,t); vec3 day=(uSunC*uSun*.24+uTop*.45+uHor*.32); vec3 nt=uTint*(2.3*exp(-t*2.1)+.42); vec3 c=mix(day,nt,uNight)*(.72+.45*b); al*=clamp(ds*.2-.2,0.,1.); gl_FragColor=vec4(mix(c,fogC,1.-exp(-pow(ds*.00018,2.))),al*.86);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); jm.frustumCulled = false; jm.renderOrder = 6; scene.add(jm);
  /* mist that drifts off the tall jets */
  const MN = 46, /* few and denser: 150 large soft discs over each other were the dearest thing in the whole show */ mp = new Float32Array(MN * 3), me = new Float32Array(MN), rr = rng(2); for (let i = 0; i < MN; i++) { const j = J[(rr() * N) | 0]; mp.set([j.x, LY, j.z], i * 3); me[i] = rr(); } const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(mp, 3)); mg.setAttribute('e', new THREE.BufferAttribute(me, 1)); const MU = { ...JU, uP: { value: 0 }, uS: { value: 600 } };
  const mist = new THREE.Points(mg, new THREE.ShaderMaterial({ uniforms: MU, transparent: true, depthWrite: false, vertexShader: 'attribute float e; uniform float uT,uP,uS; varying float a; void main(){ float t=fract(uT*.055+e); vec3 w=position; w.y+=3.+uP*30.*(1.-t)*fract(e*7.3); w.x+=t*26.*(fract(e*13.7)-.3); w.z+=t*16.*(fract(e*5.1)-.5); a=smoothstep(0.,.15,t)*(1.-t)*uP; vec4 q=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(150.,uS*(7.+t*15.)/-q.z); }', fragmentShader: `varying float a; uniform float uNight,uSun; uniform vec3 uTint,uHor,uSunC; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(mix(uHor*.8+uSunC*uSun*.12,uTint*.4,uNight),(1.-smoothstep(0.,.5,d))*a*.2);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); mist.frustumCulled = false; mist.renderOrder = 7; scene.add(mist);
  const cur = new Float32Array(N), TI = [new THREE.Color(1, 0.84, 0.6), new THREE.Color(1, 0.62, 0.8), new THREE.Color(0.62, 0.8, 1), new THREE.Color(1, 0.95, 0.88)];
  return {
    mesh: m, eye, U, jets: jm, mist, MU,
    /* the jets of one moment, for the handover from the film of the landing */ save: () => Array.from(aH.array, (v) => Math.round(v * 100) / 100), load(a, s, beat) { if (a.length !== aH.array.length) return; JU.uTint.value.copy(TI[Math.floor(s / beat / 16) % 4]); G.uShow.value = MU.uP.value = clamp(Math.max(...a) / 30); aH.array.set(a); for (let i = 0; i < N; i++) cur[i] = a[i * 4]; },
    /* s: seconds into the show or -1; beat length in seconds comes from the music */
    update(dt, s, beat, level) {
      const on = s >= 0, b = s / beat, bar = b / 4, sec = Math.floor(bar / 4) % 8, ph = b % 1, hit = Math.exp(-ph * 3.2), slow = Math.sin(b * 0.7854); let mx = 0;
      for (let i = 0; i < N; i++) { const [k, u] = g[i], S = Math.sin; let h = 0, lx = 0, lz = 0; if (on) {
          const A = k === 0;
          if (sec === 0) h = A ? 6 + 5 * S(u * 9 - b * 1.2) + 3 : k === 1 ? 7 + 4 * S(u * 12.57 + b) : 3 + 3 * hit;
          else if (sec === 1) { h = A ? 13 + 11 * S(u * 6.28 * 2 - b * 1.57) : k === 1 ? 14 + 8 * S(u * 25.1 - b * 1.57) : 9 * hit + 4; if (A) lx = 0.28 * S(b * 0.785 + u * 5); }
          else if (sec === 2) { const q = (u - bar * 0.5) % 1; h = A ? 34 * Math.exp(-Math.pow(((q + 1) % 1 - 0.5) * 7, 2)) + 5 : k === 2 ? 26 * hit + 6 : 12 + 5 * slow; }
          else if (sec === 3) { const a = u * 6.283 * (k ? 1 : 0); h = 17 + 6 * slow; if (k) { lx = Math.cos(a - Math.PI) * 0.42 * slow; lz = Math.sin(a - Math.PI) * 0.42 * slow; } else lx = 0.34 * S(b * 0.785 + u * 9.4); }
          else if (sec === 4) h = A ? (((i + Math.floor(b)) % 3) === 0 ? 46 * hit + 4 : 7) : k > 2 ? 38 * hit : 15 + 9 * S(u * 12.57 - b * 3.14);
          else if (sec === 5) { h = A ? 24 + 14 * S(u * 12.57 + b * 1.57) : 20 + 16 * S(u * 6.283 * 3 + b * 1.57); lx = 0.2 * slow; }
          else if (sec === 6) { const v = Math.floor(b) % 4; h = (v === 0 ? A : v === 1 ? k === 1 : v === 2 ? k === 2 : k > 2) ? 64 * Math.exp(-ph * 1.7) + 6 : 6; }
          else h = (A ? 74 : k === 2 ? 96 : 58) * (0.35 + 0.65 * hit) + 6 * S(u * 30 + b);
          h = Math.max(0, h) * level; } else h = k === 3 || k === 4 ? 0.9 + 0.3 * S(G.uT.value + u * 6) : 0;
        const c = cur[i]; cur[i] = h > c ? Math.min(h, c + (14 + h * 2.4) * dt) : Math.max(h, c - (10 + c * 1.15) * dt); mx = Math.max(mx, cur[i]); aH.array[i * 4] = cur[i]; aH.array[i * 4 + 1] += (lx - aH.array[i * 4 + 1]) * Math.min(1, dt * 3); aH.array[i * 4 + 2] += (lz - aH.array[i * 4 + 2]) * Math.min(1, dt * 3); }
      aH.needsUpdate = true; G.uShow.value += (clamp(mx / 30) - G.uShow.value) * Math.min(1, dt * 1.5); MU.uP.value = clamp(mx / 60); mist.visible = MU.uP.value > 0.03; JU.uTint.value.lerp(TI[on ? Math.floor(bar / 4) % 4 : 0], Math.min(1, dt)); return mx;
    }
  };
}
