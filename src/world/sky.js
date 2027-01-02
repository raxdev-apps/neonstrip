/* Desert sky, the ring of mountains and the light of the hour. */
import * as THREE from 'three';
import { G, mix, ss, clamp, rng } from './common.js';
/* hour: sun rgb, strength, top, horizon, ground bounce, fog, night, exposure */
import { SU } from '../street.js';
const K = [
  [0, 0x8fa6ff, 0.16, 0x03060f, 0x1d1c2c, 0x1a1518, 0x15151f, 1, 1.12], [5.4, 0x8fa6ff, 0.16, 0x0b1230, 0x59344e, 0x1c1722, 0x33253c, 0.95, 1.1], [6.4, 0xffa06a, 1.0, 0x3d5f9c, 0xffb287, 0x6a5148, 0xd59a86, 0.45, 1.04], [7.6, 0xffcf9c, 2.5, 0x3f7fc6, 0xf3cfae, 0x8d7560, 0xd9bda6, 0.04, 0.98],
  [11, 0xfff1da, 3.7, 0x2f78c8, 0xb9d3e6, 0xa28c72, 0xbccbd4, 0, 0.92], [15, 0xffeccd, 3.6, 0x3079c6, 0xc3d4dd, 0xa28a6e, 0xc4ccd0, 0, 0.92], [16.6, 0xffc98a, 3.2, 0x3b79bd, 0xf0cda2, 0x9a7a5a, 0xdcbd9c, 0.05, 0.98], [17.7, 0xff9a52, 2.5, 0x4a6fae, 0xffa968, 0x80604c, 0xe0a078, 0.34, 1.04], [18.5, 0xff6d4a, 0.7, 0x2c3f7e, 0xf0785c, 0x4a3843, 0x8e5a66, 0.78, 1.1], [19.4, 0x8fa6ff, 0.16, 0x0a1130, 0x533652, 0x201a22, 0x2a2238, 1, 1.12], [21, 0x8fa6ff, 0.16, 0x03060f, 0x1d1c2c, 0x1a1518, 0x15151f, 1, 1.12], [24, 0x8fa6ff, 0.16, 0x03060f, 0x1d1c2c, 0x1a1518, 0x15151f, 1, 1.12]
];
export function createSky(scene, renderer, low) {
  const U = { uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSunDir: G.uSunD, uSunColor: { value: new THREE.Color() }, uSun: { value: 1 }, uStars: { value: 0 }, uTime: G.uT, uNight: G.uNight, uCl: { value: 0.35 } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 d; uniform vec3 uTop,uHor,uSunDir,uSunColor; uniform float uSun,uStars,uTime,uNight,uCl;
      float h21(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); } float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(uHor,uTop,pow(smoothstep(-.02,.62,y),.62)); float s=max(dot(v,uSunDir),0.); c+=uSunColor*uSun*(pow(s,4.)*.05+pow(s,28.)*.13); 
        if(uStars>.01&&y>.05){ vec2 g=v.xz/(y+.35)*150.; float r=h21(floor(g)); c+=vec3(.8,.9,1.)*uStars*step(.9955,r)*(1.-smoothstep(.05,.36,length(fract(g)-.5)))*(r-.995)*90.*smoothstep(.1,.5,y); }
        if(y>.01){ vec2 q=v.xz/(y+.16); q=vec2(q.x*.55+q.y*.2,q.y*1.9-q.x*.5)*.8+uTime*.0012; float n=fbm(q),m=smoothstep(.62-uCl*.35,.98,n+.16)*smoothstep(.01,.2,y); float li=clamp((n-fbm(q+uSunDir.xz*.2))*3.+.6,0.,1.); vec3 cc=mix(uHor*.72,mix(vec3(1.02),uSunColor*1.25,.45)*max(.03,min(1.,uSun*.42)),li)+uSunColor*uSun*pow(s,8.)*.25; c=mix(c,cc,m*.62*(1.-uNight*.75)); }
        c+=uSunColor*(smoothstep(.99965,.9998,s)*uSun*14.+pow(s,900.)*uSun*2.); /* the glow of the city over the roofs */ c+=(vec3(.58,.34,.30)*exp(-y*10.)*.17+vec3(.17,.08,.34)*exp(-y*3.6)*.10)*uNight; gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), mat); mesh.frustumCulled = false; mesh.renderOrder = 90; /* last: only the pixels nothing else covers */ mesh.matrixAutoUpdate = false; scene.add(mesh);
  /* mountains: Spring range west, Sunrise and Frenchman east */
  const r = rng(4), ph = Array.from({ length: 9 }, () => r() * 6.28), pos = [], uv = [], idx = [], N = 360; const H = (a) => { const w = Math.max(0, Math.cos(a - Math.PI)), e = Math.max(0, Math.cos(a - 0.15)); let h = 0.22 + w * 1.15 + Math.pow(e, 3) * 0.7, k = 1; for (let i = 0; i < 9; i++) { h += Math.abs(Math.sin(a * (3 + i * 4.7) + ph[i])) * 0.34 / k * (0.35 + w + e * 0.7); k *= 1.45; } return h * 330; };
  for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, R = 8200, h = H(a % (Math.PI * 2)); pos.push(Math.cos(a) * R, -60, Math.sin(a) * R, Math.cos(a) * R * 1.05, h, Math.sin(a) * R * 1.05); uv.push(a * 20, 0, a * 20, 1); if (i < N) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); } }
  const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); mg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); mg.setIndex(idx);
  const mm = new THREE.ShaderMaterial({ uniforms: { uHor: U.uHor, uTop: U.uTop, uS: U.uSunColor, uN: G.uNight, uSun: U.uSun, uSunDir: U.uSunDir }, side: THREE.DoubleSide, vertexShader: 'varying vec2 u; varying vec3 p; void main(){ u=uv; p=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 u; varying vec3 p; uniform vec3 uHor,uTop,uS,uSunDir; uniform float uN,uSun; float h(vec2 q){ return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5); } float n(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ float g=n(vec2(u.x*2.2+u.y*3.,u.y*2.))*.5+n(vec2(u.x*6.-u.y*7.,u.y*5.))*.35+n(u*vec2(19.,12.))*.15; float lit=max(0.,.35+.65*dot(normalize(vec3(-p.x,900.,-p.z)),uSunDir)); vec3 rock=mix(vec3(.20,.13,.11),vec3(.46,.32,.25),g)*(uS*uSun*.42*lit+uTop*.35); vec3 c=mix(rock,mix(uHor,uTop,.22)*.92,.60); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }); const mt = new THREE.Mesh(mg, mm); mt.frustumCulled = false; mt.matrixAutoUpdate = false; mt.renderOrder = 80; scene.add(mt);
  const sun = new THREE.DirectionalLight(0xffffff, 3), hemi = new THREE.HemisphereLight(0xffffff, 0x886644, 1); sun.castShadow = true; const S = sun.shadow; S.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); const ext = low ? 95 : 115; Object.assign(S.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 20, far: 900 }); S.bias = -0.0008; S.normalBias = 0.2; scene.add(sun, sun.target, hemi); scene.fog = new THREE.FogExp2(0xffffff, 0.00018);
  const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(), em = new THREE.Mesh(mesh.geometry, mat), gr = new THREE.Mesh(new THREE.CircleGeometry(1, 24).rotateX(-Math.PI / 2).translate(0, -0.08, 0), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); em.frustumCulled = false; em.renderOrder = -1; es.add(em, gr); /* neon seen in glass at night */
  const nb = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.22, 24, 1, true).translate(0, 0.05, 0), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { n: G.uNight }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; uniform float n; void main(){ float k=floor(u.x*34.); float r=fract(sin(k*12.9)*43758.); vec3 c=.5+.5*cos(6.28*(r+vec3(0.,.33,.67))); gl_FragColor=vec4(mix(c,vec3(1.,.7,.4),.55)*1.5*step(.35,r)*step(u.y,.3+.7*r),n*.8); }' })); es.add(nb);
  let env = null, last = -9; const a = new THREE.Color(), b = new THREE.Color(), col = (o, i, h0, h1, t) => o.setHex(h0[i]).lerp(b.setHex(h1[i]), t);
  return {
    sun, hemi, U, mesh, S,
    set(h, force) {
      h = ((h % 24) + 24) % 24; let i = 0; while (K[i + 1][0] <= h) i++; const p = K[i], q = K[i + 1], t = (h - p[0]) / (q[0] - p[0]); col(U.uTop.value, 3, p, q, t); col(U.uHor.value, 4, p, q, t); col(hemi.groundColor, 5, p, q, t); col(scene.fog.color, 6, p, q, t); col(U.uSunColor.value, 1, p, q, t); const pw = mix(p[2], q[2], t); U.uSun.value = pw; G.uNight.value = ss(0, 1, mix(p[7], q[7], t)); U.uStars.value = ss(0.7, 1, G.uNight.value);
      const day = h > 5.9 && h < 18.75, an = day ? (h - 5.9) / 12.85 : ((h - 18.75 + 24) % 24) / 11.15, el = Math.sin(an * Math.PI) * (day ? 0.98 : 0.8), az = Math.PI * an; G.uSunD.value.set(Math.cos(az) * 1, Math.max(0.085, el * 0.92), 0.42 + 0.25 * Math.sin(az)).normalize();   // rises east, sets west, southern noon
      sun.color.copy(U.uSunColor.value); sun.intensity = pw * 1.05; hemi.color.copy(U.uTop.value).lerp(U.uHor.value, 0.45); const n = G.uNight.value; hemi.intensity = mix(1.0, 1.25, n); hemi.groundColor.multiplyScalar(1); renderer.toneMappingExposure = mix(p[8], q[8], t); G.uSunC.value.copy(U.uSunColor.value).multiplyScalar(pw); { const c = U.uSunColor.value; SU.uRday.value.set(c.r * pw / 3.65 + 0.06, c.g * pw / 3.2 + 0.06, c.b * pw / 2.55 + 0.07); }
      if (force || Math.abs(h - last) > 0.3) { last = h; gr.material.color.copy(hemi.groundColor).multiplyScalar(0.55); const c = U.uCl.value; const rt = pm.fromScene(es, 0.02, 0.1, 10, { size: 64 }); if (env) env.dispose(); env = rt; scene.environment = rt.texture; scene.environmentIntensity = 0.62; U.uCl.value = c; }
    },
    follow(p, look) { const c = this._c || (this._c = new THREE.Vector3()); const st = ext * 2 / S.mapSize.x * 8; c.set(Math.round((p.x + look.x * ext * 0.45) / st) * st, 0, Math.round((p.z + look.z * ext * 0.45) / st) * st); sun.target.position.copy(c); sun.position.copy(c).addScaledVector(G.uSunD.value, 430); sun.target.updateMatrixWorld(); }
  };
}
