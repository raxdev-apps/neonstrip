/* Optional finish for strong devices: HDR buffer, soft bloom from sun, foam and lamps, film grade.
   And the mirror image of the village for calm water. */
import * as THREE from 'three';

const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const VS = 'varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const pass = (fs, U) => { const s = new THREE.Scene(), m = new THREE.Mesh(tri, new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false })); m.frustumCulled = false; s.add(m); return { s, U, m }; };

/* the light picture is kept in 32 bits a pixel instead of 64: half the traffic between chip and memory, a grain finer than one step of the screen hides the coarser steps */
const HDR = (renderer, wide) => !wide && renderer.getContext().getExtension('EXT_color_buffer_float') ? { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat } : { type: THREE.HalfFloatType };
export function createPost(renderer, wide = 0, samples = 4) {
  const o = { ...HDR(renderer, wide), depthBuffer: false }, main = new THREE.WebGLRenderTarget(4, 4, { ...HDR(renderer, wide), samples }), lv = [0, 1, 2, 3, 4, 5].map(() => new THREE.WebGLRenderTarget(4, 4, o));
  const down = pass(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float first; uniform vec2 sc; /* what is bright is found sample by sample and only then averaged: a thin line of light then glows the same wherever it falls between the points, before that its glow blinked as one drove towards it */
    vec3 S(vec2 p){ vec3 c=texture2D(t,p).rgb; if(first>.5){ if(!(c.r+c.g+c.b<1e4)) c=vec3(0.); c=min(c,vec3(4.)); float b=max(c.r,max(c.g,c.b)); c*=smoothstep(.9,2.4,b); } return c; }
    void main(){ vec2 v=u*sc,mx=sc-px*.5; vec3 c=vec3(0.); if(first>.5){ for(int i=-1;i<2;i++) for(int j=-1;j<2;j++) c+=S(clamp(v+vec2(i,j)*px*2.,vec2(0.),mx))*float((2-abs(i))*(2-abs(j)))*.0625; } else { c=S(min(v,mx))*.25; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=S(min(v+o*px*1.1,mx))*.1875; } } gl_FragColor=vec4(c,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() }, sc: { value: new THREE.Vector2(1, 1) }, first: { value: 0 } });
  const up = pass(`varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px).rgb*.25; } gl_FragColor=vec4(c,.7); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
  up.m.material.blending = THREE.CustomBlending; up.m.material.blendSrc = THREE.SrcAlphaFactor; up.m.material.blendDst = THREE.OneFactor; up.m.material.transparent = true;
  const fin = pass(`varying vec2 u; uniform sampler2D t,b; uniform float bl,sh; uniform vec2 sc,mx,tx; uniform vec4 go;
    vec3 T(vec2 p){ vec3 k=texture2D(t,min(p,mx)).rgb; return k/(1.+max(k.r,max(k.g,k.b))); }
    void main(){ vec2 p=u*sc; vec3 c;
    if(sh>0.){ /* a smaller picture is drawn up to full size with its edges brought back: each point moves away from its neighbours, but never past the lightest or darkest of them */
      vec3 o=T(p),n=T(p-vec2(0.,tx.y)),s=T(p+vec2(0.,tx.y)),w=T(p-vec2(tx.x,0.)),e=T(p+vec2(tx.x,0.)); vec3 lo=min(o,min(min(n,s),min(w,e))),hi=max(o,max(max(n,s),max(w,e))); c=clamp(o+(o-(n+s+w+e)*.25)*sh,lo,hi); c/=max(1.-max(c.r,max(c.g,c.b)),.002); }
    else c=texture2D(t,min(p,mx)).rgb;
    if(go.w>.001){ /* speed: what flies past at the edges is drawn out away from the point the car drives to; the car itself and the road ahead stay sharp */
      vec2 r=u-go.xy; float q=length(r*vec2(go.z,1.)),k=go.w*smoothstep(.20,.62,q)*smoothstep(.46,.20,r.y); if(k>.002){ float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec3 a=vec3(0.); for(int i=0;i<7;i++){ vec2 e=(go.xy+r*(1.-k*(float(i)+j)/7.))*sc; a+=T(clamp(e,vec2(0.),mx)); } a/=7.; a/=max(1.-max(a.r,max(a.g,a.b)),.002); c=mix(c,a,smoothstep(.002,.02,k)); } }
    c+=texture2D(b,u).rgb*bl; vec2 q=u-.5; c*=1.-dot(q,q)*.34; gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); gl_FragColor.rgb+=(g-.5)*(1.6/255.);
    }`, { t: { value: main.texture }, b: { value: lv[0].texture }, bl: { value: 0.2 }, go: { value: new THREE.Vector4(0.5, 0.5, 1, 0) }, sh: { value: 0 }, tx: { value: new THREE.Vector2(1, 1) }, sc: { value: new THREE.Vector2(1, 1) }, mx: { value: new THREE.Vector2(1, 1) } }); const one = new THREE.Vector2(1, 1); let W = 0, H = 0;
  return { fin, main, free() { main.dispose(); lv.forEach((q) => q.dispose()); },
    /* another resolution is only a smaller corner of the same surface, so nothing has to be made anew */
    size(w, h, k = 1) { if (w !== W || h !== H) { W = w; H = h; main.setSize(w, h); lv.forEach((r, i) => r.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2)))); } const x = Math.max(2, Math.round(w * k)), y = Math.max(2, Math.round(h * k)); main.viewport.set(0, 0, x, y); /* the whole surface is cleared, also the unused part: a phone chip that clears only a corner first has to fetch the old picture back from memory */ main.scissorTest = false; fin.U.sc.value.set(x / w, y / h); fin.U.sh.value = Math.min(1.2, Math.max(0, 1 - k) * 9); fin.U.tx.value.set(0.8 / w, 0.8 / h); fin.U.mx.value.set((x - 0.5) / w, (y - 0.5) / h); },
    render(scene, c) {
      renderer.setRenderTarget(main); renderer.render(scene, c); const ac = renderer.autoClear; let src = main;
      for (let i = 0; i < lv.length; i++) { down.U.t.value = src.texture; down.U.px.value.set(1 / src.width, 1 / src.height); down.U.first.value = i ? 0 : 1; down.U.sc.value.copy(i ? one : fin.U.sc.value); renderer.setRenderTarget(lv[i]); renderer.render(down.s, cam); src = lv[i]; }
      renderer.autoClear = false; for (let i = lv.length - 1; i > 0; i--) { up.U.t.value = lv[i].texture; up.U.px.value.set(1 / lv[i].width, 1 / lv[i].height); renderer.setRenderTarget(lv[i - 1]); renderer.render(up.s, cam); }
      renderer.autoClear = ac; renderer.setRenderTarget(null); renderer.render(fin.s, cam);
    }
  };
}

export function createMirror(renderer) {
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }), mc = new THREE.PerspectiveCamera(), clip = new THREE.Vector4(), q = new THREE.Vector4(), pl = new THREE.Plane(), N = new THREE.Vector3(0, 1, 0), O = new THREE.Vector3(0, -0.93, 0), LY = -0.95, look = new THREE.Vector3(), t = new THREE.Vector3(), clear = new THREE.Color();
  return {
    rt, size(w, h) { const x = Math.max(2, w * 0.4 | 0), y = Math.max(2, h * 0.4 | 0); if (rt.width !== x || rt.height !== y) rt.setSize(x, y); },
    render(scene, c, hide) {
      mc.position.copy(c.position); mc.position.y = 2 * LY - c.position.y; c.getWorldDirection(look); t.copy(c.position).add(look); t.y = 2 * LY - t.y; mc.up.set(0, 1, 0); mc.near = c.near; mc.far = c.far; mc.fov = c.fov; mc.aspect = c.aspect; mc.lookAt(t); mc.updateMatrixWorld(); mc.projectionMatrix.copy(c.projectionMatrix); mc.matrixWorldInverse.copy(mc.matrixWorld).invert();
      pl.setFromNormalAndCoplanarPoint(N, O).applyMatrix4(mc.matrixWorldInverse); clip.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const p = mc.projectionMatrix.elements;   // cut everything below the surface
      q.set((Math.sign(clip.x) + p[8]) / p[0], (Math.sign(clip.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]); clip.multiplyScalar(2 / clip.dot(q)); p[2] = clip.x; p[6] = clip.y; p[10] = clip.z + 1; p[14] = clip.w; mc.projectionMatrixInverse.copy(mc.projectionMatrix).invert();
      const vis = hide.map((m) => m.visible); hide.forEach((m) => { m.visible = false; }); renderer.getClearColor(clear); const al = renderer.getClearAlpha(); renderer.setClearColor(0x000000, 0);
      renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, mc); renderer.setRenderTarget(null); renderer.setClearColor(clear, al); hide.forEach((m, i) => { m.visible = vis[i]; });
    }
  };
}
