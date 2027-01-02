(()=>{var xa=1;var va=3,qs=0,so=1,pn=2;var ya=1;var _a=100;var ba=204,Ma=205;var Dr=0,Or=1,zr=2,xs=3,kr=4,Br=5,Hr=6,Gr=7,ro=0,wa=1,Sa=2;var oo=1,ao=2,lo=3,co=4,ho=5,fo=6,uo=7;var po=300,Ea=301,mo=302;var Ta=306,vs=1e3,mi=1001,Vr=1002,Wr=1003;var Xs=1006;var Aa=1008;var Ni=1009;var Cn=1015;var Pn=1023;var Ra=1028;var _i=2300,ys=2301,ps=2302,qr=2303,Xr=2400,Yr=2401,Kr=2402;var Ca=0;var Ys="",we="srgb",Zr="srgb-linear",Jr="linear",ms="srgb";var gs=7680;var Pa=519;var Ia=35044;var gi=2e3,$r=2001;function X0(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Y0(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function jr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var Xo={},_s=null;function La(o){let t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Xt(...o){o=La(o);let t="THREE."+o.shift();if(_s)_s("warn",t,...o);else{let e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function Gt(...o){o=La(o);let t="THREE."+o.shift();if(_s)_s("error",t,...o);else{let e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function Jn(...o){let t=o.join(" ");t in Xo||(Xo[t]=!0,Xt(...o))}var K0={[Dr]:Or,[zr]:Hr,[kr]:Gr,[xs]:Br,[Or]:Dr,[Hr]:zr,[Gr]:kr,[Br]:xs},on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},he=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bu=Math.PI/180,Z0=180/Math.PI;function ei(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(he[o&255]+he[o>>8&255]+he[o>>16&255]+he[o>>24&255]+"-"+he[t&255]+he[t>>8&255]+"-"+he[t>>16&15|64]+he[t>>24&255]+"-"+he[e&63|128]+he[e>>8&255]+"-"+he[e>>16&255]+he[e>>24&255]+he[n&255]+he[n>>8&255]+he[n>>16&255]+he[n>>24&255]).toLowerCase()}function Rt(o,t,e){return Math.max(t,Math.min(e,o))}function J0(o,t){return(o%t+t)%t}function ur(o,t,e){return(1-e)*o+e*t}function li(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ve(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var yo=class yo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Rt(this.x,t.x,e.x),this.y=Rt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Rt(this.x,t,e),this.y=Rt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Rt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yo.prototype.isVector2=!0;var rt=yo,ne=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let c=n[i+0],l=n[i+1],f=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],g=s[r+3];if(h!==g||c!==u||l!==d||f!==p){let v=c*u+l*d+f*p+h*g;v<0&&(u=-u,d=-d,p=-p,g=-g,v=-v);let R=1-a;if(v<.9995){let M=Math.acos(v),x=Math.sin(M);R=Math.sin(R*M)/x,a=Math.sin(a*M)/x,c=c*R+u*a,l=l*R+d*a,f=f*R+p*a,h=h*R+g*a}else{c=c*R+u*a,l=l*R+d*a,f=f*R+p*a,h=h*R+g*a;let M=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=M,l*=M,f*=M,h*=M}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],c=n[i+1],l=n[i+2],f=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return t[e]=a*p+f*h+c*d-l*u,t[e+1]=c*p+f*u+l*h-a*d,t[e+2]=l*p+f*d+a*u-c*h,t[e+3]=f*p-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(i/2),h=a(s/2),u=c(n/2),d=c(i/2),p=c(s/2);switch(r){case"XYZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"YZX":this._x=u*f*h+l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h-u*d*p;break;case"XZY":this._x=u*f*h-l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h+u*d*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Rt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+r*a+i*l-s*c,this._y=i*f+r*c+s*a-n*l,this._z=s*f+r*l+n*c-i*a,this._w=r*f-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,r=-r,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_o=class _o{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),f=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+c*l+r*h-a*f,this.y=n+c*f+a*l-s*h,this.z=i+c*h+s*f-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Rt(this.x,t.x,e.x),this.y=Rt(this.y,t.y,e.y),this.z=Rt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Rt(this.x,t,e),this.y=Rt(this.y,t,e),this.z=Rt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dr.copy(this).projectOnVector(t),this.sub(dr)}reflect(t){return this.sub(dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Rt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_o.prototype.isVector3=!0;var k=_o,dr=new k,Yo=new ne,bo=class bo{constructor(t,e,n,i,s,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l)}set(t,e,n,i,s,r,a,c,l){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],g=i[0],v=i[3],R=i[6],M=i[1],x=i[4],m=i[7],w=i[2],A=i[5],b=i[8];return s[0]=r*g+a*M+c*w,s[3]=r*v+a*x+c*A,s[6]=r*R+a*m+c*b,s[1]=l*g+f*M+h*w,s[4]=l*v+f*x+h*A,s[7]=l*R+f*m+h*b,s[2]=u*g+d*M+p*w,s[5]=u*v+d*x+p*A,s[8]=u*R+d*m+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*r*f-e*a*l-n*s*f+n*a*c+i*s*l-i*r*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*r-a*l,u=a*c-f*s,d=l*s-r*c,p=e*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=h*g,t[1]=(i*l-f*n)*g,t[2]=(a*n-i*r)*g,t[3]=u*g,t[4]=(f*e-i*c)*g,t[5]=(i*s-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pr.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pr.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bo.prototype.isMatrix3=!0;var At=bo,pr=new At,Ko=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zo=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $0(){let o={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ms&&(i.r=Je(i.r),i.g=Je(i.g),i.b=Je(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ms&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ys?Jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Jn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Jn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Zr]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:Ko,fromXYZ:Zo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:ms,toXYZ:Ko,fromXYZ:Zo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),o}var Ie=$0();function Je(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function $n(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var zn,bs=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zn===void 0&&(zn=jr("canvas")),zn.width=t.width,zn.height=t.height;let i=zn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=zn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Je(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Je(e[n]/255)*255):e[n]=Je(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},j0=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(mr(i[r].image)):s.push(mr(i[r]))}else s=mr(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function mr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?bs.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Q0=0,gr=new k,wn=class o extends on{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=mi,i=mi,s=Xs,r=Aa,a=Pn,c=Ni,l=o.DEFAULT_ANISOTROPY,f=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ei(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gr).x}get height(){return this.source.getSize(gr).y}get depth(){return this.source.getSize(gr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==po)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=po;wn.DEFAULT_ANISOTROPY=1;var Mo=class Mo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],p=c[9],g=c[2],v=c[6],R=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(p-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(p+v)<.1&&Math.abs(l+d+R-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,m=(d+1)/2,w=(R+1)/2,A=(f+u)/4,b=(h+g)/4,E=(p+v)/4;return x>m&&x>w?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=A/n,s=b/n):m>w?m<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(m),n=A/i,s=E/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=b/s,i=E/s),this.set(n,i,s,e),this}let M=Math.sqrt((v-p)*(v-p)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(v-p)/M,this.y=(h-g)/M,this.z=(u-f)/M,this.w=Math.acos((l+d+R-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Rt(this.x,t.x,e.x),this.y=Rt(this.y,t.y,e.y),this.z=Rt(this.z,t.z,e.z),this.w=Rt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Rt(this.x,t,e),this.y=Rt(this.y,t,e),this.z=Rt(this.z,t,e),this.w=Rt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mo.prototype.isVector4=!0;var Le=Mo;var Ws=class Ws{constructor(t,e,n,i,s,r,a,c,l,f,h,u,d,p,g,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l,f,h,u,d,p,g,v)}set(t,e,n,i,s,r,a,c,l,f,h,u,d,p,g,v){let R=this.elements;return R[0]=t,R[4]=e,R[8]=n,R[12]=i,R[1]=s,R[5]=r,R[9]=a,R[13]=c,R[2]=l,R[6]=f,R[10]=h,R[14]=u,R[3]=d,R[7]=p,R[11]=g,R[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ws().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/kn.setFromMatrixColumn(t,0).length(),s=1/kn.setFromMatrixColumn(t,1).length(),r=1/kn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),f=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*f,d=r*h,p=a*f,g=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=u-g*l,e[9]=-a*c,e[2]=g-u*l,e[6]=p+d*l,e[10]=r*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,p=l*f,g=l*h;e[0]=u+g*a,e[4]=p*a-d,e[8]=r*l,e[1]=r*h,e[5]=r*f,e[9]=-a,e[2]=d*a-p,e[6]=g+u*a,e[10]=r*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,p=l*f,g=l*h;e[0]=u-g*a,e[4]=-r*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*f,e[9]=g-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){let u=r*f,d=r*h,p=a*f,g=a*h;e[0]=c*f,e[4]=p*l-d,e[8]=u*l+g,e[1]=c*h,e[5]=g*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){let u=r*c,d=r*l,p=a*c,g=a*l;e[0]=c*f,e[4]=g-u*h,e[8]=p*h+d,e[1]=h,e[5]=r*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+p,e[10]=u-g*h}else if(t.order==="XZY"){let u=r*c,d=r*l,p=a*c,g=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+g,e[5]=r*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*f,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tl,t,el)}lookAt(t,e,n){let i=this.elements;return be.subVectors(t,e),be.lengthSq()===0&&(be.z=1),be.normalize(),tn.crossVectors(n,be),tn.lengthSq()===0&&(Math.abs(n.z)===1?be.x+=1e-4:be.z+=1e-4,be.normalize(),tn.crossVectors(n,be)),tn.normalize(),Zi.crossVectors(be,tn),i[0]=tn.x,i[4]=Zi.x,i[8]=be.x,i[1]=tn.y,i[5]=Zi.y,i[9]=be.y,i[2]=tn.z,i[6]=Zi.z,i[10]=be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],g=n[6],v=n[10],R=n[14],M=n[3],x=n[7],m=n[11],w=n[15],A=i[0],b=i[4],E=i[8],S=i[12],U=i[1],C=i[5],y=i[9],N=i[13],O=i[2],_=i[6],T=i[10],P=i[14],F=i[3],L=i[7],D=i[11],G=i[15];return s[0]=r*A+a*U+c*O+l*F,s[4]=r*b+a*C+c*_+l*L,s[8]=r*E+a*y+c*T+l*D,s[12]=r*S+a*N+c*P+l*G,s[1]=f*A+h*U+u*O+d*F,s[5]=f*b+h*C+u*_+d*L,s[9]=f*E+h*y+u*T+d*D,s[13]=f*S+h*N+u*P+d*G,s[2]=p*A+g*U+v*O+R*F,s[6]=p*b+g*C+v*_+R*L,s[10]=p*E+g*y+v*T+R*D,s[14]=p*S+g*N+v*P+R*G,s[3]=M*A+x*U+m*O+w*F,s[7]=M*b+x*C+m*_+w*L,s[11]=M*E+x*y+m*T+w*D,s[15]=M*S+x*N+m*P+w*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],g=t[7],v=t[11],R=t[15],M=c*d-l*u,x=a*d-l*h,m=a*u-c*h,w=r*d-l*f,A=r*u-c*f,b=r*h-a*f;return e*(g*M-v*x+R*m)-n*(p*M-v*w+R*A)+i*(p*x-g*w+R*b)-s*(p*m-g*A+v*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],c=t[2],l=t[6],f=t[10];return e*(r*f-a*l)-n*(s*f-a*c)+i*(s*l-r*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],g=t[13],v=t[14],R=t[15],M=e*a-n*r,x=e*c-i*r,m=e*l-s*r,w=n*c-i*a,A=n*l-s*a,b=i*l-s*c,E=f*g-h*p,S=f*v-u*p,U=f*R-d*p,C=h*v-u*g,y=h*R-d*g,N=u*R-d*v,O=M*N-x*y+m*C+w*U-A*S+b*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/O;return t[0]=(a*N-c*y+l*C)*_,t[1]=(i*y-n*N-s*C)*_,t[2]=(g*b-v*A+R*w)*_,t[3]=(u*A-h*b-d*w)*_,t[4]=(c*U-r*N-l*S)*_,t[5]=(e*N-i*U+s*S)*_,t[6]=(v*m-p*b-R*x)*_,t[7]=(f*b-u*m+d*x)*_,t[8]=(r*y-a*U+l*E)*_,t[9]=(n*U-e*y-s*E)*_,t[10]=(p*A-g*m+R*M)*_,t[11]=(h*m-f*A-d*M)*_,t[12]=(a*S-r*C-c*E)*_,t[13]=(e*C-n*S+i*E)*_,t[14]=(g*x-p*w-v*M)*_,t[15]=(f*w-h*x+u*M)*_,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,l=s*r,f=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,f*a+n,f*c-i*r,0,l*c-i*a,f*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,f=r+r,h=a+a,u=s*l,d=s*f,p=s*h,g=r*f,v=r*h,R=a*h,M=c*l,x=c*f,m=c*h,w=n.x,A=n.y,b=n.z;return i[0]=(1-(g+R))*w,i[1]=(d+m)*w,i[2]=(p-x)*w,i[3]=0,i[4]=(d-m)*A,i[5]=(1-(u+R))*A,i[6]=(v+M)*A,i[7]=0,i[8]=(p+x)*b,i[9]=(v-M)*b,i[10]=(1-(u+g))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=kn.set(i[0],i[1],i[2]).length(),a=kn.set(i[4],i[5],i[6]).length(),c=kn.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Ue.copy(this);let l=1/r,f=1/a,h=1/c;return Ue.elements[0]*=l,Ue.elements[1]*=l,Ue.elements[2]*=l,Ue.elements[4]*=f,Ue.elements[5]*=f,Ue.elements[6]*=f,Ue.elements[8]*=h,Ue.elements[9]*=h,Ue.elements[10]*=h,e.setFromRotationMatrix(Ue),n.x=r,n.y=a,n.z=c,this}makePerspective(t,e,n,i,s,r,a=gi,c=!1){let l=this.elements,f=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,g;if(c)p=s/(r-s),g=r*s/(r-s);else if(a===gi)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===$r)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=gi,c=!1){let l=this.elements,f=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,g;if(c)p=1/(r-s),g=r/(r-s);else if(a===gi)p=-2/(r-s),g=-(r+s)/(r-s);else if(a===$r)p=-1/(r-s),g=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ws.prototype.isMatrix4=!0;var Ft=Ws,kn=new k,Ue=new Ft,tl=new k(0,0,0),el=new k(1,1,1),tn=new k,Zi=new k,be=new k,Jo=new Ft,$o=new ne,$e=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],f=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Rt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $o.setFromEuler(this),this.setFromQuaternion($o,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nl=0,jo=new k,Bn=new ne,Ve=new Ft,Ji=new k,ci=new k,il=new k,sl=new ne,Qo=new k(1,0,0),ta=new k(0,1,0),ea=new k(0,0,1),na={type:"added"},rl={type:"removed"},Hn={type:"childadded",child:null},xr={type:"childremoved",child:null},an=class o extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nl++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new k,e=new $e,n=new ne,i=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new At}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bn.setFromAxisAngle(t,e),this.quaternion.multiply(Bn),this}rotateOnWorldAxis(t,e){return Bn.setFromAxisAngle(t,e),this.quaternion.premultiply(Bn),this}rotateX(t){return this.rotateOnAxis(Qo,t)}rotateY(t){return this.rotateOnAxis(ta,t)}rotateZ(t){return this.rotateOnAxis(ea,t)}translateOnAxis(t,e){return jo.copy(t).applyQuaternion(this.quaternion),this.position.add(jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qo,t)}translateY(t){return this.translateOnAxis(ta,t)}translateZ(t){return this.translateOnAxis(ea,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ve.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ji.copy(t):Ji.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ve.lookAt(ci,Ji,this.up):Ve.lookAt(Ji,ci,this.up),this.quaternion.setFromRotationMatrix(Ve),i&&(Ve.extractRotation(i.matrixWorld),Bn.setFromRotationMatrix(Ve),this.quaternion.premultiply(Bn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(na),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rl),xr.child=t,this.dispatchEvent(xr),xr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ve.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ve.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ve),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(na),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,t,il),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,sl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=r(t.geometries),c=r(t.materials),l=r(t.textures),f=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new k(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Na={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},en={h:0,s:0,l:0},$i={h:0,s:0,l:0};function vr(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ie.workingColorSpace){if(t=J0(t,1),e=Rt(e,0,1),n=Rt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=vr(r,s,t+1/3),this.g=vr(r,s,t),this.b=vr(r,s,t-1/3)}return Ie.colorSpaceToWorking(this,i),this}setStyle(t,e=we){function n(s){s!==void 0&&parseFloat(s)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=Na[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Je(t.r),this.g=Je(t.g),this.b=Je(t.b),this}copyLinearToSRGB(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Ie.workingToColorSpace(fe.copy(this),t),Math.round(Rt(fe.r*255,0,255))*65536+Math.round(Rt(fe.g*255,0,255))*256+Math.round(Rt(fe.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(fe.copy(this),e);let n=fe.r,i=fe.g,s=fe.b,r=Math.max(n,i,s),a=Math.min(n,i,s),c,l,f=(a+r)/2;if(a===r)c=0,l=0;else{let h=r-a;switch(l=f<=.5?h/(r+a):h/(2-r-a),r){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(fe.copy(this),e),t.r=fe.r,t.g=fe.g,t.b=fe.b,t}getStyle(t=we){Ie.workingToColorSpace(fe.copy(this),t);let e=fe.r,n=fe.g,i=fe.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(en),this.setHSL(en.h+t,en.s+e,en.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(en),t.getHSL($i);let n=ur(en.h,$i.h,e),i=ur(en.s,$i.s,e),s=ur(en.l,$i.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fe=new Pt;Pt.NAMES=Na;var De=new k,We=new k,yr=new k,qe=new k,Gn=new k,Vn=new k,ia=new k,_r=new k,br=new k,Mr=new k,wr=new Le,Sr=new Le,Er=new Le,rn=class o{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),De.subVectors(t,e),i.cross(De);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){De.subVectors(i,e),We.subVectors(n,e),yr.subVectors(t,e);let r=De.dot(De),a=De.dot(We),c=De.dot(yr),l=We.dot(We),f=We.dot(yr),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*c-a*f)*u,p=(r*f-a*c)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qe)===null?!1:qe.x>=0&&qe.y>=0&&qe.x+qe.y<=1}static getInterpolation(t,e,n,i,s,r,a,c){return this.getBarycoord(t,e,n,i,qe)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qe.x),c.addScaledVector(r,qe.y),c.addScaledVector(a,qe.z),c)}static getInterpolatedAttribute(t,e,n,i,s,r){return wr.setScalar(0),Sr.setScalar(0),Er.setScalar(0),wr.fromBufferAttribute(t,e),Sr.fromBufferAttribute(t,n),Er.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(wr,s.x),r.addScaledVector(Sr,s.y),r.addScaledVector(Er,s.z),r}static isFrontFacing(t,e,n,i){return De.subVectors(n,e),We.subVectors(t,e),De.cross(We).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return De.subVectors(this.c,this.b),We.subVectors(this.a,this.b),De.cross(We).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;Gn.subVectors(i,n),Vn.subVectors(s,n),_r.subVectors(t,n);let c=Gn.dot(_r),l=Vn.dot(_r);if(c<=0&&l<=0)return e.copy(n);br.subVectors(t,i);let f=Gn.dot(br),h=Vn.dot(br);if(f>=0&&h<=f)return e.copy(i);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return r=c/(c-f),e.copy(n).addScaledVector(Gn,r);Mr.subVectors(t,s);let d=Gn.dot(Mr),p=Vn.dot(Mr);if(p>=0&&d<=p)return e.copy(s);let g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Vn,a);let v=f*p-d*h;if(v<=0&&h-f>=0&&d-p>=0)return ia.subVectors(s,i),a=(h-f)/(h-f+(d-p)),e.copy(i).addScaledVector(ia,a);let R=1/(v+g+u);return r=g*R,a=u*R,e.copy(n).addScaledVector(Gn,r).addScaledVector(Vn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Be=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Oe):Oe.fromBufferAttribute(s,r),Oe.applyMatrix4(t.matrixWorld),this.expandByPoint(Oe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ji.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ji.copy(n.boundingBox)),ji.applyMatrix4(t.matrixWorld),this.union(ji)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oe),Oe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hi),Qi.subVectors(this.max,hi),Wn.subVectors(t.a,hi),qn.subVectors(t.b,hi),Xn.subVectors(t.c,hi),nn.subVectors(qn,Wn),sn.subVectors(Xn,qn),_n.subVectors(Wn,Xn);let e=[0,-nn.z,nn.y,0,-sn.z,sn.y,0,-_n.z,_n.y,nn.z,0,-nn.x,sn.z,0,-sn.x,_n.z,0,-_n.x,-nn.y,nn.x,0,-sn.y,sn.x,0,-_n.y,_n.x,0];return!Tr(e,Wn,qn,Xn,Qi)||(e=[1,0,0,0,1,0,0,0,1],!Tr(e,Wn,qn,Xn,Qi))?!1:(ts.crossVectors(nn,sn),e=[ts.x,ts.y,ts.z],Tr(e,Wn,qn,Xn,Qi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xe=[new k,new k,new k,new k,new k,new k,new k,new k],Oe=new k,ji=new Be,Wn=new k,qn=new k,Xn=new k,nn=new k,sn=new k,_n=new k,hi=new k,Qi=new k,ts=new k,bn=new k;function Tr(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){bn.fromArray(o,s);let a=i.x*Math.abs(bn.x)+i.y*Math.abs(bn.y)+i.z*Math.abs(bn.z),c=t.dot(bn),l=e.dot(bn),f=n.dot(bn);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Ke=ol();function ol(){let o=new ArrayBuffer(4),t=new Float32Array(o),e=new Uint32Array(o),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,s[c]=l|f}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:a}}function al(o){Math.abs(o)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),o=Rt(o,-65504,65504),Ke.floatView[0]=o;let t=Ke.uint32View[0],e=t>>23&511;return Ke.baseTable[e]+((t&8388607)>>Ke.shiftTable[e])}function ll(o){let t=o>>10;return Ke.uint32View[0]=Ke.mantissaTable[Ke.offsetTable[t]+(o&1023)]+Ke.exponentTable[t],Ke.floatView[0]}var bi=class{static toHalfFloat(t){return al(t)}static fromHalfFloat(t){return ll(t)}},Kt=new k,es=new rt,cl=0,jt=class extends on{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cl++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)es.fromBufferAttribute(this,e),es.applyMatrix3(t),this.setXY(e,es.x,es.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix3(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix4(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kt.fromBufferAttribute(this,e),Kt.applyNormalMatrix(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kt.fromBufferAttribute(this,e),Kt.transformDirection(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ss=class extends jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var wt=class extends jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},hl=new Be,fi=new k,Ar=new k,Sn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hl.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fi.subVectors(t,this.center);let e=fi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fi.copy(t.center).add(Ar)),this.expandByPoint(fi.copy(t.center).sub(Ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fl=0,Pe=new Ft,Rr=new an,Yn=new k,Me=new Be,ui=new Be,ee=new k,Ht=class o extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fl++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(X0(t)?Es:Ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new At().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pe.makeRotationFromQuaternion(t),this.applyMatrix4(Pe),this}rotateX(t){return Pe.makeRotationX(t),this.applyMatrix4(Pe),this}rotateY(t){return Pe.makeRotationY(t),this.applyMatrix4(Pe),this}rotateZ(t){return Pe.makeRotationZ(t),this.applyMatrix4(Pe),this}translate(t,e,n){return Pe.makeTranslation(t,e,n),this.applyMatrix4(Pe),this}scale(t,e,n){return Pe.makeScale(t,e,n),this.applyMatrix4(Pe),this}lookAt(t){return Rr.lookAt(t),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Be);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Me.setFromBufferAttribute(s),this.morphTargetsRelative?(ee.addVectors(this.boundingBox.min,Me.min),this.boundingBox.expandByPoint(ee),ee.addVectors(this.boundingBox.max,Me.max),this.boundingBox.expandByPoint(ee)):(this.boundingBox.expandByPoint(Me.min),this.boundingBox.expandByPoint(Me.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Me.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];ui.setFromBufferAttribute(a),this.morphTargetsRelative?(ee.addVectors(Me.min,ui.min),Me.expandByPoint(ee),ee.addVectors(Me.max,ui.max),Me.expandByPoint(ee)):(Me.expandByPoint(ui.min),Me.expandByPoint(ui.max))}Me.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)ee.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ee));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)ee.fromBufferAttribute(a,l),c&&(Yn.fromBufferAttribute(t,l),ee.add(Yn)),i=Math.max(i,n.distanceToSquared(ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new k,c[E]=new k;let l=new k,f=new k,h=new k,u=new rt,d=new rt,p=new rt,g=new k,v=new k;function R(E,S,U){l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),h.fromBufferAttribute(n,U),u.fromBufferAttribute(s,E),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,U),f.sub(l),h.sub(l),d.sub(u),p.sub(u);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(g.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(C),v.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(C),a[E].add(g),a[S].add(g),a[U].add(g),c[E].add(v),c[S].add(v),c[U].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,S=M.length;E<S;++E){let U=M[E],C=U.start,y=U.count;for(let N=C,O=C+y;N<O;N+=3)R(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new k,m=new k,w=new k,A=new k;function b(E){w.fromBufferAttribute(i,E),A.copy(w);let S=a[E];x.copy(S),x.sub(w.multiplyScalar(w.dot(S))).normalize(),m.crossVectors(A,S);let C=m.dot(c[E])<0?-1:1;r.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,S=M.length;E<S;++E){let U=M[E],C=U.start,y=U.count;for(let N=C,O=C+y;N<O;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new k,s=new k,r=new k,a=new k,c=new k,l=new k,f=new k,h=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),v=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),a.add(f),c.add(f),l.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ee.fromBufferAttribute(t,e),ee.normalize(),t.setXYZ(e,ee.x,ee.y,ee.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,p=0;for(let g=0,v=c.length;g<v;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*f;for(let R=0;R<f;R++)u[p++]=l[d++]}return new jt(u,f,h)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(i[c]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let f=i[l];this.setAttribute(l,f.clone(e))}let s=t.morphAttributes;for(let l in s){let f=[],h=s[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,f=r.length;l<f;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cr=new k,ul=new k,dl=new At,Ts=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cr.subVectors(n,e).cross(ul.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Cr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dl.getNormalMatrix(t),i=this.coplanarPoint(Cr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pl=0,Mi=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pl++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=ya,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Ma,this.blendEquation=_a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let c=s[a];delete c.metadata,r.push(c)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ts().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ye=new k,Pr=new k,ns=new k,is=new k,As=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ye)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ye.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ye.copy(this.origin).addScaledVector(this.direction,e),Ye.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Pr.copy(t).add(e).multiplyScalar(.5),ns.copy(e).sub(t).normalize(),is.copy(this.origin).sub(Pr);let s=t.distanceTo(e)*.5,r=-this.direction.dot(ns),a=is.dot(this.direction),c=-is.dot(ns),l=is.lengthSq(),f=Math.abs(1-r*r),h,u,d,p;if(f>0)if(h=r*c-a,u=r*a-c,p=s*f,h>=0)if(u>=-p)if(u<=p){let g=1/f;h*=g,u*=g,d=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+u*(u+2*c)+l);else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Pr).addScaledVector(ns,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ye.subVectors(t.center,this.origin);let n=Ye.dot(this.direction),i=Ye.dot(Ye)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),f>=0?(s=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(s=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ye)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,g=e.y-r.y,v=e.z-r.z,R=n.x-r.x,M=n.y-r.y,x=n.z-r.z,m=Math.abs(c),w=Math.abs(l),A=Math.abs(f),b,E,S,U,C,y,N,O,_,T,P,F;if(m>=w&&m>=A?(S=c,y=h,_=p,F=R,c>=0?(b=l,E=f,U=u,C=d,N=g,O=v,T=M,P=x):(b=f,E=l,U=d,C=u,N=v,O=g,T=x,P=M)):w>=A?(S=l,y=u,_=g,F=M,l>=0?(b=f,E=c,U=d,C=h,N=v,O=p,T=x,P=R):(b=c,E=f,U=h,C=d,N=p,O=v,T=R,P=x)):(S=f,y=d,_=v,F=x,f>=0?(b=c,E=l,U=h,C=u,N=p,O=g,T=R,P=M):(b=l,E=c,U=u,C=h,N=g,O=p,T=M,P=R)),S===0)return null;let L=b/S,D=E/S,G=1/S,I=U-L*y,B=C-D*y,z=N-L*_,V=O-D*_,W=T-L*F,Z=P-D*F,Y=W*V-Z*z,et=I*Z-B*W,Q=z*B-V*I;if(i){if(Y<0||et<0||Q<0)return null}else if((Y<0||et<0||Q<0)&&(Y>0||et>0||Q>0))return null;let lt=Y+et+Q;if(lt===0)return null;let ht=G*(Y*y+et*_+Q*F);return(lt>0?ht<0:ht>0)?null:this.at(ht/lt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sa=new Ft,Mn=new As,ss=new Sn,ra=new k,rs=new k,os=new k,as=new k,Ir=new k,ls=new k,oa=new k,cs=new k,ue=class extends an{constructor(t=new Ht,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){ls.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=a[c],h=s[c];f!==0&&(Ir.fromBufferAttribute(h,t),r?ls.addScaledVector(Ir,f):ls.addScaledVector(Ir.sub(e),f))}e.add(ls)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(s),Mn.copy(t.ray).recast(t.near),!(ss.containsPoint(Mn.origin)===!1&&(Mn.intersectSphere(ss,ra)===null||Mn.origin.distanceToSquared(ra)>(t.far-t.near)**2))&&(sa.copy(s).invert(),Mn.copy(t.ray).applyMatrix4(sa),!(n.boundingBox!==null&&Mn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mn)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){let v=u[p],R=r[v.materialIndex],M=Math.max(v.start,d.start),x=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let m=M,w=x;m<w;m+=3){let A=a.getX(m),b=a.getX(m+1),E=a.getX(m+2);i=hs(this,R,t,n,l,f,h,A,b,E),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let v=p,R=g;v<R;v+=3){let M=a.getX(v),x=a.getX(v+1),m=a.getX(v+2);i=hs(this,r,t,n,l,f,h,M,x,m),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){let v=u[p],R=r[v.materialIndex],M=Math.max(v.start,d.start),x=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let m=M,w=x;m<w;m+=3){let A=m,b=m+1,E=m+2;i=hs(this,R,t,n,l,f,h,A,b,E),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let v=p,R=g;v<R;v+=3){let M=v,x=v+1,m=v+2;i=hs(this,r,t,n,l,f,h,M,x,m),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}};function ml(o,t,e,n,i,s,r,a){let c;if(t.side===so?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,t.side===qs,a),c===null)return null;cs.copy(a),cs.applyMatrix4(o.matrixWorld);let l=e.ray.origin.distanceTo(cs);return l<e.near||l>e.far?null:{distance:l,point:cs.clone(),object:o}}function hs(o,t,e,n,i,s,r,a,c,l){o.getVertexPosition(a,rs),o.getVertexPosition(c,os),o.getVertexPosition(l,as);let f=ml(o,t,e,n,rs,os,as,oa);if(f){let h=new k;rn.getBarycoord(oa,rs,os,as,h),i&&(f.uv=rn.getInterpolatedAttribute(i,a,c,l,h,new rt)),s&&(f.uv1=rn.getInterpolatedAttribute(s,a,c,l,h,new rt)),r&&(f.normal=rn.getInterpolatedAttribute(r,a,c,l,h,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new k,materialIndex:0};rn.getNormal(rs,os,as,u.normal),f.face=u,f.barycoord=h}return f}var je=class extends wn{constructor(t=null,e=1,n=1,i,s,r,a,c,l=Wr,f=Wr,h,u){super(null,r,a,c,l,f,i,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends jt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kn=new Ft,aa=new Ft,fs=[],la=new Be,gl=new Ft,di=new ue,pi=new Sn,Se=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gl)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Be),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),la.copy(t.boundingBox).applyMatrix4(Kn),this.boundingBox.union(la)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),pi.copy(t.boundingSphere).applyMatrix4(Kn),this.boundingSphere.union(pi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(di.geometry=this.geometry,di.material=this.material,di.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pi.copy(this.boundingSphere),pi.applyMatrix4(n),t.ray.intersectsSphere(pi)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Kn),aa.multiplyMatrices(n,Kn),di.matrixWorld=aa,di.raycast(t,fs);for(let r=0,a=fs.length;r<a;r++){let c=fs[r];c.instanceId=s,c.object=this,e.push(c)}fs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new je(new Float32Array(i*this.count),i,this.count,Ra,Cn));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Lt=class o extends Ht{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(h,2));function p(g,v,R,M,x,m,w,A,b,E,S){let U=m/b,C=w/E,y=m/2,N=w/2,O=A/2,_=b+1,T=E+1,P=0,F=0,L=new k;for(let D=0;D<T;D++){let G=D*C-N;for(let I=0;I<_;I++){let B=I*U-y;L[g]=B*M,L[v]=G*x,L[R]=O,l.push(L.x,L.y,L.z),L[g]=0,L[v]=0,L[R]=A>0?1:-1,f.push(L.x,L.y,L.z),h.push(I/b),h.push(1-D/E),P+=1}}for(let D=0;D<E;D++)for(let G=0;G<b;G++){let I=u+G+_*D,B=u+G+_*(D+1),z=u+(G+1)+_*(D+1),V=u+(G+1)+_*D;c.push(I,B,V),c.push(B,z,V),F+=6}a.addGroup(d,F,S),d+=F,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ee=class o extends Ht{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],c=[],l=[],f=e/2,h=Math.PI/2*t,u=e,d=2*h+u,p=n*2+s,g=i+1,v=new k,R=new k;for(let M=0;M<=p;M++){let x=0,m=0,w=0,A=0;if(M<=n){let S=M/n,U=S*Math.PI/2;m=-f-t*Math.cos(U),w=t*Math.sin(U),A=-t*Math.cos(U),x=S*h}else if(M<=n+s){let S=(M-n)/s;m=-f+S*e,w=t,A=0,x=h+S*u}else{let S=(M-n-s)/n,U=S*Math.PI/2;m=f+t*Math.sin(U),w=t*Math.cos(U),A=t*Math.sin(U),x=h+u+S*h}let b=Math.max(0,Math.min(1,x/d)),E=0;M===0?E=.5/i:M===p&&(E=-.5/i);for(let S=0;S<=i;S++){let U=S/i,C=U*Math.PI*2,y=Math.sin(C),N=Math.cos(C);R.x=-w*N,R.y=m,R.z=w*y,a.push(R.x,R.y,R.z),v.set(-w*N,A,w*y),v.normalize(),c.push(v.x,v.y,v.z),l.push(U+E,b)}if(M>0){let S=(M-1)*g;for(let U=0;U<i;U++){let C=S+U,y=S+U+1,N=M*g+U,O=M*g+U+1;r.push(C,y,N),r.push(y,O,N)}}}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ut=class o extends Ht{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],r=[],a=[],c=[],l=new k,f=new rt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=n+h/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(r[u]/t+1)/2,f.y=(r[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(a,3)),this.setAttribute("uv",new wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ut=class o extends Ht{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let f=[],h=[],u=[],d=[],p=0,g=[],v=n/2,R=0;M(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function M(){let m=new k,w=new k,A=0,b=(e-t)/n;for(let E=0;E<=s;E++){let S=[],U=E/s,C=U*(e-t)+t;for(let y=0;y<=i;y++){let N=y/i,O=N*c+a,_=Math.sin(O),T=Math.cos(O);w.x=C*_,w.y=-U*n+v,w.z=C*T,h.push(w.x,w.y,w.z),m.set(_,b,T).normalize(),u.push(m.x,m.y,m.z),d.push(N,1-U),S.push(p++)}g.push(S)}for(let E=0;E<i;E++)for(let S=0;S<s;S++){let U=g[S][E],C=g[S+1][E],y=g[S+1][E+1],N=g[S][E+1];(t>0||S!==0)&&(f.push(U,C,N),A+=3),(e>0||S!==s-1)&&(f.push(C,y,N),A+=3)}l.addGroup(R,A,0),R+=A}function x(m){let w=p,A=new rt,b=new k,E=0,S=m===!0?t:e,U=m===!0?1:-1;for(let y=1;y<=i;y++)h.push(0,v*U,0),u.push(0,U,0),d.push(.5,.5),p++;let C=p;for(let y=0;y<=i;y++){let O=y/i*c+a,_=Math.cos(O),T=Math.sin(O);b.x=S*T,b.y=v*U,b.z=S*_,h.push(b.x,b.y,b.z),u.push(0,U,0),A.x=_*.5+.5,A.y=T*.5*U+.5,d.push(A.x,A.y),p++}for(let y=0;y<i;y++){let N=w+y,O=C+y;m===!0?f.push(O,O+1,N):f.push(O+1,O,N),E+=3}l.addGroup(R,E,m===!0?1:2),R+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pe=class o extends ut{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new o(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class o extends Ht{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];a(i),l(n),f(),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(s.slice(),3)),this.setAttribute("uv",new wt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let x=new k,m=new k,w=new k;for(let A=0;A<e.length;A+=3)d(e[A+0],x),d(e[A+1],m),d(e[A+2],w),c(x,m,w,M)}function c(M,x,m,w){let A=w+1,b=[];for(let E=0;E<=A;E++){b[E]=[];let S=M.clone().lerp(m,E/A),U=x.clone().lerp(m,E/A),C=A-E;for(let y=0;y<=C;y++)y===0&&E===A?b[E][y]=S:b[E][y]=S.clone().lerp(U,y/C)}for(let E=0;E<A;E++)for(let S=0;S<2*(A-E)-1;S++){let U=Math.floor(S/2);S%2===0?(u(b[E][U+1]),u(b[E+1][U]),u(b[E][U])):(u(b[E][U+1]),u(b[E+1][U+1]),u(b[E+1][U]))}}function l(M){let x=new k;for(let m=0;m<s.length;m+=3)x.x=s[m+0],x.y=s[m+1],x.z=s[m+2],x.normalize().multiplyScalar(M),s[m+0]=x.x,s[m+1]=x.y,s[m+2]=x.z}function f(){let M=new k;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];let m=v(M)/2/Math.PI+.5,w=R(M)/Math.PI+.5;r.push(m,1-w)}p(),h()}function h(){for(let M=0;M<r.length;M+=6){let x=r[M+0],m=r[M+2],w=r[M+4],A=Math.max(x,m,w),b=Math.min(x,m,w);A>.9&&b<.1&&(x<.2&&(r[M+0]+=1),m<.2&&(r[M+2]+=1),w<.2&&(r[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function d(M,x){let m=M*3;x.x=t[m+0],x.y=t[m+1],x.z=t[m+2]}function p(){let M=new k,x=new k,m=new k,w=new k,A=new rt,b=new rt,E=new rt;for(let S=0,U=0;S<s.length;S+=9,U+=6){M.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),m.set(s[S+6],s[S+7],s[S+8]),A.set(r[U+0],r[U+1]),b.set(r[U+2],r[U+3]),E.set(r[U+4],r[U+5]),w.copy(M).add(x).add(m).divideScalar(3);let C=v(w);g(A,U+0,M,C),g(b,U+2,x,C),g(E,U+4,m,C)}}function g(M,x,m,w){w<0&&M.x===1&&(r[x]=M.x-1),m.x===0&&m.z===0&&(r[x]=w/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function R(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.vertices,t.indices,t.radius,t.detail)}};var Te=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(s-1);let f=n[i],u=n[i+1]-f,d=(r-f)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),c=e||(r.isVector2?new rt:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,i=[],s=[],r=[],a=new k,c=new Ft;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new k)}s[0]=new k,r[0]=new k;let l=Number.MAX_VALUE,f=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Rt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Rt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},jn=class extends Te{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cs=class extends jn{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function go(){let o=0,t=0,e=0,n=0;function i(s,r,a,c){o=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){i(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,f,h){let u=(r-s)/l-(a-s)/(l+f)+(a-r)/f,d=(a-r)/f-(c-r)/(f+h)+(c-a)/h;u*=f,d*=f,i(r,a,u,d)},calc:function(s){let r=s*s,a=r*s;return o+t*s+e*r+n*a}}}var ca=new k,ha=new k,Lr=new go,Nr=new go,Fr=new go,ln=class extends Te{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=i[(a-1)%s]:(ha.subVectors(i[0],i[1]).add(i[0]),l=ha);let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?f=i[(a+2)%s]:(ca.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),Lr.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,p,g,v),Nr.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,p,g,v),Fr.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,p,g,v)}else this.curveType==="catmullrom"&&(Lr.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),Nr.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Fr.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(Lr.calc(c),Nr.calc(c),Fr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fa(o,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,a=o*o,c=o*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*o+e}function xl(o,t){let e=1-o;return e*e*t}function vl(o,t){return 2*(1-o)*o*t}function yl(o,t){return o*o*t}function vi(o,t,e,n){return xl(o,t)+vl(o,e)+yl(o,n)}function _l(o,t){let e=1-o;return e*e*e*t}function bl(o,t){let e=1-o;return 3*e*e*o*t}function Ml(o,t){return 3*(1-o)*o*o*t}function wl(o,t){return o*o*o*t}function yi(o,t,e,n,i){return _l(o,t)+bl(o,e)+Ml(o,n)+wl(o,i)}var wi=class extends Te{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(yi(t,i.x,s.x,r.x,a.x),yi(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ps=class extends Te{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(yi(t,i.x,s.x,r.x,a.x),yi(t,i.y,s.y,r.y,a.y),yi(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Si=class extends Te{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends Te{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ei=class extends Te{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(vi(t,i.x,s.x,r.x),vi(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ti=class extends Te{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(vi(t,i.x,s.x,r.x),vi(t,i.y,s.y,r.y),vi(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ai=class extends Te{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,c=i[r===0?r:r-1],l=i[r],f=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(fa(a,c.x,l.x,f.x,h.x),fa(a,c.y,l.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},Ls=Object.freeze({__proto__:null,ArcCurve:Cs,CatmullRomCurve3:ln,CubicBezierCurve:wi,CubicBezierCurve3:Ps,EllipseCurve:jn,LineCurve:Si,LineCurve3:Is,QuadraticBezierCurve:Ei,QuadraticBezierCurve3:Ti,SplineCurve:Ai}),Ns=class extends Te{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ls[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ls[i.type]().fromJSON(i))}return this}},Tn=class extends Ns{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Si(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ei(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new wi(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ai(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,i,s,r,a,c),this}absellipse(t,e,n,i,s,r,a,c){let l=new jn(t,e,n,i,s,r,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},cn=class extends Tn{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Tn().fromJSON(i))}return this}};function Sl(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,s=Fa(o,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let a,c,l;if(n&&(s=Cl(o,t,s,e)),o.length>80*e){a=o[0],c=o[1];let f=a,h=c;for(let u=e;u<i;u+=e){let d=o[u],p=o[u+1];d<a&&(a=d),p<c&&(c=p),d>f&&(f=d),p>h&&(h=p)}l=Math.max(f-a,h-c),l=l!==0?32767/l:0}return Ri(s,r,e,a,c,l,0),r}function Fa(o,t,e,n,i){let s;if(i===Bl(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=ua(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=ua(r/n|0,o[r],o[r+1],s);return s&&Qn(s,s.next)&&(Pi(s),s=s.next),s}function An(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Qn(e,e.next)||Wt(e.prev,e,e.next)===0)){if(Pi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ri(o,t,e,n,i,s,r){if(!o)return;!r&&s&&Fl(o,n,i,s);let a=o;for(;o.prev!==o.next;){let c=o.prev,l=o.next;if(s?Tl(o,n,i,s):El(o)){t.push(c.i,o.i,l.i),Pi(o),o=l.next,a=l.next;continue}if(o=l,o===a){r?r===1?(o=Al(An(o),t),Ri(o,t,e,n,i,s,2)):r===2&&Rl(o,t,e,n,i,s):Ri(An(o),t,e,n,i,s,1);break}}}function El(o){let t=o.prev,e=o,n=o.next;if(Wt(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,a=t.y,c=e.y,l=n.y,f=Math.min(i,s,r),h=Math.min(a,c,l),u=Math.max(i,s,r),d=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&xi(i,a,s,c,r,l,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tl(o,t,e,n){let i=o.prev,s=o,r=o.next;if(Wt(i,s,r)>=0)return!1;let a=i.x,c=s.x,l=r.x,f=i.y,h=s.y,u=r.y,d=Math.min(a,c,l),p=Math.min(f,h,u),g=Math.max(a,c,l),v=Math.max(f,h,u),R=Qr(d,p,t,e,n),M=Qr(g,v,t,e,n),x=o.prevZ,m=o.nextZ;for(;x&&x.z>=R&&m&&m.z<=M;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==i&&x!==r&&xi(a,f,c,h,l,u,x.x,x.y)&&Wt(x.prev,x,x.next)>=0||(x=x.prevZ,m.x>=d&&m.x<=g&&m.y>=p&&m.y<=v&&m!==i&&m!==r&&xi(a,f,c,h,l,u,m.x,m.y)&&Wt(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;x&&x.z>=R;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==i&&x!==r&&xi(a,f,c,h,l,u,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;m&&m.z<=M;){if(m.x>=d&&m.x<=g&&m.y>=p&&m.y<=v&&m!==i&&m!==r&&xi(a,f,c,h,l,u,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Al(o,t){let e=o;do{let n=e.prev,i=e.next.next;!Qn(n,i)&&Da(n,e,e.next,i)&&Ci(n,i)&&Ci(i,n)&&(t.push(n.i,e.i,i.i),Pi(e),Pi(e.next),e=o=i),e=e.next}while(e!==o);return An(e)}function Rl(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ol(r,a)){let c=Oa(r,a);r=An(r,r.next),c=An(c,c.next),Ri(r,t,e,n,i,s,0),Ri(c,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function Cl(o,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s]*n,c=s<r-1?t[s+1]*n:o.length,l=Fa(o,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Dl(l))}i.sort(Pl);for(let s=0;s<i.length;s++)e=Il(i[s],e);return e}function Pl(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Il(o,t){let e=Ll(o,t);if(!e)return t;let n=Oa(e,o);return An(n,n.next),An(e,e.next)}function Ll(o,t){let e=t,n=o.x,i=o.y,s=-1/0,r;if(Qn(o,e))return e;do{if(Qn(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,c=r.x,l=r.y,f=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ua(i<l?n:s,i,c,l,i<l?s:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Ci(e,o)&&(h<f||h===f&&(e.x>r.x||e.x===r.x&&Nl(r,e)))&&(r=e,f=h)}e=e.next}while(e!==a);return r}function Nl(o,t){return Wt(o.prev,o,t.prev)<0&&Wt(t.next,o,o.next)<0}function Fl(o,t,e,n){let i=o;do i.z===0&&(i.z=Qr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Ul(i)}function Ul(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function Qr(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function Dl(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function Ua(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function xi(o,t,e,n,i,s,r,a){return!(o===r&&t===a)&&Ua(o,t,e,n,i,s,r,a)}function Ol(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!zl(o,t)&&(Ci(o,t)&&Ci(t,o)&&kl(o,t)&&(Wt(o.prev,o,t.prev)||Wt(o,t.prev,t))||Qn(o,t)&&Wt(o.prev,o,o.next)>0&&Wt(t.prev,t,t.next)>0)}function Wt(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Qn(o,t){return o.x===t.x&&o.y===t.y}function Da(o,t,e,n){let i=ds(Wt(o,t,e)),s=ds(Wt(o,t,n)),r=ds(Wt(e,n,o)),a=ds(Wt(e,n,t));return!!(i!==s&&r!==a||i===0&&us(o,e,t)||s===0&&us(o,n,t)||r===0&&us(e,o,n)||a===0&&us(e,t,n))}function us(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function ds(o){return o>0?1:o<0?-1:0}function zl(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Da(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function Ci(o,t){return Wt(o.prev,o,o.next)<0?Wt(o,t,o.next)>=0&&Wt(o,o.prev,t)>=0:Wt(o,t,o.prev)<0||Wt(o,o.next,t)<0}function kl(o,t){let e=o,n=!1,i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function Oa(o,t){let e=to(o.i,o.x,o.y),n=to(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ua(o,t,e,n){let i=to(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pi(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function to(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bl(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}var eo=class{static triangulate(t,e,n=2){return Sl(t,e,n)}},Ze=class o{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];da(t),pa(n,t);let r=t.length;e.forEach(da);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,pa(n,e[c]);let a=eo.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function da(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function pa(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var Rn=class o extends Ht{constructor(t=new cn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];r(l)}this.setAttribute("position",new wt(i,3)),this.setAttribute("uv",new wt(s,2)),this.computeVertexNormals();function r(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,R=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Hl,x,m=!1,w,A,b,E;if(R){x=R.getSpacedPoints(f),m=!0,u=!1;let X=R.isCatmullRomCurve3?R.closed:!1;w=R.computeFrenetFrames(f,X),A=new k,b=new k,E=new k}u||(v=0,d=0,p=0,g=0);let S=a.extractPoints(l),U=S.shape,C=S.holes;if(!Ze.isClockWise(U)){U=U.reverse();for(let X=0,K=C.length;X<K;X++){let j=C[X];Ze.isClockWise(j)&&(C[X]=j.reverse())}}function N(X){let j=10000000000000001e-36,nt=X[0];for(let it=1;it<=X.length;it++){let pt=it%X.length,mt=X[pt],Ct=mt.x-nt.x,yt=mt.y-nt.y,_t=Ct*Ct+yt*yt,H=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(nt.x),Math.abs(nt.y)),q=j*H*H;if(_t<=q){X.splice(pt,1),it--;continue}nt=mt}}N(U),C.forEach(N);let O=C.length,_=U;for(let X=0;X<O;X++){let K=C[X];U=U.concat(K)}function T(X,K,j){return K||Gt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(K,j)}let P=U.length;function F(X,K,j){let nt,it,pt,mt=X.x-K.x,Ct=X.y-K.y,yt=j.x-X.x,_t=j.y-X.y,H=mt*mt+Ct*Ct,q=mt*_t-Ct*yt;if(Math.abs(q)>Number.EPSILON){let J=Math.sqrt(H),st=Math.sqrt(yt*yt+_t*_t),tt=K.x-Ct/J,$=K.y+mt/J,ct=j.x-_t/st,ot=j.y+yt/st,ft=((ct-tt)*_t-(ot-$)*yt)/(mt*_t-Ct*yt);nt=tt+mt*ft-X.x,it=$+Ct*ft-X.y;let gt=nt*nt+it*it;if(gt<=2)return new rt(nt,it);pt=Math.sqrt(gt/2)}else{let J=!1;mt>Number.EPSILON?yt>Number.EPSILON&&(J=!0):mt<-Number.EPSILON?yt<-Number.EPSILON&&(J=!0):Math.sign(Ct)===Math.sign(_t)&&(J=!0),J?(nt=-Ct,it=mt,pt=Math.sqrt(H)):(nt=mt,it=Ct,pt=Math.sqrt(H/2))}return new rt(nt/pt,it/pt)}let L=[];for(let X=0,K=_.length,j=K-1,nt=X+1;X<K;X++,j++,nt++)j===K&&(j=0),nt===K&&(nt=0),L[X]=F(_[X],_[j],_[nt]);let D=[],G,I=L.concat();for(let X=0,K=O;X<K;X++){let j=C[X];G=[];for(let nt=0,it=j.length,pt=it-1,mt=nt+1;nt<it;nt++,pt++,mt++)pt===it&&(pt=0),mt===it&&(mt=0),G[nt]=F(j[nt],j[pt],j[mt]);D.push(G),I=I.concat(G)}let B;if(v===0)B=Ze.triangulateShape(_,C);else{let X=[],K=[];for(let j=0;j<v;j++){let nt=j/v,it=d*Math.cos(nt*Math.PI/2),pt=p*Math.sin(nt*Math.PI/2)+g;for(let mt=0,Ct=_.length;mt<Ct;mt++){let yt=T(_[mt],L[mt],pt);et(yt.x,yt.y,-it),nt===0&&X.push(yt)}for(let mt=0,Ct=O;mt<Ct;mt++){let yt=C[mt];G=D[mt];let _t=[];for(let H=0,q=yt.length;H<q;H++){let J=T(yt[H],G[H],pt);et(J.x,J.y,-it),nt===0&&_t.push(J)}nt===0&&K.push(_t)}}B=Ze.triangulateShape(X,K)}let z=B.length,V=p+g;for(let X=0;X<P;X++){let K=u?T(U[X],I[X],V):U[X];m?(b.copy(w.normals[0]).multiplyScalar(K.x),A.copy(w.binormals[0]).multiplyScalar(K.y),E.copy(x[0]).add(b).add(A),et(E.x,E.y,E.z)):et(K.x,K.y,0)}for(let X=1;X<=f;X++)for(let K=0;K<P;K++){let j=u?T(U[K],I[K],V):U[K];m?(b.copy(w.normals[X]).multiplyScalar(j.x),A.copy(w.binormals[X]).multiplyScalar(j.y),E.copy(x[X]).add(b).add(A),et(E.x,E.y,E.z)):et(j.x,j.y,h/f*X)}for(let X=v-1;X>=0;X--){let K=X/v,j=d*Math.cos(K*Math.PI/2),nt=p*Math.sin(K*Math.PI/2)+g;for(let it=0,pt=_.length;it<pt;it++){let mt=T(_[it],L[it],nt);et(mt.x,mt.y,h+j)}for(let it=0,pt=C.length;it<pt;it++){let mt=C[it];G=D[it];for(let Ct=0,yt=mt.length;Ct<yt;Ct++){let _t=T(mt[Ct],G[Ct],nt);m?et(_t.x,_t.y+x[f-1].y,x[f-1].x+j):et(_t.x,_t.y,h+j)}}}W(),Z();function W(){let X=i.length/3;if(u){let K=0,j=P*K;for(let nt=0;nt<z;nt++){let it=B[nt];Q(it[2]+j,it[1]+j,it[0]+j)}K=f+v*2,j=P*K;for(let nt=0;nt<z;nt++){let it=B[nt];Q(it[0]+j,it[1]+j,it[2]+j)}}else{for(let K=0;K<z;K++){let j=B[K];Q(j[2],j[1],j[0])}for(let K=0;K<z;K++){let j=B[K];Q(j[0]+P*f,j[1]+P*f,j[2]+P*f)}}n.addGroup(X,i.length/3-X,0)}function Z(){let X=i.length/3,K=0;Y(_,K),K+=_.length;for(let j=0,nt=C.length;j<nt;j++){let it=C[j];Y(it,K),K+=it.length}n.addGroup(X,i.length/3-X,1)}function Y(X,K){let j=X.length;for(;--j>=0;){let nt=j,it=j-1;it<0&&(it=X.length-1);for(let pt=0,mt=f+v*2;pt<mt;pt++){let Ct=P*pt,yt=P*(pt+1),_t=K+nt+Ct,H=K+it+Ct,q=K+it+yt,J=K+nt+yt;lt(_t,H,q,J)}}}function et(X,K,j){c.push(X),c.push(K),c.push(j)}function Q(X,K,j){ht(X),ht(K),ht(j);let nt=i.length/3,it=M.generateTopUV(n,i,nt-3,nt-2,nt-1);at(it[0]),at(it[1]),at(it[2])}function lt(X,K,j,nt){ht(X),ht(K),ht(nt),ht(K),ht(j),ht(nt);let it=i.length/3,pt=M.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);at(pt[0]),at(pt[1]),at(pt[3]),at(pt[1]),at(pt[2]),at(pt[3])}function ht(X){i.push(c[X*3+0]),i.push(c[X*3+1]),i.push(c[X*3+2])}function at(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gl(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ls[i.type]().fromJSON(i)),new o(n,t.options)}},Hl={generateTopUV:function(o,t,e,n,i){let s=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],f=t[i*3+1];return[new rt(s,r),new rt(a,c),new rt(l,f)]},generateSideWallUV:function(o,t,e,n,i,s){let r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],h=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],g=t[s*3],v=t[s*3+1],R=t[s*3+2];return Math.abs(a-f)<Math.abs(r-l)?[new rt(r,1-c),new rt(l,1-h),new rt(u,1-p),new rt(g,1-R)]:[new rt(a,1-c),new rt(f,1-h),new rt(d,1-p),new rt(v,1-R)]}};function Gl(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yt=class o extends Ht{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Rt(i,0,Math.PI*2);let s=[],r=[],a=[],c=[],l=[],f=1/e,h=new k,u=new rt,d=new k,p=new k,g=new k,v=0,R=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:v=t[M+1].x-t[M].x,R=t[M+1].y-t[M].y,d.x=R*1,d.y=-v,d.z=R*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:v=t[M+1].x-t[M].x,R=t[M+1].y-t[M].y,d.x=R*1,d.y=-v,d.z=R*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(p)}for(let M=0;M<=e;M++){let x=n+M*f*i,m=Math.sin(x),w=Math.cos(x);for(let A=0;A<=t.length-1;A++){h.x=t[A].x*m,h.y=t[A].y,h.z=t[A].x*w,r.push(h.x,h.y,h.z),u.x=M/e,u.y=A/(t.length-1),a.push(u.x,u.y);let b=c[3*A+0]*m,E=c[3*A+1],S=c[3*A+0]*w;l.push(b,E,S)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){let m=x+M*t.length,w=m,A=m+t.length,b=m+t.length+1,E=m+1;s.push(w,A,E),s.push(b,E,A)}this.setIndex(s),this.setAttribute("position",new wt(r,3)),this.setAttribute("uv",new wt(a,2)),this.setAttribute("normal",new wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}},Ii=class o extends Rs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}};var ti=class o extends Ht{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],f=[],h=t,u=(e-t)/i,d=new k,p=new rt;for(let g=0;g<=i;g++){for(let v=0;v<=n;v++){let R=s+v/n*r;d.x=h*Math.cos(R),d.y=h*Math.sin(R),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,f.push(p.x,p.y)}h+=u}for(let g=0;g<i;g++){let v=g*(n+1);for(let R=0;R<n;R++){let M=R+v,x=M,m=M+n+1,w=M+n+2,A=M+1;a.push(x,m,A),a.push(m,w,A)}}this.setIndex(a),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Et=class o extends Ht{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,f=[],h=new k,u=new k,d=[],p=[],g=[],v=[];for(let R=0;R<=n;R++){let M=[],x=R/n,m=r+x*a,w=t*Math.cos(m),A=Math.sqrt(t*t-w*w),b=0;R===0&&r===0?b=.5/e:R===n&&c===Math.PI&&(b=-.5/e);for(let E=0;E<=e;E++){let S=E/e,U=i+S*s;h.x=-A*Math.cos(U),h.y=w,h.z=A*Math.sin(U),p.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),v.push(S+b,1-x),M.push(l++)}f.push(M)}for(let R=0;R<n;R++)for(let M=0;M<e;M++){let x=f[R][M+1],m=f[R][M],w=f[R+1][M],A=f[R+1][M+1];(R!==0||r>0)&&d.push(x,m,A),(R!==n-1||c<Math.PI)&&d.push(m,w,A)}this.setIndex(d),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zt=class o extends Ht{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],f=[],h=[],u=new k,d=new k,p=new k;for(let g=0;g<=n;g++){let v=r+g/n*a;for(let R=0;R<=i;R++){let M=R/i*s;d.x=(t+e*Math.cos(v))*Math.cos(M),d.y=(t+e*Math.cos(v))*Math.sin(M),d.z=e*Math.sin(v),l.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(d,u).normalize(),f.push(p.x,p.y,p.z),h.push(R/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let v=1;v<=i;v++){let R=(i+1)*g+v-1,M=(i+1)*(g-1)+v-1,x=(i+1)*(g-1)+v,m=(i+1)*g+v;c.push(R,M,m),c.push(M,x,m)}this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hn=class o extends Ht{constructor(t=new Ti(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new k,c=new k,l=new rt,f=new k,h=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function g(){for(let x=0;x<e;x++)v(x);v(s===!1?e:0),M(),R()}function v(x){f=t.getPointAt(x/e,f);let m=r.normals[x],w=r.binormals[x];for(let A=0;A<=i;A++){let b=A/i*Math.PI*2,E=Math.sin(b),S=-Math.cos(b);c.x=S*m.x+E*w.x,c.y=S*m.y+E*w.y,c.z=S*m.z+E*w.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,h.push(a.x,a.y,a.z)}}function R(){for(let x=1;x<=e;x++)for(let m=1;m<=i;m++){let w=(i+1)*(x-1)+(m-1),A=(i+1)*x+(m-1),b=(i+1)*x+m,E=(i+1)*(x-1)+m;p.push(w,A,E),p.push(A,b,E)}}function M(){for(let x=0;x<=e;x++)for(let m=0;m<=i;m++)l.x=x/e,l.y=m/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new Ls[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function za(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];if(ma(i))i.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ma(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function me(o){let t={};for(let e=0;e<o.length;e++){let n=za(o[e]);for(let i in n)t[i]=n[i]}return t}function ma(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}var ye=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Zn(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function Ur(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}var fn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fs=class extends fn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xr,endingEnd:Xr}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Yr:s=t,a=2*e-n;break;case Kr:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yr:r=t,c=2*n-e;break;case Kr:r=1,c=n+i[1]-i[0];break;default:r=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),g=p*p,v=g*p,R=-u*v+2*u*g-u*p,M=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*p+1,x=(-1-d)*v+(1.5+d)*g+.5*p,m=d*v-d*g;for(let w=0;w!==a;++w)s[w]=R*r[f+w]+M*r[l+w]+x*r[c+w]+m*r[h+w];return s}},Us=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(i-e),h=1-f;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[c+u]*f;return s}},Ds=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Os=class extends fn{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(i-e),g=1-p;for(let v=0;v!==a;++v)s[v]=r[l+v]*g+r[c+v]*p;return s}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let g=r[l+p],v=r[c+p],R=d*u+p*2,M=h[R],x=h[R+1],m=t*u+p*2,w=f[m],A=f[m+1],b=Wl(n,e,M,w,i);s[p]=ka(b,g,x,A,v)}return s}};function ka(o,t,e,n,i){let s=1-o;return s*s*s*t+3*s*s*o*e+3*s*o*o*n+o*o*o*i}function Vl(o,t,e,n,i){let s=1-o;return 3*s*s*(e-t)+6*s*o*(n-e)+3*o*o*(i-n)}function Wl(o,t,e,n,i){let s=(o-t)/(i-t);for(let r=0;r<8;r++){let a=ka(s,t,e,n,i)-o;if(Math.abs(a)<1e-10)break;let c=Vl(s,t,e,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Ae=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zn(e,this.TimeBufferType),this.values=Zn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zn(t.times,Array),values:Zn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ur(t.settings)&&(n.settings={inTangents:Zn(t.settings.inTangents,Array),outTangents:Zn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ds(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Us(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Os(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _i:e=this.InterpolantFactoryMethodDiscrete;break;case ys:e=this.InterpolantFactoryMethodLinear;break;case ps:e=this.InterpolantFactoryMethodSmooth;break;case qr:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _i;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return ps;case this.InterpolantFactoryMethodBezier:return qr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ur(this.settings)&&(ga(this.settings.inTangents,t),ga(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){Gt("KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(i!==void 0&&Y0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ps,s=t.length-1,r=1;for(let a=1;a<s;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(i)c=!0;else{let h=a*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=e[h+p];if(g!==e[u+p]||g!==e[d+p]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ur(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ga(o,t){for(let e=0,n=o.length;e!==n;e+=2)o[e]*=t}Ae.prototype.ValueTypeName="";Ae.prototype.TimeBufferType=Float32Array;Ae.prototype.ValueBufferType=Float32Array;Ae.prototype.DefaultInterpolation=ys;var un=class extends Ae{constructor(t,e,n){super(t,e,n)}};un.prototype.ValueTypeName="bool";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=_i;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Ae{constructor(t,e,n,i){super(t,e,n,i)}};zs.prototype.ValueTypeName="color";var ks=class extends Ae{constructor(t,e,n,i){super(t,e,n,i)}};ks.prototype.ValueTypeName="number";var Bs=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let f=l+a;l!==f;l+=4)ne.slerpFlat(s,0,r,l-a,r,l,c);return s}},Li=class extends Ae{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Bs(this.times,this.values,this.getValueSize(),t)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var dn=class extends Ae{constructor(t,e,n){super(t,e,n)}};dn.prototype.ValueTypeName="string";dn.prototype.ValueBufferType=Array;dn.prototype.DefaultInterpolation=_i;dn.prototype.InterpolantFactoryMethodLinear=void 0;dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Ae{constructor(t,e,n,i){super(t,e,n,i)}};Hs.prototype.ValueTypeName="vector";var Gs=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,a),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ba=new Gs,Vs=class{constructor(t){this.manager=t!==void 0?t:Ba,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo="\\[\\]\\.:\\/",ql=new RegExp("["+xo+"]","g"),vo="[^"+xo+"]",Xl="[^"+xo.replace("\\.","")+"]",Yl=/((?:WC+[\/:])*)/.source.replace("WC",vo),Kl=/(WCOD+)?/.source.replace("WCOD",Xl),Zl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vo),Jl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vo),$l=new RegExp("^"+Yl+Kl+Zl+Jl+"$"),jl=["material","materials","bones","map"],no=class{constructor(t,e,n){let i=n||Bt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Bt=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ql,"")}static parseTrackName(t){let e=$l.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);jl.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=no;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hu=new Float32Array(1);var wo=class wo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};wo.prototype.isMatrix2=!0;var io=wo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");var ac=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lc=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mc=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yc=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_c=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ec=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ac=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ic=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lc=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Nc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oc="gl_FragColor = linearToOutputTexel( gl_FragColor );",zc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Hc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$c=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Qc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,th=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eh=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ih=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rh=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,oh=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ah=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ch=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ph=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_h=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wh=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Th=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ah=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ch=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ph=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ih=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dh=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Oh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kh=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jh=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$h=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ef=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,af=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ef=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Af=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,If=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ff=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Df=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Of=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Nt={alphahash_fragment:ac,alphahash_pars_fragment:lc,alphamap_fragment:cc,alphamap_pars_fragment:hc,alphatest_fragment:fc,alphatest_pars_fragment:uc,aomap_fragment:dc,aomap_pars_fragment:pc,batching_pars_vertex:mc,batching_vertex:gc,begin_vertex:xc,beginnormal_vertex:vc,bsdfs:yc,iridescence_fragment:_c,bumpmap_pars_fragment:bc,clipping_planes_fragment:Mc,clipping_planes_pars_fragment:wc,clipping_planes_pars_vertex:Sc,clipping_planes_vertex:Ec,color_fragment:Tc,color_pars_fragment:Ac,color_pars_vertex:Rc,color_vertex:Cc,common:Pc,cube_uv_reflection_fragment:Ic,defaultnormal_vertex:Lc,displacementmap_pars_vertex:Nc,displacementmap_vertex:Fc,emissivemap_fragment:Uc,emissivemap_pars_fragment:Dc,colorspace_fragment:Oc,colorspace_pars_fragment:zc,envmap_fragment:kc,envmap_common_pars_fragment:Bc,envmap_pars_fragment:Hc,envmap_pars_vertex:Gc,envmap_physical_pars_fragment:Qc,envmap_vertex:Vc,fog_vertex:Wc,fog_pars_vertex:qc,fog_fragment:Xc,fog_pars_fragment:Yc,gradientmap_pars_fragment:Kc,lightmap_pars_fragment:Zc,lights_lambert_fragment:Jc,lights_lambert_pars_fragment:$c,lights_pars_begin:jc,lights_toon_fragment:th,lights_toon_pars_fragment:eh,lights_phong_fragment:nh,lights_phong_pars_fragment:ih,lights_physical_fragment:sh,lights_physical_pars_fragment:rh,lights_fragment_begin:oh,lights_fragment_maps:ah,lights_fragment_end:lh,lightprobes_pars_fragment:ch,logdepthbuf_fragment:hh,logdepthbuf_pars_fragment:fh,logdepthbuf_pars_vertex:uh,logdepthbuf_vertex:dh,map_fragment:ph,map_pars_fragment:mh,map_particle_fragment:gh,map_particle_pars_fragment:xh,metalnessmap_fragment:vh,metalnessmap_pars_fragment:yh,morphinstance_vertex:_h,morphcolor_vertex:bh,morphnormal_vertex:Mh,morphtarget_pars_vertex:wh,morphtarget_vertex:Sh,normal_fragment_begin:Eh,normal_fragment_maps:Th,normal_pars_fragment:Ah,normal_pars_vertex:Rh,normal_vertex:Ch,normalmap_pars_fragment:Ph,clearcoat_normal_fragment_begin:Ih,clearcoat_normal_fragment_maps:Lh,clearcoat_pars_fragment:Nh,iridescence_pars_fragment:Fh,opaque_fragment:Uh,packing:Dh,premultiplied_alpha_fragment:Oh,project_vertex:zh,dithering_fragment:kh,dithering_pars_fragment:Bh,roughnessmap_fragment:Hh,roughnessmap_pars_fragment:Gh,shadowmap_pars_fragment:Vh,shadowmap_pars_vertex:Wh,shadowmap_vertex:qh,shadowmask_pars_fragment:Xh,skinbase_vertex:Yh,skinning_pars_vertex:Kh,skinning_vertex:Zh,skinnormal_vertex:Jh,specularmap_fragment:$h,specularmap_pars_fragment:jh,tonemapping_fragment:Qh,tonemapping_pars_fragment:tf,transmission_fragment:ef,transmission_pars_fragment:nf,uv_pars_fragment:sf,uv_pars_vertex:rf,uv_vertex:of,worldpos_vertex:af,background_vert:lf,background_frag:cf,backgroundCube_vert:hf,backgroundCube_frag:ff,cube_vert:uf,cube_frag:df,depth_vert:pf,depth_frag:mf,distance_vert:gf,distance_frag:xf,equirect_vert:vf,equirect_frag:yf,linedashed_vert:_f,linedashed_frag:bf,meshbasic_vert:Mf,meshbasic_frag:wf,meshlambert_vert:Sf,meshlambert_frag:Ef,meshmatcap_vert:Tf,meshmatcap_frag:Af,meshnormal_vert:Rf,meshnormal_frag:Cf,meshphong_vert:Pf,meshphong_frag:If,meshphysical_vert:Lf,meshphysical_frag:Nf,meshtoon_vert:Ff,meshtoon_frag:Uf,points_vert:Df,points_frag:Of,shadow_vert:zf,shadow_frag:kf,sprite_vert:Bf,sprite_frag:Hf},dt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Ha={basic:{uniforms:me([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:me([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:me([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:me([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:me([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:me([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:me([dt.points,dt.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:me([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:me([dt.common,dt.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:me([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:me([dt.sprite,dt.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:me([dt.common,dt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:me([dt.lights,dt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Ha.physical={uniforms:me([Ha.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Gf=new At;Gf.set(-1,0,0,0,1,0,0,0,1);var lg={[oo]:"LINEAR_TONE_MAPPING",[ao]:"REINHARD_TONE_MAPPING",[lo]:"CINEON_TONE_MAPPING",[co]:"ACES_FILMIC_TONE_MAPPING",[fo]:"AGX_TONE_MAPPING",[uo]:"NEUTRAL_TONE_MAPPING",[ho]:"CUSTOM_TONE_MAPPING"};var cg=new Float32Array(16),hg=new Float32Array(9),fg=new Float32Array(4);var ug={[oo]:"Linear",[ao]:"Reinhard",[lo]:"Cineon",[co]:"ACESFilmic",[fo]:"AgX",[uo]:"Neutral",[ho]:"Custom"};var dg={[xa]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};var pg={[Ea]:"ENVMAP_TYPE_CUBE",[mo]:"ENVMAP_TYPE_CUBE",[Ta]:"ENVMAP_TYPE_CUBE_UV"};var mg={[mo]:"ENVMAP_MODE_REFRACTION"};var gg={[ro]:"ENVMAP_BLENDING_MULTIPLY",[wa]:"ENVMAP_BLENDING_MIX",[Sa]:"ENVMAP_BLENDING_ADD"};var Vf=new At;Vf.set(-1,0,0,0,1,0,0,0,1);var xg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var re={uNight:{value:0},uT:{value:0},uLM:{value:null},uSH:{value:null},uB:{value:new Le},uSunD:{value:new k(0,1,0)},uSunC:{value:new Pt},uHaze:{value:new Pt},uWarm:{value:0},uFly:{value:0},uKey:{value:new Le(0,0,0,0)},uShow:{value:0},uHa:{value:new Le(0,0,0,-1)},uHb:{value:new Le(0,1,0,0)},uDet:{value:null},uShop:{value:null},uWall:{value:null},uWallN:{value:null},uSq:{value:Array.from({length:24},()=>new Le)},uSqN:{value:0}},qa="uniform vec4 uSq[24]; uniform float uSqN; float squash(vec2 p){ float k=0.; for(int i=0;i<24;i++){ if(float(i)>=uSqN) break; k=max(k,1.-smoothstep(uSq[i].z*.7,uSq[i].z,distance(p,uSq[i].xy))); } return k; }",Ks=o=>()=>{o|=0,o=o+1831565813|0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Zs=(o,t=0,e=1)=>Math.min(e,Math.max(t,o));var So=`uniform float uNight,uT; uniform vec4 uHa,uHb; uniform sampler2D uLM,uSH,uDet; uniform vec4 uB; varying vec3 vWp;
  vec3 cityGlow(vec3 p){ vec2 u=(p.xz-uB.xy)*uB.zw; vec2 e=step(vec2(0.),u)*step(u,vec2(1.)); vec3 c=texture2D(uLM,vec2(u.x,1.-u.y)).rgb; return c*c*2.2*e.x*e.y; }
  /* a low beam as on a real car: bright in the middle, cut off at the height of the lamps, a little higher on the right */
  float lamp1(float x,float y,float f){ float x2=x*x,cut=.004+.035*smoothstep(-.02,-.16,x); return smoothstep(cut+.018,cut-.030,y)*(1.5*exp(-x2*26.)*exp(-y*y*60.)+.62*exp(-x2*5.5)*exp(-y*y*9.)); }
  float headLight(vec3 p){ if(uHa.w<0.) return 0.; vec3 d=p-uHa.xyz; float f=dot(d.xz,uHb.xy); if(f<.02||f>62.) return 0.; float s=d.x*uHb.y-d.z*uHb.x,y=d.y/f; if(abs(s)>f*1.3+1.5) return 0.; return (uHb.z*lamp1((s-uHa.w)/f,y,f)+uHb.w*lamp1((s+uHa.w)/f,y,f))*smoothstep(0.,1.1,f)*smoothstep(62.,20.,f)/(1.+f*f*.0035); }
  const vec3 LAMP=vec3(1.,.93,.80);
  float contact(vec3 p){ vec2 u=(p.xz-uB.xy)*uB.zw; vec2 e=step(vec2(0.),u)*step(u,vec2(1.)); return mix(1.,texture2D(uSH,vec2(u.x,1.-u.y)).r,e.x*e.y); }`,Wf=`
 vec4 wq=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
 #endif
 vWp=(modelMatrix*wq).xyz;`;function oe(o,t={}){let e="lit"+(t.key||"");return o.customProgramCacheKey=()=>e,t.name&&(o.name=t.name),o.onBeforeCompile=n=>{Object.assign(n.uniforms,re,t.uniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 vWp;`+(t.vh||"")).replace("#include <project_vertex>",(t.v||"")+Wf+`
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+So+(t.fh||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.color||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.rough||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.metal||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.normal||"")).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
`+(t.mirror||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.ground?"diffuseColor.rgb*=contact(vWp);":"")+` totalEmissiveRadiance+=diffuseColor.rgb*cityGlow(vWp)*uNight*${(t.glow??1).toFixed(2)}*exp(-max(vWp.y,0.)*.045);
 float hl=headLight(vWp); if(hl>.002){ ${t.ground?"":"vec3 hn=inverseTransformDirection(normal,viewMatrix); hl*=smoothstep(-.05,.45,dot(hn,normalize(vec3(-uHb.x,.12,-uHb.y))));"} totalEmissiveRadiance+=diffuseColor.rgb*LAMP*hl*${(t.beam||(t.ground?1:1.3)).toFixed(2)}; }
`+(t.emit||""))},o}var bt=class{constructor(t={}){this.p=[],this.n=[],this.u=[],this.c=[],this.x={},this.xs=t;for(let e in t)this.x[e]=[]}tri(t,e,n,i,s,r,a,c,l){this.p.push(...t,...e,...n),this.n.push(...i,...i,...i),this.u.push(...s,...r,...a);for(let f=0;f<3;f++){this.c.push(c[0],c[1],c[2]);for(let h in this.xs)this.x[h].push(...l[h])}}quad(t,e,n,i,s,r,a=[1,1,1],c){this.tri(t,e,n,s,r[0],r[1],r[2],a,c),this.tri(t,n,i,s,r[0],r[2],r[3],a,c)}geo(t,e=[1,1,1],n){t=t.index?t.toNonIndexed():t;let i=t.attributes.position,s=t.attributes.normal,r=t.attributes.uv;for(let a=0;a<i.count;a++){this.p.push(i.getX(a),i.getY(a),i.getZ(a)),this.n.push(s.getX(a),s.getY(a),s.getZ(a)),this.u.push(r?r.getX(a):0,r?r.getY(a):0),this.c.push(e[0],e[1],e[2]);for(let c in this.xs)this.x[c].push(...n[c])}return this}box(t,e,n,i,s,r,a=0,c,l){let f=new Lt(i,s,r);return a&&f.rotateY(a),f.translate(t,e+s/2,n),this.geo(f,c,l)}build(){let t=new Ht,e=(n,i)=>new wt(n,i);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3));for(let n in this.xs)t.setAttribute(n,e(this.x[n],this.xs[n]));return t}};function Js(o){let t=Object.keys(o.attributes);if(o.index||!o.attributes.position||t.some(l=>o.attributes[l].isInstancedBufferAttribute||o.attributes[l].isInterleavedBufferAttribute))return o;let e=o.attributes.position.count,n=o.attributes.position.array,i=t.map(l=>[o.attributes[l].array,o.attributes[l].itemSize]),s=new Uint32Array(e),r=new Uint32Array(e),a=0,c=(l,f)=>{for(let[h,u]of i)for(let d=0;d<u;d++)if(h[l*u+d]!==h[f*u+d])return!1;return!0};for(let l=0;l<e;l++){let f=-1;for(let h=a-1;h>=0&&h>=a-9;h--){let u=r[h];if(n[u*3]===n[l*3]&&n[u*3+1]===n[l*3+1]&&n[u*3+2]===n[l*3+2]&&c(u,l)){f=h;break}}f<0&&(r[a]=l,f=a++),s[l]=f}if(a>e*.9)return o;for(let l of t){let f=o.attributes[l],h=f.itemSize,u=f.array,d=new u.constructor(a*h);for(let g=0;g<a;g++)for(let v=0;v<h;v++)d[g*h+v]=u[r[g]*h+v];let p=new jt(d,h,f.normalized);p.usage=f.usage,o.setAttribute(l,p)}return o.setIndex(new jt(a<65536?new Uint16Array(s):s,1)),o}function Fi(o,t=210){o=o.index?o.toNonIndexed():o;let e=o.attributes,n=e.position.array,i={};for(let s=0;s<e.position.count;s+=3){let r=s*3,a=Math.floor((n[r]+n[r+3]+n[r+6])/3/t)+","+Math.floor((n[r+2]+n[r+5]+n[r+8])/3/t);(i[a]||(i[a]=[])).push(s)}return Object.values(i).map(s=>{let r=new Ht;for(let a in e){let c=e[a].itemSize,l=e[a].array,f=new Float32Array(s.length*3*c);s.forEach((h,u)=>f.set(l.subarray(h*c,(h+3)*c),u*3*c)),r.setAttribute(a,new jt(f,c))}return r.computeBoundingSphere(),r})}var In=o=>{let t=0;for(let e=0,n=o.length/2;e<n;e++){let i=(e+1)%n;t+=o[e*2]*o[i*2+1]-o[i*2]*o[e*2+1]}return t/2};function ie(o,t,e){let n=(In(o)>0?1:-1)*(t?-1:1),i=0;for(let s=0,r=o.length/2;s<r;s++){let a=(s+1)%r,c=o[s*2],l=o[s*2+1],f=o[a*2],h=o[a*2+1],u=Math.hypot(f-c,h-l);u<.02||(e(c,l,f,h,(h-l)/u*n,-(f-c)/u*n,u,i),i+=u)}}function mn(o,t){let e=o.length/2,n=In(o)>0?1:-1,i=[];for(let s=0;s<e;s++){let r=(s+e-1)%e,a=(s+1)%e,c=o[s*2]-o[r*2],l=o[s*2+1]-o[r*2+1],f=o[a*2]-o[s*2],h=o[a*2+1]-o[s*2+1],u=Math.hypot(c,l)||1,d=Math.hypot(f,h)||1,p=l/u*n,g=-c/u*n,v=h/d*n,R=-f/d*n,M=p+v,x=g+R,m=Math.max(.45,M*p+x*g);i.push(o[s*2]+M/m*t,o[s*2+1]+x/m*t)}return i}var Ln=(o,t,e=1)=>{let n=o.v.length/2,i=new Float32Array(n*3),s=new Float32Array(n*2),r=new Float32Array(n*3);for(let l=0;l<n;l++)i[l*3]=o.v[l*2],i[l*3+1]=t,i[l*3+2]=o.v[l*2+1],s[l*2]=o.v[l*2]*e,s[l*2+1]=-o.v[l*2+1]*e,r[l*3+1]=1;let a=o.i.slice();for(let l=0;l<a.length;l+=3){let f=a[l],h=a[l+1],u=a[l+2];(i[h*3]-i[f*3])*(i[u*3+2]-i[f*3+2])-(i[u*3]-i[f*3])*(i[h*3+2]-i[f*3+2])>0&&(a[l+1]=u,a[l+2]=h)}let c=new Ht;return c.setAttribute("position",new jt(i,3)),c.setAttribute("normal",new jt(r,3)),c.setAttribute("uv",new jt(s,2)),c.setIndex(a),c};var Xa=[[-34.2,405,13.5],[-30.6,847.3,15],[29.6,-490,14],[-33.8,356,14],[28.3,-316,15]];var Ya=[-122,-316],Ka=[-76.72,-425.7],Za=Math.PI/2,Ja=Math.PI/2;var $a=[45.55,1312.3],ja=[94.6,1347.3],Qa=Math.atan2(-.8771,.4803),t0=0,Eo=[54,1333.1],Cg=Math.atan2(-.78,.62);var Ug=Math.PI/2,Dg=Math.PI/2;var Yf=[518.5,-1646.9],Kf=[597.9,-1798.5],Zf=Math.atan2(-.8903,-.4553),Jf=Math.atan2(-.892,-.4519),$f=[-229.3,143.5],jf=Math.PI/2,Qf=[-33,-105.17],tu=Math.atan2(.9796,.2012);var e0=(o,t,e)=>{if(e===.25&&o<-1337&&o>-1378&&t<-301&&t>-363)return!0;if(!(o>480&&o<620&&t<-1620&&t>-1830||o>-232&&o<-20&&t>-120&&t<160||o>-124&&o<-62&&t>-445&&t<-290||o>28&&o<166&&t>1240&&t<1362||o>-38&&o<70&&t>-886&&t<-798))return!1;if(o>-38&&o<70&&t>-886&&t<-798)return o>47&&t<-856&&t>-884||t<-799.5&&t>-810.5&&o<40||e!==1&&Math.hypot(o-42.6,t+836)<6.5;if(Math.hypot(o-Eo[0],t-Eo[1])<8||Math.hypot(o-47,t-1262)<11||o>41&&o<46&&t>1287&&t<1292||[79.1,108.6,123.9,140.2,154.3].some(n=>Math.abs(o-n)<2.2&&t>1340&&t<1350)||o>-124&&o<-112&&t>-332&&t<-300)return!0;for(let[n,i]of[[Yf,Zf],[Kf,Jf],[$f,jf],[Qf,tu],[Ya,Za],[Ka,Ja],[$a,Qa],[ja,t0]]){let s=o-n[0],r=t-n[1],a=Math.cos(i),c=Math.sin(i),l=Math.abs(s*a-r*c),f=s*c+r*a;if(f>-1&&f<9.6&&l<(e===.25?10.4:2.4))return!0}return!1};var eu=[15647138,14395007,12880480,10907465,7620911,5124129,14262322,12172998],nu=[1839886,3679258,6242345,11043664,1183504,10723484,8010270,14262322],n0={long:1,skirt:2,sleeves:4,cap:8,hat:16,shades:32,pack:64,purse:128,beard:256,belt:512,bare:1024},i0=o=>o.map(t=>{let e=new Pt(t);return`vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)})`}).join(",");var Zg=`varying vec3 vO,vTop,vLow; varying vec4 vI; varying vec4 vF; varying vec3 vK; varying float vEb; varying vec2 vEy; const vec3 SK[8]=vec3[8](${i0(eu)}); const vec3 HR[8]=vec3[8](${i0(nu)});
  float ph(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); } float pn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(ph(i),ph(i+vec2(1,0)),f.x),mix(ph(i+vec2(0,1)),ph(i+vec2(1,1)),f.x),f.y); }
  float pHt=0.,pRo=.85; bool pb(float b){ return mod(floor(vEb/b),2.)>.5; }
  vec3 dress(){ float S=floor(vI.x+.5),sd=fract(vI.w)/.9,pt=floor(vI.w); float id=vF.w; int who=int((id+.5)/100.),hr=int(mod(id+.5,100.)/10.),sk=int(mod(id+.5,10.)); vec3 o=vO,c; float an=atan(o.x,abs(o.z-.02)+.015);
    if(S<1.5){ c=vTop; vec2 q=vec2(o.x,o.y); float f=o.z>0.?1.:0.;
      if(pt==1.) c=mix(c,mix(vec3(.9),vLow*.6,step(.5,sd)),smoothstep(.42,.46,abs(fract(o.y*(12.+10.*sd))-.5))); else if(pt==2.){ vec2 e=(q-vec2(0.,vK.x-.36))/vec2(.085,.07); float r=length(e); float a=(1.-smoothstep(.97,1.,r))*f*step(abs(o.x),.14); vec3 k=mix(vec3(.80,.72,.55),vec3(.62,.20,.12),step(.5,fract(sd*3.))); k=mix(k,vec3(.05,.07,.10),step(.55,dot(vTop,vec3(.4)))*.85); float d=fract(sd*7.)<.4?step(.62,r)*step(r,.9)+step(.12,.5-abs(e.y+.05))*step(abs(e.y),.13)*step(abs(e.x),.8):fract(sd*7.)<.7?step(abs(fract(e.y*2.2)-.5),.27)*step(abs(e.x),.9-.35*abs(e.y))*step(abs(e.y),.8):step(e.y,.55-1.1*abs(e.x))*step(-.6,e.y)+step(length(e-vec2(.45,.55)),.17); d*=.65+.35*pn(o.xy*420.); c=mix(c,k,clamp(d,0.,1.)*f*step(abs(o.x),.12)*step(abs(e.y),1.)); } else if(pt==3.){ vec2 g=abs(fract(vec2(an*4.5,o.y*11.))-.5); c=mix(c,vTop*.35,step(.34,g.x)*.55); c=mix(c,vec3(.92,.88,.8),step(.38,g.y)*.5); } else if(pt==4.) c=abs(o.x)>.175?vLow*.8+.05:c;
      else if(pt==5.){ float n=pn(vec2(an*7.,o.y*15.)),n2=pn(vec2(an*11.+9.,o.y*24.)); c=mix(c,vec3(.93,.87,.74),smoothstep(.56,.6,n)); c=mix(c,vec3(.12,.34,.20),smoothstep(.66,.7,n2)); } if(pt==3.||pt==5.||pt==6.){ float p=smoothstep(.0035,.002,abs(o.x-.011))*f; c*=1.-.35*p; c=mix(c,vec3(.93),step(length(vec2(o.x,fract(o.y*11.)/11.-.045)),.0052)*f); }
      c*=1.-.16*smoothstep(.55,.9,vI.z); float w=smoothstep(vK.x-.42,vK.x-.62,o.y); pHt=(pn(vec2(an*5.+sd*9.,o.y*(9.+9.*w)+an*3.))*.0062+pn(vec2(o.x*26.+o.y*21.,o.y*17.-o.x*9.+sd*20.))*.0034*(1.+w)); pRo=.9; }
    else if(S<2.5){ c=vLow; float bl=step(vLow.r*1.12,vLow.b); float n=pn(o.xy*vec2(260.,190.)); c*=mix(1.,.86+.24*n,bl); c*=1.+bl*.45*smoothstep(.10,.0,abs(abs(o.x)-.11))*smoothstep(.35,.6,o.y)*smoothstep(.95,.75,o.y)*step(0.,o.z); float se=smoothstep(.004,.002,abs(abs(o.x)-.165)); c*=1.-.2*se; c*=1.-.14*smoothstep(.6,.95,vI.z); pHt=pn(vec2(o.x*17.+o.z*9.,o.y*24.+o.x*20.))*.0060*(.5+smoothstep(.22,.05,o.y)+smoothstep(.16,.0,abs(o.y-.5)))+pn(vec2(o.x*31.,o.y*13.))*.0024; pRo=.92; }
    else if(S<3.5){ c=SK[sk]; vec3 e=vF.xyz; vec2 p=vec2(abs(o.x),o.y); float hd=smoothstep(vK.x-.055,vK.x-.03,o.y)*step(.05,o.z); vec3 k=c; bool fem=who>3; pRo=.52; c*=.94+.12*pn(o.xy*vec2(60.,50.)); 
      if(hd>0.){ float dk=dot(k,vec3(.4)); vec2 b=(p-vec2(e.x+.002,e.y+(fem?.0215:.0185))); b.y+=b.x*b.x*9.-b.x*.05; float br=(1.-smoothstep(.55,1.05,length(b/vec2(.021,fem?.0030:.0046))))*step(.06,o.z); vec3 hc=HR[hr]; c=mix(c,mix(hc,k*.35,.35),br*(.72+.28*pn(vec2(o.x*900.,o.y*300.))));
        vec2 l=vec2(o.x/vK.z,(o.y-vK.x)); float lp=1.-smoothstep(.75,1.05,length(vec2(l.x,(l.y+.0008-.0016*cos(l.x*6.))/.0088))); c=mix(c,mix(k*vec3(.86,.52,.48),fem&&fract(vI.w*7.)>.4?vec3(.50,.055,.075):k*vec3(.86,.52,.48),.6),lp*.85); c*=1.-.55*lp*smoothstep(.0014,.0004,abs(l.y-.0004+.0022*l.x*l.x*-1.));
        float ck=exp(-dot((p-vec2(e.x+.011,e.y-.036))/vec2(.017,.014),(p-vec2(e.x+.011,e.y-.036))/vec2(.017,.014))); c=mix(c,k*vec3(1.05,.74,.68),ck*.42); float ns=exp(-dot((p-vec2(0.,e.y-.036))/vec2(.013,.010),(p-vec2(0.,e.y-.036))/vec2(.013,.010))); c=mix(c,k*vec3(1.02,.78,.72),ns*.35); vec2 ey=(p-vec2(e.x,e.y+.001))/vec2(.0190,.0098); float li=length(ey); c*=1.-(fem?.72:.42)*smoothstep(1.32,.82,li)*step(o.y,e.y+.012)*(o.y>e.y?1.:.35);
        if(!fem){ float jw=smoothstep(e.y-.045,e.y-.062,o.y)*(1.-lp)*smoothstep(.0,.02,length(vec2(o.x,(o.y-vK.x)*1.2))-.006+.012); float bd=pb(256.)?.86:.16; c=mix(c,mix(hc,k*.3,.25),jw*bd*(.7+.3*pn(o.xy*vec2(520.,420.)))); if(pb(256.)) pRo=.8; } } }
    else if(S<4.5){ c=HR[hr]; float st=pn(vec2(an*34.+sin(o.y*19.+an*2.)*1.3,o.y*2.6)),s2=pn(vec2(an*96.+sin(o.y*23.)*1.8,o.y*4.1)); c*=.62+.52*st+.30*s2; pHt=(st*.6+s2*.4)*.0030; pRo=.58; }
    else if(S<8.5){ float r=length(vEy); vec3 ir=mix(vec3(.10,.05,.025),mix(vec3(.10,.17,.22),vec3(.12,.15,.06),step(.5,fract(vI.w*5.))),step(.62,fract(vI.w*9.))*step(float(sk),1.5)); c=mix(vec3(.62,.58,.55),ir*(.6+1.2*smoothstep(.1,.42,r)),1.-smoothstep(.40,.45,r)); c*=smoothstep(.16,.20,r); c*=1.-.45*smoothstep(.0,.75,vEy.y); pRo=.06; }
    else if(S<9.5){ vec3 k=fract(vI.w*13.)>.55?vec3(.86,.85,.82):fract(vI.w*13.)>.25?vec3(.045,.045,.05):vTop*.6; c=k; float so=1.-smoothstep(.019,.022,o.y); c=mix(c,vec3(.88,.87,.84),so); c*=1.-.35*smoothstep(.003,.001,abs(o.y-.0215)); pRo=.7; if(pb(1024.)){ c=SK[sk]*(.9+.1*so); pRo=.55; } }
    else if(S<10.5){ c=mix(vec3(.035,.06,.12),mix(vec3(.55,.05,.05),vec3(.72,.70,.64),step(.6,fract(vI.w*3.))),step(.35,fract(vI.w*3.))); pRo=.9; } else if(S<11.5){ c=mix(vec3(.72,.60,.40),vec3(.86,.82,.72),step(.5,fract(vI.w*3.)))*(.85+.2*pn(vec2(an*60.,o.y*300.))); float bn=smoothstep(.012,.010,abs(o.y-vF.y-.052)); c=mix(c,vec3(.06,.04,.035),bn*step(length(vec2(o.x,o.z-.11)),.125)); pRo=.95; } else if(S<12.5){ c=vec3(.012); pRo=.05; } else if(S<13.5){ c=vec3(.015); pRo=.15; } else { c=mix(vec3(.045),mix(vec3(.24,.11,.05),vec3(.10,.16,.12),step(.5,fract(vI.w*6.))),step(.4,fract(vI.w*6.))); pRo=.7; }
    if(sk>5){ c=SK[sk]*(.74+.40*pn(o.xy*34.)); pRo=.30; } float ao=vI.y; return c*mix(mix(vec3(.62,.36,.30),vec3(.42),step(.5,abs(S-3.))),vec3(1.),ao*ao*.4+ao*.6); }`;var To=(o={})=>{let t=0;for(let e in n0)o[e]&&(t|=n0[e]);return{who:o.who??0,top:new Pt(o.top??15263456),low:new Pt(o.low??2898512),skin:o.skin??0,hair:o.hair??1,bits:t,style:o.style??10,pat:o.pat??0,seed:o.seed??.3}};var Jg={f:To({who:4,top:15855334,low:2833237,long:1,skin:0,hair:1,style:13,seed:.62}),m:To({who:0,top:1908774,low:4019318,long:1,skin:0,hair:1,style:10,pat:0,seed:.62})};var s0=[[[.95,.9,.8],[.93,.9,.84],[.8,.7,.52]],[[.95,.95,.93],[.1,.3,.62],[.95,.95,.93]],[[.95,.93,.9],[.86,.3,.2],[.95,.93,.9]]],Ui=[.34,.2,.11],r0=[.86,.86,.84];function iu(o){let t=new bt;for(let n of[-1,1]){t.box(n*.31,.27,.05,.05,.06,1.92,0,r0);for(let i of[-.72,.84])t.box(n*.31,0,i,.05,.28,.05,0,r0)}t.box(0,.31,.42,.6,.085,1.16,0,o[0]);let e=new Lt(.6,.085,.8).translate(0,.0425,-.4).rotateX(.42).translate(0,.31,-.16);return t.geo(e,o[0]),t.geo(new Lt(.44,.07,.24).translate(0,.11,-.62).rotateX(.42).translate(0,.31,-.16),o[1]),t.build()}function su(o){let t=new bt,e=8,n=1.42;t.geo(new ut(.028,.028,2.45,6).translate(0,1.22,0),Ui),t.geo(new ut(.22,.25,.09,10).translate(0,.045,0),[.5,.5,.48]);for(let i=0;i<e;i++){let s=i/e*6.2832,r=(i+1)/e*6.2832,a=(g,v,R)=>[Math.sin(g)*v,R,Math.cos(g)*v],c=i%2?o[1]:o[2],l=(s+r)/2,f=[Math.sin(l)*.36,.93,Math.cos(l)*.36],h=f.map(g=>-g),u=[0,0];t.tri([0,2.62,0],a(s,n,2.1),a(r,n,2.1),f,u,u,u,c),t.tri([0,2.6,0],a(r,n,2.08),a(s,n,2.08),h,u,u,u,c.map(g=>g*.62));let d=[a(s,n,1.93),a(r,n,1.93),a(r,n,2.1),a(s,n,2.1)],p=[Math.sin(l),0,Math.cos(l)];t.quad(...d,p,[u,u,u,u],c)}return t.geo(new Et(.05,6,5).translate(0,2.66,0),Ui),t.build()}function ru(o){let t=new bt,e=2.9,n=2.6,i=2.45;for(let s of[-1,1])for(let r of[-1,1])t.box(s*(e/2-.06),0,r*(n/2-.06),.11,i,.11,0,Ui);t.box(0,i,0,e+.24,.09,n+.24,0,o[0]);for(let s of[-1,1])t.box(0,i-.2,s*(n/2+.07),e+.2,.22,.03,0,o[1]);for(let s of[-1,1])t.box(s*(e/2+.07),i-.2,0,.03,.22,n+.2,0,o[1]);t.box(0,.05,-n/2+.05,e-.2,i-.1,.04,0,o[0]);for(let s of[-1,1])for(let r=0;r<4;r++)t.box(s*(e/2-.05),.05,-n/2+.18+r*.13,.05+r%2*.05,i-.15,.12,0,r%2?o[0].map(a=>a*.88):o[0]);for(let s of[-1,1])for(let r=0;r<2;r++)t.box(s*(e/2-.05),.05,n/2-.2-r*.12,.06+r*.05,i-.15,.11,0,o[1]);t.box(0,.05,-.62,2.2,.34,.86,0,Ui),t.box(0,.39,-.62,2.16,.14,.84,0,o[0]),t.box(0,.5,-1,2.16,.42,.16,0,o[0]);for(let s of[-.75,.75])t.box(s,.54,-.84,.42,.32,.12,0,o[1]);return t.box(.2,.05,.34,.7,.34,.5,0,Ui),t.geo(new ut(.1,.08,.2,8).translate(.3,.49,.34),[.75,.76,.78]),t.build()}var ou=()=>oe(new ye({color:16777215,roughness:.82,metalness:0,vertexColors:!0}),{key:"metal",name:"cloth"});function o0(o,t,e){var l,f;let n=o.lou||[],i=ou(),s={},r=[];for(let h=0;h<n.length;h+=4){let u=n[h+3]%10,d=n[h+3]/10|0;if(u>3)continue;(s[l=(u===1?0:u)+"_"+d+"_"+Math.floor(n[h]/90)+"_"+Math.floor(n[h+1]/90)]||(s[l]=[])).push(h)}let a={},c=new Ft;for(let h in s){let[u,d]=h.split("_").map(Number),p=a[f=u+"_"+d]||(a[f]=[iu,null,su,ru][u](s0[d]||s0[0])),g=new Se(p,i,s[h].length);s[h].forEach((v,R)=>g.setMatrixAt(R,c.makeRotationY(n[v+2]).setPosition(n[v],.15,n[v+1]))),g.castShadow=g.receiveShadow=!0,g.userData.small=1,u!==3&&(g.userData.kd=u?"paras":"loung"),g.computeBoundingSphere(),t(g),r.push(g)}if(e.length){let h=new bt,u=[0,0];for(let p of e){let g=p.length/2;for(let v=0;v<g;v++){let R=(v+1)%g,M=p[v*2],x=p[v*2+1],m=p[R*2],w=p[R*2+1],A=Math.hypot(m-M,w-x);if(!(A<.05))for(let b of[1,-1]){let E=[M,.47,x],S=[m,.47,w],U=[m,.56,w],C=[M,.56,x],y=[(w-x)/A*b,0,-(m-M)/A*b];b>0?h.quad(E,S,U,C,y,[u,u,u,u],[.12,.55,.62]):h.quad(S,E,C,U,y,[u,u,u,u],[.12,.55,.62])}}}let d=new ue(h.build(),Nn(.35,3));d.userData.small=1,d.matrixAutoUpdate=!1,t(d),r.push(d)}return r}var a0=-3050,$s=250,Di=[1232,1103,970,838,706,573,440,305,169,65,15,10,8,3.5,2.5,-1,4,4,3,3.5,6.5,8,9.5,9.5,11,15,20,22];var Ro={uRn:{value:null},uRd:{value:null},uRk:{value:0},uRday:{value:new k(1,1,1)},uAxT:{value:Di}},au=`uniform float uAxT[${Di.length}]; varying vec4 vAx; varying float vOut;`,lu=`{ mat4 mq=modelMatrix;
#ifdef USE_INSTANCING
 mq=modelMatrix*instanceMatrix;
#endif
 vec3 o0=mq[3].xyz; float k0=clamp((o0.z+${-a0}.)/${$s}.,0.,${Di.length-1.001}); int i0=int(k0); float a0=uAxT[i0],b0=uAxT[i0+1]; vAx.x=mix(a0,b0,k0-float(i0)); vAx.y=(b0-a0)/${$s}.; vAx.z=smoothstep(78.,44.,abs(o0.x-vAx.x))*step(-3040.,o0.z)*step(o0.z,3600.); vec2 hd=normalize(mq[2].xz+vec2(1e-5)); vAx.w=smoothstep(.2,.8,hd.y*hd.y); /* halls and garages stand far off the map and have lamps of their own */ vOut=step(abs(o0.x),5000.)*step(abs(o0.z),9000.); }`,l0=`uniform sampler2D uRn,uRd; uniform float uRk; uniform vec3 uRday;
vec4 stRow(vec2 p,vec2 q,float y,float qy,float b){ float sd=q.x<0.?-1.:1.,d=min((30.-sd*clamp(p.x,-22.,22.))/max(abs(q.x),.02),150.),s=p.y+q.y*d,t=(y-1.2+qy*d)/30.; float fw=length(vec2(dFdx(s),dFdy(s))),l=clamp(max(b,log2(fw*.62+.001)),0.,6.); float v=sqrt(clamp((t+.1)/2.7,.0006,1.)); vec2 u=vec2((s+3040.)/6656.,(sd>0.?0.:.5)+clamp(v*.5,.008+.002*l*l,.492-.002*l*l)); vec4 c=vec4(0.); if(uNight>.01){ vec4 e=textureLod(uRn,u,l); c+=vec4(e.rgb*e.rgb*8.*uNight,e.a*uNight); } if(uNight<.99){ vec4 e=textureLod(uRd,u,l); c+=vec4(e.rgb*e.rgb*8.*uRday*(1.-uNight),e.a*(1.-uNight)); } return c*smoothstep(2.6,2.2,t); }
`,cu=`varying vec4 vAx; varying float vOut;
`+l0+`vec4 street(vec3 p,vec3 Q,float b){ vec4 c=vec4(0.); /* straight down the street one side does not end where the other begins */ if(vAx.z>.01){ vec2 a=normalize(vec2(vAx.y,1.)); vec2 r=vec2(p.x-vAx.x,0.); vec2 q=vec2(Q.x*a.y-Q.z*a.x,Q.x*a.x+Q.z*a.y); float fx=smoothstep(0.,.16,abs(q.x)); c+=vAx.z*fx*stRow(vec2(r.x*a.y,p.z),q,p.y,Q.y,b); }
  if(vAx.z<.99){ vec4 e=vec4(0.); if(vAx.w>.01) e+=vAx.w*stRow(vec2(0.,mod(p.z,2400.)-600.),Q.xz,p.y,Q.y,b); if(vAx.w<.99) e+=(1.-vAx.w)*stRow(vec2(0.,mod(p.x,2400.)-600.),vec2(-Q.z,Q.x),p.y,Q.y,b); c+=e*.75*(1.-vAx.z); } return c; }`,c0=`uniform float uAxT[${Di.length}];
`+l0+`vec3 axis(vec3 p){ float k=clamp((p.z+${-a0}.)/${$s}.,0.,${Di.length-1.001}); int i=int(k); float a=uAxT[i],b=uAxT[i+1]; float x=mix(a,b,k-float(i)); return vec3(x,(b-a)/${$s}.,smoothstep(44.,27.,abs(p.x-x))*step(-3040.,p.z)*step(p.z,3600.)); }
vec2 along(vec3 ax,vec2 q){ vec2 a=normalize(vec2(ax.y,1.)); return vec2(q.x*a.y-q.y*a.x,q.x*a.x+q.y*a.y); }`;var js="float hh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }",hu="vec3 water(){ vec3 v=normalize(cameraPosition-vWp); float d=distance(cameraPosition,vWp),far=smoothstep(22.,90.,d); if(vWp.y<.45) return vec3(.030,.062,.058); vec2 p=vWp.xz-v.xz/max(v.y,.35)*.75; vec2 q=p*1.15; float w1=sin(q.x*2.1+1.3*sin(q.y*1.7+uT*.6)),w2=sin(q.y*2.3+1.3*sin(q.x*1.9-uT*.5)),w3=sin((q.x+q.y)*1.6+1.2*sin((q.x-q.y)*1.5+uT*.45)); float net=pow(1.-min(min(abs(w1),abs(w2)),abs(w3)),7.); net=mix(net,.35,far); vec2 g=abs(fract(p*2.5)-.5); float ln=smoothstep(.44,.49,max(g.x,g.y))*(1.-smoothstep(6.,22.,d)); return mix(vec3(.022,.30,.40),vec3(.16,.70,.76),.30+.62*net)*(1.-.22*ln); }",fu=o=>{for(let t in o)o[t].name=t;return o};function h0(o){let t=e=>new ye(e);return fu({road:oe(t({map:o.road,normalMap:o.road_n,roughness:.9}),{key:"road",ground:1,glow:2.1,beam:2.4,uniforms:Ro,fh:`
uniform vec3 uHaze;
#define TAPS `+(o.few?2:4)+`
`+c0+js,color:`float n1=vn(vWp.xz*.05),n2=vn(vWp.xz*.6),n3=vn(vWp.zx*.017+7.); float dc=distance(cameraPosition,vWp),ck=1.; if(dc<140.) ck=mix(texture2D(uDet,vWp.zx*.083).b,1.,smoothstep(90.,140.,dc)); float ck2=texture2D(uDet,vWp.xz*.37+.3).b; float crk=smoothstep(.40,.16,ck)*smoothstep(.40,.62,n3+n1*.35);
 vec2 pc=floor(vWp.xz/vec2(5.,9.)),pf=abs(fract(vWp.xz/vec2(5.,9.))-.5); float pr=hh(pc+3.),pin=step(.955,pr)*step(max(pf.x/(.28+.2*hh(pc)),pf.y/(.22+.25*hh(pc+9.))),1.),ped=step(.955,pr)*smoothstep(.06,.0,abs(max(pf.x/(.28+.2*hh(pc)),pf.y/(.22+.25*hh(pc+9.)))-1.));
 diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.333))),diffuseColor.rgb,.4)*vec3(2.02,1.97,1.90)*(.66+.42*n1+.16*n2)*(.82+.36*ck2); diffuseColor.rgb*=1.-.62*crk; diffuseColor.rgb*=1.-.30*pin; diffuseColor.rgb*=1.-.45*ped; float wt=smoothstep(.25,.85,n1*.7+n2*.35)*(.55+.45*vn(vWp.xz*vec2(3.1,.7))),fl0=smoothstep(.60,.70,vn(vWp.zx*vec2(.045,.16)+3.)*.72+n2*.30+.10*crk); diffuseColor.rgb*=1.-uNight*(.20*wt+.45*fl0);`,rough:"roughnessFactor*=mix(1.,.5,smoothstep(.1,.95,n1*.7+n2*.4)*(.35+.65*uNight)); roughnessFactor=mix(roughnessFactor,.45,crk*.7+pin*.25);",emit:`if(uNight>.02){ vec3 vd=normalize(cameraPosition-vWp); float cv=clamp(vd.y,0.,1.),gz=pow(1.-cv,3.2),F=.025+.975*pow(1.-cv,5.); float fl=fl0*uNight; vec3 ax=axis(vWp); ax.z*=step(.5,uRk); vec3 st=vec3(0.); if(ax.z<.99||cv>.0) for(int i=1;i<4;i++) st+=cityGlow(vWp-vec3(vd.x,0.,vd.z)*float(i)*8.5); totalEmissiveRadiance+=st*.27*gz*uNight*(.10+.95*max(wt,fl))*mix(1.,.45,ax.z);
 if(ax.z>.01){ vec3 Nw=inverseTransformDirection(normal,viewMatrix); vec3 N=normalize(vec3(Nw.x*mix(.16,.02,fl),1.,Nw.z*mix(.16,.02,fl))),Q=reflect(-vd,N); Q.y=max(Q.y,.004); vec2 q=along(ax,Q.xz),r=vec2((vWp.x-ax.x),vWp.z); float b=mix(2.3,.2,fl),sp=mix(.55,.05,fl); vec3 m=vec3(0.); float a=0.; for(int i=0;i<TAPS;i++){ float k=(float(i)+.5)/float(TAPS); vec4 c=stRow(r,q,1.2,Q.y*(1.+sp*(k-.3)*2.)+sp*.10*k,b); m+=c.rgb*(1.+3.2*max(c.r,max(c.g,c.b))); a+=c.a; } m=min(m/float(TAPS),vec3(5.)); a/=float(TAPS); m+=uHaze*(1.-a)*.25; totalEmissiveRadiance+=m*F*ax.z*uNight*mix(.22+.75*wt,1.15,fl); } }`}),walk:oe(t({map:o.pave,normalMap:o.pave_n,normalScale:new rt(.8,.8),roughness:.78}),{key:"walk",ground:1,glow:1.25,fh:js,color:"float n1=vn(vWp.xz*.09),n2=vn(vWp.xz*.9); vec2 bg=abs(fract(vWp.xz/vec2(7.2,7.2))-.5); float ln=smoothstep(.445,.450,max(bg.x,bg.y)); vec3 gr=vec3(.30,.235,.20)*(.35+1.3*texture2D(uDet,vWp.xz*.42).g); vec3 pv=diffuseColor.rgb*vec3(2.55,2.32,2.02); diffuseColor.rgb=mix(pv,gr*1.25,ln)*(.80+.26*n1+.12*n2); float gum=smoothstep(.80,.86,vn(vWp.xz*9.))*.13; diffuseColor.rgb*=1.-gum;",rough:"roughnessFactor=mix(roughnessFactor*(.85+.25*n2),.38,ln*.8);",normal:"normal=normalize(mix(normal,nonPerturbedNormal,ln));"}),beds:oe(t({map:o.soil,normalMap:o.soil_n,roughness:1}),{key:"beds",ground:1,uniforms:{uGr:{value:o.grass}},fh:"uniform sampler2D uGr;"+js,color:"float n1=vn(vWp.xz*.13),n2=vn(vWp.xz*1.9),n3=vn(vWp.xz*9.); float gr=smoothstep(.36,.52,n1+.12*n2)*step(-4500.,vWp.z); vec3 gt=texture2D(uGr,vWp.xz*.31).rgb; float gl=dot(gt,vec3(.35,.5,.15)); vec3 gs=mix(vec3(.10,.19,.035),vec3(.24,.32,.09),n2*.5+n1*.3)*(.25+3.*gl); diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.35,.92,.76),gs,gr);"}),stone:oe(t({color:15130575,roughness:.62,vertexColors:!1}),{key:"stone",glow:1.5,color:"diffuseColor.rgb*=.80+.40*texture2D(uDet,vec2(vWp.x+vWp.z,vWp.y)*.5).r;"}),conc:oe(t({color:12169894,roughness:.85,vertexColors:!0}),{key:"conc",fh:"uniform mediump sampler2DArray uWall;",color:"vec3 gn=abs(normalize(cross(dFdx(vWp),dFdy(vWp)))); vec2 cu=gn.y>.6?vWp.xz:gn.x>gn.z?vWp.zy:vWp.xy; diffuseColor.rgb*=texture(uWall,vec3(cu*.36,gn.y>.6?0.:4.)).rgb*2.5;"}),metal:oe(t({color:16777215,roughness:.42,metalness:.65,vertexColors:!0}),{key:"metal"}),hedge:oe(t({map:o.hedge,vertexColors:!0,roughness:.95}),{key:"hedge",glow:1.5,vh:qa,v:"if(uSqN>.5&&transformed.y>.32) transformed.y=mix(transformed.y,.37+.06*fract(transformed.x*3.1+transformed.z*5.3),squash(transformed.xz));"}),dark:oe(t({color:2829617,roughness:.5,metalness:.5}),{key:"dark"}),glow:new He({vertexColors:!0}),glass:new ye({color:11125964,roughness:.08,metalness:.3,transparent:!0,opacity:.28,side:pn,depthWrite:!1})})}function Nn(o=.35,t=3){let e=new He({vertexColors:!0});return e.name="gl"+o+"_"+t,e.customProgramCacheKey=()=>"gl"+o+t,e.onBeforeCompile=n=>{n.uniforms.uNight=re.uNight,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=mix(${o.toFixed(2)},${t.toFixed(2)},uNight);`)},e}function f0(o,t,e,n,i,s){var _t;let r=(H,q,J=1,st=0)=>{let tt=new ue(H,q);return tt.receiveShadow=!!J,tt.castShadow=!!st,tt.matrixAutoUpdate=!1,o.add(tt),tt},a=t.HB,c=s?380:210,l=(H,q,J,st)=>{let[tt,$,ct,ot]=t.b,ft=(gt,xt,St)=>Math.abs(gt-St)<.06&&Math.abs(xt-St)<.06;return ft(H,J,tt)||ft(H,J,ct)||ft(q,st,$)||ft(q,st,ot)};for(let H of[r(Ln(t.road,0,.16),e.road),r(Ln(t.walk,.15,.3),e.walk),r(Ln(t.beds,.34,.3),e.beds)])H.renderOrder=60;let f=new bt,h=(H,q,J,st,tt)=>ie(H,!1,($,ct,ot,ft,gt,xt,St,zt)=>{if(l($,ct,ot,ft))return;let Vt=tt?-1:1,ae=(ot-$)*xt-(ft-ct)*gt>0!=!!tt,$t=[$,q,ct],le=[ot,q,ft],te=[ot,J,ft],xe=[$,J,ct],Ne=[[zt,0],[zt+St,0],[zt+St,J-q],[zt,J-q]];ae?f.quad($t,le,te,xe,[gt*Vt,0,xt*Vt],Ne,st):f.quad(le,$t,xe,te,[gt*Vt,0,xt*Vt],Ne,st)});t.curb.forEach(H=>{h(H,-.02,.15,[1,.98,.94],1),h(H,-.02,.15,[1,.98,.94])});let u=(H,q,J,st,tt)=>{let $=mn(H,st);h($,q,J,tt),h(H,q,J,tt,1);let ct=H.length/2;for(let ot=0;ot<ct;ot++){let ft=(ot+1)%ct;if(l(H[ot*2],H[ot*2+1],H[ft*2],H[ft*2+1]))continue;let gt=[H[ot*2],J,H[ot*2+1]],xt=[H[ft*2],J,H[ft*2+1]],St=[$[ft*2],J,$[ft*2+1]],zt=[$[ot*2],J,$[ot*2+1]],Vt=[[0,0],[0,0],[0,0],[0,0]];(xt[0]-gt[0])*(St[2]-gt[2])-(St[0]-gt[0])*(xt[2]-gt[2])<0?f.quad(gt,xt,St,zt,[0,1,0],Vt,tt):f.quad(zt,St,xt,gt,[0,1,0],Vt,tt)}};t.bedr.forEach(H=>u(H,0,.44,.2,[.92,.86,.76])),t.pools.forEach(H=>u(H.r,0,.62,.45,[1.12,1.06,.95]));let d=new bt;{let H=new Set;for(let $=0;$<t.boll.length;$+=2)for(let ct=-2;ct<3;ct++)for(let ot=-2;ot<3;ot++)H.add(Math.round(t.boll[$]/16)+ct+","+(Math.round(t.boll[$+1]/16)+ot));let q=s?77:5,J=i?0:2200,st=()=>(q=q*16807%2147483647)/2147483647,tt=$=>{let ct=Math.floor($),ot=$-ct,ft=xt=>Math.abs(Math.sin(xt*127.1)*43758.5453)%1,gt=ot*ot*(3-2*ot);return ft(ct)+(ft(ct+1)-ft(ct))*gt};t.bedr.forEach(($,ct)=>{let ot=mn($,-.85),ft=ot.length/2,gt=In($)>0?1:-1,xt=0;for(let St=0;St<ft&&J>0;St++){let zt=(St+1)%ft,Vt=ot[St*2],ae=ot[St*2+1],$t=ot[zt*2]-Vt,le=ot[zt*2+1]-ae,te=Math.hypot($t,le),xe=$t/te,Ne=le/te,or=$[zt*2]-$[St*2],G0=$[zt*2+1]-$[St*2+1];if(te<.5||or*$t+G0*le<=0){xt+=te||0;continue}let zo=Ne*gt,ko=-xe*gt,ar=Math.max(1,Math.round(te/2.4));for(let Xi=0;Xi<ar;Xi++){let ri=te*Xi/ar,oi=te*(Xi+1)/ar,Bo=xt+(ri+oi)/2,V0=Math.floor(Bo/22),Yi=tt(V0*3.7+ct*11.3),W0=tt(Bo/11+ct*5.1),Ki=Vt+xe*(ri+oi)/2,lr=ae+Ne*(ri+oi)/2;if(W0<.4||l($[St*2],$[St*2+1],$[zt*2],$[zt*2+1])||Math.abs(lr-52.8)<6&&Ki>26&&Ki<50||e0(Ki,lr,1)||!H.has(Math.round(Ki/16)+","+Math.round(lr/16)))continue;J--;let Un=.68+Yi*.4,Dn=.85+st()*.2,Qe=(kt,ce,de)=>{let ke=kt?oi:ri;return[Vt+xe*ke+zo*ce,de,ae+Ne*ke+ko*ce]},Ho=(xt+ri)/1.9,Go=(xt+oi)/1.9,Vo=(kt,ce,de,ke,Fe,ai,hr)=>{let Wo=(ce[1]-kt[1])*(de[2]-kt[2])-(ce[2]-kt[2])*(de[1]-kt[1]),On=(ce[2]-kt[2])*(de[0]-kt[0])-(ce[0]-kt[0])*(de[2]-kt[2]),yn=(ce[0]-kt[0])*(de[1]-kt[1])-(ce[1]-kt[1])*(de[0]-kt[0]);Wo*Fe[0]+On*Fe[1]+yn*Fe[2]>0?d.quad(kt,ce,de,ke,Fe,ai,hr):d.quad(ke,de,ce,kt,Fe,ai.slice().reverse(),hr)},cr=(kt,ce)=>{for(let de=0;de<kt.length-1;de++){let[ke,Fe,ai,hr=0,Wo=1]=kt[de],[On,yn,qo,zu=0,ku=1]=kt[de+1],fr=Math.hypot(On-ke,yn-Fe)||1,q0=[-(yn-Fe)/fr*zo,(On-ke)/fr+.25,-(yn-Fe)/fr*ko];Vo(Qe(0,ke,Fe),Qe(1,ke,Fe),Qe(1,On,yn),Qe(0,On,yn),q0,[[Ho,1-ai],[Go,1-ai],[Go,1-qo],[Ho,1-qo]],ce)}};if(Yi<.72){cr([[-.44,.3,0],[-.47,Un-.12,.17],[-.33,Un,.2],[.33,Un,.33],[.47,Un-.12,.36],[.44,.3,.49]],[Dn,Dn*1.05,Dn*.9]);for(let[kt,ce]of[[0,-1],[1,1]])Vo(Qe(kt,-.45,.3),Qe(kt,.45,.3),Qe(kt,.38,Un-.03),Qe(kt,-.38,Un-.03),[xe*ce,.2,Ne*ce],[[0,.95],[.45,.95],[.45,.6],[0,.6]],[Dn,Dn,Dn*.9])}Yi<.36?cr([[.42,.32,.52],[.46,.55,.64],[.66,.58,.84],[.8,.34,.98]],[1.15,1.1,1.1]):Yi>.72&&cr([[-.6,.33,.52],[-.45,.56,.62],[.1,.64,.8],[.6,.54,.9],[.76,.33,.98]],[1.15,1.1,1.1])}xt+=te}})}if(d.p.length)for(let H of Fi(d.build(),420))r(H,e.hedge,1,0);let p=new bt,g=t.mark;for(let H=0;H<g.length;H+=6){let[q,J,st,tt,$,ct]=g.slice(H,H+6),ot=Math.hypot(st,tt)||1,ft=-tt/ot*$,gt=st/ot*$,xt=.012,St=ct?[.86,.6,.12]:[.82,.81,.78];p.quad([q-st-ft,xt,J-tt-gt],[q-st+ft,xt,J-tt+gt],[q+st+ft,xt,J+tt+gt],[q+st-ft,xt,J+tt-gt],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],St)}let v=oe(new ye({vertexColors:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),{key:"paint",name:"paint",ground:1,glow:1.3,fh:js,color:"float w1=texture2D(uDet,vWp.xz*.33).b,w2=vn(vWp.xz*.35); if(w1<.20+.16*w2) discard; diffuseColor.rgb*=.70+.22*w2+.25*w1;"});r(p.build(),v).renderOrder=61,r(Ln(t.deck,a,.3),e.walk);let R=Ln(t.deck,a-.62,.3),M=R.index.array;for(let H=0;H<M.length;H+=3){let q=M[H];M[H]=M[H+1],M[H+1]=q}let x=R.attributes.normal.array;for(let H=1;H<x.length;H+=3)x[H]=-1;R.setAttribute("color",new wt(new Float32Array(x.length).fill(.75),3)),r(R,e.conc,1,1),t.deckr.forEach(H=>{h(H,a-.62,a+.02,[.95,.92,.88]),h(H,a-.62,a+.02,[.95,.92,.88],1)});let m=new bt,w=new bt,A=new bt,b=(H,q,J,st,tt,$)=>{let ct=J[0]-q[0],ot=J[1]-q[1],ft=J[2]-q[2],gt=Math.hypot(ct,ot,ft),xt=new Lt(st,tt,gt),St=new Ft().lookAt(new k(...J),new k(...q),new k(0,1,0));xt.applyMatrix4(St).translate((q[0]+J[0])/2,(q[1]+J[1])/2,(q[2]+J[2])/2),H.geo(xt,$)},E=(H,q,J)=>{let st=-(q[2]-H[2]),tt=q[0]-H[0],$=Math.hypot(st,tt)||1;w.quad(H,q,[q[0],q[1]+J,q[2]],[H[0],H[1]+J,H[2]],[st/$,0,tt/$],[[0,0],[1,0],[1,1],[0,1]])},S=[.72,.74,.77];t.rail.forEach(H=>{for(let q=0;q+3<H.length;q+=2){let J=[H[q],a,H[q+1]],st=[H[q+2],a,H[q+3]],tt=Math.hypot(st[0]-J[0],st[2]-J[2]);if(tt<.1)continue;let $=(ot,ft)=>[ot[0],ot[1]+ft,ot[2]];b(m,$(J,1.22),$(st,1.22),.07,.07,S),E($(J,.1),$(st,.1),1.05),b(A,$(J,-.32),$(st,-.32),.62,.1,[1,.42,.75]);let ct=Math.ceil(tt/2.2);for(let ot=0;ot<=ct;ot++)m.box(J[0]+(st[0]-J[0])*ot/ct,a,J[2]+(st[2]-J[2])*ot/ct,.05,1.2,.05,0,S)}}),t.stairs.forEach(([H,q,J,st,tt,$,ct,ot])=>{J>$&&([H,q,J,st,tt,$]=[st,tt,$,H,q,J]);let ft=Math.hypot(st-H,tt-q),gt=Math.atan2(st-H,tt-q),xt=Math.round(($-.15)/.178),St=Math.cos(gt),zt=-Math.sin(gt),Vt=ot?[.45,.47,.5]:[.94,.9,.84];for(let ae=0;ae<xt;ae++){let $t=(ae+.5)/xt,le=.15+($-.15)*(ae+1)/xt;f.box(H+(st-H)*$t,le-.5,q+(tt-q)*$t,ct*2,.5,ft/xt+.02,gt,Vt),ot||f.box(H+(st-H)*($t-.47/xt),le-.03,q+(tt-q)*($t-.47/xt),ct*2,.034,.05,gt,[.4,.38,.36])}for(let ae of[-1,1]){let $t=ae*(ct+.05),le=[H+St*$t,.15,q+zt*$t],te=[st+St*$t,$,tt+zt*$t],xe=(Ne,or)=>[Ne[0],Ne[1]+or,Ne[2]];b(m,xe(le,1),xe(te,1),.1,.09,ot?[.08,.08,.09]:S),E(xe(le,.05),xe(te,.05),.9),ot&&b(A,xe(le,.12),xe(te,.12),.06,.06,[.5,.75,1])}}),t.piers.forEach(([H,q])=>{f.geo(new ut(.62,.62,a-.6,16).translate(H,(a-.6)/2,q),[.92,.88,.82]),f.box(H,a-1.3,q,2.4,.7,2.4,0,[.92,.88,.82])}),t.lifts.forEach(([H,q])=>{for(let[st,tt]of[[-1,-1],[1,-1],[1,1],[-1,1]])m.box(H+st*1.2,0,q+tt*1.2,.16,a+3.6,.16,0,S);m.box(H,a+3.5,q,2.8,.3,2.8,0,S),m.box(H,.15,q,2.2,.12,2.2,0,[.3,.3,.32]);let J=[[-1.2,-1.2],[1.2,-1.2],[1.2,1.2],[-1.2,1.2]];for(let st=0;st<4;st++){let tt=J[st],$=J[(st+1)%4];E([H+tt[0],2.9,q+tt[1]],[H+$[0],2.9,q+$[1]],a-2.9)}A.box(H,a+3.42,q,1.6,.06,1.6,0,[1,.9,.7])});let U=-.95;h(t.laker,U-.6,.15,[.86,.8,.7],1),h(t.laker,U-.6,.15,[.86,.8,.7]);let C=mn(t.laker,.32),y=new bt;{let H=C.length/2,q=0;for(let J=0;J<H;J++){let st=(J+1)%H,tt=[C[J*2],.15,C[J*2+1]],$=[C[st*2],.15,C[st*2+1]],ct=Math.hypot($[0]-tt[0],$[2]-tt[2]);if(ct<.05)continue;let ot=(xt,St)=>[xt[0],xt[1]+St,xt[2]];b(f,ot(tt,.98),ot($,.98),.3,.13,[1.16,1.1,1]),b(f,ot(tt,.08),ot($,.08),.34,.18,[1.16,1.1,1]);let ft=[-($[2]-tt[2])/ct,0,($[0]-tt[0])/ct];y.quad(ot(tt,.16),ot($,.16),ot($,.92),ot(tt,.92),ft,[[q,0],[q+ct,0],[q+ct,1],[q,1]],[1,1,1]);let gt=Math.floor((q+ct)/3.2)-Math.floor(q/3.2);for(let xt=1;xt<=gt;xt++){let St=((Math.floor(q/3.2)+xt)*3.2-q)/ct;f.box(tt[0]+($[0]-tt[0])*St,.1,tt[2]+($[2]-tt[2])*St,.42,1.12,.42,Math.atan2(ft[0],ft[2]),[1.16,1.1,1])}q+=ct}}let N=oe(new ye({color:14866886,roughness:.7,side:pn,alphaTest:.5}),{key:"balu",name:"balu",vh:"varying vec2 vU2;",v:"vU2=uv;",fh:"varying vec2 vU2;",color:"float bx=abs(fract(vU2.x*3.2)-.5), by=vU2.y; float pr=.13+.17*smoothstep(.02,.32,by)*(1.-smoothstep(.34,.72,by))+.10*((1.-smoothstep(.04,.10,by))+smoothstep(.90,.96,by)); diffuseColor.a=step(bx,pr); diffuseColor.rgb*=.55+.55*sqrt(max(0.,1.-pow(bx/pr,2.)));"});r(y.build(),N);let O=[...Fi(f.build(),c).map(H=>r(H,e.conc,1,1)),...Fi(m.build(),c).map(H=>r(H,e.metal,1,1))];O.forEach(H=>{H.userData.small=1});let _=r(w.build(),e.glass,0);_.renderOrder=4,r(A.build(),Nn(.4,2.1),0);let T=[],P=[],F=(H,q)=>(H.userData.kd=q,T.push(H),H),L=(H,q,J,st,tt=1)=>{let $=new Se(H,q,J),ct=new Ft;for(let ot=0;ot<J;ot++)st(ct,ot),$.setMatrixAt(ot,ct);return $.castShadow=!!tt,$.receiveShadow=!0,$.matrixAutoUpdate=!1,J&&($.computeBoundingSphere(),o.add($)),$},D=new bt;{let H=[.035,.05,.045],q=[1.1,1.1,1.08];for(let[J,st,tt]of[[0,.62,H],[.62,.7,q],[.7,.76,H],[.76,.84,q],[.84,.95,H]])for(let $=0;$<6;$++){let ct=$*1.0472,ot=ct+1.0472,ft=(gt,xt)=>[Math.cos(gt)*.105,xt,Math.sin(gt)*.105];D.quad(ft(ot,J),ft(ct,J),ft(ct,st),ft(ot,st),[Math.cos(ct+.52),0,Math.sin(ct+.52)],[[0,0],[1,0],[1,1],[0,1]],tt)}for(let J=0;J<6;J++){let st=J*1.0472,tt=st+1.0472;D.tri([0,1,0],[Math.cos(tt)*.105,.95,Math.sin(tt)*.105],[Math.cos(st)*.105,.95,Math.sin(st)*.105],[0,1,0],[0,0],[0,0],[0,0],[.5,.5,.5])}}let G=D.build(),I={};for(let H=0;H<t.boll.length;H+=2)(I[_t=Math.floor(t.boll[H]/400)+","+Math.floor(t.boll[H+1]/130)]||(I[_t]=[])).push(t.boll[H],t.boll[H+1]);let B=Object.values(I).map(H=>{let q=L(G,e.metal,H.length/2,(J,st)=>J.makeTranslation(H[st*2],.15,H[st*2+1]),0);return q.userData.small=1,q.userData.kd="boll",T.push(q),O.push(q),q}),z=[],V=[];for(let H=0;H<t.lamps.length;H+=5)(t.lamps[H+4]?V:z).push(t.lamps.slice(H,H+5));let W=new bt,Z=new bt;W.geo(new ut(.09,.15,9,8).translate(0,4.5,0),[.3,.3,.32]),W.geo(new ut(.22,.3,.7,8).translate(0,.35,0),[.3,.3,.32]),W.box(0,8.92,1.3,.1,.1,2.6,0,[.3,.3,.32]),W.box(0,8.8,2.7,.34,.14,.9,0,[.3,.3,.32]),Z.box(0,8.76,2.7,.26,.05,.74,0,[1,.82,.6]);let Y=H=>(q,J)=>{let st=H[J];q.makeRotationY(Math.atan2(st[2],st[3])).setPosition(st[0],.15,st[1])},et=Nn(.3,5);F(L(W.build(),e.metal,z.length,Y(z)),"lamp0"),F(L(Z.build(),et,z.length,Y(z),0),"lamp0h");let Q=new bt,lt=new bt;Q.geo(new Yt([[.2,0],[.2,.2],[.1,.35],[.07,.7],[.055,2.9],[.12,3],[.03,3.05]].map(H=>new rt(...H)),10),[.16,.2,.18]),lt.geo(new Et(.2,12,9).translate(0,3.22,0),[1,.86,.66]),F(L(Q.build(),e.metal,V.length,Y(V)),"lamp1"),F(L(lt.build(),Nn(.75,3.4),V.length,Y(V),0),"lamp1h");let ht=new bt,at=[];t.seg.forEach(H=>{if(!H.s||H.L<2)return;let q=H.p.length,J=H.p[q-2],st=H.p[q-1],tt=J-H.p[q-4],$=st-H.p[q-3],ct=Math.hypot(tt,$),ot=tt/ct,ft=$/ct,gt=-ft,xt=ot,St=H.L*1.7+1.6;if(J<t.b[0]+5||J>t.b[2]-5||st<t.b[1]+5||st>t.b[3]-5)return;let zt=J+ot*1.5,Vt=st+ft*1.5;P.push([zt+gt*St,Vt+xt*St]),ht.geo(new ut(.11,.17,6.6,8).translate(zt+gt*St,3.3,Vt+xt*St),[.42,.43,.45]),b(ht,[zt+gt*St,6.3,Vt+xt*St],[zt-gt*St*.25,6.6,Vt-xt*St*.25],.13,.13,[.42,.43,.45]);for(let ae of[.6,.15,-.2]){let $t=zt+gt*St*ae,le=Vt+xt*St*ae,te=Math.atan2(-ot,-ft);ht.box($t,5.35,le,.42,1.18,.24,te,[.1,.1,.1]),at.push([$t-ot*.14,5.94,le-ft*.14,te,H.s])}});for(let H of Fi(ht.build(),c))O.push(r(H,e.metal,1,1)),O[O.length-1].userData.small=1;let X=new He({toneMapped:!0}),K=new Ut(.15,12),j=new Pt,nt=new Ft,it=[];X.name="signal";let pt=-1,mt=H=>{let q=new Se(K,X,Math.max(1,H.length*3));q.count=H.length*3,H.forEach((st,tt)=>{for(let $=0;$<3;$++)nt.makeRotationY(st[3]).setPosition(st[0],st[1]+(1-$)*.36,st[2]),q.setMatrixAt(tt*3+$,nt),q.setColorAt(tt*3+$,j.setRGB(.02,.02,.02))}),q.frustumCulled=!1,o.add(q);let J={m:q,heads:H};return it.push(J),pt=-1,J};s||mt(at);let Ct=new ye({color:16777215,roughness:.06,metalness:.1,normalMap:n.rip,normalScale:new rt(.35,.35)}),yt=[];t.pools.forEach(H=>yt.push(Ln(H.t,H.l?.43:.46,.2)));{let H=new bt;yt.forEach(q=>H.geo(q)),H.p.length&&r(H.build(),oe(Ct,{key:"pool",name:"pool",fh:hu,color:"vec3 pw=water(); diffuseColor.rgb=pw;",emit:"totalEmissiveRadiance+=mix(pw,vec3(.05,.42,.5),.45)*vec3(.25,.85,1.)*step(.45,vWp.y)*uNight*.72;"}),1)}for(let H of o0(t,q=>o.add(q),t.pools.filter(q=>!q.l).map(q=>q.r)))O.push(H),H.userData.kd&&T.push(H);return{LY:U,bol:B,small:O,heads:at,hard:T,masts:P,addHeads:mt,dropHeads(H){it.splice(it.indexOf(H),1)},signal(H){let q=H%60;return[0,q<30?2:q<33.5?1:0,q>35&&q<56?2:q>=56&&q<59?1:0]},lights(H){let q=this.signal(H),J=q[1]*3+q[2];if(J===pt)return;pt=J;let st=[[3.6,.12,.06],[3.4,1.7,.1],[.15,3.2,.9]];it.forEach(({m:tt,heads:$})=>{$.forEach((ct,ot)=>{let ft=q[ct[4]];for(let gt=0;gt<3;gt++){let xt=gt===0&&ft===0||gt===1&&ft===1||gt===2&&ft===2;tt.setColorAt(ot*3+gt,xt?j.setRGB(...st[gt]):j.setRGB(.03,.03,.03))}}),$.length&&(tt.instanceColor.needsUpdate=!0)})}}}var Co=o=>new Pt(o),ii={lago:[15127476,3486254,[4.4,3.3,.5,.8],[0,.34,.45,1],16766880],lagopod:[14467482,5982778,[5.2,5.6,.5,.6],[2,.8,.3,1],16759134],lumiere:[14207406,5200486,[3.6,3.2,.46,.6],[0,.45,.6,1],10470399],lumpod:[13482907,4866360,[4.4,5,.52,.66],[2,.85,.35,1],16764538],imperator:[15394523,6256264,[4,3.3,.58,.58],[0,.44,.5,1],13623551],imppod:[15525850,5919044,[6,6.2,.44,.62],[2,.7,.3,1],16767392],nova:[3095112,4086390,[3.3,3.4,.86,.8],[1,.4,.8,0],10189823],novapod:[3553860,4018280,[4.2,5,.9,.86],[1,.7,.8,0],11562239],rosada:[14268070,6968672,[3.6,3.1,.7,.5],[0,.4,1.2,0],16731533],rospod:[13933198,5913156,[4.6,5.2,.6,.6],[2,.8,1.4,0],16727430],spur:[12167315,5917244,[3.7,3.1,.62,.52],[0,.4,.9,0],16743226],spurpod:[11047292,4864560,[5,5.4,.55,.62],[2,.8,1.1,0],16747068],star:[9076854,5595242,[3.6,3.15,.72,.6],[0,.42,1.1,0],16727916],starpod:[8220520,4339002,[5,5.2,.7,.7],[2,.85,1.4,0],16731002],glass:[4280412,4679807,[1.7,3.6,.93,.84],[1,.38,.4,0],13624575],metal:[11120308,5530479,[5,6,.9,.8],[1,.75,.3,0],15266047],guitar:[10466502,1863604,[2.4,3.5,.985,.9],[1,.3,.2,0],4172031],velvet:[7035747,4867156,[3.6,3.4,.6,.66],[0,.55,1.2,1],14121983],loop:[13225425,5070964,[3.6,3.1,.66,.56],[0,.42,1.1,0],5093631],shop:[12033926,4997176,[4.2,4.6,.72,.68],[2,.9,.9,0],16755021],plain:[11904656,5130820,[4.4,4.2,.5,.5],[2,.6,.2,0],16761466],park:[10721933,1381914,[8,3.1,.94,.42],[3,.6,0,0],16777215],redwall:[12587528,14162960,[2.6,3.5,.97,.94],[1,.12,0,0],16724e3],verde:[14672092,4870228,[3.6,3.1,.46,.5],[0,.36,.3,0],16769712],awning:[16777215,16777215,[4,4,.5,.5],[0,.4,0,.4],16777215],aria:[11844290,2896701,[4.2,3.4,1.02,.66],[1,.3,.1,0],16054527],veer:[4869198,14721052,[1.5,3.4,.94,.88],[1,.22,.2,.3],16765562],floodb:[16777215,16777215,[4,4,.5,.5],[0,.1,0,0],16767400],flood:[16777215,16777215,[4,4,.5,.5],[0,.1,0,0],16773336],castle:[15328990,3948616,[3.9,3.05,.34,.5],[0,.4,.2,0],16761466],bronze:[4995110,10251324,[1.9,3.6,.96,.8],[1,.21,.25,0],16752720],emerald:[1206606,471852,[7,2.97,1.02,.6],[1,.16,.6,0],1638250],azure:[15002094,2060208,[7,3.1,1.02,.68],[1,.3,.6,0],4172031],ivory:[14273716,2762272,[5.6,5,.018,.94],[0,.12,.3,0],16767392],nygreen:[2054736,2059870,[2.2,3.4,.94,.8],[1,.35,.5,0],3800986],ruby:[9198160,7233630,[1.9,3.5,.96,.82],[1,.3,.3,0],16730684],stripe:[15789030,5914672,[9,3.2,1.02,.46],[1,.35,.5,0],16744400],venezia:[14271392,4867648,[3.6,3.2,.44,.62],[0,.45,.5,1],16765066],nypale:[14077380,4079688,[2.6,3.5,.5,.74],[0,.13,.4,0],16769712],nywhite:[15657696,3356220,[3.2,3.4,.5,.5],[0,.13,.4,0],16777215],nypink:[12879476,4866120,[5,3.4,.86,.42],[0,.13,.3,0],16751994],nypurple:[12098154,5119036,[2.4,3.4,.86,.84],[1,.13,.4,0],13660415],nyblue:[15132906,3828374,[3.4,3.4,.74,.6],[0,.13,.3,0],10473727],nybeige:[14070915,4866616,[3.8,3.4,.42,.5],[0,.13,.3,0],16765066],nybrown:[9067062,1972762,[2,3.5,.6,.84],[0,.13,.3,0],16752717],nyteal:[2054758,2122094,[2.2,3.5,.94,.86],[1,.35,.3,0],6283519],nydark:[2895411,2764342,[2.6,3.5,.9,.8],[1,.35,.3,0],16777215],pearl:[15986921,12172476,[9.5,3.1,.006,.94],[0,.1,.2,0],16770760],pearlp:[15722980,12169394,[9.5,3.1,.006,.94],[1,.1,.3,0],16740276],pearlb:[15856110,11581116,[9.5,3.1,.006,.94],[1,.1,.3,0],9075967],olive:[9278552,3948600,[3.6,3.1,.4,.5],[0,.3,.2,0],15269808],harrah:[15855334,4945030,[4.5,3,.56,.72],[0,.4,.3,0],16769208],horse:[15790060,2566447,[4.3,2.95,.84,.94],[1,.46,.4,0],16751194],flam:[15328736,3091505,[5.6,3,.95,.6],[1,.4,.66,0],16734888],holly:[15854557,2896440,[5,3.1,.38,.84],[0,.4,.4,1],16767400],linq:[4154040,1316895,[4.3,2.95,.9,.86],[0,.35,.3,.12],7317759],linq2:[15789802,4608606,[4.1,2.95,.6,.5],[0,.35,.3,0],12571903],vene:[15786955,3958416,[4.7,3.2,.44,.9],[0,.45,.5,.72],16765066],palaz:[15985108,4286092,[4.5,3.2,.5,.86],[0,.45,.5,.62],16764800],treas:[15984348,5662318,[5.2,3.1,.42,.7],[0,.42,.5,.82],16756874],caes:[15986920,4016724,[4.6,3.3,.44,.84],[0,.44,.5,1],13623551],manda:[14208692,7637140,[1.9,3.5,.56,.78],[1,.3,.2,0],16773328],fontp:[15133422,3895198,[16,6.4,.72,.22],[1,.5,.4,0],8372479],fonta:[3698844,1728415,[1.8,3.5,.95,.9],[1,.3,.4,0],6272255],vdara:[10468032,2383983,[6,3.6,1.02,.64],[1,.3,.2,0],12577023],elara:[3831720,2388150,[1.9,3.6,.95,.92],[1,.3,.3,0],8373503],chat:[15326918,3028024,[4.6,3.1,.34,.9],[0,.42,.4,1],16767392],turn:[14868180,5079944,[5.6,3.5,.84,.56],[0,.4,.3,0],14217471],circ:[16118510,3816e3,[3.5,2.95,.42,.58],[0,.4,.4,1],16761052],copper:[5523020,6968152,[1.9,3.6,.965,.86],[1,.13,.25,.47],16752720],bay:[13215824,16763742,[1.9,3.5,.95,.88],[1,.22,.3,0],16768922],samba:[5510956,3547472,[2.3,3.3,.94,.86],[1,.14,.25,.47],16726620],sambapod:[14470580,4864564,[5.4,5.2,.5,.6],[2,.7,.4,0],16734780],onyx:[2303532,1054239,[2,3.4,.95,.9],[1,.26,.2,0],11116799],sand:[14271386,9074256,[9,7,.01,.94],[0,.1,.2,0],16767392],crom:[8210232,11831884,[4,3,.5,.74],[0,.55,.3,0],16758861],cosmo:[13489107,1581098,[6,3.35,1.02,.52],[1,.34,.5,0],7310335],campa:[9386544,6234652,[3.4,9,.16,1.02],[0,.19,.69,0],16756864],adven:[11950712,10231626,[3.2,3.2,.93,.93],[1,.2,.2,0],16732042],wine:[3811884,3942960,[2.2,3.5,.96,.9],[1,.3,.3,0],16734794],far1:[13086866,5591886,[4,3.2,.55,.52],[0,.4,.5,0],16758629],far2:[7236200,5005168,[3,3.4,.84,.74],[1,.4,.6,0],10473727],far3:[14209734,5991028,[4,3.2,.6,.5],[0,.36,.5,0],16752010],gold:[11899455,14724660,[1.8,3.5,.95,.88],[1,.3,.6,0],16764779]},uu={27858550:"bay",118347176:"bay",27831695:"verde",134930092:"aria",134930090:"aria",134930088:"aria",52134834:"veer",52134835:"veer",115661800:"nybrown",115661792:"nywhite",115661807:"nywhite",115661791:"nybeige",115661799:"nybeige",115661795:"nyblue",115661797:"nygreen",115661801:"nydark",115661798:"nypink",115661805:"nypurple",115661796:"nypale",115661806:"nypale",115661802:"nyteal",115661793:"venezia",27727143:"azure",30424125:"palaz",30618090:"vene",111322067:"vene",180584269:"venezia",115774497:"venezia",111367819:"venezia",27727145:"treas",27897922:"horse",27897921:"horse",115766957:"flam",115766962:"flam",116761280:"flam",61239326:"crom",134921373:"holly",134921379:"holly",134921371:"holly",115773426:"linq",128632721:"harrah",111367828:"harrah",43875964:"campa",134944648:"caes",126267789:"caes",1176928048:"caes",134795273:"cosmo",27897905:"cosmo",52194829:"manda",134932949:"vdara",52175577:"vdara",134932948:"vdara",1582512320:"elara",133879041:"elara",276427203:"chat",358923855:"chat",27897911:"chat",316303708:"wine",134068318:"fonta",134068317:"fontp",543641007:"fontp",135332957:"circ",135332955:"circ",135332961:"circ",135332956:"circ",134677416:"turn",134677425:"turn",543641002:"turn",134068316:"turn",134951692:"turn",136516669:"onyx",136516672:"onyx",136516665:"onyx",136516662:"onyx",136516661:"onyx",136516674:"onyx",136516663:"onyx",136520124:"onyx",136520112:"onyx",136520109:"onyx",136520118:"onyx",136520114:"onyx",136520110:"onyx",136520119:"onyx",399368723:"sand"},du={horse:o=>o<13?"pearlb":"",flam:o=>o<23?"pearlp":"",harrah:o=>o>11&&o<20?"pearl":"",linq:(o,t)=>t<-.8&&o>15&&o<50?"":o<22?"pearl":"linq2",wine:o=>o<22.6?"redwall":"",verde:o=>o<21?"olive":"",circ:o=>o<21&&o>12?"pearl":""},zi=Object.keys(ii),pu={lago:[1,3.2],lagopod:[1,3],lumiere:[1,3.2],lumpod:[1,3],venezia:[1,3.2],nybeige:[1,3.2],spur:[1,3],spurpod:[1,3],imperator:[2,2.8],imppod:[2,2.6],stripe:[2,2.8],nywhite:[2,2.8],nypink:[6,2.6],nybrown:[4,3],floodb:[3,2.2],shop:[3,2.2],glass:[4,3],guitar:[4,3],metal:[4,3],loop:[4,3],park:[4,3.2],plain:[4,3.2],aria:[4,3],verde:[4,3.2],nova:[5,2.6],novapod:[5,2.6],velvet:[5,2.6],nydark:[5,2.6],starpod:[5,2.6],bronze:[5,2.6],copper:[5,2.6],bay:[5,2.6],samba:[5,2.6],sambapod:[1,3],rosada:[6,2.6],rospod:[6,2.4],star:[6,2.6],castle:[7,3],fontp:[2,3.2],pearl:[2,3.2],pearlp:[2,3.2],pearlb:[2,3.2],olive:[4,3.2],harrah:[2,3],horse:[4,3],flam:[4,3],holly:[1,3.2],linq:[4,3],linq2:[2,3],vene:[1,3.2],palaz:[1,3.2],treas:[1,3.2],caes:[2,2.8],chat:[1,3.2],turn:[7,3],circ:[7,3],sand:[1,2.6],crom:[6,2.6],cosmo:[4,3],campa:[3,2.2],manda:[4,3],ivory:[2,2.8],nypale:[7,3]},Tt=Object.fromEntries(zi.map((o,t)=>[o,t]));var mu="attribute vec4 aS; attribute vec2 aF; flat varying vec4 vS; varying vec3 vN; varying vec2 vUvc; varying float vStreet,vFl; flat varying vec4 vWa,vGa,vBa,vNa; flat varying vec2 vMt; uniform highp sampler2D uSty;",gu=`flat varying vec4 vS; varying vec3 vN; uniform float uFly; uniform vec3 uSunD,uSunC; flat varying vec4 vWa,vGa,vBa,vNa; flat varying vec2 vMt; uniform mediump sampler2DArray uWall,uWallN;
  uniform sampler2D uShop;
  vec4 shopAt(float k,vec2 u,vec2 gx,vec2 gy){ vec2 S=vec2(.25,.1875); u=clamp(u,.008,.992); return textureGrad(uShop,vec2((mod(k,4.)+u.x)*S.x,1.-(floor(k/4.)+1.-u.y)*S.y),gx*S,gy*S); }
  float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
  float fGl=0.,fRo=.86,fLd=1.; vec2 fUv=vec2(0.); vec3 fEm=vec3(0.); vec2 fNr=vec2(0.);
  float bandf(float x,float a,float b,float w){ return clamp((x-a)/w+.5,0.,1.)*(1.-clamp((x-b)/w+.5,0.,1.)); }
  /* a lit room behind the glass: one box per bay, seen in true perspective */
  vec3 room(vec2 uv,vec2 cell,vec3 vd,float seed,float kind,float mir,vec2 gx,vec2 gy,out float dep){ vec3 p=vec3(uv,0.); vec3 d=vec3(vd.xy/cell,max(vd.z,.05)/(cell.x*1.5)); d.x+=d.x<0.?-1e-3:1e-3; d.y+=d.y<0.?-1e-3:1e-3; vec3 t=vec3((step(0.,d.x)-p.x)/d.x,(step(0.,d.y)-p.y)/d.y,1./d.z); float m=min(t.x,min(t.y,t.z)); vec3 q=p+d*m; dep=q.z;
    vec3 a=.45+.4*cos(6.283*(seed*vec3(1.,1.3,.8)+vec3(.02,.12,.22))); a=mix(vec3(.95,.70,.42),a,.55); vec3 col; if(m==t.y) col=d.y<0.?vec3(.36,.24,.17)*(.8+.3*step(.5,fract(q.x*3.)+0.)):vec3(1.05,.95,.8)*(1.+1.6*step(abs(fract(q.x*3.)-.5),.12)*step(abs(fract(q.z*3.)-.5),.2)); else if(m==t.x) col=sqrt(shopAt(mod(kind,10.),vec2(d.x>0.?q.z*.98:1.-q.z*.98,q.y),gx,gy).rgb)*.8; else { vec2 u=q.xy; if(mir>0.) u.x=1.-u.x; col=sqrt(shopAt(mod(kind,10.),u,gx,gy).rgb)*1.02; }
    col*=1.-.38*q.z; vec2 w=p.xy+d.xy*(.16/d.z); if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){ if(mir>0.) w.x=1.-w.x; vec4 f=shopAt(10.+mod(kind,6.),w,gx,gy); col=mix(col,sqrt(f.rgb),smoothstep(.3,.7,f.a)); } return col; }`,xu=`{ float seed=vS.y,H=vS.z,part=vS.w; vec2 q=vUvc; vec3 wall=vWa.rgb*(.94+.12*seed), gl=vGa.rgb; vec4 B=vBa,K=vec4(vWa.w,vGa.w,vNa.w,vS.x); float fw=max(fwidth(q.x),1e-4),fh=max(fwidth(q.y),1e-4);
  float grime=.93+.07*sin(q.x*.21+seed*40.)*sin(q.y*.13+seed*9.); float fp=max(max(fwidth(vWp.x),fwidth(vWp.y)),fwidth(vWp.z)); fLd=1.-smoothstep(.02,.10,fp); fUv=(part<.5?q:abs(vN.y)>.5?vWp.xz:vec2(dot(vWp.xz,vec2(-vN.z,vN.x)),vWp.y))*vMt.y; if(vMt.x==3.) wall=mix(wall,vec3(.36,.13,.075),.72*step(part,.5)); wall*=texture(uWall,vec3(fUv,vMt.x)).rgb*2.5; float d2=texture2D(uDet,fUv*.06+seed).r,d3=texture2D(uDet,vec2(q.x*.55,q.y*.018)).r; grime*=(.80+.40*d2)*(1.-.30*smoothstep(.52,.25,d3)*step(part,.5));
  if(part>.5&&part<1.5){ float g=h1(floor(vWp.xz*2.)); wall=mix(vec3(.40,.385,.36),wall,.25)*(.9+.12*g*(1.-smoothstep(.05,.4,fw))); diffuseColor.rgb*=wall; fRo=.95; }
  else if(part>1.5){ if(K.w>.35&&K.w<.45) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.72,.62),step(.5,fract(q.x*4.))); diffuseColor.rgb*=wall*1.04; fRo=.8; if(K.y<.18) { float lamp=.10+.95*pow(max(0.,dot(vN,normalize(vec3(.72,-.30,.63)))),1.3)+.45*max(0.,dot(vN,normalize(vec3(-.55,-.35,.76)))); fEm+=diffuseColor.rgb*vNa.rgb*lamp*uNight; } }
  else { bool shop=vStreet>.5&&K.x!=3.&&q.y<5.&&H>4.2; vec2 bay=B.xy; float base=vStreet>.5&&K.x<1.5&&H>14.?5.:0.;
    if(shop){ bay=vec2(5.2,5.); base=0.; } vec2 g=vec2(q.x/bay.x+seed*7.,(q.y-base)/bay.y), id=floor(g), f=fract(g); vec2 aw=vec2(fw/bay.x,fh/bay.y);
    float ww=shop?.86:B.z, wh=shop?.74:B.w, x0=.5-ww*.5, y0=shop?.05:K.x==1.?.12:.24; float wx=bandf(f.x,x0,x0+ww,aw.x), wy=bandf(f.y,y0,y0+wh,aw.y); float lod=clamp(max(aw.x,aw.y)*1.6-.35,0.,1.); float arc=1.; if(!shop&&K.w>.5&&(K.x==2.||q.y>H-9.5)){ float rr=ww*bay.x*.5; vec2 m=vec2((f.x-.5)*bay.x,(f.y-y0-wh)*bay.y+rr); if(m.y>0.) arc=1.-smoothstep(rr-fw,rr+fw,length(m)); } float W=mix(wx*wy*arc,ww*wh,lod);
    vec2 f2=f,g2=(f-vec2(x0,y0))/vec2(ww,wh); float in2=W,lit_=1.,frm=0.; if(lod<1.){ /* recess, frames and sun shadow: only where a window covers a few pixels */
    vec3 Tg=normalize(vec3(-vN.z,0.,vN.x))*vFl,Vw=normalize(vWp-cameraPosition); vec3 vt=vec3(dot(Vw,Tg),Vw.y,max(.12,-dot(Vw,vN))); float dep_=K.x==1.?.10:K.x==3.?.0:K.x==2.?.34:.26; vec2 sh=vt.xy/vt.z*dep_/bay; f2=f+clamp(sh,-.45,.45); in2=bandf(f2.x,x0,x0+ww,aw.x)*bandf(f2.y,y0,y0+wh,aw.y); vec3 sn=vec3(dot(uSunD,Tg),uSunD.y,dot(uSunD,vN)); vec2 f3=f2+(sn.z>.04?clamp(sn.xy/sn.z*dep_/bay,-1.,1.):vec2(9.)); lit_=sn.z>.04?bandf(f3.x,x0,x0+ww,aw.x*1.5)*bandf(f3.y,y0,y0+wh,aw.y*1.5):0.;
    g2=(f2-vec2(x0,y0))/vec2(ww,wh); vec2 np=max(vec2(1.),floor(bay*vec2(ww,wh)/(K.x==2.?vec2(1.15,1.5):vec2(1.25,2.4))+.5)); vec2 pf=abs(fract(g2*np)-.5); vec2 pw=.045*np/(bay*vec2(ww,wh)); vec2 pa=aw*np/vec2(ww,wh); frm=max(smoothstep(.5-pw.x-pa.x,.5-pw.x+pa.x,pf.x),smoothstep(.5-pw.y-pa.y,.5-pw.y+pa.y,pf.y))*(1.-lod)*(shop||K.x==3.?0.:1.); }
    if(K.w>.55&&K.w<.95){ /* piers between the windows in a second colour, pale ledges and crown */ vec3 pc=K.w<.67?vec3(.80,.50,.20):K.w<.77?vec3(.60,.35,.235):vec3(.50,.105,.08); float e=ww*.5+(K.w>.77?.11:.045),pm=mix(smoothstep(e-aw.x,e+aw.x,abs(f.x-.5)),max(0.,1.-2.*e),lod)*step(13.,q.y)*step(q.y,H-(K.w>.77?8.:13.4)); wall*=mix(vec3(1.),pc/vWa.rgb,pm); }
    float top=step(H-1.6,q.y); W*=1.-top; if(q.y<base) W=0.; float jam=(shop||K.x==3.)?0.:W*(1.-in2)*(1.-lod);
    float r=h1(id+floor(seed*97.)), r2=h1(id.yx+13.+floor(seed*51.)); 
    vec3 mull=K.x==1.?wall*(K.z>.65?.95:.8):wall; if(K.x==1.&&!shop){ float m=1.-bandf(fract(g.x*1.),.03,.97,aw.x)*(1.-lod); mull=mix(wall,vec3(.7,.74,.78),K.y<.18?0.:.25); }
    if(K.w>.5&&K.x<2.5){ float bd=bandf(f.y,.92,1.02,aw.y)*(1.-lod); mull*=1.+.16*bd; float pil=bandf(f.x,-.02,.06,aw.x)+bandf(f.x,.94,1.02,aw.x); mull*=1.+.08*pil*(1.-lod); }
    float ao=mix(1.,.72+.28*smoothstep(0.,.10,(y0+wh-f.y)),1.-lod); float sill=bandf(f.y,y0-.05,y0,aw.y)*wx*(1.-lod);
    vec3 col=mull*grime*(1.+.12*sill); vec3 gcol=gl*(.55+.5*r)*ao; float cur=step(.55,r2)*(K.x==1.?0.:1.); gcol=mix(gcol,vec3(.55,.5,.44)*ao,cur*.45*(1.-lod));
    if(K.w>.2&&K.w<.35) gcol=mix(gcol,vec3(.27,.30,.32)*(.7+.5*r2),step(.52,h1(vec2(floor(id.x/3.),floor(id.y/2.)+seed*31.))));
    if(K.w>.05&&K.w<.2){ float a1=h1(id*1.3+5.),a2=h1(id.yx*1.7+2.),pn=step(.47,g2.x); vec3 bl=a1<.34?vec3(.05,.10,.42):a1<.67?vec3(.03,.22,.52):vec3(.28,.52,.72); gcol=mix(gcol,bl,mix(pn,.53,lod)); mull=a2<.28?vec3(.85,.22,.05):a2<.5?vec3(.62,.04,.05):vec3(.07,.14,.48); }
    if(K.x==3.){ gcol=vec3(.05,.05,.055); }
    if(!shop&&K.x!=3.){ gcol*=mix(1.,.55+.45*lit_,.8*(1.-lod)); float bl=cur*step(1.-.75*r,g2.y); gcol=mix(gcol,vec3(.62,.57,.49)*(.55+.45*lit_)*ao,bl*.55*(1.-lod)*(1.-frm)); gcol=mix(gcol,K.x==1.?vec3(.16,.17,.18):mix(vec3(.13,.115,.10),wall*.9,step(.5,seed)),frm); gcol=mix(gcol,mull*grime*(f2.y>y0+wh?.42:f2.y<y0?1.05:.66),jam); }
    fGl=W*(K.x==3.?0.:1.)*(1.-frm)*(1.-jam); fRo=mix(.86,.10,fGl); 
    float dk=step(.455,K.w)*step(K.w,.485), cr_=dk*step(H-31.,q.y); float on=step(1.-K.y*.62*(1.-cr_),r)*uNight; float dimf=mix(1.,.5,smoothstep(120.,700.,length(cameraPosition-vWp))); float fl=1.; /* seen from the airplane: windows smaller than the eye can hold melt into an even glow, so nothing flickers, and every house shines in its own colour */ float mv=step(1.5,uFly),fy=clamp(mix(uFly,3.-uFly,mv),0.,1.),cn=mv*fy; /* cn: the film of tools/fly.py (uFly 2, on its way down to the street 2 to 3), taken with so many samples that single windows may stay */ float pl=(1.-mv)*fy*smoothstep(.10,.26,max(aw.x,aw.y)); on=mix(on,.62*K.y*uNight,pl); vec3 own=mix(.5+.5*cos(6.283*(seed*3.7+vec3(0.,.33,.67))),vNa.rgb/max(.15,max(vNa.r,max(vNa.g,vNa.b))),step(.12,max(vNa.r,max(vNa.g,vNa.b))));
    vec3 warm=mix(vec3(1.,.62,.30),mix(vec3(1.,.83,.62),vec3(.72,.82,1.),step(.86,r2)),r2); warm=mix(warm,vec3(1.35,.86,.32),dk); warm=mix(warm,mix(vec3(.93,.74,.52),own,.80)*1.35,pl); float near=(1.-smoothstep(25.,70.,length(cameraPosition-vWp)));
    if(shop){ float kd=floor(r*15.99); vec2 bw=vec2(bay.x*ww,bay.y*wh),gx=dFdx(q)/bw,gy=dFdy(q)/bw; vec3 T=normalize(vec3(-vN.z,0.,vN.x)),V=normalize(vWp-cameraPosition); float dep; vec2 iu=vec2((f.x-x0)/ww,(f.y-y0)/wh); vec3 rm; if(fp<.05) rm=room(clamp(iu,0.,1.),vec2(bay.x*ww,bay.y*wh),vec3(dot(V,T)*sign(vFl),V.y,max(.08,-dot(V,vN))),r,kd,vFl,gx,gy,dep); else rm=sqrt(shopAt(mod(kd,10.),vec2(vFl>0.?1.-iu.x:iu.x,iu.y),gx,gy).rgb)*.9; /* far away the depth cannot be seen */ float mu=1.-bandf(fract(iu.x*3.),.02,.98,aw.x*3.5/ww); rm*=1.-.8*mu*wy;
      gcol=rm*.30; rm=mix(vec3(dot(rm,vec3(.333))),rm,.92); fEm+=mix(rm*rm,vec3(.20,.15,.11),pl)*W*mix(.12,.78,uNight); fRo=mix(.86,.16,W); float sg=bandf(f.y,.82,.97,aw.y)*bandf(f.x,.08,.92,aw.x); vec2 su=vec2((f.x-.08)/.84,(f.y-.82)/.15); if(vFl>0.) su.x=1.-su.x; vec2 Z=vec2(.25,.0625),zg=vec2(bay.x*.84,bay.y*.15*1.458); su=clamp(su,.01,.99); vec3 sc=textureGrad(uShop,vec2((mod(kd,4.)+su.x)*Z.x,.25-(floor(kd/4.)+1.-(.157+.686*su.y))*Z.y),dFdx(q)/zg*Z,dFdy(q)/zg*Z).rgb; col=mix(col,vec3(.05,.045,.05),sg); fEm+=sc*sg*mix(.55,2.1,uNight)*(1.-.75*pl); }
    else if(K.x==3.) fEm+=vec3(1.,.86,.62)*W*uNight*.16*(.6+.6*bandf(f.y,.55,.62,aw.y));
    else { float gx=1.-.55*abs(f.x-.5)*2.*(1.-lod); fEm+=warm*(1.+2.2*cn*step(.35,r2))*on*W*(1.-frm)*(1.-jam)*mix((.16+.62*r2*r2)*(1.-cur*.5),.30,pl)*dimf*gx*(K.x==1.?.62:.9); fEm+=vec3(.05,.045,.075)*mix(1.,.16,dk)*W*uNight*(1.-on); }
    float wash=exp(-max(q.y-base,0.)*.055)*.24+exp(-(H-q.y)*.10)*.42*K.z; if(H>30.) fEm+=mix((wall*.8+.06)*vNa.rgb,own*own*.95,fy*(.85-.25*cn))*wash*mix(1.,.22,dk*(1.-fy))*(1.+(.9-.45*cn)*fy)*uNight*(1.-W*.7)*(K.x==1.?1.7:1.25); 
    /* pale stone hotels: light thrown up from three ledges */ if(K.w>.5&&K.x<.5&&H>30.){ vec3 ld=q.y-vec3(13.4,H-13.5,H-5.); vec3 e=step(vec3(0.),ld)*exp(-ld*vec3(.30,.22,.5)); fEm+=wall*vec3(1.,.80,.53)*(.10+dot(e,vec3(.75,1.1,.9)))*uNight*(1.-W*.85); } if(K.y<.18&&H>14.) fEm+=col*mix(vec3(1.,.86,.74),vNa.rgb*1.7,step(.5,K.x))*(1.-W)*.34*uNight; diffuseColor.rgb*=mix(col,gcol,W); }
  }`,Oi=null,vu=()=>{if(Oi)return Oi;let o=new Float32Array(zi.length*20);return zi.forEach((t,e)=>{let n=ii[t],i=pu[t]||[0,2.6],s=Co(n[0]),r=Co(n[1]),a=Co(n[4]);o.set([s.r,s.g,s.b,n[3][0],r.r,r.g,r.b,n[3][1],...n[2],a.r,a.g,a.b,n[3][2],i[0],1/i[1],n[3][3],0],e*20)}),Oi=new je(o,5,zi.length,Pn,Cn),Oi.needsUpdate=!0,Oi};function si(o){let t=e=>o===1?e.replace("texture(uWall,vec3(fUv,vMt.x)).rgb","vec3(.4)").replace("texture(uWallN,vec3(fUv,vMt.x)).rgb","vec3(.5,.5,.8)"):o===2?e.replace("fp<.05","false"):e;return oe(new ye({roughness:1,metalness:0,vertexColors:!0,envMapIntensity:1}),{key:"city"+(o||""),name:o?"":"facade",uniforms:{uSunD:re.uSunD,uSunC:re.uSunC,uFly:re.uFly,uShop:re.uShop,uSty:{value:vu()}},vh:mu,v:`int S=int(aS.x+.5); vWa=texelFetch(uSty,ivec2(0,S),0); vGa=texelFetch(uSty,ivec2(1,S),0); vBa=texelFetch(uSty,ivec2(2,S),0); vNa=texelFetch(uSty,ivec2(3,S),0); vec4 sx=texelFetch(uSty,ivec2(4,S),0); vMt=sx.xy; if(S==${Tt.shop}) vMt=aS.y<.36?vMt:aS.y<.6?vec2(0.,.4):aS.y<.8?vec2(1.,.33):vec2(6.,.4); vS=vec4(sx.z,aS.yzw); vN=normal; vUvc=uv; vStreet=aF.x; vFl=aF.y;`,fh:"varying vec2 vUvc; varying float vStreet,vFl;"+gu,color:t(xu),rough:t("vec3 wn=vec3(.5,.5,.85); if(fLd>.35) wn=mix(wn,texture(uWallN,vec3(fUv,vMt.x)).rgb,fLd); roughnessFactor=mix(clamp(wn.b*.95,.3,.95),fRo,fGl);"),normal:"if(fLd>.01&&abs(vN.y)<.5){ vec3 vT=normalize((viewMatrix*vec4(normalize(vec3(-vN.z,1e-4,vN.x))*vFl,0.)).xyz),vB=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); normal=normalize(normal+(vT*(wn.x-.5)+vB*(wn.y-.5))*2.2*(1.-fGl)); }",metal:"metalnessFactor=fGl*.55;",emit:"totalEmissiveRadiance+=fEm; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+.04,fGl*.6);"})}var ni={aS:4,aF:2};function u0(o,t,e,n,i,s,r,a,c){let l=du[zi[s]],f=n,h=i-n,u=(M,x,m,w,A)=>({aS:[(l&&Tt[l(m,w,A)])??s,r,h,0],aF:[a,x]});t.forEach((M,x)=>ie(M,x>0,(m,w,A,b,E,S,U,C)=>{let y=[E,0,S],N=(A-m)*-S+(b-w)*E>0?1:-1,O=1,_=[m,f,w],T=[A,f,b],P=[A,i,b],F=[m,i,w],L=(A-m)*S-(b-w)*E>0,D=[[C,0],[C+U,0],[C+U,h],[C,h]],G=u(0,N,U,E,S);L?o.quad(_,T,P,F,y,D,[1,1,1],G):o.quad(T,_,F,P,y,[D[1],D[0],D[3],D[2]],[1,1,1],G)}));let d=t.flat(),p={aS:[s,r,h,1],aF:[0,1]},g=[0,1,0],v=(M,x)=>[d[M*2],x,d[M*2+1]],R=(M,x)=>{for(let m=0;m<e.length;m+=3){let[w,A,b]=[e[m],e[m+1],e[m+2]],E=v(w,M),S=v(A,M),U=v(b,M),y=(S[0]-E[0])*(U[2]-E[2])-(U[0]-E[0])*(S[2]-E[2])>0!=!!x?[E,U,S]:[E,S,U];o.tri(y[0],y[1],y[2],x?[0,-1,0]:g,[0,0],[0,0],[0,0],[1,1,1],p)}};R(i-(c?.02:0)),n>.5&&R(n,1)}function Dt(o,t,e,n,i,s,r,a=[1,1,1]){if(t.length<6||t.length>400)return;let c=mn(t,i),l=t.length/2,f={aS:[s,r,n,2],aF:[0,1]};ie(c,!1,(u,d,p,g,v,R)=>{let M=(p-u)*R-(g-d)*v>0,x=[u,e,d],m=[p,e,g],w=[p,e+n,g],A=[u,e+n,d],b=[[0,0],[1,0],[1,1],[0,1]];M?o.quad(x,m,w,A,[v,0,R],b,a,f):o.quad(m,x,A,w,[v,0,R],b,a,f)});let h=In(t)>0;for(let u=0;u<l;u++){let d=(u+1)%l,p=[t[u*2],e+n,t[u*2+1]],g=[t[d*2],e+n,t[d*2+1]],v=[c[d*2],e+n,c[d*2+1]],R=[c[u*2],e+n,c[u*2+1]],M=[[0,0],[0,0],[0,0],[0,0]],x=m=>[m[0],e,m[2]];h?o.quad(p,g,v,R,[0,1,0],M,a,f):o.quad(R,v,g,p,[0,1,0],M,a,f),h?o.quad(x(R),x(v),x(g),x(p),[0,-1,0],M,a,f):o.quad(x(p),x(g),x(v),x(R),[0,-1,0],M,a,f)}}function _e(o,t,e,n,i,s){let r=mn(t,i);ie(r,!1,(a,c,l,f,h,u)=>{let d=(l-a)*u-(f-c)*h>0,p=[a,e,c],g=[l,e,f],v=[l,e+n,f],R=[a,e+n,c],M=[[0,0],[1,0],[1,1],[0,1]];d?o.quad(p,g,v,R,[h,0,u],M,s):o.quad(g,p,R,v,[h,0,u],M,s)})}var Fn=(o,t,e,n,i,s)=>{let[r,a,c]=t,l=[(a[1]-r[1])*(c[2]-r[2])-(a[2]-r[2])*(c[1]-r[1]),(a[2]-r[2])*(c[0]-r[0])-(a[0]-r[0])*(c[2]-r[2]),(a[0]-r[0])*(c[1]-r[1])-(a[1]-r[1])*(c[0]-r[0])],f=l[0]*e[0]+l[1]*e[1]+l[2]*e[2]<0,h=Math.hypot(...l)||1,u=l.map(g=>(f?-g:g)/h),d=f?[...t].reverse():t,p=s?f?[...s].reverse():s:t.map(()=>[0,0]);t.length===3?o.tri(d[0],d[1],d[2],u,p[0],p[1],p[2],n,i):o.quad(d[0],d[1],d[2],d[3],u,p,n,i)},d0=o=>{let t=o.length/2,e=0,n=1,i=0;for(let h=0;h<t;h++){let u=(h+1)%t,d=o[u*2]-o[h*2],p=o[u*2+1]-o[h*2+1],g=Math.hypot(d,p);g>e&&(e=g,n=d/g,i=p/g)}let s=1e9,r=-1e9,a=1e9,c=-1e9;for(let h=0;h<t;h++){let u=o[h*2]*n+o[h*2+1]*i,d=-o[h*2]*i+o[h*2+1]*n;s=Math.min(s,u),r=Math.max(r,u),a=Math.min(a,d),c=Math.max(c,d)}let l=(s+r)/2,f=(a+c)/2;return{A:(r-s)/2,B:(c-a)/2,P:(h,u,d)=>[(h+l)*n-(d+f)*i,u,(h+l)*i+(d+f)*n],N:(h,u,d)=>[h*n-d*i,u,h*i+d*n],ry:Math.atan2(-i,n)}};function yu(o,t,e,n){let i=d0(t),s=i.A+.8,r=i.B+.8,a=[.5,.045,.03],c=[1,.985,.95],l=(f,h,u,d)=>{for(let p of[1,-1])Fn(o,[i.P(f-h,u,p*r),i.P(f+h,u,p*r),i.P(f,u+d,p*r)],i.N(0,0,p),c,n),Fn(o,[i.P(f-h*.72,u+d*.1,p*(r+.12)),i.P(f+h*.72,u+d*.1,p*(r+.12)),i.P(f,u+d*.8,p*(r+.12))],i.N(0,0,p),[.8,.77,.7],n),Fn(o,[i.P(f+p*(h+.8),u-.3,-r-.8),i.P(f+p*(h+.8),u-.3,r+.8),i.P(f,u+d+.5,r+.8),i.P(f,u+d+.5,-r-.8)],i.N(p*d,h,0),a,n);o.box(...i.P(f,e,0),h*2,u-e,r*2,i.ry,c,n)};for(let f of[1,-1])Fn(o,[i.P(-s,e+1,f*r),i.P(s,e+1,f*r),i.P(s,e+6,0),i.P(-s,e+6,0)],i.N(0,r,f*5),a,n);for(let f of[1,-1])Fn(o,[i.P(f*s,e+1,-r),i.P(f*s,e+1,r),i.P(f*s,e+6,0)],i.N(f,0,0),c,n);o.box(...i.P(0,e,0),s*2,1.1,r*2,i.ry,c,n),l(0,s*.27,e+6,s*.105);for(let f of[1,-1])l(f*s*.81,s*.17,e+3,s*.07)}function _u(o,t,e,n){let i=d0(t),s=i.P(0,0,0),r=Math.min(i.A,i.B)*2,a=[1,.96,.88],c=(u,d,p,g,v=0,R=0,M=d)=>{let x=i.P(v,u,R);o.box(x[0],u,x[2],d,p,M,i.ry,g,n)};c(e-.4,r+1.6,1.4,a),c(e+1,r-.4,2.4,a),c(e+3.4,r-3.2,7.6,[.1,.08,.07]);for(let u=0;u<5;u++)for(let d of[-1,1]){let p=(u/4-.5)*(r-1.6);c(e+3.4,1,7.6,a,p,d*(r/2-.9)),c(e+3.4,1,7.6,a,d*(r/2-.9),p)}c(e+11,r+1.2,1.5,a),c(e+12.5,r-2,7,[.52,.1,.075]);for(let u of[-1,1])c(e+13.6,(r-2)*.62,4.6,a,0,u*(r/2-.96),.3),c(e+13.6,.3,4.6,a,u*(r/2-.96),0,(r-2)*.62);c(e+19.5,r-.6,1,a);let l=e+20.5,f=(r-2.4)/2,h=[s[0],e+33.6,s[2]];for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1]])Fn(o,[i.P(u*f-d*f,l,d*f+u*f),i.P(u*f+d*f,l,d*f-u*f),h],i.N(u,.4,d),[.3,.46,.38],n);o.geo(new pe(.9,3.2,8).translate(s[0],e+34.6,s[2]),[1.5,1,.25],n),o.geo(new Et(.6,8,6).translate(s[0],e+36.6,s[2]),[1.5,1,.25],n)}function bu(o,t){let e=t.length/2,n=0,i=0,s=0;for(let h=0;h<e;h++){let u=(h+1)%e,d=t[h*2]*t[u*2+1]-t[u*2]*t[h*2+1];s+=d,n+=(t[h*2]+t[u*2])*d,i+=(t[h*2+1]+t[u*2+1])*d}n/=3*s,i/=3*s;let r=[[1,0],[1,7],[.97,13],[.88,20],[.72,26],[.5,30.5],[.34,32.5],[.33,38],[.25,41.5],[.12,43.4],[0,44]],a=40,c=[];for(let h=0;h<a;h++){let u=h/a*6.2832,d=Math.cos(u),p=Math.sin(u),g=0;for(let v=0;v<e;v++){let R=(v+1)%e,M=t[v*2]-n,x=t[v*2+1]-i,m=t[R*2]-n,w=t[R*2+1]-i,A=d*(w-x)-p*(m-M);if(Math.abs(A)<1e-6)continue;let b=(M*(w-x)-x*(m-M))/A,E=(M*p-x*d)/A;b>0&&E>=0&&E<=1&&(g=Math.max(g,b))}c.push([d,p,g])}let l=c.reduce((h,u)=>h+u[2],0)/a;for(let h of c)h[2]=h[2]*.55+l*.45>h[2]?h[2]:h[2]*.55+l*.45;let f=(h,u)=>{let d=c[h%a],p=d[2]*r[u][0];return[n+d[0]*(u>5?l*r[u][0]:p),r[u][1],i+d[1]*(u>5?l*r[u][0]:p)]};for(let h=0;h<r.length-1;h++)for(let u=0;u<a;u++){let d=f(u,h),p=f(u+1,h),g=f(u+1,h+1),v=f(u,h+1),R=(u+.5)/a*6.2832,M=16,x=r[h][1]*1.6,m=r[h+1][1]*1.6,w=(r[h][0]-r[h+1][0])*l,A={aS:[Tt.adven,.4,90,0],aF:[0,1]},b=h===r.length-2;Fn(o,b?[d,p,g]:[d,p,g,v],[Math.cos(R),.6+w*.02,Math.sin(R)],u%5===0?[1.25,1.1,1.15]:[1,1,1],A,b?[[u*M,x],[(u+1)*M,x],[(u+1)*M,m]]:[[u*M,x],[(u+1)*M,x],[(u+1)*M,m],[u*M,m]])}}function p0(o,t,e,n,i,s){let r=si(),a={},c=Ks(5),l=new bt,f=[],h=(C,y)=>{let N=s?Math.floor((C-t.b[0])/300)+"_"+Math.floor((y-t.b[1])/350):`${C<-60?0:1}_${y<-230?0:y<110?1:2}`;return a[N]||(a[N]=new bt(ni))},u=(C,y,N,O,_,T,P,F,L,D,G,I,B,z)=>{let V=Math.hypot(O-y,_-N),W=y+(O-y)*F+T*I/2,Z=N+(_-N)*F+P*I/2;C.box(W,D,Z,L,G,I,Math.atan2(T,P),B,z)},d=(C,y,N,O,_,T,P,F)=>{if(y.length>260)return;let L=mn(y,-T),D={aS:[Tt.imperator,F,_,2],aF:[0,1]},G=y.length/2,I=Math.hypot(_,T);ie(y,!1,(z,V,W,Z,Y,et)=>{let Q=0;for(let pt=0;pt<G;pt++)y[pt*2]===z&&y[pt*2+1]===V&&(Q=pt);let lt=(Q+1)%G,ht=[z,O,V],at=[W,O,Z],X=[L[lt*2],O+_,L[lt*2+1]],K=[L[Q*2],O+_,L[Q*2+1]],j=[Y*_/I,T/I,et*_/I],nt=[[0,0],[1,0],[1,1],[0,1]];(W-z)*et-(Z-V)*Y>0?C.quad(ht,at,X,K,j,nt,P,D):C.quad(at,ht,K,X,j,nt,P,D)});let B=z=>[L[z*2],O+_,L[z*2+1]];for(let z=0;z<N.length;z+=3){let V=B(N[z]),W=B(N[z+1]),Z=B(N[z+2]),Y=(W[0]-V[0])*(Z[2]-V[2])-(Z[0]-V[0])*(W[2]-V[2]);C.tri(...Y>0?[V,Z,W]:[V,W,Z],[0,1,0],[0,0],[0,0],[0,0],P,D)}},p=(C,y,N,O,_)=>{let T=C.h,P=T>30,F=[1,.72,.36],L={aS:[Tt.imperator,_,2,2],aF:[0,1]};if((y==="lago"||y==="imperator"||y==="venezia"||y==="vene"||y==="palaz"||y==="treas"||y==="caes")&&P)for(let D of[T-.9,T-13.5,13.4])_e(l,O,D,.32,.5,y==="lago"?[1,.84,.58]:F);if(y==="lumiere"&&P&&T<125&&C.r.length===1&&d(N,O,C.t,T,9,5,[.3,.45,.58],_),y==="castle"&&P&&C.r.length===1&&(d(N,O,C.t,T,11,4.5,[.13,.34,.6],_),ie(O,!1,(D,G,I,B,z,V,W)=>{let Z=Math.floor(W/3.4);for(let Y=0;Y<Z;Y++)u(N,D,G,I,B,z,V,(Y+.5)/Z,1.7,T-.4,1.3,.6,[.85,.75,.6],L)})),y==="gold"&&P&&(Dt(N,O,T-5.5,5.8,.5,Tt.imperator,_,[.62,.64,.68]),ie(O,!1,(D,G,I,B,z,V,W)=>{let Z=Math.floor(W/8.5);for(let Y=0;Y<Z;Y++)u(N,D,G,I,B,z,V,(Y+.5)/Z,1.05,C.b+14,T-38-C.b,.9,[.6,.62,.66],L);for(let Y=0;Y<=Z;Y++)u(l,D,G,I,B,z,V,Y/Math.max(1,Z),.4,C.b+16,T-30-C.b,.3,[.5,.25,.035])})),y==="copper")for(let D=14;D<T-30;D+=7.2)Dt(N,O,D-.35,.95,.16,Tt.imperator,_,[1.12,1.09,1.06]),_e(l,O,D-.3,.24,.24,[.92,.62,.34]);if(y==="bay"){Dt(N,O,T-9,9.4,.5,Tt.imperator,_,[1.06,1.05,1.03]),_e(l,O,T-9.3,.25,.7,[1,.72,.36]);let D=0;ie(O,!1,(G,I,B,z,V,W,Z)=>{let Y=Math.max(1,Math.round(Z/8.5));for(let et=0;et<Y;et++){let Q=T-46+14*Math.abs(Math.sin(D++*.24));u(N,G,I,B,z,V,W,(et+.5)/Y,1.5,C.b,Q-C.b,1,[1.04,1.03,1.02],L),u(N,G,I,B,z,V,W,(et+.5)/Y,.35,Q,6,.5,[1.04,1.03,1.02],L)}})}if(y==="stripe"&&(Dt(N,O,T-14,10.5,.35,Tt.imperator,_,[.32,.2,.24]),Dt(N,O,T-3.2,3.6,.6,Tt.imperator,_,[1.1,1.05,1.08]),_e(l,O,T-3.5,.3,.75,[1,.35,.8])),y==="azure"&&P){Dt(N,O,T-7,7.2,.4,Tt.imperator,_,[.1,.34,.62]);for(let D of[T-7.2,T-.6])_e(l,O,D,.3,.6,[.2,.62,1])}if(y==="nova"&&P&&ie(O,!1,(D,G,I,B,z,V,W)=>{if(W<6)return;let Z=Math.round(W/9);for(let Y=0;Y<Z*3;Y++){let et=2.5+c()*6;et>W*.8||u(l,D,G,I,B,z,V,.1+c()*.8,et,18+c()*(T-28),.28,.5,[.05,.2,1])}}),y==="wine"&&(Dt(N,O,T-7,7.4,.25,Tt.imperator,_,[.07,.055,.06]),ie(O,!1,(D,G,I,B,z,V,W)=>{if(!(W>22.6||W<15)){u(N,D,G,I,B,z,V,.5,W+1.2,0,T+3.5,1.3,[.6,.012,.02],L);for(let Z of[0,1])u(l,D,G,I,B,z,V,Z,.7,14,T-11,1.7,[1,.05,.06])}})),y==="horse"&&ie(O,!1,(D,G,I,B,z,V,W)=>{if(!(W>13||W<2))for(let Z=9;Z<T-3;Z+=6.6)u(N,D,G,I,B,z,V,.5,W+.2,Z,.7,.16,[.05,.28,.62],L)}),y==="horse"&&Dt(N,O,T-3.4,3.6,.3,Tt.imperator,_,[.62,.7,.76]),y==="flam"&&(Dt(N,O,T-5.6,5.9,.5,Tt.imperator,_,[1,.97,.94]),_e(l,O,T-5.8,.3,.7,[1,.24,.62]),ie(O,!1,(D,G,I,B,z,V,W)=>{if(W<23)return;let Z=Math.round(W/11.2);for(let Y=1;Y<Z;Y++)u(N,D,G,I,B,z,V,Y/Z,.8,13,T-18,.7,[1,.97,.94],L)})),y==="harrah"&&Dt(N,O,T-4.4,4.8,.35,Tt.imperator,_,[1.02,1,.97]),y==="linq"&&Dt(N,O,T-3.2,3.5,.4,Tt.imperator,_,[1,1,1]),(y==="vene"||y==="palaz")&&(Dt(N,O,T-1.6,2.6,.9,Tt.imperator,_,y==="vene"?[1.02,.95,.82]:[.94,.66,.34]),Dt(N,O,T-13.8,1,.5,Tt.imperator,_,[1.02,.95,.82])),y==="treas"&&Dt(N,O,T-8,8.3,.35,Tt.imperator,_,[.5,.105,.075]),y==="holly"&&Dt(N,O,T-2.2,3,.7,Tt.imperator,_,[1.04,1,.9]),y==="chat"&&P&&Dt(N,O,T-5.2,5.5,.5,Tt.imperator,_,[.3,.38,.34]),y==="crom"&&(Dt(N,O,T*.45,2,.4,Tt.imperator,_,[1,.93,.8]),Dt(N,O,T-3,3.3,.5,Tt.imperator,_,[.2,.1,.08]),_e(l,O,T-3.1,.25,.6,[1,.62,.18])),y==="fonta"&&(Dt(N,O,T-9,9.6,1,Tt.imperator,_,[1.04,1.04,1.05]),Dt(N,O,T*.4,4.4,.5,Tt.imperator,_,[.95,.95,.96]),_e(l,O,T*.4+1.9,.5,.6,[.5,.75,1])),y==="cosmo")for(let D=20;D<T-4;D+=3.35)Dt(N,O,D,.34,.55,Tt.imperator,_,[.74,.79,.79]);if(y==="circ"&&(Dt(N,O,T-3,3.4,.4,Tt.imperator,_,[1.04,1.02,1]),ie(O,!1,(D,G,I,B,z,V,W)=>{W>21||W<12||u(N,D,G,I,B,z,V,.5,3,12,T-18,.3,[.62,.05,.24],L)})),y==="elara"){let D=0;for(let G=0;G<O.length;G+=2)O[G+1]-O[G]*.5>O[D+1]-O[D]*.5&&(D=G);N.box(O[D],T*.35,O[D+1],5,T*.65+7,5,0,[.45,.02,.03],L)}if(y==="caes"&&yu(N,O,T,L),y==="campa"&&_u(N,O,T,L),y==="verde"&&(Dt(N,O,T-9.5,9.8,.5,Tt.imperator,_,[.27,.3,.115]),Dt(N,O,T-19,1.1,.3,Tt.imperator,_,[.27,.3,.115])),y==="emerald"&&T>85&&Dt(N,O,T-8.4,8.6,.3,Tt.emerald,_,[.92,1,.96]),y==="aria")for(let D=0;D<5;D++)_e(l,O,T-.6-D*1.15,.42,.4,[1,.96,.88]);if(y==="veer"){let D=C.i==="52134834"?[.05,.7,1]:[1,.08,.55];for(let G=0;G<O.length;G+=2)for(let I=14;I<T;I+=3.4)l.box(O[G],I,O[G+1],1.9,.2,1.9,0,D)}if((y.startsWith("ny")||y==="bronze"||y==="copper"||y==="bay"||y==="samba"||y==="emerald")&&T>85){let D=O.length/2,G=Math.max(1,Math.floor(D/4));for(let I=0;I<D;I+=G)l.box(O[I*2],T+1.2,O[I*2+1],.7,.7,.7,0,[1,.03,.02])}if(C.i==="115661806"||C.i==="115661807"){let D=0,G=0;for(let I=0;I<O.length;I+=2)D+=O[I],G+=O[I+1];if(D/=O.length/2,G/=O.length/2,C.i==="115661807"){for(let I=0;I<5;I++)N.geo(new ut(4.8-I*.95,5.9-I*.95,4.2,12).translate(D,T+2.1+I*4,G),[1.05,1.06,1.1],L);N.geo(new pe(.8,16,8).translate(D,T+29,G),[1.05,1.06,1.1],L)}else N.geo(new ut(2.6,3.8,12,12).translate(D,T+6,G),[.9,.86,.82],L),N.geo(new ut(.2,1.4,14,8).translate(D,T+19,G),[.8,.8,.84],L)}};for(let C of t.b_){if(C.i==="1168129083"||C.i==="115095164")continue;C.s=uu[C.i]||C.s,C.s==="bronze"&&C.h>100&&(C.s="copper"),C.i==="1468774558"&&(C.h=9.8,C.s="glass"),C.i==="115773426"&&(C.b=17),C.i==="43875964"&&(C.h=60);let y=C.r[0],N=0,O=0;for(let z=0;z<y.length;z+=2)N+=y[z],O+=y[z+1];N/=y.length/2,O/=y.length/2;let _=h(N,O),T=c(),P=Tt[C.s]??Tt.shop,F=ii[C.s]||ii.shop,L=Math.abs(In(y)),D=C.b<1&&!C.k&&C.s!=="park"&&C.s!=="ivory"&&C.s!=="campa"?1:0,G=C.b<1?0:C.b;if(C.i==="135332960"){bu(_,y);continue}if(u0(_,C.r,C.t,G,C.h,P,T,D),C.k==="roof"){Dt(_,y,C.h-.75,.9,.25,P,T);let z=[1e9,0];C.b<12&&ie(y,!1,(V,W,Z,Y,et,Q,lt)=>{let ht=Math.max(1,Math.round(lt/9));for(let at=0;at<ht;at++){let X=(at+.5)/ht,K=V+(Z-V)*X-et*.7,j=W+(Y-W)*X-Q*.7;Math.hypot(K-z[0],j-z[1])>6&&(f.push([K,0,j,.32,C.b]),z=[K,j])}});continue}if(D&&C.h>7&&!i){let z=[[.42,.03,.05],[.03,.1,.07],[.02,.05,.16],[.55,.3,.07],[.05,.05,.06],[.3,.05,.16]],V={aS:[Tt.imperator,.5,2,2],aF:[0,1]},W=[.78,.72,.62];ie(y,!1,(Z,Y,et,Q,lt,ht,at,X)=>{if(at<6)return;let K=(et-Z)/at,j=(Q-Y)/at,nt=T*7,it=(et-Z)*ht-(Q-Y)*lt>0;for(let pt=Math.ceil((X+2.7)/5.2+nt-.5);(pt+.5-nt)*5.2<X+at-2.7;pt++){let mt=Math.abs(Math.sin(pt*12.9898+T*78.233)*43758.5453)%1;if(mt>.34)continue;let Ct=(pt+.5-nt)*5.2-X,yt=Z+K*Ct,_t=Y+j*Ct;if(Math.hypot(yt-44,_t-52.8)<7||Math.hypot(yt-2458.8,_t+6431.5)<14.5||Math.hypot(yt-518.5,_t+1646.9)<14||Math.hypot(yt-597.9,_t+1798.5)<14||Math.hypot(yt+229.3,_t-143.5)<10||Math.hypot(yt+33,_t+105.2)<12||Math.hypot(yt+120,_t+316)<17||Math.hypot(yt+76.7,_t+425.7)<12.6||Math.hypot(yt-45.6,_t-1312.3)<8.5||Math.hypot(yt-94.6,_t-1346)<9||Xa.some(tt=>Math.abs(yt-tt[0])<8&&Math.abs(_t-tt[1])<tt[2]+2.6))continue;let H=z[Math.floor(mt*17.6)%6],q=(tt,$,ct)=>[yt+K*tt+lt*$,ct,_t+j*tt+ht*$],J=[[0,0],[1,0],[1,1],[0,1]],st=(tt,$,ct,ot,ft,gt)=>it?_.quad(tt,$,ct,ot,ft,J,gt,V):_.quad($,tt,ot,ct,ft,J,gt,V);{let tt=mt<.24?{aS:[Tt.awning,.5,2,2],aF:[0,1]}:V,$=(ct,ot,ft,gt,xt)=>it?_.quad(ct,ot,ft,gt,xt,J,H,tt):_.quad(ot,ct,gt,ft,xt,[J[1],J[0],J[3],J[2]],H,tt);$(q(-2.3,1.3,3.36),q(2.3,1.3,3.36),q(2.3,.08,4.04),q(-2.3,.08,4.04),[lt*.5,.85,ht*.5]),$(q(-2.3,1.3,3.1),q(2.3,1.3,3.1),q(2.3,1.3,3.36),q(-2.3,1.3,3.36),[lt,0,ht])}st(q(2.3,1.28,3.35),q(-2.3,1.28,3.35),q(-2.3,.08,4.02),q(2.3,.08,4.02),[0,-1,0],H.map(tt=>tt*.6))}})}p(C,C.s,_,y,T);let I=C.h>30,B=F[3][0]===2;if(Dt(_,y,C.h-.35,I?1.7:1.25,I?.45:.38,P,T),D&&C.h>7&&Dt(_,y,4.95,.42,.3,P,T),I&&F[3][3]>.5&&(Dt(_,y,C.h-7.4,.6,.35,P,T),Dt(_,y,G+13,.6,.35,P,T)),F[3][2]>.7){let z=new Pt(F[4]),V=[z.r,z.g,z.b];if(_e(l,y,C.h+(I?.6:.4),I?.55:.2,I?.52:.42,V),B&&(_e(l,y,C.h-1.5,.12,.09,V),_e(l,y,5.42,.12,.34,V)),C.s==="rosada")for(let W=0;W<3;W++)_e(l,y,C.h-5-W*2.4,.3,.1,V)}if(L>260){let z=Math.min(26,2+L/420|0),V=1e9,W=-1e9,Z=1e9,Y=-1e9;for(let Q=0;Q<y.length;Q+=2)V=Math.min(V,y[Q]),W=Math.max(W,y[Q]),Z=Math.min(Z,y[Q+1]),Y=Math.max(Y,y[Q+1]);let et=(Q,lt)=>{let ht=!1;for(let at=0,X=y.length/2-1;at<y.length/2;X=at++)y[at*2+1]>lt!=y[X*2+1]>lt&&Q<(y[X*2]-y[at*2])*(lt-y[at*2+1])/(y[X*2+1]-y[at*2+1])+y[at*2]&&(ht=!ht);return ht};for(let Q=0;Q<z;Q++){let lt=V+(W-V)*c(),ht=Z+(Y-Z)*c(),at=2.2+c()*4,X=2+c()*3;if(et(lt-at,ht-X)&&et(lt+at,ht+X)&&et(lt+at,ht-X)&&et(lt-at,ht+X)){let K=.62+c()*.3;_.box(lt,C.h,ht,at,1.1+c()*1.8,X,0,[K,K,K],{aS:[Tt.imperator,.5,2,2],aF:[0,1]})}}}(C.s==="imppod"||C.s==="lagopod"||C.s==="lumpod")&&C.h>10&&C.h<20&&ie(y,!1,(z,V,W,Z,Y,et,Q)=>{if(Q<14||Math.abs((z+W)/2)>235)return;let lt=Math.floor(Q/5.2);for(let ht=0;ht<=lt;ht++){let at=(ht+.02)/(lt+.04);Math.hypot(z+(W-z)*at-44,V+(Z-V)*at-52.8)<5||Math.hypot(z+(W-z)*at+229.3,V+(Z-V)*at-143.5)<11||Math.hypot(z+(W-z)*at+33,V+(Z-V)*at+105.2)<8||Math.hypot(z+(W-z)*at+120,V+(Z-V)*at+316)<17||Math.hypot(z+(W-z)*at+76.7,V+(Z-V)*at+425.7)<12||f.push([z+(W-z)*at+Y*.75,.15,V+(Z-V)*at+et*.75,.42,4.85])}})}let g=[new bt(ni),new bt(ni),new bt(ni),new bt(ni)],v={};for(let C of e){let y=typeof C[C.length-1]=="string"?C.pop():"",N=C[0]%1e3,O=Math.floor(C[0]/1e3),_=C.slice(1);if(O&&(v[O]||(v[O]=[new bt(ni),new bt])),_.length<6)continue;let T=_[0],P=_[1];if(Math.abs(N-112)<1&&T>900&&P<-600||Math.abs(N-111)<1&&Math.abs(T+261)<140&&Math.abs(P-1970)<140||Math.abs(T+47)<2&&Math.abs(P+883)<2||N>60&&N<70&&Math.hypot(T+929,P-2503)<170)continue;let F=(T>0?1:0)+(P>0?2:0),L=[];for(let B=0;B<_.length;B+=2)L.push(new rt(_[B],_[B+1]));let D=Ze.triangulateShape(L,[]).flat(),G=c(),I=y==="bronze"&&N>100?"copper":ii[y]?y:N>150&&P<-1e3&&G<.6?"gold":["far1","far2","far3"][G*3|0];if(u0(O?v[O][0]:g[F],[_],D,-2.5,N,Tt[I],c(),0),N>60){let B=new Pt(ii[I][4]);_e(O?v[O][1]:l,_,N-.2,1.3,.3,[B.r,B.g,B.b])}}let R=[];for(let C in a){let y=new ue(a[C].build(),r);y.castShadow=y.receiveShadow=!0,y.matrixAutoUpdate=!1,o.add(y),R.push(y)}let M=g.filter(C=>C.p.length).map(C=>{let y=new ue(C.build(),r);return y.matrixAutoUpdate=!1,o.add(y),y}),x=new He({vertexColors:!0,toneMapped:!0}),m=new ue(l.build(),x);x.name="neon",x.onBeforeCompile=C=>{C.uniforms.uNight=re.uNight,C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight,uFly;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb*.55+.12,diffuseColor.rgb*3.4+.25,uNight)*(uFly>1.5?mix(1.,.62,3.-uFly):mix(1.,.20,uFly));`),C.uniforms.uFly=re.uFly},m.matrixAutoUpdate=!1,o.add(m);let w={};for(let C in v)w[C]=v[C].map((y,N)=>{let O=new ue(y.build(),N?x:r);return O.matrixAutoUpdate=!1,o.add(O),O});let A=new bt;A.geo(new ut(.86,1,.9,i?6:9,1,!0).translate(0,.5,0)),A.geo(new Lt(2.5,.05,2.5).translate(0,.975,0)),A.geo(new ut(1.2,.86,.03,8,1,!0).translate(0,.94,0)),A.geo(new Lt(2.5,.035,2.5).translate(0,.0175,0));let b=A.build(),E=new Ft,S={};f.forEach(C=>{var y;return(S[y=Math.floor(C[0]/380)+","+Math.floor(C[2]/380)]||(S[y]=[])).push(C)});let U=Object.values(S).map(C=>{let y=new Se(b,n.stone,C.length);return C.forEach(([N,O,_,T,P],F)=>y.setMatrixAt(F,E.makeScale(T,P,T).setPosition(N,O,_))),y.userData.kd="col",y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),o.add(y),y});return{mat:r,cols:U,sil:w,near:R,far:M,neon:m}}var ki=[.76,.62,.44],Mt=[.84,.73,.56],Po=[.36,.135,.085],Mu=[.085,.095,.11],m0=[.12,.33,.28],Qt=[.035,.04,.045],Io=[.66,.43,.22],g0=[.2,.13,.1],gn=[.13,.075,.045];function x0(o,t,e,n){let i=(r,a,c,l)=>l?r.geo(a,c,l):r.geo(a,c);return(r,a,c,l)=>{let f=Math.hypot(c-r,l-a),h=(c-r)/f,u=(l-a)/f,d=-u,p=h,g=Math.atan2(d,p),v=new Ft().makeBasis(new k(Math.cos(g),0,-Math.sin(g)),new k(0,1,0),new k(d,0,p)),R=Math.cos(g)*h-Math.sin(g)*u,M=(x,m,w,A)=>x.applyMatrix4(v).translate(r+h*m+d*A,w,a+u*m+p*A);return{L:f,sgn:R,geo:(x,m,w,A,b,E)=>i(o,M(x,m,w,A),b,E?n:e),box:(x,m,w,A,b,E,S,U)=>i(o,M(new Lt(A,b,E).translate(0,b/2,0),x,m,w),S,U?n:e),lit:(x,m,w,A,b,E,S=.06)=>i(t,M(new Lt(A,b,S).translate(0,b/2,0),x,m,w),E),hot:(x,m,w,A,b)=>i(t,M(x,m,w,A),b),xz:(x,m)=>[r+h*x+d*m,a+u*x+p*m]}}}var wu=(o,t,e,n,i,s,r)=>{let a=new cn;a.moveTo(-o/2,0),a.lineTo(o/2,0),a.lineTo(o/2,t),e&&a.lineTo(0,t+e),a.lineTo(-o/2,t),a.lineTo(-o/2,0);let c=new Tn;return c.moveTo(-n,i),c.lineTo(-n,s),c.absarc(0,s,n,Math.PI,0,!0),c.lineTo(n,i),c.lineTo(-n,i),a.holes.push(c),new Rn(a,{depth:r,bevelEnabled:!1,curveSegments:10})},ze=(o,t,e=Math.PI,n=18)=>new Zt(o,t,4,n,e);function v0(o,t,e,n,i){let s=x0(o,t,e,n),r=i?.piers;for(let[a,c,l,f,h,u]of[[-39.15,1289,-39.15,1309.9,2,0],[-44.6,1310,-70.3,1336,3,0]]){let d=s(l,f,a,c),p=d.L/h,g=5.3,v=9.3,R=4.3,M=p*.29;for(let x=0;x<h;x++){let m=(x+.5)*p;d.geo(wu(p,v,R,M,2.9,7.3,.7),m,g,.02,Po,1),d.lit(m,g+2.9,.1,M*2,4.5,[.34,.22,.11]),d.hot(new Ut(M,16,0,Math.PI),m,g+7.3,.13,[.34,.22,.11]);for(let E of[-.5,0,.5])d.box(m+E*M*1.1,g+2.9,.22,.16,4.4+Math.sqrt(1-E*E*1.21)*M,.14,Qt);for(let E of[4.6,6.2,7.3])d.box(m,g+E,.22,M*2,.13,.14,Qt);d.geo(ze(M+.24,.3),m,g+7.3,.66,Mt);for(let E of[-1,1])for(let S=0;S<5;S++)d.box(m+E*(M+.28),g+2.9+S*.95,.42,.62,.55,.76,Mt);d.box(m,g+2.35,.5,M*2+1.5,.5,1.1,Mt),d.geo(new Lt(.7,1.1,.5),m,g+7.3+M+.34,.68,Mt);for(let E of[.9,1.7])d.box(m,g+E,.38,p,.24,.78,Mt);for(let E of[4.1,5.9,7.7])for(let S of[-1,1])d.box(m+S*(p/2+M+.6)/2,g+E,.37,p/2-M-.6,.34,.76,Mt);let w=Math.hypot(p/2,R)+.5,A=Math.atan2(R,p/2);for(let E of[-1,1])d.geo(new Lt(w,.52,1.25).rotateZ(-E*A),m+E*p/4,g+v+R/2+.18,.42,Mt),d.geo(new Lt(w,.22,1.5).rotateZ(-E*A),m+E*p/4,g+v+R/2+.52,.42,Mt);d.box(m,g+v+R-.1,.42,.9,1.1,.9,Mt),d.geo(new Et(.52,10,8),m,g+v+R+1.45,.42,Mt),d.geo(ze(.62,.17,6.2832,14),m,g+v+1.9,.72,Mt),d.geo(new Ut(.6,14),m,g+v+1.9,.74,Qt);let b=new cn;b.moveTo(-p/2,0),b.lineTo(p/2,0),b.lineTo(0,R),b.lineTo(-p/2,0),d.geo(new Rn(b,{depth:9,bevelEnabled:!1}),m,g+v,-9,Mu)}for(let x=0;x<=h;x++){let m=Math.min(Math.max(x*p,.65),d.L-.65);for(let w=0;w<7;w++)d.box(m,g+w*1.4,.55,1.3,w%2?.5:.9,1.25,w%2?Mt:Po,!(w%2));for(let w=0;w<7;w++)d.box(m,g+w*1.4+(w%2?.5:.9),.52,1.22,w%2?.9:.5,1.15,w%2?Po:Mt,w%2);d.box(m,g+v,.55,1.6,.5,1.5,Mt),d.geo(new pe(.72,1.5,4).rotateY(.785),m,g+v+1.25,.55,Mt)}d.box(d.L/2,g-.35,.6,d.L,.5,1.3,Mt)}for(let[a,c,l]of[[-44,1288,[0,1,3]],[-64,1311,[0,1,2,3]]])for(let f of l){let h=Math.sin(f*1.5708),u=Math.cos(f*1.5708),d=s(a+h*3.5-u*3.5,c+u*3.5+h*3.5,a+h*3.5+u*3.5,c+u*3.5-h*3.5),p=.12;d.geo(new Ut(.95,18),3.5,11.2,p+.08,Qt),d.geo(ze(1.08,.24,6.2832,20),3.5,11.2,p+.05,Mt),d.lit(3.5,15.6,p,1.7,3,[.34,.22,.11]),d.hot(new Ut(.85,12,0,Math.PI),3.5,18.6,p+.04,[.34,.22,.11]),d.geo(ze(1.02,.22),3.5,18.6,p,Mt);for(let g of[-1,1])d.box(3.5+g*1.02,15.5,p,.36,3.1,.4,Mt);d.box(3.5,15.2,p+.1,2.9,.36,.7,Mt),d.box(3.5,15.6,p+.05,.12,3.8,.1,Qt),d.box(3.5,17.2,p+.05,1.7,.12,.1,Qt);for(let g of[.35,6.65])d.box(g,21.6,.2,.9,2.3,.9,Mt),d.geo(new Et(.42,8,6),g,24.3,.2,Mt)}{let f=s(-45.95,1285.8,-45.95,1258.4),h=f.L,u=12.4,d=17.6,p=15;f.box(h/2,u,-p/2+.9,h,d-u,p+1.9,ki);for(let m=0;m<4;m++)f.box(h/2,u+.9+m*.86,-p/2+.9,h+.18,.4,p+2.08,m%2?[.7,.6,.48]:Mt);f.box(h/2,u-.15,-p/2+1,h+.7,.5,p+2.5,Mt),f.box(h/2,d-.9,-p/2+1.05,h+1.1,.35,p+2.9,Mt),f.box(h/2,d-.5,-p/2+1.1,h+2,.5,p+3.8,Mt);for(let m=0;m<46;m++)f.box((m+.5)*h/46,d-1.28,1.95,.32,.36,.5,Mt);let g=[1.1,2.9,7,8.8,13.7-2.2,13.7+2.2,h-8.8,h-7,h-2.9,h-1.1];for(let m of g){f.box(m,0,1,1.5,1.5,1.5,Mt),f.geo(new ut(.64,.7,.3,14),m,1.65,1,Mt),f.geo(new ut(.48,.57,9.2,14,1,!0),m,6.4,1,ki);for(let A of[-1,1])f.geo(ze(.24,.14,6.2832,9),m+A*.5,11.35,1+.34,Mt);f.geo(new ut(.62,.48,.6,14),m,11.3,1,Mt),f.box(m,11.6,1,1.45,.68,1.45,Mt),r&&r.push(f.xz(m,1))}f.box(h/2,13.2,1.95,11.8,2.6,.4,Mt);for(let m of[5,h/2,h-5]){f.box(m,5.2,.02,1.55*2+1.4,7,.3,ki),f.lit(m,6,.16,1.55*2,3.3,[.36,.235,.12]),f.hot(new Ut(1.55,16,0,Math.PI),m,9.3,.2,[.36,.235,.12]),f.geo(ze(1.55+.18,.24),m,9.3,.2,Mt);for(let A of[-1,1])f.box(m+A*(1.55+.18),5.9,.2,.42,3.4,.42,Mt);for(let A of[-.5,0,.5])f.box(m+A,6,.24,.1,4.4,.1,Qt);for(let A of[7.3,9.25])f.box(m,A,.24,1.55*2,.11,.1,Qt);f.box(m,5.5,.3,1.55*2+1.5,.45,.8,Mt)}let v=s(-52.75,1268.9,-52.75,1258.4);for(let m=0;m<3;m++){let w=1.9+m*3.3;v.lit(w,.15,.12,2.5,4.1,[.8,.55,.28]);for(let A of[-1.25,0,1.25])v.box(w+A,.15,.2,.12,4.1,.12,Qt);v.box(w,2.7,.2,2.6,.12,.12,Qt),v.box(w,4.25,.25,3,.6,.6,Mt)}f.lit(h-5.2,u-.24,-3,6,.08,[1,.8,.5],5);{let b=-45.95-p-.6,E=[-43.45,d,1285.8+.6],S=[-43.45,d,1258.4-.6],U=[b,d,1258.4-.6],C=[b,d,1285.8+.6],y=6.5,N=[(-43.45+b)/2,d+3.4,1285.8-y],O=[(-43.45+b)/2,d+3.4,1258.4+y],_=[0,0],T=(P,F,L,D)=>{let G=new k().subVectors(new k(...F),new k(...P)).cross(new k().subVectors(new k(...L),new k(...P))).normalize(),I=[G.x,G.y,G.z];if(G.y<0)throw new Error("roof");D?o.quad(P,F,L,D,I,[_,_,_,_],m0,e):o.tri(P,F,L,I,_,_,_,m0,e)};T(E,S,O,N),T(U,C,N,O),T(S,U,O),T(C,E,N)}let R=h/2,M=2.5,x=d+2.3;f.box(R,d,M-.5,9.4,.9,1.5,Mt),f.geo(new ut(1.95,1.95,.9,26).rotateX(1.5708),R,x,M-.5,Mt),f.geo(ze(1.95,.26,6.2832,28),R,x,M,ki),f.hot(new Ut(1.62,26),R,x,M+.02,[.95,.88,.72]);for(let m=0;m<12;m++){let w=m/12*6.2832;f.geo(new Lt(m%3?.07:.13,.32,.06).translate(0,1.36,0).rotateZ(w),R,x,M+.05,Qt)}f.geo(new Lt(.13,.95,.06).translate(0,.42,0).rotateZ(1.05),R,x,M+.07,Qt),f.geo(new Lt(.09,1.35,.06).translate(0,.6,0).rotateZ(-1.05),R,x,M+.09,Qt);for(let m of[-1,1]){f.geo(ze(1.1,.34,5.2,18).rotateZ(m>0?2.2:-1.2),R+m*3,d+1.55,M-.45,Mt),f.geo(ze(.5,.24,6.2832,12),R+m*3,d+1.55,M-.35,ki),f.geo(ze(.62,.24,5,14).rotateZ(m>0?2.6:-1.6),R+m*4.5,d+1.25,M-.45,Mt);for(let w=0;w<6;w++)f.geo(new Et(.34-w*.03,7,6),R+m*(2+w*.42),d+3.4-w*.28+.16*(w%2),M-.4,Mt)}for(let m=0;m<13;m++){let w=.25+m/12*2.64;f.geo(new Et(.3,7,6).scale(1,1.5,.8).rotateZ(w-1.57),R+Math.cos(w)*2.28,x+Math.sin(w)*2.28,M-.2,Mt)}f.geo(new ut(.5,.28,.7,10),R,x+2.85,M-.4,Mt),f.geo(new pe(.42,1.3,8),R,x+3.8,M-.4,Mt);for(let m of[1,h-1])f.box(m,d,1.9,1.5,.7,1.5,Mt),f.geo(new ut(.62,.3,1,10),m,d+1.2,1.9,Mt),f.geo(new Et(.5,10,8),m,d+1.9,1.9,Mt)}}function y0(o,t,e,n,i){let s=x0(o,t,e,n),r=(u=>()=>(u=u*16807%2147483647)/2147483647)(4711),a=4.35,c=[.6,.44,.27],l=[.72,.55,.36],f=[.52,.275,.095],h=[.2,.1,.04];for(let[u,d,p,g]of[[851,-1480,889,-1608],[889,-1608,870,-1614]]){let v=s(u,d,p,g),R=Math.round(v.L/13.4),M=v.L/R,x=v.L>30,m=a*3+.5;v.box(v.L/2,0,.2,v.L,m,.5,Io),v.box(v.L/2,0,.5,v.L,.7,.3,c);for(let w of[a,a*2])v.box(v.L/2,w-.14,.52,v.L,.3,.3,l);if(v.box(v.L/2,m-.35,.75,v.L+.6,.35,1.3,l),x){v.box(v.L/2,0,-19.3,v.L,m,.5,Io);let w=new cn;w.moveTo(1.6,0),w.lineTo(-9.6,4.9),w.lineTo(-20.8,0),w.lineTo(1.6,0),v.geo(new Rn(w,{depth:v.L+.4,bevelEnabled:!1}).rotateY(-1.5708).translate((v.L+.4)/2,0,0),v.L/2,m,0,g0);for(let A=0;A<v.L/.9;A++)v.geo(new Lt(.1,.1,12.1).rotateX(.4127),A*.9+.3,m+2.5,-3.95,[.26,.17,.13])}for(let w=0;w<R;w++){let A=(w+.5)*M,b=w%2===0,E=b?3.5:2.6,S=b?2.3:1.75;for(let C=0;C<3;C++){let y=C*a+.3,N=r()>.16,O=.75+r()*.5,_=(N?f:h).map(F=>F*O),T=3.2,P=C===0&&!b;v.box(A,y,.42,E*2+.7,T+.35,.22,l),v.lit(A,y+.05,.5,E*2,T,_,.1);for(let F of[-1,1])v.lit(A+F*(E-.45),y+.05,.53,.8,T,_.map((L,D)=>L*[.72,.62,.5][D]),.1);if(v.lit(A,y+.05,.53,E*2-1.7,.85,_.map(F=>F*.45),.08),N)for(let F of[-.3,.32])v.lit(A+F*E*1.4,y+1.5,.55,.5,.45,[1,.66,.32],.08);for(let F=0;F<=4;F++)v.box(A-E+F*E/2,y,.6,.11,T+.1,.12,gn);v.box(A,y+T-.75,.6,E*2,.1,.12,gn),v.box(A,y+T,.6,E*2+.1,.13,.14,gn),P&&v.geo(ze(E*.98,.22),A,y+T-.5,.62,l);for(let F of[-1,1]){let L=A+F*(M/2-1.55);v.lit(L,y+.3,.48,1,2.5,r()>.45?f.map(D=>D*.8):h.map(D=>D*.5),.08),v.box(L,y+.3,.55,.07,2.5,.08,gn);for(let D of[-.83,.83])v.box(L+D,y+.25,.5,.56,2.6,.1,[.1,.085,.06]);v.box(L,y+2.9,.52,1.5,.18,.2,l),v.lit(A+F*(E+.62),y+2.1,.66,.2,.36,[2.2,1.4,.65],.2),v.box(A+F*(E+.62),y+2.46,.62,.26,.08,.3,Qt)}if(C){let F=E*2+1.5,L=C*a;v.box(A,L-.1,S/2+.4,F,.28,S,c),v.box(A,L+1.12,S+.33,F,.07,.08,Qt),v.box(A,L+.28,S+.33,F,.05,.06,Qt);for(let G of[-1,1])v.box(A+G*(F/2-.04),L+1.12,S/2+.4,.06,.07,S,Qt);let D=Math.round(F/.42);for(let G=0;G<=D;G++)v.box(A-F/2+G*F/D,L+.18,S+.33,.035,.96,.035,Qt);for(let G of[-1,1])for(let I=1;I<5;I++)v.box(A+G*(F/2-.04),L+.18,.45+I*S/5,.035,.96,.035,Qt);for(let G of[-1,1])r()>.3&&(v.box(A+G*1.3,L+.2,1.3,.75,.38,.7,l),v.box(A+G*1.3,L+.5,1,.75,.5,.15,l))}}let U=E*2+1.5;for(let C of[-1,1]){let y=A+C*(U/2-.35);v.box(y,0,S+.1,.62,a*2-.1,.62,b?[.42,.24,.14]:c,b),v.box(y,a*2-.45,S+.1,.8,.35,.8,l),v.box(y,a-.45,S+.1,.74,.3,.74,l),b&&v.box(y,a*2+.18,S+.1,.26,a-1,.26,gn)}if(b){v.box(A,a*3-.85,S+.1,U+.5,.26,.2,gn);for(let C=0;C<=11;C++)v.box(A-U/2+C*U/11,a*3-.6,S/2+.55,.12,.2,S+.9,gn)}else{v.box(A,m+.5,-2,3.4,2.1,3,Io),v.lit(A,m+.9,-.48,2.1,1.35,r()>.4?f:h,.08);for(let C of[-.5,0,.5])v.box(A+C*2.1,m+.9,-.42,.08,1.35,.08,gn);v.geo(new ut(1.95,1.95,3.5,14,1,!1,-1.5708,Math.PI).rotateX(1.5708).scale(1,.55,1),A,m+2.6,-1.9,g0)}}}}function _0(o,t,e,n){let i=(l,f,h=1)=>{if(!l.p.length)return;let u=new ue(l.build(),f);u.castShadow=!!h,u.receiveShadow=!!h,t.add(u)},s=new bt,r=new bt,a=new bt,c=null;if(o==="s1"){let l=new bt({aS:4,aF:2}),f={aS:[Tt.flood,.5,40,2],aF:[0,1]},h=l.geo.bind(l),u=l.box.bind(l),d=l;l.geo=(w,A)=>h(w,A.map(b=>b*b*.9),f),l.box=(w,A,b,E,S,U,C=0,y=[1,1,1])=>{if(y!==R)return u(w,A,b,E,S,U,C,y);let N=new Lt(E,S,U);C&&N.rotateY(C),h(N.translate(w,A+S/2,b),[.46,.2,.13],{...f,aS:[Tt.floodb,.5,40,2]})},c=()=>i(l,si());{let w=new bt({aS:4,aF:2});v0(w,a,f,{aS:[Tt.floodb,.5,40,2],aF:[0,1]},n),i(w,si())}let p=[.42,.66,.54],g=[.42,.42,.42],v=[1.05,.95,.8],R=[.72,.36,.18],M=[.16,.48,.44],x=(w,A,b,E,S,U,C,y=14)=>d.geo(new ut(A,w,b,y).translate(E,S+b/2,U),C),m=(w,A,b,E,S,U=1,C=1,y=1)=>d.geo(new Et(w,14,10).scale(U,C,y).translate(A,b,E),S);{let b=(S,U,C,y,N,O,_)=>{let T=Math.cos(.5),P=Math.sin(.5);d.box(-40+S*T+C*P,U,1312-S*P+C*T,y,N,O,.5,_)},E=[.5,.49,.47];b(0,0,0,14,1.1,14,g),b(0,1.1,0,13,1,13,E),b(0,2.1,0,12,.8,12,g),b(0,2.9,0,9.4,9.4,9.4,[.36,.36,.36]),b(0,12,0,11.2,.5,11.2,g),b(0,12.5,0,12.2,.9,12.2,E),b(0,13.4,0,11.2,.8,11.2,g);for(let S of[0,1,2,3])for(let U=0;U<5;U++){let C=-4.6+U*2.3,y=S<2?C:S===2?-4.75:4.75,N=S<2?S?-4.75:4.75:C;b(y,2.9,N,1.15,8.6,1.15,E),b(y,11.2,N,1.5,.6,1.5,g),b(y,2.9,N,1.5,.7,1.5,g)}for(let S=0;S<9;S++)b(0,3.2+S,0,9.55,.12,9.55,[.26,.26,.26]);for(let[S,U]of[[-9,6],[9,-4]])a.box(-40+S,.5,1312+U,.8,.3,.8,0,[.7,1,.8])}{x(9.5,9.2,7,-86,0,1322,v,28),x(8.6,8.6,1.2,-86,7,1322,[.95,.84,.7],28),x(5.6,5.6,8,-86,8,1322,[.8,.7,.58],24);for(let b=0;b<16;b++){let E=b/16*6.283;x(.5,.45,8,-86+Math.cos(E)*6.9,8,1322+Math.sin(E)*6.9,v,8)}x(8,8,1.4,-86,16,1322,v,28),x(6,5.6,2.4,-86,17.4,1322,v,24),d.geo(new Et(5.5,24,10,0,6.3,0,1.57).translate(-86,19.8,1322),v),x(1.1,.9,2.6,-86,25,1322,v,10),m(1,-86,28,1322,v)}for(let[w,A]of[[-64,1311],[-44,1288]]){for(let b=0;b<9;b++)d.box(w,b*2.4,A,7,b%2?.9:2.4,7,0,b%2?[1.05,1,.9]:R);for(let b=0;b<9;b++)d.box(w,b*2.4+1.9,A,7.2,.5,7.2,0,[1.05,1,.9]);d.box(w,21.6,A,8,1.1,8,0,[1.05,1,.9]),d.geo(new Et(3.9,18,9,0,6.3,0,1.57).scale(1,1.05,1).translate(w,22.7,A),M),x(.9,.7,1.8,w,26.6,A,M,8),d.geo(new pe(.3,2.6,6).translate(w,29.6,A),M)}{let w=[[-70,24,1300],[-104,44,1322],[-150,46,1326],[-196,30,1318],[-218,22,1290],[-212,40,1245],[-206,26,1200],[-190,20,1150],[-160,30,1112],[-118,24,1104],[-92,34,1130],[-86,21,1172],[-82,42,1204],[-72,40,1216],[-74,20,1222],[-80,30,1250],[-62,20,1276]].map(E=>new k(...E)),A=new ln(w,!0),b=[.85,.07,.08];for(let E of[-.65,.65]){let S=new hn(A,260,.24,5,!0);S.translate(E*.7,0,E*.7),d.geo(S,b)}d.geo(new hn(A,260,.34,5,!0).translate(0,-.9,0),b);for(let E=0;E<46;E++){let S=A.getPointAt(E/46);S.y<15||(x(.32,.26,S.y-1,S.x+1.6,0,S.z+1.2,[1.1,.95,.72],6),E%2&&x(.32,.26,S.y-1,S.x-1.6,0,S.z-1.2,[1.1,.95,.72],6))}for(let E=0;E<90;E++){let S=A.getPointAt(E/90);a.box(S.x,S.y+.5,S.z,.22,.22,.22,0,[1,.25,.2])}}}if(o==="n2"){let l=new bt({aS:4,aF:2}),f={aS:[Tt.flood,.5,40,2],aF:[0,1]};y0(l,a,f,{aS:[Tt.floodb,.5,40,2],aF:[0,1]},n),i(l,si())}if(o==="s2"){s.geo(new ut(1.7,2.6,38,4).rotateY(.785).translate(-112,19,1962),[.72,.66,.58]),s.geo(new pe(1.75,3.6,4).rotateY(.785).translate(-112,39.8,1962),[1.1,.9,.5]);let l=[.75,.13,.12],f=[.12,.25,.62],h=[.95,.68,.22],u=[1.12,1.08,1];[[-150,1532,7,40,f],[-172,1545,8.5,56,l],[-160,1561,6,46,h],[-190,1557,7.5,62,f],[-206,1532,6.5,44,l],[-148,1581,6,38,l],[-184,1583,8,52,h],[-207,1577,6,48,f],[-284,1609,7,40,l],[-276,1630,8,46,f],[-287,1647,6.5,38,h],[-235,1631,8,54,l],[-256,1647,6,46,f],[-236,1659,7,50,h],[-265,1663,6,38,l]].forEach(([d,p,g,v,R])=>{s.geo(new ut(g,g*1.04,v,16,1,!0).translate(d,v/2,p),u),s.geo(new ut(g*1.16,g*1.02,3,16).translate(d,v-.5,p),u),s.geo(new pe(g*1.2,g*3.1,16).translate(d,v+1+g*1.55,p),R),a.geo(new Zt(g*1.18,.14,4,20).rotateX(Math.PI/2).translate(d,v+1.05,p),[1,.75,.4])})}c&&c(),i(s,e.conc),i(r,e.metal),i(a,Nn(.3,2.4),0)}var Ce=[.02,.02,.022],Ot=[.62,.63,.65],Su=[.72,.5,.18],M0=[.022,.022,.024],b0=(o,t,e,n,i={})=>{let s=t/o.L,r=(n-o.wr)/(o.H-o.wr),a=c=>o.wr+(c-o.wr)*(c>o.wr?r:1);return{...o,L:t,W:e,H:n,wb:o.wb.map(c=>c*s),prof:o.prof.map(([c,l,f,h])=>[c*s,l,a(f),h]),cab:o.cab.map(([c,l,f,h,u])=>[c*s,a(l),a(f),h,u]),belt:a(o.belt||.95),ly:a(o.ly||.68),my:a(o.my||.99),mz:(o.mz??.55)*s,...i}},Jt=(o,t,e,n,i,s,r=8)=>{let a=new k(...t),c=new k(...e).sub(a),l=c.length();o.geo(new ut(n,n,l,r).applyQuaternion(new ne().setFromUnitVectors(new k(0,1,0),c.normalize())).translate(a.x+c.x*l/2,a.y+c.y*l/2,a.z+c.z*l/2),i,s)};function w0(o,t){let e=(b,E,S,U)=>({...o(b,E,S),...U}),{sport:n,muscle:i,hyper:s,suv:r}=t,a=e(3.95,1.78,1.5,{wr:.32,wb:[1.2,-1.22],ly:.7,my:1,mz:.62,belt:.96,seats:[.1,-.7],prof:[[-1.975,.4,.95,.8],[-1.9,.28,1.04,.92],[-1.6,.2,1.05,.985],[-.8,.18,.98,1],[0,.18,.955,1],[.8,.18,.95,.997],[1.35,.19,.9,.975],[1.75,.22,.81,.9],[1.9,.26,.73,.8],[1.975,.34,.6,.66]],cab:[[-1.9,1.02,1.08,.86,.8],[-1.72,1.02,1.38,.9,.72],[-1.45,1,1.48,.92,.7],[-.6,.96,1.5,.93,.69],[0,.94,1.5,.93,.69],[.45,.94,1.4,.93,.71],[.85,.93,1.17,.92,.77],[1.2,.92,.94,.9,.83]]}),c=e(4.7,1.9,1.42,{st:1,wr:.35,wb:[1.42,-1.42],ly:.66,my:.98,mz:.78,belt:.93,rim:[.16,.17,.18],prof:[[-2.35,.36,.92,.74],[-2.28,.26,1,.88],[-1.9,.2,1.01,.975],[-1.2,.17,.97,1],[0,.17,.935,1],[1.2,.17,.92,.995],[1.75,.18,.86,.965],[2.12,.2,.77,.88],[2.28,.24,.68,.77],[2.35,.32,.56,.62]],cab:[[-2.15,.985,1.02,.82,.74],[-1.6,.97,1.2,.88,.7],[-.95,.95,1.37,.92,.68],[-.25,.93,1.42,.93,.68],[.35,.92,1.37,.93,.69],[1,.91,1.13,.92,.75],[1.5,.895,.92,.9,.82]]}),l=e(4.5,1.86,1.34,{wr:.345,cal:[.1,.25,.6],ly:.64,my:.95,mz:.42,belt:.9,wb:[1.36,-1.3],seats:[-.1],prof:[[-2.25,.36,.86,.76],[-2.18,.26,.94,.89],[-1.85,.19,.97,.975],[-1.2,.17,.96,1],[-.3,.17,.92,.99],[.6,.17,.905,.99],[1.3,.17,.89,.995],[1.8,.18,.82,.95],[2.1,.21,.72,.86],[2.25,.3,.58,.68]],cab:[[-2,.95,.985,.84,.76],[-1.35,.94,1.16,.88,.7],[-.7,.92,1.31,.91,.68],[-.2,.91,1.34,.92,.68],[.2,.9,1.3,.92,.69],[.65,.9,1.11,.91,.75],[1.1,.89,.91,.89,.81]]}),f={...n,open:1,st:4,L:4.3,W:1.9,H:1.22,lea:[.3,.1,.05],cal:[.7,.05,.04],rim:[.55,.56,.58],seats:[-.25],prof:[[-2.15,.38,.84,.78],[-2.08,.26,.9,.9],[-1.8,.18,.93,.985],[-1.3,.15,.93,1],[-.5,.14,.86,.975],[.3,.14,.83,.97],[.9,.14,.84,.985],[1.35,.14,.82,.99],[1.75,.15,.73,.95],[2.02,.17,.62,.86],[2.15,.22,.48,.68]],wb:[1.3,-1.24],ly:.56,my:.93,mz:.72,belt:.84,ws:[.92,.84,.36,1.18]},h={...i,L:4.75,W:1.98,H:1.27,st:4,scoop:0,cal:[.72,.52,.06],rim:[.3,.3,.32],wb:[1.45,-1.36],ly:.6,my:.94,mz:.22,belt:.88,seats:[-.5],prof:[[-2.375,.38,.86,.8],[-2.3,.26,.93,.92],[-1.95,.18,.965,.99],[-1.35,.15,.97,1],[-.5,.14,.89,.975],[.4,.14,.875,.965],[1.1,.14,.885,.99],[1.6,.15,.83,.98],[2,.17,.73,.91],[2.25,.2,.62,.8],[2.375,.26,.5,.66]],cab:[[-2.1,.94,.965,.8,.72],[-1.5,.92,1.09,.85,.66],[-.95,.9,1.24,.88,.645],[-.5,.885,1.27,.89,.64],[-.1,.88,1.22,.89,.655],[.32,.88,1.05,.88,.71],[.78,.875,.89,.86,.78]]},u={...s,st:4,L:4.6,W:2.04,H:1.14,wing:1.17,prof:[[-2.3,.4,.9,.86],[-2.2,.26,.96,.96],[-1.8,.16,.97,1],[-1.2,.13,.93,1],[-.4,.12,.8,.955],[.4,.12,.735,.95],[1.1,.12,.745,.99],[1.55,.12,.66,.985],[2,.13,.48,.91],[2.3,.15,.34,.8]],cab:[[-1.5,.93,.97,.66,.56],[-.9,.88,1.08,.76,.55],[-.35,.8,1.14,.83,.55],[.05,.765,1.13,.85,.56],[.5,.745,1.03,.86,.6],[1,.735,.87,.85,.68],[1.45,.715,.735,.82,.76]],ly:.47,wb:[1.4,-1.34],belt:.77,rim:[.45,.33,.12]},d={...s,st:1,L:4.85,W:2.1,H:1.08,wing:0,prof:[[-2.42,.46,.8,.74],[-2.3,.28,.88,.9],[-1.95,.16,.92,.99],[-1.35,.12,.91,1],[-.6,.11,.7,.9],[.3,.11,.64,.86],[1,.11,.74,.96],[1.48,.11,.76,1],[1.95,.12,.6,.95],[2.25,.13,.44,.84],[2.42,.17,.33,.66]],cab:[[-2,.88,.9,.3,.22],[-1.3,.86,.99,.48,.36],[-.6,.72,1.07,.66,.46],[-.1,.665,1.08,.72,.48],[.4,.65,1,.74,.52],[.95,.7,.85,.7,.56],[1.45,.745,.765,.6,.52]],ly:.5,my:.83,mz:.85,wb:[1.48,-1.42],belt:.72,rim:[.06,.06,.065],extra(b,E){for(let S of[-1,1])b.tri([S*.02,.98,-.9],[S*.02,1.24,-2.3],[S*.02,.86,-2.3],[S,0,0],[0,0],[0,0],[0,0],[.05,.05,.055],E(1)),b.tri([S*.02,.98,-.9],[S*.02,.86,-2.3],[S*.02,1.24,-2.3],[-S,0,0],[0,0],[0,0],[0,0],[.05,.05,.055],E(1));b.box(0,.12,-2.36,1.5,.14,.12,0,[.03,.03,.034],E(1))}},p=e(5.5,2.02,1.86,{st:3,wr:.42,wb:[1.72,-1.75],ly:.84,my:1.22,mz:1.02,belt:1.09,seats:[.35],prof:[[-2.75,.5,.9,.95],[-2.7,.42,.92,.99],[-.86,.32,.92,1],[-.8,.3,1.12,1],[0,.28,1.1,1],[1.3,.28,1.1,1],[2,.3,1.06,.98],[2.42,.34,1,.93],[2.64,.38,.93,.87],[2.75,.46,.82,.79]],cab:[[-.8,1.11,1.15,.92,.86],[-.76,1.11,1.8,.93,.77],[-.5,1.1,1.86,.94,.76],[.5,1.09,1.86,.94,.76],[.85,1.085,1.76,.94,.77],[1.2,1.08,1.46,.93,.8],[1.62,1.07,1.1,.92,.85]],extra(b,E){for(let S of[-1,1])b.box(S*.965,.86,-1.76,.085,.3,1.92,0,[1,1,1],E(.4));b.box(0,.86,-2.7,1.98,.3,.08,0,[1,1,1],E(.4)),b.box(0,.905,-1.75,1.84,.02,1.84,0,[.035,.035,.038],E(1));for(let S=-4;S<=4;S++)b.box(S*.2,.92,-1.75,.05,.014,1.8,0,[.06,.06,.063],E(1));for(let S of[-1,1])Jt(b,[S*.86,1.14,-.98],[S*.74,1.78,-.92],.032,Ot,E(1)),Jt(b,[S*.86,1.14,-1.85],[S*.74,1.76,-.94],.026,Ot,E(1));Jt(b,[-.74,1.78,-.92],[.74,1.78,-.92],.032,Ot,E(1))}}),g=e(5.2,2.04,2.1,{wr:.36,wb:[1.75,-1.6],ly:.8,my:1.28,mz:1.42,belt:1.12,seats:[.95,0,-.95],prof:[[-2.6,.42,1.12,.93],[-2.54,.3,1.15,.98],[-2.1,.24,1.15,1],[0,.22,1.13,1],[1.4,.22,1.12,.997],[2,.24,1.06,.97],[2.38,.27,.94,.9],[2.54,.31,.82,.82],[2.6,.38,.7,.74]],cab:[[-2.56,1.13,1.17,.95,.92],[-2.5,1.13,1.96,.96,.86],[-2.3,1.13,2.08,.97,.85],[-1,1.12,2.1,.97,.85],[.95,1.11,2.1,.97,.85],[1.35,1.11,1.96,.96,.86],[1.8,1.09,1.55,.95,.88],[2.2,1.04,1.07,.93,.89]]}),v=b0(r,5.25,2.08,1.88,{st:3,rim:[.62,.63,.65],wr:.42,extra(b,E){for(let S of[-1,1])Jt(b,[S*.66,1.9,-1.95],[S*.66,1.9,.35],.02,Ot,E(1)),b.box(S*1,.3,0,.16,.05,1.9,0,Ot,E(1))}}),R=b0(o(4.95,1.9,1.47),5.4,1.98,1.5,{st:3,rim:[.62,.63,.65],wr:.37,seats:[.1,-.95]}),M=(b,E)=>{for(let S of[-1,1]){let U=S*.93,C=1,y=[[U,C,-.9],[U,1.27,-2.55],[U,1.22,-2.74],[U,.9,-2.74],[U-S*.12,C,-.9],[U-S*.05,1.27,-2.55],[U-S*.05,1.22,-2.74],[U-S*.16,.9,-2.74]],N=[[0,0],[0,0],[0,0],[0,0]],O=[1,1,1],_=(T,P,F,L,D)=>S>0?b.quad(y[T],y[P],y[F],y[L],D,N,O,E(.4)):b.quad(y[L],y[F],y[P],y[T],D,N,O,E(.4));_(0,3,2,1,[S,0,0]),_(4,5,6,7,[-S,.2,0]),_(0,1,5,4,[0,1,.1]),_(1,2,6,5,[0,1,0]),_(2,3,7,6,[0,0,-1]),b.geo(new pe(.055,.17,12).rotateX(-1.5708).translate(U-S*.04,1.12,-2.78),[1,.05,.03],E(8))}},x=e(5.5,2,1.36,{open:1,st:2,white:1,wr:.36,rim:Ot,lea:[.75,.7,.62],wb:[1.62,-1.45],ly:.74,my:1.1,mz:.98,belt:.98,seats:[.05,-.72],ws:[1.18,.98,.72,1.36],prof:[[-2.75,.45,.92,.86],[-2.65,.34,1,.95],[-2.2,.24,1.02,.985],[-1.2,.22,.99,1],[0,.22,.975,1],[1.2,.22,.985,1],[2.1,.24,.97,.985],[2.55,.3,.92,.94],[2.75,.4,.8,.88]],extra(b,E,S){M(b,E);for(let U of[2.82,-2.8]){let C=new Ee(.075,1.72,4,S?12:6).rotateZ(1.5708).translate(0,.42,U);b.geo(C,Ot,E(1))}for(let U of[-1,1])b.geo(new Et(.09,10,8).scale(1,1,1.4).translate(U*.45,.47,2.9),Ot,E(1))}}),m=e(5.3,2,1.32,{st:2,wr:.315,rim:Su,sp:9,wb:[1.58,-1.4],ly:.66,my:1,mz:.62,belt:.92,seats:[0,-.85],prof:[[-2.65,.36,.88,.88],[-2.58,.24,.94,.955],[-2.1,.17,.96,.99],[-1.2,.15,.945,1],[0,.15,.925,1],[1.2,.15,.93,1],[2.05,.16,.9,.985],[2.5,.2,.85,.945],[2.65,.3,.74,.88]],cab:[[-1.75,.93,.96,.88,.82],[-1.25,.93,1.2,.9,.75],[-.95,.92,1.3,.91,.72],[-.3,.915,1.32,.92,.715],[.25,.91,1.3,.92,.72],[.6,.91,1.14,.91,.76],[1,.905,.925,.9,.83]],extra(b,E,S){for(let U of[2.71,-2.69])b.geo(new Ee(.055,1.74,4,S?10:6).rotateZ(1.5708).translate(0,.36,U),Ot,E(1))}}),w=e(3.9,1.86,1.42,{bare:1,st:2,wr:.36,white:1,rim:[.55,.06,.05],wb:[1.42,-1.25],ly:.92,mir:0,belt:1.1,seats:[-.55],prof:[[-1.8,.46,1,.52],[-1.72,.38,1.1,.62],[-.9,.34,1.12,.66],[0,.34,1.11,.62],[.5,.4,1.1,.5],[.62,.62,1.09,.44],[1.5,.64,1.07,.36],[1.62,.62,1.06,.34]],cab:[[-1.45,1.1,1.14,.58,.52],[-1.25,1.1,1.36,.61,.52],[-.8,1.1,1.42,.62,.52],[-.2,1.1,1.41,.6,.52],[.05,1.1,1.32,.59,.52],[.18,1.1,1.12,.57,.53]],extra(b,E,S){let U=E(1);for(let C of[-1,1]){Jt(b,[C*.3,.46,1.9],[C*.42,.4,-1.7],.045,Ce,U),b.geo(new Et(.12,14,10).scale(1,1,.8).translate(C*.44,.92,1.56),Ot,U),b.geo(new Ut(.095,16).translate(C*.44,.92,1.662),[1,.95,.85],E(8)),b.geo(new Ut(.05,12).rotateY(Math.PI).translate(C*.34,.72,-1.83),[1,.04,.03],E(8));for(let y=0;y<4;y++)Jt(b,[C*.2,.82,.72+y*.17],[C*.42,.66,.62+y*.17],.028,Ot,U);Jt(b,[C*.44,.62,1.2],[C*.52,.34,-1.5],.045,Ot,U)}Jt(b,[-.86,.36,1.42],[.86,.36,1.42],.04,Ot,U),Jt(b,[-.86,.36,-1.25],[.86,.36,-1.25],.05,Ce,U),b.box(0,.62,1.05,.4,.3,.66,0,[.3,.3,.31],U),b.box(0,1.06,1,.24,.16,.34,0,Ot,U)}}),A=e(3.4,1.9,1.62,{bare:1,open:1,cage:1,wr:.42,rim:[.7,.55,.08],wb:[1.15,-1.12],ly:.74,mir:0,belt:.88,lea:[.05,.05,.055],seats:[-.2],prof:[[-1.55,.5,.8,.4],[-1.4,.4,.88,.52],[-.7,.34,.9,.7],[.1,.34,.88,.7],[.7,.38,.86,.56],[1.3,.46,.76,.4],[1.6,.52,.66,.3]],extra(b,E){let S=E(1),U=[.75,.75,.74],C=.03;for(let y of[-1,1]){let N=[[y*.52,.84,.72],[y*.5,1.56,.16],[y*.5,1.6,-.62],[y*.42,.86,-1.36]];for(let O=0;O<3;O++)Jt(b,N[O],N[O+1],C,U,S);Jt(b,[y*.6,.7,-.62],N[2],C,U,S),Jt(b,[y*.6,.66,.62],[y*.6,.66,-.62],C,U,S),Jt(b,[y*.3,.5,1.15],[y*.86,.42,1.15],.04,Ce,S),Jt(b,[y*.3,.5,-1.12],[y*.86,.42,-1.12],.045,Ce,S),Jt(b,[y*.34,.86,1],[y*.8,.46,1.12],.03,[.75,.1,.06],S),Jt(b,[y*.36,.96,-1],[y*.8,.48,-1.08],.035,[.75,.1,.06],S),b.geo(new ut(.1,.1,.09,14).rotateX(1.5708).translate(y*.26,1.68,.12),Ce,S),b.geo(new Ut(.085,14).translate(y*.26,1.68,.167),[1,.94,.8],E(8)),b.box(y*.3,.72,-1.52,.12,.06,.03,0,[1,.04,.03],E(8))}for(let y of[.16,-.62])Jt(b,[-.5,y>0?1.56:1.6,y],[.5,y>0?1.56:1.6,y],C,U,S);Jt(b,[-.5,1.6,-.62],[.42,.86,-1.36],.02,U,S),b.box(0,.56,-1.36,.62,.42,.42,0,[.22,.22,.23],S);for(let y of[-1,1])Jt(b,[y*.2,.9,-1.45],[y*.26,1.1,-1.72],.045,Ot,S);b.geo(new ut(.34,.34,.2,20).rotateX(1.35).translate(0,1.18,-1.28),M0,S)}});return{hatch:a,lumo:c,coupe:l,roadster:f,gt:h,wedge:u,orbita:d,pickup:p,van:g,regent:v,magnat:R,classic:x,reina:m,rusty:w,duna:A,chopper:{moto:1,bk:"chopper",L:2.45,W:.86,H:1.25,wr:.33,sit:-.1},kobra:{moto:1,bk:"kobra",L:2.05,W:.74,H:1.12,wr:.325},piccola:{moto:1,bk:"piccola",L:1.8,W:.68,H:1.1,wr:.25,sit:-.04}}}function S0(o,t,e){let n=o.bk,i=n==="chopper"?.92:n==="piccola"?.62:.7,s=n==="chopper"?-.72:n==="piccola"?-.6:-.68,r=o.wr,a=x=>({aK:[x],aD:[o.L/2,.36,r,.7],aE:[i,s,.8,o.H]}),c=a(.4),l=a(1),f=a(2),h=[1,1,1],u=x=>Math.max(5,Math.round(x*(t?1:.5))),d=(x,m,w,A,b=l)=>Jt(e,x,m,w,A,b,u(10)),p=(x,m,w,A,b,E,S,U,C)=>e.geo(new Et(x,u(20),u(14)).scale(m,w,A).translate(b,E,S),U,C),g=n==="chopper"?Ot:n==="piccola"?[.5,.5,.52]:[.1,.1,.11];for(let[x,m]of[[i,n==="chopper"?.048:.058],[s,n==="chopper"?.105:n==="piccola"?.058:.092]]){e.geo(new Zt(r-.06,m,u(12),u(34)).rotateY(Math.PI/2).translate(0,r,x),M0,f),e.geo(new Zt(r-.125,.02,u(8),u(30)).rotateY(Math.PI/2).translate(0,r,x),g,l),e.geo(new ut(.045,.045,.15,u(12)).rotateZ(Math.PI/2).translate(0,r,x),Ot,l);let w=n==="chopper"?t?16:6:n==="piccola"?3:5;for(let A=0;A<w;A++){let b=A/w*6.2832;d([0,r,x],[0,r+Math.cos(b)*(r-.13),x+Math.sin(b)*(r-.13)],n==="chopper"?.005:n==="piccola"?.03:.015,g,f)}if(n!=="piccola")for(let A of x>0?[-1,1]:[1])e.geo(new ut(.135,.135,.008,u(22)).rotateZ(Math.PI/2).translate(A*.075,r,x),Ot,l)}let v=(x,m,w,A)=>{p(A*1.15,1,1,.9,x,m,w-.03,Ot,l),e.geo(new Ut(A,u(18)).translate(x,m,w+A*.92),[1,.96,.88],a(8))},R=(x,m,w=.12)=>e.geo(new Lt(w,.04,.03).translate(0,x,m),[1,.03,.02],a(8)),M=(x,m,w=Ot)=>{e.box(0,m,x,.26,.22,.34,0,[.12,.12,.13],l);for(let A of[-.45,.45])for(let b=0;b<5;b++)e.geo(new ut(.085,.085,.018,u(14)).translate(0,.02+b*.034,0).rotateX(A).translate(0,m+.23,x),w,l)};if(n==="chopper"){for(let x of[-1,1])d([x*.09,r,i],[x*.09,.98,.42],.024,Ot),d([x*.09,.98,.42],[x*.16,1.1,.36],.013,Ot),d([x*.16,1.1,.36],[x*.36,1.06,.18],.013,Ot),d([x*.28,1.075,.25],[x*.38,1.055,.16],.021,Ce),d([x*.12,r,s],[x*.13,.42,.3],.02,Ot),d([x*.13,.36,.42],[x*.24,.36,.42],.018,Ot);d([0,.4,.34],[0,.94,.4],.03,h,c),d([0,.92,.38],[0,.62,-.42],.03,h,c),p(.2,.72,.62,1.45,0,.86,.12,h,c),p(.2,.8,.3,1.2,0,.68,-.34,Ce,l),p(.16,.7,.3,1,0,.8,-.62,Ce,l),M(.06,.38),e.geo(new Zt(r+.055,.05,u(8),u(16),2).rotateY(Math.PI/2).rotateX(-.25).scale(1.7,1,1).translate(0,r,s),h,c);for(let x of[.32,.41])d([.17,x,.16],[.18,x-.04,-.98],.032,Ot);v(0,.97,.52,.075),R(.74,-.98)}else if(n==="kobra"){for(let x of[-1,1])d([x*.1,r,i],[x*.1,.9,.46],.027,[.72,.5,.18]),d([x*.09,r,s],[x*.1,.46,-.1],.032,[.16,.16,.17]),d([x*.12,.93,.44],[x*.33,.93,.34],.018,Ce),p(.055,1.2,.7,.35,x*.36,1.1,.46,Ce,l),d([x*.18,.98,.5],[x*.34,1.09,.46],.008,Ce),p(.2,.3,1.55,1.75,x*.15,.62,.3,h,c),e.geo(new Et(.05,u(12),u(8)).scale(1.6,.42,.6).rotateZ(-x*.35).translate(x*.095,.86,.735),[1,.96,.88],a(8));p(.2,.86,.66,1.35,0,.86,.1,h,c),p(.2,.98,1,1.35,0,.84,.5,h,c),e.geo(new Et(.17,u(16),u(10),0,6.283,0,1.4).scale(.8,1,.95).rotateX(.55).translate(0,.99,.5),[.012,.014,.018],l),p(.2,.75,.3,1,0,.8,-.26,Ce,l),p(.2,.62,.55,1.9,0,.86,-.56,h,c),d([0,.6,-.1],[0,.82,-.52],.045,[.12,.12,.13]),p(.2,.5,.9,1.2,0,.4,.12,h,c),M(.02,.36,[.2,.2,.21]),d([.12,.34,-.1],[.19,.62,-.72],.06,[.14,.14,.15]),e.geo(new Zt(r+.01,.03,u(8),u(14),1.4).rotateY(Math.PI/2).rotateX(-.75).scale(2.2,1,1).translate(0,r,i),h,c),R(.88,-.93)}else{for(let x of[-1,1])d([x*.05,1,.44],[x*.32,1.02,.36],.015,Ot),d([x*.24,1.02,.385],[x*.34,1.02,.35],.023,Ce),d([x*.2,1.02,.4],[x*.27,1.2,.42],.007,Ot),p(.055,.9,.9,.3,x*.28,1.23,.42,Ot,l),p(.2,.55,.82,1.35,x*.13,.52,-.52,h,c);d([0,r,i],[0,.98,.44],.035,Ot),p(.2,1.35,1.7,.3,0,.66,.42,h,c),e.box(0,.3,.12,.36,.05,.62,0,h,c),p(.2,.9,.95,1.5,0,.58,-.46,h,c),p(.2,.78,.32,1.55,0,.8,-.36,[.34,.16,.08],l),p(.2,.62,.5,.75,0,.94,.48,h,c),e.geo(new Zt(r+.03,.05,u(8),u(16),2.6).rotateY(Math.PI/2).rotateX(.15).scale(1.5,1,1).translate(0,r,i),h,c),v(0,.95,.6,.06),R(.66,-.8)}return e.build()}var Hi=(o,t=0,e=1)=>Math.max(t,Math.min(e,o)),se=(o,t,e)=>o+(t-o)*e,xn=(o,t,e)=>{let n=Hi((e-o)/(t-o));return n*n*(3-2*n)},Bi=[[0,0],[0,0],[0,0],[0,0]],Eu=[.25,.3,.1,.15,.36,.32,.13,.22,.14,.09,.2,.26],Tu=(o,t,e,n,i)=>.5*(2*t+(e-o)*i+(2*o-5*t+4*e-n)*i*i+(3*t-o-3*e+n)*i*i*i),Qs=(o,t)=>{let e=0;for(;e<o.length-2&&o[e+1][0]<t;)e++;let n=o[Math.max(0,e-1)],i=o[e],s=o[e+1],r=o[Math.min(o.length-1,e+2)],a=Hi((t-i[0])/(s[0]-i[0]||1));return i.map((c,l)=>l?Hi(Tu(n[l],c,s[l],r[l],a),Math.min(c,s[l])-.006,Math.max(c,s[l])+.006):t)},Lo=[[.9,0],[.955,.05],[.982,.15],[.985,.3],[.992,.46],[1,.6],[.999,.69],[.988,.755],[.966,.8],[.93,.868],[.875,.93],[.8,.978],[.71,.997],[.62,.994],[.46,1.006],[.24,1.02],[0,1.025]],Au=[0,2,5,7,9,11,13,16],E0=5;function T0(o,t,e,n,i){let{L:s,W:r,H:a,prof:c,wb:l,wr:f}=t,h=r/2,u=s/2,d=t.face??[0,1,2,3,4][t.st||0],p=Eu[d],g=t.tailc??[.15,.17,.07,.07,.16,.15,.09,.13,.12,.06,.12,.16][d],v=t.ly||.68,R=a>1.7,M=a<1.3,x=[1,1,1],m=e?Lo.map((I,B)=>B):Au,w=t.yn??(R?.34:M?.15:.22),A=t.bow??(d===3||d===2||d===6||d===8||d===9?.05:.085),b=I=>{let[,B,z,V]=Qs(c,I),W=xn(u-.95,u,I),Z=xn(u-.8,u,-I);if(B=se(B,Math.min(B,w),xn(u-.5,u-.05,I)),B=se(B,Math.min(B,w+.06),xn(u-.5,u-.05,-I)),u-I<.9){let X=v+(d===3?.13:d===9?.19:d===8?.13:d===11&&R?.12:.068)+.15*(u-I),K=X-z;z+=K>.05?K:K>-.05?(K+.05)**2/.2:0}V=se(V,Math.max(V,.965),W*.85),V=se(V,Math.max(V,.97),Z*.8);let Y=(X,K)=>{let j=Math.abs(I-X)/K;return j<1?.5+.5*Math.cos(j*Math.PI):0},et=Math.max(Y(l[0],f+.42),Y(l[1],f+.46)),Q=Y(l[0],f+.55),lt=Y(l[1],f+.6),ht=xn(l[1]+f+.02,l[1]+f+.55,I)*xn(l[0]-f-.02,l[0]-f-.5,I),at=t.sculpt??(d===2?.35:M?1.25:1);return m.map(X=>{let[K,j]=Lo[X],nt=h*V*K,it=B+(z-B)*j,pt=j<.9?Math.sin(Hi((j+.05)/.95)*Math.PI)**.7:0;nt+=et*pt*(M?.034:.024)*at,j>.1&&j<.62&&(nt-=ht*Math.sin((j-.1)/.52*Math.PI)*.045*at),j<.12&&(nt+=ht*.012*at),K>.5&&K<.97&&j>.79&&(it+=(Q*.032+lt*.026)*at*Math.sin((K-.5)/.47*Math.PI)*(M?1.3:.8));for(let Ct of l){let yt=f+.055,_t=I-Ct,H=f+yt+(M?.032:.036)-_t*_t/(2.1*yt),q=B+(z-B)*.978;H>q&&(it+=(H-q)*xn(.45,.9,j)*(K>.66?1:.42+.58*xn(.12,.66,K)))}let mt=Math.min(1.05,nt/h)**2.3;return[nt,it,I-p*W*mt+g*Z*mt]})},S=(()=>{let I=new Set([-u,u]),B=e===2?1:e?2.3:6.5,z=(Z,Y,et)=>{let Q=Math.max(1,Math.round((Y-Z)/et));for(let lt=0;lt<=Q;lt++)I.add(+(Z+(Y-Z)*lt/Q).toFixed(4))};z(-u,-u+.5,.055*B),z(u-.55,u,.055*B),z(-u+.5,u-.55,.1*B);for(let Z of c)I.add(Z[0]);let V=[...I].sort((Z,Y)=>Z-Y),W=[];for(let Z of V)(!W.length||Z-W[W.length-1]>.014||Z===u)&&W.push(Z);return W})().map(b),U=(I,B,z)=>{let V=I[Math.max(0,B-1)][z],W=I[Math.min(I.length-1,B+1)][z],Z=I[B][Math.max(0,z-1)],Y=I[B][Math.min(I[B].length-1,z+1)],et=[W[0]-V[0],W[1]-V[1],W[2]-V[2]],Q=[Y[0]-Z[0],Y[1]-Z[1],Y[2]-Z[2]];I.mid&&z===I[B].length-1&&(Q[1]=0,Q[2]=0);let lt=[Q[1]*et[2]-Q[2]*et[1],Q[2]*et[0]-Q[0]*et[2],Q[0]*et[1]-Q[1]*et[0]],ht=Math.hypot(...lt);return ht>1e-9?lt.map(at=>at/ht):null},C=(I,B,z,V=1,W)=>{let Z=I.map((tt,$)=>tt.map((ct,ot)=>{let ft=U(I,$,ot);return ft?ft=ft.map(gt=>gt*V):ft=[0,0,W||1],ft})),Y=n(B),[et,Q,lt]=z,[ht,at,X,K]=Y.aD,[j,nt,it,pt]=Y.aE,[mt,Ct,yt,_t]=Y.aF,H=o.x.aK,q=o.x.aD,J=o.x.aE,st=o.x.aF;for(let tt=0;tt<I.length-1;tt++)for(let $=0;$<I[tt].length-1;$++)for(let ct of[1,-1]){let ot=[[tt,$],[tt+1,$],[tt+1,$+1],[tt,$+1]],ft=ct*V>0?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(let gt of ft){let[xt,St]=ot[gt],zt=I[xt][St],Vt=Z[xt][St];o.p.push(zt[0]*ct,zt[1],zt[2]),o.n.push(Vt[0]*ct,Vt[1],Vt[2]),o.u.push(0,0),o.c.push(et,Q,lt),H.push(B),q.push(ht,at,X,K),J.push(j,nt,it,pt),st.push(mt,Ct,yt,_t)}}};S.mid=1,C(S,i,x);let y=m.map((I,B)=>[Lo[I][0],B]).filter((I,B)=>m[B]>=E0).map(([,I])=>I),N=(I,B)=>{for(let z=0;z<I.length-1&&m[z+1]<=E0;z++)if(B>=I[z][0]&&B<=I[z+1][0]+1e-6)return se(I[z][1],I[z+1][1],(B-I[z][0])/Math.max(1e-5,I[z+1][0]-I[z][0]));return I[0][1]},O=e===2?14:e?6:2,_=(I,B,z)=>{let V=[];for(let W=0;W<=O;W++){let Z=Math.sin((W/O*2-1)*Math.PI/2);V.push(y.map(Y=>{let[et,Q,lt]=I[Y],ht=Math.min(Q,N(I,et)),at=(ht+Q)/2,X=(Q-ht)/2,K=Math.pow(1-Math.abs(Z)**3,1/2.4)*(1-(et/I[y[0]][0])**8);return[et,at+X*Z,lt+B*z*K*Math.min(1,X/.14)]}))}return V.mid=1,C(V,i,x,-B,B),V},T=_(S[S.length-1],1,A),P=_(S[0],-1,t.bowt??.045),F=new Map,L=(I,B)=>{let z=Math.round(I*1e4),V=F.get(z);V||F.set(z,V=b(I));for(let W=0;W<V.length-1;W++)if(B>=V[W][1]&&B<=V[W+1][1])return se(V[W][0],V[W+1][0],(B-V[W][1])/Math.max(1e-5,V[W+1][1]-V[W][1]));return B<V[0][1]?V[0][0]:V[m.length>9?9:4][0]};for(let I of l){let B=f+.055,z=e===2?36:e?14:6,V=Math.max(Qs(c,I)[1],w)-.01,W=Math.asin(Hi((V-f)/B,-.9,.9)),Z=Math.PI-W,Y=n(1.5),et=[.012,.012,.014];for(let Q=0;Q<z;Q++){let lt=[Q,Q+1].map(j=>{let nt=se(W,Z,j/z),it=f+Math.sin(nt)*B,pt=I+Math.cos(nt)*B;return{a:nt,y:it,z:pt,x:L(pt,it)}}),ht=(lt[0].a+lt[1].a)/2,at=[0,-Math.sin(ht),-Math.cos(ht)],X=.016,K=h-.34;for(let j of[1,-1]){let nt=(it,pt,mt,Ct,yt,_t=0,H=0)=>{let q=(ct,ot,ft)=>[j*ot(ct),ct.y-Math.sin(ct.a)*ft,ct.z-Math.cos(ct.a)*ft],J=[q(lt[0],it,_t),q(lt[1],it,_t),q(lt[1],pt,H),q(lt[0],pt,H)],st=[mt*j,at[1],at[2]],tt=Math.hypot(...st),$=st.map(ct=>ct/tt);j>0?o.quad(J[0],J[3],J[2],J[1],$,Bi,Ct,yt):o.quad(J[0],J[1],J[2],J[3],$,Bi,Ct,yt)};e&&(nt(it=>it.x+.001,it=>it.x-.004,.9,x,n(.46),0,.012),nt(it=>it.x-.004,it=>it.x-.03,0,x.map(it=>it*.16),n(.46),.012,.012)),nt(it=>it.x-(e?.03:0),()=>K,0,et,Y,e?.004:0,0)}}if(!t.lift)for(let Q of[1,-1])o.geo(new Ut(B,z).rotateY(Q*Math.PI/2).translate(Q*(h-.34),f,I),et,Y)}let D=(I,B,z,V,W,Z,Y,et,Q=1)=>{let lt=e===2?14:7,ht=h*Y,at=X=>{let K=I[0],j=K[K.length-1][2];for(let nt=0;nt<K.length-1;nt++)if(X<=K[nt][0]&&X>=K[nt+1][0]){j=se(K[nt][2],K[nt+1][2],(K[nt][0]-X)/Math.max(1e-5,K[nt][0]-K[nt+1][0]));break}return j};for(let X=-lt;X<lt;X++){let K=ht*X/lt,j=ht*(X+1)/lt,nt=at(Math.abs(K))+B*W,it=at(Math.abs(j))+B*W,pt=B*Z,mt=[[K,z,nt],[j,z,it],[j,z+V,it-B*.004],[K,z+V,nt-B*.004],[K,z+V,nt-pt],[j,z+V,it-pt],[K,z,nt-pt],[j,z,it-pt]],Ct=[-(it-nt)/(j-K)*B,.1,1].map((_t,H)=>H===2?B:H?_t:_t*B),yt=(_t,H,q,J,st)=>B>0?o.quad(mt[_t],mt[H],mt[q],mt[J],st,Bi,et,n(Q)):o.quad(mt[J],mt[q],mt[H],mt[_t],st,Bi,et,n(Q));yt(0,1,2,3,Ct),yt(3,2,5,4,[0,1,0]),yt(6,7,1,0,[0,-1,0])}},G=[.016,.016,.018];if(e&&d!==2){if(D(T,1,w-.035,.03,M?.05:.012,.22,.8,G),(M||d===1)&&(D(P,-1,w+0,.03,.03,.3,.8,G),e===2))for(let I=-2;I<=2;I++)o.box(I*h*.22,w-.02,-u+.14,.012,.13,.34,0,G,n(1));if(!R&&e===2)for(let I of[-1,1]){let z=l[0]-f-.1,V=l[1]+f+.1;for(let W=0;W<6;W++){let Z=se(V,z,W/6),Y=se(V,z,(W+1)/6),et=Qs(c,(Z+Y)/2)[1],Q=L(Z,et+.02),lt=L(Y,et+.02);o.quad(...I>0?[[Q+.03,et-.01,Z],[Q-.02,et+.012,Z],[lt-.02,et+.012,Y],[lt+.03,et-.01,Y]]:[[-lt-.03,et-.01,Y],[-lt+.02,et+.012,Y],[-Q+.02,et+.012,Z],[-Q-.03,et-.01,Z]],[I*.3,.95,0],Bi,G,n(1))}}}return{sec:b,wide:L,nose:T,tail:P,F:d,yn:w,ev:Qs}}function tr(o,t,e,n,i,s){let{wr:r}=t,a=t.W/2,c=e===2?44:e?18:10,l=_=>_.map(T=>new rt(...T)),f=t.rim||[.52,.53,.55],h=[.022,.022,.024],u=a-.012,d=_=>_.applyMatrix4(new Ft().makeRotationZ(-s*Math.PI/2)).translate(s*u,r,i),p=n(2),g=t.rs||(t.H<1.3?.74:.7),v=r*g,R=[[v,-.006],[r*.9,.012],[r*.97,-.006],[r,-.04],[r,-.2]],M=[[v-.004,-.018],[v+.004,.002],[se(v,r,.3),.013],[se(v,r,.6),.013],[se(v,r,.82),.003],[r*.985,-.014],[r*.998,-.034],[r,-.06],[r,-.19],[r*.985,-.225],[r*.85,-.24]],x=t.tw||1,m=(e?M:R).map(([_,T])=>[_,T<-.05?T*x:T]);if(x>1&&m.push([r*.52,-.22*x],[.02,-.2*x]),o.geo(d(new Yt(l(m).reverse(),c)),h,p),!e){o.geo(d(new Ut(v,10).rotateX(-Math.PI/2).translate(0,-.035,0)),[.03,.03,.032],p);for(let _=0;_<5;_++)o.geo(d(new Lt(r*.16,.01,v*.92).translate(0,-.02,v*.5).rotateY(_*1.25664)),f.map(T=>T*.75),p);return}o.geo(d(new Yt(l([[v*.9,-.17],[v*.915,-.05],[v*.94,-.02],[v*.965,-.006],[v,-.002],[v+.004,-.012]]),c)),f,p),o.geo(d(new Ut(v*.93,c).rotateX(-Math.PI/2).translate(0,-.165,0)),[.012,.012,.014],n(1.5)),o.geo(d(new ut(v*.76,v*.76,.02,c).translate(0,-.115,0)),[.3,.3,.31],p),o.geo(d(new ut(v*.33,v*.36,.05,20).translate(0,-.095,0)),[.06,.06,.064],p);{let _=t.cal||[.16,.16,.17],T=i>0?-2.62:-.52,P=e===2?6:3,F=new Yt(l([[v*.44,-.1],[v*.45,-.068],[v*.5,-.06],[v*.78,-.06],[v*.84,-.072],[v*.85,-.13]]),P,0,1.15);F.rotateY(s>0?T+1.5708+2.6:-T-.95-1.5708+2.6+1);let L=d(F);o.geo(L,_,n(1.5))}t.white&&o.geo(d(new Yt(l([[se(v,r,.18),.0145],[se(v,r,.62),.0155]]).reverse(),c)),[.85,.84,.8],p);let w=t.sp||(t.H<1.2?10:t.H>1.7?6:(t.face===6,5)),A=t.twin??w<=6,b=e===2?6:2,E=r*(A?.1:1.05/w),S=r*(A?.075:.72/w),U=t.dish??.034,C=r*.1,y=_=>-.012-U*Math.pow(1-_,1.7)+(_>.86?.004*(_-.86)/.14:0),N=[],O=(_,T,P,F)=>{let L=[T[0]-_[0],T[1]-_[1],T[2]-_[2]],D=[F[0]-_[0],F[1]-_[1],F[2]-_[2]],G=[L[1]*D[2]-L[2]*D[1],L[2]*D[0]-L[0]*D[2],L[0]*D[1]-L[1]*D[0]],I=Math.hypot(...G)||1;N.push([_,T,P,F,G.map(B=>B/I)])};for(let _=0;_<w;_++)for(let T of A?[-1,1]:[0]){let P=_/w*6.2832,F=Math.cos(P),L=Math.sin(P),D=I=>{let B=I/b,z=se(C,v*.955,B),V=se(E,S,B)*(1+.5*Math.pow(B,9)),W=y(B),Z=T*r*se(.055,A?.17:0,B),Y=(et,Q)=>{let lt=Z+et;return[lt*F+z*L,W+Q,-lt*L+z*F]};return[Y(-V/2,-.03),Y(-V*.34,0),Y(V*.34,0),Y(V/2,-.03)]},G=D(0);for(let I=1;I<=b;I++){let B=D(I);for(let z=0;z<3;z++)O(G[z],B[z],B[z+1],G[z+1]);G=B}}{let _=new Ht,T=[],P=[],F=[];for(let[L,D,G,I,B]of N){T.push(...L,...D,...G,...L,...G,...I);for(let z=0;z<6;z++)P.push(...B),F.push(0,0)}_.setAttribute("position",new wt(T,3)),_.setAttribute("normal",new wt(P,3)),_.setAttribute("uv",new wt(F,2)),o.geo(d(_),f,p)}if(o.geo(d(new Yt(l([[r*.175,-.07],[r*.165,-.046],[r*.13,-.036],[r*.085,-.034]]),e===2?20:12)),f,p),o.geo(d(new ut(r*.088,r*.088,.014,16).translate(0,-.036,0)),[.03,.03,.033],p),e===2)for(let _=0;_<5;_++){let T=_*1.25664+.3;o.geo(d(new ut(.0085,.0085,.016,6).translate(Math.sin(T)*r*.128,-.036,Math.cos(T)*r*.128)),[.55,.55,.57],p)}}function A0(o,t,e,n,i,s,r,a){let c=t.H>1.7?1.35:t.H<1.25?.88:1,l=new Et(1,e===2?20:10,e===2?14:7),f=l.attributes.position,h=(p,g)=>Math.sign(p)*Math.abs(p)**g;for(let p=0;p<f.count;p++){let g=h(f.getX(p),.72),v=h(f.getY(p),.72),R=f.getZ(p);R=R<0?R*.1:h(R,.85),f.setXYZ(p,g*.108*c*(1-.18*v*0),v*(.066+.012*g*i)*c,R*.088*c-g*i*.022)}l.computeVertexNormals(),l.translate(i*(s+.145*c),r+.03*c,a),o.geo(l,[1,1,1],n(.4));let u=new Ut(1,e===2?20:10),d=u.attributes.position;for(let p=0;p<d.count;p++)d.setXYZ(p,h(d.getX(p),.72)*.094*c,h(d.getY(p),.72)*.055*c,0);u.rotateY(Math.PI).translate(0,0,-.0125*c),u.rotateY(i*.24),u.translate(i*(s+.145*c),r+.03*c,a),o.geo(u,[.46,.5,.55],n(1)),o.box(i*(s+.02),r-.05*c,a+.01,.15*c,.03,.055,0,[.018,.018,.02],n(1))}var R0=`{ float cx=ax/hw,ly=vE.z,mid=(vE.x+vE.y)*.5; int F=int(vF.x+.5),R=int(vF.y+.5); vec3 rd=normalize(o-vCo); float sx=o.x<0.?-1.:1.; kR=.24;
  #define AA(d) smoothstep(px,-px,d)
  #define LIM (f>3.&&vE.w<1.7)
  #define LG(x) (1.-smoothstep(.0028,.0028+px,abs(x)))*clamp(.0056/px,.25,1.)
  if(K<.3){ float d1=length(vec2(o.z-vE.x,o.y-wr)),d2=length(vec2(o.z-vE.y,o.y-wr)),d=min(d1,d2); if(d<wr+.055&&ax>hw*.5&&abs(n.y)<.94) discard;
    bool fz=o.z>vE.x+wr+.07,bz=o.z<vE.y-wr-.07; float dz=mid+.12+(LIM?.35:.12),s=sd*step(.28,o.y)*step(o.y,bl+.03),two=vE.w<1.3?0.:1.;
    /* gaps between the panels: doors, bonnet, boot, bumpers, the flap of the tank */
    float zd=vE.x-wr-.24+.07*(o.y-.5); gap+=s*(LG(o.z-dz)+LG(o.z-zd)+two*LG(o.z-(vE.y+wr+.10+.35*smoothstep(.55,.9,o.y)))); gap+=sd*LG(o.y-.30)*step(o.z,zd)*step(vE.y+wr+.10,o.z);
    float hy=step(.35,n.y); gap+=hy*step(0.,o.z)*LG(ax-hw*mix(.80,.66,smoothstep(f-1.5,f-.2,o.z)))*step(zd-.1,o.z)*step(o.y,bl+.06); gap+=LG(o.y-(ly-.085))*step(.55,cx)*(fz?1.:0.)*step(.35,abs(n.x));
    float bt=-f+(vE.w>1.7?.06:.11)+.16*pow(cx,2.3); gap+=hy*step(o.z,-.4)*LG(ax-hw*.70)*step(bt,o.z)*step(o.z,vE.y+.3)*step(ly,o.y)*(vE.w>1.7?0.:1.); gap+=(bz?1.:0.)*LG(o.y-(vF.z-.115))*(R==3?0.:1.);
    { float r=abs(length(vec2(o.z-vE.y+.02,o.y-bl+.135))-.068); gap+=sd*(o.x>0.?1.:0.)*(1.-smoothstep(.002,.002+px,r))*.8; }
    diffuseColor.rgb*=1.-.86*clamp(gap,0.,1.);
    /* handles: a bar of the same paint over a dark hollow */
    { float h=1e3,y=o.y-(bl-.135); h=bx(vec2(o.z-(dz+.10),y),vec2(.085,.014),.012); if(two>.5) h=min(h,bx(vec2(o.z-(vE.y+wr+.38),y),vec2(.085,.014),.012)); if(f>3.||F==3) ; float hh=AA(h)*sd; float sh=sd*smoothstep(.022,.0,h)*step(y,.012)*(1.-hh); diffuseColor.rgb*=1.-.75*sh; diffuseColor.rgb=mix(diffuseColor.rgb,F==2||F==3||F==8||F==9?vec3(.62,.63,.65):diffuseColor.rgb*1.15+.012,hh); if(hh>.5&&(F==2||F==3||F==8||F==9)) kR=.06; }
    /* sill, arches, shadow under the swell */
    float sill=AA(o.y-(F==2?.25:.285)); if(sd>.3&&!fz&&!bz){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016),sill); kR=mix(kR,.6,sill); } if((F==3||F==9&&bl<1.42)&&sd>.3){ float cl=step(d,wr+.115)*step(o.y,bl-.03); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018),cl); kR=mix(kR,.7,cl); }
    diffuseColor.rgb*=mix(.50,1.,smoothstep(.16,bl*.66,o.y));
    if(F==4||F==5||F==10){ /* vent behind the front wheel */ float zz=o.z-(vE.x-wr-.165),yy=o.y-(bl-.30); float h=bx(vec2(zz+yy*.42,yy),vec2(.028,.085),.012); float a=AA(h)*sd; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.010),a); kR=mix(kR,.7,a); }
    if(F==2&&sd>.3){ float cs=AA(abs(o.y-(bl-.27))-.011); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.81,.83),cs); if(cs>.5) kR=.06; }
    /* ---- the face ---- */
    if(fz&&o.y<ly+(F==9?.24:.17)){ vec3 c=diffuseColor.rgb; float P=max(.22,-rd.z); vec2 q=vec2(ax,o.y),g1=vec2(abs(o.x+rd.x*.055/P),o.y+rd.y*.055/P),l1=vec2((o.x+rd.x*.045/P)*sx,o.y+rd.y*.045/P); float top=ly+.06,w; 
      /* grille: half width at the top and at the foot, top and bottom edge */
      vec4 G=F==0?vec4(.40,.33,ly-.005,ly-.20):F==2?vec4(.66,.64,ly+.005,ly-.19):F==3?vec4(.50,.47,ly+.085,ly-.30):F==5?vec4(.40,.52,ly-.13,ly-.285):F==6?vec4(.97,.97,ly+.045,ly-.10):F==7?vec4(.30,.26,ly-.015,ly-.085):vec4(0.,0.,1.,0.);
      float yy=clamp((G.z-o.y)/(G.z-G.w),0.,1.),gw=mix(G.x,G.y,yy)*hw,gd=max(ax-gw,abs(o.y-(G.z+G.w)*.5)-(G.z-G.w)*.5); if(F==0) gd=max(gd,(ax-gw+.05)*.7+(abs(o.y-(G.z+G.w)*.5)-(G.z-G.w)*.5+.05)*.7); if(G.x<.01) gd=1.;
      float ga=AA(gd); if(ga>.01){ vec3 m=vec3(.006); float e; if(F==3){ e=abs(fract(g1.x*13.)-.5)*2.; m=mix(vec3(.012),vec3(.46,.47,.49)*(.5+.5*smoothstep(0.,1.,e)),smoothstep(.52,.60,e)); } else if(F==2){ float a=smoothstep(.62,.72,abs(fract(g1.x*16.)-.5)*2.),b=smoothstep(.5,.62,abs(fract(g1.y*15.)-.5)*2.); m=mix(vec3(.010),vec3(.55,.56,.58),max(a*.7,b)); } else if(F==6||F==0){ e=abs(fract(g1.y*27.)-.5)*2.; m=mix(vec3(.008),vec3(.075),smoothstep(.45,.6,e)); m=mix(m,vec3(.05),smoothstep(.93,.97,abs(fract(g1.x*6.)-.5)*2.)); } else { e=hx(g1*24.); m=mix(vec3(.095),vec3(.006),smoothstep(.16,.16+min(.8,px*40.),e)); }
        m*=smoothstep(.0,.03,-gd)*.75+.25; c=mix(c,m,ga); kR=mix(kR,F==2||F==3?.28:.5,ga); float rim=AA(abs(gd+.006)-.0065); vec3 rc=F==0||F==2||F==3?vec3(.66,.67,.69):vec3(.02); c=mix(c,rc,rim); if(rim>.5) kR=rc.r>.5?.06:.3; }
      /* lower intakes */
      { vec2 I=F==0?vec2(.56,.075):F==1?vec2(.50,.045):F==2?vec2(0.):F==3?vec2(.60,.050):F==4?vec2(.34,.055):F==5?vec2(0.):F==6?vec2(.52,.085):F==8?vec2(.62,.040):F==9?vec2(.50,.045):F==10?vec2(0.):F==11?vec2(.62,.045):vec2(.50,.085); float yc=F==4?ly-.27:F==6?ly-.245:F==7?ly-.235:F==3?ly-.385:F==1?ly-.31:F==8?ly-.42:F==9?ly-.44:F==11?ly-(vE.w>1.7?.40:.33):ly-.30,id=I.x>0.?bx(vec2(o.x,o.y-yc),vec2(I.x*hw+(yc-o.y)*.25,I.y),.02):1.; 
        /* side intakes */ float si=1.; if(F==4||F==5||F==0||F==7||F==6){ vec2 a=F==4?vec2(.66,ly-.20):F==5?vec2(.79,ly-.21):F==6?vec2(.80,ly-.235):vec2(.78,ly-.285),h=F==4?vec2(.20,.115):F==5?vec2(.13,.085):vec2(.085,.055); vec2 p=vec2(ax-a.x*hw,o.y-a.y); p.x-=p.y*(F==4?.35:.55); si=bx(p,vec2(h.x*hw,h.y),.018); }
        float al=AA(min(id,si)); if(al>.01){ float e=hx(g1*22.); vec3 m=mix(vec3(.085),vec3(.005),smoothstep(.16,.16+min(.8,px*40.),e)); if(si<id&&F==4){ e=abs(fract(g1.y*13.-g1.x*3.)-.5)*2.; m=mix(vec3(.006),vec3(.09),smoothstep(.72,.8,e)); } m*=.25+.75*smoothstep(0.,.035,-min(id,si)); c=mix(c,m,al); kR=mix(kR,.5,al); if(F==0&&si<id){ float r=length(vec2(ax-.78*hw,o.y-ly+.285)); eye(vec2(ax-.78*hw,o.y-ly+.285),.034,c,kE,px); if(r<.034) kR=.08; } float rm=AA(abs(min(id,si)+.004)-.004)*.6; c=mix(c,vec3(.02),rm); } }
      if(F!=2&&F!=3&&F<8){ float lp=AA(o.y-(ly-.40+(F==6?.03:0.))); c=mix(c,vec3(.016),lp*step(.2,n.z)); }
      /* lamps */
      vec3 L=F==0?bar(q,vec2(.47*hw,ly-.035),vec2(.99*hw,ly+.055),.022,.040):F==1?bar(q,vec2(.55*hw,ly-.03),vec2(1.0*hw,ly+.035),.016,.030):F==3?bar(q,vec2(.57*hw,ly+.02),vec2(.99*hw,ly+.03),.066,.060):F==4?bar(q,vec2(.50*hw,ly-.055),vec2(.96*hw,ly+.075),.014,.036):F==5?bar(q,vec2(.50*hw,ly-.06),vec2(.98*hw,ly+.055),.018,.040):F==7?bar(q,vec2(.44*hw,ly+.0),vec2(.97*hw,ly+.055),.046,.064):vec3(0.,0.,1.);
      if(F==2||F==6){ float r0=F==2?.105:.058; vec2 a=vec2((F==2?.80:.84)*hw,ly-(F==2?.0:.028)),b=vec2((F==2?.80:.66)*hw,a.y); float r=min(length(q-a),length(q-b)); if(r<r0+.01){ eye(q-a,r0,c,kE,px); if(F==6) eye(q-b,r0*.92,c,kE,px); kR=.07; if(F==6){ float an=min(abs(length(q-a)-r0*.9),abs(length(q-b)-r0*.83)); kE+=vec3(.9,.95,1.)*AA(an-.004)*mix(1.3,2.4,uNight); } } }
      float la=AA(L.z); if(la>.01){ vec3 m=vec3(.014,.015,.018); vec3 L1=F==0?bar(l1,vec2(.47*hw,ly-.035),vec2(.99*hw,ly+.055),.022,.040):F==1?bar(l1,vec2(.55*hw,ly-.03),vec2(1.0*hw,ly+.035),.016,.030):F==3?bar(l1,vec2(.57*hw,ly+.02),vec2(.99*hw,ly+.03),.066,.060):F==4?bar(l1,vec2(.50*hw,ly-.055),vec2(.96*hw,ly+.075),.014,.036):F==5?bar(l1,vec2(.50*hw,ly-.06),vec2(.98*hw,ly+.055),.018,.040):bar(l1,vec2(.44*hw,ly+.0),vec2(.97*hw,ly+.055),.046,.064);
        /* the floor of the lamp, its ribs, then the lenses deep inside */ m=mix(vec3(.10,.105,.115),vec3(.018),smoothstep(.0,.016,-L1.z)); m+=vec3(.05)*smoothstep(.7,.9,abs(fract(L1.x*18.)-.5)*2.); vec3 e=vec3(0.); float ln=.52*hw,h=F==3?.060:F==7?.052:F==0?.030:F==1?.020:.026; int k=F==3||F==7?2:3; for(int i=0;i<3;i++){ if(i>=k) break; float u=(float(i)+.5)/float(k)*.80+.10; vec2 p=vec2((L1.x-u)*ln,L1.y-(F==3||F==7?.004:.003)); eye(p,min(h*.86,ln/float(k)*.42),m,e,px); }
        /* light guide for the day, along the lower edge and up the outer end */ float h2=mix(F==3?.066:F==7?.046:F==0?.022:F==5?.018:.015,F==3?.060:F==7?.064:F==0?.040:F==5?.040:.034,clamp(L.x,0.,1.)),dr=AA(abs(L.y+h2-.0085)-.0042)*step(.03,L.x); if(F==3||F==5||F==4) dr=max(dr,AA(abs(L.x-.955)*ln-.0052)*step(.0,.95)); if(F==4) dr=max(dr,AA(abs(L.y-h2+.008)-.003)*step(.35,L.x)); m=mix(m,vec3(.85),dr); e+=vec3(.92,.96,1.)*dr*mix(1.25,2.7,uNight); c=mix(c,m,la); kE+=e*la; kR=mix(kR,.035,la); float fr=AA(abs(L.z+.003)-.0032); c=mix(c,vec3(.012),fr*.8); }
      if(F==1){ float b=AA(abs(o.y-(ly+.018))-.0065)*step(cx,.60); c=mix(c,vec3(.85),b); kE+=vec3(.88,.95,1.)*b*mix(1.2,2.5,uNight); }

      /* ---- the faces of the collection ---- */
      if(F>7){ vec3 e=vec3(0.); float gd=1.,lam=1.; vec3 gm=vec3(.006),lm=vec3(.02); vec2 w=vec2(ax/hw,o.y-ly); bool tall=vE.w>1.35;
        if(F==8){ /* Ashford: a fan of blades in a bright frame, three diamonds beside it */ float t=clamp((w.y+.285)/.385,0.,1.),hwd=mix(.17,.345,pow(t,.8))*hw*(1.-.10*smoothstep(.86,1.,t)); float cy=.10-.035*pow(ax/(.345*hw),2.); gd=max(ax-hwd,max(w.y-cy,-.285-w.y)); float u=abs(g1.x)/max(hwd,.01),b=abs(fract(u*4.5+.25)-.5)*2.; gm=mix(vec3(.010),vec3(.60,.61,.63)*(.45+.55*smoothstep(.45,1.,b)),smoothstep(.46,.56,b));
          for(int i=0;i<3;i++){ float fi=float(i); vec2 c0=vec2((.47+fi*.135)*hw,.022+fi*.010),p=q-vec2(c0.x,ly+c0.y),p1=l1-vec2(c0.x,ly+c0.y); float d=(abs(p.x)/.070+abs(p.y)/.058-1.)*.040,d1=(abs(p1.x)/.070+abs(p1.y)/.058-1.)*.040; lam=min(lam,d); if(d<.004){ lm=mix(vec3(.08,.085,.095),vec3(.5,.52,.56),smoothstep(-.016,-.020,d1)*.5); eye(p1,.026,lm,e,px); float rg=AA(abs(d+.0075)-.0035); lm=mix(lm,vec3(.9),rg); e+=vec3(.95,.96,1.)*rg*mix(1.2,2.6,uNight); } } }
        else if(F==9){ /* Mastodon: a wall with two beams of metal, four square lamps on each side */ gd=bx(vec2(o.x,w.y+.085),vec2(.610*hw,.265),.035); float h=hx(g1*17.); gm=mix(vec3(.10),vec3(.006),smoothstep(.18,.18+min(.8,px*30.),h)); float bm=min(abs(w.y-.035),abs(w.y+.175))-.030; float a=AA(bm); gm=mix(gm,vec3(.60,.61,.63)*(.55+.45*smoothstep(-.03,.03,w.y+.07-floor((w.y+.28)/.21)*.0)),a); if(a>.5) kR=.07;
          vec2 p=vec2(ax-.785*hw,w.y+.005); lam=max(bx(p,vec2(.140*hw,.165),.025),.28-n.z); if(lam<.004){ vec2 p1=vec2(l1.x-.785*hw,l1.y-ly+.005),ce=vec2(.140*hw,.165)*.5,k=sign(p1)*ce; lm=vec3(.03,.032,.036); eye(p1-k,min(ce.x,ce.y)*.80,lm,e,px); float cr=AA(min(abs(p.x),abs(p.y))-.005); lm=mix(lm,vec3(.012),cr); e*=1.-cr; float dr=AA(abs(lam+.010)-.0045); lm=mix(lm,vec3(.85),dr); e+=vec3(1.,.93,.82)*dr*mix(1.1,2.3,uNight); } }
        else if(F==10){ /* Raijin: a flash on each side over one great mouth */ float t=clamp((-.10-w.y)/.22,0.,1.); gd=max(ax-mix(.70,.54,t)*hw,abs(w.y+.21)-.105); float h=hx(g1*23.); gm=mix(vec3(.085),vec3(.005),smoothstep(.16,.16+min(.8,px*40.),h)); gm=mix(gm,vec3(.55,.04,.02),AA(abs(w.y+.305)-.005)*step(ax,.52*hw));
          vec3 a=bar(q,vec2(.44*hw,ly-.045),vec2(.72*hw,ly+.022),.013,.013),b=bar(q,vec2(.66*hw,ly-.020),vec2(.99*hw,ly+.062),.012,.015); float d=min(a.z,b.z),hs=min(bar(q,vec2(.43*hw,ly-.045),vec2(.73*hw,ly+.022),.036,.034).z,bar(q,vec2(.65*hw,ly-.020),vec2(1.0*hw,ly+.062),.034,.036).z); lam=hs; if(hs<.004){ lm=vec3(.012,.013,.015); vec2 c0=vec2(.84*hw,ly+.004); eye(l1-c0,.017,lm,e,px); float z=AA(d); lm=mix(lm,vec3(.9),z); e+=vec3(.90,.96,1.)*z*mix(1.5,3.2,uNight); } }
        else { /* Falk: two bars of light one above the other; the big ones carry a grille of four slats */ float h=tall?.050:.036; vec2 c1=vec2(.755*hw,ly+h*.72),c2=vec2(.755*hw,ly-h*.72); lam=bx(q-vec2(.755*hw,ly),vec2(.215*hw,h*1.55),h*.9); if(lam<.004){ lm=vec3(.014,.015,.018); float d=min(bx(q-c1,vec2(.190*hw,h*.46),h*.45),bx(q-c2,vec2(.190*hw,h*.46),h*.45)); float ins=AA(d); vec2 p1=l1-vec2(.755*hw,ly); float u=clamp(p1.x/(.38*hw)+.5,0.,1.),y=p1.y>0.?p1.y-h*.72:p1.y+h*.72; lm=mix(lm,vec3(.16,.17,.19)+vec3(.16)*smoothstep(.6,.9,abs(fract(u*14.)-.5)*2.),ins); for(int i=0;i<3;i++) eye(vec2((u-(float(i)+.5)/3.)*.38*hw,y),h*.36,lm,e,px); e*=ins; float dr=AA(abs(d+.0035)-.0028); lm=mix(lm,vec3(.88),dr); e+=vec3(.95,.97,1.)*dr*mix(1.1,2.5,uNight); }
          if(tall){ float lo=vE.w>1.7?.16:.155; gd=bx(vec2(o.x,w.y+.045),vec2(.440*hw+w.y*.10,lo),.03); float s=abs(fract((g1.y-ly)*(vE.w>1.7?13.:13.5))-.5)*2.; gm=mix(vec3(.008),vec3(.58,.59,.61)*(.5+.5*s),smoothstep(.50,.60,s)); } }
        float ga=AA(gd); gm*=.3+.7*smoothstep(0.,.03,-gd); c=mix(c,gm,ga); kR=mix(kR,.28,ga); if(F!=10){ float rim=AA(abs(gd+.007)-.0085); c=mix(c,vec3(.64,.65,.67),rim); if(rim>.5) kR=.06; }
        float la=AA(lam); c=mix(c,lm,la); kE+=e*la; kR=mix(kR,.035,la); float fr=AA(abs(lam+.002)-.0034); c=mix(c,F==9?vec3(.60,.61,.63):vec3(.012),fr*.9); if(F==10||F==11&&!tall){ float lp=AA(w.y+.40); c=mix(c,vec3(.016),lp*step(.2,n.z)); } }
      /* badge */ if(F!=8){ float r=length(vec2(o.x,o.y-(F==3?ly-.10:F==9?ly-.07:F==10?ly-.05:F==11?(vE.w>1.35?ly-.045:ly-.01):F==6?ly-.03:F==5?ly-.045:F==0?ly-.06:F==2?ly+.055:ly-.02)))-.030; if(n.z>.3){ float a=AA(abs(r)-.005); c=mix(c,vec3(.012,.03,.016),AA(r)); c=mix(c,vec3(.72,.73,.75),a); c=mix(c,vec3(.10,.62,.24),AA(r+.017)); if(r<0.) kR=.08; } }
      diffuseColor.rgb=c; }
    /* ---- the back ---- */
    if(bz&&n.z<.55){ vec3 c=diffuseColor.rgb; float ty=vF.z,P=max(.22,rd.z),w; vec2 q=vec2(ax,o.y),q1=vec2((o.x+rd.x*.04/P)*sx,o.y+rd.y*.04/P); float td; vec3 T=vec3(0.,0.,1.),T1=T; float h0=.045,h1=.055;
      if(R==2){ td=length(q-vec2(.76*hw,ty-.02))-.082; } else if(R==4){ td=min(length((q-vec2(.56*hw,ty-.01)))-.056,length(q-vec2(.79*hw,ty-.01))-.056); } else if(R==3){ td=bx(q-vec2(.91*hw,ty-.05),vec2(.062*hw+.01,.15),.02); } else if(R==6){ td=max(abs(o.y-ty)-.062,max(.22*hw-ax,ax-.97*hw)); } else if(R==8){ td=1.; for(int i=-1;i<2;i++){ vec2 p=q-vec2(.865*hw,ty-.01+float(i)*.086); td=min(td,(abs(p.x)/.052+abs(p.y)/.046-1.)*.034); } } else if(R==10){ td=min(bar(q,vec2(.34*hw,ty-.020),vec2(.70*hw,ty+.020),.015,.015).z,bar(q,vec2(.62*hw,ty-.022),vec2(1.02*hw,ty+.034),.015,.020).z); } else if(R==11){ td=1.; for(int i=-1;i<2;i++) td=min(td,bx(q-vec2(.73*hw,ty+float(i)*.030),vec2(.27*hw,.0095),.009)); } else { h0=R==1?.020:R==5?.026:.040; h1=R==1?.036:R==5?.050:.060; T=bar(q,vec2((R==5?.36:.44)*hw,ty+.0),vec2(1.02*hw,ty+.02),h0,h1); T1=bar(q1,vec2((R==5?.36:.44)*hw,ty+.0),vec2(1.02*hw,ty+.02),h0,h1); td=T.z; }
      float bb=(R==1||R==5)?AA(abs(o.y-ty)-(R==1?.011:.007))*step(cx,.5):0.; float ta=max(AA(td),bb); if(ta>.01){ vec3 m=vec3(.075,.004,.004),e=vec3(0.); float rb=smoothstep(.3,.9,abs(fract(q1.x*46.)-.5)*2.); m+=vec3(.16,.006,.006)*rb; float g=0.,sg=0.;
          if(R==2){ float r=length(q1-vec2(.76*hw,ty-.02)); g=AA(abs(r-.060)-.010)+.5*AA(r-.022); m=mix(m,vec3(.72,.73,.75),AA(abs(td+.005)-.006)); } else if(R==4){ float r=min(length(q1-vec2(.56*hw,ty-.01)),length(q1-vec2(.79*hw,ty-.01))); m=mix(vec3(.012),m,AA(r-.050)); g=AA(abs(r-.036)-.0075)+.45*AA(r-.013); } else if(R==3){ g=AA(abs(bx(q1-vec2(.91*hw,ty-.05),vec2(.062*hw-.006,.128),.014))-.006); sg=AA(bx(q-vec2(.91*hw,ty-.135),vec2(.05*hw,.026),.006)); } else if(R==6){ float u=(cx-.22)/.75*3.,k=abs(fract(u)-.5); g=step(k,.40)*AA(abs(q1.y-ty)-.040); m=mix(vec3(.008),m,step(k,.44)); } else if(R>7){ g=AA(td+.0035); } else { g=AA(abs(T.y+h0*.9-.012)-.0055)+AA(abs(T.y-mix(h0,h1,clamp(T.x,0.,1.))+.010)-.0050)*step(.25,T.x)+AA(abs(T.x-.93)*.5*hw-.006); if(R==0||R==7) g+=.8*AA(abs(T1.y)-.006)*step(.3,T1.x)*step(T1.x,.86); sg=step(.05,T.x)*step(T.x,.20)*AA(abs(T.y)-h0*.42); } g=max(min(g,1.),bb);
          m=mix(m,vec3(.62,.64,.66)*(.6+.4*rb),sg); e=vec3(1.,.045,.022)*(g*mix(.95,2.7,uNight)+.05+.24*uNight)*(1.-sg); m=mix(m,vec3(.55,.02,.015),g*.8); c=mix(c,m,ta); kE+=e*ta; kR=mix(kR,.045,ta); float fr=AA(abs(td+.002)-.003)*(1.-bb); c=mix(c,vec3(.012),fr*.7); }
      /* plate in a hollow */ float py=ty-(vE.w>1.7?.21:.195); vec2 pp=vec2(-o.x,o.y-py); float hl=bx(pp,vec2(.235,.082),.02); if(R!=3||true){ float a=AA(hl); c=mix(c,c*.42,a*(1.-.6*smoothstep(.0,-.02,hl))); c=mix(c,vec3(.03),AA(abs(hl)-.0022)*.7); float pl=AA(bx(pp,vec2(.152,.076),.010)); if(pl>.01){ vec2 u=vec2(pp.x/.304+.5,pp.y/.152+.5); float ch=step(.24,u.y)*step(u.y,.74)*step(.07,u.x)*step(u.x,.93)*step(.24,fract(u.x*7.))*step(.35,fract(sin(dot(floor(vec2(u.x*21.,u.y*8.)),vec2(12.9,78.2)))*43758.5)); vec3 pc=mix(vec3(.80,.62,.42),vec3(.55,.66,.80),u.y); pc=mix(pc,vec3(.10,.14,.30),step(.84,u.y)*step(abs(u.x-.5),.26)*step(.3,fract(u.x*15.))); c=mix(c,mix(pc,vec3(.04,.05,.12),ch),pl); kE+=pc*pl*uNight*.20*smoothstep(-.1,.08,pp.y); kR=mix(kR,.5,pl); } }
      /* lower apron: dark, with slots and reflectors */ float ya=F==3||F==9?.58:wr+.055; float ap=AA(o.y-ya-.02*smoothstep(.6,.9,cx))*step(cx,.97)*(F==2?0.:1.); if(ap>.01){ vec3 m=vec3(.017); float fn2=smoothstep(.80,.88,abs(fract(o.x*(F>3?6.5:5.))-.5)*2.)*step(cx,.46); if(cx<.5&&(F==4||F==5||F==1)) m=mix(vec3(.006),vec3(.035),fn2); c=mix(c,m,ap); kR=mix(kR,.6,ap); } float rf=AA(bx(q-vec2(.80*hw,ya+.035),vec2(.085,.011),.006))*(F==2?0.:1.); c=mix(c,vec3(.30,.012,.010),rf); if(rf>.5) kR=.08;
      if(F==2){ float cb=AA(abs(o.y-(ty-.33))-.05); } { float r=length(vec2(o.x,o.y-(R==6||R==1||R==5?ty+.055:ty-.01)))-.026; if(R!=6){ c=mix(c,vec3(.70,.71,.73),AA(abs(r)-.005)); c=mix(c,vec3(.10,.55,.22),AA(r+.016)); } }
      diffuseColor.rgb=c; } }
  else { /* glass: black edges, a thin trim, the cabin behind it */
    float v=o.z,e=0.,s=smoothstep(.45,.6,abs(n.x)); diffuseColor.rgb=vec3(.008,.010,.012); kR=.03; kG=1.; float dz=mid+.12+(LIM?.35:.12),two=vE.w<1.3?0.:1.; 
    e=s*AA(abs(o.z-dz+.02)-.040); if(LIM) e=max(e,s*AA(abs(mod(o.z+.3,1.35)-.67)-.035)); else if(two>.5) e=max(e,s*AA(abs(o.z-(vE.y+wr+.42)-.25*(o.y-bl))-.028)); float ed=max(AA(vE.w-.088-o.y),AA(o.y-bl-.020))*s; e=max(e,ed); float tr=AA(abs(o.y-bl-.022)-.0045)*s; float fb=(1.-s)*max(smoothstep(hw*.70,hw*.72,ax)*0.,AA(o.y-bl-.045)*step(0.,-1.)); 
    float ps=smoothstep(.12,.30,abs(n.x))*(1.-smoothstep(.45,.6,abs(n.x))); 
#ifdef CABIN
    if(e<.5&&ps<.5){ vec3 c=vec3(0.),em=vec3(0.); float t=1e3,day=1.-uNight,yb=bl-.03,sb=vF.w-.17; bool tall=vE.w>1.7; float hr=min(vE.w-.30,1.0+(tall?.34:0.)); if(bl>1.3) hr=bl+.24; vec3 le=F==8?vec3(.44,.36,.26):F==10?vec3(.05,.05,.055):F==3?vec3(.30,.17,.09):F==4||F==5?vec3(.24,.05,.04):F==2?vec3(.34,.30,.24):vec3(.10,.095,.09);
      if(abs(rd.x)>.5){ /* from the side: backs in profile */ for(int i=0;i<2;i++){ float xs=(i==0?-1.:1.)*sign(rd.x)*hw*.43,q=(xs-o.x)/rd.x; if(q>0.&&q<t){ vec3 p=o+rd*q; for(int j=0;j<2;j++){ float zs=sb-float(j)*.92; if(j==1&&(two<.5||zs<vE.y-.05)) break; float z=p.z-zs+(p.y-.6)*.24; float b=min(bx(vec2(z,p.y-(yb-.24)),vec2(.075,.33),.06),bx(vec2(z+.01,p.y-(hr-.02)),vec2(.050,.080),.04)); if(b<0.){ t=q; c=le*(.5+.5*smoothstep(yb-.3,hr,p.y))*(.6+.4*smoothstep(.0,-.03,b))+le*.2; } } } } }
      else for(int i=0;i<2;i++){ float zs=i==0?sb:sb-.92; if(i==1&&(two<.5||zs<vE.y-.05)) break; float q=(zs-o.z)/rd.z; if(q>0.&&q<t){ vec3 p=o+rd*q; float x=abs(p.x)-hw*.43; float b=min(bx(vec2(x,p.y-(yb-.28)),vec2(.245,.36),.10),bx(vec2(x,p.y-(hr-.03)),vec2(.13,.085),.05)); if(b<0.&&abs(p.x)<hw*.84){ t=q; float rib=smoothstep(.10,.02,abs(abs(x)-.15)); c=le*(.55+.45*smoothstep(yb-.4,hr,p.y))*(1.-.35*rib)*smoothstep(.0,-.03,b*1.)+le*.25; } } }
      /* dashboard with its screens, and the wheel */ { float q=(yb-.03-o.y)/rd.y; if(q>0.&&q<t){ vec3 p=o+rd*q; float z0=vF.w+.62; if(p.z>z0&&abs(p.x)<hw*.84){ t=q; c=vec3(.032,.032,.035); } } q=(vF.w+.62-o.z)/rd.z; if(q>0.&&q<t){ vec3 p=o+rd*q; if(p.y<yb-.03&&abs(p.x)<hw*.84){ t=q; c=vec3(.022); float a=AA(bx(vec2(p.x-.02,p.y-yb+.12),vec2(.14,.065),.01)),b=AA(bx(vec2(p.x-hw*.43,p.y-yb+.085),vec2(.14,.045),.02)); if(rd.z>0.){ c=mix(c,vec3(.05,.09,.13),max(a,b)); em+=vec3(.16,.42,.75)*max(a*.8,b)*mix(.10,.55,uNight)*(.5+.5*step(.3,fract(p.y*38.))); } } }
        q=(vF.w+.42-o.z)/rd.z; if(q>0.&&q<t){ vec3 p=o+rd*q; float r=length(vec2(p.x-hw*.43,(p.y-yb+.03)*1.06)); float w=max(AA(abs(r-.172)-.014),AA(abs(p.y-yb+.03)-.018)*AA(r-.17)); if(w>.5){ t=q; c=vec3(.020); } } }
      if(t>99.){ /* through and out of another window: the light of the street */ float q=1e3; if(abs(rd.x)>.001) q=min(q,((rd.x>0.?hw*.78:-hw*.78)-o.x)/rd.x); if(abs(rd.z)>.001) q=min(q,((rd.z>0.?vF.w+1.1:vE.y-.1)-o.z)/rd.z); vec3 p=o+rd*max(q,0.); float w=smoothstep(bl,bl+.05,p.y)*smoothstep(vE.w-.05,vE.w-.14,p.y); c=mix(vec3(.010),mix(vec3(.05,.062,.075)*smoothstep(.0,.25,p.y-bl)+vec3(.045,.045,.042),vec3(0.),uNight),w); em+=w*uNight*cityGlow(vWp+vec3(0.,1.,0.))*.10; }
      kE+=c*(day*.62+uNight*(cityGlow(vWp)*.30+vec3(.02)))+em; }
#endif
    diffuseColor.rgb=mix(diffuseColor.rgb,vC3,ps); if(ps>.5){ kR=.24; kG=0.; } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.011),e*(1.-ps)); if(e>.5&&ps<.5) kR=.12; if(F==2||F==3||F==0||F==8){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.61,.63),tr); if(tr>.5){ kR=.08; kG=0.; } } } }`,C0="if(vF.z>.1&&vK>1.7&&vK<2.3&&vC2.r<.31){ vec2 p=vec2(vO.y-vD.z,vO.z-(vO.z>0.?vE.x:vE.y)); float r=length(p)/vD.z,a=atan(p.y,p.x),q=max(length(fwidth(vO)),.0008)/vD.z; if(vC2.r<.03){ float side=step(.5,abs(normalize(vN0).x)); float ln=(1.-smoothstep(.006,.006+q,abs(r-.965)))+(1.-smoothstep(.005,.005+q,abs(r-.80))); float tx=step(.845,r)*step(r,.915)*step(.35,fract(a*19.))*step(.4,fract(sin(floor(a*19.)*12.9)*43758.5))*step(.55,abs(sin(a*1.)))*clamp(.01/q,0.,1.); diffuseColor.rgb+=side*(.020*min(ln,1.)+.055*tx); if(side<.5){ float x=abs(vO.x),t=max(smoothstep(.38,.46,abs(fract(x*26.)-.5)),smoothstep(.36,.45,abs(fract(a*24.+x*9.)-.5))); diffuseColor.rgb*=1.-.75*t*clamp(.02/q,0.,1.); } } else if(vC2.r>.29&&r>.30){ float h=length(vec2(fract(a*5.7296+floor(r*14.)*.37)-.5,(fract(r*14.)-.5))*vec2(r*2.4,1.)); diffuseColor.rgb*=mix(1.,smoothstep(.16,.22,h),.75*clamp(.02/q,0.,1.)); diffuseColor.rgb*=.85+.15*sin(r*240.); } }";var vt=[.02,.02,.022],It=[.62,.63,.65],er=[.72,.5,.18],Ru=[.045,.045,.05],qt=[1,1,1],Fo=[1,.45,.06],P0=[[0,0],[0,0],[0,0],[0,0]],ge=(o,t,e,n,i,s,r=8)=>{let a=new k(...t),c=new k(...e).sub(a),l=c.length();o.geo(new ut(n,n,l,r).applyQuaternion(new ne().setFromUnitVectors(new k(0,1,0),c.normalize())).translate(a.x+c.x*l/2,a.y+c.y*l/2,a.z+c.z*l/2),i,s)},No=(o,t,{w:e,y:n,h:i,z0:s,z1:r,bar:a=It})=>{let c=(s+r)/2,l=r-s;for(let f of[-1,1])o.box(f*(e-.045),n,c,.09,i,l,0,qt,t(.4)),o.box(f*(e-.045),n+i,c,.1,.02,l,0,vt,t(1));o.box(0,n,s+.04,e*2,i,.08,0,qt,t(.4)),o.box(0,n+.03,c,e*2-.16,.02,l-.08,0,Ru,t(1));for(let f=-4;f<=4;f++)o.box(f*e*.2,n+.045,c,.05,.014,l-.12,0,[.07,.07,.073],t(1));if(a){for(let f of[-1,1])ge(o,[f*e*.88,n+i,r-.14],[f*e*.76,n+i+.62,r-.08],.038,a,t(1)),ge(o,[f*e*.88,n+i,r-1],[f*e*.76,n+i+.6,r-.1],.03,a,t(1));ge(o,[-e*.76,n+i+.62,r-.08],[e*.76,n+i+.62,r-.08],.038,a,t(1))}},Gi=(o,t,e,n,i,s,r,a,c,l)=>{let f=l===2?16:8;for(let h of[-1,1])for(let u=0;u<f;u++){let d=[u,u+1].map(M=>.1+M/f*2.94),p=(M,x,m)=>[h*(e+m),i+Math.sin(M)*x,n+Math.cos(M)*x],g=M=>[0,Math.sin(M),Math.cos(M)],v=(d[0]+d[1])/2,R=(M,x,m,w,A)=>h>0?o.quad(M,x,m,w,A,P0,a,t(c)):o.quad(w,m,x,M,A,P0,a,t(c));R(p(d[0],s+.07,0),p(d[0],s+.05,r),p(d[1],s+.05,r),p(d[1],s+.07,0),g(v)),R(p(d[0],s+.05,r),p(d[0],s-.015,r-.01),p(d[1],s-.015,r-.01),p(d[1],s+.05,r),[h,0,0])}},I0=(o,t,e,n,i,s=5)=>{for(let r=0;r<s;r++){let a=(r/(s-1)-.5)*i;o.geo(new Ee(.022,.07,3,8).rotateZ(1.5708).translate(a,e,n),Fo,t(8))}},L0=(o,t)=>o.map(([e,n,i,...s])=>[e,n+t,i+t,...s]);function N0(o){let t=(m,w,A,b)=>({...o(m,w,A),...b}),e=t(5.78,2.04,1.66,{st:3,face:8,back:8,ty:.9,bow:.02,wr:.41,rim:[.64,.65,.67],sp:14,twin:!1,dish:.012,rs:.72,wb:[1.88,-1.74],ly:.87,belt:1.085,my:1.17,mz:.84,seats:[.12,-1.1],prof:[[-2.89,.44,.95,.84],[-2.8,.33,1.03,.93],[-2.4,.26,1.075,.985],[-1.5,.23,1.09,1],[0,.23,1.09,1],[1.2,.23,1.09,.995],[2,.24,1.07,.98],[2.5,.27,1.055,.96],[2.78,.31,1.03,.93],[2.89,.38,.98,.89]],cab:[[-2.3,1.075,1.1,.84,.78],[-1.98,1.075,1.32,.88,.74],[-1.5,1.08,1.57,.91,.71],[-.9,1.085,1.655,.92,.7],[.1,1.085,1.66,.92,.7],[.5,1.085,1.6,.92,.71],[.86,1.08,1.37,.91,.75],[1.2,1.075,1.095,.89,.82]],extra(m,w,A){for(let b of[-1,1])m.box(b*.99,.3,.02,.05,.045,2.5,0,It,w(1));m.geo(new Ii(.045).scale(.7,1.25,.7).translate(0,1.1,2.66),It,w(1)),A===2&&m.geo(new ut(.02,.03,.03,10).translate(0,1.045,2.66),It,w(1))}}),n=t(5.08,2.03,1.385,{st:4,face:8,back:8,ty:.8,wr:.39,rim:[.5,.51,.53],sp:9,twin:!0,cal:[.55,.38,.1],wb:[1.5,-1.42],ly:.72,belt:.95,my:1.02,mz:.5,seats:[-.28],prof:[[-2.54,.42,.86,.8],[-2.45,.3,.955,.92],[-2.05,.22,1.005,.99],[-1.38,.19,1.02,1],[-.4,.18,.95,.985],[.5,.18,.945,.98],[1.35,.18,.965,.995],[2,.19,.93,.985],[2.4,.23,.865,.93],[2.54,.33,.76,.84]],cab:[[-2.15,.985,1.01,.82,.74],[-1.5,.98,1.2,.87,.69],[-.95,.965,1.35,.9,.67],[-.45,.95,1.385,.91,.665],[0,.945,1.35,.91,.68],[.5,.945,1.17,.9,.735],[1,.945,.965,.88,.8]]}),i=t(4.74,1.97,1.275,{st:4,face:5,back:4,ty:.72,wr:.37,rim:[.4,.41,.43],sp:12,twin:!1,cal:[.72,.52,.06],wb:[1.48,-1.34],ly:.6,belt:.885,my:.95,mz:.15,seats:[-.58],sculpt:1.5,prof:[[-2.37,.4,.8,.78],[-2.28,.27,.92,.91],[-1.95,.19,.975,.99],[-1.36,.16,.985,1],[-.6,.15,.895,.965],[.3,.15,.87,.95],[1.1,.15,.89,.985],[1.6,.15,.85,.985],[2.02,.17,.75,.93],[2.26,.2,.64,.82],[2.37,.27,.52,.68]],cab:[[-2,.945,.97,.72,.64],[-1.45,.93,1.13,.81,.62],[-.98,.905,1.25,.865,.62],[-.6,.89,1.275,.88,.62],[-.2,.88,1.235,.885,.635],[.2,.875,1.07,.875,.7],[.62,.87,.885,.85,.77]]}),s=t(4.48,1.92,1.29,{face:11,back:11,ty:.8,wr:.36,rim:[.16,.16,.17],sp:5,twin:!0,cal:[.1,.45,.22],wb:[1.26,-1.2],ly:.64,belt:.885,my:.97,mz:.62,seats:[0],wing:1.14,sculpt:1.4,prof:[[-2.24,.4,.84,.76],[-2.16,.27,.95,.9],[-1.85,.19,.985,.99],[-1.2,.165,.975,1],[-.45,.155,.9,.97],[.4,.155,.865,.955],[1.1,.155,.865,.985],[1.6,.16,.8,.965],[1.98,.185,.69,.89],[2.16,.22,.6,.79],[2.24,.3,.49,.65]],cab:[[-1.95,.95,.985,.7,.62],[-1.5,.95,1.1,.79,.625],[-.95,.93,1.23,.855,.63],[-.35,.9,1.29,.885,.635],[.05,.885,1.285,.895,.64],[.42,.875,1.18,.89,.68],[.8,.87,1,.875,.73],[1.12,.865,.88,.85,.79]],extra(m,w,A){for(let b=0;b<5;b++)m.box(0,.992-b*.004,-1.76-b*.07,.86,.016,.034,0,vt,w(1));m.box(0,.16,-2.18,1.3,.1,.16,0,vt,w(1))}}),r=t(5.32,1.96,1.49,{st:3,face:11,back:11,ty:.8,wr:.385,rim:[.58,.59,.61],sp:10,twin:!0,wb:[1.66,-1.56],ly:.7,belt:.965,my:1.03,mz:.72,seats:[.12,-.98],prof:[[-2.66,.4,.88,.8],[-2.57,.28,.975,.91],[-2.15,.21,1,.98],[-1.4,.18,.99,1],[0,.18,.97,1],[1.3,.18,.96,.995],[2,.19,.92,.975],[2.42,.22,.85,.91],[2.58,.26,.78,.84],[2.66,.34,.68,.74]],cab:[[-2.1,.985,1.01,.84,.77],[-1.65,.98,1.23,.88,.72],[-1.1,.97,1.43,.91,.7],[-.4,.965,1.49,.92,.695],[.15,.96,1.475,.92,.7],[.55,.96,1.35,.915,.725],[.95,.955,1.13,.9,.775],[1.28,.95,.965,.88,.83]],extra(m,w){for(let A of[-1,1])m.box(A*.955,.27,.05,.05,.03,2.3,0,It,w(1))}}),a=t(4.72,1.98,1.99,{st:3,face:11,back:3,ty:1.02,wr:.43,rim:[.1,.1,.11],sp:5,twin:!0,wb:[1.42,-1.38],ly:.98,belt:1.225,my:1.34,mz:.7,yn:.46,sculpt:.5,bow:.02,fl:.36,seats:[.15,-.82],prof:[[-2.36,.54,1.17,.95],[-2.31,.47,1.22,.98],[-1.5,.43,1.24,1],[0,.42,1.235,1],[1,.42,1.23,.995],[1.9,.44,1.2,.985],[2.27,.47,1.16,.97],[2.36,.54,1.09,.94]],cab:[[-2.3,1.22,1.27,.955,.9],[-2.26,1.22,1.9,.96,.87],[-2.1,1.22,1.975,.96,.865],[.2,1.22,1.985,.96,.865],[.6,1.22,1.935,.96,.87],[.79,1.22,1.6,.955,.89],[.94,1.215,1.25,.95,.92]],extra(m,w,A){let b=w(1);m.geo(new ut(.4,.4,.2,A?28:12).rotateX(1.5708).translate(0,1.16,-2.5),vt,b),m.geo(new ut(.3,.3,.215,A?24:10).rotateX(1.5708).translate(0,1.16,-2.5),qt,w(.4));for(let E of[-1,1]){ge(m,[E*.74,2.05,-1.95],[E*.74,2.05,.15],.022,vt,b),m.box(E*1.02,.4,0,.17,.05,1.9,0,vt,b);for(let S of[-1.9,-.9,.1])m.box(E*.74,1.985,S,.03,.07,.05,0,vt,b)}for(let E=0;E<6;E++)ge(m,[-.74,2.05,-1.85+E*.38],[.74,2.05,-1.85+E*.38],.014,vt,b);m.box(0,2,.3,1.15,.075,.07,0,vt,b);for(let E=0;E<7;E++)m.box(-.48+E*.16,2.014,.337,.12,.046,.01,0,[1,.93,.78],w(8));Gi(m,w,.955,1.42,.43,.47,.07,vt,1,A),Gi(m,w,.965,-1.38,.43,.47,.06,vt,1,A)}}),c=[[-2.28,.42,.82,.82],[-2.2,.28,.915,.93],[-1.85,.17,.955,.995],[-1.25,.14,.94,1],[-.5,.13,.835,.96],[.3,.13,.77,.945],[1,.13,.795,.985],[1.45,.13,.775,.995],[1.86,.135,.65,.955],[2.13,.15,.52,.87],[2.28,.19,.38,.7]],l={st:4,face:4,back:5,ty:.74,wr:.36,rim:[.46,.47,.49],sp:10,twin:!1,cal:[.72,.52,.06],wb:[1.42,-1.3],ly:.52,belt:.805,my:.9,mz:.86,seats:[.02],sculpt:1.6,prof:c},f=t(4.56,1.99,1.185,{...l,cab:[[-1.85,.92,.945,.56,.48],[-1.2,.89,1.05,.71,.54],[-.6,.84,1.145,.8,.57],[-.15,.8,1.185,.84,.58],[.25,.785,1.15,.85,.605],[.7,.775,1,.85,.66],[1.25,.765,.785,.83,.75]],extra(m,w){for(let A of[-1,1])for(let b=0;b<3;b++)m.box(A*(.965-b*.004),.56+b*.07,-.62-b*.05,.02,.018,.36,0,vt,w(1))}}),h=t(4.56,1.99,1.14,{...l,open:1,lea:[.42,.2,.08],rim:[.6,.45,.18],ws:[1.08,.79,.45,1.13],belt:.82,seats:[-.08],extra(m,w,A){for(let b of[-1,1])m.geo(new Et(.28,A?18:8,A?12:6,0,6.283,0,1.5708).scale(.92,.72,2.3).translate(b*.42,.86,-.98),qt,w(.4))}}),u=t(4.72,1.96,1.36,{face:10,back:10,ty:.8,wr:.375,rim:[.2,.2,.21],sp:7,twin:!1,cal:[.72,.3,.03],wb:[1.45,-1.36],ly:.66,belt:.93,my:1,mz:.45,seats:[-.15],wing:1.25,sculpt:1.5,prof:[[-2.36,.4,.9,.86],[-2.3,.27,.985,.95],[-1.95,.18,1,.99],[-1.3,.155,.99,1],[-.4,.15,.935,.98],[.6,.15,.915,.98],[1.4,.15,.905,1],[1.9,.16,.84,.975],[2.22,.19,.74,.89],[2.36,.27,.6,.76]],cab:[[-2,.985,1.01,.82,.74],[-1.55,.975,1.17,.86,.7],[-1,.955,1.33,.895,.675],[-.4,.94,1.36,.905,.67],[.05,.93,1.325,.905,.68],[.5,.925,1.14,.895,.735],[.95,.915,.935,.87,.8]],extra(m,w){for(let A of[-1,1])m.box(A*.42,.945,1.25,.16,.022,.3,0,vt,w(1)),m.box(A*.97,.17,.05,.1,.03,2.05,0,vt,w(1));m.box(0,.13,-2.2,1.35,.08,.16,0,vt,w(1))}}),d=[[-3.27,.68,1.12,.95],[-3.22,.6,1.14,.985],[-1.04,.52,1.14,1],[-.97,.48,1.4,1],[0,.47,1.39,1],[1.5,.47,1.39,1],[2.45,.49,1.375,.99],[2.92,.52,1.345,.97],[3.17,.55,1.31,.95],[3.27,.62,1.22,.92]],p=[[-.95,1.39,1.43,.93,.87],[-.91,1.39,2.06,.94,.8],[-.6,1.385,2.125,.95,.79],[.95,1.38,2.125,.95,.79],[1.3,1.375,2.02,.945,.8],[1.66,1.37,1.72,.94,.83],[2.05,1.36,1.39,.93,.87]],g=(m,w,A,b,E,S)=>{for(let U of[-1,1])m.geo(new ut(.075,.075,E,14).translate(U*S,A+E/2,b),It,w(1)),m.geo(new ut(.08,.075,.16,14).rotateX(-.5).translate(U*S,A+E+.05,b-.03),It,w(1)),m.geo(new ut(.066,.066,.02,12).rotateX(-.5).translate(U*S,A+E+.125,b-.068),[.005,.005,.005],w(1))},v=t(6.54,2.42,2.13,{st:3,face:9,back:3,ty:1,bw:2.12,fl:.44,tw:1.15,wr:.47,rim:[.66,.67,.69],sp:8,twin:!1,wb:[2.08,-1.98],ly:1.06,belt:1.385,my:1.52,mz:1.42,yn:.56,bow:.03,sculpt:.7,seats:[.78,-.3],prof:d,cab:p,extra(m,w,A,b){No(m,w,{w:1.045,y:1.1,h:.36,z0:-3.24,z1:-1.06}),I0(m,w,2.16,.96,1.25);for(let E of[-1,1])m.box(E*1.08,.5,.28,.16,.05,2.3,0,It,w(1)),tr(m,{...b,W:2.6},A,w,-1.98,E);Gi(m,w,1.03,-1.98,.47,.54,.27,qt,.4,A),m.box(0,.58,3.3,2.06,.24,.14,0,It,w(1)),m.box(0,.62,-3.32,2,.18,.14,0,It,w(1)),g(m,w,1.14,-1.24,1.12,.84)}}),R=t(5.86,2.32,2.14,{st:3,face:9,back:3,ty:1.08,bw:2.1,tr:2.3,fl:.56,tw:1.5,wr:.53,rim:[.08,.08,.085],sp:6,twin:!0,cal:[.7,.1,.04],wb:[1.86,-1.8],ly:1.14,belt:1.45,my:1.58,mz:1.2,yn:.72,bow:.05,sculpt:1.1,seats:[.5],prof:[[-2.93,.84,1.18,.95],[-2.88,.76,1.2,.985],[-.98,.64,1.2,1],[-.91,.6,1.46,1],[0,.58,1.45,1],[1.3,.58,1.455,1],[2.1,.62,1.43,.985],[2.6,.68,1.37,.95],[2.84,.73,1.31,.91],[2.93,.8,1.2,.85]],cab:[[-.89,1.455,1.49,.92,.86],[-.85,1.455,2.06,.93,.79],[-.55,1.45,2.135,.94,.78],[.55,1.445,2.135,.94,.78],[.9,1.44,2.03,.94,.79],[1.28,1.435,1.74,.93,.82],[1.7,1.425,1.455,.92,.86]],extra(m,w,A){No(m,w,{w:1.035,y:1.16,h:.36,z0:-2.9,z1:-1,bar:vt}),Gi(m,w,1,1.86,.53,.6,.16,vt,1,A),Gi(m,w,1,-1.8,.53,.6,.16,vt,1,A);let b=w(1);m.geo(new Zt(.38,.13,A?10:6,A?26:12).rotateX(1.25).translate(0,1.52,-1.66),vt,b),m.geo(new ut(.28,.28,.14,6).rotateX(-.32).translate(0,1.52,-1.66),[.1,.1,.11],b),m.box(0,2.16,.62,1.3,.09,.1,0,vt,b);for(let E=0;E<8;E++)m.box(-.56+E*.16,2.178,.672,.13,.056,.01,0,[1,.94,.8],w(8));for(let E of[-1,1])ge(m,[E*.5,.62,2.96],[E*.5,1.02,3.1],.035,vt,b),m.geo(new ut(.11,.11,.08,16).rotateX(1.5708).translate(E*.3,.98,3.1),vt,b),m.geo(new Ut(.092,16).translate(E*.3,.98,3.142),Fo,w(8)),m.box(E*1.05,.56,.1,.12,.07,1.9,0,vt,b);ge(m,[-.5,1.02,3.1],[.5,1.02,3.1],.035,vt,b),m.box(0,.62,2.92,1.7,.3,.06,0,[.45,.46,.48],b)}}),M=.88,x=t(6.2,2.86,3.02,{st:3,face:9,back:3,ty:1.9,bw:2.14,tr:2.84,lift:1,mir:0,fl:1.3,tw:2.6,wr:.88,rim:[.7,.71,.73],sp:8,twin:!0,rs:.5,cal:[.7,.05,.04],wb:[1.98,-1.86],ly:1.94,belt:2.265,my:2.4,mz:1.3,yn:1.44,bow:.03,sculpt:.4,seats:[.7,-.35],prof:L0(d,M).map(([m,w,A,b])=>[m*.948,w,A,b]),cab:L0(p,M).map(([m,w,A,b,E])=>[m*.948,w,A,b,E]),extra(m,w,A){let b=w(1),E=[.72,.06,.04];No(m,w,{w:1.05,y:1.98,h:.36,z0:-3.07,z1:-1}),I0(m,w,3.045,.9,1.25),m.box(0,3.03,.42,1.35,.1,.12,0,vt,b);for(let S=0;S<8;S++)m.box(-.56+S*.16,3.05,.485,.13,.062,.01,0,[1,.94,.8],w(8));for(let S of[-1,1])ge(m,[S*.42,1.16,2.9],[S*.42,1.16,-2.85],.085,E,b),ge(m,[S*1,2.34,1.12],[S*1.26,2.44,1.2],.022,vt,b),m.box(S*1.32,2.34,1.18,.05,.3,.2,0,vt,b),m.box(S*1.32,2.36,1.075,.19,.26,.02,0,[.3,.33,.36],b);for(let S of[1.98,-1.86]){ge(m,[-1.15,.88,S],[1.15,.88,S],.1,[.16,.16,.17],b,12),m.geo(new Et(.26,A?16:8,A?12:6).scale(1,.95,.9).translate(.12,.88,S),[.2,.2,.21],b);for(let U of[-1,1]){let C=S>0?-1:1;ge(m,[U*.44,1.14,S+C*1.25],[U*.78,.84,S],.05,E,b);for(let y of[-.22,.22])ge(m,[U*.8,.9,S+y],[U*.58,1.95,S+y*1.6],.045,[.85,.66,.06],b),ge(m,[U*.8,.9,S+y],[U*.7,1.38,S+y*1.3],.065,It,b)}}g(m,w,2.02,-1.16,1.1,.84),m.box(0,1.4,3.12,2.08,.26,.12,0,It,b),m.box(0,1.46,-3.14,2,.2,.12,0,It,b);for(let S of[-1,1]){m.box(S*1.12,1.16,.05,.1,.04,.55,0,vt,b);for(let U of[-.22,.32])ge(m,[S*1.1,1.18,U],[S*1.04,1.46,U],.018,vt,b);m.box(S*.55,1.05,-3.16,.62,.4,.015,0,vt,b)}}});return{lord:e,duke:n,halden:i,falk:s,kaiser:r,fels:a,corsa:f,spider:h,raijin:u,mast:v,baja:R,king:x,bagger:{moto:1,bk:"bagger",L:2.56,W:.96,H:1.38,wr:.335,sit:-.07},furia:{moto:1,bk:"furia",L:2.08,W:.8,H:1.12,wr:.325,sit:0},atlas:{moto:1,bk:"atlas",L:2.24,W:.94,H:1.44,wr:.35,sit:.05},triton:{moto:1,bk:"triton",L:2.95,W:1.62,H:1.3,wr:.345,sit:-.08}}}var F0=["bagger","furia","atlas","triton"];function Cu(o,t,e,n=0){o=o.map(([f,h,u,d,p=2.3,g=0])=>[f,h,u,d,p,g]);let i=[],s=[],r=[],a=(f,h,u,d,p)=>.5*(2*h+(u-f)*p+(2*f-5*h+4*u-d)*p*p+(3*h-f-3*u+d)*p*p*p);for(let f=0;f<o.length-1;f++)for(let h=0;h<e;h++){let u=h/e,d=p=>o[Math.max(0,Math.min(o.length-1,p))];r.push(o[f].map((p,g)=>a(d(f-1)[g],d(f)[g],d(f+1)[g],d(f+2)[g],u)))}r.push(o[o.length-1]);for(let[f,h,u,d,p,g]of r)for(let v=0;v<t;v++){let R=v/t*6.28319,M=Math.cos(R),x=Math.sin(R),m=2/Math.max(1.6,p),w=Math.sign(x)*Math.abs(x)**m;i.push(n+Math.max(.001,u)*Math.sign(M)*Math.abs(M)**m*(1-.22*g*w),h+Math.max(.001,d)*w,f)}let c=r.length;for(let f=0;f<c-1;f++)for(let h=0;h<t;h++){let u=f*t+h,d=f*t+(h+1)%t,p=u+t,g=d+t;s.push(u,d,g,u,g,p)}for(let[f,h]of[[0,1],[c-1,0]]){let u=i.length/3;i.push(n,r[f][1],r[f][0]);for(let d=0;d<t;d++){let p=f*t+d,g=f*t+(d+1)%t;h?s.push(u,g,p):s.push(u,p,g)}}let l=new Ht;return l.setAttribute("position",new wt(i,3)),l.setIndex(s),l.computeVertexNormals(),l}function U0(o,t,e){let n=o.bk,i={bagger:.86,furia:.7,atlas:.78,triton:1.12}[n],s={bagger:-.76,furia:-.68,atlas:-.72,triton:-.86}[n],r=o.wr,a=_=>({aK:[_],aD:[o.L/2,.36,r,.7],aE:[i,s,.8,o.H]}),c=a(.4),l=a(1),f=a(2),h=_=>Math.max(5,Math.round(_*(t===2?1.3:t?1:.5))),u=(_,T,P,F,L=l)=>ge(e,_,T,P,F,L,h(10)),d=[.022,.022,.024],p=[.03,.03,.032],g=(_,T,P,F=0)=>e.geo(Cu(_,h(20),t===2?5:t?3:1,F),T,P),v=(_,T,P,F)=>{for(let L of[-1,1])g(_,T,P,L*F)},R=(_,T,P,F,L,D,G=1,I=1,B=1)=>e.geo(new Et(_,h(16),h(12)).scale(G,I,B).translate(T,P,F),L,D),M=(_,T,P,F=l)=>e.geo(new hn(new ln(_.map(L=>new k(...L))),h(_.length*6),T,h(10),!1),P,F),x=(_,T,P,F,L=[1,.96,.88])=>{e.geo(new Yt([[.001,-F*1.5],[F*.7,-F*1.3],[F*1.08,-F*.4],[F*1.12,.004],[F,.006]].map(([D,G])=>new rt(D,G)),h(20)).rotateX(Math.PI/2).translate(_,T,P),It,l),e.geo(new Et(F*1.6,h(18),h(6),0,6.283,0,.67).rotateX(Math.PI/2).translate(_,T,P-F*1.24),L,a(8))},m=(_,T,P,F=.12,L=.04)=>{e.box(_,T-L/2-.008,P+.012,F+.016,L+.016,.03,0,vt,l),e.geo(new Lt(F,L,.03).translate(_,T,P),[1,.03,.02],a(8))},w=(_,T,P,F,L,D,G)=>{let I=(V,W)=>new rt(V,W),B=F-.001;e.geo(new Yt([I(F-P*1.75,-P*.72),I(F-P*1.1,-P*1.02),I(F-P*.42,-P*.86),I(F-P*.1,-P*.45),I(B,0),I(F-P*.1,P*.45),I(F-P*.42,P*.86),I(F-P*1.1,P*1.02),I(F-P*1.75,P*.72)],h(40)).rotateZ(-Math.PI/2).translate(_,F,T),d,f);let z=F-P*1.75;e.geo(new Yt([I(z-.022,-P*.5),I(z+.006,-P*.72),I(z+.006,-P*.62),I(z-.016,0),I(z+.006,P*.62),I(z+.006,P*.72),I(z-.022,P*.5),I(z-.03,0),I(z-.022,-P*.5)],h(36)).rotateZ(-Math.PI/2).translate(_,F,T),D,l),e.geo(new ut(.042,.042,.17,h(12)).rotateZ(Math.PI/2).translate(_,F,T),It,l);for(let V=0;V<L;V++){let W=V/L*6.2832,Z=L>12?(V&1?1:-1)*.04:0;if(L>12)u([_+Z,F,T],[_,F+Math.cos(W)*z,T+Math.sin(W)*z],G,D,f);else for(let Y of[-.1,.1])u([_,F+Math.cos(W)*.03,T+Math.sin(W)*.03],[_,F+Math.cos(W+Y)*z,T+Math.sin(W+Y)*z],G,D,f)}},A=(_,T,P=r,F=.13)=>{e.geo(new ti(F*.58,F,h(28)).rotateY(_<0?-Math.PI/2:Math.PI/2).translate(_,P,T),[.42,.43,.45],l),e.geo(new ti(F*.28,F*.42,h(20)).rotateY(_<0?-Math.PI/2:Math.PI/2).translate(_,P,T),[.06,.06,.065],l),e.box(_*1.08,P+.02,T-F*.92,.035,.11,.06,0,vt,l)},b=(_,T,P,F,L,D,G)=>{for(let I=0;I<L;I++)e.geo(new ut(F,F,.013,h(18)).translate(0,I*.027,0).rotateX(G).translate(_,T,P),D,l);e.geo(new ut(F*.84,F*.84,L*.027,h(14)).translate(0,L*.0135,0).rotateX(G).translate(_,T,P),[.05,.05,.055],l)},E=(_,T,P,F,L,D,G,I=c)=>{let B=t===2?22:t?12:7,z=[[-1,-.05],[-.94,0],[-.6,.035],[0,.045],[.6,.035],[.94,0],[1,-.05]],V=[],W=[],Z=z.length;for(let Q=0;Q<=B;Q++){let lt=D+(G-D)*Q/B,ht=Math.min(1,Math.sin(Q/B*Math.PI)*3+.55);for(let[at,X]of z){let K=P+X;V.push(_+at*F*ht,r+Math.sin(lt)*K,T+Math.cos(lt)*K)}}for(let Q of[0,1])for(let lt=0;lt<B;lt++)for(let ht=0;ht<Z-1;ht++){let at=lt*Z+ht,X=at+1,K=at+Z,j=X+Z;Q?W.push(at,j,X,at,K,j):W.push(at,X,j,at,j,K)}let Y=Q=>{let lt=new Ht;return lt.setAttribute("position",new wt(V,3)),lt.setIndex(Q),lt.computeVertexNormals(),lt},et=W.length/2;e.geo(Y(W.slice(0,et)),L,I),e.geo(Y(W.slice(et)),L,I)},S=(_,T,P=.088,F=It)=>{g([[_-.27,T+.02,.09,.08,3],[_-.2,T+.02,.15,.13,3.4],[_+.12,T+.04,.155,.14,3.4],[_+.24,T+.05,.1,.09,3]],[.16,.16,.17],l);for(let L of[-1,1])e.geo(new Yt([[.001,.045],[.07,.04],[.105,.022],[.12,0]].map(([D,G])=>new rt(D,G)),h(22)).rotateZ(-L*Math.PI/2).translate(L*.145,T+.05,_+.04),F,l),g([[_-.25,T+.03,.02,.05],[_-.16,T+.03,.03,.09],[_-.03,T+.02,.028,.07]],F,l,L*.15);for(let L of[-.42,.42]){let D=[0,T+.14,_+L*.26];b(...D,P,8,F,L),e.geo(new ut(P*.8,P*1.02,.06,h(16)).translate(0,.25,0).rotateX(L).translate(...D),F,l);for(let G of[-1,1])u([G*.1,T+.06,_+L*.2],[G*.085,T+.14+.24*Math.cos(L),_+L*.26+.24*Math.sin(L)],.011,F)}e.geo(new ut(.085,.085,.06,h(22)).rotateZ(Math.PI/2).translate(.165,T+.3,_),F,l)},U=(_,T,P)=>{for(let F of[-1,1])u([F*(P-.13),_,T+.03],[F*P,_-.005,T-.01],.021,p),u([F*(P-.14),_-.01,T+.075],[F*(P-.01),_-.02,T+.06],.007,It)},C=(_,T,P,F=It)=>{for(let L of[-1,1])M([[L*(P-.1),_,T+.04],[L*(P-.06),_+.09,T+.07],[L*(P+.01),_+.135,T+.07]],.006,F),g([[T+.035,_+.155,.062,.036,2.8],[T+.06,_+.155,.064,.038,2.8],[T+.105,_+.155,.02,.014,2.4]],F,l,L*(P+.01))},y=(_,T,P)=>{for(let F of[-1,1])R(.026,F*P,_,T,Fo,a(8),1,1,1.3)},N=[.17,.085,.05],O=[.1,.1,.11];if(n==="bagger"){w(0,i,.066,r,7,It,.011),w(0,s,.082,r,7,It,.011),E(0,i,r+.02,.085,qt,.35,3.05),E(0,s,r+.025,.11,qt,.9,3.5);for(let _ of[-1,1])A(_*.082,i),u([_*.115,r,i],[_*.115,.7,.69],.034,[.45,.46,.48]),u([_*.115,.66,.707],[_*.115,1,.545],.026,It),u([_*.1,r,s],[_*.13,.4,-.18],.026,vt),M([[0,1.07,.5],[_*.16,1.12,.46],[_*.3,1.13,.3],[_*.4,1.11,.2]],.014,It);v([[-1.16,.6,.055,.1,3.2],[-1.1,.6,.098,.155,3.4],[-.85,.585,.112,.165,3.6],[-.6,.6,.1,.145,3.2],[-.47,.64,.045,.085,2.6]],qt,c,.285),v([[-1.14,.755,.06,.012,3],[-.85,.765,.108,.016,3],[-.56,.755,.07,.012,3]],It,l,.285);for(let _ of[-1,1])e.box(_*.285,.69,-.85,.235,.006,.6,0,vt,l),m(_*.285,.6,-1.165,.085,.1),M([[_*.12,.6,.22],[_*.18,.46,.32],[_*.19,.3,.26],[_*.2,.27,0],[_*.245,.28,-.3]],.024,It),u([_*.245,.28,-.28],[_*.27,.31,-1.1],.046,It),u([_*.27,.31,-1.08],[_*.272,.312,-1.13],.038,[.01,.01,.01]),g([[.2,.285,.05,.012,3],[.32,.29,.065,.016,3.4],[.5,.305,.05,.012,3]],vt,l,_*.3),x(_*.205,.855,.7,.045,[1,.72,.36]);M([[-.18,.56,.3],[-.27,.34,.44],[0,.26,.48],[.27,.34,.44],[.18,.56,.3]],.014,It),g([[.4,1.06,.315,.13,2.6,.5],[.5,1.045,.345,.155,2.4,.5],[.6,1.02,.285,.165,2.3,.4],[.69,.995,.17,.145,2.2],[.735,.985,.1,.105,2.1]],qt,c),g([[.375,1.07,.27,.1,2.8,.5],[.405,1.07,.29,.115,2.8,.5]],vt,l),x(0,.985,.755,.088),g([[.44,1.235,.22,.095,2.4,1.2],[.53,1.18,.245,.07,2.4,1],[.6,1.13,.2,.045,2.4,1]],[.018,.02,.024],l),g([[-.2,.79,.095,.045,2.4],[-.08,.83,.135,.095,2.4,.5],[.12,.855,.155,.125,2.4,.5],[.28,.865,.135,.115,2.3,.4],[.38,.865,.07,.07,2.2]],qt,c),g([[-.1,.925,.03,.012],[.06,.978,.05,.016],[.22,.985,.03,.012]],It,l),g([[-.58,.79,.13,.045,2.8],[-.5,.765,.185,.06,2.8],[-.32,.735,.18,.06,2.6],[-.15,.775,.1,.045,2.4]],N,l),g([[-.95,.82,.1,.035,2.8],[-.86,.82,.155,.055,2.8],[-.66,.815,.16,.055,2.8],[-.54,.8,.12,.04,2.6]],N,l),g([[-1.06,1.01,.11,.06,2.8],[-1.03,1.01,.165,.105,3],[-.98,1,.15,.09,3]],N,l);for(let _ of[-1,1])M([[_*.15,.62,-.7],[_*.155,.85,-.95],[_*.14,1.05,-1.06]],.011,It);g([[-.5,.58,.11,.13,3],[-.28,.58,.125,.13,3],[-.14,.6,.08,.1,3]],qt,c),S(.1,.36),U(1.11,.19,.44),C(1.12,.26,.4),m(0,.66,-1.13,.16,.04),u([0,.46,.42],[0,1,.5],.045,vt)}else if(n==="furia"){let _=[.62,.05,.03];w(0,i,.06,r,5,p,.012),w(0,s,.092,r,5,p,.012),E(0,i,r+.018,.068,qt,.9,2.55);for(let T of[-1,1])A(T*.078,i,r,.15),u([T*.105,r,i],[T*.105,.62,.595],.024,vt),u([T*.105,.58,.61],[T*.105,.94,.48],.032,er),M([[T*.09,.98,.45],[T*.2,1,.4],[T*.36,1,.31]],.013,vt),M([[T*.06,.86,.42],[T*.15,.78,.22],[T*.145,.62,-.12],[T*.12,.44,-.22]],.024,_),M([[T*.07,.78,.43],[T*.15,.62,.26],[T*.14,.5,.04]],.018,_),M([[T*.13,.66,-.12],[T*.1,.84,-.46],[T*.05,.9,-.7]],.014,_),g([[.06,.78,.018,.06,2.4],[.22,.79,.045,.105,2.6],[.38,.8,.038,.085,2.4],[.47,.83,.012,.04,2.2]],qt,c,T*.155),e.box(T*.155,.77,.452,.05,.06,.012,0,vt,l);g([[-.74,.345,.045,.045,2.8],[-.45,.4,.055,.06,2.8],[-.14,.44,.085,.07,2.8]],O,l,0),g([[-.18,.84,.075,.03,2.3],[-.06,.865,.125,.075,2.4,.9],[.12,.9,.17,.115,2.5,.9],[.28,.905,.16,.105,2.4,.7],[.42,.885,.07,.05,2.2]],qt,c),g([[.44,.89,.1,.075,2.6,-.4],[.53,.885,.112,.085,2.6,-.4],[.6,.865,.085,.06,2.6,-.4]],vt,l);for(let T of[-1,1])e.geo(new Ee(.012,.085,3,h(8)).rotateZ(Math.PI/2-T*.35).translate(T*.05,.9,.6),[1,.96,.9],a(8));e.geo(new Ut(.028,h(18)).translate(0,.855,.612),[1,.96,.9],a(8)),g([[-.52,.885,.06,.022,2.6],[-.4,.865,.105,.032,2.6],[-.24,.845,.115,.034,2.6],[-.12,.855,.07,.028,2.4]],p,l),g([[-.9,.995,.018,.012,2.4],[-.78,.96,.062,.03,2.6,.5],[-.55,.895,.095,.045,2.6,.4],[-.36,.835,.085,.045,2.6]],qt,c),g([[-.2,.4,.11,.13,3.4],[0,.42,.15,.17,3.4],[.22,.44,.145,.15,3.2],[.33,.46,.1,.1,3]],O,l),g([[.06,.66,.13,.05,3.4],[.15,.665,.145,.055,3.4],[.26,.645,.13,.05,3.4]],[.17,.17,.18],l);for(let T=0;T<5;T++)e.box(0,.555+T*.018,.17,.265,.007,.2,0,[.22,.22,.23],l);for(let T of[-1,1])e.geo(new ut(.095,.095,.03,h(22)).rotateZ(Math.PI/2).translate(T*.155,.42,.02),[.2,.2,.21],l);g([[.3,.6,.13,.11,4],[.33,.6,.13,.11,4]],[.05,.05,.055],l);for(let T=0;T<4;T++){let P=-.1+T*.066;M([[P,.63,.25],[P,.56,.375],[P*.9,.36,.36],[P*.5+.03,.215,.18],[.05,.2,-.04]],.0165,[.56,.44,.3])}M([[.05,.2,-.04],[.11,.22,-.2],[.155,.3,-.32]],.03,[.45,.4,.34]),g([[-.66,.47,.045,.055,3],[-.62,.46,.052,.062,3],[-.4,.36,.048,.055,3],[-.3,.31,.03,.035,2.6]],[.15,.15,.16],l,.175),u([.175,.475,-.655],[.175,.48,-.675],.034,[.005,.005,.005]),U(1,.29,.38),C(1,.3,.36,vt),m(0,.985,-.895,.1,.022),y(.93,-.8,.1),y(.82,.5,.19),M([[0,.95,-.8],[0,.88,-.85],[0,.8,-.9]],.014,vt),e.box(0,.72,-.905,.17,.11,.008,0,[.85,.85,.82],l)}else if(n==="atlas"){let _=[.13,.13,.14],T=[.46,.47,.49];w(0,i,.055,r+.01,18,er,.0035),w(0,s,.078,r,18,er,.0035),E(0,s,r+.05,.085,vt,.9,2.7,l);for(let P of[-1,1]){A(P*.076,i,r+.01,.15),u([P*.105,r+.01,i],[P*.105,.72,.64],.025,er),u([P*.105,.69,.65],[P*.105,1.08,.5],.032,vt),M([[P*.05,1.12,.47],[P*.18,1.19,.42],[P*.3,1.19,.33],[P*.43,1.18,.28]],.013,vt),g([[.24,1.18,.02,.03],[.32,1.19,.055,.065,2.4],[.4,1.2,.05,.055,2.2],[.43,1.2,.02,.02]],p,l,P*.42),g([[-1,.72,.085,.165,7],[-.98,.72,.105,.185,7],[-.52,.72,.105,.185,7],[-.49,.72,.085,.165,7]],T,l,P*.315),e.box(P*.315,.905,-.745,.225,.022,.52,0,vt,l);for(let F of[-.93,-.56])e.box(P*.425,.6,F,.012,.3,.03,0,_,l);e.box(P*.425,.82,-.745,.016,.06,.05,0,vt,l),M([[P*.13,.34,.36],[P*.27,.46,.42],[P*.285,.66,.38],[P*.15,.84,.32]],.013,vt),e.geo(new Yt([[.001,.05],[.07,.045],[.098,.02],[.105,0],[.1,-.1]].map(([F,L])=>new rt(F,L)),h(20)).rotateZ(-P*Math.PI/2).translate(P*.235,.47,.14),O,l);for(let F=0;F<4;F++)e.geo(new ut(.112,.112,.008,h(20)).rotateZ(Math.PI/2).translate(P*(.15+F*.022),.47,.14),[.3,.3,.31],l);M([[P*.23,.5,.24],[P*.2,.38,.33],[P*.1,.27,.16],[.09,.28,-.1],[.16,.38,-.34]],.019,[.5,.44,.36]),x(P*.21,.76,.44,.032,[1,.8,.35]),g([[.02,.9,.02,.06],[.2,.92,.055,.135,2.6],[.4,.95,.045,.12,2.5],[.52,1,.015,.05]],qt,c,P*.135)}g([[-.22,.36,.11,.11,3.4],[0,.4,.145,.155,3.4],[.22,.42,.13,.14,3.2],[.33,.42,.09,.1,3]],O,l),g([[.38,.28,.13,.03,4],[.1,.235,.15,.025,4],[-.18,.235,.13,.02,4]].reverse(),T,l),g([[-.16,.9,.1,.04,2.4],[-.02,.945,.15,.1,2.5,.6],[.16,.985,.17,.14,2.5,.6],[.32,1,.145,.125,2.4,.5],[.46,1.01,.08,.075,2.3]],qt,c),g([[.42,1,.115,.085,2.6,-.3],[.56,.975,.12,.075,2.6,-.2],[.72,.9,.075,.032,2.6],[.94,.845,.022,.01,2.4]],qt,c);for(let P of[-1,1])x(P*.058,1.035,.625,.044);g([[.38,1.36,.12,.05,2.6,.6],[.46,1.25,.155,.085,2.6,.4],[.55,1.13,.15,.05,2.6]],[.03,.034,.04],l),g([[-.52,.965,.1,.03,2.8],[-.42,.945,.135,.045,2.8],[-.24,.92,.13,.045,2.6],[-.1,.935,.085,.035,2.4]],p,l),g([[-.86,.985,.08,.025,2.8],[-.7,.985,.125,.04,2.8],[-.52,.97,.12,.038,2.6]],p,l),g([[-1.1,1.13,.16,.115,7],[-1.08,1.13,.18,.13,7],[-.84,1.13,.18,.13,7],[-.82,1.13,.16,.115,7]],T,l),e.box(0,1.255,-.96,.385,.022,.3,0,vt,l);for(let P of[-1,1])M([[P*.11,.62,-.2],[P*.15,.9,-.6],[P*.15,.975,-1.02]],.013,_);g([[-.84,.54,.05,.06,3],[-.6,.49,.052,.062,3],[-.34,.38,.032,.04,2.6]],[.48,.48,.5],l,.175),g([[-.74,.36,.045,.045,2.8],[-.2,.42,.06,.06,2.8]],O,l,-.1),U(1.18,.27,.44),C(1.19,.28,.44,vt),m(0,.9,-1.05,.13,.035),y(.9,-1.03,.12),e.box(0,.68,-1.04,.17,.11,.008,0,[.85,.85,.82],l)}else{w(0,i,.066,r-.005,24,It,.0035),E(0,i,r+.02,.085,qt,.5,2.9);for(let _ of[-1,1])w(_*.66,s,.115,r,5,It,.018),E(_*.655,s,r+.045,.155,qt,.25,3.1),A(_*.08,i),u([_*.105,r,i],[_*.105,.72,.83],.03,[.45,.46,.48]),u([_*.105,.68,.85],[_*.105,1,.63],.024,It),M([[_*.06,1,.6],[_*.16,1.16,.52],[_*.28,1.19,.34],[_*.41,1.11,.14]],.014,It),M([[_*.12,.6,.3],[_*.19,.44,.44],[_*.22,.28,.34],[_*.3,.25,0]],.024,It),u([_*.3,.25,.02],[_*.36,.25,-1.22],.045,It),u([_*.36,.25,-1.2],[_*.361,.25,-1.24],.037,[.01,.01,.01]),m(_*.655,.62,-1.24,.1,.08),u([_*.08,.34,.3],[_*.22,.32,.56],.014,It),u([_*.18,.32,.56],[_*.34,.32,.56],.02,p),x(_*.185,.95,.66,.045,[1,.72,.36]);u([-.6,r,s],[.6,r,s],.05,[.16,.16,.17]),M([[0,.44,.48],[0,.7,.56],[0,.97,.56]],.034,qt,c),g([[-.2,.755,.08,.035,2.4],[-.06,.8,.135,.09,2.4,.5],[.16,.85,.16,.12,2.4,.5],[.36,.895,.125,.1,2.3,.4],[.5,.92,.055,.05,2.2]],qt,c),g([[-.04,.895,.025,.012],[.16,.972,.045,.016],[.34,.995,.025,.012]],It,l),g([[-1.33,.55,.36,.13,4],[-1.28,.56,.43,.17,4],[-1,.585,.46,.185,3.6],[-.72,.58,.4,.16,3.2],[-.5,.54,.22,.1,2.8]],qt,c),e.box(0,.655,-1.318,.7,.006,.05,0,vt,l),e.box(0,.44,-1.345,.3,.13,.01,0,[.85,.85,.82],l),m(0,.615,-1.335,.44,.026),g([[-1.4,.36,.4,.022,3.5],[-1.34,.36,.44,.03,3.5]],It,l),g([[-.52,.795,.14,.05,2.8],[-.44,.765,.205,.065,2.8],[-.26,.735,.19,.06,2.6],[-.1,.76,.1,.04,2.4]],N,l),g([[-.9,.87,.13,.04,2.8],[-.8,.865,.185,.06,2.8],[-.6,.85,.185,.06,2.8],[-.49,.83,.13,.045,2.6]],N,l),g([[-.98,1.08,.13,.08,2.8],[-.95,1.08,.19,.13,3],[-.89,1.06,.17,.11,3]],N,l);for(let _ of[-1,1])M([[_*.17,.74,-.9],[_*.175,.95,-.96],[_*.15,1.16,-.99]],.012,It);S(.16,.38,.096),x(0,.965,.71,.09),U(1.11,.13,.45),C(1.13,.2,.42)}return e.build()}var Wi=5,Pu=3,Iu=9,Uo=40,nr=32;var Vx=Wi*Pu*Iu;var Vi=new Uint8Array(nr*Wi*Uo*4),Lu=o=>{for(let t=0;t<Wi;t++)for(let e=0;e<nr;e++){let n=((o*Wi+t)*nr+e)*4,i=e<27?128:0;Vi[n]=Vi[n+1]=Vi[n+2]=i,Vi[n+3]=0}};for(let o=0;o<Uo;o++)Lu(o);var ir=new je(Vi,nr,Wi*Uo,Pn,Ni);ir.magFilter=ir.minFilter=Xs;ir.needsUpdate=!0;var D0=[.02,.02,.022],sr=[.03,.04,.05],O0=[.022,.022,.024];var Nu=(o,t,e,n,i)=>.5*(2*t+(e-o)*i+(2*o-5*t+4*e-n)*i*i+(3*t-o-3*e+n)*i*i*i),Do=(o,t)=>{let e=[];for(let n=0;n<o.length-1;n++){let i=o[Math.max(0,n-1)],s=o[n],r=o[n+1],a=o[Math.min(o.length-1,n+2)];for(let c=0;c<t;c++)e.push(s.map((l,f)=>{let h=c/t;return f?Zs(Nu(i[f],l,r[f],a[f],h),Math.min(l,r[f])-.012,Math.max(l,r[f])+.012):l+(r[0]-l)*h}))}return e.push(o[o.length-1]),e};function Fu(o,t){if(F0.includes(o.bk))return U0(o,t,new bt({aK:1,aD:4,aE:4}));if(o.bk)return S0(o,t,new bt({aK:1,aD:4,aE:4}));let e=new bt({aK:1,aD:4,aE:4}),n=d=>({aK:[d],aD:[1.06,.36,.325,.7],aE:[.72,-.7,.8,1.1]}),i=n(.4),s=n(1),r=n(2),a=[1,1,1],c=[.42,.43,.45],l=[.02,.02,.022],f=t?1:.5,h=d=>Math.max(5,Math.round(d*f)),u=(d,p,g,v,R=s)=>{let M=new k(...d),x=new k(...p).sub(M),m=x.length();e.geo(new ut(g,g,m,h(10)).applyQuaternion(new ne().setFromUnitVectors(new k(0,1,0),x.normalize())).translate(M.x+x.x*m/2,M.y+x.y*m/2,M.z+x.z*m/2),v,R)};for(let[d,p]of[[.72,.06],[-.7,.085]]){e.geo(new Zt(.262,p,h(12),h(34)).rotateY(Math.PI/2).scale(1,1,1).translate(0,.325,d),O0,r),e.geo(new Zt(.195,.022,h(8),h(30)).rotateY(Math.PI/2).translate(0,.325,d),[.75,.48,.16],s),e.geo(new ut(.045,.045,.15,h(12)).rotateZ(Math.PI/2).translate(0,.325,d),c,s);for(let g=0;g<5;g++){let v=g*1.2566;u([0,.325,d],[0,.325+Math.cos(v)*.19,d+Math.sin(v)*.19],.014,[.75,.48,.16],r)}for(let g of d>0?[-1,1]:[1])e.geo(new ut(.135,.135,.008,h(22)).rotateZ(Math.PI/2).translate(g*.075,.325,d),c,s)}for(let d of[-1,1])u([d*.1,.33,.72],[d*.1,.98,.47],.027,[.75,.48,.16]),u([d*.09,.33,-.7],[d*.1,.44,-.12],.03,c),u([d*.1,1,.45],[d*.35,1.03,.33],.016,l),u([d*.27,1.035,.36],[d*.37,1.03,.32],.024,l),u([d*.33,1.04,.36],[d*.37,1.17,.4],.007,l),e.geo(new Et(.055,h(10),h(8)).scale(1.2,.75,.35).translate(d*.39,1.19,.4),l,s),u([d*.13,.36,.05],[d*.2,.36,.05],.018,c);e.geo(new Et(.2,h(20),h(14)).scale(.86,.72,1.45).translate(0,.865,.13),a,i),e.geo(new Et(.2,h(20),h(14)).scale(.95,1.05,1.15).translate(0,.84,.47),a,i);for(let d of[-1,1])e.geo(new Et(.2,h(16),h(12)).scale(.28,1.15,1.55).translate(d*.135,.6,.26),a,i);e.geo(new Et(.2,h(16),h(10)).scale(.62,.42,1.5).translate(0,.86,-.66),a,i),e.geo(new Et(.2,h(16),h(10)).scale(.9,.33,1.5).translate(0,.835,-.28),l,s),e.geo(new Zt(.33,.035,h(8),h(16),1.5).rotateY(Math.PI/2).rotateX(-.75).scale(2.2,1,1).translate(0,.325,.72),a,i),e.geo(new Et(.17,h(16),h(10),0,6.283,0,1.4).scale(.85,.95,.75).rotateX(.35).translate(0,.98,.52),[.012,.014,.018],s),e.box(0,.3,.05,.27,.34,.42,0,[.12,.12,.13],s);for(let d=0;d<4;d++)e.box(0,.62+d*.03,.08,.3,.014,.3,0,c,s);u([.13,.36,.2],[.16,.33,-.35],.035,c),u([.17,.34,-.34],[.2,.52,-.82],.055,[.36,.36,.38]),u([.2,.52,-.82],[.203,.528,-.85],.04,l);for(let d of[-1,1])e.geo(new Et(.052,h(12),h(8)).scale(1.25,.6,.5).translate(d*.075,.87,.683),[1,.96,.88],n(8));return e.geo(new Lt(.15,.03,.03).translate(0,.875,-.95),[1,.03,.02],n(8)),e.box(0,.58,-.93,.16,.1,.01,-0,[.7,.68,.6],s),e.build()}function z0(o,t){if(o.moto)return Fu(o,t);let e=o.tr;o.bw&&(o={...o,W:o.bw});let n=!o.box&&!o.bare,i=new bt(n?{aK:1,aD:4,aE:4,aF:4}:{aK:1,aD:4,aE:4}),{L:s,W:r,H:a,prof:c,cab:l,wb:f,wr:h}=o,u=r/2,d=s/2,p=o.belt||.95,g=[d,u,h,p],v=[f[0],f[1],o.ly||.68,a],R=o.face??(o.st||0),M=[R,o.back??R,o.ty??(o.ly||.68)+.12,o.seats?o.seats[0]:.05],x=y=>n?{aK:[y],aD:g,aE:v,aF:M}:{aK:[y],aD:g,aE:v},m=(y,N,O,_=y,T=0,P=0)=>{let F=(L,D)=>{L+=T,D+=P;let G=_[Math.max(0,L-1)][D],I=_[Math.min(_.length-1,L+1)][D],B=_[L][Math.max(0,D-1)],z=_[L][Math.min(_[L].length-1,D+1)],V=[I[0]-G[0],I[1]-G[1],I[2]-G[2]],W=[z[0]-B[0],z[1]-B[1],z[2]-B[2]],Z=[W[1]*V[2]-W[2]*V[1],W[2]*V[0]-W[0]*V[2],W[0]*V[1]-W[1]*V[0]],Y=Math.hypot(...Z)||1;return Z.map(et=>et/Y)};for(let L=0;L<y.length-1;L++)for(let D=0;D<y[L].length-1;D++)for(let G of[1,-1]){let I=[[L,D],[L+1,D],[L+1,D+1],[L,D+1]].map(([Y,et])=>[y[Y][et],F(Y,et)]),B=I.map(([Y])=>[Y[0]*G,Y[1],Y[2]]),z=(y[L][0][1]+y[L][y[L].length-1][1])/2-(N===4?.6:0),V=I.map(([Y,et])=>{let Q=et[0]*Y[0]+et[1]*(Y[1]-z)*1.5+et[2]*Y[2]*.15<0?-1:1;return[et[0]*G*Q,et[1]*Q,et[2]*Q]}),W=x(N),Z=(...Y)=>{for(let et of Y){i.p.push(...B[et]),i.n.push(...V[et]),i.u.push(0,0),i.c.push(...O);for(let Q in W)i.x[Q].push(...W[Q])}};G>0?(Z(0,2,1),Z(0,3,2)):(Z(0,1,2),Z(0,2,3))}},w=t?3:1,A=Do(c,w).map(([y,N,O,_])=>{let T=u*_,P=O-N;return(t?[[.89,0],[.955,.09],[.985,.24],[.996,.46],[1,.6],[.988,.68],[.975,.8],[.935,.9],[.86,.965],[.7,.995],[.54,1.008],[.36,1.02],[.18,1.025],[0,1.026]]:[[.9,0],[.985,.2],[1,.6],[.96,.86],[.72,.99],[0,1.02]]).map(([F,L])=>[T*F,N+P*L,y])}),b=o.cop?.2:(o.st||0)*.02+(o.open?.01:0),E=null;n?E=T0(i,o,t,x,b):m(A,b,[1,1,1]);let S=(y,N)=>{let O=y[0][1],_=y[y.length-1][1],T=Math.max(...y.map(D=>D[0])),P=D=>{let G=D[0]/T,I=(D[1]-(O+_)/2)/Math.max(.1,(_-O)/2),B=[.46*G*Math.abs(G)**.6,.34*I,N],z=Math.hypot(...B);return B.map(V=>V/z)},F=x(b),L=(...D)=>{for(let G of D){i.p.push(...G),i.n.push(...P(G)),i.u.push(0,0),i.c.push(1,1,1);for(let I in F)i.x[I].push(...F[I])}};for(let D=0;D<y.length-1;D++){let G=y[D],I=y[D+1],B=t?4:1,z=W=>[G[0]*W,G[1],G[2]],V=W=>[I[0]*W,I[1],I[2]];for(let W=-B;W<B;W++){let Z=W/B,Y=(W+1)/B;N>0?L(z(Z),z(Y),V(Y),z(Z),V(Y),V(Z)):L(z(Y),z(Z),V(Z),z(Y),V(Z),V(Y))}}};if(n||(S(A[0],-1),S(A[A.length-1],1)),o.open){let y=f[0]-h-.26,N=f[1]+h+.12,O=u*.76*(o.cage?.72:1),_=[.03,.03,.033],T=o.lea||[.05,.05,.055],P=x(1),F=y-N,L=(y+N)/2,D=p-.04;i.box(0,.24,L,O*2,.06,F+.1,0,_,P);for(let G of[-1,1])i.box(G*O,.26,L,.05,D-.24,F+.06,0,T.map(I=>I*.8),x(6)),i.box(G*O*.98,D-.05,L,.09,.06,F,0,_,P);i.box(0,.26,N,O*2,D-.22,.06,0,T.map(G=>G*.7),x(6)),i.box(0,.26,y,O*2,D-.24,.06,0,_,P),i.box(0,D-.24,y-.12,O*1.96,.22,.26,0,T.map(G=>G*.55),P);{let G=new Zt(.17,.016,t?8:5,t?22:10).rotateX(-.45).translate(u*.42,D-.02,y-.42);i.geo(G,D0,P),i.geo(new ut(.02,.03,.3,6).rotateX(1.1).translate(u*.42,D-.08,y-.28),D0,P)}for(let G of o.seats)for(let I of[-1,1]){let B=Math.min(.5,O*.86);i.geo(new Ee(.1,B-.2,4,t?12:6).rotateZ(1.5708).scale(1,.75,2.1).translate(I*O*.5,.44,G+.12),T,x(6)),i.geo(new Ee(.09,.36,4,t?12:6).scale(B/2/.09,1,.75).rotateX(-.2).translate(I*O*.5,.74,G-.16),T,x(6))}if(o.ws){let[G,I,B,z]=o.ws,V=u*.78,W=u*.62,Z=(Y,et,Q)=>{let lt=new k(...Y),ht=new k(...et).sub(lt),at=ht.length();i.geo(new ut(Q,Q,at,8).applyQuaternion(new ne().setFromUnitVectors(new k(0,1,0),ht.normalize())).translate(lt.x+ht.x*at/2,lt.y+ht.y*at/2,lt.z+ht.z*at/2),o.st===2?[.62,.63,.65]:[.03,.03,.033],P)};for(let Y of[-1,1])Z([Y*V,I,G-.12],[Y*W,z,B],.02);Z([-W,z,B],[W,z,B],.018),Z([-V,I+.02,G-.1],[V,I+.02,G-.1],.014)}}else{let y=Do(l,t===2?5:t?3:1).map(([P,F,L,D,G])=>{let I=u*D,B=u*G,z=L-F;return(t?[[0,0],[.3,.34],[.66,.68],[.94,.9],[1.06,.968],[1.17,.993]]:[[0,0],[.55,.58],[1,.95],[1.15,.99]]).map(([V,W])=>[I+(B-I)*V,F+z*W,P]).concat(t===2?[[B*.78,L+.006,P],[B*.5,L+.013,P],[B*.25,L+.017,P],[0,L+.018,P]]:[[B*.5,L+.013,P],[0,L+.018,P]]).map(V=>{if(!n)return V;let W=l[l.length-1][0],Z=l[0][0],Y=Math.max(0,1-(W-P)/1.5),et=Math.max(0,1-(P-Z)/1.3),Q=(V[0]/u)**2;return[V[0],V[1],P-.13*Y*Q+.1*et*Q]})}),N=Math.max(...l.map(P=>P[2])),O=y[0].length,_=P=>{let F=0;for(;F<l.length-2&&l[F+1][0]<P;)F++;let L=l[F],D=l[F+1],G=(P-L[0])/(D[0]-L[0]);return L[2]+(D[2]-L[2])*G>N-.085},T=t?4:3;m(y.map(P=>P.slice(0,T)),4,sr,y);for(let P=0;P<y.length-1;P++){let F=_(y[P][0][2])&&_(y[P+1][0][2])&&!(n&&P<(t===2?5:t?3:1)&&l[1][0]-l[0][0]<.1);m([y[P].slice(T-1),y[P+1].slice(T-1)],F?b:4,F?[1,1,1]:sr,y,P,T-1)}if(o.box)for(let[P,F]of[[y[0],-1],[y[y.length-1],1]])for(let L=0;L<P.length-1;L++){let D=P[L],G=P[L+1],I=[0,0,F],B=[[0,0],[0,0],[0,0],[0,0]],z=[[D[0],D[1],D[2]],[G[0],G[1],G[2]],[-G[0],G[1],G[2]],[-D[0],D[1],D[2]]];F>0?i.quad(z[0],z[1],z[2],z[3],I,B,sr,x(4)):i.quad(z[3],z[2],z[1],z[0],I,B,sr,x(4))}}let U=(y,N,O,_)=>{let T=new Ft().makeRotationZ(-_*Math.PI/2);return y.applyMatrix4(T).translate(N,h,O)},C=u-.02;if(n)for(let y of f)for(let N of[-1,1])tr(i,e?{...o,W:e}:o,t,x,y,N);else for(let y of f)for(let N of[-1,1]){let O=t?28:12,_=F=>F.map(L=>new rt(...L)),T=o.rim||[.52,.53,.55],P=[.035,.035,.038];if(i.geo(U(new Yt(_(t?[[h*.69,-.01],[h*.76,.014],[h*.88,.016],[h*.965,-.004],[h,-.04],[h,-.185],[h*.95,-.215],[h*.7,-.22]]:[[h*.69,0],[h*.95,.01],[h,-.04],[h,-.2]]).reverse(),O),N*C,y,N),O0,x(2)),t){i.geo(U(new Yt(_([[h*.6,-.14],[h*.615,-.045],[h*.665,-.012],[h*.7,.004],[h*.705,-.012]]),O),N*C,y,N),T,x(2)),i.geo(U(new Ut(h*.66,O).rotateX(-Math.PI/2).translate(0,-.142,0),N*C,y,N),[.012,.012,.014],x(1.5)),i.geo(U(new ut(h*.46,h*.46,.02,O).translate(0,-.118,0),N*C,y,N),[.3,.3,.31],x(2)),o.cal&&i.geo(U(new Lt(h*.26,.05,h*.52).translate(h*.4,-.1,0),N*C,y,N),o.cal,x(1.5)),o.white&&i.geo(U(new Yt(_([[h*.76,.017],[h*.91,.018]]).reverse(),O),N*C,y,N),[.85,.84,.8],x(2));let F=o.sp||5;for(let L=0;L<F;L++)for(let D of[-1,1]){let G=new Lt(h*.085*Math.sqrt(5/F),.034,h*.56,1,1,1),I=G.attributes.position;for(let B=0;B<I.count;B++){let z=I.getZ(B)>0;I.setX(B,I.getX(B)*(z?.85:1.25)),z?I.setY(B,I.getY(B)-.004):I.setY(B,I.getY(B)-.022)}i.geo(U(G.translate(D*h*.095,-.022,h*.37).rotateY(L*6.2832/F),N*C,y,N),T,x(2))}i.geo(U(new ut(h*.13,h*.17,.035,14).translate(0,-.026,0),N*C,y,N),T,x(2)),i.geo(U(new ut(h*.075,h*.075,.012,12).translate(0,-.005,0),N*C,y,N),P,x(2))}else{i.geo(U(new Ut(h*.7,10).rotateX(-Math.PI/2).translate(0,-.03,0),N*C,y,N),[.03,.03,.032],x(2));for(let F=0;F<5;F++)i.geo(U(new Lt(h*.2,.01,h*.6).translate(0,-.02,h*.36).rotateY(F*1.25664),N*C,y,N),T.map(L=>L*.7),x(2))}if(!o.bare){let F=h+.062,L=.36,D=t?16:8,G=x(1.5),I=[.01,.01,.012],B=N*(u-.012),z=N*(u-L);for(let W=0;W<D;W++){let Z=-.42+W/D*3.98,Y=-.42+(W+1)/D*3.98,et=(X,K)=>[K,Math.min(p-.07,h+Math.sin(X)*F),y+Math.cos(X)*F],Q=[et(Z,B),et(Y,B),et(Y,z),et(Z,z)],lt=(Z+Y)/2,ht=[0,-Math.sin(lt),-Math.cos(lt)],at=[[0,0],[0,0],[0,0],[0,0]];N>0?i.quad(Q[0],Q[3],Q[2],Q[1],ht,at,I,G):i.quad(Q[0],Q[1],Q[2],Q[3],ht,at,I,G)}let V=new Ut(F,D+6).rotateY(N*Math.PI/2).translate(z,h,y);i.geo(V,I,G)}}if(t&&s<7&&!o.open&&!o.bare){let y=x(9),N=[.035,.035,.038],O=Do(c,1).map(([L,D,G,I])=>{let B=L>d-1.6||L<-d+.9,z=u*I*.88,V=G-(B?.3:.09),W=L*.955;return[[z*.9,D+.05,W],[z,D+.12,W],[z,V,W],[z*.6,V+.01,W],[0,V+.01,W]]});m(O,9,N),[O[0],O[O.length-1]].forEach((L,D)=>{let G=D?1:-1,I=L[0][2],B=[[-L[1][0],L[1][1],I],[L[1][0],L[1][1],I],[L[2][0],L[2][1],I],[-L[2][0],L[2][1],I]],z=[[0,0],[0,0],[0,0],[0,0]];G>0?i.quad(B[0],B[1],B[2],B[3],[0,0,1],z,N,y):i.quad(B[1],B[0],B[3],B[2],[0,0,-1],z,N,y)});let T=O.filter(L=>L[0][2]>d-1.5).reduce((L,D)=>Math.min(L,D[4][1]),9),P=d-.88,F=Math.max(.36,T-.02);i.box(0,F,P,u*.62,.17,.62,0,[.2,.2,.21],y);for(let L of[-1,1])i.box(L*u*.22,F+.17,P,u*.16,.045,.52,0,[.42,.05,.04],y),i.box(L*u*.6,F,P+.14,u*.22,.12,.26,0,[.03,.03,.034],y);i.box(0,F-.12,d-.36,u*1.1,.24,.05,0,[.26,.27,.28],y);for(let L=0;L<6;L++)i.box(0,F-.1+L*.038,d-.33,u*1.05,.012,.012,0,[.1,.1,.105],y);i.box(0,.34,d-.24,u*1.5,.12,.07,0,[.3,.3,.31],y),i.box(0,.38,-d+.22,u*1.5,.12,.07,0,[.3,.3,.31],y),i.geo(new ut(.02,.02,u*1.1,6).rotateZ(1.5708).translate(0,F+.1,P+.36),[.05,.05,.055],y)}if(n&&o.mir!==0){let y=(o.mz??.55)-.04,N=(o.my||.99)-.01;for(let O of[-1,1])A0(i,o,t,x,O,u*.93-.02,N,y)}else if(o.mir!==0)for(let y of[-1,1]){let N=new Et(.115,t?10:5,t?8:4).scale(.95,.72,.62).translate(y*(u+.055),o.my||.99,o.mz??.55);i.geo(N,[1,1,1],x(.4)),t&&i.box(y*(u-.06),(o.my||.99)-.075,o.mz??.55,.16,.035,.07,0,[.02,.02,.022],x(1))}if(o.extra&&o.extra(i,x,t,o),t&&o.cabin!==0&&!o.open){let y=Math.min(1,(a-.3)/1.14)+(a>1.7?.16:0);for(let N of o.seats||[.05,-.85])for(let O of[-1,1])i.box(O*u*.42,.55,N-.18,.46,.55*y,.13,0,[.05,.045,.04],x(6)),i.box(O*u*.42,1.1*y,N-.2,.24,.16,.09,0,[.05,.045,.04],x(6));i.geo(new Et(.105,8,7).scale(.9,1.15,1).translate(u*.42,1.09*y,.02),[.45,.28,.2],x(6.3)),i.geo(new Ee(.17,.3,3,8).scale(1.1,1,.7).translate(u*.42,.76*y,.02),[.12,.14,.2],x(6.3))}if(o.bare||i.box(0,o.fl??.16,0,r*.8,.1,s*.88,0,[.012,.012,.013],x(1)),t){for(let y of[-1,1])if(!o.sign&&!o.bare&&s<6){let N=a<1.3,O=n?h-.045:.27,_=N?.045:.036,T=t===2?20:8;if(n&&R===1)continue;for(let P of N?[-.055,.055]:[0]){let F=y*u*.6+P,L=-d+(n?.045:.03);i.geo(new Yt([[_*.8,.1],[_*.8,0],[_*.9,-.006],[_,0],[_,.14]].map(D=>new rt(...D)),T).rotateX(1.5708).translate(F,O,L-.05),[.42,.42,.44],x(1)),i.geo(new Ut(_*.85,T).rotateY(Math.PI).translate(F,O,L-.01),[.008,.008,.008],x(1))}}}if(o.wing){let y=[.022,.022,.024],N=r*.84,O=t===2?10:4,_=-d+.16,T=(P,F)=>[P*.3-.05,o.wing+F*.022*Math.sin(Math.PI*Math.sqrt(P))*(F>0?1:.45)+.055*(1-P)**2];for(let P=0;P<O;P++)for(let F of[1,-1]){let L=T(P/O,F),D=T((P+1)/O,F),G=[0,F*.97,.2*F],I=[[-N/2,L[1],_+L[0]],[N/2,L[1],_+L[0]],[N/2,D[1],_+D[0]],[-N/2,D[1],_+D[0]]],B=[[0,0],[0,0],[0,0],[0,0]];F<0?i.quad(I[0],I[1],I[2],I[3],G,B,y,x(1)):i.quad(I[3],I[2],I[1],I[0],G,B,y,x(1))}for(let P of[-1,1])i.box(P*r*.2,.84,_+.12,.016,o.wing-.83,.15,0,y,x(1)),i.box(P*N/2,o.wing-.035,_+.1,.012,.072,.27,0,[1,1,1],x(.4))}if(o.scoop&&(i.box(0,.94,d-1.35,.62,.085,.72,0,[1,1,1],x(.4)),i.box(0,.955,d-.985,.52,.05,.02,0,[.01,.01,.01],x(1))),o.cop){i.box(0,a+.02,-.1,1.12,.05,.3,0,[.02,.02,.022],x(1));for(let y of[-1,1])i.box(y*.31,a+.07,-.1,.5,.12,.27,0,[.5,.5,.55],x(7));i.box(0,.42,d+.05,r*.62,.3,.1,0,[.015,.015,.016],x(1))}return o.sign&&(i.box(0,a+.03,-.15,.34,.33,1.15,0,[1,1,1],x(5)),i.box(0,a+0,-.15,.5,.04,1,0,[.02,.02,.02],x(1))),i.build()}var Ge=(o,t,e,n={})=>{let i=o/2,s=o/4.85;return{L:o,W:t,H:e,wr:n.wr||.34,wb:[i-.93,-i+1],prof:[[-i,.36,.84,.72],[-i+.05,.28,.93,.86],[-i+.25,.22,.99,.945],[-i+.7,.19,1,.99],[-i+1.5,.18,.97,1],[0,.18,.94,1],[i-1.5,.18,.935,.997],[i-.8,.19,.87,.975],[i-.3,.21,.79,.9],[i-.08,.25,.71,.78],[i,.33,.6,.62]],cab:[[-i+.55*s,.97,.995,.84,.8],[-i+1*s,.96,e-.22,.89,.74],[-i+1.45*s,.95,e-.06,.92,.7],[-i+2*s,.93,e,.93,.685],[i-2.6,.92,e,.93,.685],[i-2.15,.92,e-.07,.93,.7],[i-1.7,.915,e-.27,.92,.755],[i-1.24,.91,.935,.9,.81]],my:.985,mz:i-1.78,ly:.655,belt:.94,...n}},k0={sedan:Ge(4.85,1.86,1.44),taxi:Ge(4.95,1.88,1.5,{sign:1}),police:Ge(4.95,1.9,1.47,{cop:1}),limo:Ge(8.6,1.92,1.48,{seats:[2.1,.9,-.4,-1.7,-2.6]}),sport:{...Ge(4.55,1.98,1.2,{wr:.355}),cal:[.75,.04,.03],rim:[.44,.45,.47],prof:[[-2.27,.4,.84,.76],[-2.2,.26,.9,.9],[-1.9,.18,.945,.985],[-1.35,.14,.95,1],[-.6,.13,.86,.975],[.2,.13,.81,.965],[.9,.13,.83,.985],[1.4,.13,.82,.99],[1.8,.14,.73,.95],[2.1,.16,.62,.87],[2.27,.2,.48,.7]],cab:[[-1.95,.92,.945,.78,.72],[-1.3,.9,1.06,.83,.66],[-.75,.86,1.17,.86,.635],[-.35,.84,1.2,.87,.63],[.05,.82,1.17,.87,.645],[.5,.815,1.02,.865,.7],[1.02,.81,.83,.85,.77]],ly:.56,my:.9,mz:.6,belt:.83,wb:[1.36,-1.32],seats:[-.2]},muscle:{...Ge(4.9,1.97,1.29,{wr:.36}),cal:[.75,.55,.05],rim:[.44,.45,.47],prof:[[-2.45,.44,.86,.88],[-2.39,.32,.97,.955],[-2.1,.23,1,.99],[-1.3,.19,1,1],[-.5,.18,.95,.985],[.4,.18,.94,.985],[1.3,.18,.95,1],[2,.2,.93,.985],[2.34,.25,.89,.945],[2.45,.36,.78,.88]],cab:[[-2.05,.985,.995,.86,.8],[-1.4,.98,1.12,.88,.73],[-.85,.96,1.26,.9,.7],[-.35,.945,1.29,.9,.69],[.05,.94,1.25,.9,.705],[.42,.94,1.1,.89,.755],[.78,.94,.955,.87,.82]],ly:.7,my:1,mz:.38,belt:.95,wb:[1.5,-1.42],seats:[-.32],scoop:1},hyper:{...Ge(4.62,2.06,1.12,{wr:.35}),cal:[.75,.55,.05],rim:[.1,.1,.11],prof:[[-2.31,.42,.8,.8],[-2.24,.28,.88,.93],[-1.9,.17,.93,.995],[-1.3,.13,.92,1],[-.55,.12,.8,.955],[.3,.12,.74,.94],[1,.12,.77,.985],[1.45,.12,.76,1],[1.85,.12,.64,.96],[2.15,.13,.5,.88],[2.31,.16,.36,.72]],cab:[[-1.7,.9,.925,.62,.54],[-1,.86,1.02,.74,.56],[-.45,.8,1.1,.81,.575],[0,.77,1.12,.84,.58],[.45,.755,1.06,.85,.61],[.9,.75,.93,.85,.66],[1.4,.745,.765,.82,.74]],ly:.5,my:.86,mz:.92,belt:.77,wb:[1.42,-1.36],seats:[.1],wing:1.08},moto:{moto:1,L:2.12,W:.78,H:1.1,wr:.32},suv:{...Ge(5,2,1.82,{wr:.4}),prof:[[-2.5,.42,1.04,.84],[-2.44,.32,1.12,.93],[-2.1,.26,1.15,.99],[-1.4,.25,1.12,1],[0,.25,1.09,1],[1.2,.25,1.09,1],[1.9,.27,1.05,.98],[2.3,.31,.98,.91],[2.44,.35,.9,.84],[2.5,.42,.8,.74]],cab:[[-2.42,1.1,1.16,.9,.84],[-2.25,1.1,1.56,.92,.79],[-2.05,1.1,1.77,.935,.755],[-1.6,1.1,1.82,.94,.75],[.1,1.08,1.82,.94,.75],[.5,1.075,1.76,.94,.76],[.9,1.07,1.47,.93,.8],[1.32,1.06,1.09,.92,.85]],ly:.82,my:1.17,mz:.82,belt:1.09,wb:[1.5,-1.45],seats:[.15,-.85]},bus:{box:1,L:12.4,W:2.6,H:4.1,wr:.5,wb:[4.2,-3.4],belt:1.4,prof:[[-6.2,.45,1.35,.95],[-6.05,.35,1.4,1],[6,.35,1.4,1],[6.2,.45,1.35,.95]],cab:[[-6.15,1.4,4,.99,.95],[-6,1.4,4.1,.995,.96],[5.7,1.4,4.1,.995,.96],[6.15,1.4,4.05,.98,.93]],ly:.75,mir:0,cabin:0}},Uu={...w0(Ge,k0),...N0(Ge)},qi={...k0,...Uu};for(let[o,t,e,n]of[["sedan",0,0],["taxi",0,0],["police",0,1],["limo",3,0],["sport",5,5],["muscle",6,6],["hyper",4,4],["suv",0,3],["hatch",7,3],["lumo",1,1],["coupe",5,0],["roadster",5,2],["gt",5,4],["wedge",4,5],["orbita",1,1],["pickup",3,3,.77],["van",7,3],["regent",3,0],["magnat",3,0],["classic",2,2],["reina",2,2]])qi[o].face=t,qi[o].back=e,n&&(qi[o].ty=n);var fv=`vec3 rxDx=dFdx(vO),rxDy=dFdy(vO); { vec3 o=vO; float f=vD.x,hw=vD.y,wr=vD.z,bl=vD.w,ax=abs(o.x),K=vK; vec3 n=normalize(vN0); float px=max(length(fwidth(o)),.0008); float sd=smoothstep(.55,.75,abs(n.x)); bool big=f>5.; vec3 paint=diffuseColor.rgb; float gap=0.;
  if(K>.1&&K<.3&&(sd>.5&&abs(o.z-((vE.x+vE.y)*.5+.02))<1.12&&o.y>.30||o.y>vE.w-.12&&n.y>.4)) diffuseColor.rgb=vec3(.86,.87,.88);
  int st=K<.1?int(K*50.+.01):0; if(K<.1&&fract(K*50.+.01)>.3&&ax<hw*.76&&o.z<vE.x-wr-.26&&o.z>vE.y+wr+.12&&n.y>.25) discard;
  if(vF.z>.1&&(K<.3||K>3.5&&K<4.5)) ${R0}
  else if(K<.3){ float d1=length(vec2(o.z-vE.x,o.y-wr)),d2=length(vec2(o.z-vE.y,o.y-wr)),d=min(d1,d2); if(d<wr+.055&&ax>hw*.55&&o.y<bl) discard; 
    float lip=smoothstep(wr+.085,wr+.07,d)*step(o.y,bl); kR=.24; diffuseColor.rgb*=1.-.25*lip;
    #define LN(x) (1.-smoothstep(.0035,.0035+px,abs(x)))
    if(!big){ float s=sd*step(.30,o.y)*step(o.y,bl+.03); float dz=(vE.x+vE.y)*.5+.12; float hz=f>3.?1.35:.62; 
      gap+=s*(LN(o.z-(dz+(f>3.?.35:.12)))+LN(o.z-(vE.x-wr-.30+.10*(o.y-.5)))+(vE.w<1.3?0.:LN(o.z-(vE.y+wr+.10+.35*smoothstep(.55,.9,o.y)))))+sd*LN(o.y-.30)*step(o.z,vE.x-wr-.30)*step(vE.y+wr+.10,o.z);
      float hd=(1.-smoothstep(.0,.006+px,abs(o.y-(bl-.115))-.013))*(step(abs(o.z-(dz-.06)),.095)+(vE.w<1.3?0.:step(abs(o.z-(vE.y+wr+.36)),.095)))*sd; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55),hd*.55); gap+=hd*.0;
      gap+=step(.5,n.y)*(LN(ax-hw*.70)*step(f-1.45,o.z)*step(o.z,f-.30)+LN(o.z-(f-.30))*step(ax,hw*.70)+LN(o.z+f-.52)*step(ax,hw*.72)*step(o.z,-f+.8));
      float sill=smoothstep(.275,.265,o.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018),sill); kR=mix(kR,.75,sill); }
    diffuseColor.rgb*=1.-.82*clamp(gap,0.,1.); if(!big) diffuseColor.rgb*=mix(.42,1.,smoothstep(.18,bl*.72,o.y));
    /* front */
    float fr=smoothstep(f-.42,f-.40,o.z)*step(-.1,n.z),ly=vE.z,cx=ax/hw; 
    if(fr>.5&&o.y<ly+.16){ float g=(st==1||st==4?0.:1.)*step(cx,st==3?.56:st==2?.62:.44)*step(ly-(st==3?.34:.27),o.y)*step(o.y,ly-.03+(st==3?.10:0.)+.01*(1.-cx)); float lg=step(cx,.60)*step(o.y,.335)*step(.245,o.y); float sl=smoothstep(.35,.65,abs(fract(o.y*26.)-.5)*2.); if(g>.5){ diffuseColor.rgb=mix(vec3(.012),vec3(.24,.245,.25),sl*.75); kR=.35; float ed=max(smoothstep(.41,.42,cx),max(smoothstep(ly-.05,ly-.045,o.y),smoothstep(ly-.255,ly-.26,o.y))); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.63,.65),ed); } if(lg>.5){ diffuseColor.rgb=vec3(.012); kR=.8; }
      vec2 lp=vec2(cx-.72,(o.y-(ly+.005+.05*(cx-.6)))); float hl=step(abs(lp.x),st==4?.20:.235)*step(abs(lp.y),st==1?.026:st==4?.036:.052); if(st==2){ hl=0.; float r=length(vec2((cx-.79)*hw,o.y-ly-.005)); if(r<.118){ diffuseColor.rgb=mix(vec3(.80),vec3(.75,.76,.78),step(r,.095)); kR=.06; if(r<.095){ kR=.05; kE+=vec3(1.,.93,.80)*mix(.12,2.6,uNight)*smoothstep(.095,.02,r); } } } if(st==1&&abs(o.y-(ly+.035))<.011&&cx<.94){ diffuseColor.rgb=vec3(.9); kR=.05; kE+=vec3(.85,.95,1.)*mix(1.2,2.6,uNight); } if(st==4){ float ik=step(.26,cx)*step(cx,.84)*step(o.y,ly-.13)*step(.17,o.y); if(ik>.5){ diffuseColor.rgb=vec3(.010)+vec3(.03)*step(.8,abs(fract(o.y*22.)-.5)*2.); kR=.7; } } if(hl>.5&&!big||big&&step(abs(cx-.78),.12)*step(abs(o.y-ly),.09)>.5){ vec2 c2=vec2((fract((cx-.50)*5.2)-.5)/5.2*hw,lp.y); float r=length(c2); diffuseColor.rgb=mix(vec3(.05,.055,.06),vec3(.55,.57,.6),smoothstep(.036,.030,r)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9),smoothstep(.016,.012,r)); kR=.04; float dr=step(lp.y,-.036); kE+=vec3(1.,.95,.86)*(dr*mix(1.1,1.6,uNight)+smoothstep(.040,.010,r)*mix(.10,3.2,uNight)); } }
    /* back */
    float bk=smoothstep(f-.36,f-.34,-o.z)*step(n.z,.1); if(bk>.5){ float ty=ly+.12; float tl=step(.46,cx)*step(abs(o.y-ty-.02),big?.10:.062); float bar=step(cx,.46)*step(abs(o.y-ty-.02),st==1?.02:.010)*(big||st==2||st==3?0.:1.); if(st==2){ tl=step(length(vec2((cx-.74)*hw,o.y-ty+.02)),.085); } if(tl+bar>.5){ float c=smoothstep(.2,.8,abs(fract(cx*9.)-.5)*2.); diffuseColor.rgb=vec3(.20,.008,.008)+vec3(.1,.0,.0)*c; kR=.06; kE+=vec3(1.,.04,.025)*mix(.10,1.7,uNight)*(.55+.6*c); float rv=step(.50,cx)*step(cx,.60)*step(o.y,ty-.005); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6),rv); kE*=1.-rv; } float pl=step(ax,.155)*step(abs(o.y-(ty-.17)),.075); if(pl>.5&&!big){ vec2 q=vec2(o.x/.31+.5,(o.y-(ty-.245))/.15); float ch=step(.22,q.y)*step(q.y,.72)*step(.08,q.x)*step(q.x,.92)*step(.30,fract(q.x*7.))*step(.35,fract(sin(dot(floor(vec2(q.x*21.,q.y*8.)),vec2(12.9,78.2)))*43758.5)); diffuseColor.rgb=mix(mix(vec3(.80,.62,.42),vec3(.55,.66,.80),q.y),vec3(.04,.05,.12),ch); kR=.5; } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.015),step(o.y,.36)*step(cx,.62)*(big?0.:1.)); }
    if(st==2){ float cb=0.; float cs=sd*(1.-smoothstep(.010,.010+px,abs(o.y-(bl-.27)))); if(cb+cs>.5){ diffuseColor.rgb=vec3(.80,.81,.83); kR=.06; } }
    if(big){ /* a city bus: doors on the right, a wave in a second colour, a skirt */ vec3 c2=mix(vec3(.93,.20,.36),vec3(.98,.52,.14),smoothstep(-f,f,o.z)); if(paint.r>paint.b*1.6) c2=vec3(.10,.16,.34); float wv=o.y-(.86+.24*sin(o.z*.42+.6)); diffuseColor.rgb=mix(diffuseColor.rgb,c2,sd*smoothstep(-.01,.01+px,wv)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05),step(o.y,.47)*sd);
      /* an advert between the wheels; on the side of the doors a shorter one */ if(sd>.5&&uRxOn>.5){ bool dr=o.x<0.; float z0=dr?.48:-2.62,z1=3.42,l=z1-z0,h=.80,y0=.50; vec2 q=vec2((o.z-z0)/l,(o.y-y0)/h); if(!dr) q.x=1.-q.x; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ float k=l/h/5.92; vec2 s=k<1.?vec2(k,1.):vec2(1.,1./k),e=vec2((dr?1.:-1.)/l,1./h)*s; vec3 c=rxAd(4,(q-.5)*s+.5,rxDx.zy*e,rxDy.zy*e,0.); diffuseColor.rgb=c; kE+=c*.55*uNight; kR=.3; } }
      if(o.x<0.&&sd>.5){ float dz=min(abs(o.z-5.35),abs(o.z+.35)); float dr=step(dz,.62)*step(.44,o.y)*step(o.y,1.39); if(dr>.5){ float fr2=max(smoothstep(.55,.56,dz),max(1.-smoothstep(.02,.03,dz),1.-smoothstep(.50,.51,o.y))); diffuseColor.rgb=mix(vec3(.012,.014,.016),vec3(.10),fr2); kR=mix(.05,.5,fr2); kE+=vec3(1.,.84,.58)*.20*uNight*(1.-fr2)*smoothstep(.5,1.4,o.y); } } } }
  else if(K>3.5&&K<4.5){ float v=o.z,e=0.; diffuseColor.rgb=vec3(.010,.012,.014); kR=.03; kG=1.; float s=smoothstep(.45,.6,abs(n.x)); if(big){ /* two decks of lit windows with people behind them, painted panels between, the line on a board in front */
      float y=o.y,lo=step(1.45,y)*step(y,2.26),up=step(2.88,y)*step(y,3.66),b0=y>2.6?2.88:1.45; bool sdw=abs(n.x)>.5; float dp=(.5-abs(fract(o.z/1.5)-.5))*1.5; float w=(lo+up)*(sdw?step(.065,dp)*step(abs(o.z),f-.42):step(ax,hw*.90)*(o.z<0.?up:1.)*(y>2.6?step(.035,ax):1.));
      vec3 c2=mix(vec3(.93,.20,.36),vec3(.98,.52,.14),smoothstep(-f,f,o.z)); if(vC3.r>vC3.b*1.6) c2=vec3(.10,.16,.34); vec3 pn=mix(c2,vC3,smoothstep(-.01,.01+px,y-(2.42+.20*sin(o.z*.42+.6)))); pn*=1.-.25*(smoothstep(.10,.065,dp)*(lo+up)*(sdw?1.:0.));
      if(w<.5){ diffuseColor.rgb=pn; kR=.26; kG=0.; if(o.z>0.&&!sdw&&abs(y-2.57)<.19&&ax<.98){ vec2 q=vec2(o.x*22.,(y-2.38)*22.); float ch=floor(q.x/5.),on=step(.42,fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5))*step(1.,mod(floor(q.x),5.))*step(1.2,q.y)*step(q.y,7.2)*step(.25,fract(ch*.37+.1)); diffuseColor.rgb=vec3(.01); kR=.4; kE+=vec3(1.,.55,.08)*on*smoothstep(.48,.30,length(fract(q)-.5))*mix(1.1,2.4,uNight); } }
      else { float u=sdw?o.z:o.x*1.1+20.; float id=floor(u/.75),hs=fract(sin(id*12.9898+(y>2.6?7.7:0.)+sign(o.x)*(sdw?3.1:0.))*43758.5453); vec2 q=vec2((fract(u/.75)-.5)*.75+(hs-.5)*.16,y-b0); float man=step(.40,hs)*max(1.-smoothstep(.095,.115,length((q-vec2(0.,.42))*vec2(1.,.84))),(1.-smoothstep(.19,.21,abs(q.x)+max(0.,q.y-.18)*.9))*step(q.y,.30)); if(!sdw&&o.z>0.&&y<2.6) man=1.-smoothstep(.0,.03,length((vec2(o.x-.62,q.y-.34))*vec2(1.,.8))-.13);
        vec3 inn=mix(vec3(1.,.80,.52),vec3(.86,.92,1.),step(2.6,y)*.55)*(.34+.5*smoothstep(0.,.8,q.y)+1.1*smoothstep(.03,.0,abs(q.y-.70))); inn*=mix(1.,.10,man); kE+=inn*mix(.035,.34,uNight); } } else { float dz=(vE.x+vE.y)*.5+.12+(f>3.?.35:.12); e=s*(1.-smoothstep(.045,.045+px,abs(o.z-dz+.02))); if(f>3.) e=max(e,s*(1.-smoothstep(.04,.04+px,abs(mod(o.z+.3,1.35)-.67)))); float edge=smoothstep(vE.w-.085,vE.w-.075,o.y)*s; e=max(e,edge); e=max(e,s*(1.-smoothstep(bl+.016,bl+.022,o.y))); }
    float ps=smoothstep(.12,.30,abs(n.x))*(1.-smoothstep(.45,.6,abs(n.x)))*(big?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vC3,ps); if(ps>.5){ kR=.24; kG=0.; } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014),e); if(e>.5){ kR=.3; } }
  else if(K>.5) { diffuseColor.rgb=vC2; kR=K>5.5?.9:.42; } if(K>.3&&K<.5) kR=.24; if(K>.9&&K<1.1) kR=vC2.r>.3?.28:.8; if(K>1.4&&K<2.3) kR=vC2.r>.2?.26:.86; ${C0} }`;function B0(o){let t=o.attributes,e=t.position.count,n=new Int16Array(e*4),i=new Uint8Array(e*4),s=t.normal.array,r=t.color.array;for(let c=0;c<e;c++){for(let l=0;l<3;l++)n[c*4+l]=Math.round(Zs(s[c*3+l],-1,1)*32767),i[c*4+l]=Math.round(Zs(r[c*3+l],0,1)*255);i[c*4+3]=255}let a={};for(let c of["aD","aE","aF"])t[c]&&(a[c]=[...t[c].array.slice(0,4)]);return{A:{position:[t.position.array,3],normal:[n,4,1],color:[i,4,1],aK:[t.aK.array,1]},ix:o.index?o.index.array:null,all:a}}console.warn=()=>{};var Oo=new Map,Du=o=>{let t=Oo.get(o);return t===void 0&&(t=bi.toHalfFloat(o),Oo.size<5e3&&Oo.set(o,t)),t},rr=[],vn=o=>(rr.includes(o.buffer)||rr.push(o.buffer),o),Ou=o=>{let t=Js(o.geometry),e={},n=/^(conc|metal|dark)$/.test(o.material.name);if(!t.attributes.position.count)return null;t.boundingSphere||t.computeBoundingSphere();for(let r in t.attributes){if(r==="uv"&&n)continue;let a=t.attributes[r];if(r==="normal"){let c=a.count,l=new Int8Array(c*4),f=a.array;for(let h=0;h<c;h++)l[h*4]=f[h*3]*127,l[h*4+1]=f[h*3+1]*127,l[h*4+2]=f[h*3+2]*127;e[r]=[vn(l),4,!0]}else if(r==="color"||r==="aS"||r==="aF"){let c=a.array,l=new Uint16Array(c.length);for(let f=0;f<c.length;f++)l[f]=Du(c[f]);e[r]=[vn(l),a.itemSize,!1,1]}else e[r]=[vn(a.array),a.itemSize,!1]}let i={mat:o.material.name,A:e,ix:t.index?vn(t.index.array):null,cast:o.castShadow,rec:o.receiveShadow,ro:o.renderOrder,small:!!o.userData.small,kd:o.userData.kd,sp:t.boundingSphere};o.isInstancedMesh&&(o.computeBoundingSphere(),i.im=vn(o.instanceMatrix.array),i.n=o.count,i.sp2=o.boundingSphere);let s=r=>({x:r.center.x,y:r.center.y,z:r.center.z,r:r.radius});return i.sp=s(i.sp),i.sp2&&(i.sp2=s(i.sp2)),i},H0=(o,t=56e4)=>{let e=o.ix?o.ix.byteLength:0;for(let g in o.A)e+=o.A[g][0].byteLength;if(o.im||e<=t)return[o];let n=o.A.position[0],i=(o.ix?o.ix.length:n.length/3)/3,s=g=>o.ix?o.ix[g]:g;if(i<200)return[o];let r=1e9,a=-1e9,c=1e9,l=-1e9,f=new Float32Array(i),h=new Float32Array(i);for(let g=0;g<i;g++){let v=s(g*3)*3,R=s(g*3+1)*3,M=s(g*3+2)*3,x=(n[v]+n[R]+n[M])/3,m=(n[v+2]+n[R+2]+n[M+2])/3;f[g]=x,h[g]=m,r=Math.min(r,x),a=Math.max(a,x),c=Math.min(c,m),l=Math.max(l,m)}let u=a-r>l-c?f:h,d=u.slice().sort()[i>>1],p=[];for(let g of[0,1]){let v=new Map,R=[],M=[];for(let S=0;S<i;S++)if(u[S]<d!=!!g)for(let U=0;U<3;U++){let C=s(S*3+U),y=v.get(C);y===void 0&&(y=R.length,v.set(C,y),R.push(C)),M.push(y)}if(!M.length)return[o];let x={};for(let S in o.A){let[U,C,...y]=o.A[S],N=U.length/(n.length/3),O=new U.constructor(R.length*N);for(let _=0;_<R.length;_++)for(let T=0;T<N;T++)O[_*N+T]=U[R[_]*N+T];x[S]=[vn(O),C,...y]}let m=x.position[0],w=[1e9,1e9,1e9],A=[-1e9,-1e9,-1e9];for(let S=0;S<m.length;S++)w[S%3]=Math.min(w[S%3],m[S]),A[S%3]=Math.max(A[S%3],m[S]);let b=w.map((S,U)=>(S+A[U])/2),E=0;for(let S=0;S<m.length;S+=3)E=Math.max(E,Math.hypot(m[S]-b[0],m[S+1]-b[1],m[S+2]-b[2]));p.push(...H0({...o,A:x,ix:vn(R.length<65536?new Uint16Array(M):new Uint32Array(M)),sp:{x:b[0],y:b[1],z:b[2],r:E}},t))}return p};onmessage=async({data:{id:o,base:t,low:e,car:n}})=>{if(n){try{let i=B0(Js(z0(qi[n],2))),s=Object.values(i.A).map(r=>r[0].buffer);i.ix&&s.push(i.ix.buffer),postMessage({car:n,g:i},s)}catch{postMessage({car:n,g:null})}return}try{rr.length=0;let[i,s,r,a]=await Promise.all([fetch(t+"block.json").then(v=>{if(!v.ok)throw new Error("block "+o);return v.json()}),fetch(t+"../net.json").then(v=>v.json()),fetch(t+"walk.png").then(v=>v.blob()).then(v=>createImageBitmap(v)),fetch(t+"mini.webp").then(v=>v.blob()).then(v=>createImageBitmap(v))]),c=new OffscreenCanvas(r.width,r.height).getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let l=c.getImageData(0,0,r.width,r.height).data,f=vn(new Uint8Array(r.width*r.height));for(let v=0;v<f.length;v++){let R=l[v*4];f[v]=R>220?4:R>150?3:R>90?2:R>30?1:0}i.seg=s;let h=[],u={add:(...v)=>h.push(...v)},d=h0({}),p=f0(u,i,d,{},e,1);p0(u,i,[],d,e,1),_0(o,u,d,i);let g=h.filter(v=>v.isMesh&&v.material.name!=="signal").map(Ou).filter(Boolean).flatMap(v=>H0(v));if(g.some(v=>!v.mat))throw new Error("material without a name");postMessage({id:o,meshes:g,heads:p.heads,walk:{g:f,W:r.width,H:r.height},mini:a,D:{b:i.b,deck:i.deck,stairs:i.stairs,lifts:i.lifts,trees:i.trees.concat(i.palms||[]),pn:i.pn,pe:i.pe,bush:i.bush,lou:i.lou,HB:i.HB,piers:i.piers,masts:p.masts}},[...rr,a])}catch(i){postMessage({id:o,err:String(i.message||i)})}};})();
