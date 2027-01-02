/* The film stock of the game: after the light is brought to the range of the screen it is graded like a film from this city, deep blue green in the dark, warm in the light, richer where colours are pale.
   It sits in the tone mapping itself, so every quality and every room gets the same look. Import before anything is drawn. */
import * as THREE from 'three';
const C = THREE.ShaderChunk, K = 'tonemapping_pars_fragment', was = 'vec3 CustomToneMapping( vec3 color ) { return color; }';
if (!C[K].includes(was)) console.warn('film: tone mapping hook not found');
C[K] = C[K].replace(was, `vec3 CustomToneMapping( vec3 color ) { vec3 p=sqrt(ACESFilmicToneMapping(color)); float l=dot(p,vec3(.30,.59,.11));
  p=mix(p,p*p*(3.-2.*p),.24*smoothstep(.10,.45,l)); float s=max(p.r,max(p.g,p.b))-min(p.r,min(p.g,p.b)); p=mix(vec3(l),p,1.+.30*(1.-s)*smoothstep(.02,.20,s));
  float d=1.-l; p+=vec3(-.010,.006,.026)*d*d*smoothstep(0.,.06,l+.03); p*=mix(vec3(1.),vec3(1.03,1.,.95),smoothstep(.35,.95,l)); p=clamp(p,0.,1.); return p*p; }`);
export const FILM = THREE.CustomToneMapping;
