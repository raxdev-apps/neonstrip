(()=>{var ea=1;var na=3,Ls=0,Xr=1,yn=2;var ia=1;var sa=100;var ra=204,oa=205;var Sr=0,Er=1,Tr=2,is=3,Ar=4,Rr=5,Cr=6,Pr=7,Yr=0,aa=1,la=2;var Kr=1,Zr=2,Jr=3,$r=4,Qr=5,jr=6,to=7;var eo=300,ca=301,no=302;var ha=306,ss=1e3,si=1001,Ir=1002,Lr=1003;var Ns=1006;var fa=1008;var Fs=1009;var Wn=1015;var qn=1023;var ua=1028;var ci=2300,rs=2301,ts=2302,Nr=2303,Fr=2400,Dr=2401,Ur=2402;var da=0;var Ds="",_e="srgb",Or="srgb-linear",zr="linear",es="srgb";var ns=7680;var pa=519;var ma=35044;var ri=2e3,Br=2001;function _0(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function b0(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function kr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var Po={},os=null;function ga(o){let t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function qt(...o){o=ga(o);let t="THREE."+o.shift();if(os)os("warn",t,...o);else{let e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function kt(...o){o=ga(o);let t="THREE."+o.shift();if(os)os("error",t,...o);else{let e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function zn(...o){let t=o.join(" ");t in Po||(Po[t]=!0,qt(...o))}var M0={[Sr]:Er,[Tr]:Cr,[Ar]:Pr,[is]:Rr,[Er]:Sr,[Cr]:Tr,[Pr]:Ar,[Rr]:is},tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nu=Math.PI/180,w0=180/Math.PI;function _i(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(re[o&255]+re[o>>8&255]+re[o>>16&255]+re[o>>24&255]+"-"+re[t&255]+re[t>>8&255]+"-"+re[t>>16&15|64]+re[t>>24&255]+"-"+re[e&63|128]+re[e>>8&255]+"-"+re[e>>16&255]+re[e>>24&255]+re[n&255]+re[n>>8&255]+re[n>>16&255]+re[n>>24&255]).toLowerCase()}function bt(o,t,e){return Math.max(t,Math.min(e,o))}function S0(o,t){return(o%t+t)%t}function tr(o,t,e){return(1-e)*o+e*t}function $n(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function de(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var oo=class oo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=bt(this.x,t.x,e.x),this.y=bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=bt(this.x,t,e),this.y=bt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oo.prototype.isVector2=!0;var ot=oo,Zt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,c){let a=n[i+0],l=n[i+1],f=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],x=s[r+3];if(h!==x||a!==u||l!==d||f!==p){let b=a*u+l*d+f*p+h*x;b<0&&(u=-u,d=-d,p=-p,x=-x,b=-b);let N=1-c;if(b<.9995){let _=Math.acos(b),g=Math.sin(_);N=Math.sin(N*_)/g,c=Math.sin(c*_)/g,a=a*N+u*c,l=l*N+d*c,f=f*N+p*c,h=h*N+x*c}else{a=a*N+u*c,l=l*N+d*c,f=f*N+p*c,h=h*N+x*c;let _=1/Math.sqrt(a*a+l*l+f*f+h*h);a*=_,l*=_,f*=_,h*=_}}t[e]=a,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let c=n[i],a=n[i+1],l=n[i+2],f=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return t[e]=c*p+f*h+a*d-l*u,t[e+1]=a*p+f*u+l*h-c*d,t[e+2]=l*p+f*d+c*u-a*h,t[e+3]=f*p-c*h-a*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,c=Math.cos,a=Math.sin,l=c(n/2),f=c(i/2),h=c(s/2),u=a(n/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"YZX":this._x=u*f*h+l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h-u*d*p;break;case"XZY":this._x=u*f*h-l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h+u*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],c=e[5],a=e[9],l=e[2],f=e[6],h=e[10],u=n+c+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>c&&n>h){let d=2*Math.sqrt(1+n-c-h);this._w=(f-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(c>h){let d=2*Math.sqrt(1+c-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+f)/d}else{let d=2*Math.sqrt(1+h-n-c);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,c=e._x,a=e._y,l=e._z,f=e._w;return this._x=n*f+r*c+i*l-s*a,this._y=i*f+r*a+s*c-n*l,this._z=s*f+r*l+n*a-i*c,this._w=r*f-n*c-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,c=this.dot(t);c<0&&(n=-n,i=-i,s=-s,r=-r,c=-c);let a=1-e;if(c<.9995){let l=Math.acos(c),f=Math.sin(l);a=Math.sin(a*l)/f,e=Math.sin(e*l)/f,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ao=class ao{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Io.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Io.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,c=t.z,a=t.w,l=2*(r*i-c*n),f=2*(c*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-c*f,this.y=n+a*f+c*l-s*h,this.z=i+a*h+s*f-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=bt(this.x,t.x,e.x),this.y=bt(this.y,t.y,e.y),this.z=bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=bt(this.x,t,e),this.y=bt(this.y,t,e),this.z=bt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,c=e.y,a=e.z;return this.x=i*a-s*c,this.y=s*r-n*a,this.z=n*c-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return er.copy(this).projectOnVector(t),this.sub(er)}reflect(t){return this.sub(er.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ao.prototype.isVector3=!0;var B=ao,er=new B,Io=new Zt,lo=class lo{constructor(t,e,n,i,s,r,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,c,a,l)}set(t,e,n,i,s,r,c,a,l){let f=this.elements;return f[0]=t,f[1]=i,f[2]=c,f[3]=e,f[4]=s,f[5]=a,f[6]=n,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],c=n[3],a=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],x=i[0],b=i[3],N=i[6],_=i[1],g=i[4],m=i[7],E=i[2],T=i[5],w=i[8];return s[0]=r*x+c*_+a*E,s[3]=r*b+c*g+a*T,s[6]=r*N+c*m+a*w,s[1]=l*x+f*_+h*E,s[4]=l*b+f*g+h*T,s[7]=l*N+f*m+h*w,s[2]=u*x+d*_+p*E,s[5]=u*b+d*g+p*T,s[8]=u*N+d*m+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],c=t[5],a=t[6],l=t[7],f=t[8];return e*r*f-e*c*l-n*s*f+n*c*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],c=t[5],a=t[6],l=t[7],f=t[8],h=f*r-c*l,u=c*a-f*s,d=l*s-r*a,p=e*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(i*l-f*n)*x,t[2]=(c*n-i*r)*x,t[3]=u*x,t[4]=(f*e-i*a)*x,t[5]=(i*s-c*e)*x,t[6]=d*x,t[7]=(n*a-l*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*c)+r+t,-i*l,i*a,-i*(-l*r+a*c)+c+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nr.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nr.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lo.prototype.isMatrix3=!0;var vt=lo,nr=new vt,Lo=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),No=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let o={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===es&&(i.r=Xe(i.r),i.g=Xe(i.g),i.b=Xe(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===es&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ds?zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return zn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return zn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Or]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Lo,fromXYZ:No,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:es,toXYZ:Lo,fromXYZ:No,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),o}var Ee=E0();function Xe(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Bn(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Tn,as=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tn===void 0&&(Tn=kr("canvas")),Tn.width=t.width,Tn.height=t.height;let i=Tn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Tn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Xe(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xe(e[n]/255)*255):e[n]=Xe(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T0=0,ls=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,c=i.length;r<c;r++)i[r].isDataTexture?s.push(ir(i[r].image)):s.push(ir(i[r]))}else s=ir(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ir(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?as.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var A0=0,sr=new B,gn=class o extends tn{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=si,i=si,s=Ns,r=fa,c=qn,a=Fs,l=o.DEFAULT_ANISOTROPY,f=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=_i(),this.name="",this.source=new ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Ir:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Ir:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=eo;gn.DEFAULT_ANISOTROPY=1;var co=class co{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=t.elements,l=a[0],f=a[4],h=a[8],u=a[1],d=a[5],p=a[9],x=a[2],b=a[6],N=a[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(p-b)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(p+b)<.1&&Math.abs(l+d+N-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,m=(d+1)/2,E=(N+1)/2,T=(f+u)/4,w=(h+x)/4,S=(p+b)/4;return g>m&&g>E?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=T/n,s=w/n):m>E?m<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(m),n=T/i,s=S/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=w/s,i=S/s),this.set(n,i,s,e),this}let _=Math.sqrt((b-p)*(b-p)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(b-p)/_,this.y=(h-x)/_,this.z=(u-f)/_,this.w=Math.acos((l+d+N-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=bt(this.x,t.x,e.x),this.y=bt(this.y,t.y,e.y),this.z=bt(this.z,t.z,e.z),this.w=bt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=bt(this.x,t,e),this.y=bt(this.y,t,e),this.z=bt(this.z,t,e),this.w=bt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};co.prototype.isVector4=!0;var Te=co;var Is=class Is{constructor(t,e,n,i,s,r,c,a,l,f,h,u,d,p,x,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,c,a,l,f,h,u,d,p,x,b)}set(t,e,n,i,s,r,c,a,l,f,h,u,d,p,x,b){let N=this.elements;return N[0]=t,N[4]=e,N[8]=n,N[12]=i,N[1]=s,N[5]=r,N[9]=c,N[13]=a,N[2]=l,N[6]=f,N[10]=h,N[14]=u,N[3]=d,N[7]=p,N[11]=x,N[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Is().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/An.setFromMatrixColumn(t,0).length(),s=1/An.setFromMatrixColumn(t,1).length(),r=1/An.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),c=Math.sin(n),a=Math.cos(i),l=Math.sin(i),f=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*f,d=r*h,p=c*f,x=c*h;e[0]=a*f,e[4]=-a*h,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-c*a,e[2]=x-u*l,e[6]=p+d*l,e[10]=r*a}else if(t.order==="YXZ"){let u=a*f,d=a*h,p=l*f,x=l*h;e[0]=u+x*c,e[4]=p*c-d,e[8]=r*l,e[1]=r*h,e[5]=r*f,e[9]=-c,e[2]=d*c-p,e[6]=x+u*c,e[10]=r*a}else if(t.order==="ZXY"){let u=a*f,d=a*h,p=l*f,x=l*h;e[0]=u-x*c,e[4]=-r*h,e[8]=p+d*c,e[1]=d+p*c,e[5]=r*f,e[9]=x-u*c,e[2]=-r*l,e[6]=c,e[10]=r*a}else if(t.order==="ZYX"){let u=r*f,d=r*h,p=c*f,x=c*h;e[0]=a*f,e[4]=p*l-d,e[8]=u*l+x,e[1]=a*h,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=c*a,e[10]=r*a}else if(t.order==="YZX"){let u=r*a,d=r*l,p=c*a,x=c*l;e[0]=a*f,e[4]=x-u*h,e[8]=p*h+d,e[1]=h,e[5]=r*f,e[9]=-c*f,e[2]=-l*f,e[6]=d*h+p,e[10]=u-x*h}else if(t.order==="XZY"){let u=r*a,d=r*l,p=c*a,x=c*l;e[0]=a*f,e[4]=-h,e[8]=l*f,e[1]=u*h+x,e[5]=r*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=c*f,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,C0)}lookAt(t,e,n){let i=this.elements;return ve.subVectors(t,e),ve.lengthSq()===0&&(ve.z=1),ve.normalize(),Ze.crossVectors(n,ve),Ze.lengthSq()===0&&(Math.abs(n.z)===1?ve.x+=1e-4:ve.z+=1e-4,ve.normalize(),Ze.crossVectors(n,ve)),Ze.normalize(),Di.crossVectors(ve,Ze),i[0]=Ze.x,i[4]=Di.x,i[8]=ve.x,i[1]=Ze.y,i[5]=Di.y,i[9]=ve.y,i[2]=Ze.z,i[6]=Di.z,i[10]=ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],c=n[4],a=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],x=n[6],b=n[10],N=n[14],_=n[3],g=n[7],m=n[11],E=n[15],T=i[0],w=i[4],S=i[8],A=i[12],z=i[1],P=i[5],y=i[9],F=i[13],I=i[2],v=i[6],M=i[10],R=i[14],D=i[3],L=i[7],U=i[11],V=i[15];return s[0]=r*T+c*z+a*I+l*D,s[4]=r*w+c*P+a*v+l*L,s[8]=r*S+c*y+a*M+l*U,s[12]=r*A+c*F+a*R+l*V,s[1]=f*T+h*z+u*I+d*D,s[5]=f*w+h*P+u*v+d*L,s[9]=f*S+h*y+u*M+d*U,s[13]=f*A+h*F+u*R+d*V,s[2]=p*T+x*z+b*I+N*D,s[6]=p*w+x*P+b*v+N*L,s[10]=p*S+x*y+b*M+N*U,s[14]=p*A+x*F+b*R+N*V,s[3]=_*T+g*z+m*I+E*D,s[7]=_*w+g*P+m*v+E*L,s[11]=_*S+g*y+m*M+E*U,s[15]=_*A+g*F+m*R+E*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],c=t[5],a=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],x=t[7],b=t[11],N=t[15],_=a*d-l*u,g=c*d-l*h,m=c*u-a*h,E=r*d-l*f,T=r*u-a*f,w=r*h-c*f;return e*(x*_-b*g+N*m)-n*(p*_-b*E+N*T)+i*(p*g-x*E+N*w)-s*(p*m-x*T+b*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],c=t[9],a=t[2],l=t[6],f=t[10];return e*(r*f-c*l)-n*(s*f-c*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],c=t[5],a=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],x=t[13],b=t[14],N=t[15],_=e*c-n*r,g=e*a-i*r,m=e*l-s*r,E=n*a-i*c,T=n*l-s*c,w=i*l-s*a,S=f*x-h*p,A=f*b-u*p,z=f*N-d*p,P=h*b-u*x,y=h*N-d*x,F=u*N-d*b,I=_*F-g*y+m*P+E*z-T*A+w*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/I;return t[0]=(c*F-a*y+l*P)*v,t[1]=(i*y-n*F-s*P)*v,t[2]=(x*w-b*T+N*E)*v,t[3]=(u*T-h*w-d*E)*v,t[4]=(a*z-r*F-l*A)*v,t[5]=(e*F-i*z+s*A)*v,t[6]=(b*m-p*w-N*g)*v,t[7]=(f*w-u*m+d*g)*v,t[8]=(r*y-c*z+l*S)*v,t[9]=(n*z-e*y-s*S)*v,t[10]=(p*T-x*m+N*_)*v,t[11]=(h*m-f*T-d*_)*v,t[12]=(c*A-r*P-a*S)*v,t[13]=(e*P-n*A+i*S)*v,t[14]=(x*g-p*E-b*_)*v,t[15]=(f*E-h*g+u*_)*v,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,c=t.y,a=t.z,l=s*r,f=s*c;return this.set(l*r+n,l*c-i*a,l*a+i*c,0,l*c+i*a,f*c+n,f*a-i*r,0,l*a-i*c,f*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,c=e._z,a=e._w,l=s+s,f=r+r,h=c+c,u=s*l,d=s*f,p=s*h,x=r*f,b=r*h,N=c*h,_=a*l,g=a*f,m=a*h,E=n.x,T=n.y,w=n.z;return i[0]=(1-(x+N))*E,i[1]=(d+m)*E,i[2]=(p-g)*E,i[3]=0,i[4]=(d-m)*T,i[5]=(1-(u+N))*T,i[6]=(b+_)*T,i[7]=0,i[8]=(p+g)*w,i[9]=(b-_)*w,i[10]=(1-(u+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=An.set(i[0],i[1],i[2]).length(),c=An.set(i[4],i[5],i[6]).length(),a=An.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Pe.copy(this);let l=1/r,f=1/c,h=1/a;return Pe.elements[0]*=l,Pe.elements[1]*=l,Pe.elements[2]*=l,Pe.elements[4]*=f,Pe.elements[5]*=f,Pe.elements[6]*=f,Pe.elements[8]*=h,Pe.elements[9]*=h,Pe.elements[10]*=h,e.setFromRotationMatrix(Pe),n.x=r,n.y=c,n.z=a,this}makePerspective(t,e,n,i,s,r,c=ri,a=!1){let l=this.elements,f=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(a)p=s/(r-s),x=r*s/(r-s);else if(c===ri)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(c===Br)p=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,c=ri,a=!1){let l=this.elements,f=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(a)p=1/(r-s),x=r/(r-s);else if(c===ri)p=-2/(r-s),x=-(r+s)/(r-s);else if(c===Br)p=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Is.prototype.isMatrix4=!0;var Nt=Is,An=new B,Pe=new Nt,R0=new B(0,0,0),C0=new B(1,1,1),Ze=new B,Di=new B,ve=new B,Fo=new Nt,Do=new Zt,Ye=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],c=i[8],a=i[1],l=i[5],f=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Do.setFromEuler(this),this.setFromQuaternion(Do,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,Uo=new B,Rn=new Zt,ke=new Nt,Ui=new B,Qn=new B,I0=new B,L0=new Zt,Oo=new B(1,0,0),zo=new B(0,1,0),Bo=new B(0,0,1),ko={type:"added"},N0={type:"removed"},Cn={type:"childadded",child:null},rr={type:"childremoved",child:null},en=class o extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new B,e=new Ye,n=new Zt,i=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new vt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.multiply(Rn),this}rotateOnWorldAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.premultiply(Rn),this}rotateX(t){return this.rotateOnAxis(Oo,t)}rotateY(t){return this.rotateOnAxis(zo,t)}rotateZ(t){return this.rotateOnAxis(Bo,t)}translateOnAxis(t,e){return Uo.copy(t).applyQuaternion(this.quaternion),this.position.add(Uo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oo,t)}translateY(t){return this.translateOnAxis(zo,t)}translateZ(t){return this.translateOnAxis(Bo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ke.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ui.copy(t):Ui.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ke.lookAt(Qn,Ui,this.up):ke.lookAt(Ui,Qn,this.up),this.quaternion.setFromRotationMatrix(ke),i&&(ke.extractRotation(i.matrixWorld),Rn.setFromRotationMatrix(ke),this.quaternion.premultiply(Rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ko),Cn.child=t,this.dispatchEvent(Cn),Cn.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),rr.child=t,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ke.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ke.multiply(t.parent.matrixWorld)),t.applyMatrix4(ke),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ko),Cn.child=t,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,f=a.length;l<f;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(t.materials,this.material[a]));i.material=c}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];i.animations.push(s(t.animations,a))}}if(e){let c=r(t.geometries),a=r(t.materials),l=r(t.textures),f=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(c){let a=[];for(let l in c){let f=c[l];delete f.metadata,a.push(f)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new B(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Je={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function or(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ee.workingColorSpace){if(t=S0(t,1),e=bt(e,0,1),n=bt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=or(r,s,t+1/3),this.g=or(r,s,t),this.b=or(r,s,t-1/3)}return Ee.colorSpaceToWorking(this,i),this}setStyle(t,e=_e){function n(s){s!==void 0&&parseFloat(s)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],c=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=xa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xe(t.r),this.g=Xe(t.g),this.b=Xe(t.b),this}copyLinearToSRGB(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return Ee.workingToColorSpace(oe.copy(this),t),Math.round(bt(oe.r*255,0,255))*65536+Math.round(bt(oe.g*255,0,255))*256+Math.round(bt(oe.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(oe.copy(this),e);let n=oe.r,i=oe.g,s=oe.b,r=Math.max(n,i,s),c=Math.min(n,i,s),a,l,f=(c+r)/2;if(c===r)a=0,l=0;else{let h=r-c;switch(l=f<=.5?h/(r+c):h/(2-r-c),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(oe.copy(this),e),t.r=oe.r,t.g=oe.g,t.b=oe.b,t}getStyle(t=_e){Ee.workingToColorSpace(oe.copy(this),t);let e=oe.r,n=oe.g,i=oe.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Je),this.setHSL(Je.h+t,Je.s+e,Je.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Je),t.getHSL(Oi);let n=tr(Je.h,Oi.h,e),i=tr(Je.s,Oi.s,e),s=tr(Je.l,Oi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oe=new Tt;Tt.NAMES=xa;var Ie=new B,He=new B,ar=new B,Ge=new B,Pn=new B,In=new B,Ho=new B,lr=new B,cr=new B,hr=new B,fr=new Te,ur=new Te,dr=new Te,je=class o{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ie.subVectors(t,e),i.cross(Ie);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ie.subVectors(i,e),He.subVectors(n,e),ar.subVectors(t,e);let r=Ie.dot(Ie),c=Ie.dot(He),a=Ie.dot(ar),l=He.dot(He),f=He.dot(ar),h=r*l-c*c;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-c*f)*u,p=(r*f-c*a)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ge)===null?!1:Ge.x>=0&&Ge.y>=0&&Ge.x+Ge.y<=1}static getInterpolation(t,e,n,i,s,r,c,a){return this.getBarycoord(t,e,n,i,Ge)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Ge.x),a.addScaledVector(r,Ge.y),a.addScaledVector(c,Ge.z),a)}static getInterpolatedAttribute(t,e,n,i,s,r){return fr.setScalar(0),ur.setScalar(0),dr.setScalar(0),fr.fromBufferAttribute(t,e),ur.fromBufferAttribute(t,n),dr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(fr,s.x),r.addScaledVector(ur,s.y),r.addScaledVector(dr,s.z),r}static isFrontFacing(t,e,n,i){return Ie.subVectors(n,e),He.subVectors(t,e),Ie.cross(He).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ie.subVectors(this.c,this.b),He.subVectors(this.a,this.b),Ie.cross(He).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,c;Pn.subVectors(i,n),In.subVectors(s,n),lr.subVectors(t,n);let a=Pn.dot(lr),l=In.dot(lr);if(a<=0&&l<=0)return e.copy(n);cr.subVectors(t,i);let f=Pn.dot(cr),h=In.dot(cr);if(f>=0&&h<=f)return e.copy(i);let u=a*h-f*l;if(u<=0&&a>=0&&f<=0)return r=a/(a-f),e.copy(n).addScaledVector(Pn,r);hr.subVectors(t,s);let d=Pn.dot(hr),p=In.dot(hr);if(p>=0&&d<=p)return e.copy(s);let x=d*l-a*p;if(x<=0&&l>=0&&p<=0)return c=l/(l-p),e.copy(n).addScaledVector(In,c);let b=f*p-d*h;if(b<=0&&h-f>=0&&d-p>=0)return Ho.subVectors(s,i),c=(h-f)/(h-f+(d-p)),e.copy(i).addScaledVector(Ho,c);let N=1/(b+x+u);return r=x*N,c=u*N,e.copy(n).addScaledVector(Pn,r).addScaledVector(In,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},De=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Le.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Le.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Le.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,c=s.count;r<c;r++)t.isMesh===!0?t.getVertexPosition(r,Le):Le.fromBufferAttribute(s,r),Le.applyMatrix4(t.matrixWorld),this.expandByPoint(Le);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zi.copy(n.boundingBox)),zi.applyMatrix4(t.matrixWorld),this.union(zi)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Le),Le.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jn),Bi.subVectors(this.max,jn),Ln.subVectors(t.a,jn),Nn.subVectors(t.b,jn),Fn.subVectors(t.c,jn),$e.subVectors(Nn,Ln),Qe.subVectors(Fn,Nn),dn.subVectors(Ln,Fn);let e=[0,-$e.z,$e.y,0,-Qe.z,Qe.y,0,-dn.z,dn.y,$e.z,0,-$e.x,Qe.z,0,-Qe.x,dn.z,0,-dn.x,-$e.y,$e.x,0,-Qe.y,Qe.x,0,-dn.y,dn.x,0];return!pr(e,Ln,Nn,Fn,Bi)||(e=[1,0,0,0,1,0,0,0,1],!pr(e,Ln,Nn,Fn,Bi))?!1:(ki.crossVectors($e,Qe),e=[ki.x,ki.y,ki.z],pr(e,Ln,Nn,Fn,Bi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Le).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Le).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ve[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ve[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ve[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ve[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ve[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ve[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ve[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ve[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ve),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ve=[new B,new B,new B,new B,new B,new B,new B,new B],Le=new B,zi=new De,Ln=new B,Nn=new B,Fn=new B,$e=new B,Qe=new B,dn=new B,jn=new B,Bi=new B,ki=new B,pn=new B;function pr(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){pn.fromArray(o,s);let c=i.x*Math.abs(pn.x)+i.y*Math.abs(pn.y)+i.z*Math.abs(pn.z),a=t.dot(pn),l=e.dot(pn),f=n.dot(pn);if(Math.max(-Math.max(a,l,f),Math.min(a,l,f))>c)return!1}return!0}var qe=F0();function F0(){let o=new ArrayBuffer(4),t=new Float32Array(o),e=new Uint32Array(o),n=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,i[a]=24,i[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,i[a]=-l-1,i[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,i[a]=13,i[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,i[a]=24,i[a|256]=24):(n[a]=31744,n[a|256]=64512,i[a]=13,i[a|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,s[a]=l|f}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)r[a]=a<<23;r[31]=1199570944,r[32]=2147483648;for(let a=33;a<63;++a)r[a]=2147483648+(a-32<<23);r[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:c}}function D0(o){Math.abs(o)>65504&&qt("DataUtils.toHalfFloat(): Value out of range."),o=bt(o,-65504,65504),qe.floatView[0]=o;let t=qe.uint32View[0],e=t>>23&511;return qe.baseTable[e]+((t&8388607)>>qe.shiftTable[e])}function U0(o){let t=o>>10;return qe.uint32View[0]=qe.mantissaTable[qe.offsetTable[t]+(o&1023)]+qe.exponentTable[t],qe.floatView[0]}var hi=class{static toHalfFloat(t){return D0(t)}static fromHalfFloat(t){return U0(t)}},Xt=new B,Hi=new ot,O0=0,Qt=class extends tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hi.fromBufferAttribute(this,e),Hi.applyMatrix3(t),this.setXY(e,Hi.x,Hi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xt.fromBufferAttribute(this,e),Xt.applyMatrix3(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xt.fromBufferAttribute(this,e),Xt.applyMatrix4(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xt.fromBufferAttribute(this,e),Xt.applyNormalMatrix(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xt.fromBufferAttribute(this,e),Xt.transformDirection(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var hs=class extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fs=class extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var gt=class extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},z0=new De,ti=new B,mr=new B,xn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):z0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ti.subVectors(t,this.center);let e=ti.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ti,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ti.copy(t.center).add(mr)),this.expandByPoint(ti.copy(t.center).sub(mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},B0=0,Se=new Nt,gr=new en,Dn=new B,ye=new De,ei=new De,$t=new B,Ut=class o extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_0(t)?fs:hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Se.makeRotationFromQuaternion(t),this.applyMatrix4(Se),this}rotateX(t){return Se.makeRotationX(t),this.applyMatrix4(Se),this}rotateY(t){return Se.makeRotationY(t),this.applyMatrix4(Se),this}rotateZ(t){return Se.makeRotationZ(t),this.applyMatrix4(Se),this}translate(t,e,n){return Se.makeTranslation(t,e,n),this.applyMatrix4(Se),this}scale(t,e,n){return Se.makeScale(t,e,n),this.applyMatrix4(Se),this}lookAt(t){return gr.lookAt(t),gr.updateMatrix(),this.applyMatrix4(gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dn).negate(),this.translate(Dn.x,Dn.y,Dn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new De);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ye.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,ye.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,ye.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(ye.min),this.boundingBox.expandByPoint(ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(ye.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let c=e[s];ei.setFromBufferAttribute(c),this.morphTargetsRelative?($t.addVectors(ye.min,ei.min),ye.expandByPoint($t),$t.addVectors(ye.max,ei.max),ye.expandByPoint($t)):(ye.expandByPoint(ei.min),ye.expandByPoint(ei.max))}ye.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)$t.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared($t));if(e)for(let s=0,r=e.length;s<r;s++){let c=e[s],a=this.morphTargetsRelative;for(let l=0,f=c.count;l<f;l++)$t.fromBufferAttribute(c,l),a&&(Dn.fromBufferAttribute(t,l),$t.add(Dn)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let c=[],a=[];for(let S=0;S<n.count;S++)c[S]=new B,a[S]=new B;let l=new B,f=new B,h=new B,u=new ot,d=new ot,p=new ot,x=new B,b=new B;function N(S,A,z){l.fromBufferAttribute(n,S),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,z),u.fromBufferAttribute(s,S),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,z),f.sub(l),h.sub(l),d.sub(u),p.sub(u);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),b.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(P),c[S].add(x),c[A].add(x),c[z].add(x),a[S].add(b),a[A].add(b),a[z].add(b))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let S=0,A=_.length;S<A;++S){let z=_[S],P=z.start,y=z.count;for(let F=P,I=P+y;F<I;F+=3)N(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let g=new B,m=new B,E=new B,T=new B;function w(S){E.fromBufferAttribute(i,S),T.copy(E);let A=c[S];g.copy(A),g.sub(E.multiplyScalar(E.dot(A))).normalize(),m.crossVectors(T,A);let P=m.dot(a[S])<0?-1:1;r.setXYZW(S,g.x,g.y,g.z,P)}for(let S=0,A=_.length;S<A;++S){let z=_[S],P=z.start,y=z.count;for(let F=P,I=P+y;F<I;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new B,s=new B,r=new B,c=new B,a=new B,l=new B,f=new B,h=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),b=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,b),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),c.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.add(f),a.add(f),l.add(f),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$t.fromBufferAttribute(t,e),$t.normalize(),t.setXYZ(e,$t.x,$t.y,$t.z)}toNonIndexed(){function t(c,a){let l=c.array,f=c.itemSize,h=c.normalized,u=new l.constructor(a.length*f),d=0,p=0;for(let x=0,b=a.length;x<b;x++){c.isInterleavedBufferAttribute?d=a[x]*c.data.stride+c.offset:d=a[x]*f;for(let N=0;N<f;N++)u[p++]=l[d++]}return new Qt(u,f,h)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let c in i){let a=i[c],l=t(a,n);e.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,n);a.push(d)}e.morphAttributes[c]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let c=0,a=r.length;c<a;c++){let l=r[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(t[l]=a[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(i[a]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let f=i[l];this.setAttribute(l,f.clone(e))}let s=t.morphAttributes;for(let l in s){let f=[],h=s[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,f=r.length;l<f;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xr=new B,k0=new B,H0=new vt,us=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=xr.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(xr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||H0.getNormalMatrix(t),i=this.coplanarPoint(xr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},G0=0,fi=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=ia,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=oa,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let c in s){let a=s[c];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new us().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var We=new B,vr=new B,Gi=new B,Vi=new B,ds=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,We)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=We.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(We.copy(this.origin).addScaledVector(this.direction,e),We.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){vr.copy(t).add(e).multiplyScalar(.5),Gi.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(vr);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Gi),c=Vi.dot(this.direction),a=-Vi.dot(Gi),l=Vi.lengthSq(),f=Math.abs(1-r*r),h,u,d,p;if(f>0)if(h=r*a-c,u=r*c-a,p=s*f,h>=0)if(u>=-p)if(u<=p){let x=1/f;h*=x,u*=x,d=h*(h+r*u+2*c)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+c)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+c)),d=-h*h+u*(u+2*a)+l;else u<=-p?(h=Math.max(0,-(-r*s+c)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l):u<=p?(h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l):(h=Math.max(0,-(r*s+c)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l);else u=r>0?-s:s,h=Math.max(0,-(r*u+c)),d=-h*h+u*(u+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(vr).addScaledVector(Gi,u),d}intersectSphere(t,e){if(t.radius<0)return null;We.subVectors(t.center,this.origin);let n=We.dot(this.direction),i=We.dot(We)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),c=n-r,a=n+r;return a<0?null:c<0?this.at(a,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,c,a,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),f>=0?(s=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(s=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(c=(t.min.z-u.z)*h,a=(t.max.z-u.z)*h):(c=(t.max.z-u.z)*h,a=(t.min.z-u.z)*h),n>a||c>i)||((c>n||n!==n)&&(n=c),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,We)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,c=this.direction,a=c.x,l=c.y,f=c.z,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,x=e.y-r.y,b=e.z-r.z,N=n.x-r.x,_=n.y-r.y,g=n.z-r.z,m=Math.abs(a),E=Math.abs(l),T=Math.abs(f),w,S,A,z,P,y,F,I,v,M,R,D;if(m>=E&&m>=T?(A=a,y=h,v=p,D=N,a>=0?(w=l,S=f,z=u,P=d,F=x,I=b,M=_,R=g):(w=f,S=l,z=d,P=u,F=b,I=x,M=g,R=_)):E>=T?(A=l,y=u,v=x,D=_,l>=0?(w=f,S=a,z=d,P=h,F=b,I=p,M=g,R=N):(w=a,S=f,z=h,P=d,F=p,I=b,M=N,R=g)):(A=f,y=d,v=b,D=g,f>=0?(w=a,S=l,z=h,P=u,F=p,I=x,M=N,R=_):(w=l,S=a,z=u,P=h,F=x,I=p,M=_,R=N)),A===0)return null;let L=w/A,U=S/A,V=1/A,C=z-L*y,k=P-U*y,O=F-L*v,G=I-U*v,W=M-L*D,Y=R-U*D,X=W*G-Y*O,Q=C*Y-k*W,J=O*k-G*C;if(i){if(X<0||Q<0||J<0)return null}else if((X<0||Q<0||J<0)&&(X>0||Q>0||J>0))return null;let et=X+Q+J;if(et===0)return null;let at=V*(X*y+Q*v+J*D);return(et>0?at<0:at>0)?null:this.at(at/et,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Go=new Nt,mn=new ds,Wi=new xn,Vo=new B,qi=new B,Xi=new B,Yi=new B,yr=new B,Ki=new B,Wo=new B,Zi=new B,pe=class extends en{constructor(t=new Ut,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let c=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let c=this.morphTargetInfluences;if(s&&c){Ki.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let f=c[a],h=s[a];f!==0&&(yr.fromBufferAttribute(h,t),r?Ki.addScaledVector(yr,f):Ki.addScaledVector(yr.sub(e),f))}e.add(Ki)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(s),mn.copy(t.ray).recast(t.near),!(Wi.containsPoint(mn.origin)===!1&&(mn.intersectSphere(Wi,Vo)===null||mn.origin.distanceToSquared(Vo)>(t.far-t.near)**2))&&(Go.copy(s).invert(),mn.copy(t.ray).applyMatrix4(Go),!(n.boundingBox!==null&&mn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mn)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(c!==null)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let b=u[p],N=r[b.materialIndex],_=Math.max(b.start,d.start),g=Math.min(c.count,Math.min(b.start+b.count,d.start+d.count));for(let m=_,E=g;m<E;m+=3){let T=c.getX(m),w=c.getX(m+1),S=c.getX(m+2);i=Ji(this,N,t,n,l,f,h,T,w,S),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=b.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let b=p,N=x;b<N;b+=3){let _=c.getX(b),g=c.getX(b+1),m=c.getX(b+2);i=Ji(this,r,t,n,l,f,h,_,g,m),i&&(i.faceIndex=Math.floor(b/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let b=u[p],N=r[b.materialIndex],_=Math.max(b.start,d.start),g=Math.min(a.count,Math.min(b.start+b.count,d.start+d.count));for(let m=_,E=g;m<E;m+=3){let T=m,w=m+1,S=m+2;i=Ji(this,N,t,n,l,f,h,T,w,S),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=b.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let b=p,N=x;b<N;b+=3){let _=b,g=b+1,m=b+2;i=Ji(this,r,t,n,l,f,h,_,g,m),i&&(i.faceIndex=Math.floor(b/3),e.push(i))}}}};function V0(o,t,e,n,i,s,r,c){let a;if(t.side===Xr?a=n.intersectTriangle(r,s,i,!0,c):a=n.intersectTriangle(i,s,r,t.side===Ls,c),a===null)return null;Zi.copy(c),Zi.applyMatrix4(o.matrixWorld);let l=e.ray.origin.distanceTo(Zi);return l<e.near||l>e.far?null:{distance:l,point:Zi.clone(),object:o}}function Ji(o,t,e,n,i,s,r,c,a,l){o.getVertexPosition(c,qi),o.getVertexPosition(a,Xi),o.getVertexPosition(l,Yi);let f=V0(o,t,e,n,qi,Xi,Yi,Wo);if(f){let h=new B;je.getBarycoord(Wo,qi,Xi,Yi,h),i&&(f.uv=je.getInterpolatedAttribute(i,c,a,l,h,new ot)),s&&(f.uv1=je.getInterpolatedAttribute(s,c,a,l,h,new ot)),r&&(f.normal=je.getInterpolatedAttribute(r,c,a,l,h,new B),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:c,b:a,c:l,normal:new B,materialIndex:0};je.getNormal(qi,Xi,Yi,u.normal),f.face=u,f.barycoord=h}return f}var nn=class extends gn{constructor(t=null,e=1,n=1,i,s,r,c,a,l=Lr,f=Lr,h,u){super(null,r,c,a,l,f,i,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class extends Qt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Un=new Nt,qo=new Nt,$i=[],Xo=new De,W0=new Nt,ni=new pe,ii=new xn,Oe=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new De),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Un),Xo.copy(t.boundingBox).applyMatrix4(Un),this.boundingBox.union(Xo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Un),ii.copy(t.boundingSphere).applyMatrix4(Un),this.boundingSphere.union(ii)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let c=0;c<n.length;c++)n[c]=i[r+c]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ni.geometry=this.geometry,ni.material=this.material,ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ii.copy(this.boundingSphere),ii.applyMatrix4(n),t.ray.intersectsSphere(ii)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Un),qo.multiplyMatrices(n,Un),ni.matrixWorld=qo,ni.raycast(t,$i);for(let r=0,c=$i.length;r<c;r++){let a=$i[r];a.instanceId=s,a.object=this,e.push(a)}$i.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new nn(new Float32Array(i*this.count),i,this.count,ua,Wn));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let c=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Ot=class o extends Ut{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let c=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(h,2));function p(x,b,N,_,g,m,E,T,w,S,A){let z=m/w,P=E/S,y=m/2,F=E/2,I=T/2,v=w+1,M=S+1,R=0,D=0,L=new B;for(let U=0;U<M;U++){let V=U*P-F;for(let C=0;C<v;C++){let k=C*z-y;L[x]=k*_,L[b]=V*g,L[N]=I,l.push(L.x,L.y,L.z),L[x]=0,L[b]=0,L[N]=T>0?1:-1,f.push(L.x,L.y,L.z),h.push(C/w),h.push(1-U/S),R+=1}}for(let U=0;U<S;U++)for(let V=0;V<w;V++){let C=u+V+v*U,k=u+V+v*(U+1),O=u+(V+1)+v*(U+1),G=u+(V+1)+v*U;a.push(C,k,G),a.push(k,O,G),D+=6}c.addGroup(d,D,A),d+=D,u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},be=class o extends Ut{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],c=[],a=[],l=[],f=e/2,h=Math.PI/2*t,u=e,d=2*h+u,p=n*2+s,x=i+1,b=new B,N=new B;for(let _=0;_<=p;_++){let g=0,m=0,E=0,T=0;if(_<=n){let A=_/n,z=A*Math.PI/2;m=-f-t*Math.cos(z),E=t*Math.sin(z),T=-t*Math.cos(z),g=A*h}else if(_<=n+s){let A=(_-n)/s;m=-f+A*e,E=t,T=0,g=h+A*u}else{let A=(_-n-s)/n,z=A*Math.PI/2;m=f+t*Math.sin(z),E=t*Math.cos(z),T=t*Math.sin(z),g=h+u+A*h}let w=Math.max(0,Math.min(1,g/d)),S=0;_===0?S=.5/i:_===p&&(S=-.5/i);for(let A=0;A<=i;A++){let z=A/i,P=z*Math.PI*2,y=Math.sin(P),F=Math.cos(P);N.x=-E*F,N.y=m,N.z=E*y,c.push(N.x,N.y,N.z),b.set(-E*F,T,E*y),b.normalize(),a.push(b.x,b.y,b.z),l.push(z+S,w)}if(_>0){let A=(_-1)*x;for(let z=0;z<i;z++){let P=A+z,y=A+z+1,F=_*x+z,I=_*x+z+1;r.push(P,y,F),r.push(y,I,F)}}}this.setIndex(r),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gt=class o extends Ut{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],r=[],c=[],a=[],l=new B,f=new ot;r.push(0,0,0),c.push(0,0,1),a.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=n+h/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),c.push(0,0,1),f.x=(r[u]/t+1)/2,f.y=(r[u+1]/t+1)/2,a.push(f.x,f.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lt=class o extends Ut{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:c,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let f=[],h=[],u=[],d=[],p=0,x=[],b=n/2,N=0;_(),r===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(f),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function _(){let m=new B,E=new B,T=0,w=(e-t)/n;for(let S=0;S<=s;S++){let A=[],z=S/s,P=z*(e-t)+t;for(let y=0;y<=i;y++){let F=y/i,I=F*a+c,v=Math.sin(I),M=Math.cos(I);E.x=P*v,E.y=-z*n+b,E.z=P*M,h.push(E.x,E.y,E.z),m.set(v,w,M).normalize(),u.push(m.x,m.y,m.z),d.push(F,1-z),A.push(p++)}x.push(A)}for(let S=0;S<i;S++)for(let A=0;A<s;A++){let z=x[A][S],P=x[A+1][S],y=x[A+1][S+1],F=x[A][S+1];(t>0||A!==0)&&(f.push(z,P,F),T+=3),(e>0||A!==s-1)&&(f.push(P,y,F),T+=3)}l.addGroup(N,T,0),N+=T}function g(m){let E=p,T=new ot,w=new B,S=0,A=m===!0?t:e,z=m===!0?1:-1;for(let y=1;y<=i;y++)h.push(0,b*z,0),u.push(0,z,0),d.push(.5,.5),p++;let P=p;for(let y=0;y<=i;y++){let I=y/i*a+c,v=Math.cos(I),M=Math.sin(I);w.x=A*M,w.y=b*z,w.z=A*v,h.push(w.x,w.y,w.z),u.push(0,z,0),T.x=v*.5+.5,T.y=M*.5*z+.5,d.push(T.x,T.y),p++}for(let y=0;y<i;y++){let F=E+y,I=P+y;m===!0?f.push(I,I+1,F):f.push(I+1,I,F),S+=3}l.addGroup(N,S,m===!0?1:2),N+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},me=class o extends lt{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,c=Math.PI*2){super(0,t,e,n,i,s,r,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:c}}static fromJSON(t){return new o(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ps=class o extends Ut{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];c(i),l(n),f(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function c(_){let g=new B,m=new B,E=new B;for(let T=0;T<e.length;T+=3)d(e[T+0],g),d(e[T+1],m),d(e[T+2],E),a(g,m,E,_)}function a(_,g,m,E){let T=E+1,w=[];for(let S=0;S<=T;S++){w[S]=[];let A=_.clone().lerp(m,S/T),z=g.clone().lerp(m,S/T),P=T-S;for(let y=0;y<=P;y++)y===0&&S===T?w[S][y]=A:w[S][y]=A.clone().lerp(z,y/P)}for(let S=0;S<T;S++)for(let A=0;A<2*(T-S)-1;A++){let z=Math.floor(A/2);A%2===0?(u(w[S][z+1]),u(w[S+1][z]),u(w[S][z])):(u(w[S][z+1]),u(w[S+1][z+1]),u(w[S+1][z]))}}function l(_){let g=new B;for(let m=0;m<s.length;m+=3)g.x=s[m+0],g.y=s[m+1],g.z=s[m+2],g.normalize().multiplyScalar(_),s[m+0]=g.x,s[m+1]=g.y,s[m+2]=g.z}function f(){let _=new B;for(let g=0;g<s.length;g+=3){_.x=s[g+0],_.y=s[g+1],_.z=s[g+2];let m=b(_)/2/Math.PI+.5,E=N(_)/Math.PI+.5;r.push(m,1-E)}p(),h()}function h(){for(let _=0;_<r.length;_+=6){let g=r[_+0],m=r[_+2],E=r[_+4],T=Math.max(g,m,E),w=Math.min(g,m,E);T>.9&&w<.1&&(g<.2&&(r[_+0]+=1),m<.2&&(r[_+2]+=1),E<.2&&(r[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,g){let m=_*3;g.x=t[m+0],g.y=t[m+1],g.z=t[m+2]}function p(){let _=new B,g=new B,m=new B,E=new B,T=new ot,w=new ot,S=new ot;for(let A=0,z=0;A<s.length;A+=9,z+=6){_.set(s[A+0],s[A+1],s[A+2]),g.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),T.set(r[z+0],r[z+1]),w.set(r[z+2],r[z+3]),S.set(r[z+4],r[z+5]),E.copy(_).add(g).add(m).divideScalar(3);let P=b(E);x(T,z+0,_,P),x(w,z+2,g,P),x(S,z+4,m,P)}}function x(_,g,m,E){E<0&&_.x===1&&(r[g]=_.x-1),m.x===0&&m.z===0&&(r[g]=E/2/Math.PI+.5)}function b(_){return Math.atan2(_.z,-_.x)}function N(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.vertices,t.indices,t.radius,t.detail)}};var Ae=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(i=Math.floor(c+(a-c)/2),l=n[i]-r,l<0)c=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let f=n[i],u=n[i+1]-f,d=(r-f)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),c=this.getPoint(s),a=e||(r.isVector2?new ot:new B);return a.copy(c).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,i=[],s=[],r=[],c=new B,a=new Nt;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new B)}s[0]=new B,r[0]=new B;let l=Number.MAX_VALUE,f=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],c),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),c.crossVectors(i[d-1],i[d]),c.length()>Number.EPSILON){c.normalize();let p=Math.acos(bt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(c,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(bt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(c.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ui=class extends Ae{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=c,this.aRotation=a}getPoint(t,e=new ot){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let c=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ms=class extends ui{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function io(){let o=0,t=0,e=0,n=0;function i(s,r,c,a){o=s,t=c,e=-3*s+3*r-2*c-a,n=2*s-2*r+c+a}return{initCatmullRom:function(s,r,c,a,l){i(r,c,l*(c-s),l*(a-r))},initNonuniformCatmullRom:function(s,r,c,a,l,f,h){let u=(r-s)/l-(c-s)/(l+f)+(c-r)/f,d=(c-r)/f-(a-r)/(f+h)+(a-c)/h;u*=f,d*=f,i(r,c,u,d)},calc:function(s){let r=s*s,c=r*s;return o+t*s+e*r+n*c}}}var Yo=new B,Ko=new B,_r=new io,br=new io,Mr=new io,sn=class extends Ae{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,c=Math.floor(r),a=r-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,f;this.closed||c>0?l=i[(c-1)%s]:(Ko.subVectors(i[0],i[1]).add(i[0]),l=Ko);let h=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?f=i[(c+2)%s]:(Yo.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),b<1e-4&&(b=x),_r.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,p,x,b),br.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,p,x,b),Mr.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,p,x,b)}else this.curveType==="catmullrom"&&(_r.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),br.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Mr.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(_r.calc(a),br.calc(a),Mr.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zo(o,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,c=o*o,a=o*c;return(2*e-2*n+s+r)*a+(-3*e+3*n-2*s-r)*c+s*o+e}function q0(o,t){let e=1-o;return e*e*t}function X0(o,t){return 2*(1-o)*o*t}function Y0(o,t){return o*o*t}function ai(o,t,e,n){return q0(o,t)+X0(o,e)+Y0(o,n)}function K0(o,t){let e=1-o;return e*e*e*t}function Z0(o,t){let e=1-o;return 3*e*e*o*t}function J0(o,t){return 3*(1-o)*o*o*t}function $0(o,t){return o*o*o*t}function li(o,t,e,n,i){return K0(o,t)+Z0(o,e)+J0(o,n)+$0(o,i)}var gs=class extends Ae{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,r=this.v2,c=this.v3;return n.set(li(t,i.x,s.x,r.x,c.x),li(t,i.y,s.y,r.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xs=class extends Ae{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){let n=e,i=this.v0,s=this.v1,r=this.v2,c=this.v3;return n.set(li(t,i.x,s.x,r.x,c.x),li(t,i.y,s.y,r.y,c.y),li(t,i.z,s.z,r.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vs=class extends Ae{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ys=class extends Ae{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_s=class extends Ae{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ai(t,i.x,s.x,r.x),ai(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},di=class extends Ae{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ai(t,i.x,s.x,r.x),ai(t,i.y,s.y,r.y),ai(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hn=class extends Ae{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),c=s-r,a=i[r===0?r:r-1],l=i[r],f=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Zo(c,a.x,l.x,f.x,h.x),Zo(c,a.y,l.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},Q0=Object.freeze({__proto__:null,ArcCurve:ms,CatmullRomCurve3:sn,CubicBezierCurve:gs,CubicBezierCurve3:xs,EllipseCurve:ui,LineCurve:vs,LineCurve3:ys,QuadraticBezierCurve:_s,QuadraticBezierCurve3:di,SplineCurve:Hn});function j0(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,s=va(o,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let c,a,l;if(n&&(s=sl(o,t,s,e)),o.length>80*e){c=o[0],a=o[1];let f=c,h=a;for(let u=e;u<i;u+=e){let d=o[u],p=o[u+1];d<c&&(c=d),p<a&&(a=p),d>f&&(f=d),p>h&&(h=p)}l=Math.max(f-c,h-a),l=l!==0?32767/l:0}return pi(s,r,e,c,a,l,0),r}function va(o,t,e,n,i){let s;if(i===ml(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=Jo(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=Jo(r/n|0,o[r],o[r+1],s);return s&&Gn(s,s.next)&&(gi(s),s=s.next),s}function vn(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Gn(e,e.next)||Ht(e.prev,e,e.next)===0)){if(gi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pi(o,t,e,n,i,s,r){if(!o)return;!r&&s&&cl(o,n,i,s);let c=o;for(;o.prev!==o.next;){let a=o.prev,l=o.next;if(s?el(o,n,i,s):tl(o)){t.push(a.i,o.i,l.i),gi(o),o=l.next,c=l.next;continue}if(o=l,o===c){r?r===1?(o=nl(vn(o),t),pi(o,t,e,n,i,s,2)):r===2&&il(o,t,e,n,i,s):pi(vn(o),t,e,n,i,s,1);break}}}function tl(o){let t=o.prev,e=o,n=o.next;if(Ht(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,c=t.y,a=e.y,l=n.y,f=Math.min(i,s,r),h=Math.min(c,a,l),u=Math.max(i,s,r),d=Math.max(c,a,l),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&oi(i,c,s,a,r,l,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function el(o,t,e,n){let i=o.prev,s=o,r=o.next;if(Ht(i,s,r)>=0)return!1;let c=i.x,a=s.x,l=r.x,f=i.y,h=s.y,u=r.y,d=Math.min(c,a,l),p=Math.min(f,h,u),x=Math.max(c,a,l),b=Math.max(f,h,u),N=Hr(d,p,t,e,n),_=Hr(x,b,t,e,n),g=o.prevZ,m=o.nextZ;for(;g&&g.z>=N&&m&&m.z<=_;){if(g.x>=d&&g.x<=x&&g.y>=p&&g.y<=b&&g!==i&&g!==r&&oi(c,f,a,h,l,u,g.x,g.y)&&Ht(g.prev,g,g.next)>=0||(g=g.prevZ,m.x>=d&&m.x<=x&&m.y>=p&&m.y<=b&&m!==i&&m!==r&&oi(c,f,a,h,l,u,m.x,m.y)&&Ht(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;g&&g.z>=N;){if(g.x>=d&&g.x<=x&&g.y>=p&&g.y<=b&&g!==i&&g!==r&&oi(c,f,a,h,l,u,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;m&&m.z<=_;){if(m.x>=d&&m.x<=x&&m.y>=p&&m.y<=b&&m!==i&&m!==r&&oi(c,f,a,h,l,u,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function nl(o,t){let e=o;do{let n=e.prev,i=e.next.next;!Gn(n,i)&&_a(n,e,e.next,i)&&mi(n,i)&&mi(i,n)&&(t.push(n.i,e.i,i.i),gi(e),gi(e.next),e=o=i),e=e.next}while(e!==o);return vn(e)}function il(o,t,e,n,i,s){let r=o;do{let c=r.next.next;for(;c!==r.prev;){if(r.i!==c.i&&ul(r,c)){let a=ba(r,c);r=vn(r,r.next),a=vn(a,a.next),pi(r,t,e,n,i,s,0),pi(a,t,e,n,i,s,0);return}c=c.next}r=r.next}while(r!==o)}function sl(o,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let c=t[s]*n,a=s<r-1?t[s+1]*n:o.length,l=va(o,c,a,n,!1);l===l.next&&(l.steiner=!0),i.push(fl(l))}i.sort(rl);for(let s=0;s<i.length;s++)e=ol(i[s],e);return e}function rl(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ol(o,t){let e=al(o,t);if(!e)return t;let n=ba(e,o);return vn(n,n.next),vn(e,e.next)}function al(o,t){let e=t,n=o.x,i=o.y,s=-1/0,r;if(Gn(o,e))return e;do{if(Gn(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;let c=r,a=r.x,l=r.y,f=1/0;e=r;do{if(n>=e.x&&e.x>=a&&n!==e.x&&ya(i<l?n:s,i,a,l,i<l?s:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);mi(e,o)&&(h<f||h===f&&(e.x>r.x||e.x===r.x&&ll(r,e)))&&(r=e,f=h)}e=e.next}while(e!==c);return r}function ll(o,t){return Ht(o.prev,o,t.prev)<0&&Ht(t.next,o,o.next)<0}function cl(o,t,e,n){let i=o;do i.z===0&&(i.z=Hr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,hl(i)}function hl(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,c=0;for(let l=0;l<e&&(c++,r=r.nextZ,!!r);l++);let a=e;for(;c>0||a>0&&r;)c!==0&&(a===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,c--):(i=r,r=r.nextZ,a--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function Hr(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function fl(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function ya(o,t,e,n,i,s,r,c){return(i-r)*(t-c)>=(o-r)*(s-c)&&(o-r)*(n-c)>=(e-r)*(t-c)&&(e-r)*(s-c)>=(i-r)*(n-c)}function oi(o,t,e,n,i,s,r,c){return!(o===r&&t===c)&&ya(o,t,e,n,i,s,r,c)}function ul(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!dl(o,t)&&(mi(o,t)&&mi(t,o)&&pl(o,t)&&(Ht(o.prev,o,t.prev)||Ht(o,t.prev,t))||Gn(o,t)&&Ht(o.prev,o,o.next)>0&&Ht(t.prev,t,t.next)>0)}function Ht(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Gn(o,t){return o.x===t.x&&o.y===t.y}function _a(o,t,e,n){let i=ji(Ht(o,t,e)),s=ji(Ht(o,t,n)),r=ji(Ht(e,n,o)),c=ji(Ht(e,n,t));return!!(i!==s&&r!==c||i===0&&Qi(o,e,t)||s===0&&Qi(o,n,t)||r===0&&Qi(e,o,n)||c===0&&Qi(e,t,n))}function Qi(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function ji(o){return o>0?1:o<0?-1:0}function dl(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&_a(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function mi(o,t){return Ht(o.prev,o,o.next)<0?Ht(o,t,o.next)>=0&&Ht(o,o.prev,t)>=0:Ht(o,t,o.prev)<0||Ht(o,o.next,t)<0}function pl(o,t){let e=o,n=!1,i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function ba(o,t){let e=Gr(o.i,o.x,o.y),n=Gr(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Jo(o,t,e,n){let i=Gr(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function gi(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Gr(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ml(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}var Vr=class{static triangulate(t,e,n=2){return j0(t,e,n)}},xi=class o{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];$o(t),Qo(n,t);let r=t.length;e.forEach($o);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,Qo(n,e[a]);let c=Vr.triangulate(n,i);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function $o(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Qo(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var zt=class o extends Ut{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=bt(i,0,Math.PI*2);let s=[],r=[],c=[],a=[],l=[],f=1/e,h=new B,u=new ot,d=new B,p=new B,x=new B,b=0,N=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:b=t[_+1].x-t[_].x,N=t[_+1].y-t[_].y,d.x=N*1,d.y=-b,d.z=N*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:a.push(x.x,x.y,x.z);break;default:b=t[_+1].x-t[_].x,N=t[_+1].y-t[_].y,d.x=N*1,d.y=-b,d.z=N*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=e;_++){let g=n+_*f*i,m=Math.sin(g),E=Math.cos(g);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*m,h.y=t[T].y,h.z=t[T].x*E,r.push(h.x,h.y,h.z),u.x=_/e,u.y=T/(t.length-1),c.push(u.x,u.y);let w=a[3*T+0]*m,S=a[3*T+1],A=a[3*T+0]*E;l.push(w,S,A)}}for(let _=0;_<e;_++)for(let g=0;g<t.length-1;g++){let m=g+_*t.length,E=m,T=m+t.length,w=m+t.length+1,S=m+1;s.push(E,T,S),s.push(w,S,T)}this.setIndex(s),this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(c,2)),this.setAttribute("normal",new gt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}},vi=class o extends ps{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}};var Vn=class o extends Ut{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let c=[],a=[],l=[],f=[],h=t,u=(e-t)/i,d=new B,p=new ot;for(let x=0;x<=i;x++){for(let b=0;b<=n;b++){let N=s+b/n*r;d.x=h*Math.cos(N),d.y=h*Math.sin(N),a.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,f.push(p.x,p.y)}h+=u}for(let x=0;x<i;x++){let b=x*(n+1);for(let N=0;N<n;N++){let _=N+b,g=_,m=_+n+1,E=_+n+2,T=_+1;c.push(g,m,T),c.push(m,E,T)}}this.setIndex(c),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mt=class o extends Ut{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+c,Math.PI),l=0,f=[],h=new B,u=new B,d=[],p=[],x=[],b=[];for(let N=0;N<=n;N++){let _=[],g=N/n,m=r+g*c,E=t*Math.cos(m),T=Math.sqrt(t*t-E*E),w=0;N===0&&r===0?w=.5/e:N===n&&a===Math.PI&&(w=-.5/e);for(let S=0;S<=e;S++){let A=S/e,z=i+A*s;h.x=-T*Math.cos(z),h.y=E,h.z=T*Math.sin(z),p.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),b.push(A+w,1-g),_.push(l++)}f.push(_)}for(let N=0;N<n;N++)for(let _=0;_<e;_++){let g=f[N][_+1],m=f[N][_],E=f[N+1][_],T=f[N+1][_+1];(N!==0||r>0)&&d.push(g,m,T),(N!==n-1||a<Math.PI)&&d.push(m,E,T)}this.setIndex(d),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jt=class o extends Ut{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:c},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],f=[],h=[],u=new B,d=new B,p=new B;for(let x=0;x<=n;x++){let b=r+x/n*c;for(let N=0;N<=i;N++){let _=N/i*s;d.x=(t+e*Math.cos(b))*Math.cos(_),d.y=(t+e*Math.cos(b))*Math.sin(_),d.z=e*Math.sin(b),l.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),f.push(p.x,p.y,p.z),h.push(N/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let b=1;b<=i;b++){let N=(i+1)*x+b-1,_=(i+1)*(x-1)+b-1,g=(i+1)*(x-1)+b,m=(i+1)*x+b;a.push(N,_,m),a.push(_,g,m)}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var rn=class o extends Ut{constructor(t=new di(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let c=new B,a=new B,l=new ot,f=new B,h=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function x(){for(let g=0;g<e;g++)b(g);b(s===!1?e:0),_(),N()}function b(g){f=t.getPointAt(g/e,f);let m=r.normals[g],E=r.binormals[g];for(let T=0;T<=i;T++){let w=T/i*Math.PI*2,S=Math.sin(w),A=-Math.cos(w);a.x=A*m.x+S*E.x,a.y=A*m.y+S*E.y,a.z=A*m.z+S*E.z,a.normalize(),u.push(a.x,a.y,a.z),c.x=f.x+n*a.x,c.y=f.y+n*a.y,c.z=f.z+n*a.z,h.push(c.x,c.y,c.z)}}function N(){for(let g=1;g<=e;g++)for(let m=1;m<=i;m++){let E=(i+1)*(g-1)+(m-1),T=(i+1)*g+(m-1),w=(i+1)*g+m,S=(i+1)*(g-1)+m;p.push(E,T,S),p.push(T,w,S)}}function _(){for(let g=0;g<=e;g++)for(let m=0;m<=i;m++)l.x=g/e,l.y=m/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new Q0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ma(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];if(jo(i))i.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(jo(i[0])){let s=[];for(let r=0,c=i.length;r<c;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ce(o){let t={};for(let e=0;e<o.length;e++){let n=Ma(o[e]);for(let i in n)t[i]=n[i]}return t}function jo(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}var Ne=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function On(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function wr(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}var on=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let c=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let c=e[1];t<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let c=n+r>>>1;t<e[c]?r=c:n=c+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bs=class extends on{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fr,endingEnd:Fr}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,c=i[s],a=i[r];if(c===void 0)switch(this.getSettings_().endingStart){case Dr:s=t,c=2*e-n;break;case Ur:s=i.length-2,c=e+i[s]-i[s+1];break;default:s=t,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Dr:r=t,a=2*n-e;break;case Ur:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-c),this._weightNext=l/(a-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,b=x*p,N=-u*b+2*u*x-u*p,_=(1+u)*b+(-1.5-2*u)*x+(-.5+u)*p+1,g=(-1-d)*b+(1.5+d)*x+.5*p,m=d*b-d*x;for(let E=0;E!==c;++E)s[E]=N*r[f+E]+_*r[l+E]+g*r[a+E]+m*r[h+E];return s}},Ms=class extends on{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,f=(n-e)/(i-e),h=1-f;for(let u=0;u!==c;++u)s[u]=r[l+u]*h+r[a+u]*f;return s}},ws=class extends on{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ss=class extends on{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(i-e),x=1-p;for(let b=0;b!==c;++b)s[b]=r[l+b]*x+r[a+b]*p;return s}let u=c*2,d=t-1;for(let p=0;p!==c;++p){let x=r[l+p],b=r[a+p],N=d*u+p*2,_=h[N],g=h[N+1],m=t*u+p*2,E=f[m],T=f[m+1],w=xl(n,e,_,E,i);s[p]=wa(w,x,g,T,b)}return s}};function wa(o,t,e,n,i){let s=1-o;return s*s*s*t+3*s*s*o*e+3*s*o*o*n+o*o*o*i}function gl(o,t,e,n,i){let s=1-o;return 3*s*s*(e-t)+6*s*o*(n-e)+3*o*o*(i-n)}function xl(o,t,e,n,i){let s=(o-t)/(i-t);for(let r=0;r<8;r++){let c=wa(s,t,e,n,i)-o;if(Math.abs(c)<1e-10)break;let a=gl(s,t,e,n,i);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var Me=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=On(e,this.TimeBufferType),this.values=On(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:On(t.times,Array),values:On(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),wr(t.settings)&&(n.settings={inTangents:On(t.settings.inTangents,Array),outTangents:On(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ws(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ms(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ss(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ci:e=this.InterpolantFactoryMethodDiscrete;break;case rs:e=this.InterpolantFactoryMethodLinear;break;case ts:e=this.InterpolantFactoryMethodSmooth;break;case Nr:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ci;case this.InterpolantFactoryMethodLinear:return rs;case this.InterpolantFactoryMethodSmooth:return ts;case this.InterpolantFactoryMethodBezier:return Nr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;wr(this.settings)&&(ta(this.settings.inTangents,t),ta(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let c=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*c,r*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){kt("KeyframeTrack: Time is not a valid number.",this,c,a),t=!1;break}if(r!==null&&r>a){kt("KeyframeTrack: Out of order keys.",this,c,a,r),t=!1;break}r=a}if(i!==void 0&&b0(i))for(let c=0,a=i.length;c!==a;++c){let l=i[c];if(isNaN(l)){kt("KeyframeTrack: Value is not a valid number.",this,c,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ts,s=t.length-1,r=1;for(let c=1;c<s;++c){let a=!1,l=t[c],f=t[c+1];if(l!==f&&(c!==1||l!==t[0]))if(i)a=!0;else{let h=c*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[u+p]||x!==e[d+p]){a=!0;break}}}if(a){if(c!==r){t[r]=t[c];let h=c*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let c=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[c+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,wr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ta(o,t){for(let e=0,n=o.length;e!==n;e+=2)o[e]*=t}Me.prototype.ValueTypeName="";Me.prototype.TimeBufferType=Float32Array;Me.prototype.ValueBufferType=Float32Array;Me.prototype.DefaultInterpolation=rs;var an=class extends Me{constructor(t,e,n){super(t,e,n)}};an.prototype.ValueTypeName="bool";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=ci;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Me{constructor(t,e,n,i){super(t,e,n,i)}};Es.prototype.ValueTypeName="color";var Ts=class extends Me{constructor(t,e,n,i){super(t,e,n,i)}};Ts.prototype.ValueTypeName="number";var As=class extends on{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,c=this.valueSize,a=(n-e)/(i-e),l=t*c;for(let f=l+c;l!==f;l+=4)Zt.slerpFlat(s,0,r,l-c,r,l,a);return s}},yi=class extends Me{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new As(this.times,this.values,this.getValueSize(),t)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ln=class extends Me{constructor(t,e,n){super(t,e,n)}};ln.prototype.ValueTypeName="string";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=ci;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Me{constructor(t,e,n,i){super(t,e,n,i)}};Rs.prototype.ValueTypeName="vector";var Cs=class{constructor(t,e,n){let i=this,s=!1,r=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){c++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,c),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,c),r===c&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),a?a(f):f},this.setURLModifier=function(f){return a=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sa=new Cs,Ps=class{constructor(t){this.manager=t!==void 0?t:Sa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var so="\\[\\]\\.:\\/",vl=new RegExp("["+so+"]","g"),ro="[^"+so+"]",yl="[^"+so.replace("\\.","")+"]",_l=/((?:WC+[\/:])*)/.source.replace("WC",ro),bl=/(WCOD+)?/.source.replace("WCOD",yl),Ml=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ro),wl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ro),Sl=new RegExp("^"+_l+bl+Ml+wl+"$"),El=["material","materials","bones","map"],Wr=class{constructor(t,e,n){let i=n||Dt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Dt=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vl,"")}static parseTrackName(t){let e=Sl.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);El.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let c=s[r];if(c.name===e||c.uuid===e)return c;let a=n(c.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Wr;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iu=new Float32Array(1);var ho=class ho{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};ho.prototype.isMatrix2=!0;var qr=ho;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");var Il=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ll=`#ifdef USE_ALPHAHASH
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
#endif`,Nl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ul=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ol=`#ifdef USE_AOMAP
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
#endif`,zl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bl=`#ifdef USE_BATCHING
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
#endif`,kl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wl=`#ifdef USE_IRIDESCENCE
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
#endif`,ql=`#ifdef USE_BUMPMAP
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
#endif`,Xl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$l=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ql=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tc=`#define PI 3.141592653589793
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
} // validated`,ec=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nc=`vec3 transformedNormal = objectNormal;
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
#endif`,ic=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ac="gl_FragColor = linearToOutputTexel( gl_FragColor );",lc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cc=`#ifdef USE_ENVMAP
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
#endif`,hc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fc=`#ifdef USE_ENVMAP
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
#endif`,uc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dc=`#ifdef USE_ENVMAP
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
#endif`,pc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vc=`#ifdef USE_GRADIENTMAP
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
}`,yc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_c=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wc=`#ifdef USE_ENVMAP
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
#endif`,Sc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ec=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ac=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rc=`PhysicalMaterial material;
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
#endif`,Cc=`uniform sampler2D dfgLUT;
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
}`,Pc=`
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
#endif`,Ic=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nc=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Fc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hc=`#if defined( USE_POINTS_UV )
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
#endif`,Gc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yc=`#ifdef USE_MORPHTARGETS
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
#endif`,Kc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$c=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,th=`#ifdef USE_NORMALMAP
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
#endif`,eh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ih=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ah=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ch=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ph=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gh=`float getShadowMask() {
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
}`,xh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vh=`#ifdef USE_SKINNING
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
#endif`,yh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_h=`#ifdef USE_SKINNING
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
#endif`,bh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eh=`#ifdef USE_TRANSMISSION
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
#endif`,Th=`#ifdef USE_TRANSMISSION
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
#endif`,Ah=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ch=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ph=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ih=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lh=`uniform sampler2D t2D;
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
}`,Nh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oh=`#include <common>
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
}`,zh=`#if DEPTH_PACKING == 3200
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
}`,Bh=`#define DISTANCE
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
}`,kh=`#define DISTANCE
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
}`,Hh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vh=`uniform float scale;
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
}`,Wh=`uniform vec3 diffuse;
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
}`,qh=`#include <common>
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
}`,Xh=`uniform vec3 diffuse;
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
}`,Yh=`#define LAMBERT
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
}`,Kh=`#define LAMBERT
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
}`,Zh=`#define MATCAP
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
}`,Jh=`#define MATCAP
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
}`,$h=`#define NORMAL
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
}`,Qh=`#define NORMAL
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
}`,jh=`#define PHONG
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
}`,tf=`#define PHONG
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
}`,ef=`#define STANDARD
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
}`,nf=`#define STANDARD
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
}`,sf=`#define TOON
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
}`,rf=`#define TOON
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
}`,of=`uniform float size;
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
}`,af=`uniform vec3 diffuse;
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
}`,lf=`#include <common>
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
}`,cf=`uniform vec3 color;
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
}`,hf=`uniform float rotation;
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
}`,ff=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Il,alphahash_pars_fragment:Ll,alphamap_fragment:Nl,alphamap_pars_fragment:Fl,alphatest_fragment:Dl,alphatest_pars_fragment:Ul,aomap_fragment:Ol,aomap_pars_fragment:zl,batching_pars_vertex:Bl,batching_vertex:kl,begin_vertex:Hl,beginnormal_vertex:Gl,bsdfs:Vl,iridescence_fragment:Wl,bumpmap_pars_fragment:ql,clipping_planes_fragment:Xl,clipping_planes_pars_fragment:Yl,clipping_planes_pars_vertex:Kl,clipping_planes_vertex:Zl,color_fragment:Jl,color_pars_fragment:$l,color_pars_vertex:Ql,color_vertex:jl,common:tc,cube_uv_reflection_fragment:ec,defaultnormal_vertex:nc,displacementmap_pars_vertex:ic,displacementmap_vertex:sc,emissivemap_fragment:rc,emissivemap_pars_fragment:oc,colorspace_fragment:ac,colorspace_pars_fragment:lc,envmap_fragment:cc,envmap_common_pars_fragment:hc,envmap_pars_fragment:fc,envmap_pars_vertex:uc,envmap_physical_pars_fragment:wc,envmap_vertex:dc,fog_vertex:pc,fog_pars_vertex:mc,fog_fragment:gc,fog_pars_fragment:xc,gradientmap_pars_fragment:vc,lightmap_pars_fragment:yc,lights_lambert_fragment:_c,lights_lambert_pars_fragment:bc,lights_pars_begin:Mc,lights_toon_fragment:Sc,lights_toon_pars_fragment:Ec,lights_phong_fragment:Tc,lights_phong_pars_fragment:Ac,lights_physical_fragment:Rc,lights_physical_pars_fragment:Cc,lights_fragment_begin:Pc,lights_fragment_maps:Ic,lights_fragment_end:Lc,lightprobes_pars_fragment:Nc,logdepthbuf_fragment:Fc,logdepthbuf_pars_fragment:Dc,logdepthbuf_pars_vertex:Uc,logdepthbuf_vertex:Oc,map_fragment:zc,map_pars_fragment:Bc,map_particle_fragment:kc,map_particle_pars_fragment:Hc,metalnessmap_fragment:Gc,metalnessmap_pars_fragment:Vc,morphinstance_vertex:Wc,morphcolor_vertex:qc,morphnormal_vertex:Xc,morphtarget_pars_vertex:Yc,morphtarget_vertex:Kc,normal_fragment_begin:Zc,normal_fragment_maps:Jc,normal_pars_fragment:$c,normal_pars_vertex:Qc,normal_vertex:jc,normalmap_pars_fragment:th,clearcoat_normal_fragment_begin:eh,clearcoat_normal_fragment_maps:nh,clearcoat_pars_fragment:ih,iridescence_pars_fragment:sh,opaque_fragment:rh,packing:oh,premultiplied_alpha_fragment:ah,project_vertex:lh,dithering_fragment:ch,dithering_pars_fragment:hh,roughnessmap_fragment:fh,roughnessmap_pars_fragment:uh,shadowmap_pars_fragment:dh,shadowmap_pars_vertex:ph,shadowmap_vertex:mh,shadowmask_pars_fragment:gh,skinbase_vertex:xh,skinning_pars_vertex:vh,skinning_vertex:yh,skinnormal_vertex:_h,specularmap_fragment:bh,specularmap_pars_fragment:Mh,tonemapping_fragment:wh,tonemapping_pars_fragment:Sh,transmission_fragment:Eh,transmission_pars_fragment:Th,uv_pars_fragment:Ah,uv_pars_vertex:Rh,uv_vertex:Ch,worldpos_vertex:Ph,background_vert:Ih,background_frag:Lh,backgroundCube_vert:Nh,backgroundCube_frag:Fh,cube_vert:Dh,cube_frag:Uh,depth_vert:Oh,depth_frag:zh,distance_vert:Bh,distance_frag:kh,equirect_vert:Hh,equirect_frag:Gh,linedashed_vert:Vh,linedashed_frag:Wh,meshbasic_vert:qh,meshbasic_frag:Xh,meshlambert_vert:Yh,meshlambert_frag:Kh,meshmatcap_vert:Zh,meshmatcap_frag:Jh,meshnormal_vert:$h,meshnormal_frag:Qh,meshphong_vert:jh,meshphong_frag:tf,meshphysical_vert:ef,meshphysical_frag:nf,meshtoon_vert:sf,meshtoon_frag:rf,points_vert:of,points_frag:af,shadow_vert:lf,shadow_frag:cf,sprite_vert:hf,sprite_frag:ff},st={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ea={basic:{uniforms:ce([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:ce([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:ce([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:ce([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:ce([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:ce([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:ce([st.points,st.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:ce([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:ce([st.common,st.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:ce([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:ce([st.sprite,st.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:ce([st.common,st.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:ce([st.lights,st.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Ea.physical={uniforms:ce([Ea.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var uf=new vt;uf.set(-1,0,0,0,1,0,0,0,1);var Lg={[Kr]:"LINEAR_TONE_MAPPING",[Zr]:"REINHARD_TONE_MAPPING",[Jr]:"CINEON_TONE_MAPPING",[$r]:"ACES_FILMIC_TONE_MAPPING",[jr]:"AGX_TONE_MAPPING",[to]:"NEUTRAL_TONE_MAPPING",[Qr]:"CUSTOM_TONE_MAPPING"};var Ng=new Float32Array(16),Fg=new Float32Array(9),Dg=new Float32Array(4);var Ug={[Kr]:"Linear",[Zr]:"Reinhard",[Jr]:"Cineon",[$r]:"ACESFilmic",[jr]:"AgX",[to]:"Neutral",[Qr]:"Custom"};var Og={[ea]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};var zg={[ca]:"ENVMAP_TYPE_CUBE",[no]:"ENVMAP_TYPE_CUBE",[ha]:"ENVMAP_TYPE_CUBE_UV"};var Bg={[no]:"ENVMAP_MODE_REFRACTION"};var kg={[Yr]:"ENVMAP_BLENDING_MULTIPLY",[aa]:"ENVMAP_BLENDING_MIX",[la]:"ENVMAP_BLENDING_ADD"};var df=new vt;df.set(-1,0,0,0,1,0,0,0,1);var Hg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ae={uNight:{value:0},uT:{value:0},uLM:{value:null},uSH:{value:null},uB:{value:new Te},uSunD:{value:new B(0,1,0)},uSunC:{value:new Tt},uHaze:{value:new Tt},uWarm:{value:0},uFly:{value:0},uKey:{value:new Te(0,0,0,0)},uShow:{value:0},uHa:{value:new Te(0,0,0,-1)},uHb:{value:new Te(0,1,0,0)},uDet:{value:null},uShop:{value:null},uWall:{value:null},uWallN:{value:null},uSq:{value:Array.from({length:24},()=>new Te)},uSqN:{value:0}},Ra="uniform vec4 uSq[24]; uniform float uSqN; float squash(vec2 p){ float k=0.; for(int i=0;i<24;i++){ if(float(i)>=uSqN) break; k=max(k,1.-smoothstep(uSq[i].z*.7,uSq[i].z,distance(p,uSq[i].xy))); } return k; }",fo=o=>()=>{o|=0,o=o+1831565813|0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Us=(o,t=0,e=1)=>Math.min(e,Math.max(t,o));var Ca=`uniform float uNight,uT; uniform vec4 uHa,uHb; uniform sampler2D uLM,uSH,uDet; uniform vec4 uB; varying vec3 vWp;
  vec3 cityGlow(vec3 p){ vec2 u=(p.xz-uB.xy)*uB.zw; vec2 e=step(vec2(0.),u)*step(u,vec2(1.)); vec3 c=texture2D(uLM,vec2(u.x,1.-u.y)).rgb; return c*c*2.2*e.x*e.y; }
  /* a low beam as on a real car: bright in the middle, cut off at the height of the lamps, a little higher on the right */
  float lamp1(float x,float y,float f){ float x2=x*x,cut=.004+.035*smoothstep(-.02,-.16,x); return smoothstep(cut+.018,cut-.030,y)*(1.5*exp(-x2*26.)*exp(-y*y*60.)+.62*exp(-x2*5.5)*exp(-y*y*9.)); }
  float headLight(vec3 p){ if(uHa.w<0.) return 0.; vec3 d=p-uHa.xyz; float f=dot(d.xz,uHb.xy); if(f<.02||f>62.) return 0.; float s=d.x*uHb.y-d.z*uHb.x,y=d.y/f; if(abs(s)>f*1.3+1.5) return 0.; return (uHb.z*lamp1((s-uHa.w)/f,y,f)+uHb.w*lamp1((s+uHa.w)/f,y,f))*smoothstep(0.,1.1,f)*smoothstep(62.,20.,f)/(1.+f*f*.0035); }
  const vec3 LAMP=vec3(1.,.93,.80);
  float contact(vec3 p){ vec2 u=(p.xz-uB.xy)*uB.zw; vec2 e=step(vec2(0.),u)*step(u,vec2(1.)); return mix(1.,texture2D(uSH,vec2(u.x,1.-u.y)).r,e.x*e.y); }`,pf=`
 vec4 wq=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
 #endif
 vWp=(modelMatrix*wq).xyz;`;function he(o,t={}){let e="lit"+(t.key||"");return o.customProgramCacheKey=()=>e,t.name&&(o.name=t.name),o.onBeforeCompile=n=>{Object.assign(n.uniforms,ae,t.uniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 vWp;`+(t.vh||"")).replace("#include <project_vertex>",(t.v||"")+pf+`
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Ca+(t.fh||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.color||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.rough||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.metal||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.normal||"")).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
`+(t.mirror||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.ground?"diffuseColor.rgb*=contact(vWp);":"")+` totalEmissiveRadiance+=diffuseColor.rgb*cityGlow(vWp)*uNight*${(t.glow??1).toFixed(2)}*exp(-max(vWp.y,0.)*.045);
 float hl=headLight(vWp); if(hl>.002){ ${t.ground?"":"vec3 hn=inverseTransformDirection(normal,viewMatrix); hl*=smoothstep(-.05,.45,dot(hn,normalize(vec3(-uHb.x,.12,-uHb.y))));"} totalEmissiveRadiance+=diffuseColor.rgb*LAMP*hl*${(t.beam||(t.ground?1:1.3)).toFixed(2)}; }
`+(t.emit||""))},o}var xt=class{constructor(t={}){this.p=[],this.n=[],this.u=[],this.c=[],this.x={},this.xs=t;for(let e in t)this.x[e]=[]}tri(t,e,n,i,s,r,c,a,l){this.p.push(...t,...e,...n),this.n.push(...i,...i,...i),this.u.push(...s,...r,...c);for(let f=0;f<3;f++){this.c.push(a[0],a[1],a[2]);for(let h in this.xs)this.x[h].push(...l[h])}}quad(t,e,n,i,s,r,c=[1,1,1],a){this.tri(t,e,n,s,r[0],r[1],r[2],c,a),this.tri(t,n,i,s,r[0],r[2],r[3],c,a)}geo(t,e=[1,1,1],n){t=t.index?t.toNonIndexed():t;let i=t.attributes.position,s=t.attributes.normal,r=t.attributes.uv;for(let c=0;c<i.count;c++){this.p.push(i.getX(c),i.getY(c),i.getZ(c)),this.n.push(s.getX(c),s.getY(c),s.getZ(c)),this.u.push(r?r.getX(c):0,r?r.getY(c):0),this.c.push(e[0],e[1],e[2]);for(let a in this.xs)this.x[a].push(...n[a])}return this}box(t,e,n,i,s,r,c=0,a,l){let f=new Ot(i,s,r);return c&&f.rotateY(c),f.translate(t,e+s/2,n),this.geo(f,a,l)}build(){let t=new Ut,e=(n,i)=>new gt(n,i);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3));for(let n in this.xs)t.setAttribute(n,e(this.x[n],this.xs[n]));return t}};function Os(o){let t=Object.keys(o.attributes);if(o.index||!o.attributes.position||t.some(l=>o.attributes[l].isInstancedBufferAttribute||o.attributes[l].isInterleavedBufferAttribute))return o;let e=o.attributes.position.count,n=o.attributes.position.array,i=t.map(l=>[o.attributes[l].array,o.attributes[l].itemSize]),s=new Uint32Array(e),r=new Uint32Array(e),c=0,a=(l,f)=>{for(let[h,u]of i)for(let d=0;d<u;d++)if(h[l*u+d]!==h[f*u+d])return!1;return!0};for(let l=0;l<e;l++){let f=-1;for(let h=c-1;h>=0&&h>=c-9;h--){let u=r[h];if(n[u*3]===n[l*3]&&n[u*3+1]===n[l*3+1]&&n[u*3+2]===n[l*3+2]&&a(u,l)){f=h;break}}f<0&&(r[c]=l,f=c++),s[l]=f}if(c>e*.9)return o;for(let l of t){let f=o.attributes[l],h=f.itemSize,u=f.array,d=new u.constructor(c*h);for(let x=0;x<c;x++)for(let b=0;b<h;b++)d[x*h+b]=u[r[x]*h+b];let p=new Qt(d,h,f.normalized);p.usage=f.usage,o.setAttribute(l,p)}return o.setIndex(new Qt(c<65536?new Uint16Array(s):s,1)),o}function bi(o,t=210){o=o.index?o.toNonIndexed():o;let e=o.attributes,n=e.position.array,i={};for(let s=0;s<e.position.count;s+=3){let r=s*3,c=Math.floor((n[r]+n[r+3]+n[r+6])/3/t)+","+Math.floor((n[r+2]+n[r+5]+n[r+8])/3/t);(i[c]||(i[c]=[])).push(s)}return Object.values(i).map(s=>{let r=new Ut;for(let c in e){let a=e[c].itemSize,l=e[c].array,f=new Float32Array(s.length*3*a);s.forEach((h,u)=>f.set(l.subarray(h*a,(h+3)*a),u*3*a)),r.setAttribute(c,new Qt(f,a))}return r.computeBoundingSphere(),r})}var _n=o=>{let t=0;for(let e=0,n=o.length/2;e<n;e++){let i=(e+1)%n;t+=o[e*2]*o[i*2+1]-o[i*2]*o[e*2+1]}return t/2};function te(o,t,e){let n=(_n(o)>0?1:-1)*(t?-1:1),i=0;for(let s=0,r=o.length/2;s<r;s++){let c=(s+1)%r,a=o[s*2],l=o[s*2+1],f=o[c*2],h=o[c*2+1],u=Math.hypot(f-a,h-l);u<.02||(e(a,l,f,h,(h-l)/u*n,-(f-a)/u*n,u,i),i+=u)}}function cn(o,t){let e=o.length/2,n=_n(o)>0?1:-1,i=[];for(let s=0;s<e;s++){let r=(s+e-1)%e,c=(s+1)%e,a=o[s*2]-o[r*2],l=o[s*2+1]-o[r*2+1],f=o[c*2]-o[s*2],h=o[c*2+1]-o[s*2+1],u=Math.hypot(a,l)||1,d=Math.hypot(f,h)||1,p=l/u*n,x=-a/u*n,b=h/d*n,N=-f/d*n,_=p+b,g=x+N,m=Math.max(.45,_*p+g*x);i.push(o[s*2]+_/m*t,o[s*2+1]+g/m*t)}return i}var bn=(o,t,e=1)=>{let n=o.v.length/2,i=new Float32Array(n*3),s=new Float32Array(n*2),r=new Float32Array(n*3);for(let l=0;l<n;l++)i[l*3]=o.v[l*2],i[l*3+1]=t,i[l*3+2]=o.v[l*2+1],s[l*2]=o.v[l*2]*e,s[l*2+1]=-o.v[l*2+1]*e,r[l*3+1]=1;let c=o.i.slice();for(let l=0;l<c.length;l+=3){let f=c[l],h=c[l+1],u=c[l+2];(i[h*3]-i[f*3])*(i[u*3+2]-i[f*3+2])-(i[u*3]-i[f*3])*(i[h*3+2]-i[f*3+2])>0&&(c[l+1]=u,c[l+2]=h)}let a=new Ut;return a.setAttribute("position",new Qt(i,3)),a.setAttribute("normal",new Qt(r,3)),a.setAttribute("uv",new Qt(s,2)),a.setIndex(c),a};var Pa=[[-34.2,405,13.5],[-30.6,847.3,15],[29.6,-490,14],[-33.8,356,14],[28.3,-316,15]];var Ia=[-122,-316],La=[-76.72,-425.7],Na=Math.PI/2,Fa=Math.PI/2;var Da=[45.55,1312.3],Ua=[94.6,1347.3],Oa=Math.atan2(-.8771,.4803),za=0,uo=[54,1333.1],jg=Math.atan2(-.78,.62);var r2=Math.PI/2,o2=Math.PI/2;var xf=[518.5,-1646.9],vf=[597.9,-1798.5],yf=Math.atan2(-.8903,-.4553),_f=Math.atan2(-.892,-.4519),bf=[-229.3,143.5],Mf=Math.PI/2,wf=[-33,-105.17],Sf=Math.atan2(.9796,.2012);var Ba=(o,t,e)=>{if(e===.25&&o<-1337&&o>-1378&&t<-301&&t>-363)return!0;if(!(o>480&&o<620&&t<-1620&&t>-1830||o>-232&&o<-20&&t>-120&&t<160||o>-124&&o<-62&&t>-445&&t<-290||o>28&&o<166&&t>1240&&t<1362||o>-38&&o<70&&t>-886&&t<-798))return!1;if(o>-38&&o<70&&t>-886&&t<-798)return o>47&&t<-856&&t>-884||t<-799.5&&t>-810.5&&o<40||e!==1&&Math.hypot(o-42.6,t+836)<6.5;if(Math.hypot(o-uo[0],t-uo[1])<8||Math.hypot(o-47,t-1262)<11||o>41&&o<46&&t>1287&&t<1292||[79.1,108.6,123.9,140.2,154.3].some(n=>Math.abs(o-n)<2.2&&t>1340&&t<1350)||o>-124&&o<-112&&t>-332&&t<-300)return!0;for(let[n,i]of[[xf,yf],[vf,_f],[bf,Mf],[wf,Sf],[Ia,Na],[La,Fa],[Da,Oa],[Ua,za]]){let s=o-n[0],r=t-n[1],c=Math.cos(i),a=Math.sin(i),l=Math.abs(s*c-r*a),f=s*a+r*c;if(f>-1&&f<9.6&&l<(e===.25?10.4:2.4))return!0}return!1};var ka=-3050,zs=250,Mi=[1232,1103,970,838,706,573,440,305,169,65,15,10,8,3.5,2.5,-1,4,4,3,3.5,6.5,8,9.5,9.5,11,15,20,22];var po={uRn:{value:null},uRd:{value:null},uRk:{value:0},uRday:{value:new B(1,1,1)},uAxT:{value:Mi}},Ef=`uniform float uAxT[${Mi.length}]; varying vec4 vAx; varying float vOut;`,Tf=`{ mat4 mq=modelMatrix;
#ifdef USE_INSTANCING
 mq=modelMatrix*instanceMatrix;
#endif
 vec3 o0=mq[3].xyz; float k0=clamp((o0.z+${-ka}.)/${zs}.,0.,${Mi.length-1.001}); int i0=int(k0); float a0=uAxT[i0],b0=uAxT[i0+1]; vAx.x=mix(a0,b0,k0-float(i0)); vAx.y=(b0-a0)/${zs}.; vAx.z=smoothstep(78.,44.,abs(o0.x-vAx.x))*step(-3040.,o0.z)*step(o0.z,3600.); vec2 hd=normalize(mq[2].xz+vec2(1e-5)); vAx.w=smoothstep(.2,.8,hd.y*hd.y); /* halls and garages stand far off the map and have lamps of their own */ vOut=step(abs(o0.x),5000.)*step(abs(o0.z),9000.); }`,Ha=`uniform sampler2D uRn,uRd; uniform float uRk; uniform vec3 uRday;
vec4 stRow(vec2 p,vec2 q,float y,float qy,float b){ float sd=q.x<0.?-1.:1.,d=min((30.-sd*clamp(p.x,-22.,22.))/max(abs(q.x),.02),150.),s=p.y+q.y*d,t=(y-1.2+qy*d)/30.; float fw=length(vec2(dFdx(s),dFdy(s))),l=clamp(max(b,log2(fw*.62+.001)),0.,6.); float v=sqrt(clamp((t+.1)/2.7,.0006,1.)); vec2 u=vec2((s+3040.)/6656.,(sd>0.?0.:.5)+clamp(v*.5,.008+.002*l*l,.492-.002*l*l)); vec4 c=vec4(0.); if(uNight>.01){ vec4 e=textureLod(uRn,u,l); c+=vec4(e.rgb*e.rgb*8.*uNight,e.a*uNight); } if(uNight<.99){ vec4 e=textureLod(uRd,u,l); c+=vec4(e.rgb*e.rgb*8.*uRday*(1.-uNight),e.a*(1.-uNight)); } return c*smoothstep(2.6,2.2,t); }
`,Af=`varying vec4 vAx; varying float vOut;
`+Ha+`vec4 street(vec3 p,vec3 Q,float b){ vec4 c=vec4(0.); /* straight down the street one side does not end where the other begins */ if(vAx.z>.01){ vec2 a=normalize(vec2(vAx.y,1.)); vec2 r=vec2(p.x-vAx.x,0.); vec2 q=vec2(Q.x*a.y-Q.z*a.x,Q.x*a.x+Q.z*a.y); float fx=smoothstep(0.,.16,abs(q.x)); c+=vAx.z*fx*stRow(vec2(r.x*a.y,p.z),q,p.y,Q.y,b); }
  if(vAx.z<.99){ vec4 e=vec4(0.); if(vAx.w>.01) e+=vAx.w*stRow(vec2(0.,mod(p.z,2400.)-600.),Q.xz,p.y,Q.y,b); if(vAx.w<.99) e+=(1.-vAx.w)*stRow(vec2(0.,mod(p.x,2400.)-600.),vec2(-Q.z,Q.x),p.y,Q.y,b); c+=e*.75*(1.-vAx.z); } return c; }`,Ga=`uniform float uAxT[${Mi.length}];
`+Ha+`vec3 axis(vec3 p){ float k=clamp((p.z+${-ka}.)/${zs}.,0.,${Mi.length-1.001}); int i=int(k); float a=uAxT[i],b=uAxT[i+1]; float x=mix(a,b,k-float(i)); return vec3(x,(b-a)/${zs}.,smoothstep(44.,27.,abs(p.x-x))*step(-3040.,p.z)*step(p.z,3600.)); }
vec2 along(vec3 ax,vec2 q){ vec2 a=normalize(vec2(ax.y,1.)); return vec2(q.x*a.y-q.y*a.x,q.x*a.x+q.y*a.y); }`;var Bs="float hh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }",Rf=o=>{for(let t in o)o[t].name=t;return o};function Va(o){let t=e=>new Ne(e);return Rf({road:he(t({map:o.road,normalMap:o.road_n,roughness:.9}),{key:"road",ground:1,glow:2.1,beam:2.4,uniforms:po,fh:`
uniform vec3 uHaze;
#define TAPS `+(o.few?2:4)+`
`+Ga+Bs,color:`float n1=vn(vWp.xz*.05),n2=vn(vWp.xz*.6),n3=vn(vWp.zx*.017+7.); float dc=distance(cameraPosition,vWp),ck=1.; if(dc<140.) ck=mix(texture2D(uDet,vWp.zx*.083).b,1.,smoothstep(90.,140.,dc)); float ck2=texture2D(uDet,vWp.xz*.37+.3).b; float crk=smoothstep(.40,.16,ck)*smoothstep(.40,.62,n3+n1*.35);
 vec2 pc=floor(vWp.xz/vec2(5.,9.)),pf=abs(fract(vWp.xz/vec2(5.,9.))-.5); float pr=hh(pc+3.),pin=step(.955,pr)*step(max(pf.x/(.28+.2*hh(pc)),pf.y/(.22+.25*hh(pc+9.))),1.),ped=step(.955,pr)*smoothstep(.06,.0,abs(max(pf.x/(.28+.2*hh(pc)),pf.y/(.22+.25*hh(pc+9.)))-1.));
 diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.333))),diffuseColor.rgb,.4)*vec3(2.02,1.97,1.90)*(.66+.42*n1+.16*n2)*(.82+.36*ck2); diffuseColor.rgb*=1.-.62*crk; diffuseColor.rgb*=1.-.30*pin; diffuseColor.rgb*=1.-.45*ped; float wt=smoothstep(.25,.85,n1*.7+n2*.35)*(.55+.45*vn(vWp.xz*vec2(3.1,.7))),fl0=smoothstep(.60,.70,vn(vWp.zx*vec2(.045,.16)+3.)*.72+n2*.30+.10*crk); diffuseColor.rgb*=1.-uNight*(.20*wt+.45*fl0);`,rough:"roughnessFactor*=mix(1.,.5,smoothstep(.1,.95,n1*.7+n2*.4)*(.35+.65*uNight)); roughnessFactor=mix(roughnessFactor,.45,crk*.7+pin*.25);",emit:`if(uNight>.02){ vec3 vd=normalize(cameraPosition-vWp); float cv=clamp(vd.y,0.,1.),gz=pow(1.-cv,3.2),F=.025+.975*pow(1.-cv,5.); float fl=fl0*uNight; vec3 ax=axis(vWp); ax.z*=step(.5,uRk); vec3 st=vec3(0.); if(ax.z<.99||cv>.0) for(int i=1;i<4;i++) st+=cityGlow(vWp-vec3(vd.x,0.,vd.z)*float(i)*8.5); totalEmissiveRadiance+=st*.27*gz*uNight*(.10+.95*max(wt,fl))*mix(1.,.45,ax.z);
 if(ax.z>.01){ vec3 Nw=inverseTransformDirection(normal,viewMatrix); vec3 N=normalize(vec3(Nw.x*mix(.16,.02,fl),1.,Nw.z*mix(.16,.02,fl))),Q=reflect(-vd,N); Q.y=max(Q.y,.004); vec2 q=along(ax,Q.xz),r=vec2((vWp.x-ax.x),vWp.z); float b=mix(2.3,.2,fl),sp=mix(.55,.05,fl); vec3 m=vec3(0.); float a=0.; for(int i=0;i<TAPS;i++){ float k=(float(i)+.5)/float(TAPS); vec4 c=stRow(r,q,1.2,Q.y*(1.+sp*(k-.3)*2.)+sp*.10*k,b); m+=c.rgb*(1.+3.2*max(c.r,max(c.g,c.b))); a+=c.a; } m=min(m/float(TAPS),vec3(5.)); a/=float(TAPS); m+=uHaze*(1.-a)*.25; totalEmissiveRadiance+=m*F*ax.z*uNight*mix(.22+.75*wt,1.15,fl); } }`}),walk:he(t({map:o.pave,normalMap:o.pave_n,normalScale:new ot(.8,.8),roughness:.78}),{key:"walk",ground:1,glow:1.25,fh:Bs,color:"float n1=vn(vWp.xz*.09),n2=vn(vWp.xz*.9); vec2 bg=abs(fract(vWp.xz/vec2(7.2,7.2))-.5); float ln=smoothstep(.445,.450,max(bg.x,bg.y)); vec3 gr=vec3(.30,.235,.20)*(.35+1.3*texture2D(uDet,vWp.xz*.42).g); vec3 pv=diffuseColor.rgb*vec3(2.55,2.32,2.02); diffuseColor.rgb=mix(pv,gr*1.25,ln)*(.80+.26*n1+.12*n2); float gum=smoothstep(.80,.86,vn(vWp.xz*9.))*.13; diffuseColor.rgb*=1.-gum;",rough:"roughnessFactor=mix(roughnessFactor*(.85+.25*n2),.38,ln*.8);",normal:"normal=normalize(mix(normal,nonPerturbedNormal,ln));"}),beds:he(t({map:o.soil,normalMap:o.soil_n,roughness:1}),{key:"beds",ground:1,uniforms:{uGr:{value:o.grass}},fh:"uniform sampler2D uGr;"+Bs,color:"float n1=vn(vWp.xz*.13),n2=vn(vWp.xz*1.9),n3=vn(vWp.xz*9.); float gr=smoothstep(.36,.52,n1+.12*n2)*step(-4500.,vWp.z); vec3 gt=texture2D(uGr,vWp.xz*.31).rgb; float gl=dot(gt,vec3(.35,.5,.15)); vec3 gs=mix(vec3(.10,.19,.035),vec3(.24,.32,.09),n2*.5+n1*.3)*(.25+3.*gl); diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.35,.92,.76),gs,gr);"}),stone:he(t({color:15130575,roughness:.62,vertexColors:!1}),{key:"stone",glow:1.5,color:"diffuseColor.rgb*=.80+.40*texture2D(uDet,vec2(vWp.x+vWp.z,vWp.y)*.5).r;"}),conc:he(t({color:12169894,roughness:.85,vertexColors:!0}),{key:"conc",fh:"uniform mediump sampler2DArray uWall;",color:"vec3 gn=abs(normalize(cross(dFdx(vWp),dFdy(vWp)))); vec2 cu=gn.y>.6?vWp.xz:gn.x>gn.z?vWp.zy:vWp.xy; diffuseColor.rgb*=texture(uWall,vec3(cu*.36,gn.y>.6?0.:4.)).rgb*2.5;"}),metal:he(t({color:16777215,roughness:.42,metalness:.65,vertexColors:!0}),{key:"metal"}),hedge:he(t({map:o.hedge,vertexColors:!0,roughness:.95}),{key:"hedge",glow:1.5,vh:Ra,v:"if(uSqN>.5&&transformed.y>.32) transformed.y=mix(transformed.y,.37+.06*fract(transformed.x*3.1+transformed.z*5.3),squash(transformed.xz));"}),dark:he(t({color:2829617,roughness:.5,metalness:.5}),{key:"dark"}),glow:new Ue({vertexColors:!0}),glass:new Ne({color:11125964,roughness:.08,metalness:.3,transparent:!0,opacity:.28,side:yn,depthWrite:!1})})}function wi(o=.35,t=3){let e=new Ue({vertexColors:!0});return e.name="gl"+o+"_"+t,e.customProgramCacheKey=()=>"gl"+o+t,e.onBeforeCompile=n=>{n.uniforms.uNight=ae.uNight,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=mix(${o.toFixed(2)},${t.toFixed(2)},uNight);`)},e}function Wa(o,t,e,n,i,s){var Pt;let r=(H,q,Z=1,j=0)=>{let $=new pe(H,q);return $.receiveShadow=!!Z,$.castShadow=!!j,$.matrixAutoUpdate=!1,o.add($),$},c=t.HB,a=s?380:210,l=(H,q,Z,j)=>{let[$,K,nt,tt]=t.b,rt=(ht,ft,mt)=>Math.abs(ht-mt)<.06&&Math.abs(ft-mt)<.06;return rt(H,Z,$)||rt(H,Z,nt)||rt(q,j,K)||rt(q,j,tt)};for(let H of[r(bn(t.road,0,.16),e.road),r(bn(t.walk,.15,.3),e.walk),r(bn(t.beds,.34,.3),e.beds)])H.renderOrder=60;let f=new xt,h=(H,q,Z,j,$)=>te(H,!1,(K,nt,tt,rt,ht,ft,mt,Lt)=>{if(l(K,nt,tt,rt))return;let Bt=$?-1:1,ne=(tt-K)*ft-(rt-nt)*ht>0!=!!$,Kt=[K,q,nt],ie=[tt,q,rt],Jt=[tt,Z,rt],ue=[K,Z,nt],Re=[[Lt,0],[Lt+mt,0],[Lt+mt,Z-q],[Lt,Z-q]];ne?f.quad(Kt,ie,Jt,ue,[ht*Bt,0,ft*Bt],Re,j):f.quad(ie,Kt,ue,Jt,[ht*Bt,0,ft*Bt],Re,j)});t.curb.forEach(H=>{h(H,-.02,.15,[1,.98,.94],1),h(H,-.02,.15,[1,.98,.94])});let u=(H,q,Z,j,$)=>{let K=cn(H,j);h(K,q,Z,$),h(H,q,Z,$,1);let nt=H.length/2;for(let tt=0;tt<nt;tt++){let rt=(tt+1)%nt;if(l(H[tt*2],H[tt*2+1],H[rt*2],H[rt*2+1]))continue;let ht=[H[tt*2],Z,H[tt*2+1]],ft=[H[rt*2],Z,H[rt*2+1]],mt=[K[rt*2],Z,K[rt*2+1]],Lt=[K[tt*2],Z,K[tt*2+1]],Bt=[[0,0],[0,0],[0,0],[0,0]];(ft[0]-ht[0])*(mt[2]-ht[2])-(mt[0]-ht[0])*(ft[2]-ht[2])<0?f.quad(ht,ft,mt,Lt,[0,1,0],Bt,$):f.quad(Lt,mt,ft,ht,[0,1,0],Bt,$)}};t.bedr.forEach(H=>u(H,0,.44,.2,[.92,.86,.76])),t.pools.forEach(H=>u(H.r,0,.62,.45,[1.12,1.06,.95]));let d=new xt;{let H=new Set;for(let K=0;K<t.boll.length;K+=2)for(let nt=-2;nt<3;nt++)for(let tt=-2;tt<3;tt++)H.add(Math.round(t.boll[K]/16)+nt+","+(Math.round(t.boll[K+1]/16)+tt));let q=s?77:5,Z=i?0:2200,j=()=>(q=q*16807%2147483647)/2147483647,$=K=>{let nt=Math.floor(K),tt=K-nt,rt=ft=>Math.abs(Math.sin(ft*127.1)*43758.5453)%1,ht=tt*tt*(3-2*tt);return rt(nt)+(rt(nt+1)-rt(nt))*ht};t.bedr.forEach((K,nt)=>{let tt=cn(K,-.85),rt=tt.length/2,ht=_n(K)>0?1:-1,ft=0;for(let mt=0;mt<rt&&Z>0;mt++){let Lt=(mt+1)%rt,Bt=tt[mt*2],ne=tt[mt*2+1],Kt=tt[Lt*2]-Bt,ie=tt[Lt*2+1]-ne,Jt=Math.hypot(Kt,ie),ue=Kt/Jt,Re=ie/Jt,Ks=K[Lt*2]-K[mt*2],g0=K[Lt*2+1]-K[mt*2+1];if(Jt<.5||Ks*Kt+g0*ie<=0){ft+=Jt||0;continue}let Mo=Re*ht,wo=-ue*ht,Zs=Math.max(1,Math.round(Jt/2.4));for(let Li=0;Li<Zs;Li++){let Kn=Jt*Li/Zs,Zn=Jt*(Li+1)/Zs,So=ft+(Kn+Zn)/2,x0=Math.floor(So/22),Ni=$(x0*3.7+nt*11.3),v0=$(So/11+nt*5.1),Fi=Bt+ue*(Kn+Zn)/2,Js=ne+Re*(Kn+Zn)/2;if(v0<.4||l(K[mt*2],K[mt*2+1],K[Lt*2],K[Lt*2+1])||Math.abs(Js-52.8)<6&&Fi>26&&Fi<50||Ba(Fi,Js,1)||!H.has(Math.round(Fi/16)+","+Math.round(Js/16)))continue;Z--;let wn=.68+Ni*.4,Sn=.85+j()*.2,Ke=(Ft,se,le)=>{let Fe=Ft?Zn:Kn;return[Bt+ue*Fe+Mo*se,le,ne+Re*Fe+wo*se]},Eo=(ft+Kn)/1.9,To=(ft+Zn)/1.9,Ao=(Ft,se,le,Fe,Ce,Jn,Qs)=>{let Ro=(se[1]-Ft[1])*(le[2]-Ft[2])-(se[2]-Ft[2])*(le[1]-Ft[1]),En=(se[2]-Ft[2])*(le[0]-Ft[0])-(se[0]-Ft[0])*(le[2]-Ft[2]),un=(se[0]-Ft[0])*(le[1]-Ft[1])-(se[1]-Ft[1])*(le[0]-Ft[0]);Ro*Ce[0]+En*Ce[1]+un*Ce[2]>0?d.quad(Ft,se,le,Fe,Ce,Jn,Qs):d.quad(Fe,le,se,Ft,Ce,Jn.slice().reverse(),Qs)},$s=(Ft,se)=>{for(let le=0;le<Ft.length-1;le++){let[Fe,Ce,Jn,Qs=0,Ro=1]=Ft[le],[En,un,Co,tu=0,eu=1]=Ft[le+1],js=Math.hypot(En-Fe,un-Ce)||1,y0=[-(un-Ce)/js*Mo,(En-Fe)/js+.25,-(un-Ce)/js*wo];Ao(Ke(0,Fe,Ce),Ke(1,Fe,Ce),Ke(1,En,un),Ke(0,En,un),y0,[[Eo,1-Jn],[To,1-Jn],[To,1-Co],[Eo,1-Co]],se)}};if(Ni<.72){$s([[-.44,.3,0],[-.47,wn-.12,.17],[-.33,wn,.2],[.33,wn,.33],[.47,wn-.12,.36],[.44,.3,.49]],[Sn,Sn*1.05,Sn*.9]);for(let[Ft,se]of[[0,-1],[1,1]])Ao(Ke(Ft,-.45,.3),Ke(Ft,.45,.3),Ke(Ft,.38,wn-.03),Ke(Ft,-.38,wn-.03),[ue*se,.2,Re*se],[[0,.95],[.45,.95],[.45,.6],[0,.6]],[Sn,Sn,Sn*.9])}Ni<.36?$s([[.42,.32,.52],[.46,.55,.64],[.66,.58,.84],[.8,.34,.98]],[1.15,1.1,1.1]):Ni>.72&&$s([[-.6,.33,.52],[-.45,.56,.62],[.1,.64,.8],[.6,.54,.9],[.76,.33,.98]],[1.15,1.1,1.1])}ft+=Jt}})}if(d.p.length)for(let H of bi(d.build(),420))r(H,e.hedge,1,0);let p=new xt,x=t.mark;for(let H=0;H<x.length;H+=6){let[q,Z,j,$,K,nt]=x.slice(H,H+6),tt=Math.hypot(j,$)||1,rt=-$/tt*K,ht=j/tt*K,ft=.012,mt=nt?[.86,.6,.12]:[.82,.81,.78];p.quad([q-j-rt,ft,Z-$-ht],[q-j+rt,ft,Z-$+ht],[q+j+rt,ft,Z+$+ht],[q+j-rt,ft,Z+$-ht],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],mt)}let b=he(new Ne({vertexColors:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),{key:"paint",name:"paint",ground:1,glow:1.3,fh:Bs,color:"float w1=texture2D(uDet,vWp.xz*.33).b,w2=vn(vWp.xz*.35); if(w1<.20+.16*w2) discard; diffuseColor.rgb*=.70+.22*w2+.25*w1;"});r(p.build(),b).renderOrder=61,r(bn(t.deck,c,.3),e.walk);let N=bn(t.deck,c-.62,.3),_=N.index.array;for(let H=0;H<_.length;H+=3){let q=_[H];_[H]=_[H+1],_[H+1]=q}let g=N.attributes.normal.array;for(let H=1;H<g.length;H+=3)g[H]=-1;N.setAttribute("color",new gt(new Float32Array(g.length).fill(.75),3)),r(N,e.conc,1,1),t.deckr.forEach(H=>{h(H,c-.62,c+.02,[.95,.92,.88]),h(H,c-.62,c+.02,[.95,.92,.88],1)});let m=new xt,E=new xt,T=new xt,w=(H,q,Z,j,$,K)=>{let nt=Z[0]-q[0],tt=Z[1]-q[1],rt=Z[2]-q[2],ht=Math.hypot(nt,tt,rt),ft=new Ot(j,$,ht),mt=new Nt().lookAt(new B(...Z),new B(...q),new B(0,1,0));ft.applyMatrix4(mt).translate((q[0]+Z[0])/2,(q[1]+Z[1])/2,(q[2]+Z[2])/2),H.geo(ft,K)},S=(H,q,Z)=>{let j=-(q[2]-H[2]),$=q[0]-H[0],K=Math.hypot(j,$)||1;E.quad(H,q,[q[0],q[1]+Z,q[2]],[H[0],H[1]+Z,H[2]],[j/K,0,$/K],[[0,0],[1,0],[1,1],[0,1]])},A=[.72,.74,.77];t.rail.forEach(H=>{for(let q=0;q+3<H.length;q+=2){let Z=[H[q],c,H[q+1]],j=[H[q+2],c,H[q+3]],$=Math.hypot(j[0]-Z[0],j[2]-Z[2]);if($<.1)continue;let K=(tt,rt)=>[tt[0],tt[1]+rt,tt[2]];w(m,K(Z,1.22),K(j,1.22),.07,.07,A),S(K(Z,.1),K(j,.1),1.05),w(T,K(Z,-.32),K(j,-.32),.62,.1,[1,.42,.75]);let nt=Math.ceil($/2.2);for(let tt=0;tt<=nt;tt++)m.box(Z[0]+(j[0]-Z[0])*tt/nt,c,Z[2]+(j[2]-Z[2])*tt/nt,.05,1.2,.05,0,A)}}),t.stairs.forEach(([H,q,Z,j,$,K,nt,tt])=>{Z>K&&([H,q,Z,j,$,K]=[j,$,K,H,q,Z]);let rt=Math.hypot(j-H,$-q),ht=Math.atan2(j-H,$-q),ft=Math.round((K-.15)/.178),mt=Math.cos(ht),Lt=-Math.sin(ht),Bt=tt?[.45,.47,.5]:[.94,.9,.84];for(let ne=0;ne<ft;ne++){let Kt=(ne+.5)/ft,ie=.15+(K-.15)*(ne+1)/ft;f.box(H+(j-H)*Kt,ie-.5,q+($-q)*Kt,nt*2,.5,rt/ft+.02,ht,Bt),tt||f.box(H+(j-H)*(Kt-.47/ft),ie-.03,q+($-q)*(Kt-.47/ft),nt*2,.034,.05,ht,[.4,.38,.36])}for(let ne of[-1,1]){let Kt=ne*(nt+.05),ie=[H+mt*Kt,.15,q+Lt*Kt],Jt=[j+mt*Kt,K,$+Lt*Kt],ue=(Re,Ks)=>[Re[0],Re[1]+Ks,Re[2]];w(m,ue(ie,1),ue(Jt,1),.1,.09,tt?[.08,.08,.09]:A),S(ue(ie,.05),ue(Jt,.05),.9),tt&&w(T,ue(ie,.12),ue(Jt,.12),.06,.06,[.5,.75,1])}}),t.piers.forEach(([H,q])=>{f.geo(new lt(.62,.62,c-.6,16).translate(H,(c-.6)/2,q),[.92,.88,.82]),f.box(H,c-1.3,q,2.4,.7,2.4,0,[.92,.88,.82])}),t.lifts.forEach(([H,q])=>{for(let[j,$]of[[-1,-1],[1,-1],[1,1],[-1,1]])m.box(H+j*1.2,0,q+$*1.2,.16,c+3.6,.16,0,A);m.box(H,c+3.5,q,2.8,.3,2.8,0,A),m.box(H,.15,q,2.2,.12,2.2,0,[.3,.3,.32]);let Z=[[-1.2,-1.2],[1.2,-1.2],[1.2,1.2],[-1.2,1.2]];for(let j=0;j<4;j++){let $=Z[j],K=Z[(j+1)%4];S([H+$[0],2.9,q+$[1]],[H+K[0],2.9,q+K[1]],c-2.9)}T.box(H,c+3.42,q,1.6,.06,1.6,0,[1,.9,.7])});let z=-.95;h(t.laker,z-.6,.15,[.86,.8,.7],1),h(t.laker,z-.6,.15,[.86,.8,.7]);let P=cn(t.laker,.32),y=new xt;{let H=P.length/2,q=0;for(let Z=0;Z<H;Z++){let j=(Z+1)%H,$=[P[Z*2],.15,P[Z*2+1]],K=[P[j*2],.15,P[j*2+1]],nt=Math.hypot(K[0]-$[0],K[2]-$[2]);if(nt<.05)continue;let tt=(ft,mt)=>[ft[0],ft[1]+mt,ft[2]];w(f,tt($,.98),tt(K,.98),.3,.13,[1.16,1.1,1]),w(f,tt($,.08),tt(K,.08),.34,.18,[1.16,1.1,1]);let rt=[-(K[2]-$[2])/nt,0,(K[0]-$[0])/nt];y.quad(tt($,.16),tt(K,.16),tt(K,.92),tt($,.92),rt,[[q,0],[q+nt,0],[q+nt,1],[q,1]],[1,1,1]);let ht=Math.floor((q+nt)/3.2)-Math.floor(q/3.2);for(let ft=1;ft<=ht;ft++){let mt=((Math.floor(q/3.2)+ft)*3.2-q)/nt;f.box($[0]+(K[0]-$[0])*mt,.1,$[2]+(K[2]-$[2])*mt,.42,1.12,.42,Math.atan2(rt[0],rt[2]),[1.16,1.1,1])}q+=nt}}let F=he(new Ne({color:14866886,roughness:.7,side:yn,alphaTest:.5}),{key:"balu",name:"balu",vh:"varying vec2 vU2;",v:"vU2=uv;",fh:"varying vec2 vU2;",color:"float bx=abs(fract(vU2.x*3.2)-.5), by=vU2.y; float pr=.13+.17*smoothstep(.02,.32,by)*(1.-smoothstep(.34,.72,by))+.10*((1.-smoothstep(.04,.10,by))+smoothstep(.90,.96,by)); diffuseColor.a=step(bx,pr); diffuseColor.rgb*=.55+.55*sqrt(max(0.,1.-pow(bx/pr,2.)));"});r(y.build(),F);let I=[...bi(f.build(),a).map(H=>r(H,e.conc,1,1)),...bi(m.build(),a).map(H=>r(H,e.metal,1,1))];I.forEach(H=>{H.userData.small=1});let v=r(E.build(),e.glass,0);v.renderOrder=4,r(T.build(),wi(.4,2.1),0);let M=[],R=[],D=(H,q)=>(H.userData.kd=q,M.push(H),H),L=(H,q,Z,j,$=1)=>{let K=new Oe(H,q,Z),nt=new Nt;for(let tt=0;tt<Z;tt++)j(nt,tt),K.setMatrixAt(tt,nt);return K.castShadow=!!$,K.receiveShadow=!0,K.matrixAutoUpdate=!1,Z&&(K.computeBoundingSphere(),o.add(K)),K},U=new xt;{let H=[.035,.05,.045],q=[1.1,1.1,1.08];for(let[Z,j,$]of[[0,.62,H],[.62,.7,q],[.7,.76,H],[.76,.84,q],[.84,.95,H]])for(let K=0;K<6;K++){let nt=K*1.0472,tt=nt+1.0472,rt=(ht,ft)=>[Math.cos(ht)*.105,ft,Math.sin(ht)*.105];U.quad(rt(tt,Z),rt(nt,Z),rt(nt,j),rt(tt,j),[Math.cos(nt+.52),0,Math.sin(nt+.52)],[[0,0],[1,0],[1,1],[0,1]],$)}for(let Z=0;Z<6;Z++){let j=Z*1.0472,$=j+1.0472;U.tri([0,1,0],[Math.cos($)*.105,.95,Math.sin($)*.105],[Math.cos(j)*.105,.95,Math.sin(j)*.105],[0,1,0],[0,0],[0,0],[0,0],[.5,.5,.5])}}let V=U.build(),C={};for(let H=0;H<t.boll.length;H+=2)(C[Pt=Math.floor(t.boll[H]/400)+","+Math.floor(t.boll[H+1]/130)]||(C[Pt]=[])).push(t.boll[H],t.boll[H+1]);let k=Object.values(C).map(H=>{let q=L(V,e.metal,H.length/2,(Z,j)=>Z.makeTranslation(H[j*2],.15,H[j*2+1]),0);return q.userData.small=1,q.userData.kd="boll",M.push(q),I.push(q),q}),O=[],G=[];for(let H=0;H<t.lamps.length;H+=5)(t.lamps[H+4]?G:O).push(t.lamps.slice(H,H+5));let W=new xt,Y=new xt;W.geo(new lt(.09,.15,9,8).translate(0,4.5,0),[.3,.3,.32]),W.geo(new lt(.22,.3,.7,8).translate(0,.35,0),[.3,.3,.32]),W.box(0,8.92,1.3,.1,.1,2.6,0,[.3,.3,.32]),W.box(0,8.8,2.7,.34,.14,.9,0,[.3,.3,.32]),Y.box(0,8.76,2.7,.26,.05,.74,0,[1,.82,.6]);let X=H=>(q,Z)=>{let j=H[Z];q.makeRotationY(Math.atan2(j[2],j[3])).setPosition(j[0],.15,j[1])},Q=wi(.3,5);D(L(W.build(),e.metal,O.length,X(O)),"lamp0"),D(L(Y.build(),Q,O.length,X(O),0),"lamp0h");let J=new xt,et=new xt;J.geo(new zt([[.2,0],[.2,.2],[.1,.35],[.07,.7],[.055,2.9],[.12,3],[.03,3.05]].map(H=>new ot(...H)),10),[.16,.2,.18]),et.geo(new Mt(.2,12,9).translate(0,3.22,0),[1,.86,.66]),D(L(J.build(),e.metal,G.length,X(G)),"lamp1"),D(L(et.build(),wi(.75,3.4),G.length,X(G),0),"lamp1h");let at=new xt,it=[];t.seg.forEach(H=>{if(!H.s||H.L<2)return;let q=H.p.length,Z=H.p[q-2],j=H.p[q-1],$=Z-H.p[q-4],K=j-H.p[q-3],nt=Math.hypot($,K),tt=$/nt,rt=K/nt,ht=-rt,ft=tt,mt=H.L*1.7+1.6;if(Z<t.b[0]+5||Z>t.b[2]-5||j<t.b[1]+5||j>t.b[3]-5)return;let Lt=Z+tt*1.5,Bt=j+rt*1.5;R.push([Lt+ht*mt,Bt+ft*mt]),at.geo(new lt(.11,.17,6.6,8).translate(Lt+ht*mt,3.3,Bt+ft*mt),[.42,.43,.45]),w(at,[Lt+ht*mt,6.3,Bt+ft*mt],[Lt-ht*mt*.25,6.6,Bt-ft*mt*.25],.13,.13,[.42,.43,.45]);for(let ne of[.6,.15,-.2]){let Kt=Lt+ht*mt*ne,ie=Bt+ft*mt*ne,Jt=Math.atan2(-tt,-rt);at.box(Kt,5.35,ie,.42,1.18,.24,Jt,[.1,.1,.1]),it.push([Kt-tt*.14,5.94,ie-rt*.14,Jt,H.s])}});for(let H of bi(at.build(),a))I.push(r(H,e.metal,1,1)),I[I.length-1].userData.small=1;let ut=new Ue({toneMapped:!0}),ct=new Gt(.15,12),pt=new Tt,yt=new Nt,wt=[];ut.name="signal";let Ct=-1,Wt=H=>{let q=new Oe(ct,ut,Math.max(1,H.length*3));q.count=H.length*3,H.forEach((j,$)=>{for(let K=0;K<3;K++)yt.makeRotationY(j[3]).setPosition(j[0],j[1]+(1-K)*.36,j[2]),q.setMatrixAt($*3+K,yt),q.setColorAt($*3+K,pt.setRGB(.02,.02,.02))}),q.frustumCulled=!1,o.add(q);let Z={m:q,heads:H};return wt.push(Z),Ct=-1,Z};s||Wt(it);let xe=new Ne({color:2795448,roughness:.06,metalness:.1,normalMap:n.rip,normalScale:new ot(.35,.35)}),It=[];t.pools.forEach(H=>It.push(bn(H.t,.46,.2)));{let H=new xt;It.forEach(q=>H.geo(q)),H.p.length&&r(H.build(),he(xe,{key:"pool",name:"pool",emit:"totalEmissiveRadiance+=vec3(.05,.42,.5)*uNight*.8;"}),1)}return{LY:z,bol:k,small:I,heads:it,hard:M,masts:R,addHeads:Wt,dropHeads(H){wt.splice(wt.indexOf(H),1)},signal(H){let q=H%60;return[0,q<30?2:q<33.5?1:0,q>35&&q<56?2:q>=56&&q<59?1:0]},lights(H){let q=this.signal(H),Z=q[1]*3+q[2];if(Z===Ct)return;Ct=Z;let j=[[3.6,.12,.06],[3.4,1.7,.1],[.15,3.2,.9]];wt.forEach(({m:$,heads:K})=>{K.forEach((nt,tt)=>{let rt=q[nt[4]];for(let ht=0;ht<3;ht++){let ft=ht===0&&rt===0||ht===1&&rt===1||ht===2&&rt===2;$.setColorAt(tt*3+ht,ft?pt.setRGB(...j[ht]):pt.setRGB(.03,.03,.03))}}),K.length&&($.instanceColor.needsUpdate=!0)})}}}var mo=o=>new Tt(o),Yn={lago:[15127476,3486254,[4.4,3.3,.5,.8],[0,.34,.45,1],16766880],lagopod:[14467482,5982778,[5.2,5.6,.5,.6],[2,.8,.3,1],16759134],lumiere:[14207406,5200486,[3.6,3.2,.46,.6],[0,.45,.6,1],10470399],lumpod:[13482907,4866360,[4.4,5,.52,.66],[2,.85,.35,1],16764538],imperator:[15394523,6256264,[4,3.3,.58,.58],[0,.44,.5,1],13623551],imppod:[15525850,5919044,[6,6.2,.44,.62],[2,.7,.3,1],16767392],nova:[3095112,4086390,[3.3,3.4,.86,.8],[1,.4,.8,0],10189823],novapod:[3553860,4018280,[4.2,5,.9,.86],[1,.7,.8,0],11562239],rosada:[14268070,6968672,[3.6,3.1,.7,.5],[0,.4,1.2,0],16731533],rospod:[13933198,5913156,[4.6,5.2,.6,.6],[2,.8,1.4,0],16727430],spur:[12167315,5917244,[3.7,3.1,.62,.52],[0,.4,.9,0],16743226],spurpod:[11047292,4864560,[5,5.4,.55,.62],[2,.8,1.1,0],16747068],star:[9076854,5595242,[3.6,3.15,.72,.6],[0,.42,1.1,0],16727916],starpod:[8220520,4339002,[5,5.2,.7,.7],[2,.85,1.4,0],16731002],glass:[4280412,4679807,[1.7,3.6,.93,.84],[1,.38,.4,0],13624575],metal:[11120308,5530479,[5,6,.9,.8],[1,.75,.3,0],15266047],guitar:[10466502,1863604,[2.4,3.5,.985,.9],[1,.3,.2,0],4172031],velvet:[7035747,4867156,[3.6,3.4,.6,.66],[0,.55,1.2,1],14121983],loop:[13225425,5070964,[3.6,3.1,.66,.56],[0,.42,1.1,0],5093631],shop:[12033926,4997176,[4.2,4.6,.72,.68],[2,.9,.9,0],16755021],plain:[11904656,5130820,[4.4,4.2,.5,.5],[2,.6,.2,0],16761466],park:[10721933,1381914,[8,3.1,.94,.42],[3,.6,0,0],16777215],redwall:[12587528,14162960,[2.6,3.5,.97,.94],[1,.12,0,0],16724e3],verde:[14672092,4870228,[3.6,3.1,.46,.5],[0,.36,.3,0],16769712],awning:[16777215,16777215,[4,4,.5,.5],[0,.4,0,.4],16777215],aria:[11844290,2896701,[4.2,3.4,1.02,.66],[1,.3,.1,0],16054527],veer:[4869198,14721052,[1.5,3.4,.94,.88],[1,.22,.2,.3],16765562],floodb:[16777215,16777215,[4,4,.5,.5],[0,.1,0,0],16767400],flood:[16777215,16777215,[4,4,.5,.5],[0,.1,0,0],16773336],castle:[15328990,3948616,[3.9,3.05,.34,.5],[0,.4,.2,0],16761466],bronze:[4995110,10251324,[1.9,3.6,.96,.8],[1,.21,.25,0],16752720],emerald:[1206606,471852,[7,2.97,1.02,.6],[1,.16,.6,0],1638250],azure:[15002094,2060208,[7,3.1,1.02,.68],[1,.3,.6,0],4172031],ivory:[14273716,2762272,[5.6,5,.018,.94],[0,.12,.3,0],16767392],nygreen:[2054736,2059870,[2.2,3.4,.94,.8],[1,.35,.5,0],3800986],ruby:[9198160,7233630,[1.9,3.5,.96,.82],[1,.3,.3,0],16730684],stripe:[15789030,5914672,[9,3.2,1.02,.46],[1,.35,.5,0],16744400],venezia:[14271392,4867648,[3.6,3.2,.44,.62],[0,.45,.5,1],16765066],nypale:[14077380,4079688,[2.6,3.5,.5,.74],[0,.13,.4,0],16769712],nywhite:[15657696,3356220,[3.2,3.4,.5,.5],[0,.13,.4,0],16777215],nypink:[12879476,4866120,[5,3.4,.86,.42],[0,.13,.3,0],16751994],nypurple:[12098154,5119036,[2.4,3.4,.86,.84],[1,.13,.4,0],13660415],nyblue:[15132906,3828374,[3.4,3.4,.74,.6],[0,.13,.3,0],10473727],nybeige:[14070915,4866616,[3.8,3.4,.42,.5],[0,.13,.3,0],16765066],nybrown:[9067062,1972762,[2,3.5,.6,.84],[0,.13,.3,0],16752717],nyteal:[2054758,2122094,[2.2,3.5,.94,.86],[1,.35,.3,0],6283519],nydark:[2895411,2764342,[2.6,3.5,.9,.8],[1,.35,.3,0],16777215],pearl:[15986921,12172476,[9.5,3.1,.006,.94],[0,.1,.2,0],16770760],pearlp:[15722980,12169394,[9.5,3.1,.006,.94],[1,.1,.3,0],16740276],pearlb:[15856110,11581116,[9.5,3.1,.006,.94],[1,.1,.3,0],9075967],olive:[9278552,3948600,[3.6,3.1,.4,.5],[0,.3,.2,0],15269808],harrah:[15855334,4945030,[4.5,3,.56,.72],[0,.4,.3,0],16769208],horse:[15790060,2566447,[4.3,2.95,.84,.94],[1,.46,.4,0],16751194],flam:[15328736,3091505,[5.6,3,.95,.6],[1,.4,.66,0],16734888],holly:[15854557,2896440,[5,3.1,.38,.84],[0,.4,.4,1],16767400],linq:[4154040,1316895,[4.3,2.95,.9,.86],[0,.35,.3,.12],7317759],linq2:[15789802,4608606,[4.1,2.95,.6,.5],[0,.35,.3,0],12571903],vene:[15786955,3958416,[4.7,3.2,.44,.9],[0,.45,.5,.72],16765066],palaz:[15985108,4286092,[4.5,3.2,.5,.86],[0,.45,.5,.62],16764800],treas:[15984348,5662318,[5.2,3.1,.42,.7],[0,.42,.5,.82],16756874],caes:[15986920,4016724,[4.6,3.3,.44,.84],[0,.44,.5,1],13623551],manda:[14208692,7637140,[1.9,3.5,.56,.78],[1,.3,.2,0],16773328],fontp:[15133422,3895198,[16,6.4,.72,.22],[1,.5,.4,0],8372479],fonta:[3698844,1728415,[1.8,3.5,.95,.9],[1,.3,.4,0],6272255],vdara:[10468032,2383983,[6,3.6,1.02,.64],[1,.3,.2,0],12577023],elara:[3831720,2388150,[1.9,3.6,.95,.92],[1,.3,.3,0],8373503],chat:[15326918,3028024,[4.6,3.1,.34,.9],[0,.42,.4,1],16767392],turn:[14868180,5079944,[5.6,3.5,.84,.56],[0,.4,.3,0],14217471],circ:[16118510,3816e3,[3.5,2.95,.42,.58],[0,.4,.4,1],16761052],copper:[5523020,6968152,[1.9,3.6,.965,.86],[1,.13,.25,.47],16752720],bay:[13215824,16763742,[1.9,3.5,.95,.88],[1,.22,.3,0],16768922],samba:[5510956,3547472,[2.3,3.3,.94,.86],[1,.14,.25,.47],16726620],sambapod:[14470580,4864564,[5.4,5.2,.5,.6],[2,.7,.4,0],16734780],onyx:[2303532,1054239,[2,3.4,.95,.9],[1,.26,.2,0],11116799],sand:[14271386,9074256,[9,7,.01,.94],[0,.1,.2,0],16767392],crom:[8210232,11831884,[4,3,.5,.74],[0,.55,.3,0],16758861],cosmo:[13489107,1581098,[6,3.35,1.02,.52],[1,.34,.5,0],7310335],campa:[9386544,6234652,[3.4,9,.16,1.02],[0,.19,.69,0],16756864],adven:[11950712,10231626,[3.2,3.2,.93,.93],[1,.2,.2,0],16732042],wine:[3811884,3942960,[2.2,3.5,.96,.9],[1,.3,.3,0],16734794],far1:[13086866,5591886,[4,3.2,.55,.52],[0,.4,.5,0],16758629],far2:[7236200,5005168,[3,3.4,.84,.74],[1,.4,.6,0],10473727],far3:[14209734,5991028,[4,3.2,.6,.5],[0,.36,.5,0],16752010],gold:[11899455,14724660,[1.8,3.5,.95,.88],[1,.3,.6,0],16764779]},Cf={27858550:"bay",118347176:"bay",27831695:"verde",134930092:"aria",134930090:"aria",134930088:"aria",52134834:"veer",52134835:"veer",115661800:"nybrown",115661792:"nywhite",115661807:"nywhite",115661791:"nybeige",115661799:"nybeige",115661795:"nyblue",115661797:"nygreen",115661801:"nydark",115661798:"nypink",115661805:"nypurple",115661796:"nypale",115661806:"nypale",115661802:"nyteal",115661793:"venezia",27727143:"azure",30424125:"palaz",30618090:"vene",111322067:"vene",180584269:"venezia",115774497:"venezia",111367819:"venezia",27727145:"treas",27897922:"horse",27897921:"horse",115766957:"flam",115766962:"flam",116761280:"flam",61239326:"crom",134921373:"holly",134921379:"holly",134921371:"holly",115773426:"linq",128632721:"harrah",111367828:"harrah",43875964:"campa",134944648:"caes",126267789:"caes",1176928048:"caes",134795273:"cosmo",27897905:"cosmo",52194829:"manda",134932949:"vdara",52175577:"vdara",134932948:"vdara",1582512320:"elara",133879041:"elara",276427203:"chat",358923855:"chat",27897911:"chat",316303708:"wine",134068318:"fonta",134068317:"fontp",543641007:"fontp",135332957:"circ",135332955:"circ",135332961:"circ",135332956:"circ",134677416:"turn",134677425:"turn",543641002:"turn",134068316:"turn",134951692:"turn",136516669:"onyx",136516672:"onyx",136516665:"onyx",136516662:"onyx",136516661:"onyx",136516674:"onyx",136516663:"onyx",136520124:"onyx",136520112:"onyx",136520109:"onyx",136520118:"onyx",136520114:"onyx",136520110:"onyx",136520119:"onyx",399368723:"sand"},Pf={horse:o=>o<13?"pearlb":"",flam:o=>o<23?"pearlp":"",harrah:o=>o>11&&o<20?"pearl":"",linq:(o,t)=>t<-.8&&o>15&&o<50?"":o<22?"pearl":"linq2",wine:o=>o<22.6?"redwall":"",verde:o=>o<21?"olive":"",circ:o=>o<21&&o>12?"pearl":""},Ei=Object.keys(Yn),If={lago:[1,3.2],lagopod:[1,3],lumiere:[1,3.2],lumpod:[1,3],venezia:[1,3.2],nybeige:[1,3.2],spur:[1,3],spurpod:[1,3],imperator:[2,2.8],imppod:[2,2.6],stripe:[2,2.8],nywhite:[2,2.8],nypink:[6,2.6],nybrown:[4,3],floodb:[3,2.2],shop:[3,2.2],glass:[4,3],guitar:[4,3],metal:[4,3],loop:[4,3],park:[4,3.2],plain:[4,3.2],aria:[4,3],verde:[4,3.2],nova:[5,2.6],novapod:[5,2.6],velvet:[5,2.6],nydark:[5,2.6],starpod:[5,2.6],bronze:[5,2.6],copper:[5,2.6],bay:[5,2.6],samba:[5,2.6],sambapod:[1,3],rosada:[6,2.6],rospod:[6,2.4],star:[6,2.6],castle:[7,3],fontp:[2,3.2],pearl:[2,3.2],pearlp:[2,3.2],pearlb:[2,3.2],olive:[4,3.2],harrah:[2,3],horse:[4,3],flam:[4,3],holly:[1,3.2],linq:[4,3],linq2:[2,3],vene:[1,3.2],palaz:[1,3.2],treas:[1,3.2],caes:[2,2.8],chat:[1,3.2],turn:[7,3],circ:[7,3],sand:[1,2.6],crom:[6,2.6],cosmo:[4,3],campa:[3,2.2],manda:[4,3],ivory:[2,2.8],nypale:[7,3]},_t=Object.fromEntries(Ei.map((o,t)=>[o,t]));var Lf="attribute vec4 aS; attribute vec2 aF; flat varying vec4 vS; varying vec3 vN; varying vec2 vUvc; varying float vStreet,vFl; flat varying vec4 vWa,vGa,vBa,vNa; flat varying vec2 vMt; uniform highp sampler2D uSty;",Nf=`flat varying vec4 vS; varying vec3 vN; uniform float uFly; uniform vec3 uSunD,uSunC; flat varying vec4 vWa,vGa,vBa,vNa; flat varying vec2 vMt; uniform mediump sampler2DArray uWall,uWallN;
  uniform sampler2D uShop;
  vec4 shopAt(float k,vec2 u,vec2 gx,vec2 gy){ vec2 S=vec2(.25,.1875); u=clamp(u,.008,.992); return textureGrad(uShop,vec2((mod(k,4.)+u.x)*S.x,1.-(floor(k/4.)+1.-u.y)*S.y),gx*S,gy*S); }
  float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
  float fGl=0.,fRo=.86,fLd=1.; vec2 fUv=vec2(0.); vec3 fEm=vec3(0.); vec2 fNr=vec2(0.);
  float bandf(float x,float a,float b,float w){ return clamp((x-a)/w+.5,0.,1.)*(1.-clamp((x-b)/w+.5,0.,1.)); }
  /* a lit room behind the glass: one box per bay, seen in true perspective */
  vec3 room(vec2 uv,vec2 cell,vec3 vd,float seed,float kind,float mir,vec2 gx,vec2 gy,out float dep){ vec3 p=vec3(uv,0.); vec3 d=vec3(vd.xy/cell,max(vd.z,.05)/(cell.x*1.5)); d.x+=d.x<0.?-1e-3:1e-3; d.y+=d.y<0.?-1e-3:1e-3; vec3 t=vec3((step(0.,d.x)-p.x)/d.x,(step(0.,d.y)-p.y)/d.y,1./d.z); float m=min(t.x,min(t.y,t.z)); vec3 q=p+d*m; dep=q.z;
    vec3 a=.45+.4*cos(6.283*(seed*vec3(1.,1.3,.8)+vec3(.02,.12,.22))); a=mix(vec3(.95,.70,.42),a,.55); vec3 col; if(m==t.y) col=d.y<0.?vec3(.36,.24,.17)*(.8+.3*step(.5,fract(q.x*3.)+0.)):vec3(1.05,.95,.8)*(1.+1.6*step(abs(fract(q.x*3.)-.5),.12)*step(abs(fract(q.z*3.)-.5),.2)); else if(m==t.x) col=sqrt(shopAt(mod(kind,10.),vec2(d.x>0.?q.z*.98:1.-q.z*.98,q.y),gx,gy).rgb)*.8; else { vec2 u=q.xy; if(mir>0.) u.x=1.-u.x; col=sqrt(shopAt(mod(kind,10.),u,gx,gy).rgb)*1.02; }
    col*=1.-.38*q.z; vec2 w=p.xy+d.xy*(.16/d.z); if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){ if(mir>0.) w.x=1.-w.x; vec4 f=shopAt(10.+mod(kind,6.),w,gx,gy); col=mix(col,sqrt(f.rgb),smoothstep(.3,.7,f.a)); } return col; }`,Ff=`{ float seed=vS.y,H=vS.z,part=vS.w; vec2 q=vUvc; vec3 wall=vWa.rgb*(.94+.12*seed), gl=vGa.rgb; vec4 B=vBa,K=vec4(vWa.w,vGa.w,vNa.w,vS.x); float fw=max(fwidth(q.x),1e-4),fh=max(fwidth(q.y),1e-4);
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
  }`,Si=null,Df=()=>{if(Si)return Si;let o=new Float32Array(Ei.length*20);return Ei.forEach((t,e)=>{let n=Yn[t],i=If[t]||[0,2.6],s=mo(n[0]),r=mo(n[1]),c=mo(n[4]);o.set([s.r,s.g,s.b,n[3][0],r.r,r.g,r.b,n[3][1],...n[2],c.r,c.g,c.b,n[3][2],i[0],1/i[1],n[3][3],0],e*20)}),Si=new nn(o,5,Ei.length,qn,Wn),Si.needsUpdate=!0,Si};function ks(o){let t=e=>o===1?e.replace("texture(uWall,vec3(fUv,vMt.x)).rgb","vec3(.4)").replace("texture(uWallN,vec3(fUv,vMt.x)).rgb","vec3(.5,.5,.8)"):o===2?e.replace("fp<.05","false"):e;return he(new Ne({roughness:1,metalness:0,vertexColors:!0,envMapIntensity:1}),{key:"city"+(o||""),name:o?"":"facade",uniforms:{uSunD:ae.uSunD,uSunC:ae.uSunC,uFly:ae.uFly,uShop:ae.uShop,uSty:{value:Df()}},vh:Lf,v:`int S=int(aS.x+.5); vWa=texelFetch(uSty,ivec2(0,S),0); vGa=texelFetch(uSty,ivec2(1,S),0); vBa=texelFetch(uSty,ivec2(2,S),0); vNa=texelFetch(uSty,ivec2(3,S),0); vec4 sx=texelFetch(uSty,ivec2(4,S),0); vMt=sx.xy; if(S==${_t.shop}) vMt=aS.y<.36?vMt:aS.y<.6?vec2(0.,.4):aS.y<.8?vec2(1.,.33):vec2(6.,.4); vS=vec4(sx.z,aS.yzw); vN=normal; vUvc=uv; vStreet=aF.x; vFl=aF.y;`,fh:"varying vec2 vUvc; varying float vStreet,vFl;"+Nf,color:t(Ff),rough:t("vec3 wn=vec3(.5,.5,.85); if(fLd>.35) wn=mix(wn,texture(uWallN,vec3(fUv,vMt.x)).rgb,fLd); roughnessFactor=mix(clamp(wn.b*.95,.3,.95),fRo,fGl);"),normal:"if(fLd>.01&&abs(vN.y)<.5){ vec3 vT=normalize((viewMatrix*vec4(normalize(vec3(-vN.z,1e-4,vN.x))*vFl,0.)).xyz),vB=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); normal=normalize(normal+(vT*(wn.x-.5)+vB*(wn.y-.5))*2.2*(1.-fGl)); }",metal:"metalnessFactor=fGl*.55;",emit:"totalEmissiveRadiance+=fEm; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+.04,fGl*.6);"})}var Xn={aS:4,aF:2};function qa(o,t,e,n,i,s,r,c,a){let l=Pf[Ei[s]],f=n,h=i-n,u=(_,g,m,E,T)=>({aS:[(l&&_t[l(m,E,T)])??s,r,h,0],aF:[c,g]});t.forEach((_,g)=>te(_,g>0,(m,E,T,w,S,A,z,P)=>{let y=[S,0,A],F=(T-m)*-A+(w-E)*S>0?1:-1,I=1,v=[m,f,E],M=[T,f,w],R=[T,i,w],D=[m,i,E],L=(T-m)*A-(w-E)*S>0,U=[[P,0],[P+z,0],[P+z,h],[P,h]],V=u(0,F,z,S,A);L?o.quad(v,M,R,D,y,U,[1,1,1],V):o.quad(M,v,D,R,y,[U[1],U[0],U[3],U[2]],[1,1,1],V)}));let d=t.flat(),p={aS:[s,r,h,1],aF:[0,1]},x=[0,1,0],b=(_,g)=>[d[_*2],g,d[_*2+1]],N=(_,g)=>{for(let m=0;m<e.length;m+=3){let[E,T,w]=[e[m],e[m+1],e[m+2]],S=b(E,_),A=b(T,_),z=b(w,_),y=(A[0]-S[0])*(z[2]-S[2])-(z[0]-S[0])*(A[2]-S[2])>0!=!!g?[S,z,A]:[S,A,z];o.tri(y[0],y[1],y[2],g?[0,-1,0]:x,[0,0],[0,0],[0,0],[1,1,1],p)}};N(i-(a?.02:0)),n>.5&&N(n,1)}function At(o,t,e,n,i,s,r,c=[1,1,1]){if(t.length<6||t.length>400)return;let a=cn(t,i),l=t.length/2,f={aS:[s,r,n,2],aF:[0,1]};te(a,!1,(u,d,p,x,b,N)=>{let _=(p-u)*N-(x-d)*b>0,g=[u,e,d],m=[p,e,x],E=[p,e+n,x],T=[u,e+n,d],w=[[0,0],[1,0],[1,1],[0,1]];_?o.quad(g,m,E,T,[b,0,N],w,c,f):o.quad(m,g,T,E,[b,0,N],w,c,f)});let h=_n(t)>0;for(let u=0;u<l;u++){let d=(u+1)%l,p=[t[u*2],e+n,t[u*2+1]],x=[t[d*2],e+n,t[d*2+1]],b=[a[d*2],e+n,a[d*2+1]],N=[a[u*2],e+n,a[u*2+1]],_=[[0,0],[0,0],[0,0],[0,0]],g=m=>[m[0],e,m[2]];h?o.quad(p,x,b,N,[0,1,0],_,c,f):o.quad(N,b,x,p,[0,1,0],_,c,f),h?o.quad(g(N),g(b),g(x),g(p),[0,-1,0],_,c,f):o.quad(g(p),g(x),g(b),g(N),[0,-1,0],_,c,f)}}function ge(o,t,e,n,i,s){let r=cn(t,i);te(r,!1,(c,a,l,f,h,u)=>{let d=(l-c)*u-(f-a)*h>0,p=[c,e,a],x=[l,e,f],b=[l,e+n,f],N=[c,e+n,a],_=[[0,0],[1,0],[1,1],[0,1]];d?o.quad(p,x,b,N,[h,0,u],_,s):o.quad(x,p,N,b,[h,0,u],_,s)})}var Mn=(o,t,e,n,i,s)=>{let[r,c,a]=t,l=[(c[1]-r[1])*(a[2]-r[2])-(c[2]-r[2])*(a[1]-r[1]),(c[2]-r[2])*(a[0]-r[0])-(c[0]-r[0])*(a[2]-r[2]),(c[0]-r[0])*(a[1]-r[1])-(c[1]-r[1])*(a[0]-r[0])],f=l[0]*e[0]+l[1]*e[1]+l[2]*e[2]<0,h=Math.hypot(...l)||1,u=l.map(x=>(f?-x:x)/h),d=f?[...t].reverse():t,p=s?f?[...s].reverse():s:t.map(()=>[0,0]);t.length===3?o.tri(d[0],d[1],d[2],u,p[0],p[1],p[2],n,i):o.quad(d[0],d[1],d[2],d[3],u,p,n,i)},Xa=o=>{let t=o.length/2,e=0,n=1,i=0;for(let h=0;h<t;h++){let u=(h+1)%t,d=o[u*2]-o[h*2],p=o[u*2+1]-o[h*2+1],x=Math.hypot(d,p);x>e&&(e=x,n=d/x,i=p/x)}let s=1e9,r=-1e9,c=1e9,a=-1e9;for(let h=0;h<t;h++){let u=o[h*2]*n+o[h*2+1]*i,d=-o[h*2]*i+o[h*2+1]*n;s=Math.min(s,u),r=Math.max(r,u),c=Math.min(c,d),a=Math.max(a,d)}let l=(s+r)/2,f=(c+a)/2;return{A:(r-s)/2,B:(a-c)/2,P:(h,u,d)=>[(h+l)*n-(d+f)*i,u,(h+l)*i+(d+f)*n],N:(h,u,d)=>[h*n-d*i,u,h*i+d*n],ry:Math.atan2(-i,n)}};function Uf(o,t,e,n){let i=Xa(t),s=i.A+.8,r=i.B+.8,c=[.5,.045,.03],a=[1,.985,.95],l=(f,h,u,d)=>{for(let p of[1,-1])Mn(o,[i.P(f-h,u,p*r),i.P(f+h,u,p*r),i.P(f,u+d,p*r)],i.N(0,0,p),a,n),Mn(o,[i.P(f-h*.72,u+d*.1,p*(r+.12)),i.P(f+h*.72,u+d*.1,p*(r+.12)),i.P(f,u+d*.8,p*(r+.12))],i.N(0,0,p),[.8,.77,.7],n),Mn(o,[i.P(f+p*(h+.8),u-.3,-r-.8),i.P(f+p*(h+.8),u-.3,r+.8),i.P(f,u+d+.5,r+.8),i.P(f,u+d+.5,-r-.8)],i.N(p*d,h,0),c,n);o.box(...i.P(f,e,0),h*2,u-e,r*2,i.ry,a,n)};for(let f of[1,-1])Mn(o,[i.P(-s,e+1,f*r),i.P(s,e+1,f*r),i.P(s,e+6,0),i.P(-s,e+6,0)],i.N(0,r,f*5),c,n);for(let f of[1,-1])Mn(o,[i.P(f*s,e+1,-r),i.P(f*s,e+1,r),i.P(f*s,e+6,0)],i.N(f,0,0),a,n);o.box(...i.P(0,e,0),s*2,1.1,r*2,i.ry,a,n),l(0,s*.27,e+6,s*.105);for(let f of[1,-1])l(f*s*.81,s*.17,e+3,s*.07)}function Of(o,t,e,n){let i=Xa(t),s=i.P(0,0,0),r=Math.min(i.A,i.B)*2,c=[1,.96,.88],a=(u,d,p,x,b=0,N=0,_=d)=>{let g=i.P(b,u,N);o.box(g[0],u,g[2],d,p,_,i.ry,x,n)};a(e-.4,r+1.6,1.4,c),a(e+1,r-.4,2.4,c),a(e+3.4,r-3.2,7.6,[.1,.08,.07]);for(let u=0;u<5;u++)for(let d of[-1,1]){let p=(u/4-.5)*(r-1.6);a(e+3.4,1,7.6,c,p,d*(r/2-.9)),a(e+3.4,1,7.6,c,d*(r/2-.9),p)}a(e+11,r+1.2,1.5,c),a(e+12.5,r-2,7,[.52,.1,.075]);for(let u of[-1,1])a(e+13.6,(r-2)*.62,4.6,c,0,u*(r/2-.96),.3),a(e+13.6,.3,4.6,c,u*(r/2-.96),0,(r-2)*.62);a(e+19.5,r-.6,1,c);let l=e+20.5,f=(r-2.4)/2,h=[s[0],e+33.6,s[2]];for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1]])Mn(o,[i.P(u*f-d*f,l,d*f+u*f),i.P(u*f+d*f,l,d*f-u*f),h],i.N(u,.4,d),[.3,.46,.38],n);o.geo(new me(.9,3.2,8).translate(s[0],e+34.6,s[2]),[1.5,1,.25],n),o.geo(new Mt(.6,8,6).translate(s[0],e+36.6,s[2]),[1.5,1,.25],n)}function zf(o,t){let e=t.length/2,n=0,i=0,s=0;for(let h=0;h<e;h++){let u=(h+1)%e,d=t[h*2]*t[u*2+1]-t[u*2]*t[h*2+1];s+=d,n+=(t[h*2]+t[u*2])*d,i+=(t[h*2+1]+t[u*2+1])*d}n/=3*s,i/=3*s;let r=[[1,0],[1,7],[.97,13],[.88,20],[.72,26],[.5,30.5],[.34,32.5],[.33,38],[.25,41.5],[.12,43.4],[0,44]],c=40,a=[];for(let h=0;h<c;h++){let u=h/c*6.2832,d=Math.cos(u),p=Math.sin(u),x=0;for(let b=0;b<e;b++){let N=(b+1)%e,_=t[b*2]-n,g=t[b*2+1]-i,m=t[N*2]-n,E=t[N*2+1]-i,T=d*(E-g)-p*(m-_);if(Math.abs(T)<1e-6)continue;let w=(_*(E-g)-g*(m-_))/T,S=(_*p-g*d)/T;w>0&&S>=0&&S<=1&&(x=Math.max(x,w))}a.push([d,p,x])}let l=a.reduce((h,u)=>h+u[2],0)/c;for(let h of a)h[2]=h[2]*.55+l*.45>h[2]?h[2]:h[2]*.55+l*.45;let f=(h,u)=>{let d=a[h%c],p=d[2]*r[u][0];return[n+d[0]*(u>5?l*r[u][0]:p),r[u][1],i+d[1]*(u>5?l*r[u][0]:p)]};for(let h=0;h<r.length-1;h++)for(let u=0;u<c;u++){let d=f(u,h),p=f(u+1,h),x=f(u+1,h+1),b=f(u,h+1),N=(u+.5)/c*6.2832,_=16,g=r[h][1]*1.6,m=r[h+1][1]*1.6,E=(r[h][0]-r[h+1][0])*l,T={aS:[_t.adven,.4,90,0],aF:[0,1]},w=h===r.length-2;Mn(o,w?[d,p,x]:[d,p,x,b],[Math.cos(N),.6+E*.02,Math.sin(N)],u%5===0?[1.25,1.1,1.15]:[1,1,1],T,w?[[u*_,g],[(u+1)*_,g],[(u+1)*_,m]]:[[u*_,g],[(u+1)*_,g],[(u+1)*_,m],[u*_,m]])}}function Ya(o,t,e,n,i,s){let r=ks(),c={},a=fo(5),l=new xt,f=[],h=(P,y)=>{let F=s?Math.floor((P-t.b[0])/300)+"_"+Math.floor((y-t.b[1])/350):`${P<-60?0:1}_${y<-230?0:y<110?1:2}`;return c[F]||(c[F]=new xt(Xn))},u=(P,y,F,I,v,M,R,D,L,U,V,C,k,O)=>{let G=Math.hypot(I-y,v-F),W=y+(I-y)*D+M*C/2,Y=F+(v-F)*D+R*C/2;P.box(W,U,Y,L,V,C,Math.atan2(M,R),k,O)},d=(P,y,F,I,v,M,R,D)=>{if(y.length>260)return;let L=cn(y,-M),U={aS:[_t.imperator,D,v,2],aF:[0,1]},V=y.length/2,C=Math.hypot(v,M);te(y,!1,(O,G,W,Y,X,Q)=>{let J=0;for(let Ct=0;Ct<V;Ct++)y[Ct*2]===O&&y[Ct*2+1]===G&&(J=Ct);let et=(J+1)%V,at=[O,I,G],it=[W,I,Y],ut=[L[et*2],I+v,L[et*2+1]],ct=[L[J*2],I+v,L[J*2+1]],pt=[X*v/C,M/C,Q*v/C],yt=[[0,0],[1,0],[1,1],[0,1]];(W-O)*Q-(Y-G)*X>0?P.quad(at,it,ut,ct,pt,yt,R,U):P.quad(it,at,ct,ut,pt,yt,R,U)});let k=O=>[L[O*2],I+v,L[O*2+1]];for(let O=0;O<F.length;O+=3){let G=k(F[O]),W=k(F[O+1]),Y=k(F[O+2]),X=(W[0]-G[0])*(Y[2]-G[2])-(Y[0]-G[0])*(W[2]-G[2]);P.tri(...X>0?[G,Y,W]:[G,W,Y],[0,1,0],[0,0],[0,0],[0,0],R,U)}},p=(P,y,F,I,v)=>{let M=P.h,R=M>30,D=[1,.72,.36],L={aS:[_t.imperator,v,2,2],aF:[0,1]};if((y==="lago"||y==="imperator"||y==="venezia"||y==="vene"||y==="palaz"||y==="treas"||y==="caes")&&R)for(let U of[M-.9,M-13.5,13.4])ge(l,I,U,.32,.5,y==="lago"?[1,.84,.58]:D);if(y==="lumiere"&&R&&M<125&&P.r.length===1&&d(F,I,P.t,M,9,5,[.3,.45,.58],v),y==="castle"&&R&&P.r.length===1&&(d(F,I,P.t,M,11,4.5,[.13,.34,.6],v),te(I,!1,(U,V,C,k,O,G,W)=>{let Y=Math.floor(W/3.4);for(let X=0;X<Y;X++)u(F,U,V,C,k,O,G,(X+.5)/Y,1.7,M-.4,1.3,.6,[.85,.75,.6],L)})),y==="gold"&&R&&(At(F,I,M-5.5,5.8,.5,_t.imperator,v,[.62,.64,.68]),te(I,!1,(U,V,C,k,O,G,W)=>{let Y=Math.floor(W/8.5);for(let X=0;X<Y;X++)u(F,U,V,C,k,O,G,(X+.5)/Y,1.05,P.b+14,M-38-P.b,.9,[.6,.62,.66],L);for(let X=0;X<=Y;X++)u(l,U,V,C,k,O,G,X/Math.max(1,Y),.4,P.b+16,M-30-P.b,.3,[.5,.25,.035])})),y==="copper")for(let U=14;U<M-30;U+=7.2)At(F,I,U-.35,.95,.16,_t.imperator,v,[1.12,1.09,1.06]),ge(l,I,U-.3,.24,.24,[.92,.62,.34]);if(y==="bay"){At(F,I,M-9,9.4,.5,_t.imperator,v,[1.06,1.05,1.03]),ge(l,I,M-9.3,.25,.7,[1,.72,.36]);let U=0;te(I,!1,(V,C,k,O,G,W,Y)=>{let X=Math.max(1,Math.round(Y/8.5));for(let Q=0;Q<X;Q++){let J=M-46+14*Math.abs(Math.sin(U++*.24));u(F,V,C,k,O,G,W,(Q+.5)/X,1.5,P.b,J-P.b,1,[1.04,1.03,1.02],L),u(F,V,C,k,O,G,W,(Q+.5)/X,.35,J,6,.5,[1.04,1.03,1.02],L)}})}if(y==="stripe"&&(At(F,I,M-14,10.5,.35,_t.imperator,v,[.32,.2,.24]),At(F,I,M-3.2,3.6,.6,_t.imperator,v,[1.1,1.05,1.08]),ge(l,I,M-3.5,.3,.75,[1,.35,.8])),y==="azure"&&R){At(F,I,M-7,7.2,.4,_t.imperator,v,[.1,.34,.62]);for(let U of[M-7.2,M-.6])ge(l,I,U,.3,.6,[.2,.62,1])}if(y==="nova"&&R&&te(I,!1,(U,V,C,k,O,G,W)=>{if(W<6)return;let Y=Math.round(W/9);for(let X=0;X<Y*3;X++){let Q=2.5+a()*6;Q>W*.8||u(l,U,V,C,k,O,G,.1+a()*.8,Q,18+a()*(M-28),.28,.5,[.05,.2,1])}}),y==="wine"&&(At(F,I,M-7,7.4,.25,_t.imperator,v,[.07,.055,.06]),te(I,!1,(U,V,C,k,O,G,W)=>{if(!(W>22.6||W<15)){u(F,U,V,C,k,O,G,.5,W+1.2,0,M+3.5,1.3,[.6,.012,.02],L);for(let Y of[0,1])u(l,U,V,C,k,O,G,Y,.7,14,M-11,1.7,[1,.05,.06])}})),y==="horse"&&te(I,!1,(U,V,C,k,O,G,W)=>{if(!(W>13||W<2))for(let Y=9;Y<M-3;Y+=6.6)u(F,U,V,C,k,O,G,.5,W+.2,Y,.7,.16,[.05,.28,.62],L)}),y==="horse"&&At(F,I,M-3.4,3.6,.3,_t.imperator,v,[.62,.7,.76]),y==="flam"&&(At(F,I,M-5.6,5.9,.5,_t.imperator,v,[1,.97,.94]),ge(l,I,M-5.8,.3,.7,[1,.24,.62]),te(I,!1,(U,V,C,k,O,G,W)=>{if(W<23)return;let Y=Math.round(W/11.2);for(let X=1;X<Y;X++)u(F,U,V,C,k,O,G,X/Y,.8,13,M-18,.7,[1,.97,.94],L)})),y==="harrah"&&At(F,I,M-4.4,4.8,.35,_t.imperator,v,[1.02,1,.97]),y==="linq"&&At(F,I,M-3.2,3.5,.4,_t.imperator,v,[1,1,1]),(y==="vene"||y==="palaz")&&(At(F,I,M-1.6,2.6,.9,_t.imperator,v,y==="vene"?[1.02,.95,.82]:[.94,.66,.34]),At(F,I,M-13.8,1,.5,_t.imperator,v,[1.02,.95,.82])),y==="treas"&&At(F,I,M-8,8.3,.35,_t.imperator,v,[.5,.105,.075]),y==="holly"&&At(F,I,M-2.2,3,.7,_t.imperator,v,[1.04,1,.9]),y==="chat"&&R&&At(F,I,M-5.2,5.5,.5,_t.imperator,v,[.3,.38,.34]),y==="crom"&&(At(F,I,M*.45,2,.4,_t.imperator,v,[1,.93,.8]),At(F,I,M-3,3.3,.5,_t.imperator,v,[.2,.1,.08]),ge(l,I,M-3.1,.25,.6,[1,.62,.18])),y==="fonta"&&(At(F,I,M-9,9.6,1,_t.imperator,v,[1.04,1.04,1.05]),At(F,I,M*.4,4.4,.5,_t.imperator,v,[.95,.95,.96]),ge(l,I,M*.4+1.9,.5,.6,[.5,.75,1])),y==="cosmo")for(let U=20;U<M-4;U+=3.35)At(F,I,U,.34,.55,_t.imperator,v,[.74,.79,.79]);if(y==="circ"&&(At(F,I,M-3,3.4,.4,_t.imperator,v,[1.04,1.02,1]),te(I,!1,(U,V,C,k,O,G,W)=>{W>21||W<12||u(F,U,V,C,k,O,G,.5,3,12,M-18,.3,[.62,.05,.24],L)})),y==="elara"){let U=0;for(let V=0;V<I.length;V+=2)I[V+1]-I[V]*.5>I[U+1]-I[U]*.5&&(U=V);F.box(I[U],M*.35,I[U+1],5,M*.65+7,5,0,[.45,.02,.03],L)}if(y==="caes"&&Uf(F,I,M,L),y==="campa"&&Of(F,I,M,L),y==="verde"&&(At(F,I,M-9.5,9.8,.5,_t.imperator,v,[.27,.3,.115]),At(F,I,M-19,1.1,.3,_t.imperator,v,[.27,.3,.115])),y==="emerald"&&M>85&&At(F,I,M-8.4,8.6,.3,_t.emerald,v,[.92,1,.96]),y==="aria")for(let U=0;U<5;U++)ge(l,I,M-.6-U*1.15,.42,.4,[1,.96,.88]);if(y==="veer"){let U=P.i==="52134834"?[.05,.7,1]:[1,.08,.55];for(let V=0;V<I.length;V+=2)for(let C=14;C<M;C+=3.4)l.box(I[V],C,I[V+1],1.9,.2,1.9,0,U)}if((y.startsWith("ny")||y==="bronze"||y==="copper"||y==="bay"||y==="samba"||y==="emerald")&&M>85){let U=I.length/2,V=Math.max(1,Math.floor(U/4));for(let C=0;C<U;C+=V)l.box(I[C*2],M+1.2,I[C*2+1],.7,.7,.7,0,[1,.03,.02])}if(P.i==="115661806"||P.i==="115661807"){let U=0,V=0;for(let C=0;C<I.length;C+=2)U+=I[C],V+=I[C+1];if(U/=I.length/2,V/=I.length/2,P.i==="115661807"){for(let C=0;C<5;C++)F.geo(new lt(4.8-C*.95,5.9-C*.95,4.2,12).translate(U,M+2.1+C*4,V),[1.05,1.06,1.1],L);F.geo(new me(.8,16,8).translate(U,M+29,V),[1.05,1.06,1.1],L)}else F.geo(new lt(2.6,3.8,12,12).translate(U,M+6,V),[.9,.86,.82],L),F.geo(new lt(.2,1.4,14,8).translate(U,M+19,V),[.8,.8,.84],L)}};for(let P of t.b_){if(P.i==="1168129083"||P.i==="115095164")continue;P.s=Cf[P.i]||P.s,P.s==="bronze"&&P.h>100&&(P.s="copper"),P.i==="1468774558"&&(P.h=9.8,P.s="glass"),P.i==="115773426"&&(P.b=17),P.i==="43875964"&&(P.h=60);let y=P.r[0],F=0,I=0;for(let O=0;O<y.length;O+=2)F+=y[O],I+=y[O+1];F/=y.length/2,I/=y.length/2;let v=h(F,I),M=a(),R=_t[P.s]??_t.shop,D=Yn[P.s]||Yn.shop,L=Math.abs(_n(y)),U=P.b<1&&!P.k&&P.s!=="park"&&P.s!=="ivory"&&P.s!=="campa"?1:0,V=P.b<1?0:P.b;if(P.i==="135332960"){zf(v,y);continue}if(qa(v,P.r,P.t,V,P.h,R,M,U),P.k==="roof"){At(v,y,P.h-.75,.9,.25,R,M);let O=[1e9,0];P.b<12&&te(y,!1,(G,W,Y,X,Q,J,et)=>{let at=Math.max(1,Math.round(et/9));for(let it=0;it<at;it++){let ut=(it+.5)/at,ct=G+(Y-G)*ut-Q*.7,pt=W+(X-W)*ut-J*.7;Math.hypot(ct-O[0],pt-O[1])>6&&(f.push([ct,0,pt,.32,P.b]),O=[ct,pt])}});continue}if(U&&P.h>7&&!i){let O=[[.42,.03,.05],[.03,.1,.07],[.02,.05,.16],[.55,.3,.07],[.05,.05,.06],[.3,.05,.16]],G={aS:[_t.imperator,.5,2,2],aF:[0,1]},W=[.78,.72,.62];te(y,!1,(Y,X,Q,J,et,at,it,ut)=>{if(it<6)return;let ct=(Q-Y)/it,pt=(J-X)/it,yt=M*7,wt=(Q-Y)*at-(J-X)*et>0;for(let Ct=Math.ceil((ut+2.7)/5.2+yt-.5);(Ct+.5-yt)*5.2<ut+it-2.7;Ct++){let Wt=Math.abs(Math.sin(Ct*12.9898+M*78.233)*43758.5453)%1;if(Wt>.34)continue;let xe=(Ct+.5-yt)*5.2-ut,It=Y+ct*xe,Pt=X+pt*xe;if(Math.hypot(It-44,Pt-52.8)<7||Math.hypot(It-2458.8,Pt+6431.5)<14.5||Math.hypot(It-518.5,Pt+1646.9)<14||Math.hypot(It-597.9,Pt+1798.5)<14||Math.hypot(It+229.3,Pt-143.5)<10||Math.hypot(It+33,Pt+105.2)<12||Math.hypot(It+120,Pt+316)<17||Math.hypot(It+76.7,Pt+425.7)<12.6||Math.hypot(It-45.6,Pt-1312.3)<8.5||Math.hypot(It-94.6,Pt-1346)<9||Pa.some($=>Math.abs(It-$[0])<8&&Math.abs(Pt-$[1])<$[2]+2.6))continue;let H=O[Math.floor(Wt*17.6)%6],q=($,K,nt)=>[It+ct*$+et*K,nt,Pt+pt*$+at*K],Z=[[0,0],[1,0],[1,1],[0,1]],j=($,K,nt,tt,rt,ht)=>wt?v.quad($,K,nt,tt,rt,Z,ht,G):v.quad(K,$,tt,nt,rt,Z,ht,G);{let $=Wt<.24?{aS:[_t.awning,.5,2,2],aF:[0,1]}:G,K=(nt,tt,rt,ht,ft)=>wt?v.quad(nt,tt,rt,ht,ft,Z,H,$):v.quad(tt,nt,ht,rt,ft,[Z[1],Z[0],Z[3],Z[2]],H,$);K(q(-2.3,1.3,3.36),q(2.3,1.3,3.36),q(2.3,.08,4.04),q(-2.3,.08,4.04),[et*.5,.85,at*.5]),K(q(-2.3,1.3,3.1),q(2.3,1.3,3.1),q(2.3,1.3,3.36),q(-2.3,1.3,3.36),[et,0,at])}j(q(2.3,1.28,3.35),q(-2.3,1.28,3.35),q(-2.3,.08,4.02),q(2.3,.08,4.02),[0,-1,0],H.map($=>$*.6))}})}p(P,P.s,v,y,M);let C=P.h>30,k=D[3][0]===2;if(At(v,y,P.h-.35,C?1.7:1.25,C?.45:.38,R,M),U&&P.h>7&&At(v,y,4.95,.42,.3,R,M),C&&D[3][3]>.5&&(At(v,y,P.h-7.4,.6,.35,R,M),At(v,y,V+13,.6,.35,R,M)),D[3][2]>.7){let O=new Tt(D[4]),G=[O.r,O.g,O.b];if(ge(l,y,P.h+(C?.6:.4),C?.55:.2,C?.52:.42,G),k&&(ge(l,y,P.h-1.5,.12,.09,G),ge(l,y,5.42,.12,.34,G)),P.s==="rosada")for(let W=0;W<3;W++)ge(l,y,P.h-5-W*2.4,.3,.1,G)}if(L>260){let O=Math.min(26,2+L/420|0),G=1e9,W=-1e9,Y=1e9,X=-1e9;for(let J=0;J<y.length;J+=2)G=Math.min(G,y[J]),W=Math.max(W,y[J]),Y=Math.min(Y,y[J+1]),X=Math.max(X,y[J+1]);let Q=(J,et)=>{let at=!1;for(let it=0,ut=y.length/2-1;it<y.length/2;ut=it++)y[it*2+1]>et!=y[ut*2+1]>et&&J<(y[ut*2]-y[it*2])*(et-y[it*2+1])/(y[ut*2+1]-y[it*2+1])+y[it*2]&&(at=!at);return at};for(let J=0;J<O;J++){let et=G+(W-G)*a(),at=Y+(X-Y)*a(),it=2.2+a()*4,ut=2+a()*3;if(Q(et-it,at-ut)&&Q(et+it,at+ut)&&Q(et+it,at-ut)&&Q(et-it,at+ut)){let ct=.62+a()*.3;v.box(et,P.h,at,it,1.1+a()*1.8,ut,0,[ct,ct,ct],{aS:[_t.imperator,.5,2,2],aF:[0,1]})}}}(P.s==="imppod"||P.s==="lagopod"||P.s==="lumpod")&&P.h>10&&P.h<20&&te(y,!1,(O,G,W,Y,X,Q,J)=>{if(J<14||Math.abs((O+W)/2)>235)return;let et=Math.floor(J/5.2);for(let at=0;at<=et;at++){let it=(at+.02)/(et+.04);Math.hypot(O+(W-O)*it-44,G+(Y-G)*it-52.8)<5||Math.hypot(O+(W-O)*it+229.3,G+(Y-G)*it-143.5)<11||Math.hypot(O+(W-O)*it+33,G+(Y-G)*it+105.2)<8||Math.hypot(O+(W-O)*it+120,G+(Y-G)*it+316)<17||Math.hypot(O+(W-O)*it+76.7,G+(Y-G)*it+425.7)<12||f.push([O+(W-O)*it+X*.75,.15,G+(Y-G)*it+Q*.75,.42,4.85])}})}let x=[new xt(Xn),new xt(Xn),new xt(Xn),new xt(Xn)],b={};for(let P of e){let y=typeof P[P.length-1]=="string"?P.pop():"",F=P[0]%1e3,I=Math.floor(P[0]/1e3),v=P.slice(1);if(I&&(b[I]||(b[I]=[new xt(Xn),new xt])),v.length<6)continue;let M=v[0],R=v[1];if(Math.abs(F-112)<1&&M>900&&R<-600||Math.abs(F-111)<1&&Math.abs(M+261)<140&&Math.abs(R-1970)<140||Math.abs(M+47)<2&&Math.abs(R+883)<2||F>60&&F<70&&Math.hypot(M+929,R-2503)<170)continue;let D=(M>0?1:0)+(R>0?2:0),L=[];for(let k=0;k<v.length;k+=2)L.push(new ot(v[k],v[k+1]));let U=xi.triangulateShape(L,[]).flat(),V=a(),C=y==="bronze"&&F>100?"copper":Yn[y]?y:F>150&&R<-1e3&&V<.6?"gold":["far1","far2","far3"][V*3|0];if(qa(I?b[I][0]:x[D],[v],U,-2.5,F,_t[C],a(),0),F>60){let k=new Tt(Yn[C][4]);ge(I?b[I][1]:l,v,F-.2,1.3,.3,[k.r,k.g,k.b])}}let N=[];for(let P in c){let y=new pe(c[P].build(),r);y.castShadow=y.receiveShadow=!0,y.matrixAutoUpdate=!1,o.add(y),N.push(y)}let _=x.filter(P=>P.p.length).map(P=>{let y=new pe(P.build(),r);return y.matrixAutoUpdate=!1,o.add(y),y}),g=new Ue({vertexColors:!0,toneMapped:!0}),m=new pe(l.build(),g);g.name="neon",g.onBeforeCompile=P=>{P.uniforms.uNight=ae.uNight,P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight,uFly;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb*.55+.12,diffuseColor.rgb*3.4+.25,uNight)*(uFly>1.5?mix(1.,.62,3.-uFly):mix(1.,.20,uFly));`),P.uniforms.uFly=ae.uFly},m.matrixAutoUpdate=!1,o.add(m);let E={};for(let P in b)E[P]=b[P].map((y,F)=>{let I=new pe(y.build(),F?g:r);return I.matrixAutoUpdate=!1,o.add(I),I});let T=new xt;T.geo(new lt(.86,1,.9,i?6:9,1,!0).translate(0,.5,0)),T.geo(new Ot(2.5,.05,2.5).translate(0,.975,0)),T.geo(new lt(1.2,.86,.03,8,1,!0).translate(0,.94,0)),T.geo(new Ot(2.5,.035,2.5).translate(0,.0175,0));let w=T.build(),S=new Nt,A={};f.forEach(P=>{var y;return(A[y=Math.floor(P[0]/380)+","+Math.floor(P[2]/380)]||(A[y]=[])).push(P)});let z=Object.values(A).map(P=>{let y=new Oe(w,n.stone,P.length);return P.forEach(([F,I,v,M,R],D)=>y.setMatrixAt(D,S.makeScale(M,R,M).setPosition(F,I,v))),y.userData.kd="col",y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),o.add(y),y});return{mat:r,cols:z,sil:E,near:N,far:_,neon:m}}function Ka(o,t,e){let n=(a,l,f=1)=>{if(!a.p.length)return;let h=new pe(a.build(),l);h.castShadow=!!f,h.receiveShadow=!!f,t.add(h)},i=new xt,s=new xt,r=new xt,c=null;if(o==="s1"){let a=new xt({aS:4,aF:2}),l={aS:[_t.flood,.5,40,2],aF:[0,1]},f=a.geo.bind(a),h=a.box.bind(a),u=a;a.geo=(m,E)=>f(m,E.map(T=>T*T*.9),l),a.box=(m,E,T,w,S,A,z=0,P=[1,1,1])=>{if(P!==b)return h(m,E,T,w,S,A,z,P);let y=new Ot(w,S,A);z&&y.rotateY(z),f(y.translate(m,E+S/2,T),[.46,.2,.13],{...l,aS:[_t.floodb,.5,40,2]})},c=()=>n(a,ks());let d=[.42,.66,.54],p=[.42,.42,.42],x=[1.05,.95,.8],b=[.72,.36,.18],N=[.16,.48,.44],_=(m,E,T,w,S,A,z,P=14)=>u.geo(new lt(E,m,T,P).translate(w,S+T/2,A),z),g=(m,E,T,w,S,A=1,z=1,P=1)=>u.geo(new Mt(m,14,10).scale(A,z,P).translate(E,T,w),S);{let T=(I,v,M,R,D,L,U)=>{let V=Math.cos(.5),C=Math.sin(.5);u.box(-40+I*V+M*C,v,1312-I*C+M*V,R,D,L,.5,U)},w=[.5,.49,.47];T(0,0,0,14,1.1,14,p),T(0,1.1,0,13,1,13,w),T(0,2.1,0,12,.8,12,p),T(0,2.9,0,9.4,9.4,9.4,[.36,.36,.36]),T(0,12,0,11.2,.5,11.2,p),T(0,12.5,0,12.2,.9,12.2,w),T(0,13.4,0,11.2,.8,11.2,p);for(let I of[0,1,2,3])for(let v=0;v<5;v++){let M=-4.6+v*2.3,R=I<2?M:I===2?-4.75:4.75,D=I<2?I?-4.75:4.75:M;T(R,2.9,D,1.15,8.6,1.15,w),T(R,11.2,D,1.5,.6,1.5,p),T(R,2.9,D,1.5,.7,1.5,p)}for(let I=0;I<9;I++)T(0,3.2+I,0,9.55,.12,9.55,[.26,.26,.26]);let S=new xt,A=[[4.2,0],[4,3],[3.5,8],[3.1,13],[2.9,17],[3,20],[2.4,22.4],[1.1,23.6]].map(I=>new ot(...I)),z=new zt(new Hn(A).getPoints(54),110),P=z.attributes.position;for(let I=0;I<P.count;I++){let v=Math.atan2(P.getZ(I),P.getX(I)),M=P.getY(I),R=Math.min(1,Math.max(0,(23-M)/7)),D=C=>1-Math.abs(Math.sin(C))*1.6,L=M-12-6*Math.sin(v-.6),U=Math.min(1,Math.max(0,(L+1)/2)),V=1+R*(.085*D(v*7+.5*Math.sin(M*.3))*(1-U)+.055*D(L*.75+v*1.4)*U)+.07*Math.exp(-L*L*1.2)+.03*Math.sin(v*3+M*.6);P.setX(I,P.getX(I)*V),P.setZ(I,P.getZ(I)*V*.84)}z.computeVertexNormals(),S.geo(z,d),S.geo(new Mt(1.75,16,12).scale(.9,1.2,1).translate(0,25.6,.1),d),S.geo(new me(.2,.7,6).translate(0,25.45,1.85),d);for(let I of[-1,1])S.geo(new Mt(.33,8,6).scale(1.2,.4,.7).translate(I*.6,26,1.5),d),S.geo(new lt(.5,.75,3,8).translate(I*1.35,24.6,-.6),d);S.geo(new Mt(.4,8,6).scale(1.2,.35,.6).translate(0,24.75,1.65),d),S.geo(new lt(1.95,1.75,.8,18,1,!0).translate(0,26.7,0),d);for(let I=0;I<7;I++)S.geo(new me(.17,3,5).translate(0,3,0).rotateZ(-1.25+I*.417).translate(0,26.8,.4),d);let y=(I,v,M,R)=>{let D=new B(...I),L=new B(...v),U=D.distanceTo(L);S.geo(new lt(R,M,U,10).applyQuaternion(new Zt().setFromUnitVectors(new B(0,1,0),L.clone().sub(D).normalize())).translate((D.x+L.x)/2,(D.y+L.y)/2,(D.z+L.z)/2),d)};y([-2.2,21,0],[-3.6,28,.5],1.5,.9),y([-3.6,28,.5],[-3.7,33.5,.7],.9,.6),y([2.3,20.5,0],[3.7,16.4,1.4],1.4,.9),y([3.7,16.4,1.4],[2.6,16,3],.9,.7),S.geo(new lt(1.1,.35,2.2,12).translate(-3.7,34.4,.7),d),S.geo(new lt(1.35,1.35,.3,14).translate(-3.7,35.5,.7),d),S.geo(new Ot(2.4,3.6,.6).rotateX(-.3).rotateZ(-.2).translate(3.1,17.6,3),d),S.geo(new Mt(.9,10,8).scale(1,1.5,1).translate(-3.7,37,.7),[1.1,.75,.25]);let F=S.build().rotateY(.6).translate(-40,14.2,1312);u.geo(F,d);for(let[I,v]of[[-9,6],[9,-4]])r.box(-40+I,.5,1312+v,.8,.3,.8,0,[.7,1,.8])}{_(9.5,9.2,7,-86,0,1322,x,28),_(8.6,8.6,1.2,-86,7,1322,[.95,.84,.7],28),_(5.6,5.6,8,-86,8,1322,[.8,.7,.58],24);for(let T=0;T<16;T++){let w=T/16*6.283;_(.5,.45,8,-86+Math.cos(w)*6.9,8,1322+Math.sin(w)*6.9,x,8)}_(8,8,1.4,-86,16,1322,x,28),_(6,5.6,2.4,-86,17.4,1322,x,24),u.geo(new Mt(5.5,24,10,0,6.3,0,1.57).translate(-86,19.8,1322),x),_(1.1,.9,2.6,-86,25,1322,x,10),g(1,-86,28,1322,x)}for(let[m,E]of[[-64,1311],[-44,1288]]){for(let T=0;T<9;T++)u.box(m,T*2.4,E,7,T%2?.9:2.4,7,0,T%2?[1.05,1,.9]:b);for(let T=0;T<9;T++)u.box(m,T*2.4+1.9,E,7.2,.5,7.2,0,[1.05,1,.9]);u.box(m,21.6,E,8,1.1,8,0,[1.05,1,.9]),u.geo(new Mt(3.9,18,9,0,6.3,0,1.57).scale(1,1.05,1).translate(m,22.7,E),N),_(.9,.7,1.8,m,26.6,E,N,8),u.geo(new me(.3,2.6,6).translate(m,29.6,E),N)}{let m=[[-70,24,1300],[-104,44,1322],[-150,46,1326],[-196,30,1318],[-218,22,1290],[-212,40,1245],[-206,26,1200],[-190,20,1150],[-160,30,1112],[-118,24,1104],[-92,34,1130],[-86,21,1172],[-82,42,1204],[-72,40,1216],[-74,20,1222],[-80,30,1250],[-62,20,1276]].map(w=>new B(...w)),E=new sn(m,!0),T=[.85,.07,.08];for(let w of[-.65,.65]){let S=new rn(E,260,.24,5,!0);S.translate(w*.7,0,w*.7),u.geo(S,T)}u.geo(new rn(E,260,.34,5,!0).translate(0,-.9,0),T);for(let w=0;w<46;w++){let S=E.getPointAt(w/46);S.y<15||(_(.32,.26,S.y-1,S.x+1.6,0,S.z+1.2,[1.1,.95,.72],6),w%2&&_(.32,.26,S.y-1,S.x-1.6,0,S.z-1.2,[1.1,.95,.72],6))}for(let w=0;w<90;w++){let S=E.getPointAt(w/90);r.box(S.x,S.y+.5,S.z,.22,.22,.22,0,[1,.25,.2])}}}if(o==="s2"){i.geo(new lt(1.7,2.6,38,4).rotateY(.785).translate(-112,19,1962),[.72,.66,.58]),i.geo(new me(1.75,3.6,4).rotateY(.785).translate(-112,39.8,1962),[1.1,.9,.5]);let a=[.75,.13,.12],l=[.12,.25,.62],f=[.95,.68,.22],h=[1.12,1.08,1];[[-150,1532,7,40,l],[-172,1545,8.5,56,a],[-160,1561,6,46,f],[-190,1557,7.5,62,l],[-206,1532,6.5,44,a],[-148,1581,6,38,a],[-184,1583,8,52,f],[-207,1577,6,48,l],[-284,1609,7,40,a],[-276,1630,8,46,l],[-287,1647,6.5,38,f],[-235,1631,8,54,a],[-256,1647,6,46,l],[-236,1659,7,50,f],[-265,1663,6,38,a]].forEach(([u,d,p,x,b])=>{i.geo(new lt(p,p*1.04,x,16,1,!0).translate(u,x/2,d),h),i.geo(new lt(p*1.16,p*1.02,3,16).translate(u,x-.5,d),h),i.geo(new me(p*1.2,p*3.1,16).translate(u,x+1+p*1.55,d),b),r.geo(new jt(p*1.18,.14,4,20).rotateX(Math.PI/2).translate(u,x+1.05,d),[1,.75,.4])})}c&&c(),n(i,e.conc),n(s,e.metal),n(r,wi(.3,2.4),0)}var we=[.02,.02,.022],Rt=[.62,.63,.65],Bf=[.72,.5,.18],Ja=[.022,.022,.024],Za=(o,t,e,n,i={})=>{let s=t/o.L,r=(n-o.wr)/(o.H-o.wr),c=a=>o.wr+(a-o.wr)*(a>o.wr?r:1);return{...o,L:t,W:e,H:n,wb:o.wb.map(a=>a*s),prof:o.prof.map(([a,l,f,h])=>[a*s,l,c(f),h]),cab:o.cab.map(([a,l,f,h,u])=>[a*s,c(l),c(f),h,u]),belt:c(o.belt||.95),ly:c(o.ly||.68),my:c(o.my||.99),mz:(o.mz??.55)*s,...i}},Yt=(o,t,e,n,i,s,r=8)=>{let c=new B(...t),a=new B(...e).sub(c),l=a.length();o.geo(new lt(n,n,l,r).applyQuaternion(new Zt().setFromUnitVectors(new B(0,1,0),a.normalize())).translate(c.x+a.x*l/2,c.y+a.y*l/2,c.z+a.z*l/2),i,s)};function $a(o,t){let e=(w,S,A,z)=>({...o(w,S,A),...z}),{sport:n,muscle:i,hyper:s,suv:r}=t,c=e(3.95,1.78,1.5,{wr:.32,wb:[1.2,-1.22],ly:.7,my:1,mz:.62,belt:.96,seats:[.1,-.7],prof:[[-1.975,.4,.95,.8],[-1.9,.28,1.04,.92],[-1.6,.2,1.05,.985],[-.8,.18,.98,1],[0,.18,.955,1],[.8,.18,.95,.997],[1.35,.19,.9,.975],[1.75,.22,.81,.9],[1.9,.26,.73,.8],[1.975,.34,.6,.66]],cab:[[-1.9,1.02,1.08,.86,.8],[-1.72,1.02,1.38,.9,.72],[-1.45,1,1.48,.92,.7],[-.6,.96,1.5,.93,.69],[0,.94,1.5,.93,.69],[.45,.94,1.4,.93,.71],[.85,.93,1.17,.92,.77],[1.2,.92,.94,.9,.83]]}),a=e(4.7,1.9,1.42,{st:1,wr:.35,wb:[1.42,-1.42],ly:.66,my:.98,mz:.78,belt:.93,rim:[.16,.17,.18],prof:[[-2.35,.36,.92,.74],[-2.28,.26,1,.88],[-1.9,.2,1.01,.975],[-1.2,.17,.97,1],[0,.17,.935,1],[1.2,.17,.92,.995],[1.75,.18,.86,.965],[2.12,.2,.77,.88],[2.28,.24,.68,.77],[2.35,.32,.56,.62]],cab:[[-2.15,.985,1.02,.82,.74],[-1.6,.97,1.2,.88,.7],[-.95,.95,1.37,.92,.68],[-.25,.93,1.42,.93,.68],[.35,.92,1.37,.93,.69],[1,.91,1.13,.92,.75],[1.5,.895,.92,.9,.82]]}),l=e(4.5,1.86,1.34,{wr:.345,cal:[.1,.25,.6],ly:.64,my:.95,mz:.42,belt:.9,wb:[1.36,-1.3],seats:[-.1],prof:[[-2.25,.36,.86,.76],[-2.18,.26,.94,.89],[-1.85,.19,.97,.975],[-1.2,.17,.96,1],[-.3,.17,.92,.99],[.6,.17,.905,.99],[1.3,.17,.89,.995],[1.8,.18,.82,.95],[2.1,.21,.72,.86],[2.25,.3,.58,.68]],cab:[[-2,.95,.985,.84,.76],[-1.35,.94,1.16,.88,.7],[-.7,.92,1.31,.91,.68],[-.2,.91,1.34,.92,.68],[.2,.9,1.3,.92,.69],[.65,.9,1.11,.91,.75],[1.1,.89,.91,.89,.81]]}),f={...n,open:1,st:4,L:4.3,W:1.9,H:1.22,lea:[.3,.1,.05],cal:[.7,.05,.04],rim:[.55,.56,.58],seats:[-.25],prof:[[-2.15,.38,.84,.78],[-2.08,.26,.9,.9],[-1.8,.18,.93,.985],[-1.3,.15,.93,1],[-.5,.14,.86,.975],[.3,.14,.83,.97],[.9,.14,.84,.985],[1.35,.14,.82,.99],[1.75,.15,.73,.95],[2.02,.17,.62,.86],[2.15,.22,.48,.68]],wb:[1.3,-1.24],ly:.56,my:.93,mz:.72,belt:.84,ws:[.92,.84,.36,1.18]},h={...i,L:4.75,W:1.98,H:1.27,st:4,scoop:0,cal:[.72,.52,.06],rim:[.3,.3,.32],wb:[1.45,-1.36],ly:.6,my:.94,mz:.22,belt:.88,seats:[-.5],prof:[[-2.375,.38,.86,.8],[-2.3,.26,.93,.92],[-1.95,.18,.965,.99],[-1.35,.15,.97,1],[-.5,.14,.89,.975],[.4,.14,.875,.965],[1.1,.14,.885,.99],[1.6,.15,.83,.98],[2,.17,.73,.91],[2.25,.2,.62,.8],[2.375,.26,.5,.66]],cab:[[-2.1,.94,.965,.8,.72],[-1.5,.92,1.09,.85,.66],[-.95,.9,1.24,.88,.645],[-.5,.885,1.27,.89,.64],[-.1,.88,1.22,.89,.655],[.32,.88,1.05,.88,.71],[.78,.875,.89,.86,.78]]},u={...s,st:4,L:4.6,W:2.04,H:1.14,wing:1.17,prof:[[-2.3,.4,.9,.86],[-2.2,.26,.96,.96],[-1.8,.16,.97,1],[-1.2,.13,.93,1],[-.4,.12,.8,.955],[.4,.12,.735,.95],[1.1,.12,.745,.99],[1.55,.12,.66,.985],[2,.13,.48,.91],[2.3,.15,.34,.8]],cab:[[-1.5,.93,.97,.66,.56],[-.9,.88,1.08,.76,.55],[-.35,.8,1.14,.83,.55],[.05,.765,1.13,.85,.56],[.5,.745,1.03,.86,.6],[1,.735,.87,.85,.68],[1.45,.715,.735,.82,.76]],ly:.47,wb:[1.4,-1.34],belt:.77,rim:[.45,.33,.12]},d={...s,st:1,L:4.85,W:2.1,H:1.08,wing:0,prof:[[-2.42,.46,.8,.74],[-2.3,.28,.88,.9],[-1.95,.16,.92,.99],[-1.35,.12,.91,1],[-.6,.11,.7,.9],[.3,.11,.64,.86],[1,.11,.74,.96],[1.48,.11,.76,1],[1.95,.12,.6,.95],[2.25,.13,.44,.84],[2.42,.17,.33,.66]],cab:[[-2,.88,.9,.3,.22],[-1.3,.86,.99,.48,.36],[-.6,.72,1.07,.66,.46],[-.1,.665,1.08,.72,.48],[.4,.65,1,.74,.52],[.95,.7,.85,.7,.56],[1.45,.745,.765,.6,.52]],ly:.5,my:.83,mz:.85,wb:[1.48,-1.42],belt:.72,rim:[.06,.06,.065],extra(w,S){for(let A of[-1,1])w.tri([A*.02,.98,-.9],[A*.02,1.24,-2.3],[A*.02,.86,-2.3],[A,0,0],[0,0],[0,0],[0,0],[.05,.05,.055],S(1)),w.tri([A*.02,.98,-.9],[A*.02,.86,-2.3],[A*.02,1.24,-2.3],[-A,0,0],[0,0],[0,0],[0,0],[.05,.05,.055],S(1));w.box(0,.12,-2.36,1.5,.14,.12,0,[.03,.03,.034],S(1))}},p=e(5.5,2.02,1.86,{st:3,wr:.42,wb:[1.72,-1.75],ly:.84,my:1.22,mz:1.02,belt:1.09,seats:[.35],prof:[[-2.75,.5,.9,.95],[-2.7,.42,.92,.99],[-.86,.32,.92,1],[-.8,.3,1.12,1],[0,.28,1.1,1],[1.3,.28,1.1,1],[2,.3,1.06,.98],[2.42,.34,1,.93],[2.64,.38,.93,.87],[2.75,.46,.82,.79]],cab:[[-.8,1.11,1.15,.92,.86],[-.76,1.11,1.8,.93,.77],[-.5,1.1,1.86,.94,.76],[.5,1.09,1.86,.94,.76],[.85,1.085,1.76,.94,.77],[1.2,1.08,1.46,.93,.8],[1.62,1.07,1.1,.92,.85]],extra(w,S){for(let A of[-1,1])w.box(A*.965,.86,-1.76,.085,.3,1.92,0,[1,1,1],S(.4));w.box(0,.86,-2.7,1.98,.3,.08,0,[1,1,1],S(.4)),w.box(0,.905,-1.75,1.84,.02,1.84,0,[.035,.035,.038],S(1));for(let A=-4;A<=4;A++)w.box(A*.2,.92,-1.75,.05,.014,1.8,0,[.06,.06,.063],S(1));for(let A of[-1,1])Yt(w,[A*.86,1.14,-.98],[A*.74,1.78,-.92],.032,Rt,S(1)),Yt(w,[A*.86,1.14,-1.85],[A*.74,1.76,-.94],.026,Rt,S(1));Yt(w,[-.74,1.78,-.92],[.74,1.78,-.92],.032,Rt,S(1))}}),x=e(5.2,2.04,2.1,{wr:.36,wb:[1.75,-1.6],ly:.8,my:1.28,mz:1.42,belt:1.12,seats:[.95,0,-.95],prof:[[-2.6,.42,1.12,.93],[-2.54,.3,1.15,.98],[-2.1,.24,1.15,1],[0,.22,1.13,1],[1.4,.22,1.12,.997],[2,.24,1.06,.97],[2.38,.27,.94,.9],[2.54,.31,.82,.82],[2.6,.38,.7,.74]],cab:[[-2.56,1.13,1.17,.95,.92],[-2.5,1.13,1.96,.96,.86],[-2.3,1.13,2.08,.97,.85],[-1,1.12,2.1,.97,.85],[.95,1.11,2.1,.97,.85],[1.35,1.11,1.96,.96,.86],[1.8,1.09,1.55,.95,.88],[2.2,1.04,1.07,.93,.89]]}),b=Za(r,5.25,2.08,1.88,{st:3,rim:[.62,.63,.65],wr:.42,extra(w,S){for(let A of[-1,1])Yt(w,[A*.66,1.9,-1.95],[A*.66,1.9,.35],.02,Rt,S(1)),w.box(A*1,.3,0,.16,.05,1.9,0,Rt,S(1))}}),N=Za(o(4.95,1.9,1.47),5.4,1.98,1.5,{st:3,rim:[.62,.63,.65],wr:.37,seats:[.1,-.95]}),_=(w,S)=>{for(let A of[-1,1]){let z=A*.93,P=1,y=[[z,P,-.9],[z,1.27,-2.55],[z,1.22,-2.74],[z,.9,-2.74],[z-A*.12,P,-.9],[z-A*.05,1.27,-2.55],[z-A*.05,1.22,-2.74],[z-A*.16,.9,-2.74]],F=[[0,0],[0,0],[0,0],[0,0]],I=[1,1,1],v=(M,R,D,L,U)=>A>0?w.quad(y[M],y[R],y[D],y[L],U,F,I,S(.4)):w.quad(y[L],y[D],y[R],y[M],U,F,I,S(.4));v(0,3,2,1,[A,0,0]),v(4,5,6,7,[-A,.2,0]),v(0,1,5,4,[0,1,.1]),v(1,2,6,5,[0,1,0]),v(2,3,7,6,[0,0,-1]),w.geo(new me(.055,.17,12).rotateX(-1.5708).translate(z-A*.04,1.12,-2.78),[1,.05,.03],S(8))}},g=e(5.5,2,1.36,{open:1,st:2,white:1,wr:.36,rim:Rt,lea:[.75,.7,.62],wb:[1.62,-1.45],ly:.74,my:1.1,mz:.98,belt:.98,seats:[.05,-.72],ws:[1.18,.98,.72,1.36],prof:[[-2.75,.45,.92,.86],[-2.65,.34,1,.95],[-2.2,.24,1.02,.985],[-1.2,.22,.99,1],[0,.22,.975,1],[1.2,.22,.985,1],[2.1,.24,.97,.985],[2.55,.3,.92,.94],[2.75,.4,.8,.88]],extra(w,S,A){_(w,S);for(let z of[2.82,-2.8]){let P=new be(.075,1.72,4,A?12:6).rotateZ(1.5708).translate(0,.42,z);w.geo(P,Rt,S(1))}for(let z of[-1,1])w.geo(new Mt(.09,10,8).scale(1,1,1.4).translate(z*.45,.47,2.9),Rt,S(1))}}),m=e(5.3,2,1.32,{st:2,wr:.315,rim:Bf,sp:9,wb:[1.58,-1.4],ly:.66,my:1,mz:.62,belt:.92,seats:[0,-.85],prof:[[-2.65,.36,.88,.88],[-2.58,.24,.94,.955],[-2.1,.17,.96,.99],[-1.2,.15,.945,1],[0,.15,.925,1],[1.2,.15,.93,1],[2.05,.16,.9,.985],[2.5,.2,.85,.945],[2.65,.3,.74,.88]],cab:[[-1.75,.93,.96,.88,.82],[-1.25,.93,1.2,.9,.75],[-.95,.92,1.3,.91,.72],[-.3,.915,1.32,.92,.715],[.25,.91,1.3,.92,.72],[.6,.91,1.14,.91,.76],[1,.905,.925,.9,.83]],extra(w,S,A){for(let z of[2.71,-2.69])w.geo(new be(.055,1.74,4,A?10:6).rotateZ(1.5708).translate(0,.36,z),Rt,S(1))}}),E=e(3.9,1.86,1.42,{bare:1,st:2,wr:.36,white:1,rim:[.55,.06,.05],wb:[1.42,-1.25],ly:.92,mir:0,belt:1.1,seats:[-.55],prof:[[-1.8,.46,1,.52],[-1.72,.38,1.1,.62],[-.9,.34,1.12,.66],[0,.34,1.11,.62],[.5,.4,1.1,.5],[.62,.62,1.09,.44],[1.5,.64,1.07,.36],[1.62,.62,1.06,.34]],cab:[[-1.45,1.1,1.14,.58,.52],[-1.25,1.1,1.36,.61,.52],[-.8,1.1,1.42,.62,.52],[-.2,1.1,1.41,.6,.52],[.05,1.1,1.32,.59,.52],[.18,1.1,1.12,.57,.53]],extra(w,S,A){let z=S(1);for(let P of[-1,1]){Yt(w,[P*.3,.46,1.9],[P*.42,.4,-1.7],.045,we,z),w.geo(new Mt(.12,14,10).scale(1,1,.8).translate(P*.44,.92,1.56),Rt,z),w.geo(new Gt(.095,16).translate(P*.44,.92,1.662),[1,.95,.85],S(8)),w.geo(new Gt(.05,12).rotateY(Math.PI).translate(P*.34,.72,-1.83),[1,.04,.03],S(8));for(let y=0;y<4;y++)Yt(w,[P*.2,.82,.72+y*.17],[P*.42,.66,.62+y*.17],.028,Rt,z);Yt(w,[P*.44,.62,1.2],[P*.52,.34,-1.5],.045,Rt,z)}Yt(w,[-.86,.36,1.42],[.86,.36,1.42],.04,Rt,z),Yt(w,[-.86,.36,-1.25],[.86,.36,-1.25],.05,we,z),w.box(0,.62,1.05,.4,.3,.66,0,[.3,.3,.31],z),w.box(0,1.06,1,.24,.16,.34,0,Rt,z)}}),T=e(3.4,1.9,1.62,{bare:1,open:1,cage:1,wr:.42,rim:[.7,.55,.08],wb:[1.15,-1.12],ly:.74,mir:0,belt:.88,lea:[.05,.05,.055],seats:[-.2],prof:[[-1.55,.5,.8,.4],[-1.4,.4,.88,.52],[-.7,.34,.9,.7],[.1,.34,.88,.7],[.7,.38,.86,.56],[1.3,.46,.76,.4],[1.6,.52,.66,.3]],extra(w,S){let A=S(1),z=[.75,.75,.74],P=.03;for(let y of[-1,1]){let F=[[y*.52,.84,.72],[y*.5,1.56,.16],[y*.5,1.6,-.62],[y*.42,.86,-1.36]];for(let I=0;I<3;I++)Yt(w,F[I],F[I+1],P,z,A);Yt(w,[y*.6,.7,-.62],F[2],P,z,A),Yt(w,[y*.6,.66,.62],[y*.6,.66,-.62],P,z,A),Yt(w,[y*.3,.5,1.15],[y*.86,.42,1.15],.04,we,A),Yt(w,[y*.3,.5,-1.12],[y*.86,.42,-1.12],.045,we,A),Yt(w,[y*.34,.86,1],[y*.8,.46,1.12],.03,[.75,.1,.06],A),Yt(w,[y*.36,.96,-1],[y*.8,.48,-1.08],.035,[.75,.1,.06],A),w.geo(new lt(.1,.1,.09,14).rotateX(1.5708).translate(y*.26,1.68,.12),we,A),w.geo(new Gt(.085,14).translate(y*.26,1.68,.167),[1,.94,.8],S(8)),w.box(y*.3,.72,-1.52,.12,.06,.03,0,[1,.04,.03],S(8))}for(let y of[.16,-.62])Yt(w,[-.5,y>0?1.56:1.6,y],[.5,y>0?1.56:1.6,y],P,z,A);Yt(w,[-.5,1.6,-.62],[.42,.86,-1.36],.02,z,A),w.box(0,.56,-1.36,.62,.42,.42,0,[.22,.22,.23],A);for(let y of[-1,1])Yt(w,[y*.2,.9,-1.45],[y*.26,1.1,-1.72],.045,Rt,A);w.geo(new lt(.34,.34,.2,20).rotateX(1.35).translate(0,1.18,-1.28),Ja,A)}});return{hatch:c,lumo:a,coupe:l,roadster:f,gt:h,wedge:u,orbita:d,pickup:p,van:x,regent:b,magnat:N,classic:g,reina:m,rusty:E,duna:T,chopper:{moto:1,bk:"chopper",L:2.45,W:.86,H:1.25,wr:.33,sit:-.1},kobra:{moto:1,bk:"kobra",L:2.05,W:.74,H:1.12,wr:.325},piccola:{moto:1,bk:"piccola",L:1.8,W:.68,H:1.1,wr:.25,sit:-.04}}}function Qa(o,t,e){let n=o.bk,i=n==="chopper"?.92:n==="piccola"?.62:.7,s=n==="chopper"?-.72:n==="piccola"?-.6:-.68,r=o.wr,c=g=>({aK:[g],aD:[o.L/2,.36,r,.7],aE:[i,s,.8,o.H]}),a=c(.4),l=c(1),f=c(2),h=[1,1,1],u=g=>Math.max(5,Math.round(g*(t?1:.5))),d=(g,m,E,T,w=l)=>Yt(e,g,m,E,T,w,u(10)),p=(g,m,E,T,w,S,A,z,P)=>e.geo(new Mt(g,u(20),u(14)).scale(m,E,T).translate(w,S,A),z,P),x=n==="chopper"?Rt:n==="piccola"?[.5,.5,.52]:[.1,.1,.11];for(let[g,m]of[[i,n==="chopper"?.048:.058],[s,n==="chopper"?.105:n==="piccola"?.058:.092]]){e.geo(new jt(r-.06,m,u(12),u(34)).rotateY(Math.PI/2).translate(0,r,g),Ja,f),e.geo(new jt(r-.125,.02,u(8),u(30)).rotateY(Math.PI/2).translate(0,r,g),x,l),e.geo(new lt(.045,.045,.15,u(12)).rotateZ(Math.PI/2).translate(0,r,g),Rt,l);let E=n==="chopper"?t?16:6:n==="piccola"?3:5;for(let T=0;T<E;T++){let w=T/E*6.2832;d([0,r,g],[0,r+Math.cos(w)*(r-.13),g+Math.sin(w)*(r-.13)],n==="chopper"?.005:n==="piccola"?.03:.015,x,f)}if(n!=="piccola")for(let T of g>0?[-1,1]:[1])e.geo(new lt(.135,.135,.008,u(22)).rotateZ(Math.PI/2).translate(T*.075,r,g),Rt,l)}let b=(g,m,E,T)=>{p(T*1.15,1,1,.9,g,m,E-.03,Rt,l),e.geo(new Gt(T,u(18)).translate(g,m,E+T*.92),[1,.96,.88],c(8))},N=(g,m,E=.12)=>e.geo(new Ot(E,.04,.03).translate(0,g,m),[1,.03,.02],c(8)),_=(g,m,E=Rt)=>{e.box(0,m,g,.26,.22,.34,0,[.12,.12,.13],l);for(let T of[-.45,.45])for(let w=0;w<5;w++)e.geo(new lt(.085,.085,.018,u(14)).translate(0,.02+w*.034,0).rotateX(T).translate(0,m+.23,g),E,l)};if(n==="chopper"){for(let g of[-1,1])d([g*.09,r,i],[g*.09,.98,.42],.024,Rt),d([g*.09,.98,.42],[g*.16,1.1,.36],.013,Rt),d([g*.16,1.1,.36],[g*.36,1.06,.18],.013,Rt),d([g*.28,1.075,.25],[g*.38,1.055,.16],.021,we),d([g*.12,r,s],[g*.13,.42,.3],.02,Rt),d([g*.13,.36,.42],[g*.24,.36,.42],.018,Rt);d([0,.4,.34],[0,.94,.4],.03,h,a),d([0,.92,.38],[0,.62,-.42],.03,h,a),p(.2,.72,.62,1.45,0,.86,.12,h,a),p(.2,.8,.3,1.2,0,.68,-.34,we,l),p(.16,.7,.3,1,0,.8,-.62,we,l),_(.06,.38),e.geo(new jt(r+.055,.05,u(8),u(16),2).rotateY(Math.PI/2).rotateX(-.25).scale(1.7,1,1).translate(0,r,s),h,a);for(let g of[.32,.41])d([.17,g,.16],[.18,g-.04,-.98],.032,Rt);b(0,.97,.52,.075),N(.74,-.98)}else if(n==="kobra"){for(let g of[-1,1])d([g*.1,r,i],[g*.1,.9,.46],.027,[.72,.5,.18]),d([g*.09,r,s],[g*.1,.46,-.1],.032,[.16,.16,.17]),d([g*.12,.93,.44],[g*.33,.93,.34],.018,we),p(.055,1.2,.7,.35,g*.36,1.1,.46,we,l),d([g*.18,.98,.5],[g*.34,1.09,.46],.008,we),p(.2,.3,1.55,1.75,g*.15,.62,.3,h,a),e.geo(new Mt(.05,u(12),u(8)).scale(1.6,.42,.6).rotateZ(-g*.35).translate(g*.095,.86,.735),[1,.96,.88],c(8));p(.2,.86,.66,1.35,0,.86,.1,h,a),p(.2,.98,1,1.35,0,.84,.5,h,a),e.geo(new Mt(.17,u(16),u(10),0,6.283,0,1.4).scale(.8,1,.95).rotateX(.55).translate(0,.99,.5),[.012,.014,.018],l),p(.2,.75,.3,1,0,.8,-.26,we,l),p(.2,.62,.55,1.9,0,.86,-.56,h,a),d([0,.6,-.1],[0,.82,-.52],.045,[.12,.12,.13]),p(.2,.5,.9,1.2,0,.4,.12,h,a),_(.02,.36,[.2,.2,.21]),d([.12,.34,-.1],[.19,.62,-.72],.06,[.14,.14,.15]),e.geo(new jt(r+.01,.03,u(8),u(14),1.4).rotateY(Math.PI/2).rotateX(-.75).scale(2.2,1,1).translate(0,r,i),h,a),N(.88,-.93)}else{for(let g of[-1,1])d([g*.05,1,.44],[g*.32,1.02,.36],.015,Rt),d([g*.24,1.02,.385],[g*.34,1.02,.35],.023,we),d([g*.2,1.02,.4],[g*.27,1.2,.42],.007,Rt),p(.055,.9,.9,.3,g*.28,1.23,.42,Rt,l),p(.2,.55,.82,1.35,g*.13,.52,-.52,h,a);d([0,r,i],[0,.98,.44],.035,Rt),p(.2,1.35,1.7,.3,0,.66,.42,h,a),e.box(0,.3,.12,.36,.05,.62,0,h,a),p(.2,.9,.95,1.5,0,.58,-.46,h,a),p(.2,.78,.32,1.55,0,.8,-.36,[.34,.16,.08],l),p(.2,.62,.5,.75,0,.94,.48,h,a),e.geo(new jt(r+.03,.05,u(8),u(16),2.6).rotateY(Math.PI/2).rotateX(.15).scale(1.5,1,1).translate(0,r,i),h,a),b(0,.95,.6,.06),N(.66,-.8)}return e.build()}var Ai=(o,t=0,e=1)=>Math.max(t,Math.min(e,o)),ee=(o,t,e)=>o+(t-o)*e,hn=(o,t,e)=>{let n=Ai((e-o)/(t-o));return n*n*(3-2*n)},Ti=[[0,0],[0,0],[0,0],[0,0]],kf=[.25,.3,.1,.15,.36,.32,.13,.22,.14,.09,.2,.26],Hf=(o,t,e,n,i)=>.5*(2*t+(e-o)*i+(2*o-5*t+4*e-n)*i*i+(3*t-o-3*e+n)*i*i*i),Hs=(o,t)=>{let e=0;for(;e<o.length-2&&o[e+1][0]<t;)e++;let n=o[Math.max(0,e-1)],i=o[e],s=o[e+1],r=o[Math.min(o.length-1,e+2)],c=Ai((t-i[0])/(s[0]-i[0]||1));return i.map((a,l)=>l?Ai(Hf(n[l],a,s[l],r[l],c),Math.min(a,s[l])-.006,Math.max(a,s[l])+.006):t)},go=[[.9,0],[.955,.05],[.982,.15],[.985,.3],[.992,.46],[1,.6],[.999,.69],[.988,.755],[.966,.8],[.93,.868],[.875,.93],[.8,.978],[.71,.997],[.62,.994],[.46,1.006],[.24,1.02],[0,1.025]],Gf=[0,2,5,7,9,11,13,16],ja=5;function t0(o,t,e,n,i){let{L:s,W:r,H:c,prof:a,wb:l,wr:f}=t,h=r/2,u=s/2,d=t.face??[0,1,2,3,4][t.st||0],p=kf[d],x=t.tailc??[.15,.17,.07,.07,.16,.15,.09,.13,.12,.06,.12,.16][d],b=t.ly||.68,N=c>1.7,_=c<1.3,g=[1,1,1],m=e?go.map((C,k)=>k):Gf,E=t.yn??(N?.34:_?.15:.22),T=t.bow??(d===3||d===2||d===6||d===8||d===9?.05:.085),w=C=>{let[,k,O,G]=Hs(a,C),W=hn(u-.95,u,C),Y=hn(u-.8,u,-C);if(k=ee(k,Math.min(k,E),hn(u-.5,u-.05,C)),k=ee(k,Math.min(k,E+.06),hn(u-.5,u-.05,-C)),u-C<.9){let ut=b+(d===3?.13:d===9?.19:d===8?.13:d===11&&N?.12:.068)+.15*(u-C),ct=ut-O;O+=ct>.05?ct:ct>-.05?(ct+.05)**2/.2:0}G=ee(G,Math.max(G,.965),W*.85),G=ee(G,Math.max(G,.97),Y*.8);let X=(ut,ct)=>{let pt=Math.abs(C-ut)/ct;return pt<1?.5+.5*Math.cos(pt*Math.PI):0},Q=Math.max(X(l[0],f+.42),X(l[1],f+.46)),J=X(l[0],f+.55),et=X(l[1],f+.6),at=hn(l[1]+f+.02,l[1]+f+.55,C)*hn(l[0]-f-.02,l[0]-f-.5,C),it=t.sculpt??(d===2?.35:_?1.25:1);return m.map(ut=>{let[ct,pt]=go[ut],yt=h*G*ct,wt=k+(O-k)*pt,Ct=pt<.9?Math.sin(Ai((pt+.05)/.95)*Math.PI)**.7:0;yt+=Q*Ct*(_?.034:.024)*it,pt>.1&&pt<.62&&(yt-=at*Math.sin((pt-.1)/.52*Math.PI)*.045*it),pt<.12&&(yt+=at*.012*it),ct>.5&&ct<.97&&pt>.79&&(wt+=(J*.032+et*.026)*it*Math.sin((ct-.5)/.47*Math.PI)*(_?1.3:.8));for(let xe of l){let It=f+.055,Pt=C-xe,H=f+It+(_?.032:.036)-Pt*Pt/(2.1*It),q=k+(O-k)*.978;H>q&&(wt+=(H-q)*hn(.45,.9,pt)*(ct>.66?1:.42+.58*hn(.12,.66,ct)))}let Wt=Math.min(1.05,yt/h)**2.3;return[yt,wt,C-p*W*Wt+x*Y*Wt]})},A=(()=>{let C=new Set([-u,u]),k=e===2?1:e?2.3:6.5,O=(Y,X,Q)=>{let J=Math.max(1,Math.round((X-Y)/Q));for(let et=0;et<=J;et++)C.add(+(Y+(X-Y)*et/J).toFixed(4))};O(-u,-u+.5,.055*k),O(u-.55,u,.055*k),O(-u+.5,u-.55,.1*k);for(let Y of a)C.add(Y[0]);let G=[...C].sort((Y,X)=>Y-X),W=[];for(let Y of G)(!W.length||Y-W[W.length-1]>.014||Y===u)&&W.push(Y);return W})().map(w),z=(C,k,O)=>{let G=C[Math.max(0,k-1)][O],W=C[Math.min(C.length-1,k+1)][O],Y=C[k][Math.max(0,O-1)],X=C[k][Math.min(C[k].length-1,O+1)],Q=[W[0]-G[0],W[1]-G[1],W[2]-G[2]],J=[X[0]-Y[0],X[1]-Y[1],X[2]-Y[2]];C.mid&&O===C[k].length-1&&(J[1]=0,J[2]=0);let et=[J[1]*Q[2]-J[2]*Q[1],J[2]*Q[0]-J[0]*Q[2],J[0]*Q[1]-J[1]*Q[0]],at=Math.hypot(...et);return at>1e-9?et.map(it=>it/at):null},P=(C,k,O,G=1,W)=>{let Y=C.map(($,K)=>$.map((nt,tt)=>{let rt=z(C,K,tt);return rt?rt=rt.map(ht=>ht*G):rt=[0,0,W||1],rt})),X=n(k),[Q,J,et]=O,[at,it,ut,ct]=X.aD,[pt,yt,wt,Ct]=X.aE,[Wt,xe,It,Pt]=X.aF,H=o.x.aK,q=o.x.aD,Z=o.x.aE,j=o.x.aF;for(let $=0;$<C.length-1;$++)for(let K=0;K<C[$].length-1;K++)for(let nt of[1,-1]){let tt=[[$,K],[$+1,K],[$+1,K+1],[$,K+1]],rt=nt*G>0?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(let ht of rt){let[ft,mt]=tt[ht],Lt=C[ft][mt],Bt=Y[ft][mt];o.p.push(Lt[0]*nt,Lt[1],Lt[2]),o.n.push(Bt[0]*nt,Bt[1],Bt[2]),o.u.push(0,0),o.c.push(Q,J,et),H.push(k),q.push(at,it,ut,ct),Z.push(pt,yt,wt,Ct),j.push(Wt,xe,It,Pt)}}};A.mid=1,P(A,i,g);let y=m.map((C,k)=>[go[C][0],k]).filter((C,k)=>m[k]>=ja).map(([,C])=>C),F=(C,k)=>{for(let O=0;O<C.length-1&&m[O+1]<=ja;O++)if(k>=C[O][0]&&k<=C[O+1][0]+1e-6)return ee(C[O][1],C[O+1][1],(k-C[O][0])/Math.max(1e-5,C[O+1][0]-C[O][0]));return C[0][1]},I=e===2?14:e?6:2,v=(C,k,O)=>{let G=[];for(let W=0;W<=I;W++){let Y=Math.sin((W/I*2-1)*Math.PI/2);G.push(y.map(X=>{let[Q,J,et]=C[X],at=Math.min(J,F(C,Q)),it=(at+J)/2,ut=(J-at)/2,ct=Math.pow(1-Math.abs(Y)**3,1/2.4)*(1-(Q/C[y[0]][0])**8);return[Q,it+ut*Y,et+k*O*ct*Math.min(1,ut/.14)]}))}return G.mid=1,P(G,i,g,-k,k),G},M=v(A[A.length-1],1,T),R=v(A[0],-1,t.bowt??.045),D=new Map,L=(C,k)=>{let O=Math.round(C*1e4),G=D.get(O);G||D.set(O,G=w(C));for(let W=0;W<G.length-1;W++)if(k>=G[W][1]&&k<=G[W+1][1])return ee(G[W][0],G[W+1][0],(k-G[W][1])/Math.max(1e-5,G[W+1][1]-G[W][1]));return k<G[0][1]?G[0][0]:G[m.length>9?9:4][0]};for(let C of l){let k=f+.055,O=e===2?36:e?14:6,G=Math.max(Hs(a,C)[1],E)-.01,W=Math.asin(Ai((G-f)/k,-.9,.9)),Y=Math.PI-W,X=n(1.5),Q=[.012,.012,.014];for(let J=0;J<O;J++){let et=[J,J+1].map(pt=>{let yt=ee(W,Y,pt/O),wt=f+Math.sin(yt)*k,Ct=C+Math.cos(yt)*k;return{a:yt,y:wt,z:Ct,x:L(Ct,wt)}}),at=(et[0].a+et[1].a)/2,it=[0,-Math.sin(at),-Math.cos(at)],ut=.016,ct=h-.34;for(let pt of[1,-1]){let yt=(wt,Ct,Wt,xe,It,Pt=0,H=0)=>{let q=(nt,tt,rt)=>[pt*tt(nt),nt.y-Math.sin(nt.a)*rt,nt.z-Math.cos(nt.a)*rt],Z=[q(et[0],wt,Pt),q(et[1],wt,Pt),q(et[1],Ct,H),q(et[0],Ct,H)],j=[Wt*pt,it[1],it[2]],$=Math.hypot(...j),K=j.map(nt=>nt/$);pt>0?o.quad(Z[0],Z[3],Z[2],Z[1],K,Ti,xe,It):o.quad(Z[0],Z[1],Z[2],Z[3],K,Ti,xe,It)};e&&(yt(wt=>wt.x+.001,wt=>wt.x-.004,.9,g,n(.46),0,.012),yt(wt=>wt.x-.004,wt=>wt.x-.03,0,g.map(wt=>wt*.16),n(.46),.012,.012)),yt(wt=>wt.x-(e?.03:0),()=>ct,0,Q,X,e?.004:0,0)}}if(!t.lift)for(let J of[1,-1])o.geo(new Gt(k,O).rotateY(J*Math.PI/2).translate(J*(h-.34),f,C),Q,X)}let U=(C,k,O,G,W,Y,X,Q,J=1)=>{let et=e===2?14:7,at=h*X,it=ut=>{let ct=C[0],pt=ct[ct.length-1][2];for(let yt=0;yt<ct.length-1;yt++)if(ut<=ct[yt][0]&&ut>=ct[yt+1][0]){pt=ee(ct[yt][2],ct[yt+1][2],(ct[yt][0]-ut)/Math.max(1e-5,ct[yt][0]-ct[yt+1][0]));break}return pt};for(let ut=-et;ut<et;ut++){let ct=at*ut/et,pt=at*(ut+1)/et,yt=it(Math.abs(ct))+k*W,wt=it(Math.abs(pt))+k*W,Ct=k*Y,Wt=[[ct,O,yt],[pt,O,wt],[pt,O+G,wt-k*.004],[ct,O+G,yt-k*.004],[ct,O+G,yt-Ct],[pt,O+G,wt-Ct],[ct,O,yt-Ct],[pt,O,wt-Ct]],xe=[-(wt-yt)/(pt-ct)*k,.1,1].map((Pt,H)=>H===2?k:H?Pt:Pt*k),It=(Pt,H,q,Z,j)=>k>0?o.quad(Wt[Pt],Wt[H],Wt[q],Wt[Z],j,Ti,Q,n(J)):o.quad(Wt[Z],Wt[q],Wt[H],Wt[Pt],j,Ti,Q,n(J));It(0,1,2,3,xe),It(3,2,5,4,[0,1,0]),It(6,7,1,0,[0,-1,0])}},V=[.016,.016,.018];if(e&&d!==2){if(U(M,1,E-.035,.03,_?.05:.012,.22,.8,V),(_||d===1)&&(U(R,-1,E+0,.03,.03,.3,.8,V),e===2))for(let C=-2;C<=2;C++)o.box(C*h*.22,E-.02,-u+.14,.012,.13,.34,0,V,n(1));if(!N&&e===2)for(let C of[-1,1]){let O=l[0]-f-.1,G=l[1]+f+.1;for(let W=0;W<6;W++){let Y=ee(G,O,W/6),X=ee(G,O,(W+1)/6),Q=Hs(a,(Y+X)/2)[1],J=L(Y,Q+.02),et=L(X,Q+.02);o.quad(...C>0?[[J+.03,Q-.01,Y],[J-.02,Q+.012,Y],[et-.02,Q+.012,X],[et+.03,Q-.01,X]]:[[-et-.03,Q-.01,X],[-et+.02,Q+.012,X],[-J+.02,Q+.012,Y],[-J-.03,Q-.01,Y]],[C*.3,.95,0],Ti,V,n(1))}}}return{sec:w,wide:L,nose:M,tail:R,F:d,yn:E,ev:Hs}}function Gs(o,t,e,n,i,s){let{wr:r}=t,c=t.W/2,a=e===2?44:e?18:10,l=v=>v.map(M=>new ot(...M)),f=t.rim||[.52,.53,.55],h=[.022,.022,.024],u=c-.012,d=v=>v.applyMatrix4(new Nt().makeRotationZ(-s*Math.PI/2)).translate(s*u,r,i),p=n(2),x=t.rs||(t.H<1.3?.74:.7),b=r*x,N=[[b,-.006],[r*.9,.012],[r*.97,-.006],[r,-.04],[r,-.2]],_=[[b-.004,-.018],[b+.004,.002],[ee(b,r,.3),.013],[ee(b,r,.6),.013],[ee(b,r,.82),.003],[r*.985,-.014],[r*.998,-.034],[r,-.06],[r,-.19],[r*.985,-.225],[r*.85,-.24]],g=t.tw||1,m=(e?_:N).map(([v,M])=>[v,M<-.05?M*g:M]);if(g>1&&m.push([r*.52,-.22*g],[.02,-.2*g]),o.geo(d(new zt(l(m).reverse(),a)),h,p),!e){o.geo(d(new Gt(b,10).rotateX(-Math.PI/2).translate(0,-.035,0)),[.03,.03,.032],p);for(let v=0;v<5;v++)o.geo(d(new Ot(r*.16,.01,b*.92).translate(0,-.02,b*.5).rotateY(v*1.25664)),f.map(M=>M*.75),p);return}o.geo(d(new zt(l([[b*.9,-.17],[b*.915,-.05],[b*.94,-.02],[b*.965,-.006],[b,-.002],[b+.004,-.012]]),a)),f,p),o.geo(d(new Gt(b*.93,a).rotateX(-Math.PI/2).translate(0,-.165,0)),[.012,.012,.014],n(1.5)),o.geo(d(new lt(b*.76,b*.76,.02,a).translate(0,-.115,0)),[.3,.3,.31],p),o.geo(d(new lt(b*.33,b*.36,.05,20).translate(0,-.095,0)),[.06,.06,.064],p);{let v=t.cal||[.16,.16,.17],M=i>0?-2.62:-.52,R=e===2?6:3,D=new zt(l([[b*.44,-.1],[b*.45,-.068],[b*.5,-.06],[b*.78,-.06],[b*.84,-.072],[b*.85,-.13]]),R,0,1.15);D.rotateY(s>0?M+1.5708+2.6:-M-.95-1.5708+2.6+1);let L=d(D);o.geo(L,v,n(1.5))}t.white&&o.geo(d(new zt(l([[ee(b,r,.18),.0145],[ee(b,r,.62),.0155]]).reverse(),a)),[.85,.84,.8],p);let E=t.sp||(t.H<1.2?10:t.H>1.7?6:(t.face===6,5)),T=t.twin??E<=6,w=e===2?6:2,S=r*(T?.1:1.05/E),A=r*(T?.075:.72/E),z=t.dish??.034,P=r*.1,y=v=>-.012-z*Math.pow(1-v,1.7)+(v>.86?.004*(v-.86)/.14:0),F=[],I=(v,M,R,D)=>{let L=[M[0]-v[0],M[1]-v[1],M[2]-v[2]],U=[D[0]-v[0],D[1]-v[1],D[2]-v[2]],V=[L[1]*U[2]-L[2]*U[1],L[2]*U[0]-L[0]*U[2],L[0]*U[1]-L[1]*U[0]],C=Math.hypot(...V)||1;F.push([v,M,R,D,V.map(k=>k/C)])};for(let v=0;v<E;v++)for(let M of T?[-1,1]:[0]){let R=v/E*6.2832,D=Math.cos(R),L=Math.sin(R),U=C=>{let k=C/w,O=ee(P,b*.955,k),G=ee(S,A,k)*(1+.5*Math.pow(k,9)),W=y(k),Y=M*r*ee(.055,T?.17:0,k),X=(Q,J)=>{let et=Y+Q;return[et*D+O*L,W+J,-et*L+O*D]};return[X(-G/2,-.03),X(-G*.34,0),X(G*.34,0),X(G/2,-.03)]},V=U(0);for(let C=1;C<=w;C++){let k=U(C);for(let O=0;O<3;O++)I(V[O],k[O],k[O+1],V[O+1]);V=k}}{let v=new Ut,M=[],R=[],D=[];for(let[L,U,V,C,k]of F){M.push(...L,...U,...V,...L,...V,...C);for(let O=0;O<6;O++)R.push(...k),D.push(0,0)}v.setAttribute("position",new gt(M,3)),v.setAttribute("normal",new gt(R,3)),v.setAttribute("uv",new gt(D,2)),o.geo(d(v),f,p)}if(o.geo(d(new zt(l([[r*.175,-.07],[r*.165,-.046],[r*.13,-.036],[r*.085,-.034]]),e===2?20:12)),f,p),o.geo(d(new lt(r*.088,r*.088,.014,16).translate(0,-.036,0)),[.03,.03,.033],p),e===2)for(let v=0;v<5;v++){let M=v*1.25664+.3;o.geo(d(new lt(.0085,.0085,.016,6).translate(Math.sin(M)*r*.128,-.036,Math.cos(M)*r*.128)),[.55,.55,.57],p)}}function e0(o,t,e,n,i,s,r,c){let a=t.H>1.7?1.35:t.H<1.25?.88:1,l=new Mt(1,e===2?20:10,e===2?14:7),f=l.attributes.position,h=(p,x)=>Math.sign(p)*Math.abs(p)**x;for(let p=0;p<f.count;p++){let x=h(f.getX(p),.72),b=h(f.getY(p),.72),N=f.getZ(p);N=N<0?N*.1:h(N,.85),f.setXYZ(p,x*.108*a*(1-.18*b*0),b*(.066+.012*x*i)*a,N*.088*a-x*i*.022)}l.computeVertexNormals(),l.translate(i*(s+.145*a),r+.03*a,c),o.geo(l,[1,1,1],n(.4));let u=new Gt(1,e===2?20:10),d=u.attributes.position;for(let p=0;p<d.count;p++)d.setXYZ(p,h(d.getX(p),.72)*.094*a,h(d.getY(p),.72)*.055*a,0);u.rotateY(Math.PI).translate(0,0,-.0125*a),u.rotateY(i*.24),u.translate(i*(s+.145*a),r+.03*a,c),o.geo(u,[.46,.5,.55],n(1)),o.box(i*(s+.02),r-.05*a,c+.01,.15*a,.03,.055,0,[.018,.018,.02],n(1))}var n0=`{ float cx=ax/hw,ly=vE.z,mid=(vE.x+vE.y)*.5; int F=int(vF.x+.5),R=int(vF.y+.5); vec3 rd=normalize(o-vCo); float sx=o.x<0.?-1.:1.; kR=.24;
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
    diffuseColor.rgb=mix(diffuseColor.rgb,vC3,ps); if(ps>.5){ kR=.24; kG=0.; } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.011),e*(1.-ps)); if(e>.5&&ps<.5) kR=.12; if(F==2||F==3||F==0||F==8){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.61,.63),tr); if(tr>.5){ kR=.08; kG=0.; } } } }`,i0="if(vF.z>.1&&vK>1.7&&vK<2.3&&vC2.r<.31){ vec2 p=vec2(vO.y-vD.z,vO.z-(vO.z>0.?vE.x:vE.y)); float r=length(p)/vD.z,a=atan(p.y,p.x),q=max(length(fwidth(vO)),.0008)/vD.z; if(vC2.r<.03){ float side=step(.5,abs(normalize(vN0).x)); float ln=(1.-smoothstep(.006,.006+q,abs(r-.965)))+(1.-smoothstep(.005,.005+q,abs(r-.80))); float tx=step(.845,r)*step(r,.915)*step(.35,fract(a*19.))*step(.4,fract(sin(floor(a*19.)*12.9)*43758.5))*step(.55,abs(sin(a*1.)))*clamp(.01/q,0.,1.); diffuseColor.rgb+=side*(.020*min(ln,1.)+.055*tx); if(side<.5){ float x=abs(vO.x),t=max(smoothstep(.38,.46,abs(fract(x*26.)-.5)),smoothstep(.36,.45,abs(fract(a*24.+x*9.)-.5))); diffuseColor.rgb*=1.-.75*t*clamp(.02/q,0.,1.); } } else if(vC2.r>.29&&r>.30){ float h=length(vec2(fract(a*5.7296+floor(r*14.)*.37)-.5,(fract(r*14.)-.5))*vec2(r*2.4,1.)); diffuseColor.rgb*=mix(1.,smoothstep(.16,.22,h),.75*clamp(.02/q,0.,1.)); diffuseColor.rgb*=.85+.15*sin(r*240.); } }";var dt=[.02,.02,.022],St=[.62,.63,.65],Vs=[.72,.5,.18],Vf=[.045,.045,.05],Vt=[1,1,1],vo=[1,.45,.06],s0=[[0,0],[0,0],[0,0],[0,0]],fe=(o,t,e,n,i,s,r=8)=>{let c=new B(...t),a=new B(...e).sub(c),l=a.length();o.geo(new lt(n,n,l,r).applyQuaternion(new Zt().setFromUnitVectors(new B(0,1,0),a.normalize())).translate(c.x+a.x*l/2,c.y+a.y*l/2,c.z+a.z*l/2),i,s)},xo=(o,t,{w:e,y:n,h:i,z0:s,z1:r,bar:c=St})=>{let a=(s+r)/2,l=r-s;for(let f of[-1,1])o.box(f*(e-.045),n,a,.09,i,l,0,Vt,t(.4)),o.box(f*(e-.045),n+i,a,.1,.02,l,0,dt,t(1));o.box(0,n,s+.04,e*2,i,.08,0,Vt,t(.4)),o.box(0,n+.03,a,e*2-.16,.02,l-.08,0,Vf,t(1));for(let f=-4;f<=4;f++)o.box(f*e*.2,n+.045,a,.05,.014,l-.12,0,[.07,.07,.073],t(1));if(c){for(let f of[-1,1])fe(o,[f*e*.88,n+i,r-.14],[f*e*.76,n+i+.62,r-.08],.038,c,t(1)),fe(o,[f*e*.88,n+i,r-1],[f*e*.76,n+i+.6,r-.1],.03,c,t(1));fe(o,[-e*.76,n+i+.62,r-.08],[e*.76,n+i+.62,r-.08],.038,c,t(1))}},Ri=(o,t,e,n,i,s,r,c,a,l)=>{let f=l===2?16:8;for(let h of[-1,1])for(let u=0;u<f;u++){let d=[u,u+1].map(_=>.1+_/f*2.94),p=(_,g,m)=>[h*(e+m),i+Math.sin(_)*g,n+Math.cos(_)*g],x=_=>[0,Math.sin(_),Math.cos(_)],b=(d[0]+d[1])/2,N=(_,g,m,E,T)=>h>0?o.quad(_,g,m,E,T,s0,c,t(a)):o.quad(E,m,g,_,T,s0,c,t(a));N(p(d[0],s+.07,0),p(d[0],s+.05,r),p(d[1],s+.05,r),p(d[1],s+.07,0),x(b)),N(p(d[0],s+.05,r),p(d[0],s-.015,r-.01),p(d[1],s-.015,r-.01),p(d[1],s+.05,r),[h,0,0])}},r0=(o,t,e,n,i,s=5)=>{for(let r=0;r<s;r++){let c=(r/(s-1)-.5)*i;o.geo(new be(.022,.07,3,8).rotateZ(1.5708).translate(c,e,n),vo,t(8))}},o0=(o,t)=>o.map(([e,n,i,...s])=>[e,n+t,i+t,...s]);function a0(o){let t=(m,E,T,w)=>({...o(m,E,T),...w}),e=t(5.78,2.04,1.66,{st:3,face:8,back:8,ty:.9,bow:.02,wr:.41,rim:[.64,.65,.67],sp:14,twin:!1,dish:.012,rs:.72,wb:[1.88,-1.74],ly:.87,belt:1.085,my:1.17,mz:.84,seats:[.12,-1.1],prof:[[-2.89,.44,.95,.84],[-2.8,.33,1.03,.93],[-2.4,.26,1.075,.985],[-1.5,.23,1.09,1],[0,.23,1.09,1],[1.2,.23,1.09,.995],[2,.24,1.07,.98],[2.5,.27,1.055,.96],[2.78,.31,1.03,.93],[2.89,.38,.98,.89]],cab:[[-2.3,1.075,1.1,.84,.78],[-1.98,1.075,1.32,.88,.74],[-1.5,1.08,1.57,.91,.71],[-.9,1.085,1.655,.92,.7],[.1,1.085,1.66,.92,.7],[.5,1.085,1.6,.92,.71],[.86,1.08,1.37,.91,.75],[1.2,1.075,1.095,.89,.82]],extra(m,E,T){for(let w of[-1,1])m.box(w*.99,.3,.02,.05,.045,2.5,0,St,E(1));m.geo(new vi(.045).scale(.7,1.25,.7).translate(0,1.1,2.66),St,E(1)),T===2&&m.geo(new lt(.02,.03,.03,10).translate(0,1.045,2.66),St,E(1))}}),n=t(5.08,2.03,1.385,{st:4,face:8,back:8,ty:.8,wr:.39,rim:[.5,.51,.53],sp:9,twin:!0,cal:[.55,.38,.1],wb:[1.5,-1.42],ly:.72,belt:.95,my:1.02,mz:.5,seats:[-.28],prof:[[-2.54,.42,.86,.8],[-2.45,.3,.955,.92],[-2.05,.22,1.005,.99],[-1.38,.19,1.02,1],[-.4,.18,.95,.985],[.5,.18,.945,.98],[1.35,.18,.965,.995],[2,.19,.93,.985],[2.4,.23,.865,.93],[2.54,.33,.76,.84]],cab:[[-2.15,.985,1.01,.82,.74],[-1.5,.98,1.2,.87,.69],[-.95,.965,1.35,.9,.67],[-.45,.95,1.385,.91,.665],[0,.945,1.35,.91,.68],[.5,.945,1.17,.9,.735],[1,.945,.965,.88,.8]]}),i=t(4.74,1.97,1.275,{st:4,face:5,back:4,ty:.72,wr:.37,rim:[.4,.41,.43],sp:12,twin:!1,cal:[.72,.52,.06],wb:[1.48,-1.34],ly:.6,belt:.885,my:.95,mz:.15,seats:[-.58],sculpt:1.5,prof:[[-2.37,.4,.8,.78],[-2.28,.27,.92,.91],[-1.95,.19,.975,.99],[-1.36,.16,.985,1],[-.6,.15,.895,.965],[.3,.15,.87,.95],[1.1,.15,.89,.985],[1.6,.15,.85,.985],[2.02,.17,.75,.93],[2.26,.2,.64,.82],[2.37,.27,.52,.68]],cab:[[-2,.945,.97,.72,.64],[-1.45,.93,1.13,.81,.62],[-.98,.905,1.25,.865,.62],[-.6,.89,1.275,.88,.62],[-.2,.88,1.235,.885,.635],[.2,.875,1.07,.875,.7],[.62,.87,.885,.85,.77]]}),s=t(4.48,1.92,1.29,{face:11,back:11,ty:.8,wr:.36,rim:[.16,.16,.17],sp:5,twin:!0,cal:[.1,.45,.22],wb:[1.26,-1.2],ly:.64,belt:.885,my:.97,mz:.62,seats:[0],wing:1.14,sculpt:1.4,prof:[[-2.24,.4,.84,.76],[-2.16,.27,.95,.9],[-1.85,.19,.985,.99],[-1.2,.165,.975,1],[-.45,.155,.9,.97],[.4,.155,.865,.955],[1.1,.155,.865,.985],[1.6,.16,.8,.965],[1.98,.185,.69,.89],[2.16,.22,.6,.79],[2.24,.3,.49,.65]],cab:[[-1.95,.95,.985,.7,.62],[-1.5,.95,1.1,.79,.625],[-.95,.93,1.23,.855,.63],[-.35,.9,1.29,.885,.635],[.05,.885,1.285,.895,.64],[.42,.875,1.18,.89,.68],[.8,.87,1,.875,.73],[1.12,.865,.88,.85,.79]],extra(m,E,T){for(let w=0;w<5;w++)m.box(0,.992-w*.004,-1.76-w*.07,.86,.016,.034,0,dt,E(1));m.box(0,.16,-2.18,1.3,.1,.16,0,dt,E(1))}}),r=t(5.32,1.96,1.49,{st:3,face:11,back:11,ty:.8,wr:.385,rim:[.58,.59,.61],sp:10,twin:!0,wb:[1.66,-1.56],ly:.7,belt:.965,my:1.03,mz:.72,seats:[.12,-.98],prof:[[-2.66,.4,.88,.8],[-2.57,.28,.975,.91],[-2.15,.21,1,.98],[-1.4,.18,.99,1],[0,.18,.97,1],[1.3,.18,.96,.995],[2,.19,.92,.975],[2.42,.22,.85,.91],[2.58,.26,.78,.84],[2.66,.34,.68,.74]],cab:[[-2.1,.985,1.01,.84,.77],[-1.65,.98,1.23,.88,.72],[-1.1,.97,1.43,.91,.7],[-.4,.965,1.49,.92,.695],[.15,.96,1.475,.92,.7],[.55,.96,1.35,.915,.725],[.95,.955,1.13,.9,.775],[1.28,.95,.965,.88,.83]],extra(m,E){for(let T of[-1,1])m.box(T*.955,.27,.05,.05,.03,2.3,0,St,E(1))}}),c=t(4.72,1.98,1.99,{st:3,face:11,back:3,ty:1.02,wr:.43,rim:[.1,.1,.11],sp:5,twin:!0,wb:[1.42,-1.38],ly:.98,belt:1.225,my:1.34,mz:.7,yn:.46,sculpt:.5,bow:.02,fl:.36,seats:[.15,-.82],prof:[[-2.36,.54,1.17,.95],[-2.31,.47,1.22,.98],[-1.5,.43,1.24,1],[0,.42,1.235,1],[1,.42,1.23,.995],[1.9,.44,1.2,.985],[2.27,.47,1.16,.97],[2.36,.54,1.09,.94]],cab:[[-2.3,1.22,1.27,.955,.9],[-2.26,1.22,1.9,.96,.87],[-2.1,1.22,1.975,.96,.865],[.2,1.22,1.985,.96,.865],[.6,1.22,1.935,.96,.87],[.79,1.22,1.6,.955,.89],[.94,1.215,1.25,.95,.92]],extra(m,E,T){let w=E(1);m.geo(new lt(.4,.4,.2,T?28:12).rotateX(1.5708).translate(0,1.16,-2.5),dt,w),m.geo(new lt(.3,.3,.215,T?24:10).rotateX(1.5708).translate(0,1.16,-2.5),Vt,E(.4));for(let S of[-1,1]){fe(m,[S*.74,2.05,-1.95],[S*.74,2.05,.15],.022,dt,w),m.box(S*1.02,.4,0,.17,.05,1.9,0,dt,w);for(let A of[-1.9,-.9,.1])m.box(S*.74,1.985,A,.03,.07,.05,0,dt,w)}for(let S=0;S<6;S++)fe(m,[-.74,2.05,-1.85+S*.38],[.74,2.05,-1.85+S*.38],.014,dt,w);m.box(0,2,.3,1.15,.075,.07,0,dt,w);for(let S=0;S<7;S++)m.box(-.48+S*.16,2.014,.337,.12,.046,.01,0,[1,.93,.78],E(8));Ri(m,E,.955,1.42,.43,.47,.07,dt,1,T),Ri(m,E,.965,-1.38,.43,.47,.06,dt,1,T)}}),a=[[-2.28,.42,.82,.82],[-2.2,.28,.915,.93],[-1.85,.17,.955,.995],[-1.25,.14,.94,1],[-.5,.13,.835,.96],[.3,.13,.77,.945],[1,.13,.795,.985],[1.45,.13,.775,.995],[1.86,.135,.65,.955],[2.13,.15,.52,.87],[2.28,.19,.38,.7]],l={st:4,face:4,back:5,ty:.74,wr:.36,rim:[.46,.47,.49],sp:10,twin:!1,cal:[.72,.52,.06],wb:[1.42,-1.3],ly:.52,belt:.805,my:.9,mz:.86,seats:[.02],sculpt:1.6,prof:a},f=t(4.56,1.99,1.185,{...l,cab:[[-1.85,.92,.945,.56,.48],[-1.2,.89,1.05,.71,.54],[-.6,.84,1.145,.8,.57],[-.15,.8,1.185,.84,.58],[.25,.785,1.15,.85,.605],[.7,.775,1,.85,.66],[1.25,.765,.785,.83,.75]],extra(m,E){for(let T of[-1,1])for(let w=0;w<3;w++)m.box(T*(.965-w*.004),.56+w*.07,-.62-w*.05,.02,.018,.36,0,dt,E(1))}}),h=t(4.56,1.99,1.14,{...l,open:1,lea:[.42,.2,.08],rim:[.6,.45,.18],ws:[1.08,.79,.45,1.13],belt:.82,seats:[-.08],extra(m,E,T){for(let w of[-1,1])m.geo(new Mt(.28,T?18:8,T?12:6,0,6.283,0,1.5708).scale(.92,.72,2.3).translate(w*.42,.86,-.98),Vt,E(.4))}}),u=t(4.72,1.96,1.36,{face:10,back:10,ty:.8,wr:.375,rim:[.2,.2,.21],sp:7,twin:!1,cal:[.72,.3,.03],wb:[1.45,-1.36],ly:.66,belt:.93,my:1,mz:.45,seats:[-.15],wing:1.25,sculpt:1.5,prof:[[-2.36,.4,.9,.86],[-2.3,.27,.985,.95],[-1.95,.18,1,.99],[-1.3,.155,.99,1],[-.4,.15,.935,.98],[.6,.15,.915,.98],[1.4,.15,.905,1],[1.9,.16,.84,.975],[2.22,.19,.74,.89],[2.36,.27,.6,.76]],cab:[[-2,.985,1.01,.82,.74],[-1.55,.975,1.17,.86,.7],[-1,.955,1.33,.895,.675],[-.4,.94,1.36,.905,.67],[.05,.93,1.325,.905,.68],[.5,.925,1.14,.895,.735],[.95,.915,.935,.87,.8]],extra(m,E){for(let T of[-1,1])m.box(T*.42,.945,1.25,.16,.022,.3,0,dt,E(1)),m.box(T*.97,.17,.05,.1,.03,2.05,0,dt,E(1));m.box(0,.13,-2.2,1.35,.08,.16,0,dt,E(1))}}),d=[[-3.27,.68,1.12,.95],[-3.22,.6,1.14,.985],[-1.04,.52,1.14,1],[-.97,.48,1.4,1],[0,.47,1.39,1],[1.5,.47,1.39,1],[2.45,.49,1.375,.99],[2.92,.52,1.345,.97],[3.17,.55,1.31,.95],[3.27,.62,1.22,.92]],p=[[-.95,1.39,1.43,.93,.87],[-.91,1.39,2.06,.94,.8],[-.6,1.385,2.125,.95,.79],[.95,1.38,2.125,.95,.79],[1.3,1.375,2.02,.945,.8],[1.66,1.37,1.72,.94,.83],[2.05,1.36,1.39,.93,.87]],x=(m,E,T,w,S,A)=>{for(let z of[-1,1])m.geo(new lt(.075,.075,S,14).translate(z*A,T+S/2,w),St,E(1)),m.geo(new lt(.08,.075,.16,14).rotateX(-.5).translate(z*A,T+S+.05,w-.03),St,E(1)),m.geo(new lt(.066,.066,.02,12).rotateX(-.5).translate(z*A,T+S+.125,w-.068),[.005,.005,.005],E(1))},b=t(6.54,2.42,2.13,{st:3,face:9,back:3,ty:1,bw:2.12,fl:.44,tw:1.15,wr:.47,rim:[.66,.67,.69],sp:8,twin:!1,wb:[2.08,-1.98],ly:1.06,belt:1.385,my:1.52,mz:1.42,yn:.56,bow:.03,sculpt:.7,seats:[.78,-.3],prof:d,cab:p,extra(m,E,T,w){xo(m,E,{w:1.045,y:1.1,h:.36,z0:-3.24,z1:-1.06}),r0(m,E,2.16,.96,1.25);for(let S of[-1,1])m.box(S*1.08,.5,.28,.16,.05,2.3,0,St,E(1)),Gs(m,{...w,W:2.6},T,E,-1.98,S);Ri(m,E,1.03,-1.98,.47,.54,.27,Vt,.4,T),m.box(0,.58,3.3,2.06,.24,.14,0,St,E(1)),m.box(0,.62,-3.32,2,.18,.14,0,St,E(1)),x(m,E,1.14,-1.24,1.12,.84)}}),N=t(5.86,2.32,2.14,{st:3,face:9,back:3,ty:1.08,bw:2.1,tr:2.3,fl:.56,tw:1.5,wr:.53,rim:[.08,.08,.085],sp:6,twin:!0,cal:[.7,.1,.04],wb:[1.86,-1.8],ly:1.14,belt:1.45,my:1.58,mz:1.2,yn:.72,bow:.05,sculpt:1.1,seats:[.5],prof:[[-2.93,.84,1.18,.95],[-2.88,.76,1.2,.985],[-.98,.64,1.2,1],[-.91,.6,1.46,1],[0,.58,1.45,1],[1.3,.58,1.455,1],[2.1,.62,1.43,.985],[2.6,.68,1.37,.95],[2.84,.73,1.31,.91],[2.93,.8,1.2,.85]],cab:[[-.89,1.455,1.49,.92,.86],[-.85,1.455,2.06,.93,.79],[-.55,1.45,2.135,.94,.78],[.55,1.445,2.135,.94,.78],[.9,1.44,2.03,.94,.79],[1.28,1.435,1.74,.93,.82],[1.7,1.425,1.455,.92,.86]],extra(m,E,T){xo(m,E,{w:1.035,y:1.16,h:.36,z0:-2.9,z1:-1,bar:dt}),Ri(m,E,1,1.86,.53,.6,.16,dt,1,T),Ri(m,E,1,-1.8,.53,.6,.16,dt,1,T);let w=E(1);m.geo(new jt(.38,.13,T?10:6,T?26:12).rotateX(1.25).translate(0,1.52,-1.66),dt,w),m.geo(new lt(.28,.28,.14,6).rotateX(-.32).translate(0,1.52,-1.66),[.1,.1,.11],w),m.box(0,2.16,.62,1.3,.09,.1,0,dt,w);for(let S=0;S<8;S++)m.box(-.56+S*.16,2.178,.672,.13,.056,.01,0,[1,.94,.8],E(8));for(let S of[-1,1])fe(m,[S*.5,.62,2.96],[S*.5,1.02,3.1],.035,dt,w),m.geo(new lt(.11,.11,.08,16).rotateX(1.5708).translate(S*.3,.98,3.1),dt,w),m.geo(new Gt(.092,16).translate(S*.3,.98,3.142),vo,E(8)),m.box(S*1.05,.56,.1,.12,.07,1.9,0,dt,w);fe(m,[-.5,1.02,3.1],[.5,1.02,3.1],.035,dt,w),m.box(0,.62,2.92,1.7,.3,.06,0,[.45,.46,.48],w)}}),_=.88,g=t(6.2,2.86,3.02,{st:3,face:9,back:3,ty:1.9,bw:2.14,tr:2.84,lift:1,mir:0,fl:1.3,tw:2.6,wr:.88,rim:[.7,.71,.73],sp:8,twin:!0,rs:.5,cal:[.7,.05,.04],wb:[1.98,-1.86],ly:1.94,belt:2.265,my:2.4,mz:1.3,yn:1.44,bow:.03,sculpt:.4,seats:[.7,-.35],prof:o0(d,_).map(([m,E,T,w])=>[m*.948,E,T,w]),cab:o0(p,_).map(([m,E,T,w,S])=>[m*.948,E,T,w,S]),extra(m,E,T){let w=E(1),S=[.72,.06,.04];xo(m,E,{w:1.05,y:1.98,h:.36,z0:-3.07,z1:-1}),r0(m,E,3.045,.9,1.25),m.box(0,3.03,.42,1.35,.1,.12,0,dt,w);for(let A=0;A<8;A++)m.box(-.56+A*.16,3.05,.485,.13,.062,.01,0,[1,.94,.8],E(8));for(let A of[-1,1])fe(m,[A*.42,1.16,2.9],[A*.42,1.16,-2.85],.085,S,w),fe(m,[A*1,2.34,1.12],[A*1.26,2.44,1.2],.022,dt,w),m.box(A*1.32,2.34,1.18,.05,.3,.2,0,dt,w),m.box(A*1.32,2.36,1.075,.19,.26,.02,0,[.3,.33,.36],w);for(let A of[1.98,-1.86]){fe(m,[-1.15,.88,A],[1.15,.88,A],.1,[.16,.16,.17],w,12),m.geo(new Mt(.26,T?16:8,T?12:6).scale(1,.95,.9).translate(.12,.88,A),[.2,.2,.21],w);for(let z of[-1,1]){let P=A>0?-1:1;fe(m,[z*.44,1.14,A+P*1.25],[z*.78,.84,A],.05,S,w);for(let y of[-.22,.22])fe(m,[z*.8,.9,A+y],[z*.58,1.95,A+y*1.6],.045,[.85,.66,.06],w),fe(m,[z*.8,.9,A+y],[z*.7,1.38,A+y*1.3],.065,St,w)}}x(m,E,2.02,-1.16,1.1,.84),m.box(0,1.4,3.12,2.08,.26,.12,0,St,w),m.box(0,1.46,-3.14,2,.2,.12,0,St,w);for(let A of[-1,1]){m.box(A*1.12,1.16,.05,.1,.04,.55,0,dt,w);for(let z of[-.22,.32])fe(m,[A*1.1,1.18,z],[A*1.04,1.46,z],.018,dt,w);m.box(A*.55,1.05,-3.16,.62,.4,.015,0,dt,w)}}});return{lord:e,duke:n,halden:i,falk:s,kaiser:r,fels:c,corsa:f,spider:h,raijin:u,mast:b,baja:N,king:g,bagger:{moto:1,bk:"bagger",L:2.56,W:.96,H:1.38,wr:.335,sit:-.07},furia:{moto:1,bk:"furia",L:2.08,W:.8,H:1.12,wr:.325,sit:0},atlas:{moto:1,bk:"atlas",L:2.24,W:.94,H:1.44,wr:.35,sit:.05},triton:{moto:1,bk:"triton",L:2.95,W:1.62,H:1.3,wr:.345,sit:-.08}}}var l0=["bagger","furia","atlas","triton"];function Wf(o,t,e,n=0){o=o.map(([f,h,u,d,p=2.3,x=0])=>[f,h,u,d,p,x]);let i=[],s=[],r=[],c=(f,h,u,d,p)=>.5*(2*h+(u-f)*p+(2*f-5*h+4*u-d)*p*p+(3*h-f-3*u+d)*p*p*p);for(let f=0;f<o.length-1;f++)for(let h=0;h<e;h++){let u=h/e,d=p=>o[Math.max(0,Math.min(o.length-1,p))];r.push(o[f].map((p,x)=>c(d(f-1)[x],d(f)[x],d(f+1)[x],d(f+2)[x],u)))}r.push(o[o.length-1]);for(let[f,h,u,d,p,x]of r)for(let b=0;b<t;b++){let N=b/t*6.28319,_=Math.cos(N),g=Math.sin(N),m=2/Math.max(1.6,p),E=Math.sign(g)*Math.abs(g)**m;i.push(n+Math.max(.001,u)*Math.sign(_)*Math.abs(_)**m*(1-.22*x*E),h+Math.max(.001,d)*E,f)}let a=r.length;for(let f=0;f<a-1;f++)for(let h=0;h<t;h++){let u=f*t+h,d=f*t+(h+1)%t,p=u+t,x=d+t;s.push(u,d,x,u,x,p)}for(let[f,h]of[[0,1],[a-1,0]]){let u=i.length/3;i.push(n,r[f][1],r[f][0]);for(let d=0;d<t;d++){let p=f*t+d,x=f*t+(d+1)%t;h?s.push(u,x,p):s.push(u,p,x)}}let l=new Ut;return l.setAttribute("position",new gt(i,3)),l.setIndex(s),l.computeVertexNormals(),l}function c0(o,t,e){let n=o.bk,i={bagger:.86,furia:.7,atlas:.78,triton:1.12}[n],s={bagger:-.76,furia:-.68,atlas:-.72,triton:-.86}[n],r=o.wr,c=v=>({aK:[v],aD:[o.L/2,.36,r,.7],aE:[i,s,.8,o.H]}),a=c(.4),l=c(1),f=c(2),h=v=>Math.max(5,Math.round(v*(t===2?1.3:t?1:.5))),u=(v,M,R,D,L=l)=>fe(e,v,M,R,D,L,h(10)),d=[.022,.022,.024],p=[.03,.03,.032],x=(v,M,R,D=0)=>e.geo(Wf(v,h(20),t===2?5:t?3:1,D),M,R),b=(v,M,R,D)=>{for(let L of[-1,1])x(v,M,R,L*D)},N=(v,M,R,D,L,U,V=1,C=1,k=1)=>e.geo(new Mt(v,h(16),h(12)).scale(V,C,k).translate(M,R,D),L,U),_=(v,M,R,D=l)=>e.geo(new rn(new sn(v.map(L=>new B(...L))),h(v.length*6),M,h(10),!1),R,D),g=(v,M,R,D,L=[1,.96,.88])=>{e.geo(new zt([[.001,-D*1.5],[D*.7,-D*1.3],[D*1.08,-D*.4],[D*1.12,.004],[D,.006]].map(([U,V])=>new ot(U,V)),h(20)).rotateX(Math.PI/2).translate(v,M,R),St,l),e.geo(new Mt(D*1.6,h(18),h(6),0,6.283,0,.67).rotateX(Math.PI/2).translate(v,M,R-D*1.24),L,c(8))},m=(v,M,R,D=.12,L=.04)=>{e.box(v,M-L/2-.008,R+.012,D+.016,L+.016,.03,0,dt,l),e.geo(new Ot(D,L,.03).translate(v,M,R),[1,.03,.02],c(8))},E=(v,M,R,D,L,U,V)=>{let C=(G,W)=>new ot(G,W),k=D-.001;e.geo(new zt([C(D-R*1.75,-R*.72),C(D-R*1.1,-R*1.02),C(D-R*.42,-R*.86),C(D-R*.1,-R*.45),C(k,0),C(D-R*.1,R*.45),C(D-R*.42,R*.86),C(D-R*1.1,R*1.02),C(D-R*1.75,R*.72)],h(40)).rotateZ(-Math.PI/2).translate(v,D,M),d,f);let O=D-R*1.75;e.geo(new zt([C(O-.022,-R*.5),C(O+.006,-R*.72),C(O+.006,-R*.62),C(O-.016,0),C(O+.006,R*.62),C(O+.006,R*.72),C(O-.022,R*.5),C(O-.03,0),C(O-.022,-R*.5)],h(36)).rotateZ(-Math.PI/2).translate(v,D,M),U,l),e.geo(new lt(.042,.042,.17,h(12)).rotateZ(Math.PI/2).translate(v,D,M),St,l);for(let G=0;G<L;G++){let W=G/L*6.2832,Y=L>12?(G&1?1:-1)*.04:0;if(L>12)u([v+Y,D,M],[v,D+Math.cos(W)*O,M+Math.sin(W)*O],V,U,f);else for(let X of[-.1,.1])u([v,D+Math.cos(W)*.03,M+Math.sin(W)*.03],[v,D+Math.cos(W+X)*O,M+Math.sin(W+X)*O],V,U,f)}},T=(v,M,R=r,D=.13)=>{e.geo(new Vn(D*.58,D,h(28)).rotateY(v<0?-Math.PI/2:Math.PI/2).translate(v,R,M),[.42,.43,.45],l),e.geo(new Vn(D*.28,D*.42,h(20)).rotateY(v<0?-Math.PI/2:Math.PI/2).translate(v,R,M),[.06,.06,.065],l),e.box(v*1.08,R+.02,M-D*.92,.035,.11,.06,0,dt,l)},w=(v,M,R,D,L,U,V)=>{for(let C=0;C<L;C++)e.geo(new lt(D,D,.013,h(18)).translate(0,C*.027,0).rotateX(V).translate(v,M,R),U,l);e.geo(new lt(D*.84,D*.84,L*.027,h(14)).translate(0,L*.0135,0).rotateX(V).translate(v,M,R),[.05,.05,.055],l)},S=(v,M,R,D,L,U,V,C=a)=>{let k=t===2?22:t?12:7,O=[[-1,-.05],[-.94,0],[-.6,.035],[0,.045],[.6,.035],[.94,0],[1,-.05]],G=[],W=[],Y=O.length;for(let J=0;J<=k;J++){let et=U+(V-U)*J/k,at=Math.min(1,Math.sin(J/k*Math.PI)*3+.55);for(let[it,ut]of O){let ct=R+ut;G.push(v+it*D*at,r+Math.sin(et)*ct,M+Math.cos(et)*ct)}}for(let J of[0,1])for(let et=0;et<k;et++)for(let at=0;at<Y-1;at++){let it=et*Y+at,ut=it+1,ct=it+Y,pt=ut+Y;J?W.push(it,pt,ut,it,ct,pt):W.push(it,ut,pt,it,pt,ct)}let X=J=>{let et=new Ut;return et.setAttribute("position",new gt(G,3)),et.setIndex(J),et.computeVertexNormals(),et},Q=W.length/2;e.geo(X(W.slice(0,Q)),L,C),e.geo(X(W.slice(Q)),L,C)},A=(v,M,R=.088,D=St)=>{x([[v-.27,M+.02,.09,.08,3],[v-.2,M+.02,.15,.13,3.4],[v+.12,M+.04,.155,.14,3.4],[v+.24,M+.05,.1,.09,3]],[.16,.16,.17],l);for(let L of[-1,1])e.geo(new zt([[.001,.045],[.07,.04],[.105,.022],[.12,0]].map(([U,V])=>new ot(U,V)),h(22)).rotateZ(-L*Math.PI/2).translate(L*.145,M+.05,v+.04),D,l),x([[v-.25,M+.03,.02,.05],[v-.16,M+.03,.03,.09],[v-.03,M+.02,.028,.07]],D,l,L*.15);for(let L of[-.42,.42]){let U=[0,M+.14,v+L*.26];w(...U,R,8,D,L),e.geo(new lt(R*.8,R*1.02,.06,h(16)).translate(0,.25,0).rotateX(L).translate(...U),D,l);for(let V of[-1,1])u([V*.1,M+.06,v+L*.2],[V*.085,M+.14+.24*Math.cos(L),v+L*.26+.24*Math.sin(L)],.011,D)}e.geo(new lt(.085,.085,.06,h(22)).rotateZ(Math.PI/2).translate(.165,M+.3,v),D,l)},z=(v,M,R)=>{for(let D of[-1,1])u([D*(R-.13),v,M+.03],[D*R,v-.005,M-.01],.021,p),u([D*(R-.14),v-.01,M+.075],[D*(R-.01),v-.02,M+.06],.007,St)},P=(v,M,R,D=St)=>{for(let L of[-1,1])_([[L*(R-.1),v,M+.04],[L*(R-.06),v+.09,M+.07],[L*(R+.01),v+.135,M+.07]],.006,D),x([[M+.035,v+.155,.062,.036,2.8],[M+.06,v+.155,.064,.038,2.8],[M+.105,v+.155,.02,.014,2.4]],D,l,L*(R+.01))},y=(v,M,R)=>{for(let D of[-1,1])N(.026,D*R,v,M,vo,c(8),1,1,1.3)},F=[.17,.085,.05],I=[.1,.1,.11];if(n==="bagger"){E(0,i,.066,r,7,St,.011),E(0,s,.082,r,7,St,.011),S(0,i,r+.02,.085,Vt,.35,3.05),S(0,s,r+.025,.11,Vt,.9,3.5);for(let v of[-1,1])T(v*.082,i),u([v*.115,r,i],[v*.115,.7,.69],.034,[.45,.46,.48]),u([v*.115,.66,.707],[v*.115,1,.545],.026,St),u([v*.1,r,s],[v*.13,.4,-.18],.026,dt),_([[0,1.07,.5],[v*.16,1.12,.46],[v*.3,1.13,.3],[v*.4,1.11,.2]],.014,St);b([[-1.16,.6,.055,.1,3.2],[-1.1,.6,.098,.155,3.4],[-.85,.585,.112,.165,3.6],[-.6,.6,.1,.145,3.2],[-.47,.64,.045,.085,2.6]],Vt,a,.285),b([[-1.14,.755,.06,.012,3],[-.85,.765,.108,.016,3],[-.56,.755,.07,.012,3]],St,l,.285);for(let v of[-1,1])e.box(v*.285,.69,-.85,.235,.006,.6,0,dt,l),m(v*.285,.6,-1.165,.085,.1),_([[v*.12,.6,.22],[v*.18,.46,.32],[v*.19,.3,.26],[v*.2,.27,0],[v*.245,.28,-.3]],.024,St),u([v*.245,.28,-.28],[v*.27,.31,-1.1],.046,St),u([v*.27,.31,-1.08],[v*.272,.312,-1.13],.038,[.01,.01,.01]),x([[.2,.285,.05,.012,3],[.32,.29,.065,.016,3.4],[.5,.305,.05,.012,3]],dt,l,v*.3),g(v*.205,.855,.7,.045,[1,.72,.36]);_([[-.18,.56,.3],[-.27,.34,.44],[0,.26,.48],[.27,.34,.44],[.18,.56,.3]],.014,St),x([[.4,1.06,.315,.13,2.6,.5],[.5,1.045,.345,.155,2.4,.5],[.6,1.02,.285,.165,2.3,.4],[.69,.995,.17,.145,2.2],[.735,.985,.1,.105,2.1]],Vt,a),x([[.375,1.07,.27,.1,2.8,.5],[.405,1.07,.29,.115,2.8,.5]],dt,l),g(0,.985,.755,.088),x([[.44,1.235,.22,.095,2.4,1.2],[.53,1.18,.245,.07,2.4,1],[.6,1.13,.2,.045,2.4,1]],[.018,.02,.024],l),x([[-.2,.79,.095,.045,2.4],[-.08,.83,.135,.095,2.4,.5],[.12,.855,.155,.125,2.4,.5],[.28,.865,.135,.115,2.3,.4],[.38,.865,.07,.07,2.2]],Vt,a),x([[-.1,.925,.03,.012],[.06,.978,.05,.016],[.22,.985,.03,.012]],St,l),x([[-.58,.79,.13,.045,2.8],[-.5,.765,.185,.06,2.8],[-.32,.735,.18,.06,2.6],[-.15,.775,.1,.045,2.4]],F,l),x([[-.95,.82,.1,.035,2.8],[-.86,.82,.155,.055,2.8],[-.66,.815,.16,.055,2.8],[-.54,.8,.12,.04,2.6]],F,l),x([[-1.06,1.01,.11,.06,2.8],[-1.03,1.01,.165,.105,3],[-.98,1,.15,.09,3]],F,l);for(let v of[-1,1])_([[v*.15,.62,-.7],[v*.155,.85,-.95],[v*.14,1.05,-1.06]],.011,St);x([[-.5,.58,.11,.13,3],[-.28,.58,.125,.13,3],[-.14,.6,.08,.1,3]],Vt,a),A(.1,.36),z(1.11,.19,.44),P(1.12,.26,.4),m(0,.66,-1.13,.16,.04),u([0,.46,.42],[0,1,.5],.045,dt)}else if(n==="furia"){let v=[.62,.05,.03];E(0,i,.06,r,5,p,.012),E(0,s,.092,r,5,p,.012),S(0,i,r+.018,.068,Vt,.9,2.55);for(let M of[-1,1])T(M*.078,i,r,.15),u([M*.105,r,i],[M*.105,.62,.595],.024,dt),u([M*.105,.58,.61],[M*.105,.94,.48],.032,Vs),_([[M*.09,.98,.45],[M*.2,1,.4],[M*.36,1,.31]],.013,dt),_([[M*.06,.86,.42],[M*.15,.78,.22],[M*.145,.62,-.12],[M*.12,.44,-.22]],.024,v),_([[M*.07,.78,.43],[M*.15,.62,.26],[M*.14,.5,.04]],.018,v),_([[M*.13,.66,-.12],[M*.1,.84,-.46],[M*.05,.9,-.7]],.014,v),x([[.06,.78,.018,.06,2.4],[.22,.79,.045,.105,2.6],[.38,.8,.038,.085,2.4],[.47,.83,.012,.04,2.2]],Vt,a,M*.155),e.box(M*.155,.77,.452,.05,.06,.012,0,dt,l);x([[-.74,.345,.045,.045,2.8],[-.45,.4,.055,.06,2.8],[-.14,.44,.085,.07,2.8]],I,l,0),x([[-.18,.84,.075,.03,2.3],[-.06,.865,.125,.075,2.4,.9],[.12,.9,.17,.115,2.5,.9],[.28,.905,.16,.105,2.4,.7],[.42,.885,.07,.05,2.2]],Vt,a),x([[.44,.89,.1,.075,2.6,-.4],[.53,.885,.112,.085,2.6,-.4],[.6,.865,.085,.06,2.6,-.4]],dt,l);for(let M of[-1,1])e.geo(new be(.012,.085,3,h(8)).rotateZ(Math.PI/2-M*.35).translate(M*.05,.9,.6),[1,.96,.9],c(8));e.geo(new Gt(.028,h(18)).translate(0,.855,.612),[1,.96,.9],c(8)),x([[-.52,.885,.06,.022,2.6],[-.4,.865,.105,.032,2.6],[-.24,.845,.115,.034,2.6],[-.12,.855,.07,.028,2.4]],p,l),x([[-.9,.995,.018,.012,2.4],[-.78,.96,.062,.03,2.6,.5],[-.55,.895,.095,.045,2.6,.4],[-.36,.835,.085,.045,2.6]],Vt,a),x([[-.2,.4,.11,.13,3.4],[0,.42,.15,.17,3.4],[.22,.44,.145,.15,3.2],[.33,.46,.1,.1,3]],I,l),x([[.06,.66,.13,.05,3.4],[.15,.665,.145,.055,3.4],[.26,.645,.13,.05,3.4]],[.17,.17,.18],l);for(let M=0;M<5;M++)e.box(0,.555+M*.018,.17,.265,.007,.2,0,[.22,.22,.23],l);for(let M of[-1,1])e.geo(new lt(.095,.095,.03,h(22)).rotateZ(Math.PI/2).translate(M*.155,.42,.02),[.2,.2,.21],l);x([[.3,.6,.13,.11,4],[.33,.6,.13,.11,4]],[.05,.05,.055],l);for(let M=0;M<4;M++){let R=-.1+M*.066;_([[R,.63,.25],[R,.56,.375],[R*.9,.36,.36],[R*.5+.03,.215,.18],[.05,.2,-.04]],.0165,[.56,.44,.3])}_([[.05,.2,-.04],[.11,.22,-.2],[.155,.3,-.32]],.03,[.45,.4,.34]),x([[-.66,.47,.045,.055,3],[-.62,.46,.052,.062,3],[-.4,.36,.048,.055,3],[-.3,.31,.03,.035,2.6]],[.15,.15,.16],l,.175),u([.175,.475,-.655],[.175,.48,-.675],.034,[.005,.005,.005]),z(1,.29,.38),P(1,.3,.36,dt),m(0,.985,-.895,.1,.022),y(.93,-.8,.1),y(.82,.5,.19),_([[0,.95,-.8],[0,.88,-.85],[0,.8,-.9]],.014,dt),e.box(0,.72,-.905,.17,.11,.008,0,[.85,.85,.82],l)}else if(n==="atlas"){let v=[.13,.13,.14],M=[.46,.47,.49];E(0,i,.055,r+.01,18,Vs,.0035),E(0,s,.078,r,18,Vs,.0035),S(0,s,r+.05,.085,dt,.9,2.7,l);for(let R of[-1,1]){T(R*.076,i,r+.01,.15),u([R*.105,r+.01,i],[R*.105,.72,.64],.025,Vs),u([R*.105,.69,.65],[R*.105,1.08,.5],.032,dt),_([[R*.05,1.12,.47],[R*.18,1.19,.42],[R*.3,1.19,.33],[R*.43,1.18,.28]],.013,dt),x([[.24,1.18,.02,.03],[.32,1.19,.055,.065,2.4],[.4,1.2,.05,.055,2.2],[.43,1.2,.02,.02]],p,l,R*.42),x([[-1,.72,.085,.165,7],[-.98,.72,.105,.185,7],[-.52,.72,.105,.185,7],[-.49,.72,.085,.165,7]],M,l,R*.315),e.box(R*.315,.905,-.745,.225,.022,.52,0,dt,l);for(let D of[-.93,-.56])e.box(R*.425,.6,D,.012,.3,.03,0,v,l);e.box(R*.425,.82,-.745,.016,.06,.05,0,dt,l),_([[R*.13,.34,.36],[R*.27,.46,.42],[R*.285,.66,.38],[R*.15,.84,.32]],.013,dt),e.geo(new zt([[.001,.05],[.07,.045],[.098,.02],[.105,0],[.1,-.1]].map(([D,L])=>new ot(D,L)),h(20)).rotateZ(-R*Math.PI/2).translate(R*.235,.47,.14),I,l);for(let D=0;D<4;D++)e.geo(new lt(.112,.112,.008,h(20)).rotateZ(Math.PI/2).translate(R*(.15+D*.022),.47,.14),[.3,.3,.31],l);_([[R*.23,.5,.24],[R*.2,.38,.33],[R*.1,.27,.16],[.09,.28,-.1],[.16,.38,-.34]],.019,[.5,.44,.36]),g(R*.21,.76,.44,.032,[1,.8,.35]),x([[.02,.9,.02,.06],[.2,.92,.055,.135,2.6],[.4,.95,.045,.12,2.5],[.52,1,.015,.05]],Vt,a,R*.135)}x([[-.22,.36,.11,.11,3.4],[0,.4,.145,.155,3.4],[.22,.42,.13,.14,3.2],[.33,.42,.09,.1,3]],I,l),x([[.38,.28,.13,.03,4],[.1,.235,.15,.025,4],[-.18,.235,.13,.02,4]].reverse(),M,l),x([[-.16,.9,.1,.04,2.4],[-.02,.945,.15,.1,2.5,.6],[.16,.985,.17,.14,2.5,.6],[.32,1,.145,.125,2.4,.5],[.46,1.01,.08,.075,2.3]],Vt,a),x([[.42,1,.115,.085,2.6,-.3],[.56,.975,.12,.075,2.6,-.2],[.72,.9,.075,.032,2.6],[.94,.845,.022,.01,2.4]],Vt,a);for(let R of[-1,1])g(R*.058,1.035,.625,.044);x([[.38,1.36,.12,.05,2.6,.6],[.46,1.25,.155,.085,2.6,.4],[.55,1.13,.15,.05,2.6]],[.03,.034,.04],l),x([[-.52,.965,.1,.03,2.8],[-.42,.945,.135,.045,2.8],[-.24,.92,.13,.045,2.6],[-.1,.935,.085,.035,2.4]],p,l),x([[-.86,.985,.08,.025,2.8],[-.7,.985,.125,.04,2.8],[-.52,.97,.12,.038,2.6]],p,l),x([[-1.1,1.13,.16,.115,7],[-1.08,1.13,.18,.13,7],[-.84,1.13,.18,.13,7],[-.82,1.13,.16,.115,7]],M,l),e.box(0,1.255,-.96,.385,.022,.3,0,dt,l);for(let R of[-1,1])_([[R*.11,.62,-.2],[R*.15,.9,-.6],[R*.15,.975,-1.02]],.013,v);x([[-.84,.54,.05,.06,3],[-.6,.49,.052,.062,3],[-.34,.38,.032,.04,2.6]],[.48,.48,.5],l,.175),x([[-.74,.36,.045,.045,2.8],[-.2,.42,.06,.06,2.8]],I,l,-.1),z(1.18,.27,.44),P(1.19,.28,.44,dt),m(0,.9,-1.05,.13,.035),y(.9,-1.03,.12),e.box(0,.68,-1.04,.17,.11,.008,0,[.85,.85,.82],l)}else{E(0,i,.066,r-.005,24,St,.0035),S(0,i,r+.02,.085,Vt,.5,2.9);for(let v of[-1,1])E(v*.66,s,.115,r,5,St,.018),S(v*.655,s,r+.045,.155,Vt,.25,3.1),T(v*.08,i),u([v*.105,r,i],[v*.105,.72,.83],.03,[.45,.46,.48]),u([v*.105,.68,.85],[v*.105,1,.63],.024,St),_([[v*.06,1,.6],[v*.16,1.16,.52],[v*.28,1.19,.34],[v*.41,1.11,.14]],.014,St),_([[v*.12,.6,.3],[v*.19,.44,.44],[v*.22,.28,.34],[v*.3,.25,0]],.024,St),u([v*.3,.25,.02],[v*.36,.25,-1.22],.045,St),u([v*.36,.25,-1.2],[v*.361,.25,-1.24],.037,[.01,.01,.01]),m(v*.655,.62,-1.24,.1,.08),u([v*.08,.34,.3],[v*.22,.32,.56],.014,St),u([v*.18,.32,.56],[v*.34,.32,.56],.02,p),g(v*.185,.95,.66,.045,[1,.72,.36]);u([-.6,r,s],[.6,r,s],.05,[.16,.16,.17]),_([[0,.44,.48],[0,.7,.56],[0,.97,.56]],.034,Vt,a),x([[-.2,.755,.08,.035,2.4],[-.06,.8,.135,.09,2.4,.5],[.16,.85,.16,.12,2.4,.5],[.36,.895,.125,.1,2.3,.4],[.5,.92,.055,.05,2.2]],Vt,a),x([[-.04,.895,.025,.012],[.16,.972,.045,.016],[.34,.995,.025,.012]],St,l),x([[-1.33,.55,.36,.13,4],[-1.28,.56,.43,.17,4],[-1,.585,.46,.185,3.6],[-.72,.58,.4,.16,3.2],[-.5,.54,.22,.1,2.8]],Vt,a),e.box(0,.655,-1.318,.7,.006,.05,0,dt,l),e.box(0,.44,-1.345,.3,.13,.01,0,[.85,.85,.82],l),m(0,.615,-1.335,.44,.026),x([[-1.4,.36,.4,.022,3.5],[-1.34,.36,.44,.03,3.5]],St,l),x([[-.52,.795,.14,.05,2.8],[-.44,.765,.205,.065,2.8],[-.26,.735,.19,.06,2.6],[-.1,.76,.1,.04,2.4]],F,l),x([[-.9,.87,.13,.04,2.8],[-.8,.865,.185,.06,2.8],[-.6,.85,.185,.06,2.8],[-.49,.83,.13,.045,2.6]],F,l),x([[-.98,1.08,.13,.08,2.8],[-.95,1.08,.19,.13,3],[-.89,1.06,.17,.11,3]],F,l);for(let v of[-1,1])_([[v*.17,.74,-.9],[v*.175,.95,-.96],[v*.15,1.16,-.99]],.012,St);A(.16,.38,.096),g(0,.965,.71,.09),z(1.11,.13,.45),P(1.13,.2,.42)}return e.build()}var Pi=5,Xf=3,Yf=9,yo=40,Ws=32;var tx=Pi*Xf*Yf;var Ci=new Uint8Array(Ws*Pi*yo*4),Kf=o=>{for(let t=0;t<Pi;t++)for(let e=0;e<Ws;e++){let n=((o*Pi+t)*Ws+e)*4,i=e<27?128:0;Ci[n]=Ci[n+1]=Ci[n+2]=i,Ci[n+3]=0}};for(let o=0;o<yo;o++)Kf(o);var qs=new nn(Ci,Ws,Pi*yo,qn,Fs);qs.magFilter=qs.minFilter=Ns;qs.needsUpdate=!0;var h0=[.02,.02,.022],Xs=[.03,.04,.05],f0=[.022,.022,.024];var Zf=(o,t,e,n,i)=>.5*(2*t+(e-o)*i+(2*o-5*t+4*e-n)*i*i+(3*t-o-3*e+n)*i*i*i),_o=(o,t)=>{let e=[];for(let n=0;n<o.length-1;n++){let i=o[Math.max(0,n-1)],s=o[n],r=o[n+1],c=o[Math.min(o.length-1,n+2)];for(let a=0;a<t;a++)e.push(s.map((l,f)=>{let h=a/t;return f?Us(Zf(i[f],l,r[f],c[f],h),Math.min(l,r[f])-.012,Math.max(l,r[f])+.012):l+(r[0]-l)*h}))}return e.push(o[o.length-1]),e};function Jf(o,t){if(l0.includes(o.bk))return c0(o,t,new xt({aK:1,aD:4,aE:4}));if(o.bk)return Qa(o,t,new xt({aK:1,aD:4,aE:4}));let e=new xt({aK:1,aD:4,aE:4}),n=d=>({aK:[d],aD:[1.06,.36,.325,.7],aE:[.72,-.7,.8,1.1]}),i=n(.4),s=n(1),r=n(2),c=[1,1,1],a=[.42,.43,.45],l=[.02,.02,.022],f=t?1:.5,h=d=>Math.max(5,Math.round(d*f)),u=(d,p,x,b,N=s)=>{let _=new B(...d),g=new B(...p).sub(_),m=g.length();e.geo(new lt(x,x,m,h(10)).applyQuaternion(new Zt().setFromUnitVectors(new B(0,1,0),g.normalize())).translate(_.x+g.x*m/2,_.y+g.y*m/2,_.z+g.z*m/2),b,N)};for(let[d,p]of[[.72,.06],[-.7,.085]]){e.geo(new jt(.262,p,h(12),h(34)).rotateY(Math.PI/2).scale(1,1,1).translate(0,.325,d),f0,r),e.geo(new jt(.195,.022,h(8),h(30)).rotateY(Math.PI/2).translate(0,.325,d),[.75,.48,.16],s),e.geo(new lt(.045,.045,.15,h(12)).rotateZ(Math.PI/2).translate(0,.325,d),a,s);for(let x=0;x<5;x++){let b=x*1.2566;u([0,.325,d],[0,.325+Math.cos(b)*.19,d+Math.sin(b)*.19],.014,[.75,.48,.16],r)}for(let x of d>0?[-1,1]:[1])e.geo(new lt(.135,.135,.008,h(22)).rotateZ(Math.PI/2).translate(x*.075,.325,d),a,s)}for(let d of[-1,1])u([d*.1,.33,.72],[d*.1,.98,.47],.027,[.75,.48,.16]),u([d*.09,.33,-.7],[d*.1,.44,-.12],.03,a),u([d*.1,1,.45],[d*.35,1.03,.33],.016,l),u([d*.27,1.035,.36],[d*.37,1.03,.32],.024,l),u([d*.33,1.04,.36],[d*.37,1.17,.4],.007,l),e.geo(new Mt(.055,h(10),h(8)).scale(1.2,.75,.35).translate(d*.39,1.19,.4),l,s),u([d*.13,.36,.05],[d*.2,.36,.05],.018,a);e.geo(new Mt(.2,h(20),h(14)).scale(.86,.72,1.45).translate(0,.865,.13),c,i),e.geo(new Mt(.2,h(20),h(14)).scale(.95,1.05,1.15).translate(0,.84,.47),c,i);for(let d of[-1,1])e.geo(new Mt(.2,h(16),h(12)).scale(.28,1.15,1.55).translate(d*.135,.6,.26),c,i);e.geo(new Mt(.2,h(16),h(10)).scale(.62,.42,1.5).translate(0,.86,-.66),c,i),e.geo(new Mt(.2,h(16),h(10)).scale(.9,.33,1.5).translate(0,.835,-.28),l,s),e.geo(new jt(.33,.035,h(8),h(16),1.5).rotateY(Math.PI/2).rotateX(-.75).scale(2.2,1,1).translate(0,.325,.72),c,i),e.geo(new Mt(.17,h(16),h(10),0,6.283,0,1.4).scale(.85,.95,.75).rotateX(.35).translate(0,.98,.52),[.012,.014,.018],s),e.box(0,.3,.05,.27,.34,.42,0,[.12,.12,.13],s);for(let d=0;d<4;d++)e.box(0,.62+d*.03,.08,.3,.014,.3,0,a,s);u([.13,.36,.2],[.16,.33,-.35],.035,a),u([.17,.34,-.34],[.2,.52,-.82],.055,[.36,.36,.38]),u([.2,.52,-.82],[.203,.528,-.85],.04,l);for(let d of[-1,1])e.geo(new Mt(.052,h(12),h(8)).scale(1.25,.6,.5).translate(d*.075,.87,.683),[1,.96,.88],n(8));return e.geo(new Ot(.15,.03,.03).translate(0,.875,-.95),[1,.03,.02],n(8)),e.box(0,.58,-.93,.16,.1,.01,-0,[.7,.68,.6],s),e.build()}function u0(o,t){if(o.moto)return Jf(o,t);let e=o.tr;o.bw&&(o={...o,W:o.bw});let n=!o.box&&!o.bare,i=new xt(n?{aK:1,aD:4,aE:4,aF:4}:{aK:1,aD:4,aE:4}),{L:s,W:r,H:c,prof:a,cab:l,wb:f,wr:h}=o,u=r/2,d=s/2,p=o.belt||.95,x=[d,u,h,p],b=[f[0],f[1],o.ly||.68,c],N=o.face??(o.st||0),_=[N,o.back??N,o.ty??(o.ly||.68)+.12,o.seats?o.seats[0]:.05],g=y=>n?{aK:[y],aD:x,aE:b,aF:_}:{aK:[y],aD:x,aE:b},m=(y,F,I,v=y,M=0,R=0)=>{let D=(L,U)=>{L+=M,U+=R;let V=v[Math.max(0,L-1)][U],C=v[Math.min(v.length-1,L+1)][U],k=v[L][Math.max(0,U-1)],O=v[L][Math.min(v[L].length-1,U+1)],G=[C[0]-V[0],C[1]-V[1],C[2]-V[2]],W=[O[0]-k[0],O[1]-k[1],O[2]-k[2]],Y=[W[1]*G[2]-W[2]*G[1],W[2]*G[0]-W[0]*G[2],W[0]*G[1]-W[1]*G[0]],X=Math.hypot(...Y)||1;return Y.map(Q=>Q/X)};for(let L=0;L<y.length-1;L++)for(let U=0;U<y[L].length-1;U++)for(let V of[1,-1]){let C=[[L,U],[L+1,U],[L+1,U+1],[L,U+1]].map(([X,Q])=>[y[X][Q],D(X,Q)]),k=C.map(([X])=>[X[0]*V,X[1],X[2]]),O=(y[L][0][1]+y[L][y[L].length-1][1])/2-(F===4?.6:0),G=C.map(([X,Q])=>{let J=Q[0]*X[0]+Q[1]*(X[1]-O)*1.5+Q[2]*X[2]*.15<0?-1:1;return[Q[0]*V*J,Q[1]*J,Q[2]*J]}),W=g(F),Y=(...X)=>{for(let Q of X){i.p.push(...k[Q]),i.n.push(...G[Q]),i.u.push(0,0),i.c.push(...I);for(let J in W)i.x[J].push(...W[J])}};V>0?(Y(0,2,1),Y(0,3,2)):(Y(0,1,2),Y(0,2,3))}},E=t?3:1,T=_o(a,E).map(([y,F,I,v])=>{let M=u*v,R=I-F;return(t?[[.89,0],[.955,.09],[.985,.24],[.996,.46],[1,.6],[.988,.68],[.975,.8],[.935,.9],[.86,.965],[.7,.995],[.54,1.008],[.36,1.02],[.18,1.025],[0,1.026]]:[[.9,0],[.985,.2],[1,.6],[.96,.86],[.72,.99],[0,1.02]]).map(([D,L])=>[M*D,F+R*L,y])}),w=o.cop?.2:(o.st||0)*.02+(o.open?.01:0),S=null;n?S=t0(i,o,t,g,w):m(T,w,[1,1,1]);let A=(y,F)=>{let I=y[0][1],v=y[y.length-1][1],M=Math.max(...y.map(U=>U[0])),R=U=>{let V=U[0]/M,C=(U[1]-(I+v)/2)/Math.max(.1,(v-I)/2),k=[.46*V*Math.abs(V)**.6,.34*C,F],O=Math.hypot(...k);return k.map(G=>G/O)},D=g(w),L=(...U)=>{for(let V of U){i.p.push(...V),i.n.push(...R(V)),i.u.push(0,0),i.c.push(1,1,1);for(let C in D)i.x[C].push(...D[C])}};for(let U=0;U<y.length-1;U++){let V=y[U],C=y[U+1],k=t?4:1,O=W=>[V[0]*W,V[1],V[2]],G=W=>[C[0]*W,C[1],C[2]];for(let W=-k;W<k;W++){let Y=W/k,X=(W+1)/k;F>0?L(O(Y),O(X),G(X),O(Y),G(X),G(Y)):L(O(X),O(Y),G(Y),O(X),G(Y),G(X))}}};if(n||(A(T[0],-1),A(T[T.length-1],1)),o.open){let y=f[0]-h-.26,F=f[1]+h+.12,I=u*.76*(o.cage?.72:1),v=[.03,.03,.033],M=o.lea||[.05,.05,.055],R=g(1),D=y-F,L=(y+F)/2,U=p-.04;i.box(0,.24,L,I*2,.06,D+.1,0,v,R);for(let V of[-1,1])i.box(V*I,.26,L,.05,U-.24,D+.06,0,M.map(C=>C*.8),g(6)),i.box(V*I*.98,U-.05,L,.09,.06,D,0,v,R);i.box(0,.26,F,I*2,U-.22,.06,0,M.map(V=>V*.7),g(6)),i.box(0,.26,y,I*2,U-.24,.06,0,v,R),i.box(0,U-.24,y-.12,I*1.96,.22,.26,0,M.map(V=>V*.55),R);{let V=new jt(.17,.016,t?8:5,t?22:10).rotateX(-.45).translate(u*.42,U-.02,y-.42);i.geo(V,h0,R),i.geo(new lt(.02,.03,.3,6).rotateX(1.1).translate(u*.42,U-.08,y-.28),h0,R)}for(let V of o.seats)for(let C of[-1,1]){let k=Math.min(.5,I*.86);i.geo(new be(.1,k-.2,4,t?12:6).rotateZ(1.5708).scale(1,.75,2.1).translate(C*I*.5,.44,V+.12),M,g(6)),i.geo(new be(.09,.36,4,t?12:6).scale(k/2/.09,1,.75).rotateX(-.2).translate(C*I*.5,.74,V-.16),M,g(6))}if(o.ws){let[V,C,k,O]=o.ws,G=u*.78,W=u*.62,Y=(X,Q,J)=>{let et=new B(...X),at=new B(...Q).sub(et),it=at.length();i.geo(new lt(J,J,it,8).applyQuaternion(new Zt().setFromUnitVectors(new B(0,1,0),at.normalize())).translate(et.x+at.x*it/2,et.y+at.y*it/2,et.z+at.z*it/2),o.st===2?[.62,.63,.65]:[.03,.03,.033],R)};for(let X of[-1,1])Y([X*G,C,V-.12],[X*W,O,k],.02);Y([-W,O,k],[W,O,k],.018),Y([-G,C+.02,V-.1],[G,C+.02,V-.1],.014)}}else{let y=_o(l,t===2?5:t?3:1).map(([R,D,L,U,V])=>{let C=u*U,k=u*V,O=L-D;return(t?[[0,0],[.3,.34],[.66,.68],[.94,.9],[1.06,.968],[1.17,.993]]:[[0,0],[.55,.58],[1,.95],[1.15,.99]]).map(([G,W])=>[C+(k-C)*G,D+O*W,R]).concat(t===2?[[k*.78,L+.006,R],[k*.5,L+.013,R],[k*.25,L+.017,R],[0,L+.018,R]]:[[k*.5,L+.013,R],[0,L+.018,R]]).map(G=>{if(!n)return G;let W=l[l.length-1][0],Y=l[0][0],X=Math.max(0,1-(W-R)/1.5),Q=Math.max(0,1-(R-Y)/1.3),J=(G[0]/u)**2;return[G[0],G[1],R-.13*X*J+.1*Q*J]})}),F=Math.max(...l.map(R=>R[2])),I=y[0].length,v=R=>{let D=0;for(;D<l.length-2&&l[D+1][0]<R;)D++;let L=l[D],U=l[D+1],V=(R-L[0])/(U[0]-L[0]);return L[2]+(U[2]-L[2])*V>F-.085},M=t?4:3;m(y.map(R=>R.slice(0,M)),4,Xs,y);for(let R=0;R<y.length-1;R++){let D=v(y[R][0][2])&&v(y[R+1][0][2])&&!(n&&R<(t===2?5:t?3:1)&&l[1][0]-l[0][0]<.1);m([y[R].slice(M-1),y[R+1].slice(M-1)],D?w:4,D?[1,1,1]:Xs,y,R,M-1)}if(o.box)for(let[R,D]of[[y[0],-1],[y[y.length-1],1]])for(let L=0;L<R.length-1;L++){let U=R[L],V=R[L+1],C=[0,0,D],k=[[0,0],[0,0],[0,0],[0,0]],O=[[U[0],U[1],U[2]],[V[0],V[1],V[2]],[-V[0],V[1],V[2]],[-U[0],U[1],U[2]]];D>0?i.quad(O[0],O[1],O[2],O[3],C,k,Xs,g(4)):i.quad(O[3],O[2],O[1],O[0],C,k,Xs,g(4))}}let z=(y,F,I,v)=>{let M=new Nt().makeRotationZ(-v*Math.PI/2);return y.applyMatrix4(M).translate(F,h,I)},P=u-.02;if(n)for(let y of f)for(let F of[-1,1])Gs(i,e?{...o,W:e}:o,t,g,y,F);else for(let y of f)for(let F of[-1,1]){let I=t?28:12,v=D=>D.map(L=>new ot(...L)),M=o.rim||[.52,.53,.55],R=[.035,.035,.038];if(i.geo(z(new zt(v(t?[[h*.69,-.01],[h*.76,.014],[h*.88,.016],[h*.965,-.004],[h,-.04],[h,-.185],[h*.95,-.215],[h*.7,-.22]]:[[h*.69,0],[h*.95,.01],[h,-.04],[h,-.2]]).reverse(),I),F*P,y,F),f0,g(2)),t){i.geo(z(new zt(v([[h*.6,-.14],[h*.615,-.045],[h*.665,-.012],[h*.7,.004],[h*.705,-.012]]),I),F*P,y,F),M,g(2)),i.geo(z(new Gt(h*.66,I).rotateX(-Math.PI/2).translate(0,-.142,0),F*P,y,F),[.012,.012,.014],g(1.5)),i.geo(z(new lt(h*.46,h*.46,.02,I).translate(0,-.118,0),F*P,y,F),[.3,.3,.31],g(2)),o.cal&&i.geo(z(new Ot(h*.26,.05,h*.52).translate(h*.4,-.1,0),F*P,y,F),o.cal,g(1.5)),o.white&&i.geo(z(new zt(v([[h*.76,.017],[h*.91,.018]]).reverse(),I),F*P,y,F),[.85,.84,.8],g(2));let D=o.sp||5;for(let L=0;L<D;L++)for(let U of[-1,1]){let V=new Ot(h*.085*Math.sqrt(5/D),.034,h*.56,1,1,1),C=V.attributes.position;for(let k=0;k<C.count;k++){let O=C.getZ(k)>0;C.setX(k,C.getX(k)*(O?.85:1.25)),O?C.setY(k,C.getY(k)-.004):C.setY(k,C.getY(k)-.022)}i.geo(z(V.translate(U*h*.095,-.022,h*.37).rotateY(L*6.2832/D),F*P,y,F),M,g(2))}i.geo(z(new lt(h*.13,h*.17,.035,14).translate(0,-.026,0),F*P,y,F),M,g(2)),i.geo(z(new lt(h*.075,h*.075,.012,12).translate(0,-.005,0),F*P,y,F),R,g(2))}else{i.geo(z(new Gt(h*.7,10).rotateX(-Math.PI/2).translate(0,-.03,0),F*P,y,F),[.03,.03,.032],g(2));for(let D=0;D<5;D++)i.geo(z(new Ot(h*.2,.01,h*.6).translate(0,-.02,h*.36).rotateY(D*1.25664),F*P,y,F),M.map(L=>L*.7),g(2))}if(!o.bare){let D=h+.062,L=.36,U=t?16:8,V=g(1.5),C=[.01,.01,.012],k=F*(u-.012),O=F*(u-L);for(let W=0;W<U;W++){let Y=-.42+W/U*3.98,X=-.42+(W+1)/U*3.98,Q=(ut,ct)=>[ct,Math.min(p-.07,h+Math.sin(ut)*D),y+Math.cos(ut)*D],J=[Q(Y,k),Q(X,k),Q(X,O),Q(Y,O)],et=(Y+X)/2,at=[0,-Math.sin(et),-Math.cos(et)],it=[[0,0],[0,0],[0,0],[0,0]];F>0?i.quad(J[0],J[3],J[2],J[1],at,it,C,V):i.quad(J[0],J[1],J[2],J[3],at,it,C,V)}let G=new Gt(D,U+6).rotateY(F*Math.PI/2).translate(O,h,y);i.geo(G,C,V)}}if(t&&s<7&&!o.open&&!o.bare){let y=g(9),F=[.035,.035,.038],I=_o(a,1).map(([L,U,V,C])=>{let k=L>d-1.6||L<-d+.9,O=u*C*.88,G=V-(k?.3:.09),W=L*.955;return[[O*.9,U+.05,W],[O,U+.12,W],[O,G,W],[O*.6,G+.01,W],[0,G+.01,W]]});m(I,9,F),[I[0],I[I.length-1]].forEach((L,U)=>{let V=U?1:-1,C=L[0][2],k=[[-L[1][0],L[1][1],C],[L[1][0],L[1][1],C],[L[2][0],L[2][1],C],[-L[2][0],L[2][1],C]],O=[[0,0],[0,0],[0,0],[0,0]];V>0?i.quad(k[0],k[1],k[2],k[3],[0,0,1],O,F,y):i.quad(k[1],k[0],k[3],k[2],[0,0,-1],O,F,y)});let M=I.filter(L=>L[0][2]>d-1.5).reduce((L,U)=>Math.min(L,U[4][1]),9),R=d-.88,D=Math.max(.36,M-.02);i.box(0,D,R,u*.62,.17,.62,0,[.2,.2,.21],y);for(let L of[-1,1])i.box(L*u*.22,D+.17,R,u*.16,.045,.52,0,[.42,.05,.04],y),i.box(L*u*.6,D,R+.14,u*.22,.12,.26,0,[.03,.03,.034],y);i.box(0,D-.12,d-.36,u*1.1,.24,.05,0,[.26,.27,.28],y);for(let L=0;L<6;L++)i.box(0,D-.1+L*.038,d-.33,u*1.05,.012,.012,0,[.1,.1,.105],y);i.box(0,.34,d-.24,u*1.5,.12,.07,0,[.3,.3,.31],y),i.box(0,.38,-d+.22,u*1.5,.12,.07,0,[.3,.3,.31],y),i.geo(new lt(.02,.02,u*1.1,6).rotateZ(1.5708).translate(0,D+.1,R+.36),[.05,.05,.055],y)}if(n&&o.mir!==0){let y=(o.mz??.55)-.04,F=(o.my||.99)-.01;for(let I of[-1,1])e0(i,o,t,g,I,u*.93-.02,F,y)}else if(o.mir!==0)for(let y of[-1,1]){let F=new Mt(.115,t?10:5,t?8:4).scale(.95,.72,.62).translate(y*(u+.055),o.my||.99,o.mz??.55);i.geo(F,[1,1,1],g(.4)),t&&i.box(y*(u-.06),(o.my||.99)-.075,o.mz??.55,.16,.035,.07,0,[.02,.02,.022],g(1))}if(o.extra&&o.extra(i,g,t,o),t&&o.cabin!==0&&!o.open){let y=Math.min(1,(c-.3)/1.14)+(c>1.7?.16:0);for(let F of o.seats||[.05,-.85])for(let I of[-1,1])i.box(I*u*.42,.55,F-.18,.46,.55*y,.13,0,[.05,.045,.04],g(6)),i.box(I*u*.42,1.1*y,F-.2,.24,.16,.09,0,[.05,.045,.04],g(6));i.geo(new Mt(.105,8,7).scale(.9,1.15,1).translate(u*.42,1.09*y,.02),[.45,.28,.2],g(6.3)),i.geo(new be(.17,.3,3,8).scale(1.1,1,.7).translate(u*.42,.76*y,.02),[.12,.14,.2],g(6.3))}if(o.bare||i.box(0,o.fl??.16,0,r*.8,.1,s*.88,0,[.012,.012,.013],g(1)),t){for(let y of[-1,1])if(!o.sign&&!o.bare&&s<6){let F=c<1.3,I=n?h-.045:.27,v=F?.045:.036,M=t===2?20:8;if(n&&N===1)continue;for(let R of F?[-.055,.055]:[0]){let D=y*u*.6+R,L=-d+(n?.045:.03);i.geo(new zt([[v*.8,.1],[v*.8,0],[v*.9,-.006],[v,0],[v,.14]].map(U=>new ot(...U)),M).rotateX(1.5708).translate(D,I,L-.05),[.42,.42,.44],g(1)),i.geo(new Gt(v*.85,M).rotateY(Math.PI).translate(D,I,L-.01),[.008,.008,.008],g(1))}}}if(o.wing){let y=[.022,.022,.024],F=r*.84,I=t===2?10:4,v=-d+.16,M=(R,D)=>[R*.3-.05,o.wing+D*.022*Math.sin(Math.PI*Math.sqrt(R))*(D>0?1:.45)+.055*(1-R)**2];for(let R=0;R<I;R++)for(let D of[1,-1]){let L=M(R/I,D),U=M((R+1)/I,D),V=[0,D*.97,.2*D],C=[[-F/2,L[1],v+L[0]],[F/2,L[1],v+L[0]],[F/2,U[1],v+U[0]],[-F/2,U[1],v+U[0]]],k=[[0,0],[0,0],[0,0],[0,0]];D<0?i.quad(C[0],C[1],C[2],C[3],V,k,y,g(1)):i.quad(C[3],C[2],C[1],C[0],V,k,y,g(1))}for(let R of[-1,1])i.box(R*r*.2,.84,v+.12,.016,o.wing-.83,.15,0,y,g(1)),i.box(R*F/2,o.wing-.035,v+.1,.012,.072,.27,0,[1,1,1],g(.4))}if(o.scoop&&(i.box(0,.94,d-1.35,.62,.085,.72,0,[1,1,1],g(.4)),i.box(0,.955,d-.985,.52,.05,.02,0,[.01,.01,.01],g(1))),o.cop){i.box(0,c+.02,-.1,1.12,.05,.3,0,[.02,.02,.022],g(1));for(let y of[-1,1])i.box(y*.31,c+.07,-.1,.5,.12,.27,0,[.5,.5,.55],g(7));i.box(0,.42,d+.05,r*.62,.3,.1,0,[.015,.015,.016],g(1))}return o.sign&&(i.box(0,c+.03,-.15,.34,.33,1.15,0,[1,1,1],g(5)),i.box(0,c+0,-.15,.5,.04,1,0,[.02,.02,.02],g(1))),i.build()}var Be=(o,t,e,n={})=>{let i=o/2,s=o/4.85;return{L:o,W:t,H:e,wr:n.wr||.34,wb:[i-.93,-i+1],prof:[[-i,.36,.84,.72],[-i+.05,.28,.93,.86],[-i+.25,.22,.99,.945],[-i+.7,.19,1,.99],[-i+1.5,.18,.97,1],[0,.18,.94,1],[i-1.5,.18,.935,.997],[i-.8,.19,.87,.975],[i-.3,.21,.79,.9],[i-.08,.25,.71,.78],[i,.33,.6,.62]],cab:[[-i+.55*s,.97,.995,.84,.8],[-i+1*s,.96,e-.22,.89,.74],[-i+1.45*s,.95,e-.06,.92,.7],[-i+2*s,.93,e,.93,.685],[i-2.6,.92,e,.93,.685],[i-2.15,.92,e-.07,.93,.7],[i-1.7,.915,e-.27,.92,.755],[i-1.24,.91,.935,.9,.81]],my:.985,mz:i-1.78,ly:.655,belt:.94,...n}},d0={sedan:Be(4.85,1.86,1.44),taxi:Be(4.95,1.88,1.5,{sign:1}),police:Be(4.95,1.9,1.47,{cop:1}),limo:Be(8.6,1.92,1.48,{seats:[2.1,.9,-.4,-1.7,-2.6]}),sport:{...Be(4.55,1.98,1.2,{wr:.355}),cal:[.75,.04,.03],rim:[.44,.45,.47],prof:[[-2.27,.4,.84,.76],[-2.2,.26,.9,.9],[-1.9,.18,.945,.985],[-1.35,.14,.95,1],[-.6,.13,.86,.975],[.2,.13,.81,.965],[.9,.13,.83,.985],[1.4,.13,.82,.99],[1.8,.14,.73,.95],[2.1,.16,.62,.87],[2.27,.2,.48,.7]],cab:[[-1.95,.92,.945,.78,.72],[-1.3,.9,1.06,.83,.66],[-.75,.86,1.17,.86,.635],[-.35,.84,1.2,.87,.63],[.05,.82,1.17,.87,.645],[.5,.815,1.02,.865,.7],[1.02,.81,.83,.85,.77]],ly:.56,my:.9,mz:.6,belt:.83,wb:[1.36,-1.32],seats:[-.2]},muscle:{...Be(4.9,1.97,1.29,{wr:.36}),cal:[.75,.55,.05],rim:[.44,.45,.47],prof:[[-2.45,.44,.86,.88],[-2.39,.32,.97,.955],[-2.1,.23,1,.99],[-1.3,.19,1,1],[-.5,.18,.95,.985],[.4,.18,.94,.985],[1.3,.18,.95,1],[2,.2,.93,.985],[2.34,.25,.89,.945],[2.45,.36,.78,.88]],cab:[[-2.05,.985,.995,.86,.8],[-1.4,.98,1.12,.88,.73],[-.85,.96,1.26,.9,.7],[-.35,.945,1.29,.9,.69],[.05,.94,1.25,.9,.705],[.42,.94,1.1,.89,.755],[.78,.94,.955,.87,.82]],ly:.7,my:1,mz:.38,belt:.95,wb:[1.5,-1.42],seats:[-.32],scoop:1},hyper:{...Be(4.62,2.06,1.12,{wr:.35}),cal:[.75,.55,.05],rim:[.1,.1,.11],prof:[[-2.31,.42,.8,.8],[-2.24,.28,.88,.93],[-1.9,.17,.93,.995],[-1.3,.13,.92,1],[-.55,.12,.8,.955],[.3,.12,.74,.94],[1,.12,.77,.985],[1.45,.12,.76,1],[1.85,.12,.64,.96],[2.15,.13,.5,.88],[2.31,.16,.36,.72]],cab:[[-1.7,.9,.925,.62,.54],[-1,.86,1.02,.74,.56],[-.45,.8,1.1,.81,.575],[0,.77,1.12,.84,.58],[.45,.755,1.06,.85,.61],[.9,.75,.93,.85,.66],[1.4,.745,.765,.82,.74]],ly:.5,my:.86,mz:.92,belt:.77,wb:[1.42,-1.36],seats:[.1],wing:1.08},moto:{moto:1,L:2.12,W:.78,H:1.1,wr:.32},suv:{...Be(5,2,1.82,{wr:.4}),prof:[[-2.5,.42,1.04,.84],[-2.44,.32,1.12,.93],[-2.1,.26,1.15,.99],[-1.4,.25,1.12,1],[0,.25,1.09,1],[1.2,.25,1.09,1],[1.9,.27,1.05,.98],[2.3,.31,.98,.91],[2.44,.35,.9,.84],[2.5,.42,.8,.74]],cab:[[-2.42,1.1,1.16,.9,.84],[-2.25,1.1,1.56,.92,.79],[-2.05,1.1,1.77,.935,.755],[-1.6,1.1,1.82,.94,.75],[.1,1.08,1.82,.94,.75],[.5,1.075,1.76,.94,.76],[.9,1.07,1.47,.93,.8],[1.32,1.06,1.09,.92,.85]],ly:.82,my:1.17,mz:.82,belt:1.09,wb:[1.5,-1.45],seats:[.15,-.85]},bus:{box:1,L:12.4,W:2.6,H:4.1,wr:.5,wb:[4.2,-3.4],belt:1.4,prof:[[-6.2,.45,1.35,.95],[-6.05,.35,1.4,1],[6,.35,1.4,1],[6.2,.45,1.35,.95]],cab:[[-6.15,1.4,4,.99,.95],[-6,1.4,4.1,.995,.96],[5.7,1.4,4.1,.995,.96],[6.15,1.4,4.05,.98,.93]],ly:.75,mir:0,cabin:0}},$f={...$a(Be,d0),...a0(Be)},Ii={...d0,...$f};for(let[o,t,e,n]of[["sedan",0,0],["taxi",0,0],["police",0,1],["limo",3,0],["sport",5,5],["muscle",6,6],["hyper",4,4],["suv",0,3],["hatch",7,3],["lumo",1,1],["coupe",5,0],["roadster",5,2],["gt",5,4],["wedge",4,5],["orbita",1,1],["pickup",3,3,.77],["van",7,3],["regent",3,0],["magnat",3,0],["classic",2,2],["reina",2,2]])Ii[o].face=t,Ii[o].back=e,n&&(Ii[o].ty=n);var Mx=`vec3 rxDx=dFdx(vO),rxDy=dFdy(vO); { vec3 o=vO; float f=vD.x,hw=vD.y,wr=vD.z,bl=vD.w,ax=abs(o.x),K=vK; vec3 n=normalize(vN0); float px=max(length(fwidth(o)),.0008); float sd=smoothstep(.55,.75,abs(n.x)); bool big=f>5.; vec3 paint=diffuseColor.rgb; float gap=0.;
  if(K>.1&&K<.3&&(sd>.5&&abs(o.z-((vE.x+vE.y)*.5+.02))<1.12&&o.y>.30||o.y>vE.w-.12&&n.y>.4)) diffuseColor.rgb=vec3(.86,.87,.88);
  int st=K<.1?int(K*50.+.01):0; if(K<.1&&fract(K*50.+.01)>.3&&ax<hw*.76&&o.z<vE.x-wr-.26&&o.z>vE.y+wr+.12&&n.y>.25) discard;
  if(vF.z>.1&&(K<.3||K>3.5&&K<4.5)) ${n0}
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
  else if(K>.5) { diffuseColor.rgb=vC2; kR=K>5.5?.9:.42; } if(K>.3&&K<.5) kR=.24; if(K>.9&&K<1.1) kR=vC2.r>.3?.28:.8; if(K>1.4&&K<2.3) kR=vC2.r>.2?.26:.86; ${i0} }`;function p0(o){let t=o.attributes,e=t.position.count,n=new Int16Array(e*4),i=new Uint8Array(e*4),s=t.normal.array,r=t.color.array;for(let a=0;a<e;a++){for(let l=0;l<3;l++)n[a*4+l]=Math.round(Us(s[a*3+l],-1,1)*32767),i[a*4+l]=Math.round(Us(r[a*3+l],0,1)*255);i[a*4+3]=255}let c={};for(let a of["aD","aE","aF"])t[a]&&(c[a]=[...t[a].array.slice(0,4)]);return{A:{position:[t.position.array,3],normal:[n,4,1],color:[i,4,1],aK:[t.aK.array,1]},ix:o.index?o.index.array:null,all:c}}console.warn=()=>{};var bo=new Map,Qf=o=>{let t=bo.get(o);return t===void 0&&(t=hi.toHalfFloat(o),bo.size<5e3&&bo.set(o,t)),t},Ys=[],fn=o=>(Ys.includes(o.buffer)||Ys.push(o.buffer),o),jf=o=>{let t=Os(o.geometry),e={},n=/^(conc|metal|dark)$/.test(o.material.name);if(!t.attributes.position.count)return null;t.boundingSphere||t.computeBoundingSphere();for(let r in t.attributes){if(r==="uv"&&n)continue;let c=t.attributes[r];if(r==="normal"){let a=c.count,l=new Int8Array(a*4),f=c.array;for(let h=0;h<a;h++)l[h*4]=f[h*3]*127,l[h*4+1]=f[h*3+1]*127,l[h*4+2]=f[h*3+2]*127;e[r]=[fn(l),4,!0]}else if(r==="color"||r==="aS"||r==="aF"){let a=c.array,l=new Uint16Array(a.length);for(let f=0;f<a.length;f++)l[f]=Qf(a[f]);e[r]=[fn(l),c.itemSize,!1,1]}else e[r]=[fn(c.array),c.itemSize,!1]}let i={mat:o.material.name,A:e,ix:t.index?fn(t.index.array):null,cast:o.castShadow,rec:o.receiveShadow,ro:o.renderOrder,small:!!o.userData.small,kd:o.userData.kd,sp:t.boundingSphere};o.isInstancedMesh&&(o.computeBoundingSphere(),i.im=fn(o.instanceMatrix.array),i.n=o.count,i.sp2=o.boundingSphere);let s=r=>({x:r.center.x,y:r.center.y,z:r.center.z,r:r.radius});return i.sp=s(i.sp),i.sp2&&(i.sp2=s(i.sp2)),i},m0=(o,t=56e4)=>{let e=o.ix?o.ix.byteLength:0;for(let x in o.A)e+=o.A[x][0].byteLength;if(o.im||e<=t)return[o];let n=o.A.position[0],i=(o.ix?o.ix.length:n.length/3)/3,s=x=>o.ix?o.ix[x]:x;if(i<200)return[o];let r=1e9,c=-1e9,a=1e9,l=-1e9,f=new Float32Array(i),h=new Float32Array(i);for(let x=0;x<i;x++){let b=s(x*3)*3,N=s(x*3+1)*3,_=s(x*3+2)*3,g=(n[b]+n[N]+n[_])/3,m=(n[b+2]+n[N+2]+n[_+2])/3;f[x]=g,h[x]=m,r=Math.min(r,g),c=Math.max(c,g),a=Math.min(a,m),l=Math.max(l,m)}let u=c-r>l-a?f:h,d=u.slice().sort()[i>>1],p=[];for(let x of[0,1]){let b=new Map,N=[],_=[];for(let A=0;A<i;A++)if(u[A]<d!=!!x)for(let z=0;z<3;z++){let P=s(A*3+z),y=b.get(P);y===void 0&&(y=N.length,b.set(P,y),N.push(P)),_.push(y)}if(!_.length)return[o];let g={};for(let A in o.A){let[z,P,...y]=o.A[A],F=z.length/(n.length/3),I=new z.constructor(N.length*F);for(let v=0;v<N.length;v++)for(let M=0;M<F;M++)I[v*F+M]=z[N[v]*F+M];g[A]=[fn(I),P,...y]}let m=g.position[0],E=[1e9,1e9,1e9],T=[-1e9,-1e9,-1e9];for(let A=0;A<m.length;A++)E[A%3]=Math.min(E[A%3],m[A]),T[A%3]=Math.max(T[A%3],m[A]);let w=E.map((A,z)=>(A+T[z])/2),S=0;for(let A=0;A<m.length;A+=3)S=Math.max(S,Math.hypot(m[A]-w[0],m[A+1]-w[1],m[A+2]-w[2]));p.push(...m0({...o,A:g,ix:fn(N.length<65536?new Uint16Array(_):new Uint32Array(_)),sp:{x:w[0],y:w[1],z:w[2],r:S}},t))}return p};onmessage=async({data:{id:o,base:t,low:e,car:n}})=>{if(n){try{let i=p0(Os(u0(Ii[n],2))),s=Object.values(i.A).map(r=>r[0].buffer);i.ix&&s.push(i.ix.buffer),postMessage({car:n,g:i},s)}catch{postMessage({car:n,g:null})}return}try{Ys.length=0;let[i,s,r,c]=await Promise.all([fetch(t+"block.json").then(b=>{if(!b.ok)throw new Error("block "+o);return b.json()}),fetch(t+"../net.json").then(b=>b.json()),fetch(t+"walk.png").then(b=>b.blob()).then(b=>createImageBitmap(b)),fetch(t+"mini.webp").then(b=>b.blob()).then(b=>createImageBitmap(b))]),a=new OffscreenCanvas(r.width,r.height).getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0);let l=a.getImageData(0,0,r.width,r.height).data,f=fn(new Uint8Array(r.width*r.height));for(let b=0;b<f.length;b++){let N=l[b*4];f[b]=N>220?4:N>150?3:N>90?2:N>30?1:0}i.seg=s;let h=[],u={add:(...b)=>h.push(...b)},d=Va({}),p=Wa(u,i,d,{},e,1);Ya(u,i,[],d,e,1),Ka(o,u,d);let x=h.filter(b=>b.isMesh&&b.material.name!=="signal").map(jf).filter(Boolean).flatMap(b=>m0(b));if(x.some(b=>!b.mat))throw new Error("material without a name");postMessage({id:o,meshes:x,heads:p.heads,walk:{g:f,W:r.width,H:r.height},mini:c,D:{b:i.b,deck:i.deck,stairs:i.stairs,lifts:i.lifts,trees:i.trees,pn:i.pn,pe:i.pe,bush:i.bush,HB:i.HB,piers:i.piers,masts:p.masts}},[...Ys,c])}catch(i){postMessage({id:o,err:String(i.message||i)})}};})();
