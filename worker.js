(()=>{var Vo=1;var Wo=3,ws=0,Dr=1,dn=2;var qo=1;var Xo=100;var Yo=204,Ko=205;var pr=0,mr=1,gr=2,Ji=3,xr=4,vr=5,yr=6,_r=7,Or=0,Zo=1,Jo=2;var zr=1,Br=2,kr=3,Hr=4,Gr=5,Vr=6,Wr=7;var qr=300,$o=301,Xr=302;var Qo=306,$i=1e3,jn=1001,Mr=1002,br=1003;var Es=1006;var jo=1008;var Ts=1009;var Bn=1015;var kn=1023;var ta=1028;var si=2300,Qi=2301,Yi=2302,Sr=2303,wr=2400,Er=2401,Tr=2402;var ea=0;var As="",me="srgb",Ar="srgb-linear",Rr="linear",Ki="srgb";var Zi=7680;var na=519;var ia=35044;var ti=2e3,Cr=2001;function il(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function sl(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function Pr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var vo={},ji=null;function sa(o){let t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function zt(...o){o=sa(o);let t="THREE."+o.shift();if(ji)ji("warn",t,...o);else{let e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function Ut(...o){o=sa(o);let t="THREE."+o.shift();if(ji)ji("error",t,...o);else{let e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function Ln(...o){let t=o.join(" ");t in vo||(vo[t]=!0,zt(...o))}var rl={[pr]:mr,[gr]:yr,[xr]:_r,[Ji]:vr,[mr]:pr,[yr]:gr,[_r]:xr,[vr]:Ji},Je=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Of=Math.PI/180,ol=180/Math.PI;function pi(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ee[o&255]+ee[o>>8&255]+ee[o>>16&255]+ee[o>>24&255]+"-"+ee[t&255]+ee[t>>8&255]+"-"+ee[t>>16&15|64]+ee[t>>24&255]+"-"+ee[e&63|128]+ee[e>>8&255]+"-"+ee[e>>16&255]+ee[e>>24&255]+ee[n&255]+ee[n>>8&255]+ee[n>>16&255]+ee[n>>24&255]).toLowerCase()}function vt(o,t,e){return Math.max(t,Math.min(e,o))}function al(o,t){return(o%t+t)%t}function Ws(o,t,e){return(1-e)*o+e*t}function Xn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ce(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Jr=class Jr{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=vt(this.x,t.x,e.x),this.y=vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=vt(this.x,t,e),this.y=vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jr.prototype.isVector2=!0;var ct=Jr,Jt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,l){let a=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],x=s[r+3];if(f!==x||a!==u||c!==d||h!==p){let v=a*u+c*d+h*p+f*x;v<0&&(u=-u,d=-d,p=-p,x=-x,v=-v);let R=1-l;if(v<.9995){let _=Math.acos(v),y=Math.sin(_);R=Math.sin(R*_)/y,l=Math.sin(l*_)/y,a=a*R+u*l,c=c*R+d*l,h=h*R+p*l,f=f*R+x*l}else{a=a*R+u*l,c=c*R+d*l,h=h*R+p*l,f=f*R+x*l;let _=1/Math.sqrt(a*a+c*c+h*h+f*f);a*=_,c*=_,h*=_,f*=_}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,r){let l=n[i],a=n[i+1],c=n[i+2],h=n[i+3],f=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return t[e]=l*p+h*f+a*d-c*u,t[e+1]=a*p+h*u+c*f-l*d,t[e+2]=c*p+h*d+l*u-a*f,t[e+3]=h*p-l*f-a*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(i/2),f=l(s/2),u=a(n/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],l=e[5],a=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-a)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(h-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+r*l+i*c-s*a,this._y=i*h+r*a+s*l-n*c,this._z=s*h+r*c+n*a-i*l,this._w=r*h-n*l-i*a-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,s=-s,r=-r,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$r=class $r{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,l=t.z,a=t.w,c=2*(r*i-l*n),h=2*(l*e-s*i),f=2*(s*n-r*e);return this.x=e+a*c+r*f-l*h,this.y=n+a*h+l*c-s*f,this.z=i+a*f+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=vt(this.x,t.x,e.x),this.y=vt(this.y,t.y,e.y),this.z=vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=vt(this.x,t,e),this.y=vt(this.y,t,e),this.z=vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,l=e.y,a=e.z;return this.x=i*a-s*l,this.y=s*r-n*a,this.z=n*l-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qs.copy(this).projectOnVector(t),this.sub(qs)}reflect(t){return this.sub(qs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$r.prototype.isVector3=!0;var L=$r,qs=new L,yo=new Jt,Qr=class Qr{constructor(t,e,n,i,s,r,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,l,a,c)}set(t,e,n,i,s,r,l,a,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=s,h[5]=a,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],l=n[3],a=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],v=i[3],R=i[6],_=i[1],y=i[4],M=i[7],U=i[2],P=i[5],T=i[8];return s[0]=r*x+l*_+a*U,s[3]=r*v+l*y+a*P,s[6]=r*R+l*M+a*T,s[1]=c*x+h*_+f*U,s[4]=c*v+h*y+f*P,s[7]=c*R+h*M+f*T,s[2]=u*x+d*_+p*U,s[5]=u*v+d*y+p*P,s[8]=u*R+d*M+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*r*h-e*l*c-n*s*h+n*l*a+i*s*c-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],l=t[5],a=t[6],c=t[7],h=t[8],f=h*r-l*c,u=l*a-h*s,d=c*s-r*a,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(l*n-i*r)*x,t[3]=u*x,t[4]=(h*e-i*a)*x,t[5]=(i*s-l*e)*x,t[6]=d*x,t[7]=(n*a-c*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,l){let a=Math.cos(s),c=Math.sin(s);return this.set(n*a,n*c,-n*(a*r+c*l)+r+t,-i*c,i*a,-i*(-c*r+a*l)+l+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xs.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xs.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qr.prototype.isMatrix3=!0;var mt=Qr,Xs=new mt,_o=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mo=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ll(){let o={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ki&&(i.r=ke(i.r),i.g=ke(i.g),i.b=ke(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ki&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===As?Rr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ln("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ln("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Ar]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:_o,fromXYZ:Mo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:n,transfer:Ki,toXYZ:_o,fromXYZ:Mo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),o}var _e=ll();function ke(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Nn(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var _n,ts=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_n===void 0&&(_n=Pr("canvas")),_n.width=t.width,_n.height=t.height;let i=_n.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=_n}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ke(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ke(e[n]/255)*255):e[n]=ke(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cl=0,es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cl++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,l=i.length;r<l;r++)i[r].isDataTexture?s.push(Ys(i[r].image)):s.push(Ys(i[r]))}else s=Ys(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ys(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ts.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var hl=0,Ks=new L,hn=class o extends Je{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=jn,i=jn,s=Es,r=jo,l=kn,a=Ts,c=o.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=pi(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ks).x}get height(){return this.source.getSize(Ks).y}get depth(){return this.source.getSize(Ks).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=qr;hn.DEFAULT_ANISOTROPY=1;var jr=class jr{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=t.elements,c=a[0],h=a[4],f=a[8],u=a[1],d=a[5],p=a[9],x=a[2],v=a[6],R=a[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+R-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,U=(R+1)/2,P=(h+u)/4,T=(f+x)/4,C=(p+v)/4;return y>M&&y>U?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=P/n,s=T/n):M>U?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=P/i,s=C/i):U<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(U),n=T/s,i=C/s),this.set(n,i,s,e),this}let _=Math.sqrt((v-p)*(v-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(v-p)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+R-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=vt(this.x,t.x,e.x),this.y=vt(this.y,t.y,e.y),this.z=vt(this.z,t.z,e.z),this.w=vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=vt(this.x,t,e),this.y=vt(this.y,t,e),this.z=vt(this.z,t,e),this.w=vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jr.prototype.isVector4=!0;var Me=jr;var Ss=class Ss{constructor(t,e,n,i,s,r,l,a,c,h,f,u,d,p,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,l,a,c,h,f,u,d,p,x,v)}set(t,e,n,i,s,r,l,a,c,h,f,u,d,p,x,v){let R=this.elements;return R[0]=t,R[4]=e,R[8]=n,R[12]=i,R[1]=s,R[5]=r,R[9]=l,R[13]=a,R[2]=c,R[6]=h,R[10]=f,R[14]=u,R[3]=d,R[7]=p,R[11]=x,R[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ss().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Mn.setFromMatrixColumn(t,0).length(),s=1/Mn.setFromMatrixColumn(t,1).length(),r=1/Mn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),l=Math.sin(n),a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=r*h,d=r*f,p=l*h,x=l*f;e[0]=a*h,e[4]=-a*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-l*a,e[2]=x-u*c,e[6]=p+d*c,e[10]=r*a}else if(t.order==="YXZ"){let u=a*h,d=a*f,p=c*h,x=c*f;e[0]=u+x*l,e[4]=p*l-d,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-l,e[2]=d*l-p,e[6]=x+u*l,e[10]=r*a}else if(t.order==="ZXY"){let u=a*h,d=a*f,p=c*h,x=c*f;e[0]=u-x*l,e[4]=-r*f,e[8]=p+d*l,e[1]=d+p*l,e[5]=r*h,e[9]=x-u*l,e[2]=-r*c,e[6]=l,e[10]=r*a}else if(t.order==="ZYX"){let u=r*h,d=r*f,p=l*h,x=l*f;e[0]=a*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=a*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=l*a,e[10]=r*a}else if(t.order==="YZX"){let u=r*a,d=r*c,p=l*a,x=l*c;e[0]=a*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=r*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=r*a,d=r*c,p=l*a,x=l*c;e[0]=a*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=r*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fl,t,ul)}lookAt(t,e,n){let i=this.elements;return de.subVectors(t,e),de.lengthSq()===0&&(de.z=1),de.normalize(),qe.crossVectors(n,de),qe.lengthSq()===0&&(Math.abs(n.z)===1?de.x+=1e-4:de.z+=1e-4,de.normalize(),qe.crossVectors(n,de)),qe.normalize(),Ri.crossVectors(de,qe),i[0]=qe.x,i[4]=Ri.x,i[8]=de.x,i[1]=qe.y,i[5]=Ri.y,i[9]=de.y,i[2]=qe.z,i[6]=Ri.z,i[10]=de.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],l=n[4],a=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],v=n[10],R=n[14],_=n[3],y=n[7],M=n[11],U=n[15],P=i[0],T=i[4],C=i[8],A=i[12],k=i[1],g=i[5],m=i[9],w=i[13],b=i[2],I=i[6],S=i[10],V=i[14],D=i[3],z=i[7],N=i[11],H=i[15];return s[0]=r*P+l*k+a*b+c*D,s[4]=r*T+l*g+a*I+c*z,s[8]=r*C+l*m+a*S+c*N,s[12]=r*A+l*w+a*V+c*H,s[1]=h*P+f*k+u*b+d*D,s[5]=h*T+f*g+u*I+d*z,s[9]=h*C+f*m+u*S+d*N,s[13]=h*A+f*w+u*V+d*H,s[2]=p*P+x*k+v*b+R*D,s[6]=p*T+x*g+v*I+R*z,s[10]=p*C+x*m+v*S+R*N,s[14]=p*A+x*w+v*V+R*H,s[3]=_*P+y*k+M*b+U*D,s[7]=_*T+y*g+M*I+U*z,s[11]=_*C+y*m+M*S+U*N,s[15]=_*A+y*w+M*V+U*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],l=t[5],a=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],v=t[11],R=t[15],_=a*d-c*u,y=l*d-c*f,M=l*u-a*f,U=r*d-c*h,P=r*u-a*h,T=r*f-l*h;return e*(x*_-v*y+R*M)-n*(p*_-v*U+R*P)+i*(p*y-x*U+R*T)-s*(p*M-x*P+v*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(r*h-l*c)-n*(s*h-l*a)+i*(s*c-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],l=t[5],a=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],v=t[14],R=t[15],_=e*l-n*r,y=e*a-i*r,M=e*c-s*r,U=n*a-i*l,P=n*c-s*l,T=i*c-s*a,C=h*x-f*p,A=h*v-u*p,k=h*R-d*p,g=f*v-u*x,m=f*R-d*x,w=u*R-d*v,b=_*w-y*m+M*g+U*k-P*A+T*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/b;return t[0]=(l*w-a*m+c*g)*I,t[1]=(i*m-n*w-s*g)*I,t[2]=(x*T-v*P+R*U)*I,t[3]=(u*P-f*T-d*U)*I,t[4]=(a*k-r*w-c*A)*I,t[5]=(e*w-i*k+s*A)*I,t[6]=(v*M-p*T-R*y)*I,t[7]=(h*T-u*M+d*y)*I,t[8]=(r*m-l*k+c*C)*I,t[9]=(n*k-e*m-s*C)*I,t[10]=(p*P-x*M+R*_)*I,t[11]=(f*M-h*P-d*_)*I,t[12]=(l*A-r*g-a*C)*I,t[13]=(e*g-n*A+i*C)*I,t[14]=(x*y-p*U-v*_)*I,t[15]=(h*U-f*y+u*_)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,l=t.y,a=t.z,c=s*r,h=s*l;return this.set(c*r+n,c*l-i*a,c*a+i*l,0,c*l+i*a,h*l+n,h*a-i*r,0,c*a-i*l,h*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,l=e._z,a=e._w,c=s+s,h=r+r,f=l+l,u=s*c,d=s*h,p=s*f,x=r*h,v=r*f,R=l*f,_=a*c,y=a*h,M=a*f,U=n.x,P=n.y,T=n.z;return i[0]=(1-(x+R))*U,i[1]=(d+M)*U,i[2]=(p-y)*U,i[3]=0,i[4]=(d-M)*P,i[5]=(1-(u+R))*P,i[6]=(v+_)*P,i[7]=0,i[8]=(p+y)*T,i[9]=(v-_)*T,i[10]=(1-(u+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Mn.set(i[0],i[1],i[2]).length(),l=Mn.set(i[4],i[5],i[6]).length(),a=Mn.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Ee.copy(this);let c=1/r,h=1/l,f=1/a;return Ee.elements[0]*=c,Ee.elements[1]*=c,Ee.elements[2]*=c,Ee.elements[4]*=h,Ee.elements[5]*=h,Ee.elements[6]*=h,Ee.elements[8]*=f,Ee.elements[9]*=f,Ee.elements[10]*=f,e.setFromRotationMatrix(Ee),n.x=r,n.y=l,n.z=a,this}makePerspective(t,e,n,i,s,r,l=ti,a=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(a)p=s/(r-s),x=r*s/(r-s);else if(l===ti)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(l===Cr)p=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,l=ti,a=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(a)p=1/(r-s),x=r/(r-s);else if(l===ti)p=-2/(r-s),x=-(r+s)/(r-s);else if(l===Cr)p=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ss.prototype.isMatrix4=!0;var It=Ss,Mn=new L,Ee=new It,fl=new L(0,0,0),ul=new L(1,1,1),qe=new L,Ri=new L,de=new L,bo=new It,So=new Jt,He=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],l=i[8],a=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-vt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return So.setFromEuler(this),this.setFromQuaternion(So,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dl=0,wo=new L,bn=new Jt,Fe=new It,Ci=new L,Yn=new L,pl=new L,ml=new Jt,Eo=new L(1,0,0),To=new L(0,1,0),Ao=new L(0,0,1),Ro={type:"added"},gl={type:"removed"},Sn={type:"childadded",child:null},Zs={type:"childremoved",child:null},$e=class o extends Je{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dl++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new L,e=new He,n=new Jt,i=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new mt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bn.setFromAxisAngle(t,e),this.quaternion.multiply(bn),this}rotateOnWorldAxis(t,e){return bn.setFromAxisAngle(t,e),this.quaternion.premultiply(bn),this}rotateX(t){return this.rotateOnAxis(Eo,t)}rotateY(t){return this.rotateOnAxis(To,t)}rotateZ(t){return this.rotateOnAxis(Ao,t)}translateOnAxis(t,e){return wo.copy(t).applyQuaternion(this.quaternion),this.position.add(wo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eo,t)}translateY(t){return this.translateOnAxis(To,t)}translateZ(t){return this.translateOnAxis(Ao,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ci.copy(t):Ci.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fe.lookAt(Yn,Ci,this.up):Fe.lookAt(Ci,Yn,this.up),this.quaternion.setFromRotationMatrix(Fe),i&&(Fe.extractRotation(i.matrixWorld),bn.setFromRotationMatrix(Fe),this.quaternion.premultiply(bn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ro),Sn.child=t,this.dispatchEvent(Sn),Sn.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gl),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ro),Sn.child=t,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yn,t,pl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yn,ml,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,l=s.length;r<l;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let f=a[c];s(t.shapes,f)}else s(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(s(t.materials,this.material[a]));i.material=l}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];i.animations.push(s(t.animations,a))}}if(e){let l=r(t.geometries),a=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new L(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ra={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xe={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function Js(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=al(t,1),e=vt(e,0,1),n=vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Js(r,s,t+1/3),this.g=Js(r,s,t),this.b=Js(r,s,t-1/3)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e=me){function n(s){s!==void 0&&parseFloat(s)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],l=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=ra[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ke(t.r),this.g=ke(t.g),this.b=ke(t.b),this}copyLinearToSRGB(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return _e.workingToColorSpace(ne.copy(this),t),Math.round(vt(ne.r*255,0,255))*65536+Math.round(vt(ne.g*255,0,255))*256+Math.round(vt(ne.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(ne.copy(this),e);let n=ne.r,i=ne.g,s=ne.b,r=Math.max(n,i,s),l=Math.min(n,i,s),a,c,h=(l+r)/2;if(l===r)a=0,c=0;else{let f=r-l;switch(c=h<=.5?f/(r+l):f/(2-r-l),r){case n:a=(i-s)/f+(i<s?6:0);break;case i:a=(s-n)/f+2;break;case s:a=(n-i)/f+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(ne.copy(this),e),t.r=ne.r,t.g=ne.g,t.b=ne.b,t}getStyle(t=me){_e.workingToColorSpace(ne.copy(this),t);let e=ne.r,n=ne.g,i=ne.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xe),this.setHSL(Xe.h+t,Xe.s+e,Xe.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xe),t.getHSL(Pi);let n=Ws(Xe.h,Pi.h,e),i=Ws(Xe.s,Pi.s,e),s=Ws(Xe.l,Pi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ne=new St;St.NAMES=ra;var Te=new L,Ue=new L,$s=new L,De=new L,wn=new L,En=new L,Co=new L,Qs=new L,js=new L,tr=new L,er=new Me,nr=new Me,ir=new Me,Ze=class o{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Te.subVectors(t,e),i.cross(Te);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Te.subVectors(i,e),Ue.subVectors(n,e),$s.subVectors(t,e);let r=Te.dot(Te),l=Te.dot(Ue),a=Te.dot($s),c=Ue.dot(Ue),h=Ue.dot($s),f=r*c-l*l;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*a-l*h)*u,p=(r*h-l*a)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,De)===null?!1:De.x>=0&&De.y>=0&&De.x+De.y<=1}static getInterpolation(t,e,n,i,s,r,l,a){return this.getBarycoord(t,e,n,i,De)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,De.x),a.addScaledVector(r,De.y),a.addScaledVector(l,De.z),a)}static getInterpolatedAttribute(t,e,n,i,s,r){return er.setScalar(0),nr.setScalar(0),ir.setScalar(0),er.fromBufferAttribute(t,e),nr.fromBufferAttribute(t,n),ir.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(er,s.x),r.addScaledVector(nr,s.y),r.addScaledVector(ir,s.z),r}static isFrontFacing(t,e,n,i){return Te.subVectors(n,e),Ue.subVectors(t,e),Te.cross(Ue).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Te.subVectors(this.c,this.b),Ue.subVectors(this.a,this.b),Te.cross(Ue).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,l;wn.subVectors(i,n),En.subVectors(s,n),Qs.subVectors(t,n);let a=wn.dot(Qs),c=En.dot(Qs);if(a<=0&&c<=0)return e.copy(n);js.subVectors(t,i);let h=wn.dot(js),f=En.dot(js);if(h>=0&&f<=h)return e.copy(i);let u=a*f-h*c;if(u<=0&&a>=0&&h<=0)return r=a/(a-h),e.copy(n).addScaledVector(wn,r);tr.subVectors(t,s);let d=wn.dot(tr),p=En.dot(tr);if(p>=0&&d<=p)return e.copy(s);let x=d*c-a*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(En,l);let v=h*p-d*f;if(v<=0&&f-h>=0&&d-p>=0)return Co.subVectors(s,i),l=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(Co,l);let R=1/(v+x+u);return r=x*R,l=u*R,e.copy(n).addScaledVector(wn,r).addScaledVector(En,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pe=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ae.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ae.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ae.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,l=s.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,Ae):Ae.fromBufferAttribute(s,r),Ae.applyMatrix4(t.matrixWorld),this.expandByPoint(Ae);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ii.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ii.copy(n.boundingBox)),Ii.applyMatrix4(t.matrixWorld),this.union(Ii)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ae),Ae.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kn),Li.subVectors(this.max,Kn),Tn.subVectors(t.a,Kn),An.subVectors(t.b,Kn),Rn.subVectors(t.c,Kn),Ye.subVectors(An,Tn),Ke.subVectors(Rn,An),an.subVectors(Tn,Rn);let e=[0,-Ye.z,Ye.y,0,-Ke.z,Ke.y,0,-an.z,an.y,Ye.z,0,-Ye.x,Ke.z,0,-Ke.x,an.z,0,-an.x,-Ye.y,Ye.x,0,-Ke.y,Ke.x,0,-an.y,an.x,0];return!sr(e,Tn,An,Rn,Li)||(e=[1,0,0,0,1,0,0,0,1],!sr(e,Tn,An,Rn,Li))?!1:(Ni.crossVectors(Ye,Ke),e=[Ni.x,Ni.y,Ni.z],sr(e,Tn,An,Rn,Li))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ae).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ae).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oe=[new L,new L,new L,new L,new L,new L,new L,new L],Ae=new L,Ii=new Pe,Tn=new L,An=new L,Rn=new L,Ye=new L,Ke=new L,an=new L,Kn=new L,Li=new L,Ni=new L,ln=new L;function sr(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){ln.fromArray(o,s);let l=i.x*Math.abs(ln.x)+i.y*Math.abs(ln.y)+i.z*Math.abs(ln.z),a=t.dot(ln),c=e.dot(ln),h=n.dot(ln);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Be=xl();function xl(){let o=new ArrayBuffer(4),t=new Float32Array(o),e=new Uint32Array(o),n=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,i[a]=24,i[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,i[a]=-c-1,i[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,i[a]=13,i[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,i[a]=24,i[a|256]=24):(n[a]=31744,n[a|256]=64512,i[a]=13,i[a|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[a]=c|h}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)r[a]=a<<23;r[31]=1199570944,r[32]=2147483648;for(let a=33;a<63;++a)r[a]=2147483648+(a-32<<23);r[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:l}}function vl(o){Math.abs(o)>65504&&zt("DataUtils.toHalfFloat(): Value out of range."),o=vt(o,-65504,65504),Be.floatView[0]=o;let t=Be.uint32View[0],e=t>>23&511;return Be.baseTable[e]+((t&8388607)>>Be.shiftTable[e])}function yl(o){let t=o>>10;return Be.uint32View[0]=Be.mantissaTable[Be.offsetTable[t]+(o&1023)]+Be.exponentTable[t],Be.floatView[0]}var ri=class{static toHalfFloat(t){return vl(t)}static fromHalfFloat(t){return yl(t)}},kt=new L,Fi=new ct,_l=0,Yt=class extends Je{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_l++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fi.fromBufferAttribute(this,e),Fi.applyMatrix3(t),this.setXY(e,Fi.x,Fi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)kt.fromBufferAttribute(this,e),kt.applyMatrix3(t),this.setXYZ(e,kt.x,kt.y,kt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)kt.fromBufferAttribute(this,e),kt.applyMatrix4(t),this.setXYZ(e,kt.x,kt.y,kt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kt.fromBufferAttribute(this,e),kt.applyNormalMatrix(t),this.setXYZ(e,kt.x,kt.y,kt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kt.fromBufferAttribute(this,e),kt.transformDirection(t),this.setXYZ(e,kt.x,kt.y,kt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var is=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ss=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Mt=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ml=new Pe,Zn=new L,rr=new L,fn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ml.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zn.subVectors(t,this.center);let e=Zn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zn.copy(t.center).add(rr)),this.expandByPoint(Zn.copy(t.center).sub(rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bl=0,ye=new It,or=new $e,Cn=new L,pe=new Pe,Jn=new Pe,Xt=new L,Wt=class o extends Je{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bl++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(il(t)?ss:is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ye.makeRotationFromQuaternion(t),this.applyMatrix4(ye),this}rotateX(t){return ye.makeRotationX(t),this.applyMatrix4(ye),this}rotateY(t){return ye.makeRotationY(t),this.applyMatrix4(ye),this}rotateZ(t){return ye.makeRotationZ(t),this.applyMatrix4(ye),this}translate(t,e,n){return ye.makeTranslation(t,e,n),this.applyMatrix4(ye),this}scale(t,e,n){return ye.makeScale(t,e,n),this.applyMatrix4(ye),this}lookAt(t){return or.lookAt(t),or.updateMatrix(),this.applyMatrix4(or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cn).negate(),this.translate(Cn.x,Cn.y,Cn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];pe.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,pe.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,pe.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(pe.min),this.boundingBox.expandByPoint(pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(pe.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let l=e[s];Jn.setFromBufferAttribute(l),this.morphTargetsRelative?(Xt.addVectors(pe.min,Jn.min),pe.expandByPoint(Xt),Xt.addVectors(pe.max,Jn.max),pe.expandByPoint(Xt)):(pe.expandByPoint(Jn.min),pe.expandByPoint(Jn.max))}pe.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Xt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Xt));if(e)for(let s=0,r=e.length;s<r;s++){let l=e[s],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Xt.fromBufferAttribute(l,c),a&&(Cn.fromBufferAttribute(t,c),Xt.add(Cn)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let l=[],a=[];for(let C=0;C<n.count;C++)l[C]=new L,a[C]=new L;let c=new L,h=new L,f=new L,u=new ct,d=new ct,p=new ct,x=new L,v=new L;function R(C,A,k){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,k),u.fromBufferAttribute(s,C),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,k),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let g=1/(d.x*p.y-p.x*d.y);isFinite(g)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(g),v.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(g),l[C].add(x),l[A].add(x),l[k].add(x),a[C].add(v),a[A].add(v),a[k].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,A=_.length;C<A;++C){let k=_[C],g=k.start,m=k.count;for(let w=g,b=g+m;w<b;w+=3)R(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let y=new L,M=new L,U=new L,P=new L;function T(C){U.fromBufferAttribute(i,C),P.copy(U);let A=l[C];y.copy(A),y.sub(U.multiplyScalar(U.dot(A))).normalize(),M.crossVectors(P,A);let g=M.dot(a[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,g)}for(let C=0,A=_.length;C<A;++C){let k=_[C],g=k.start,m=k.count;for(let w=g,b=g+m;w<b;w+=3)T(t.getX(w+0)),T(t.getX(w+1)),T(t.getX(w+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new L,s=new L,r=new L,l=new L,a=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),v=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.add(h),a.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xt.fromBufferAttribute(t,e),Xt.normalize(),t.setXYZ(e,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(a.length*h),d=0,p=0;for(let x=0,v=a.length;x<v;x++){l.isInterleavedBufferAttribute?d=a[x]*l.data.stride+l.offset:d=a[x]*h;for(let R=0;R<h;R++)u[p++]=c[d++]}return new Yt(u,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let l in i){let a=i[l],c=t(a,n);e.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let a=[],c=s[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);a.push(d)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,a=r.length;l<a;l++){let c=r[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[a]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ar=new L,Sl=new L,wl=new mt,rs=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ar.subVectors(n,e).cross(Sl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ar),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wl.getNormalMatrix(t),i=this.coplanarPoint(ar).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},El=0,oi=class extends Je{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:El++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=qo,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=Ko,this.blendEquation=Xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let l in s){let a=s[l];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ze=new L,lr=new L,Ui=new L,Di=new L,os=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ze)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ze.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ze.copy(this.origin).addScaledVector(this.direction,e),ze.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lr.copy(t).add(e).multiplyScalar(.5),Ui.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(lr);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ui),l=Di.dot(this.direction),a=-Di.dot(Ui),c=Di.lengthSq(),h=Math.abs(1-r*r),f,u,d,p;if(h>0)if(f=r*a-l,u=r*l-a,p=s*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+r*u+2*l)+u*(r*f+u+2*a)+c}else u=s,f=Math.max(0,-(r*u+l)),d=-f*f+u*(u+2*a)+c;else u=-s,f=Math.max(0,-(r*u+l)),d=-f*f+u*(u+2*a)+c;else u<=-p?(f=Math.max(0,-(-r*s+l)),u=f>0?-s:Math.min(Math.max(-s,-a),s),d=-f*f+u*(u+2*a)+c):u<=p?(f=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+c):(f=Math.max(0,-(r*s+l)),u=f>0?s:Math.min(Math.max(-s,-a),s),d=-f*f+u*(u+2*a)+c);else u=r>0?-s:s,f=Math.max(0,-(r*u+l)),d=-f*f+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(lr).addScaledVector(Ui,u),d}intersectSphere(t,e){if(t.radius<0)return null;ze.subVectors(t.center,this.origin);let n=ze.dot(this.direction),i=ze.dot(ze)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),l=n-r,a=n+r;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,l,a,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),f>=0?(l=(t.min.z-u.z)*f,a=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,a=(t.min.z-u.z)*f),n>a||l>i)||((l>n||n!==n)&&(n=l),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ze)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,f=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,x=e.y-r.y,v=e.z-r.z,R=n.x-r.x,_=n.y-r.y,y=n.z-r.z,M=Math.abs(a),U=Math.abs(c),P=Math.abs(h),T,C,A,k,g,m,w,b,I,S,V,D;if(M>=U&&M>=P?(A=a,m=f,I=p,D=R,a>=0?(T=c,C=h,k=u,g=d,w=x,b=v,S=_,V=y):(T=h,C=c,k=d,g=u,w=v,b=x,S=y,V=_)):U>=P?(A=c,m=u,I=x,D=_,c>=0?(T=h,C=a,k=d,g=f,w=v,b=p,S=y,V=R):(T=a,C=h,k=f,g=d,w=p,b=v,S=R,V=y)):(A=h,m=d,I=v,D=y,h>=0?(T=a,C=c,k=f,g=u,w=p,b=x,S=R,V=_):(T=c,C=a,k=u,g=f,w=x,b=p,S=_,V=R)),A===0)return null;let z=T/A,N=C/A,H=1/A,E=k-z*m,G=g-N*m,O=w-z*I,B=b-N*I,q=S-z*D,X=V-N*D,Z=q*B-X*O,j=E*X-G*q,tt=O*G-B*E;if(i){if(Z<0||j<0||tt<0)return null}else if((Z<0||j<0||tt<0)&&(Z>0||j>0||tt>0))return null;let st=Z+j+tt;if(st===0)return null;let ot=H*(Z*m+j*I+tt*D);return(st>0?ot<0:ot>0)?null:this.at(ot/st,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Po=new It,cn=new os,Oi=new fn,Io=new L,zi=new L,Bi=new L,ki=new L,cr=new L,Hi=new L,Lo=new L,Gi=new L,he=class extends $e{constructor(t=new Wt,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let l=this.morphTargetInfluences;if(s&&l){Hi.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let h=l[a],f=s[a];h!==0&&(cr.fromBufferAttribute(f,t),r?Hi.addScaledVector(cr,h):Hi.addScaledVector(cr.sub(e),h))}e.add(Hi)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oi.copy(n.boundingSphere),Oi.applyMatrix4(s),cn.copy(t.ray).recast(t.near),!(Oi.containsPoint(cn.origin)===!1&&(cn.intersectSphere(Oi,Io)===null||cn.origin.distanceToSquared(Io)>(t.far-t.near)**2))&&(Po.copy(s).invert(),cn.copy(t.ray).applyMatrix4(Po),!(n.boundingBox!==null&&cn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cn)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,l=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(l!==null)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let v=u[p],R=r[v.materialIndex],_=Math.max(v.start,d.start),y=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let M=_,U=y;M<U;M+=3){let P=l.getX(M),T=l.getX(M+1),C=l.getX(M+2);i=Vi(this,R,t,n,c,h,f,P,T,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let v=p,R=x;v<R;v+=3){let _=l.getX(v),y=l.getX(v+1),M=l.getX(v+2);i=Vi(this,r,t,n,c,h,f,_,y,M),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let v=u[p],R=r[v.materialIndex],_=Math.max(v.start,d.start),y=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let M=_,U=y;M<U;M+=3){let P=M,T=M+1,C=M+2;i=Vi(this,R,t,n,c,h,f,P,T,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let v=p,R=x;v<R;v+=3){let _=v,y=v+1,M=v+2;i=Vi(this,r,t,n,c,h,f,_,y,M),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}};function Tl(o,t,e,n,i,s,r,l){let a;if(t.side===Dr?a=n.intersectTriangle(r,s,i,!0,l):a=n.intersectTriangle(i,s,r,t.side===ws,l),a===null)return null;Gi.copy(l),Gi.applyMatrix4(o.matrixWorld);let c=e.ray.origin.distanceTo(Gi);return c<e.near||c>e.far?null:{distance:c,point:Gi.clone(),object:o}}function Vi(o,t,e,n,i,s,r,l,a,c){o.getVertexPosition(l,zi),o.getVertexPosition(a,Bi),o.getVertexPosition(c,ki);let h=Tl(o,t,e,n,zi,Bi,ki,Lo);if(h){let f=new L;Ze.getBarycoord(Lo,zi,Bi,ki,f),i&&(h.uv=Ze.getInterpolatedAttribute(i,l,a,c,f,new ct)),s&&(h.uv1=Ze.getInterpolatedAttribute(s,l,a,c,f,new ct)),r&&(h.normal=Ze.getInterpolatedAttribute(r,l,a,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:a,c,normal:new L,materialIndex:0};Ze.getNormal(zi,Bi,ki,u.normal),h.face=u,h.barycoord=f}return h}var Qe=class extends hn{constructor(t=null,e=1,n=1,i,s,r,l,a,c=br,h=br,f,u){super(null,r,l,a,c,h,i,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class extends Yt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pn=new It,No=new It,Wi=[],Fo=new Pe,Al=new It,$n=new he,Qn=new fn,Le=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Al)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pn),Fo.copy(t.boundingBox).applyMatrix4(Pn),this.boundingBox.union(Fo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pn),Qn.copy(t.boundingSphere).applyMatrix4(Pn),this.boundingSphere.union(Qn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let l=0;l<n.length;l++)n[l]=i[r+l]}raycast(t,e){let n=this.matrixWorld,i=this.count;if($n.geometry=this.geometry,$n.material=this.material,$n.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qn.copy(this.boundingSphere),Qn.applyMatrix4(n),t.ray.intersectsSphere(Qn)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Pn),No.multiplyMatrices(n,Pn),$n.matrixWorld=No,$n.raycast(t,Wi);for(let r=0,l=Wi.length;r<l;r++){let a=Wi[r];a.instanceId=s,a.object=this,e.push(a)}Wi.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qe(new Float32Array(i*this.count),i,this.count,ta,Bn));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let l=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=l,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Bt=class o extends Wt{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let l=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function p(x,v,R,_,y,M,U,P,T,C,A){let k=M/T,g=U/C,m=M/2,w=U/2,b=P/2,I=T+1,S=C+1,V=0,D=0,z=new L;for(let N=0;N<S;N++){let H=N*g-w;for(let E=0;E<I;E++){let G=E*k-m;z[x]=G*_,z[v]=H*y,z[R]=b,c.push(z.x,z.y,z.z),z[x]=0,z[v]=0,z[R]=P>0?1:-1,h.push(z.x,z.y,z.z),f.push(E/T),f.push(1-N/C),V+=1}}for(let N=0;N<C;N++)for(let H=0;H<T;H++){let E=u+H+I*N,G=u+H+I*(N+1),O=u+(H+1)+I*(N+1),B=u+(H+1)+I*N;a.push(E,G,B),a.push(G,O,B),D+=6}l.addGroup(d,D,A),d+=D,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ne=class o extends Wt{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],l=[],a=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+s,x=i+1,v=new L,R=new L;for(let _=0;_<=p;_++){let y=0,M=0,U=0,P=0;if(_<=n){let A=_/n,k=A*Math.PI/2;M=-h-t*Math.cos(k),U=t*Math.sin(k),P=-t*Math.cos(k),y=A*f}else if(_<=n+s){let A=(_-n)/s;M=-h+A*e,U=t,P=0,y=f+A*u}else{let A=(_-n-s)/n,k=A*Math.PI/2;M=h+t*Math.sin(k),U=t*Math.cos(k),P=t*Math.sin(k),y=f+u+A*f}let T=Math.max(0,Math.min(1,y/d)),C=0;_===0?C=.5/i:_===p&&(C=-.5/i);for(let A=0;A<=i;A++){let k=A/i,g=k*Math.PI*2,m=Math.sin(g),w=Math.cos(g);R.x=-U*w,R.y=M,R.z=U*m,l.push(R.x,R.y,R.z),v.set(-U*w,P,U*m),v.normalize(),a.push(v.x,v.y,v.z),c.push(k+C,T)}if(_>0){let A=(_-1)*x;for(let k=0;k<i;k++){let g=A+k,m=A+k+1,w=_*x+k,b=_*x+k+1;r.push(g,m,w),r.push(m,b,w)}}}this.setIndex(r),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ht=class o extends Wt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],r=[],l=[],a=[],c=new L,h=new ct;r.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,a.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ft=class o extends Wt{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:l,thetaLength:a};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],u=[],d=[],p=0,x=[],v=n/2,R=0;_(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function _(){let M=new L,U=new L,P=0,T=(e-t)/n;for(let C=0;C<=s;C++){let A=[],k=C/s,g=k*(e-t)+t;for(let m=0;m<=i;m++){let w=m/i,b=w*a+l,I=Math.sin(b),S=Math.cos(b);U.x=g*I,U.y=-k*n+v,U.z=g*S,f.push(U.x,U.y,U.z),M.set(I,T,S).normalize(),u.push(M.x,M.y,M.z),d.push(w,1-k),A.push(p++)}x.push(A)}for(let C=0;C<i;C++)for(let A=0;A<s;A++){let k=x[A][C],g=x[A+1][C],m=x[A+1][C+1],w=x[A][C+1];(t>0||A!==0)&&(h.push(k,g,w),P+=3),(e>0||A!==s-1)&&(h.push(g,m,w),P+=3)}c.addGroup(R,P,0),R+=P}function y(M){let U=p,P=new ct,T=new L,C=0,A=M===!0?t:e,k=M===!0?1:-1;for(let m=1;m<=i;m++)f.push(0,v*k,0),u.push(0,k,0),d.push(.5,.5),p++;let g=p;for(let m=0;m<=i;m++){let b=m/i*a+l,I=Math.cos(b),S=Math.sin(b);T.x=A*S,T.y=v*k,T.z=A*I,f.push(T.x,T.y,T.z),u.push(0,k,0),P.x=I*.5+.5,P.y=S*.5*k+.5,d.push(P.x,P.y),p++}for(let m=0;m<i;m++){let w=U+m,b=g+m;M===!0?h.push(b,b+1,w):h.push(b+1,b,w),C+=3}c.addGroup(R,C,M===!0?1:2),R+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fe=class o extends ft{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,l=Math.PI*2){super(0,t,e,n,i,s,r,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:l}}static fromJSON(t){return new o(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var be=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let l=0,a=s-1,c;for(;l<=a;)if(i=Math.floor(l+(a-l)/2),c=n[i]-r,c<0)l=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let h=n[i],u=n[i+1]-h,d=(r-h)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),l=this.getPoint(s),a=e||(r.isVector2?new ct:new L);return a.copy(l).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],s=[],r=[],l=new L,a=new It;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new L)}s[0]=new L,r[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),l.crossVectors(i[d-1],i[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(vt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(l,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(vt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(l.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ai=class extends be{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new ct){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let l=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=a-this.aX,d=c-this.aY;a=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},as=class extends ai{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Yr(){let o=0,t=0,e=0,n=0;function i(s,r,l,a){o=s,t=l,e=-3*s+3*r-2*l-a,n=2*s-2*r+l+a}return{initCatmullRom:function(s,r,l,a,c){i(r,l,c*(l-s),c*(a-r))},initNonuniformCatmullRom:function(s,r,l,a,c,h,f){let u=(r-s)/c-(l-s)/(c+h)+(l-r)/h,d=(l-r)/h-(a-r)/(h+f)+(a-l)/f;u*=h,d*=h,i(r,l,u,d)},calc:function(s){let r=s*s,l=r*s;return o+t*s+e*r+n*l}}}var Uo=new L,Do=new L,hr=new Yr,fr=new Yr,ur=new Yr,Un=class extends be{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,l=Math.floor(r),a=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:a===0&&l===s-1&&(l=s-2,a=1);let c,h;this.closed||l>0?c=i[(l-1)%s]:(Do.subVectors(i[0],i[1]).add(i[0]),c=Do);let f=i[l%s],u=i[(l+1)%s];if(this.closed||l+2<s?h=i[(l+2)%s]:(Uo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),v<1e-4&&(v=x),hr.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,v),fr.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,v),ur.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,v)}else this.curveType==="catmullrom"&&(hr.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),fr.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ur.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(hr.calc(a),fr.calc(a),ur.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Oo(o,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,l=o*o,a=o*l;return(2*e-2*n+s+r)*a+(-3*e+3*n-2*s-r)*l+s*o+e}function Rl(o,t){let e=1-o;return e*e*t}function Cl(o,t){return 2*(1-o)*o*t}function Pl(o,t){return o*o*t}function ni(o,t,e,n){return Rl(o,t)+Cl(o,e)+Pl(o,n)}function Il(o,t){let e=1-o;return e*e*e*t}function Ll(o,t){let e=1-o;return 3*e*e*o*t}function Nl(o,t){return 3*(1-o)*o*o*t}function Fl(o,t){return o*o*o*t}function ii(o,t,e,n,i){return Il(o,t)+Ll(o,e)+Nl(o,n)+Fl(o,i)}var ls=class extends be{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,r=this.v2,l=this.v3;return n.set(ii(t,i.x,s.x,r.x,l.x),ii(t,i.y,s.y,r.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cs=class extends be{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,r=this.v2,l=this.v3;return n.set(ii(t,i.x,s.x,r.x,l.x),ii(t,i.y,s.y,r.y,l.y),ii(t,i.z,s.z,r.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hs=class extends be{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fs=class extends be{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},us=class extends be{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ni(t,i.x,s.x,r.x),ni(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},li=class extends be{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ni(t,i.x,s.x,r.x),ni(t,i.y,s.y,r.y),ni(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dn=class extends be{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),l=s-r,a=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(Oo(l,a.x,c.x,h.x,f.x),Oo(l,a.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:as,CatmullRomCurve3:Un,CubicBezierCurve:ls,CubicBezierCurve3:cs,EllipseCurve:ai,LineCurve:hs,LineCurve3:fs,QuadraticBezierCurve:us,QuadraticBezierCurve3:li,SplineCurve:Dn});function Dl(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,s=oa(o,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let l,a,c;if(n&&(s=Hl(o,t,s,e)),o.length>80*e){l=o[0],a=o[1];let h=l,f=a;for(let u=e;u<i;u+=e){let d=o[u],p=o[u+1];d<l&&(l=d),p<a&&(a=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-l,f-a),c=c!==0?32767/c:0}return ci(s,r,e,l,a,c,0),r}function oa(o,t,e,n,i){let s;if(i===Ql(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=zo(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=zo(r/n|0,o[r],o[r+1],s);return s&&On(s,s.next)&&(fi(s),s=s.next),s}function un(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(On(e,e.next)||Dt(e.prev,e,e.next)===0)){if(fi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ci(o,t,e,n,i,s,r){if(!o)return;!r&&s&&Xl(o,n,i,s);let l=o;for(;o.prev!==o.next;){let a=o.prev,c=o.next;if(s?zl(o,n,i,s):Ol(o)){t.push(a.i,o.i,c.i),fi(o),o=c.next,l=c.next;continue}if(o=c,o===l){r?r===1?(o=Bl(un(o),t),ci(o,t,e,n,i,s,2)):r===2&&kl(o,t,e,n,i,s):ci(un(o),t,e,n,i,s,1);break}}}function Ol(o){let t=o.prev,e=o,n=o.next;if(Dt(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(i,s,r),f=Math.min(l,a,c),u=Math.max(i,s,r),d=Math.max(l,a,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ei(i,l,s,a,r,c,p.x,p.y)&&Dt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zl(o,t,e,n){let i=o.prev,s=o,r=o.next;if(Dt(i,s,r)>=0)return!1;let l=i.x,a=s.x,c=r.x,h=i.y,f=s.y,u=r.y,d=Math.min(l,a,c),p=Math.min(h,f,u),x=Math.max(l,a,c),v=Math.max(h,f,u),R=Ir(d,p,t,e,n),_=Ir(x,v,t,e,n),y=o.prevZ,M=o.nextZ;for(;y&&y.z>=R&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=v&&y!==i&&y!==r&&ei(l,h,a,f,c,u,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=v&&M!==i&&M!==r&&ei(l,h,a,f,c,u,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=R;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=v&&y!==i&&y!==r&&ei(l,h,a,f,c,u,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=v&&M!==i&&M!==r&&ei(l,h,a,f,c,u,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bl(o,t){let e=o;do{let n=e.prev,i=e.next.next;!On(n,i)&&la(n,e,e.next,i)&&hi(n,i)&&hi(i,n)&&(t.push(n.i,e.i,i.i),fi(e),fi(e.next),e=o=i),e=e.next}while(e!==o);return un(e)}function kl(o,t,e,n,i,s){let r=o;do{let l=r.next.next;for(;l!==r.prev;){if(r.i!==l.i&&Zl(r,l)){let a=ca(r,l);r=un(r,r.next),a=un(a,a.next),ci(r,t,e,n,i,s,0),ci(a,t,e,n,i,s,0);return}l=l.next}r=r.next}while(r!==o)}function Hl(o,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let l=t[s]*n,a=s<r-1?t[s+1]*n:o.length,c=oa(o,l,a,n,!1);c===c.next&&(c.steiner=!0),i.push(Kl(c))}i.sort(Gl);for(let s=0;s<i.length;s++)e=Vl(i[s],e);return e}function Gl(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Vl(o,t){let e=Wl(o,t);if(!e)return t;let n=ca(e,o);return un(n,n.next),un(e,e.next)}function Wl(o,t){let e=t,n=o.x,i=o.y,s=-1/0,r;if(On(o,e))return e;do{if(On(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,r=e.x<e.next.x?e:e.next,f===n))return r}e=e.next}while(e!==t);if(!r)return null;let l=r,a=r.x,c=r.y,h=1/0;e=r;do{if(n>=e.x&&e.x>=a&&n!==e.x&&aa(i<c?n:s,i,a,c,i<c?s:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);hi(e,o)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&ql(r,e)))&&(r=e,h=f)}e=e.next}while(e!==l);return r}function ql(o,t){return Dt(o.prev,o,t.prev)<0&&Dt(t.next,o,o.next)<0}function Xl(o,t,e,n){let i=o;do i.z===0&&(i.z=Ir(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Yl(i)}function Yl(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,l=0;for(let c=0;c<e&&(l++,r=r.nextZ,!!r);c++);let a=e;for(;l>0||a>0&&r;)l!==0&&(a===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,l--):(i=r,r=r.nextZ,a--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function Ir(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function Kl(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function aa(o,t,e,n,i,s,r,l){return(i-r)*(t-l)>=(o-r)*(s-l)&&(o-r)*(n-l)>=(e-r)*(t-l)&&(e-r)*(s-l)>=(i-r)*(n-l)}function ei(o,t,e,n,i,s,r,l){return!(o===r&&t===l)&&aa(o,t,e,n,i,s,r,l)}function Zl(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!Jl(o,t)&&(hi(o,t)&&hi(t,o)&&$l(o,t)&&(Dt(o.prev,o,t.prev)||Dt(o,t.prev,t))||On(o,t)&&Dt(o.prev,o,o.next)>0&&Dt(t.prev,t,t.next)>0)}function Dt(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function On(o,t){return o.x===t.x&&o.y===t.y}function la(o,t,e,n){let i=Xi(Dt(o,t,e)),s=Xi(Dt(o,t,n)),r=Xi(Dt(e,n,o)),l=Xi(Dt(e,n,t));return!!(i!==s&&r!==l||i===0&&qi(o,e,t)||s===0&&qi(o,n,t)||r===0&&qi(e,o,n)||l===0&&qi(e,t,n))}function qi(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Xi(o){return o>0?1:o<0?-1:0}function Jl(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&la(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function hi(o,t){return Dt(o.prev,o,o.next)<0?Dt(o,t,o.next)>=0&&Dt(o,o.prev,t)>=0:Dt(o,t,o.prev)<0||Dt(o,o.next,t)<0}function $l(o,t){let e=o,n=!1,i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function ca(o,t){let e=Lr(o.i,o.x,o.y),n=Lr(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function zo(o,t,e,n){let i=Lr(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fi(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Lr(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ql(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}var Nr=class{static triangulate(t,e,n=2){return Dl(t,e,n)}},ui=class o{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Bo(t),ko(n,t);let r=t.length;e.forEach(Bo);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,ko(n,e[a]);let l=Nr.triangulate(n,i);for(let a=0;a<l.length;a+=3)s.push(l.slice(a,a+3));return s}};function Bo(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function ko(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var Kt=class o extends Wt{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=vt(i,0,Math.PI*2);let s=[],r=[],l=[],a=[],c=[],h=1/e,f=new L,u=new ct,d=new L,p=new L,x=new L,v=0,R=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,R=t[_+1].y-t[_].y,d.x=R*1,d.y=-v,d.z=R*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:a.push(x.x,x.y,x.z);break;default:v=t[_+1].x-t[_].x,R=t[_+1].y-t[_].y,d.x=R*1,d.y=-v,d.z=R*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=e;_++){let y=n+_*h*i,M=Math.sin(y),U=Math.cos(y);for(let P=0;P<=t.length-1;P++){f.x=t[P].x*M,f.y=t[P].y,f.z=t[P].x*U,r.push(f.x,f.y,f.z),u.x=_/e,u.y=P/(t.length-1),l.push(u.x,u.y);let T=a[3*P+0]*M,C=a[3*P+1],A=a[3*P+0]*U;c.push(T,C,A)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,U=M,P=M+t.length,T=M+t.length+1,C=M+1;s.push(U,P,C),s.push(T,C,P)}this.setIndex(s),this.setAttribute("position",new Mt(r,3)),this.setAttribute("uv",new Mt(l,2)),this.setAttribute("normal",new Mt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}};var wt=class o extends Wt{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+l,Math.PI),c=0,h=[],f=new L,u=new L,d=[],p=[],x=[],v=[];for(let R=0;R<=n;R++){let _=[],y=R/n,M=r+y*l,U=t*Math.cos(M),P=Math.sqrt(t*t-U*U),T=0;R===0&&r===0?T=.5/e:R===n&&a===Math.PI&&(T=-.5/e);for(let C=0;C<=e;C++){let A=C/e,k=i+A*s;f.x=-P*Math.cos(k),f.y=U,f.z=P*Math.sin(k),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),v.push(A+T,1-y),_.push(c++)}h.push(_)}for(let R=0;R<n;R++)for(let _=0;_<e;_++){let y=h[R][_+1],M=h[R][_],U=h[R+1][_],P=h[R+1][_+1];(R!==0||r>0)&&d.push(y,M,P),(R!==n-1||a<Math.PI)&&d.push(M,U,P)}this.setIndex(d),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ie=class o extends Wt{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],h=[],f=[],u=new L,d=new L,p=new L;for(let x=0;x<=n;x++){let v=r+x/n*l;for(let R=0;R<=i;R++){let _=R/i*s;d.x=(t+e*Math.cos(v))*Math.cos(_),d.y=(t+e*Math.cos(v))*Math.sin(_),d.z=e*Math.sin(v),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(R/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let v=1;v<=i;v++){let R=(i+1)*x+v-1,_=(i+1)*(x-1)+v-1,y=(i+1)*(x-1)+v,M=(i+1)*x+v;a.push(R,_,M),a.push(_,y,M)}this.setIndex(a),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zn=class o extends Wt{constructor(t=new li(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let l=new L,a=new L,c=new ct,h=new L,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function x(){for(let y=0;y<e;y++)v(y);v(s===!1?e:0),_(),R()}function v(y){h=t.getPointAt(y/e,h);let M=r.normals[y],U=r.binormals[y];for(let P=0;P<=i;P++){let T=P/i*Math.PI*2,C=Math.sin(T),A=-Math.cos(T);a.x=A*M.x+C*U.x,a.y=A*M.y+C*U.y,a.z=A*M.z+C*U.z,a.normalize(),u.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,f.push(l.x,l.y,l.z)}}function R(){for(let y=1;y<=e;y++)for(let M=1;M<=i;M++){let U=(i+1)*(y-1)+(M-1),P=(i+1)*y+(M-1),T=(i+1)*y+M,C=(i+1)*(y-1)+M;p.push(U,P,C),p.push(P,T,C)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=i;M++)c.x=y/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new Ul[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ha(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];if(Ho(i))i.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ho(i[0])){let s=[];for(let r=0,l=i.length;r<l;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function oe(o){let t={};for(let e=0;e<o.length;e++){let n=ha(o[e]);for(let i in n)t[i]=n[i]}return t}function Ho(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}var Re=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function In(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function dr(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}var je=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let l=n+r>>>1;t<e[l]?r=l:n=l+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ds=class extends je{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wr,endingEnd:wr}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,l=i[s],a=i[r];if(l===void 0)switch(this.getSettings_().endingStart){case Er:s=t,l=2*e-n;break;case Tr:s=i.length-2,l=e+i[s]-i[s+1];break;default:s=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Er:r=t,a=2*n-e;break;case Tr:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,v=x*p,R=-u*v+2*u*x-u*p,_=(1+u)*v+(-1.5-2*u)*x+(-.5+u)*p+1,y=(-1-d)*v+(1.5+d)*x+.5*p,M=d*v-d*x;for(let U=0;U!==l;++U)s[U]=R*r[h+U]+_*r[c+U]+y*r[a+U]+M*r[f+U];return s}},ps=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==l;++u)s[u]=r[c+u]*f+r[a+u]*h;return s}},ms=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},gs=class extends je{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),x=1-p;for(let v=0;v!==l;++v)s[v]=r[c+v]*x+r[a+v]*p;return s}let u=l*2,d=t-1;for(let p=0;p!==l;++p){let x=r[c+p],v=r[a+p],R=d*u+p*2,_=f[R],y=f[R+1],M=t*u+p*2,U=h[M],P=h[M+1],T=tc(n,e,_,U,i);s[p]=fa(T,x,y,P,v)}return s}};function fa(o,t,e,n,i){let s=1-o;return s*s*s*t+3*s*s*o*e+3*s*o*o*n+o*o*o*i}function jl(o,t,e,n,i){let s=1-o;return 3*s*s*(e-t)+6*s*o*(n-e)+3*o*o*(i-n)}function tc(o,t,e,n,i){let s=(o-t)/(i-t);for(let r=0;r<8;r++){let l=fa(s,t,e,n,i)-o;if(Math.abs(l)<1e-10)break;let a=jl(s,t,e,n,i);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-l/a))}return s}var ge=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=In(e,this.TimeBufferType),this.values=In(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:In(t.times,Array),values:In(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),dr(t.settings)&&(n.settings={inTangents:In(t.settings.inTangents,Array),outTangents:In(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ms(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ps(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ds(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gs(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case si:e=this.InterpolantFactoryMethodDiscrete;break;case Qi:e=this.InterpolantFactoryMethodLinear;break;case Yi:e=this.InterpolantFactoryMethodSmooth;break;case Sr:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return si;case this.InterpolantFactoryMethodLinear:return Qi;case this.InterpolantFactoryMethodSmooth:return Yi;case this.InterpolantFactoryMethodBezier:return Sr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;dr(this.settings)&&(Go(this.settings.inTangents,t),Go(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let l=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*l,r*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let l=0;l!==s;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Ut("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(r!==null&&r>a){Ut("KeyframeTrack: Out of order keys.",this,l,a,r),t=!1;break}r=a}if(i!==void 0&&sl(i))for(let l=0,a=i.length;l!==a;++l){let c=i[l];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yi,s=t.length-1,r=1;for(let l=1;l<s;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(i)a=!0;else{let f=l*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){a=!0;break}}}if(a){if(l!==r){t[r]=t[l];let f=l*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++r}}if(s>0){t[r]=t[s];for(let l=s*n,a=r*n,c=0;c!==n;++c)e[a+c]=e[l+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,dr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Go(o,t){for(let e=0,n=o.length;e!==n;e+=2)o[e]*=t}ge.prototype.ValueTypeName="";ge.prototype.TimeBufferType=Float32Array;ge.prototype.ValueBufferType=Float32Array;ge.prototype.DefaultInterpolation=Qi;var tn=class extends ge{constructor(t,e,n){super(t,e,n)}};tn.prototype.ValueTypeName="bool";tn.prototype.ValueBufferType=Array;tn.prototype.DefaultInterpolation=si;tn.prototype.InterpolantFactoryMethodLinear=void 0;tn.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends ge{constructor(t,e,n,i){super(t,e,n,i)}};xs.prototype.ValueTypeName="color";var vs=class extends ge{constructor(t,e,n,i){super(t,e,n,i)}};vs.prototype.ValueTypeName="number";var ys=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,l=this.valueSize,a=(n-e)/(i-e),c=t*l;for(let h=c+l;c!==h;c+=4)Jt.slerpFlat(s,0,r,c-l,r,c,a);return s}},di=class extends ge{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ys(this.times,this.values,this.getValueSize(),t)}};di.prototype.ValueTypeName="quaternion";di.prototype.InterpolantFactoryMethodSmooth=void 0;var en=class extends ge{constructor(t,e,n){super(t,e,n)}};en.prototype.ValueTypeName="string";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=si;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ge{constructor(t,e,n,i){super(t,e,n,i)}};_s.prototype.ValueTypeName="vector";var Ms=class{constructor(t,e,n){let i=this,s=!1,r=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,l),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,l),r===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ua=new Ms,bs=class{constructor(t){this.manager=t!==void 0?t:ua,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr="\\[\\]\\.:\\/",ec=new RegExp("["+Kr+"]","g"),Zr="[^"+Kr+"]",nc="[^"+Kr.replace("\\.","")+"]",ic=/((?:WC+[\/:])*)/.source.replace("WC",Zr),sc=/(WCOD+)?/.source.replace("WCOD",nc),rc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zr),oc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zr),ac=new RegExp("^"+ic+sc+rc+oc+"$"),lc=["material","materials","bones","map"],Fr=class{constructor(t,e,n){let i=n||Nt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Nt=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ec,"")}static parseTrackName(t){let e=ac.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);lc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let l=s[r];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Fr;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zf=new Float32Array(1);var to=class to{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};to.prototype.isMatrix2=!0;var Ur=to;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");var pc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mc=`#ifdef USE_ALPHAHASH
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
#endif`,gc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_c=`#ifdef USE_AOMAP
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
#endif`,Mc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bc=`#ifdef USE_BATCHING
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
#endif`,Sc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ec=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ac=`#ifdef USE_IRIDESCENCE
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
#endif`,Rc=`#ifdef USE_BUMPMAP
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
#endif`,Cc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Oc=`#define PI 3.141592653589793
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
} // validated`,zc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bc=`vec3 transformedNormal = objectNormal;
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
#endif`,kc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wc="gl_FragColor = linearToOutputTexel( gl_FragColor );",qc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xc=`#ifdef USE_ENVMAP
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
#endif`,Yc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Zc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jc=`#ifdef USE_ENVMAP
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
#endif`,$c=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,th=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eh=`#ifdef USE_GRADIENTMAP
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
}`,nh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ih=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,oh=`#ifdef USE_ENVMAP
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
#endif`,ah=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ch=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fh=`PhysicalMaterial material;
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
#endif`,uh=`uniform sampler2D dfgLUT;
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
}`,dh=`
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
#endif`,ph=`#if defined( RE_IndirectDiffuse )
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
#endif`,mh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gh=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,xh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_h=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wh=`#if defined( USE_POINTS_UV )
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
#endif`,Eh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Th=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ah=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ch=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ph=`#ifdef USE_MORPHTARGETS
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
#endif`,Ih=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Oh=`#ifdef USE_NORMALMAP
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
#endif`,zh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$h=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jh=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:pc,alphahash_pars_fragment:mc,alphamap_fragment:gc,alphamap_pars_fragment:xc,alphatest_fragment:vc,alphatest_pars_fragment:yc,aomap_fragment:_c,aomap_pars_fragment:Mc,batching_pars_vertex:bc,batching_vertex:Sc,begin_vertex:wc,beginnormal_vertex:Ec,bsdfs:Tc,iridescence_fragment:Ac,bumpmap_pars_fragment:Rc,clipping_planes_fragment:Cc,clipping_planes_pars_fragment:Pc,clipping_planes_pars_vertex:Ic,clipping_planes_vertex:Lc,color_fragment:Nc,color_pars_fragment:Fc,color_pars_vertex:Uc,color_vertex:Dc,common:Oc,cube_uv_reflection_fragment:zc,defaultnormal_vertex:Bc,displacementmap_pars_vertex:kc,displacementmap_vertex:Hc,emissivemap_fragment:Gc,emissivemap_pars_fragment:Vc,colorspace_fragment:Wc,colorspace_pars_fragment:qc,envmap_fragment:Xc,envmap_common_pars_fragment:Yc,envmap_pars_fragment:Kc,envmap_pars_vertex:Zc,envmap_physical_pars_fragment:oh,envmap_vertex:Jc,fog_vertex:$c,fog_pars_vertex:Qc,fog_fragment:jc,fog_pars_fragment:th,gradientmap_pars_fragment:eh,lightmap_pars_fragment:nh,lights_lambert_fragment:ih,lights_lambert_pars_fragment:sh,lights_pars_begin:rh,lights_toon_fragment:ah,lights_toon_pars_fragment:lh,lights_phong_fragment:ch,lights_phong_pars_fragment:hh,lights_physical_fragment:fh,lights_physical_pars_fragment:uh,lights_fragment_begin:dh,lights_fragment_maps:ph,lights_fragment_end:mh,lightprobes_pars_fragment:gh,logdepthbuf_fragment:xh,logdepthbuf_pars_fragment:vh,logdepthbuf_pars_vertex:yh,logdepthbuf_vertex:_h,map_fragment:Mh,map_pars_fragment:bh,map_particle_fragment:Sh,map_particle_pars_fragment:wh,metalnessmap_fragment:Eh,metalnessmap_pars_fragment:Th,morphinstance_vertex:Ah,morphcolor_vertex:Rh,morphnormal_vertex:Ch,morphtarget_pars_vertex:Ph,morphtarget_vertex:Ih,normal_fragment_begin:Lh,normal_fragment_maps:Nh,normal_pars_fragment:Fh,normal_pars_vertex:Uh,normal_vertex:Dh,normalmap_pars_fragment:Oh,clearcoat_normal_fragment_begin:zh,clearcoat_normal_fragment_maps:Bh,clearcoat_pars_fragment:kh,iridescence_pars_fragment:Hh,opaque_fragment:Gh,packing:Vh,premultiplied_alpha_fragment:Wh,project_vertex:qh,dithering_fragment:Xh,dithering_pars_fragment:Yh,roughnessmap_fragment:Kh,roughnessmap_pars_fragment:Zh,shadowmap_pars_fragment:Jh,shadowmap_pars_vertex:$h,shadowmap_vertex:Qh,shadowmask_pars_fragment:jh,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:o0,tonemapping_pars_fragment:a0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:f0,uv_vertex:u0,worldpos_vertex:d0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:x0,cube_vert:v0,cube_frag:y0,depth_vert:_0,depth_frag:M0,distance_vert:b0,distance_frag:S0,equirect_vert:w0,equirect_frag:E0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:I0,meshmatcap_vert:L0,meshmatcap_frag:N0,meshnormal_vert:F0,meshnormal_frag:U0,meshphong_vert:D0,meshphong_frag:O0,meshphysical_vert:z0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:H0,points_vert:G0,points_frag:V0,shadow_vert:W0,shadow_frag:q0,sprite_vert:X0,sprite_frag:Y0},nt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},da={basic:{uniforms:oe([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:oe([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:oe([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:oe([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:oe([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new St(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:oe([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:oe([nt.points,nt.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:oe([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:oe([nt.common,nt.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:oe([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:oe([nt.sprite,nt.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:oe([nt.common,nt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:oe([nt.lights,nt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};da.physical={uniforms:oe([da.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var K0=new mt;K0.set(-1,0,0,0,1,0,0,0,1);var gg={[zr]:"LINEAR_TONE_MAPPING",[Br]:"REINHARD_TONE_MAPPING",[kr]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[Vr]:"AGX_TONE_MAPPING",[Wr]:"NEUTRAL_TONE_MAPPING",[Gr]:"CUSTOM_TONE_MAPPING"};var xg=new Float32Array(16),vg=new Float32Array(9),yg=new Float32Array(4);var _g={[zr]:"Linear",[Br]:"Reinhard",[kr]:"Cineon",[Hr]:"ACESFilmic",[Vr]:"AgX",[Wr]:"Neutral",[Gr]:"Custom"};var Mg={[Vo]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};var bg={[$o]:"ENVMAP_TYPE_CUBE",[Xr]:"ENVMAP_TYPE_CUBE",[Qo]:"ENVMAP_TYPE_CUBE_UV"};var Sg={[Xr]:"ENVMAP_MODE_REFRACTION"};var wg={[Or]:"ENVMAP_BLENDING_MULTIPLY",[Zo]:"ENVMAP_BLENDING_MIX",[Jo]:"ENVMAP_BLENDING_ADD"};var Z0=new mt;Z0.set(-1,0,0,0,1,0,0,0,1);var Eg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var se={uNight:{value:0},uT:{value:0},uLM:{value:null},uSH:{value:null},uB:{value:new Me},uSunD:{value:new L(0,1,0)},uSunC:{value:new St},uHaze:{value:new St},uWarm:{value:0},uFly:{value:0},uKey:{value:new Me(0,0,0,0)},uShow:{value:0},uHa:{value:new Me(0,0,0,-1)},uHb:{value:new Me(0,1,0,0)},uDet:{value:null},uShop:{value:null},uWall:{value:null},uWallN:{value:null},uSq:{value:Array.from({length:24},()=>new Me)},uSqN:{value:0}},ga="uniform vec4 uSq[24]; uniform float uSqN; float squash(vec2 p){ float k=0.; for(int i=0;i<24;i++){ if(float(i)>=uSqN) break; k=max(k,1.-smoothstep(uSq[i].z*.7,uSq[i].z,distance(p,uSq[i].xy))); } return k; }",eo=o=>()=>{o|=0,o=o+1831565813|0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Rs=(o,t=0,e=1)=>Math.min(e,Math.max(t,o));var xa=`uniform float uNight,uT; uniform vec4 uHa,uHb; uniform sampler2D uLM,uSH,uDet; uniform vec4 uB; varying vec3 vWp;
  vec3 cityGlow(vec3 p){ vec2 u=(p.xz-uB.xy)*uB.zw; vec2 e=step(vec2(0.),u)*step(u,vec2(1.)); vec3 c=texture2D(uLM,vec2(u.x,1.-u.y)).rgb; return c*c*2.2*e.x*e.y; }
  /* a low beam as on a real car: bright in the middle, cut off at the height of the lamps, a little higher on the right */
  float lamp1(float x,float y,float f){ float x2=x*x,cut=.004+.035*smoothstep(-.02,-.16,x); return smoothstep(cut+.018,cut-.030,y)*(1.5*exp(-x2*26.)*exp(-y*y*60.)+.62*exp(-x2*5.5)*exp(-y*y*9.)); }
  float headLight(vec3 p){ if(uHa.w<0.) return 0.; vec3 d=p-uHa.xyz; float f=dot(d.xz,uHb.xy); if(f<.02||f>62.) return 0.; float s=d.x*uHb.y-d.z*uHb.x,y=d.y/f; if(abs(s)>f*1.3+1.5) return 0.; return (uHb.z*lamp1((s-uHa.w)/f,y,f)+uHb.w*lamp1((s+uHa.w)/f,y,f))*smoothstep(0.,1.1,f)*smoothstep(62.,20.,f)/(1.+f*f*.0035); }
  const vec3 LAMP=vec3(1.,.93,.80);
  float contact(vec3 p){ vec2 u=(p.xz-uB.xy)*uB.zw; vec2 e=step(vec2(0.),u)*step(u,vec2(1.)); return mix(1.,texture2D(uSH,vec2(u.x,1.-u.y)).r,e.x*e.y); }`,J0=`
 vec4 wq=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
 #endif
 vWp=(modelMatrix*wq).xyz;`;function ae(o,t={}){let e="lit"+(t.key||"");return o.customProgramCacheKey=()=>e,t.name&&(o.name=t.name),o.onBeforeCompile=n=>{Object.assign(n.uniforms,se,t.uniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 vWp;`+(t.vh||"")).replace("#include <project_vertex>",(t.v||"")+J0+`
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+xa+(t.fh||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.color||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.rough||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.metal||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.normal||"")).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
`+(t.mirror||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.ground?"diffuseColor.rgb*=contact(vWp);":"")+` totalEmissiveRadiance+=diffuseColor.rgb*cityGlow(vWp)*uNight*${(t.glow??1).toFixed(2)}*exp(-max(vWp.y,0.)*.045);
 float hl=headLight(vWp); if(hl>.002){ ${t.ground?"":"vec3 hn=inverseTransformDirection(normal,viewMatrix); hl*=smoothstep(-.05,.45,dot(hn,normalize(vec3(-uHb.x,.12,-uHb.y))));"} totalEmissiveRadiance+=diffuseColor.rgb*LAMP*hl*${(t.beam||(t.ground?1:1.3)).toFixed(2)}; }
`+(t.emit||""))},o}var gt=class{constructor(t={}){this.p=[],this.n=[],this.u=[],this.c=[],this.x={},this.xs=t;for(let e in t)this.x[e]=[]}tri(t,e,n,i,s,r,l,a,c){this.p.push(...t,...e,...n),this.n.push(...i,...i,...i),this.u.push(...s,...r,...l);for(let h=0;h<3;h++){this.c.push(a[0],a[1],a[2]);for(let f in this.xs)this.x[f].push(...c[f])}}quad(t,e,n,i,s,r,l=[1,1,1],a){this.tri(t,e,n,s,r[0],r[1],r[2],l,a),this.tri(t,n,i,s,r[0],r[2],r[3],l,a)}geo(t,e=[1,1,1],n){t=t.index?t.toNonIndexed():t;let i=t.attributes.position,s=t.attributes.normal,r=t.attributes.uv;for(let l=0;l<i.count;l++){this.p.push(i.getX(l),i.getY(l),i.getZ(l)),this.n.push(s.getX(l),s.getY(l),s.getZ(l)),this.u.push(r?r.getX(l):0,r?r.getY(l):0),this.c.push(e[0],e[1],e[2]);for(let a in this.xs)this.x[a].push(...n[a])}return this}box(t,e,n,i,s,r,l=0,a,c){let h=new Bt(i,s,r);return l&&h.rotateY(l),h.translate(t,e+s/2,n),this.geo(h,a,c)}build(){let t=new Wt,e=(n,i)=>new Mt(n,i);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3));for(let n in this.xs)t.setAttribute(n,e(this.x[n],this.xs[n]));return t}};function Cs(o){let t=Object.keys(o.attributes);if(o.index||!o.attributes.position||t.some(c=>o.attributes[c].isInstancedBufferAttribute||o.attributes[c].isInterleavedBufferAttribute))return o;let e=o.attributes.position.count,n=o.attributes.position.array,i=t.map(c=>[o.attributes[c].array,o.attributes[c].itemSize]),s=new Uint32Array(e),r=new Uint32Array(e),l=0,a=(c,h)=>{for(let[f,u]of i)for(let d=0;d<u;d++)if(f[c*u+d]!==f[h*u+d])return!1;return!0};for(let c=0;c<e;c++){let h=-1;for(let f=l-1;f>=0&&f>=l-9;f--){let u=r[f];if(n[u*3]===n[c*3]&&n[u*3+1]===n[c*3+1]&&n[u*3+2]===n[c*3+2]&&a(u,c)){h=f;break}}h<0&&(r[l]=c,h=l++),s[c]=h}if(l>e*.9)return o;for(let c of t){let h=o.attributes[c],f=h.itemSize,u=h.array,d=new u.constructor(l*f);for(let x=0;x<l;x++)for(let v=0;v<f;v++)d[x*f+v]=u[r[x]*f+v];let p=new Yt(d,f,h.normalized);p.usage=h.usage,o.setAttribute(c,p)}return o.setIndex(new Yt(l<65536?new Uint16Array(s):s,1)),o}function mi(o,t=210){o=o.index?o.toNonIndexed():o;let e=o.attributes,n=e.position.array,i={};for(let s=0;s<e.position.count;s+=3){let r=s*3,l=Math.floor((n[r]+n[r+3]+n[r+6])/3/t)+","+Math.floor((n[r+2]+n[r+5]+n[r+8])/3/t);(i[l]||(i[l]=[])).push(s)}return Object.values(i).map(s=>{let r=new Wt;for(let l in e){let a=e[l].itemSize,c=e[l].array,h=new Float32Array(s.length*3*a);s.forEach((f,u)=>h.set(c.subarray(f*a,(f+3)*a),u*3*a)),r.setAttribute(l,new Yt(h,a))}return r.computeBoundingSphere(),r})}var pn=o=>{let t=0;for(let e=0,n=o.length/2;e<n;e++){let i=(e+1)%n;t+=o[e*2]*o[i*2+1]-o[i*2]*o[e*2+1]}return t/2};function $t(o,t,e){let n=(pn(o)>0?1:-1)*(t?-1:1),i=0;for(let s=0,r=o.length/2;s<r;s++){let l=(s+1)%r,a=o[s*2],c=o[s*2+1],h=o[l*2],f=o[l*2+1],u=Math.hypot(h-a,f-c);u<.02||(e(a,c,h,f,(f-c)/u*n,-(h-a)/u*n,u,i),i+=u)}}function nn(o,t){let e=o.length/2,n=pn(o)>0?1:-1,i=[];for(let s=0;s<e;s++){let r=(s+e-1)%e,l=(s+1)%e,a=o[s*2]-o[r*2],c=o[s*2+1]-o[r*2+1],h=o[l*2]-o[s*2],f=o[l*2+1]-o[s*2+1],u=Math.hypot(a,c)||1,d=Math.hypot(h,f)||1,p=c/u*n,x=-a/u*n,v=f/d*n,R=-h/d*n,_=p+v,y=x+R,M=Math.max(.45,_*p+y*x);i.push(o[s*2]+_/M*t,o[s*2+1]+y/M*t)}return i}var mn=(o,t,e=1)=>{let n=o.v.length/2,i=new Float32Array(n*3),s=new Float32Array(n*2),r=new Float32Array(n*3);for(let c=0;c<n;c++)i[c*3]=o.v[c*2],i[c*3+1]=t,i[c*3+2]=o.v[c*2+1],s[c*2]=o.v[c*2]*e,s[c*2+1]=-o.v[c*2+1]*e,r[c*3+1]=1;let l=o.i.slice();for(let c=0;c<l.length;c+=3){let h=l[c],f=l[c+1],u=l[c+2];(i[f*3]-i[h*3])*(i[u*3+2]-i[h*3+2])-(i[u*3]-i[h*3])*(i[f*3+2]-i[h*3+2])>0&&(l[c+1]=u,l[c+2]=f)}let a=new Wt;return a.setAttribute("position",new Yt(i,3)),a.setAttribute("normal",new Yt(r,3)),a.setAttribute("uv",new Yt(s,2)),a.setIndex(l),a};var va=[[-34.2,405,13.5],[-30.6,847.3,15],[29.6,-490,14]];var ya=[-122,-316],_a=[-76.72,-425.7],Ma=Math.PI/2,ba=Math.PI/2;var Sa=[45.55,1312.3],wa=[94.6,1347.3],Ea=Math.atan2(-.8771,.4803),Ta=0,no=[54,1333.1],Og=Math.atan2(-.78,.62);var Vg=Math.PI/2,Wg=Math.PI/2;var j0=[518.5,-1646.9],tf=[597.9,-1798.5],ef=Math.atan2(-.8903,-.4553),nf=Math.atan2(-.892,-.4519),sf=[-229.3,143.5],rf=Math.PI/2,of=[-33,-105.17],af=Math.atan2(.9796,.2012);var Aa=(o,t,e)=>{if(!(o>480&&o<620&&t<-1620&&t>-1830||o>-232&&o<-20&&t>-120&&t<160||o>-124&&o<-62&&t>-445&&t<-290||o>28&&o<166&&t>1240&&t<1362||o>-38&&o<70&&t>-886&&t<-798))return!1;if(o>-38&&o<70&&t>-886&&t<-798)return o>47&&t<-856&&t>-884||t<-799.5&&t>-810.5&&o<40||e!==1&&Math.hypot(o-42.6,t+836)<6.5;if(Math.hypot(o-no[0],t-no[1])<8||Math.hypot(o-47,t-1262)<11||o>41&&o<46&&t>1287&&t<1292||[79.1,108.6,123.9,140.2,154.3].some(n=>Math.abs(o-n)<2.2&&t>1340&&t<1350)||o>-124&&o<-112&&t>-332&&t<-300)return!0;for(let[n,i]of[[j0,ef],[tf,nf],[sf,rf],[of,af],[ya,Ma],[_a,ba],[Sa,Ea],[wa,Ta]]){let s=o-n[0],r=t-n[1],l=Math.cos(i),a=Math.sin(i),c=Math.abs(s*l-r*a),h=s*a+r*l;if(h>-1&&h<9.6&&c<(e===.25?10.4:2.4))return!0}return!1};var Ra=-3050,Ps=250,gi=[1232,1103,970,838,706,573,440,305,169,65,15,10,8,3.5,2.5,-1,4,4,3,3.5,6.5,8,9.5,9.5,11,15,20,22];var io={uRn:{value:null},uRd:{value:null},uRk:{value:0},uRday:{value:new L(1,1,1)},uAxT:{value:gi}},lf=`uniform float uAxT[${gi.length}]; varying vec4 vAx; varying float vOut;`,cf=`{ mat4 mq=modelMatrix;
#ifdef USE_INSTANCING
 mq=modelMatrix*instanceMatrix;
#endif
 vec3 o0=mq[3].xyz; float k0=clamp((o0.z+${-Ra}.)/${Ps}.,0.,${gi.length-1.001}); int i0=int(k0); float a0=uAxT[i0],b0=uAxT[i0+1]; vAx.x=mix(a0,b0,k0-float(i0)); vAx.y=(b0-a0)/${Ps}.; vAx.z=smoothstep(78.,44.,abs(o0.x-vAx.x))*step(-3040.,o0.z)*step(o0.z,3600.); vec2 hd=normalize(mq[2].xz+vec2(1e-5)); vAx.w=smoothstep(.2,.8,hd.y*hd.y); /* halls and garages stand far off the map and have lamps of their own */ vOut=step(abs(o0.x),5000.)*step(abs(o0.z),9000.); }`,Ca=`uniform sampler2D uRn,uRd; uniform float uRk; uniform vec3 uRday;
vec4 stRow(vec2 p,vec2 q,float y,float qy,float b){ float sd=q.x<0.?-1.:1.,d=min((30.-sd*clamp(p.x,-22.,22.))/max(abs(q.x),.02),150.),s=p.y+q.y*d,t=(y-1.2+qy*d)/30.; float fw=length(vec2(dFdx(s),dFdy(s))),l=clamp(max(b,log2(fw*.62+.001)),0.,6.); float v=sqrt(clamp((t+.1)/2.7,.0006,1.)); vec2 u=vec2((s+3040.)/6656.,(sd>0.?0.:.5)+clamp(v*.5,.008+.002*l*l,.492-.002*l*l)); vec4 c=vec4(0.); if(uNight>.01){ vec4 e=textureLod(uRn,u,l); c+=vec4(e.rgb*e.rgb*8.*uNight,e.a*uNight); } if(uNight<.99){ vec4 e=textureLod(uRd,u,l); c+=vec4(e.rgb*e.rgb*8.*uRday*(1.-uNight),e.a*(1.-uNight)); } return c*smoothstep(2.6,2.2,t); }
`,hf=`varying vec4 vAx; varying float vOut;
`+Ca+`vec4 street(vec3 p,vec3 Q,float b){ vec4 c=vec4(0.); /* straight down the street one side does not end where the other begins */ if(vAx.z>.01){ vec2 a=normalize(vec2(vAx.y,1.)); vec2 r=vec2(p.x-vAx.x,0.); vec2 q=vec2(Q.x*a.y-Q.z*a.x,Q.x*a.x+Q.z*a.y); float fx=smoothstep(0.,.16,abs(q.x)); c+=vAx.z*fx*stRow(vec2(r.x*a.y,p.z),q,p.y,Q.y,b); }
  if(vAx.z<.99){ vec4 e=vec4(0.); if(vAx.w>.01) e+=vAx.w*stRow(vec2(0.,mod(p.z,2400.)-600.),Q.xz,p.y,Q.y,b); if(vAx.w<.99) e+=(1.-vAx.w)*stRow(vec2(0.,mod(p.x,2400.)-600.),vec2(-Q.z,Q.x),p.y,Q.y,b); c+=e*.75*(1.-vAx.z); } return c; }`,Pa=`uniform float uAxT[${gi.length}];
`+Ca+`vec3 axis(vec3 p){ float k=clamp((p.z+${-Ra}.)/${Ps}.,0.,${gi.length-1.001}); int i=int(k); float a=uAxT[i],b=uAxT[i+1]; float x=mix(a,b,k-float(i)); return vec3(x,(b-a)/${Ps}.,smoothstep(44.,27.,abs(p.x-x))*step(-3040.,p.z)*step(p.z,3600.)); }
vec2 along(vec3 ax,vec2 q){ vec2 a=normalize(vec2(ax.y,1.)); return vec2(q.x*a.y-q.y*a.x,q.x*a.x+q.y*a.y); }`;var Is="float hh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }",ff=o=>{for(let t in o)o[t].name=t;return o};function Ia(o){let t=e=>new Re(e);return ff({road:ae(t({map:o.road,normalMap:o.road_n,roughness:.9}),{key:"road",ground:1,glow:2.1,beam:2.4,uniforms:io,fh:`
uniform vec3 uHaze;
#define TAPS `+(o.few?2:4)+`
`+Pa+Is,color:`float n1=vn(vWp.xz*.05),n2=vn(vWp.xz*.6),n3=vn(vWp.zx*.017+7.); float dc=distance(cameraPosition,vWp),ck=1.; if(dc<140.) ck=mix(texture2D(uDet,vWp.zx*.083).b,1.,smoothstep(90.,140.,dc)); float ck2=texture2D(uDet,vWp.xz*.37+.3).b; float crk=smoothstep(.40,.16,ck)*smoothstep(.40,.62,n3+n1*.35);
 vec2 pc=floor(vWp.xz/vec2(5.,9.)),pf=abs(fract(vWp.xz/vec2(5.,9.))-.5); float pr=hh(pc+3.),pin=step(.955,pr)*step(max(pf.x/(.28+.2*hh(pc)),pf.y/(.22+.25*hh(pc+9.))),1.),ped=step(.955,pr)*smoothstep(.06,.0,abs(max(pf.x/(.28+.2*hh(pc)),pf.y/(.22+.25*hh(pc+9.)))-1.));
 diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.333))),diffuseColor.rgb,.4)*vec3(2.02,1.97,1.90)*(.66+.42*n1+.16*n2)*(.82+.36*ck2); diffuseColor.rgb*=1.-.62*crk; diffuseColor.rgb*=1.-.30*pin; diffuseColor.rgb*=1.-.45*ped; float wt=smoothstep(.25,.85,n1*.7+n2*.35)*(.55+.45*vn(vWp.xz*vec2(3.1,.7))),fl0=smoothstep(.60,.70,vn(vWp.zx*vec2(.045,.16)+3.)*.72+n2*.30+.10*crk); diffuseColor.rgb*=1.-uNight*(.20*wt+.45*fl0);`,rough:"roughnessFactor*=mix(1.,.5,smoothstep(.1,.95,n1*.7+n2*.4)*(.35+.65*uNight)); roughnessFactor=mix(roughnessFactor,.45,crk*.7+pin*.25);",emit:`if(uNight>.02){ vec3 vd=normalize(cameraPosition-vWp); float cv=clamp(vd.y,0.,1.),gz=pow(1.-cv,3.2),F=.025+.975*pow(1.-cv,5.); float fl=fl0*uNight; vec3 ax=axis(vWp); ax.z*=step(.5,uRk); vec3 st=vec3(0.); if(ax.z<.99||cv>.0) for(int i=1;i<4;i++) st+=cityGlow(vWp-vec3(vd.x,0.,vd.z)*float(i)*8.5); totalEmissiveRadiance+=st*.27*gz*uNight*(.10+.95*max(wt,fl))*mix(1.,.45,ax.z);
 if(ax.z>.01){ vec3 Nw=inverseTransformDirection(normal,viewMatrix); vec3 N=normalize(vec3(Nw.x*mix(.16,.02,fl),1.,Nw.z*mix(.16,.02,fl))),Q=reflect(-vd,N); Q.y=max(Q.y,.004); vec2 q=along(ax,Q.xz),r=vec2((vWp.x-ax.x),vWp.z); float b=mix(2.3,.2,fl),sp=mix(.55,.05,fl); vec3 m=vec3(0.); float a=0.; for(int i=0;i<TAPS;i++){ float k=(float(i)+.5)/float(TAPS); vec4 c=stRow(r,q,1.2,Q.y*(1.+sp*(k-.3)*2.)+sp*.10*k,b); m+=c.rgb*(1.+3.2*max(c.r,max(c.g,c.b))); a+=c.a; } m=min(m/float(TAPS),vec3(5.)); a/=float(TAPS); m+=uHaze*(1.-a)*.25; totalEmissiveRadiance+=m*F*ax.z*uNight*mix(.22+.75*wt,1.15,fl); } }`}),walk:ae(t({map:o.pave,normalMap:o.pave_n,normalScale:new ct(.8,.8),roughness:.78}),{key:"walk",ground:1,glow:1.25,fh:Is,color:"float n1=vn(vWp.xz*.09),n2=vn(vWp.xz*.9); vec2 bg=abs(fract(vWp.xz/vec2(7.2,7.2))-.5); float ln=smoothstep(.445,.450,max(bg.x,bg.y)); vec3 gr=vec3(.30,.235,.20)*(.35+1.3*texture2D(uDet,vWp.xz*.42).g); vec3 pv=diffuseColor.rgb*vec3(2.55,2.32,2.02); diffuseColor.rgb=mix(pv,gr*1.25,ln)*(.80+.26*n1+.12*n2); float gum=smoothstep(.80,.86,vn(vWp.xz*9.))*.13; diffuseColor.rgb*=1.-gum;",rough:"roughnessFactor=mix(roughnessFactor*(.85+.25*n2),.38,ln*.8);",normal:"normal=normalize(mix(normal,nonPerturbedNormal,ln));"}),beds:ae(t({map:o.soil,normalMap:o.soil_n,roughness:1}),{key:"beds",ground:1,uniforms:{uGr:{value:o.grass}},fh:"uniform sampler2D uGr;"+Is,color:"float n1=vn(vWp.xz*.13),n2=vn(vWp.xz*1.9),n3=vn(vWp.xz*9.); float gr=smoothstep(.36,.52,n1+.12*n2)*step(-4500.,vWp.z); vec3 gt=texture2D(uGr,vWp.xz*.31).rgb; float gl=dot(gt,vec3(.35,.5,.15)); vec3 gs=mix(vec3(.10,.19,.035),vec3(.24,.32,.09),n2*.5+n1*.3)*(.25+3.*gl); diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.35,.92,.76),gs,gr);"}),stone:ae(t({color:15130575,roughness:.62,vertexColors:!1}),{key:"stone",glow:1.5,color:"diffuseColor.rgb*=.80+.40*texture2D(uDet,vec2(vWp.x+vWp.z,vWp.y)*.5).r;"}),conc:ae(t({color:12169894,roughness:.85,vertexColors:!0}),{key:"conc",fh:"uniform mediump sampler2DArray uWall;",color:"vec3 gn=abs(normalize(cross(dFdx(vWp),dFdy(vWp)))); vec2 cu=gn.y>.6?vWp.xz:gn.x>gn.z?vWp.zy:vWp.xy; diffuseColor.rgb*=texture(uWall,vec3(cu*.36,gn.y>.6?0.:4.)).rgb*2.5;"}),metal:ae(t({color:16777215,roughness:.42,metalness:.65,vertexColors:!0}),{key:"metal"}),hedge:ae(t({map:o.hedge,vertexColors:!0,roughness:.95}),{key:"hedge",glow:1.5,vh:ga,v:"if(uSqN>.5&&transformed.y>.32) transformed.y=mix(transformed.y,.37+.06*fract(transformed.x*3.1+transformed.z*5.3),squash(transformed.xz));"}),dark:ae(t({color:2829617,roughness:.5,metalness:.5}),{key:"dark"}),glow:new Ie({vertexColors:!0}),glass:new Re({color:11125964,roughness:.08,metalness:.3,transparent:!0,opacity:.28,side:dn,depthWrite:!1})})}function xi(o=.35,t=3){let e=new Ie({vertexColors:!0});return e.name="gl"+o+"_"+t,e.customProgramCacheKey=()=>"gl"+o+t,e.onBeforeCompile=n=>{n.uniforms.uNight=se.uNight,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=mix(${o.toFixed(2)},${t.toFixed(2)},uNight);`)},e}function La(o,t,e,n,i,s){var At;let r=(F,W,K=1,$=0)=>{let J=new he(F,W);return J.receiveShadow=!!K,J.castShadow=!!$,J.matrixAutoUpdate=!1,o.add(J),J},l=t.HB,a=s?380:210,c=(F,W,K,$)=>{let[J,Y,et,Q]=t.b,it=(at,lt,dt)=>Math.abs(at-dt)<.06&&Math.abs(lt-dt)<.06;return it(F,K,J)||it(F,K,et)||it(W,$,Y)||it(W,$,Q)};for(let F of[r(mn(t.road,0,.16),e.road),r(mn(t.walk,.15,.3),e.walk),r(mn(t.beds,.34,.3),e.beds)])F.renderOrder=60;let h=new gt,f=(F,W,K,$,J)=>$t(F,!1,(Y,et,Q,it,at,lt,dt,Pt)=>{if(c(Y,et,Q,it))return;let Ft=J?-1:1,Qt=(Q-Y)*lt-(it-et)*at>0!=!!J,Vt=[Y,W,et],jt=[Q,W,it],qt=[Q,K,it],le=[Y,K,et],Se=[[Pt,0],[Pt+dt,0],[Pt+dt,K-W],[Pt,K-W]];Qt?h.quad(Vt,jt,qt,le,[at*Ft,0,lt*Ft],Se,$):h.quad(jt,Vt,le,qt,[at*Ft,0,lt*Ft],Se,$)});t.curb.forEach(F=>{f(F,-.02,.15,[1,.98,.94],1),f(F,-.02,.15,[1,.98,.94])});let u=(F,W,K,$,J)=>{let Y=nn(F,$);f(Y,W,K,J),f(F,W,K,J,1);let et=F.length/2;for(let Q=0;Q<et;Q++){let it=(Q+1)%et;if(c(F[Q*2],F[Q*2+1],F[it*2],F[it*2+1]))continue;let at=[F[Q*2],K,F[Q*2+1]],lt=[F[it*2],K,F[it*2+1]],dt=[Y[it*2],K,Y[it*2+1]],Pt=[Y[Q*2],K,Y[Q*2+1]],Ft=[[0,0],[0,0],[0,0],[0,0]];(lt[0]-at[0])*(dt[2]-at[2])-(dt[0]-at[0])*(lt[2]-at[2])<0?h.quad(at,lt,dt,Pt,[0,1,0],Ft,J):h.quad(Pt,dt,lt,at,[0,1,0],Ft,J)}};t.bedr.forEach(F=>u(F,0,.44,.2,[.92,.86,.76])),t.pools.forEach(F=>u(F.r,0,.62,.45,[1.12,1.06,.95]));let d=new gt;{let F=new Set;for(let Y=0;Y<t.boll.length;Y+=2)for(let et=-2;et<3;et++)for(let Q=-2;Q<3;Q++)F.add(Math.round(t.boll[Y]/16)+et+","+(Math.round(t.boll[Y+1]/16)+Q));let W=s?77:5,K=i?0:2200,$=()=>(W=W*16807%2147483647)/2147483647,J=Y=>{let et=Math.floor(Y),Q=Y-et,it=lt=>Math.abs(Math.sin(lt*127.1)*43758.5453)%1,at=Q*Q*(3-2*Q);return it(et)+(it(et+1)-it(et))*at};t.bedr.forEach((Y,et)=>{let Q=nn(Y,-.85),it=Q.length/2,at=pn(Y)>0?1:-1,lt=0;for(let dt=0;dt<it&&K>0;dt++){let Pt=(dt+1)%it,Ft=Q[dt*2],Qt=Q[dt*2+1],Vt=Q[Pt*2]-Ft,jt=Q[Pt*2+1]-Qt,qt=Math.hypot(Vt,jt),le=Vt/qt,Se=jt/qt,zs=Y[Pt*2]-Y[dt*2],ja=Y[Pt*2+1]-Y[dt*2+1];if(qt<.5||zs*Vt+ja*jt<=0){lt+=qt||0;continue}let co=Se*at,ho=-le*at,Bs=Math.max(1,Math.round(qt/2.4));for(let Ei=0;Ei<Bs;Ei++){let Vn=qt*Ei/Bs,Wn=qt*(Ei+1)/Bs,fo=lt+(Vn+Wn)/2,tl=Math.floor(fo/22),Ti=J(tl*3.7+et*11.3),el=J(fo/11+et*5.1),Ai=Ft+le*(Vn+Wn)/2,ks=Qt+Se*(Vn+Wn)/2;if(el<.4||c(Y[dt*2],Y[dt*2+1],Y[Pt*2],Y[Pt*2+1])||Math.abs(ks-52.8)<6&&Ai>26&&Ai<50||Aa(Ai,ks,1)||!F.has(Math.round(Ai/16)+","+Math.round(ks/16)))continue;K--;let xn=.68+Ti*.4,vn=.85+$()*.2,We=(Lt,te,re)=>{let Ce=Lt?Wn:Vn;return[Ft+le*Ce+co*te,re,Qt+Se*Ce+ho*te]},uo=(lt+Vn)/1.9,po=(lt+Wn)/1.9,mo=(Lt,te,re,Ce,we,qn,Gs)=>{let go=(te[1]-Lt[1])*(re[2]-Lt[2])-(te[2]-Lt[2])*(re[1]-Lt[1]),yn=(te[2]-Lt[2])*(re[0]-Lt[0])-(te[0]-Lt[0])*(re[2]-Lt[2]),on=(te[0]-Lt[0])*(re[1]-Lt[1])-(te[1]-Lt[1])*(re[0]-Lt[0]);go*we[0]+yn*we[1]+on*we[2]>0?d.quad(Lt,te,re,Ce,we,qn,Gs):d.quad(Ce,re,te,Lt,we,qn.slice().reverse(),Gs)},Hs=(Lt,te)=>{for(let re=0;re<Lt.length-1;re++){let[Ce,we,qn,Gs=0,go=1]=Lt[re],[yn,on,xo,Uf=0,Df=1]=Lt[re+1],Vs=Math.hypot(yn-Ce,on-we)||1,nl=[-(on-we)/Vs*co,(yn-Ce)/Vs+.25,-(on-we)/Vs*ho];mo(We(0,Ce,we),We(1,Ce,we),We(1,yn,on),We(0,yn,on),nl,[[uo,1-qn],[po,1-qn],[po,1-xo],[uo,1-xo]],te)}};if(Ti<.72){Hs([[-.44,.3,0],[-.47,xn-.12,.17],[-.33,xn,.2],[.33,xn,.33],[.47,xn-.12,.36],[.44,.3,.49]],[vn,vn*1.05,vn*.9]);for(let[Lt,te]of[[0,-1],[1,1]])mo(We(Lt,-.45,.3),We(Lt,.45,.3),We(Lt,.38,xn-.03),We(Lt,-.38,xn-.03),[le*te,.2,Se*te],[[0,.95],[.45,.95],[.45,.6],[0,.6]],[vn,vn,vn*.9])}Ti<.36?Hs([[.42,.32,.52],[.46,.55,.64],[.66,.58,.84],[.8,.34,.98]],[1.15,1.1,1.1]):Ti>.72&&Hs([[-.6,.33,.52],[-.45,.56,.62],[.1,.64,.8],[.6,.54,.9],[.76,.33,.98]],[1.15,1.1,1.1])}lt+=qt}})}if(d.p.length)for(let F of mi(d.build(),420))r(F,e.hedge,1,0);let p=new gt,x=t.mark;for(let F=0;F<x.length;F+=6){let[W,K,$,J,Y,et]=x.slice(F,F+6),Q=Math.hypot($,J)||1,it=-J/Q*Y,at=$/Q*Y,lt=.012,dt=et?[.86,.6,.12]:[.82,.81,.78];p.quad([W-$-it,lt,K-J-at],[W-$+it,lt,K-J+at],[W+$+it,lt,K+J+at],[W+$-it,lt,K+J-at],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],dt)}let v=ae(new Re({vertexColors:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),{key:"paint",name:"paint",ground:1,glow:1.3,fh:Is,color:"float w1=texture2D(uDet,vWp.xz*.33).b,w2=vn(vWp.xz*.35); if(w1<.20+.16*w2) discard; diffuseColor.rgb*=.70+.22*w2+.25*w1;"});r(p.build(),v).renderOrder=61,r(mn(t.deck,l,.3),e.walk);let R=mn(t.deck,l-.62,.3),_=R.index.array;for(let F=0;F<_.length;F+=3){let W=_[F];_[F]=_[F+1],_[F+1]=W}let y=R.attributes.normal.array;for(let F=1;F<y.length;F+=3)y[F]=-1;R.setAttribute("color",new Mt(new Float32Array(y.length).fill(.75),3)),r(R,e.conc,1,1),t.deckr.forEach(F=>{f(F,l-.62,l+.02,[.95,.92,.88]),f(F,l-.62,l+.02,[.95,.92,.88],1)});let M=new gt,U=new gt,P=new gt,T=(F,W,K,$,J,Y)=>{let et=K[0]-W[0],Q=K[1]-W[1],it=K[2]-W[2],at=Math.hypot(et,Q,it),lt=new Bt($,J,at),dt=new It().lookAt(new L(...K),new L(...W),new L(0,1,0));lt.applyMatrix4(dt).translate((W[0]+K[0])/2,(W[1]+K[1])/2,(W[2]+K[2])/2),F.geo(lt,Y)},C=(F,W,K)=>{let $=-(W[2]-F[2]),J=W[0]-F[0],Y=Math.hypot($,J)||1;U.quad(F,W,[W[0],W[1]+K,W[2]],[F[0],F[1]+K,F[2]],[$/Y,0,J/Y],[[0,0],[1,0],[1,1],[0,1]])},A=[.72,.74,.77];t.rail.forEach(F=>{for(let W=0;W+3<F.length;W+=2){let K=[F[W],l,F[W+1]],$=[F[W+2],l,F[W+3]],J=Math.hypot($[0]-K[0],$[2]-K[2]);if(J<.1)continue;let Y=(Q,it)=>[Q[0],Q[1]+it,Q[2]];T(M,Y(K,1.22),Y($,1.22),.07,.07,A),C(Y(K,.1),Y($,.1),1.05),T(P,Y(K,-.32),Y($,-.32),.62,.1,[1,.42,.75]);let et=Math.ceil(J/2.2);for(let Q=0;Q<=et;Q++)M.box(K[0]+($[0]-K[0])*Q/et,l,K[2]+($[2]-K[2])*Q/et,.05,1.2,.05,0,A)}}),t.stairs.forEach(([F,W,K,$,J,Y,et,Q])=>{K>Y&&([F,W,K,$,J,Y]=[$,J,Y,F,W,K]);let it=Math.hypot($-F,J-W),at=Math.atan2($-F,J-W),lt=Math.round((Y-.15)/.178),dt=Math.cos(at),Pt=-Math.sin(at),Ft=Q?[.45,.47,.5]:[.94,.9,.84];for(let Qt=0;Qt<lt;Qt++){let Vt=(Qt+.5)/lt,jt=.15+(Y-.15)*(Qt+1)/lt;h.box(F+($-F)*Vt,jt-.5,W+(J-W)*Vt,et*2,.5,it/lt+.02,at,Ft),Q||h.box(F+($-F)*(Vt-.47/lt),jt-.03,W+(J-W)*(Vt-.47/lt),et*2,.034,.05,at,[.4,.38,.36])}for(let Qt of[-1,1]){let Vt=Qt*(et+.05),jt=[F+dt*Vt,.15,W+Pt*Vt],qt=[$+dt*Vt,Y,J+Pt*Vt],le=(Se,zs)=>[Se[0],Se[1]+zs,Se[2]];T(M,le(jt,1),le(qt,1),.1,.09,Q?[.08,.08,.09]:A),C(le(jt,.05),le(qt,.05),.9),Q&&T(P,le(jt,.12),le(qt,.12),.06,.06,[.5,.75,1])}}),t.piers.forEach(([F,W])=>{h.geo(new ft(.62,.62,l-.6,16).translate(F,(l-.6)/2,W),[.92,.88,.82]),h.box(F,l-1.3,W,2.4,.7,2.4,0,[.92,.88,.82])}),t.lifts.forEach(([F,W])=>{for(let[$,J]of[[-1,-1],[1,-1],[1,1],[-1,1]])M.box(F+$*1.2,0,W+J*1.2,.16,l+3.6,.16,0,A);M.box(F,l+3.5,W,2.8,.3,2.8,0,A),M.box(F,.15,W,2.2,.12,2.2,0,[.3,.3,.32]);let K=[[-1.2,-1.2],[1.2,-1.2],[1.2,1.2],[-1.2,1.2]];for(let $=0;$<4;$++){let J=K[$],Y=K[($+1)%4];C([F+J[0],2.9,W+J[1]],[F+Y[0],2.9,W+Y[1]],l-2.9)}P.box(F,l+3.42,W,1.6,.06,1.6,0,[1,.9,.7])});let k=-.95;f(t.laker,k-.6,.15,[.86,.8,.7],1),f(t.laker,k-.6,.15,[.86,.8,.7]);let g=nn(t.laker,.32),m=new gt;{let F=g.length/2,W=0;for(let K=0;K<F;K++){let $=(K+1)%F,J=[g[K*2],.15,g[K*2+1]],Y=[g[$*2],.15,g[$*2+1]],et=Math.hypot(Y[0]-J[0],Y[2]-J[2]);if(et<.05)continue;let Q=(lt,dt)=>[lt[0],lt[1]+dt,lt[2]];T(h,Q(J,.98),Q(Y,.98),.3,.13,[1.16,1.1,1]),T(h,Q(J,.08),Q(Y,.08),.34,.18,[1.16,1.1,1]);let it=[-(Y[2]-J[2])/et,0,(Y[0]-J[0])/et];m.quad(Q(J,.16),Q(Y,.16),Q(Y,.92),Q(J,.92),it,[[W,0],[W+et,0],[W+et,1],[W,1]],[1,1,1]);let at=Math.floor((W+et)/3.2)-Math.floor(W/3.2);for(let lt=1;lt<=at;lt++){let dt=((Math.floor(W/3.2)+lt)*3.2-W)/et;h.box(J[0]+(Y[0]-J[0])*dt,.1,J[2]+(Y[2]-J[2])*dt,.42,1.12,.42,Math.atan2(it[0],it[2]),[1.16,1.1,1])}W+=et}}let w=ae(new Re({color:14866886,roughness:.7,side:dn,alphaTest:.5}),{key:"balu",name:"balu",vh:"varying vec2 vU2;",v:"vU2=uv;",fh:"varying vec2 vU2;",color:"float bx=abs(fract(vU2.x*3.2)-.5), by=vU2.y; float pr=.13+.17*smoothstep(.02,.32,by)*(1.-smoothstep(.34,.72,by))+.10*((1.-smoothstep(.04,.10,by))+smoothstep(.90,.96,by)); diffuseColor.a=step(bx,pr); diffuseColor.rgb*=.55+.55*sqrt(max(0.,1.-pow(bx/pr,2.)));"});r(m.build(),w);let b=[...mi(h.build(),a).map(F=>r(F,e.conc,1,1)),...mi(M.build(),a).map(F=>r(F,e.metal,1,1))];b.forEach(F=>{F.userData.small=1});let I=r(U.build(),e.glass,0);I.renderOrder=4,r(P.build(),xi(.4,2.1),0);let S=[],V=[],D=(F,W)=>(F.userData.kd=W,S.push(F),F),z=(F,W,K,$,J=1)=>{let Y=new Le(F,W,K),et=new It;for(let Q=0;Q<K;Q++)$(et,Q),Y.setMatrixAt(Q,et);return Y.castShadow=!!J,Y.receiveShadow=!0,Y.matrixAutoUpdate=!1,K&&(Y.computeBoundingSphere(),o.add(Y)),Y},N=new gt;{let F=[.035,.05,.045],W=[1.1,1.1,1.08];for(let[K,$,J]of[[0,.62,F],[.62,.7,W],[.7,.76,F],[.76,.84,W],[.84,.95,F]])for(let Y=0;Y<6;Y++){let et=Y*1.0472,Q=et+1.0472,it=(at,lt)=>[Math.cos(at)*.105,lt,Math.sin(at)*.105];N.quad(it(Q,K),it(et,K),it(et,$),it(Q,$),[Math.cos(et+.52),0,Math.sin(et+.52)],[[0,0],[1,0],[1,1],[0,1]],J)}for(let K=0;K<6;K++){let $=K*1.0472,J=$+1.0472;N.tri([0,1,0],[Math.cos(J)*.105,.95,Math.sin(J)*.105],[Math.cos($)*.105,.95,Math.sin($)*.105],[0,1,0],[0,0],[0,0],[0,0],[.5,.5,.5])}}let H=N.build(),E={};for(let F=0;F<t.boll.length;F+=2)(E[At=Math.floor(t.boll[F]/400)+","+Math.floor(t.boll[F+1]/130)]||(E[At]=[])).push(t.boll[F],t.boll[F+1]);let G=Object.values(E).map(F=>{let W=z(H,e.metal,F.length/2,(K,$)=>K.makeTranslation(F[$*2],.15,F[$*2+1]),0);return W.userData.small=1,W.userData.kd="boll",S.push(W),b.push(W),W}),O=[],B=[];for(let F=0;F<t.lamps.length;F+=5)(t.lamps[F+4]?B:O).push(t.lamps.slice(F,F+5));let q=new gt,X=new gt;q.geo(new ft(.09,.15,9,8).translate(0,4.5,0),[.3,.3,.32]),q.geo(new ft(.22,.3,.7,8).translate(0,.35,0),[.3,.3,.32]),q.box(0,8.92,1.3,.1,.1,2.6,0,[.3,.3,.32]),q.box(0,8.8,2.7,.34,.14,.9,0,[.3,.3,.32]),X.box(0,8.76,2.7,.26,.05,.74,0,[1,.82,.6]);let Z=F=>(W,K)=>{let $=F[K];W.makeRotationY(Math.atan2($[2],$[3])).setPosition($[0],.15,$[1])},j=xi(.3,5);D(z(q.build(),e.metal,O.length,Z(O)),"lamp0"),D(z(X.build(),j,O.length,Z(O),0),"lamp0h");let tt=new gt,st=new gt;tt.geo(new Kt([[.2,0],[.2,.2],[.1,.35],[.07,.7],[.055,2.9],[.12,3],[.03,3.05]].map(F=>new ct(...F)),10),[.16,.2,.18]),st.geo(new wt(.2,12,9).translate(0,3.22,0),[1,.86,.66]),D(z(tt.build(),e.metal,B.length,Z(B)),"lamp1"),D(z(st.build(),xi(.75,3.4),B.length,Z(B),0),"lamp1h");let ot=new gt,rt=[];t.seg.forEach(F=>{if(!F.s||F.L<2)return;let W=F.p.length,K=F.p[W-2],$=F.p[W-1],J=K-F.p[W-4],Y=$-F.p[W-3],et=Math.hypot(J,Y),Q=J/et,it=Y/et,at=-it,lt=Q,dt=F.L*1.7+1.6;if(K<t.b[0]+5||K>t.b[2]-5||$<t.b[1]+5||$>t.b[3]-5)return;let Pt=K+Q*1.5,Ft=$+it*1.5;V.push([Pt+at*dt,Ft+lt*dt]),ot.geo(new ft(.11,.17,6.6,8).translate(Pt+at*dt,3.3,Ft+lt*dt),[.42,.43,.45]),T(ot,[Pt+at*dt,6.3,Ft+lt*dt],[Pt-at*dt*.25,6.6,Ft-lt*dt*.25],.13,.13,[.42,.43,.45]);for(let Qt of[.6,.15,-.2]){let Vt=Pt+at*dt*Qt,jt=Ft+lt*dt*Qt,qt=Math.atan2(-Q,-it);ot.box(Vt,5.35,jt,.42,1.18,.24,qt,[.1,.1,.1]),rt.push([Vt-Q*.14,5.94,jt-it*.14,qt,F.s])}});for(let F of mi(ot.build(),a))b.push(r(F,e.metal,1,1)),b[b.length-1].userData.small=1;let ut=new Ie({toneMapped:!0}),ht=new Ht(.15,12),pt=new St,xt=new It,_t=[];ut.name="signal";let Tt=-1,Ot=F=>{let W=new Le(ht,ut,Math.max(1,F.length*3));W.count=F.length*3,F.forEach(($,J)=>{for(let Y=0;Y<3;Y++)xt.makeRotationY($[3]).setPosition($[0],$[1]+(1-Y)*.36,$[2]),W.setMatrixAt(J*3+Y,xt),W.setColorAt(J*3+Y,pt.setRGB(.02,.02,.02))}),W.frustumCulled=!1,o.add(W);let K={m:W,heads:F};return _t.push(K),Tt=-1,K};s||Ot(rt);let ue=new Re({color:2795448,roughness:.06,metalness:.1,normalMap:n.rip,normalScale:new ct(.35,.35)}),Ct=[];t.pools.forEach(F=>Ct.push(mn(F.t,.46,.2)));{let F=new gt;Ct.forEach(W=>F.geo(W)),F.p.length&&r(F.build(),ae(ue,{key:"pool",name:"pool",emit:"totalEmissiveRadiance+=vec3(.05,.42,.5)*uNight*.8;"}),1)}return{LY:k,bol:G,small:b,heads:rt,hard:S,masts:V,addHeads:Ot,dropHeads(F){_t.splice(_t.indexOf(F),1)},signal(F){let W=F%60;return[0,W<30?2:W<33.5?1:0,W>35&&W<56?2:W>=56&&W<59?1:0]},lights(F){let W=this.signal(F),K=W[1]*3+W[2];if(K===Tt)return;Tt=K;let $=[[3.6,.12,.06],[3.4,1.7,.1],[.15,3.2,.9]];_t.forEach(({m:J,heads:Y})=>{Y.forEach((et,Q)=>{let it=W[et[4]];for(let at=0;at<3;at++){let lt=at===0&&it===0||at===1&&it===1||at===2&&it===2;J.setColorAt(Q*3+at,lt?pt.setRGB(...$[at]):pt.setRGB(.03,.03,.03))}}),Y.length&&(J.instanceColor.needsUpdate=!0)})}}}var so=o=>new St(o),Gn={lago:[14928029,5919560,[3.7,3.3,.5,.56],[0,.42,.55,1],16761963],lagopod:[14467482,5982778,[5.2,5.6,.5,.6],[2,.8,.3,1],16759134],lumiere:[14207406,5200486,[3.6,3.2,.46,.6],[0,.45,.6,1],10470399],lumpod:[13482907,4866360,[4.4,5,.52,.66],[2,.85,.35,1],16764538],imperator:[15394523,6256264,[4,3.3,.58,.58],[0,.44,.5,1],13623551],imppod:[15525850,5919044,[6,6.2,.44,.62],[2,.7,.3,1],16767392],nova:[3095112,4086390,[3.3,3.4,.86,.8],[1,.4,.8,0],10189823],novapod:[3553860,4018280,[4.2,5,.9,.86],[1,.7,.8,0],11562239],rosada:[14268070,6968672,[3.6,3.1,.7,.5],[0,.4,1.2,0],16731533],rospod:[13933198,5913156,[4.6,5.2,.6,.6],[2,.8,1.4,0],16727430],spur:[12167315,5917244,[3.7,3.1,.62,.52],[0,.4,.9,0],16743226],spurpod:[11047292,4864560,[5,5.4,.55,.62],[2,.8,1.1,0],16747068],star:[9076854,5595242,[3.6,3.15,.72,.6],[0,.42,1.1,0],16727916],starpod:[8220520,4339002,[5,5.2,.7,.7],[2,.85,1.4,0],16731002],glass:[4280412,4679807,[1.7,3.6,.93,.84],[1,.38,.4,0],13624575],metal:[11120308,5530479,[5,6,.9,.8],[1,.75,.3,0],15266047],guitar:[10466502,1863604,[2.4,3.5,.985,.9],[1,.3,.2,0],4172031],velvet:[7035747,4867156,[3.6,3.4,.6,.66],[0,.55,1.2,1],14121983],loop:[13225425,5070964,[3.6,3.1,.66,.56],[0,.42,1.1,0],5093631],shop:[12033926,4997176,[4.2,4.6,.72,.68],[2,.9,.9,0],16755021],plain:[11904656,5130820,[4.4,4.2,.5,.5],[2,.6,.2,0],16761466],park:[10721933,1381914,[8,3.1,.94,.42],[3,.6,0,0],16777215],redwall:[12587528,14162960,[2.6,3.5,.97,.94],[1,.12,0,0],16724e3],verde:[14672092,4870228,[3.6,3.1,.46,.5],[0,.36,.3,0],16769712],awning:[16777215,16777215,[4,4,.5,.5],[0,.4,0,.4],16777215],aria:[11844290,2896701,[4.2,3.4,1.02,.66],[1,.3,.1,0],16054527],veer:[4869198,14721052,[1.5,3.4,.94,.88],[1,.22,.2,.3],16765562],floodb:[16777215,16777215,[4,4,.5,.5],[0,.1,0,0],16767400],flood:[16777215,16777215,[4,4,.5,.5],[0,.1,0,0],16773336],castle:[15328990,3948616,[3.9,3.05,.34,.5],[0,.4,.2,0],16761466],bronze:[4995110,10251324,[1.9,3.6,.96,.8],[1,.21,.25,0],16752720],emerald:[1206606,471852,[7,2.97,1.02,.6],[1,.16,.6,0],1638250],azure:[15002094,2060208,[7,3.1,1.02,.68],[1,.3,.6,0],4172031],ivory:[14273716,2762272,[5.6,5,.018,.94],[0,.12,.3,0],16767392],nygreen:[2054736,2059870,[2.2,3.4,.94,.8],[1,.35,.5,0],3800986],ruby:[9198160,7233630,[1.9,3.5,.96,.82],[1,.3,.3,0],16730684],stripe:[15789030,5914672,[9,3.2,1.02,.46],[1,.35,.5,0],16744400],venezia:[14271392,4867648,[3.6,3.2,.44,.62],[0,.45,.5,1],16765066],nypale:[14077380,4079688,[2.6,3.5,.5,.74],[0,.13,.4,0],16769712],nywhite:[15657696,3356220,[3.2,3.4,.5,.5],[0,.13,.4,0],16777215],nypink:[12879476,4866120,[5,3.4,.86,.42],[0,.13,.3,0],16751994],nypurple:[12098154,5119036,[2.4,3.4,.86,.84],[1,.13,.4,0],13660415],nyblue:[15132906,3828374,[3.4,3.4,.74,.6],[0,.13,.3,0],10473727],nybeige:[14070915,4866616,[3.8,3.4,.42,.5],[0,.13,.3,0],16765066],nybrown:[9067062,1972762,[2,3.5,.6,.84],[0,.13,.3,0],16752717],nyteal:[2054758,2122094,[2.2,3.5,.94,.86],[1,.35,.3,0],6283519],nydark:[2895411,2764342,[2.6,3.5,.9,.8],[1,.35,.3,0],16777215],pearl:[15986921,12172476,[9.5,3.1,.006,.94],[0,.1,.2,0],16770760],pearlp:[15722980,12169394,[9.5,3.1,.006,.94],[1,.1,.3,0],16740276],pearlb:[15856110,11581116,[9.5,3.1,.006,.94],[1,.1,.3,0],9075967],olive:[9278552,3948600,[3.6,3.1,.4,.5],[0,.3,.2,0],15269808],harrah:[15855334,4945030,[4.5,3,.56,.72],[0,.4,.3,0],16769208],horse:[15790060,2566447,[4.3,2.95,.84,.94],[1,.46,.4,0],16751194],flam:[15328736,3091505,[5.6,3,.95,.6],[1,.4,.66,0],16734888],holly:[15854557,2896440,[5,3.1,.38,.84],[0,.4,.4,1],16767400],linq:[4154040,1316895,[4.3,2.95,.9,.86],[0,.35,.3,.12],7317759],linq2:[15789802,4608606,[4.1,2.95,.6,.5],[0,.35,.3,0],12571903],vene:[15786955,3958416,[4.7,3.2,.44,.9],[0,.45,.5,.72],16765066],palaz:[15985108,4286092,[4.5,3.2,.5,.86],[0,.45,.5,.62],16764800],treas:[15984348,5662318,[5.2,3.1,.42,.7],[0,.42,.5,.82],16756874],caes:[15986920,4016724,[4.6,3.3,.44,.84],[0,.44,.5,1],13623551],manda:[14208692,7637140,[1.9,3.5,.56,.78],[1,.3,.2,0],16773328],fontp:[15133422,3895198,[16,6.4,.72,.22],[1,.5,.4,0],8372479],fonta:[3698844,1728415,[1.8,3.5,.95,.9],[1,.3,.4,0],6272255],vdara:[10468032,2383983,[6,3.6,1.02,.64],[1,.3,.2,0],12577023],elara:[3831720,2388150,[1.9,3.6,.95,.92],[1,.3,.3,0],8373503],chat:[15326918,3028024,[4.6,3.1,.34,.9],[0,.42,.4,1],16767392],turn:[14868180,5079944,[5.6,3.5,.84,.56],[0,.4,.3,0],14217471],circ:[16118510,3816e3,[3.5,2.95,.42,.58],[0,.4,.4,1],16761052],onyx:[2303532,1054239,[2,3.4,.95,.9],[1,.26,.2,0],11116799],sand:[14271386,9074256,[9,7,.01,.94],[0,.1,.2,0],16767392],crom:[8210232,11831884,[4,3,.5,.74],[0,.55,.3,0],16758861],cosmo:[13489107,1581098,[6,3.35,1.02,.52],[1,.34,.5,0],7310335],campa:[9386544,6234652,[3.4,9,.16,1.02],[0,.19,.69,0],16756864],adven:[11950712,10231626,[3.2,3.2,.93,.93],[1,.2,.2,0],16732042],wine:[3811884,3942960,[2.2,3.5,.96,.9],[1,.3,.3,0],16734794],far1:[13086866,5591886,[4,3.2,.55,.52],[0,.4,.5,0],16758629],far2:[7236200,5005168,[3,3.4,.84,.74],[1,.4,.6,0],10473727],far3:[14209734,5991028,[4,3.2,.6,.5],[0,.36,.5,0],16752010],gold:[11899455,14724660,[1.8,3.5,.95,.88],[1,.3,.6,0],16764779]},uf={27831695:"verde",134930092:"aria",134930090:"aria",134930088:"aria",52134834:"veer",52134835:"veer",115661800:"nybrown",115661792:"nywhite",115661807:"nywhite",115661791:"nybeige",115661799:"nybeige",115661795:"nyblue",115661797:"nygreen",115661801:"nydark",115661798:"nypink",115661805:"nypurple",115661796:"nypale",115661806:"nypale",115661802:"nyteal",115661793:"venezia",27727143:"azure",30424125:"palaz",30618090:"vene",111322067:"vene",180584269:"venezia",115774497:"venezia",111367819:"venezia",27727145:"treas",27897922:"horse",27897921:"horse",115766957:"flam",115766962:"flam",116761280:"flam",61239326:"crom",134921373:"holly",134921379:"holly",134921371:"holly",115773426:"linq",128632721:"harrah",111367828:"harrah",43875964:"campa",134944648:"caes",126267789:"caes",1176928048:"caes",134795273:"cosmo",27897905:"cosmo",52194829:"manda",134932949:"vdara",52175577:"vdara",134932948:"vdara",1582512320:"elara",133879041:"elara",276427203:"chat",358923855:"chat",27897911:"chat",316303708:"wine",134068318:"fonta",134068317:"fontp",543641007:"fontp",135332957:"circ",135332955:"circ",135332961:"circ",135332956:"circ",134677416:"turn",134677425:"turn",543641002:"turn",134068316:"turn",134951692:"turn",136516669:"onyx",136516672:"onyx",136516665:"onyx",136516662:"onyx",136516661:"onyx",136516674:"onyx",136516663:"onyx",136520124:"onyx",136520112:"onyx",136520109:"onyx",136520118:"onyx",136520114:"onyx",136520110:"onyx",136520119:"onyx",399368723:"sand"},df={horse:o=>o<13?"pearlb":"",flam:o=>o<23?"pearlp":"",harrah:o=>o>11&&o<20?"pearl":"",linq:(o,t)=>t<-.8&&o>15&&o<50?"":o<22?"pearl":"linq2",wine:o=>o<22.6?"redwall":"",verde:o=>o<21?"olive":"",circ:o=>o<21&&o>12?"pearl":""},yi=Object.keys(Gn),pf={lago:[1,3.2],lagopod:[1,3],lumiere:[1,3.2],lumpod:[1,3],venezia:[1,3.2],nybeige:[1,3.2],spur:[1,3],spurpod:[1,3],imperator:[2,2.8],imppod:[2,2.6],stripe:[2,2.8],nywhite:[2,2.8],nypink:[6,2.6],nybrown:[4,3],floodb:[3,2.2],shop:[3,2.2],glass:[4,3],guitar:[4,3],metal:[4,3],loop:[4,3],park:[4,3.2],plain:[4,3.2],aria:[4,3],verde:[4,3.2],nova:[5,2.6],novapod:[5,2.6],velvet:[5,2.6],nydark:[5,2.6],starpod:[5,2.6],bronze:[5,2.6],rosada:[6,2.6],rospod:[6,2.4],star:[6,2.6],castle:[7,3],fontp:[2,3.2],pearl:[2,3.2],pearlp:[2,3.2],pearlb:[2,3.2],olive:[4,3.2],harrah:[2,3],horse:[4,3],flam:[4,3],holly:[1,3.2],linq:[4,3],linq2:[2,3],vene:[1,3.2],palaz:[1,3.2],treas:[1,3.2],caes:[2,2.8],chat:[1,3.2],turn:[7,3],circ:[7,3],sand:[1,2.6],crom:[6,2.6],cosmo:[4,3],campa:[3,2.2],manda:[4,3],ivory:[2,2.8],nypale:[7,3]},yt=Object.fromEntries(yi.map((o,t)=>[o,t]));var mf="attribute vec4 aS; attribute vec2 aF; flat varying vec4 vS; varying vec3 vN; varying vec2 vUvc; varying float vStreet,vFl; flat varying vec4 vWa,vGa,vBa,vNa; flat varying vec2 vMt; uniform highp sampler2D uSty;",gf=`flat varying vec4 vS; varying vec3 vN; uniform float uFly; uniform vec3 uSunD,uSunC; flat varying vec4 vWa,vGa,vBa,vNa; flat varying vec2 vMt; uniform mediump sampler2DArray uWall,uWallN;
  uniform sampler2D uShop;
  vec4 shopAt(float k,vec2 u,vec2 gx,vec2 gy){ vec2 S=vec2(.25,.1875); u=clamp(u,.008,.992); return textureGrad(uShop,vec2((mod(k,4.)+u.x)*S.x,1.-(floor(k/4.)+1.-u.y)*S.y),gx*S,gy*S); }
  float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
  float fGl=0.,fRo=.86,fLd=1.; vec2 fUv=vec2(0.); vec3 fEm=vec3(0.); vec2 fNr=vec2(0.);
  float bandf(float x,float a,float b,float w){ return clamp((x-a)/w+.5,0.,1.)*(1.-clamp((x-b)/w+.5,0.,1.)); }
  /* a lit room behind the glass: one box per bay, seen in true perspective */
  vec3 room(vec2 uv,vec2 cell,vec3 vd,float seed,float kind,float mir,vec2 gx,vec2 gy,out float dep){ vec3 p=vec3(uv,0.); vec3 d=vec3(vd.xy/cell,max(vd.z,.05)/(cell.x*1.5)); d.x+=d.x<0.?-1e-3:1e-3; d.y+=d.y<0.?-1e-3:1e-3; vec3 t=vec3((step(0.,d.x)-p.x)/d.x,(step(0.,d.y)-p.y)/d.y,1./d.z); float m=min(t.x,min(t.y,t.z)); vec3 q=p+d*m; dep=q.z;
    vec3 a=.45+.4*cos(6.283*(seed*vec3(1.,1.3,.8)+vec3(.02,.12,.22))); a=mix(vec3(.95,.70,.42),a,.55); vec3 col; if(m==t.y) col=d.y<0.?vec3(.36,.24,.17)*(.8+.3*step(.5,fract(q.x*3.)+0.)):vec3(1.05,.95,.8)*(1.+1.6*step(abs(fract(q.x*3.)-.5),.12)*step(abs(fract(q.z*3.)-.5),.2)); else if(m==t.x) col=sqrt(shopAt(mod(kind,10.),vec2(d.x>0.?q.z*.98:1.-q.z*.98,q.y),gx,gy).rgb)*.8; else { vec2 u=q.xy; if(mir>0.) u.x=1.-u.x; col=sqrt(shopAt(mod(kind,10.),u,gx,gy).rgb)*1.02; }
    col*=1.-.38*q.z; vec2 w=p.xy+d.xy*(.16/d.z); if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){ if(mir>0.) w.x=1.-w.x; vec4 f=shopAt(10.+mod(kind,6.),w,gx,gy); col=mix(col,sqrt(f.rgb),smoothstep(.3,.7,f.a)); } return col; }`,xf=`{ float seed=vS.y,H=vS.z,part=vS.w; vec2 q=vUvc; vec3 wall=vWa.rgb*(.94+.12*seed), gl=vGa.rgb; vec4 B=vBa,K=vec4(vWa.w,vGa.w,vNa.w,vS.x); float fw=max(fwidth(q.x),1e-4),fh=max(fwidth(q.y),1e-4);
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
    float on=step(1.-K.y*.62,r)*uNight; float dimf=mix(1.,.5,smoothstep(120.,700.,length(cameraPosition-vWp))); float fl=1.; /* seen from the airplane: windows smaller than the eye can hold melt into an even glow, so nothing flickers, and every house shines in its own colour */ float mv=step(1.5,uFly),fy=clamp(mix(uFly,3.-uFly,mv),0.,1.),cn=mv*fy; /* cn: the film of tools/fly.py (uFly 2, on its way down to the street 2 to 3), taken with so many samples that single windows may stay */ float pl=(1.-mv)*fy*smoothstep(.10,.26,max(aw.x,aw.y)); on=mix(on,.62*K.y*uNight,pl); vec3 own=mix(.5+.5*cos(6.283*(seed*3.7+vec3(0.,.33,.67))),vNa.rgb/max(.15,max(vNa.r,max(vNa.g,vNa.b))),step(.12,max(vNa.r,max(vNa.g,vNa.b))));
    vec3 warm=mix(vec3(1.,.62,.30),mix(vec3(1.,.83,.62),vec3(.72,.82,1.),step(.86,r2)),r2); warm=mix(warm,mix(vec3(.93,.74,.52),own,.80)*1.35,pl); float near=(1.-smoothstep(25.,70.,length(cameraPosition-vWp)));
    if(shop){ float kd=floor(r*15.99); vec2 bw=vec2(bay.x*ww,bay.y*wh),gx=dFdx(q)/bw,gy=dFdy(q)/bw; vec3 T=normalize(vec3(-vN.z,0.,vN.x)),V=normalize(vWp-cameraPosition); float dep; vec2 iu=vec2((f.x-x0)/ww,(f.y-y0)/wh); vec3 rm; if(fp<.05) rm=room(clamp(iu,0.,1.),vec2(bay.x*ww,bay.y*wh),vec3(dot(V,T)*sign(vFl),V.y,max(.08,-dot(V,vN))),r,kd,vFl,gx,gy,dep); else rm=sqrt(shopAt(mod(kd,10.),vec2(vFl>0.?1.-iu.x:iu.x,iu.y),gx,gy).rgb)*.9; /* far away the depth cannot be seen */ float mu=1.-bandf(fract(iu.x*3.),.02,.98,aw.x*3.5/ww); rm*=1.-.8*mu*wy;
      gcol=rm*.30; rm=mix(vec3(dot(rm,vec3(.333))),rm,.92); fEm+=mix(rm*rm,vec3(.20,.15,.11),pl)*W*mix(.12,.78,uNight); fRo=mix(.86,.16,W); float sg=bandf(f.y,.82,.97,aw.y)*bandf(f.x,.08,.92,aw.x); vec2 su=vec2((f.x-.08)/.84,(f.y-.82)/.15); if(vFl>0.) su.x=1.-su.x; vec2 Z=vec2(.25,.0625),zg=vec2(bay.x*.84,bay.y*.15*1.458); su=clamp(su,.01,.99); vec3 sc=textureGrad(uShop,vec2((mod(kd,4.)+su.x)*Z.x,.25-(floor(kd/4.)+1.-(.157+.686*su.y))*Z.y),dFdx(q)/zg*Z,dFdy(q)/zg*Z).rgb; col=mix(col,vec3(.05,.045,.05),sg); fEm+=sc*sg*mix(.55,2.1,uNight)*(1.-.75*pl); }
    else if(K.x==3.) fEm+=vec3(1.,.86,.62)*W*uNight*.16*(.6+.6*bandf(f.y,.55,.62,aw.y));
    else { float gx=1.-.55*abs(f.x-.5)*2.*(1.-lod); fEm+=warm*(1.+2.2*cn*step(.35,r2))*on*W*(1.-frm)*(1.-jam)*mix((.16+.62*r2*r2)*(1.-cur*.5),.30,pl)*dimf*gx*(K.x==1.?.62:.9); fEm+=vec3(.05,.045,.075)*W*uNight*(1.-on); }
    float wash=exp(-max(q.y-base,0.)*.055)*.24+exp(-(H-q.y)*.10)*.42*K.z; if(H>30.) fEm+=mix((wall*.8+.06)*vNa.rgb,own*own*.95,fy*(.85-.25*cn))*wash*(1.+(.9-.45*cn)*fy)*uNight*(1.-W*.7)*(K.x==1.?1.7:1.25); 
    /* pale stone hotels: light thrown up from three ledges */ if(K.w>.5&&K.x<.5&&H>30.){ vec3 ld=q.y-vec3(13.4,H-13.5,H-5.); vec3 e=step(vec3(0.),ld)*exp(-ld*vec3(.30,.22,.5)); fEm+=wall*vec3(1.,.74,.40)*(.10+dot(e,vec3(.75,1.1,.9)))*uNight*(1.-W*.85); } if(K.y<.18&&H>14.) fEm+=col*mix(vec3(1.,.86,.74),vNa.rgb*1.7,step(.5,K.x))*(1.-W)*.34*uNight; diffuseColor.rgb*=mix(col,gcol,W); }
  }`,vi=null,vf=()=>{if(vi)return vi;let o=new Float32Array(yi.length*20);return yi.forEach((t,e)=>{let n=Gn[t],i=pf[t]||[0,2.6],s=so(n[0]),r=so(n[1]),l=so(n[4]);o.set([s.r,s.g,s.b,n[3][0],r.r,r.g,r.b,n[3][1],...n[2],l.r,l.g,l.b,n[3][2],i[0],1/i[1],n[3][3],0],e*20)}),vi=new Qe(o,5,yi.length,kn,Bn),vi.needsUpdate=!0,vi};function Ls(o){let t=e=>o===1?e.replace("texture(uWall,vec3(fUv,vMt.x)).rgb","vec3(.4)").replace("texture(uWallN,vec3(fUv,vMt.x)).rgb","vec3(.5,.5,.8)"):o===2?e.replace("fp<.05","false"):e;return ae(new Re({roughness:1,metalness:0,vertexColors:!0,envMapIntensity:1}),{key:"city"+(o||""),name:o?"":"facade",uniforms:{uSunD:se.uSunD,uSunC:se.uSunC,uFly:se.uFly,uShop:se.uShop,uSty:{value:vf()}},vh:mf,v:`int S=int(aS.x+.5); vWa=texelFetch(uSty,ivec2(0,S),0); vGa=texelFetch(uSty,ivec2(1,S),0); vBa=texelFetch(uSty,ivec2(2,S),0); vNa=texelFetch(uSty,ivec2(3,S),0); vec4 sx=texelFetch(uSty,ivec2(4,S),0); vMt=sx.xy; if(S==${yt.shop}) vMt=aS.y<.36?vMt:aS.y<.6?vec2(0.,.4):aS.y<.8?vec2(1.,.33):vec2(6.,.4); vS=vec4(sx.z,aS.yzw); vN=normal; vUvc=uv; vStreet=aF.x; vFl=aF.y;`,fh:"varying vec2 vUvc; varying float vStreet,vFl;"+gf,color:t(xf),rough:t("vec3 wn=vec3(.5,.5,.85); if(fLd>.35) wn=mix(wn,texture(uWallN,vec3(fUv,vMt.x)).rgb,fLd); roughnessFactor=mix(clamp(wn.b*.95,.3,.95),fRo,fGl);"),normal:"if(fLd>.01&&abs(vN.y)<.5){ vec3 vT=normalize((viewMatrix*vec4(normalize(vec3(-vN.z,1e-4,vN.x))*vFl,0.)).xyz),vB=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); normal=normalize(normal+(vT*(wn.x-.5)+vB*(wn.y-.5))*2.2*(1.-fGl)); }",metal:"metalnessFactor=fGl*.55;",emit:"totalEmissiveRadiance+=fEm; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+.04,fGl*.6);"})}var Hn={aS:4,aF:2};function Na(o,t,e,n,i,s,r,l,a){let c=df[yi[s]],h=n,f=i-n,u=(_,y,M,U,P)=>({aS:[(c&&yt[c(M,U,P)])??s,r,f,0],aF:[l,y]});t.forEach((_,y)=>$t(_,y>0,(M,U,P,T,C,A,k,g)=>{let m=[C,0,A],w=(P-M)*-A+(T-U)*C>0?1:-1,b=1,I=[M,h,U],S=[P,h,T],V=[P,i,T],D=[M,i,U],z=(P-M)*A-(T-U)*C>0,N=[[g,0],[g+k,0],[g+k,f],[g,f]],H=u(0,w,k,C,A);z?o.quad(I,S,V,D,m,N,[1,1,1],H):o.quad(S,I,D,V,m,[N[1],N[0],N[3],N[2]],[1,1,1],H)}));let d=t.flat(),p={aS:[s,r,f,1],aF:[0,1]},x=[0,1,0],v=(_,y)=>[d[_*2],y,d[_*2+1]],R=(_,y)=>{for(let M=0;M<e.length;M+=3){let[U,P,T]=[e[M],e[M+1],e[M+2]],C=v(U,_),A=v(P,_),k=v(T,_),m=(A[0]-C[0])*(k[2]-C[2])-(k[0]-C[0])*(A[2]-C[2])>0!=!!y?[C,k,A]:[C,A,k];o.tri(m[0],m[1],m[2],y?[0,-1,0]:x,[0,0],[0,0],[0,0],[1,1,1],p)}};R(i-(a?.02:0)),n>.5&&R(n,1)}function Rt(o,t,e,n,i,s,r,l=[1,1,1]){if(t.length<6||t.length>400)return;let a=nn(t,i),c=t.length/2,h={aS:[s,r,n,2],aF:[0,1]};$t(a,!1,(u,d,p,x,v,R)=>{let _=(p-u)*R-(x-d)*v>0,y=[u,e,d],M=[p,e,x],U=[p,e+n,x],P=[u,e+n,d],T=[[0,0],[1,0],[1,1],[0,1]];_?o.quad(y,M,U,P,[v,0,R],T,l,h):o.quad(M,y,P,U,[v,0,R],T,l,h)});let f=pn(t)>0;for(let u=0;u<c;u++){let d=(u+1)%c,p=[t[u*2],e+n,t[u*2+1]],x=[t[d*2],e+n,t[d*2+1]],v=[a[d*2],e+n,a[d*2+1]],R=[a[u*2],e+n,a[u*2+1]],_=[[0,0],[0,0],[0,0],[0,0]],y=M=>[M[0],e,M[2]];f?o.quad(p,x,v,R,[0,1,0],_,l,h):o.quad(R,v,x,p,[0,1,0],_,l,h),f?o.quad(y(R),y(v),y(x),y(p),[0,-1,0],_,l,h):o.quad(y(p),y(x),y(v),y(R),[0,-1,0],_,l,h)}}function xe(o,t,e,n,i,s){let r=nn(t,i);$t(r,!1,(l,a,c,h,f,u)=>{let d=(c-l)*u-(h-a)*f>0,p=[l,e,a],x=[c,e,h],v=[c,e+n,h],R=[l,e+n,a],_=[[0,0],[1,0],[1,1],[0,1]];d?o.quad(p,x,v,R,[f,0,u],_,s):o.quad(x,p,R,v,[f,0,u],_,s)})}var gn=(o,t,e,n,i,s)=>{let[r,l,a]=t,c=[(l[1]-r[1])*(a[2]-r[2])-(l[2]-r[2])*(a[1]-r[1]),(l[2]-r[2])*(a[0]-r[0])-(l[0]-r[0])*(a[2]-r[2]),(l[0]-r[0])*(a[1]-r[1])-(l[1]-r[1])*(a[0]-r[0])],h=c[0]*e[0]+c[1]*e[1]+c[2]*e[2]<0,f=Math.hypot(...c)||1,u=c.map(x=>(h?-x:x)/f),d=h?[...t].reverse():t,p=s?h?[...s].reverse():s:t.map(()=>[0,0]);t.length===3?o.tri(d[0],d[1],d[2],u,p[0],p[1],p[2],n,i):o.quad(d[0],d[1],d[2],d[3],u,p,n,i)},Fa=o=>{let t=o.length/2,e=0,n=1,i=0;for(let f=0;f<t;f++){let u=(f+1)%t,d=o[u*2]-o[f*2],p=o[u*2+1]-o[f*2+1],x=Math.hypot(d,p);x>e&&(e=x,n=d/x,i=p/x)}let s=1e9,r=-1e9,l=1e9,a=-1e9;for(let f=0;f<t;f++){let u=o[f*2]*n+o[f*2+1]*i,d=-o[f*2]*i+o[f*2+1]*n;s=Math.min(s,u),r=Math.max(r,u),l=Math.min(l,d),a=Math.max(a,d)}let c=(s+r)/2,h=(l+a)/2;return{A:(r-s)/2,B:(a-l)/2,P:(f,u,d)=>[(f+c)*n-(d+h)*i,u,(f+c)*i+(d+h)*n],N:(f,u,d)=>[f*n-d*i,u,f*i+d*n],ry:Math.atan2(-i,n)}};function yf(o,t,e,n){let i=Fa(t),s=i.A+.8,r=i.B+.8,l=[.5,.045,.03],a=[1,.985,.95],c=(h,f,u,d)=>{for(let p of[1,-1])gn(o,[i.P(h-f,u,p*r),i.P(h+f,u,p*r),i.P(h,u+d,p*r)],i.N(0,0,p),a,n),gn(o,[i.P(h-f*.72,u+d*.1,p*(r+.12)),i.P(h+f*.72,u+d*.1,p*(r+.12)),i.P(h,u+d*.8,p*(r+.12))],i.N(0,0,p),[.8,.77,.7],n),gn(o,[i.P(h+p*(f+.8),u-.3,-r-.8),i.P(h+p*(f+.8),u-.3,r+.8),i.P(h,u+d+.5,r+.8),i.P(h,u+d+.5,-r-.8)],i.N(p*d,f,0),l,n);o.box(...i.P(h,e,0),f*2,u-e,r*2,i.ry,a,n)};for(let h of[1,-1])gn(o,[i.P(-s,e+1,h*r),i.P(s,e+1,h*r),i.P(s,e+6,0),i.P(-s,e+6,0)],i.N(0,r,h*5),l,n);for(let h of[1,-1])gn(o,[i.P(h*s,e+1,-r),i.P(h*s,e+1,r),i.P(h*s,e+6,0)],i.N(h,0,0),a,n);o.box(...i.P(0,e,0),s*2,1.1,r*2,i.ry,a,n),c(0,s*.27,e+6,s*.105);for(let h of[1,-1])c(h*s*.81,s*.17,e+3,s*.07)}function _f(o,t,e,n){let i=Fa(t),s=i.P(0,0,0),r=Math.min(i.A,i.B)*2,l=[1,.96,.88],a=(u,d,p,x,v=0,R=0,_=d)=>{let y=i.P(v,u,R);o.box(y[0],u,y[2],d,p,_,i.ry,x,n)};a(e-.4,r+1.6,1.4,l),a(e+1,r-.4,2.4,l),a(e+3.4,r-3.2,7.6,[.1,.08,.07]);for(let u=0;u<5;u++)for(let d of[-1,1]){let p=(u/4-.5)*(r-1.6);a(e+3.4,1,7.6,l,p,d*(r/2-.9)),a(e+3.4,1,7.6,l,d*(r/2-.9),p)}a(e+11,r+1.2,1.5,l),a(e+12.5,r-2,7,[.52,.1,.075]);for(let u of[-1,1])a(e+13.6,(r-2)*.62,4.6,l,0,u*(r/2-.96),.3),a(e+13.6,.3,4.6,l,u*(r/2-.96),0,(r-2)*.62);a(e+19.5,r-.6,1,l);let c=e+20.5,h=(r-2.4)/2,f=[s[0],e+33.6,s[2]];for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1]])gn(o,[i.P(u*h-d*h,c,d*h+u*h),i.P(u*h+d*h,c,d*h-u*h),f],i.N(u,.4,d),[.3,.46,.38],n);o.geo(new fe(.9,3.2,8).translate(s[0],e+34.6,s[2]),[1.5,1,.25],n),o.geo(new wt(.6,8,6).translate(s[0],e+36.6,s[2]),[1.5,1,.25],n)}function Mf(o,t){let e=t.length/2,n=0,i=0,s=0;for(let f=0;f<e;f++){let u=(f+1)%e,d=t[f*2]*t[u*2+1]-t[u*2]*t[f*2+1];s+=d,n+=(t[f*2]+t[u*2])*d,i+=(t[f*2+1]+t[u*2+1])*d}n/=3*s,i/=3*s;let r=[[1,0],[1,7],[.97,13],[.88,20],[.72,26],[.5,30.5],[.34,32.5],[.33,38],[.25,41.5],[.12,43.4],[0,44]],l=40,a=[];for(let f=0;f<l;f++){let u=f/l*6.2832,d=Math.cos(u),p=Math.sin(u),x=0;for(let v=0;v<e;v++){let R=(v+1)%e,_=t[v*2]-n,y=t[v*2+1]-i,M=t[R*2]-n,U=t[R*2+1]-i,P=d*(U-y)-p*(M-_);if(Math.abs(P)<1e-6)continue;let T=(_*(U-y)-y*(M-_))/P,C=(_*p-y*d)/P;T>0&&C>=0&&C<=1&&(x=Math.max(x,T))}a.push([d,p,x])}let c=a.reduce((f,u)=>f+u[2],0)/l;for(let f of a)f[2]=f[2]*.55+c*.45>f[2]?f[2]:f[2]*.55+c*.45;let h=(f,u)=>{let d=a[f%l],p=d[2]*r[u][0];return[n+d[0]*(u>5?c*r[u][0]:p),r[u][1],i+d[1]*(u>5?c*r[u][0]:p)]};for(let f=0;f<r.length-1;f++)for(let u=0;u<l;u++){let d=h(u,f),p=h(u+1,f),x=h(u+1,f+1),v=h(u,f+1),R=(u+.5)/l*6.2832,_=16,y=r[f][1]*1.6,M=r[f+1][1]*1.6,U=(r[f][0]-r[f+1][0])*c,P={aS:[yt.adven,.4,90,0],aF:[0,1]},T=f===r.length-2;gn(o,T?[d,p,x]:[d,p,x,v],[Math.cos(R),.6+U*.02,Math.sin(R)],u%5===0?[1.25,1.1,1.15]:[1,1,1],P,T?[[u*_,y],[(u+1)*_,y],[(u+1)*_,M]]:[[u*_,y],[(u+1)*_,y],[(u+1)*_,M],[u*_,M]])}}function Ua(o,t,e,n,i,s){let r=Ls(),l={},a=eo(5),c=new gt,h=[],f=(g,m)=>{let w=s?Math.floor((g-t.b[0])/300)+"_"+Math.floor((m-t.b[1])/350):`${g<-60?0:1}_${m<-230?0:m<110?1:2}`;return l[w]||(l[w]=new gt(Hn))},u=(g,m,w,b,I,S,V,D,z,N,H,E,G,O)=>{let B=Math.hypot(b-m,I-w),q=m+(b-m)*D+S*E/2,X=w+(I-w)*D+V*E/2;g.box(q,N,X,z,H,E,Math.atan2(S,V),G,O)},d=(g,m,w,b,I,S,V,D)=>{if(m.length>260)return;let z=nn(m,-S),N={aS:[yt.imperator,D,I,2],aF:[0,1]},H=m.length/2,E=Math.hypot(I,S);$t(m,!1,(O,B,q,X,Z,j)=>{let tt=0;for(let Tt=0;Tt<H;Tt++)m[Tt*2]===O&&m[Tt*2+1]===B&&(tt=Tt);let st=(tt+1)%H,ot=[O,b,B],rt=[q,b,X],ut=[z[st*2],b+I,z[st*2+1]],ht=[z[tt*2],b+I,z[tt*2+1]],pt=[Z*I/E,S/E,j*I/E],xt=[[0,0],[1,0],[1,1],[0,1]];(q-O)*j-(X-B)*Z>0?g.quad(ot,rt,ut,ht,pt,xt,V,N):g.quad(rt,ot,ht,ut,pt,xt,V,N)});let G=O=>[z[O*2],b+I,z[O*2+1]];for(let O=0;O<w.length;O+=3){let B=G(w[O]),q=G(w[O+1]),X=G(w[O+2]),Z=(q[0]-B[0])*(X[2]-B[2])-(X[0]-B[0])*(q[2]-B[2]);g.tri(...Z>0?[B,X,q]:[B,q,X],[0,1,0],[0,0],[0,0],[0,0],V,N)}},p=(g,m,w,b,I)=>{let S=g.h,V=S>30,D=[1,.72,.36],z={aS:[yt.imperator,I,2,2],aF:[0,1]};if((m==="lago"||m==="imperator"||m==="venezia"||m==="vene"||m==="palaz"||m==="treas"||m==="caes")&&V)for(let N of[S-.9,S-13.5,13.4])xe(c,b,N,.32,.5,D);if(m==="lumiere"&&V&&S<125&&g.r.length===1&&d(w,b,g.t,S,9,5,[.3,.45,.58],I),m==="castle"&&V&&g.r.length===1&&(d(w,b,g.t,S,11,4.5,[.13,.34,.6],I),$t(b,!1,(N,H,E,G,O,B,q)=>{let X=Math.floor(q/3.4);for(let Z=0;Z<X;Z++)u(w,N,H,E,G,O,B,(Z+.5)/X,1.7,S-.4,1.3,.6,[.85,.75,.6],z)})),m==="gold"&&V&&(Rt(w,b,S-5.5,5.8,.5,yt.imperator,I,[.62,.64,.68]),$t(b,!1,(N,H,E,G,O,B,q)=>{let X=Math.floor(q/8.5);for(let Z=0;Z<X;Z++)u(w,N,H,E,G,O,B,(Z+.5)/X,1.05,g.b+14,S-38-g.b,.9,[.6,.62,.66],z);for(let Z=0;Z<=X;Z++)u(c,N,H,E,G,O,B,Z/Math.max(1,X),.4,g.b+16,S-30-g.b,.3,[.5,.25,.035])})),m==="bronze"&&S>100)for(let N=14;N<S-14;N+=7.2)Rt(w,b,N-.3,.62,.14,yt.imperator,I,[1.05,1,.92]),xe(c,b,N,.2,.2,[.85,.42,.15]);if(m==="stripe"&&(Rt(w,b,S-14,10.5,.35,yt.imperator,I,[.32,.2,.24]),Rt(w,b,S-3.2,3.6,.6,yt.imperator,I,[1.1,1.05,1.08]),xe(c,b,S-3.5,.3,.75,[1,.35,.8])),m==="azure"&&V){Rt(w,b,S-7,7.2,.4,yt.imperator,I,[.1,.34,.62]);for(let N of[S-7.2,S-.6])xe(c,b,N,.3,.6,[.2,.62,1])}if(m==="nova"&&V&&$t(b,!1,(N,H,E,G,O,B,q)=>{if(q<6)return;let X=Math.round(q/9);for(let Z=0;Z<X*3;Z++){let j=2.5+a()*6;j>q*.8||u(c,N,H,E,G,O,B,.1+a()*.8,j,18+a()*(S-28),.28,.5,[.05,.2,1])}}),m==="wine"&&(Rt(w,b,S-7,7.4,.25,yt.imperator,I,[.07,.055,.06]),$t(b,!1,(N,H,E,G,O,B,q)=>{if(!(q>22.6||q<15)){u(w,N,H,E,G,O,B,.5,q+1.2,0,S+3.5,1.3,[.6,.012,.02],z);for(let X of[0,1])u(c,N,H,E,G,O,B,X,.7,14,S-11,1.7,[1,.05,.06])}})),m==="horse"&&$t(b,!1,(N,H,E,G,O,B,q)=>{if(!(q>13||q<2))for(let X=9;X<S-3;X+=6.6)u(w,N,H,E,G,O,B,.5,q+.2,X,.7,.16,[.05,.28,.62],z)}),m==="horse"&&Rt(w,b,S-3.4,3.6,.3,yt.imperator,I,[.62,.7,.76]),m==="flam"&&(Rt(w,b,S-5.6,5.9,.5,yt.imperator,I,[1,.97,.94]),xe(c,b,S-5.8,.3,.7,[1,.24,.62]),$t(b,!1,(N,H,E,G,O,B,q)=>{if(q<23)return;let X=Math.round(q/11.2);for(let Z=1;Z<X;Z++)u(w,N,H,E,G,O,B,Z/X,.8,13,S-18,.7,[1,.97,.94],z)})),m==="harrah"&&Rt(w,b,S-4.4,4.8,.35,yt.imperator,I,[1.02,1,.97]),m==="linq"&&Rt(w,b,S-3.2,3.5,.4,yt.imperator,I,[1,1,1]),(m==="vene"||m==="palaz")&&(Rt(w,b,S-1.6,2.6,.9,yt.imperator,I,m==="vene"?[1.02,.95,.82]:[.94,.66,.34]),Rt(w,b,S-13.8,1,.5,yt.imperator,I,[1.02,.95,.82])),m==="treas"&&Rt(w,b,S-8,8.3,.35,yt.imperator,I,[.5,.105,.075]),m==="holly"&&Rt(w,b,S-2.2,3,.7,yt.imperator,I,[1.04,1,.9]),m==="chat"&&V&&Rt(w,b,S-5.2,5.5,.5,yt.imperator,I,[.3,.38,.34]),m==="crom"&&(Rt(w,b,S*.45,2,.4,yt.imperator,I,[1,.93,.8]),Rt(w,b,S-3,3.3,.5,yt.imperator,I,[.2,.1,.08]),xe(c,b,S-3.1,.25,.6,[1,.62,.18])),m==="fonta"&&(Rt(w,b,S-9,9.6,1,yt.imperator,I,[1.04,1.04,1.05]),Rt(w,b,S*.4,4.4,.5,yt.imperator,I,[.95,.95,.96]),xe(c,b,S*.4+1.9,.5,.6,[.5,.75,1])),m==="cosmo")for(let N=20;N<S-4;N+=3.35)Rt(w,b,N,.34,.55,yt.imperator,I,[.74,.79,.79]);if(m==="circ"&&(Rt(w,b,S-3,3.4,.4,yt.imperator,I,[1.04,1.02,1]),$t(b,!1,(N,H,E,G,O,B,q)=>{q>21||q<12||u(w,N,H,E,G,O,B,.5,3,12,S-18,.3,[.62,.05,.24],z)})),m==="elara"){let N=0;for(let H=0;H<b.length;H+=2)b[H+1]-b[H]*.5>b[N+1]-b[N]*.5&&(N=H);w.box(b[N],S*.35,b[N+1],5,S*.65+7,5,0,[.45,.02,.03],z)}if(m==="caes"&&yf(w,b,S,z),m==="campa"&&_f(w,b,S,z),m==="verde"&&(Rt(w,b,S-9.5,9.8,.5,yt.imperator,I,[.27,.3,.115]),Rt(w,b,S-19,1.1,.3,yt.imperator,I,[.27,.3,.115])),m==="emerald"&&S>85&&Rt(w,b,S-8.4,8.6,.3,yt.emerald,I,[.92,1,.96]),m==="aria")for(let N=0;N<5;N++)xe(c,b,S-.6-N*1.15,.42,.4,[1,.96,.88]);if(m==="veer"){let N=g.i==="52134834"?[.05,.7,1]:[1,.08,.55];for(let H=0;H<b.length;H+=2)for(let E=14;E<S;E+=3.4)c.box(b[H],E,b[H+1],1.9,.2,1.9,0,N)}if((m.startsWith("ny")||m==="bronze"||m==="emerald")&&S>85){let N=b.length/2,H=Math.max(1,Math.floor(N/4));for(let E=0;E<N;E+=H)c.box(b[E*2],S+1.2,b[E*2+1],.7,.7,.7,0,[1,.03,.02])}if(g.i==="115661806"||g.i==="115661807"){let N=0,H=0;for(let E=0;E<b.length;E+=2)N+=b[E],H+=b[E+1];if(N/=b.length/2,H/=b.length/2,g.i==="115661807"){for(let E=0;E<5;E++)w.geo(new ft(4.8-E*.95,5.9-E*.95,4.2,12).translate(N,S+2.1+E*4,H),[1.05,1.06,1.1],z);w.geo(new fe(.8,16,8).translate(N,S+29,H),[1.05,1.06,1.1],z)}else w.geo(new ft(2.6,3.8,12,12).translate(N,S+6,H),[.9,.86,.82],z),w.geo(new ft(.2,1.4,14,8).translate(N,S+19,H),[.8,.8,.84],z)}};for(let g of t.b_){if(g.i==="1168129083"||g.i==="115095164")continue;g.s=uf[g.i]||g.s,g.i==="1468774558"&&(g.h=9.8,g.s="glass"),g.i==="115773426"&&(g.b=17),g.i==="43875964"&&(g.h=60);let m=g.r[0],w=0,b=0;for(let O=0;O<m.length;O+=2)w+=m[O],b+=m[O+1];w/=m.length/2,b/=m.length/2;let I=f(w,b),S=a(),V=yt[g.s]??yt.shop,D=Gn[g.s]||Gn.shop,z=Math.abs(pn(m)),N=g.b<1&&!g.k&&g.s!=="park"&&g.s!=="ivory"&&g.s!=="campa"?1:0,H=g.b<1?0:g.b;if(g.i==="135332960"){Mf(I,m);continue}if(Na(I,g.r,g.t,H,g.h,V,S,N),g.k==="roof"){Rt(I,m,g.h-.75,.9,.25,V,S);let O=[1e9,0];g.b<12&&$t(m,!1,(B,q,X,Z,j,tt,st)=>{let ot=Math.max(1,Math.round(st/9));for(let rt=0;rt<ot;rt++){let ut=(rt+.5)/ot,ht=B+(X-B)*ut-j*.7,pt=q+(Z-q)*ut-tt*.7;Math.hypot(ht-O[0],pt-O[1])>6&&(h.push([ht,0,pt,.32,g.b]),O=[ht,pt])}});continue}if(N&&g.h>7&&!i){let O=[[.42,.03,.05],[.03,.1,.07],[.02,.05,.16],[.55,.3,.07],[.05,.05,.06],[.3,.05,.16]],B={aS:[yt.imperator,.5,2,2],aF:[0,1]},q=[.78,.72,.62];$t(m,!1,(X,Z,j,tt,st,ot,rt,ut)=>{if(rt<6)return;let ht=(j-X)/rt,pt=(tt-Z)/rt,xt=S*7,_t=(j-X)*ot-(tt-Z)*st>0;for(let Tt=Math.ceil((ut+2.7)/5.2+xt-.5);(Tt+.5-xt)*5.2<ut+rt-2.7;Tt++){let Ot=Math.abs(Math.sin(Tt*12.9898+S*78.233)*43758.5453)%1;if(Ot>.34)continue;let ue=(Tt+.5-xt)*5.2-ut,Ct=X+ht*ue,At=Z+pt*ue;if(Math.hypot(Ct-44,At-52.8)<7||Math.hypot(Ct-2458.8,At+6431.5)<14.5||Math.hypot(Ct-518.5,At+1646.9)<14||Math.hypot(Ct-597.9,At+1798.5)<14||Math.hypot(Ct+229.3,At-143.5)<10||Math.hypot(Ct+33,At+105.2)<12||Math.hypot(Ct+120,At+316)<17||Math.hypot(Ct+76.7,At+425.7)<12.6||Math.hypot(Ct-45.6,At-1312.3)<8.5||Math.hypot(Ct-94.6,At-1346)<9||va.some(J=>Math.abs(Ct-J[0])<8&&Math.abs(At-J[1])<J[2]+2.6))continue;let F=O[Math.floor(Ot*17.6)%6],W=(J,Y,et)=>[Ct+ht*J+st*Y,et,At+pt*J+ot*Y],K=[[0,0],[1,0],[1,1],[0,1]],$=(J,Y,et,Q,it,at)=>_t?I.quad(J,Y,et,Q,it,K,at,B):I.quad(Y,J,Q,et,it,K,at,B);{let J=Ot<.24?{aS:[yt.awning,.5,2,2],aF:[0,1]}:B,Y=(et,Q,it,at,lt)=>_t?I.quad(et,Q,it,at,lt,K,F,J):I.quad(Q,et,at,it,lt,[K[1],K[0],K[3],K[2]],F,J);Y(W(-2.3,1.3,3.36),W(2.3,1.3,3.36),W(2.3,.08,4.04),W(-2.3,.08,4.04),[st*.5,.85,ot*.5]),Y(W(-2.3,1.3,3.1),W(2.3,1.3,3.1),W(2.3,1.3,3.36),W(-2.3,1.3,3.36),[st,0,ot])}$(W(2.3,1.28,3.35),W(-2.3,1.28,3.35),W(-2.3,.08,4.02),W(2.3,.08,4.02),[0,-1,0],F.map(J=>J*.6))}})}p(g,g.s,I,m,S);let E=g.h>30,G=D[3][0]===2;if(Rt(I,m,g.h-.35,E?1.7:1.25,E?.45:.38,V,S),N&&g.h>7&&Rt(I,m,4.95,.42,.3,V,S),E&&D[3][3]>.5&&(Rt(I,m,g.h-7.4,.6,.35,V,S),Rt(I,m,H+13,.6,.35,V,S)),D[3][2]>.7){let O=new St(D[4]),B=[O.r,O.g,O.b];if(xe(c,m,g.h+(E?.6:.4),E?.55:.2,E?.52:.42,B),G&&(xe(c,m,g.h-1.5,.12,.09,B),xe(c,m,5.42,.12,.34,B)),g.s==="rosada")for(let q=0;q<3;q++)xe(c,m,g.h-5-q*2.4,.3,.1,B)}if(z>260){let O=Math.min(26,2+z/420|0),B=1e9,q=-1e9,X=1e9,Z=-1e9;for(let tt=0;tt<m.length;tt+=2)B=Math.min(B,m[tt]),q=Math.max(q,m[tt]),X=Math.min(X,m[tt+1]),Z=Math.max(Z,m[tt+1]);let j=(tt,st)=>{let ot=!1;for(let rt=0,ut=m.length/2-1;rt<m.length/2;ut=rt++)m[rt*2+1]>st!=m[ut*2+1]>st&&tt<(m[ut*2]-m[rt*2])*(st-m[rt*2+1])/(m[ut*2+1]-m[rt*2+1])+m[rt*2]&&(ot=!ot);return ot};for(let tt=0;tt<O;tt++){let st=B+(q-B)*a(),ot=X+(Z-X)*a(),rt=2.2+a()*4,ut=2+a()*3;if(j(st-rt,ot-ut)&&j(st+rt,ot+ut)&&j(st+rt,ot-ut)&&j(st-rt,ot+ut)){let ht=.62+a()*.3;I.box(st,g.h,ot,rt,1.1+a()*1.8,ut,0,[ht,ht,ht],{aS:[yt.imperator,.5,2,2],aF:[0,1]})}}}(g.s==="imppod"||g.s==="lagopod"||g.s==="lumpod")&&g.h>10&&g.h<20&&$t(m,!1,(O,B,q,X,Z,j,tt)=>{if(tt<14||Math.abs((O+q)/2)>235)return;let st=Math.floor(tt/5.2);for(let ot=0;ot<=st;ot++){let rt=(ot+.02)/(st+.04);Math.hypot(O+(q-O)*rt-44,B+(X-B)*rt-52.8)<5||Math.hypot(O+(q-O)*rt+229.3,B+(X-B)*rt-143.5)<11||Math.hypot(O+(q-O)*rt+33,B+(X-B)*rt+105.2)<8||Math.hypot(O+(q-O)*rt+120,B+(X-B)*rt+316)<17||Math.hypot(O+(q-O)*rt+76.7,B+(X-B)*rt+425.7)<12||h.push([O+(q-O)*rt+Z*.75,.15,B+(X-B)*rt+j*.75,.42,4.85])}})}let x=[new gt(Hn),new gt(Hn),new gt(Hn),new gt(Hn)],v={};for(let g of e){let m=typeof g[g.length-1]=="string"?g.pop():"",w=g[0]%1e3,b=Math.floor(g[0]/1e3),I=g.slice(1);if(b&&(v[b]||(v[b]=[new gt(Hn),new gt])),I.length<6)continue;let S=I[0],V=I[1];if(Math.abs(w-112)<1&&S>900&&V<-600||Math.abs(w-111)<1&&Math.abs(S+261)<140&&Math.abs(V-1970)<140||Math.abs(S+47)<2&&Math.abs(V+883)<2||w>60&&w<70&&Math.hypot(S+929,V-2503)<170)continue;let D=(S>0?1:0)+(V>0?2:0),z=[];for(let G=0;G<I.length;G+=2)z.push(new ct(I[G],I[G+1]));let N=ui.triangulateShape(z,[]).flat(),H=a(),E=Gn[m]?m:w>150&&V<-1e3&&H<.6?"gold":["far1","far2","far3"][H*3|0];if(Na(b?v[b][0]:x[D],[I],N,-2.5,w,yt[E],a(),0),w>60){let G=new St(Gn[E][4]);xe(b?v[b][1]:c,I,w-.2,1.3,.3,[G.r,G.g,G.b])}}let R=[];for(let g in l){let m=new he(l[g].build(),r);m.castShadow=m.receiveShadow=!0,m.matrixAutoUpdate=!1,o.add(m),R.push(m)}let _=x.filter(g=>g.p.length).map(g=>{let m=new he(g.build(),r);return m.matrixAutoUpdate=!1,o.add(m),m}),y=new Ie({vertexColors:!0,toneMapped:!0}),M=new he(c.build(),y);y.name="neon",y.onBeforeCompile=g=>{g.uniforms.uNight=se.uNight,g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight,uFly;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb*.55+.12,diffuseColor.rgb*3.4+.25,uNight)*(uFly>1.5?mix(1.,.62,3.-uFly):mix(1.,.20,uFly));`),g.uniforms.uFly=se.uFly},M.matrixAutoUpdate=!1,o.add(M);let U={};for(let g in v)U[g]=v[g].map((m,w)=>{let b=new he(m.build(),w?y:r);return b.matrixAutoUpdate=!1,o.add(b),b});let P=new gt;P.geo(new ft(.86,1,.9,i?6:9,1,!0).translate(0,.5,0)),P.geo(new Bt(2.5,.05,2.5).translate(0,.975,0)),P.geo(new ft(1.2,.86,.03,8,1,!0).translate(0,.94,0)),P.geo(new Bt(2.5,.035,2.5).translate(0,.0175,0));let T=P.build(),C=new It,A={};h.forEach(g=>{var m;return(A[m=Math.floor(g[0]/380)+","+Math.floor(g[2]/380)]||(A[m]=[])).push(g)});let k=Object.values(A).map(g=>{let m=new Le(T,n.stone,g.length);return g.forEach(([w,b,I,S,V],D)=>m.setMatrixAt(D,C.makeScale(S,V,S).setPosition(w,b,I))),m.userData.kd="col",m.castShadow=m.receiveShadow=!0,m.computeBoundingSphere(),o.add(m),m});return{mat:r,cols:k,sil:U,near:R,far:_,neon:M}}function Da(o,t,e){let n=(a,c,h=1)=>{if(!a.p.length)return;let f=new he(a.build(),c);f.castShadow=!!h,f.receiveShadow=!!h,t.add(f)},i=new gt,s=new gt,r=new gt,l=null;if(o==="s1"){let a=new gt({aS:4,aF:2}),c={aS:[yt.flood,.5,40,2],aF:[0,1]},h=a.geo.bind(a),f=a.box.bind(a),u=a;a.geo=(M,U)=>h(M,U.map(P=>P*P*.9),c),a.box=(M,U,P,T,C,A,k=0,g=[1,1,1])=>{if(g!==v)return f(M,U,P,T,C,A,k,g);let m=new Bt(T,C,A);k&&m.rotateY(k),h(m.translate(M,U+C/2,P),[.46,.2,.13],{...c,aS:[yt.floodb,.5,40,2]})},l=()=>n(a,Ls());let d=[.42,.66,.54],p=[.42,.42,.42],x=[1.05,.95,.8],v=[.72,.36,.18],R=[.16,.48,.44],_=(M,U,P,T,C,A,k,g=14)=>u.geo(new ft(U,M,P,g).translate(T,C+P/2,A),k),y=(M,U,P,T,C,A=1,k=1,g=1)=>u.geo(new wt(M,14,10).scale(A,k,g).translate(U,P,T),C);{let P=(b,I,S,V,D,z,N)=>{let H=Math.cos(.5),E=Math.sin(.5);u.box(-40+b*H+S*E,I,1312-b*E+S*H,V,D,z,.5,N)},T=[.5,.49,.47];P(0,0,0,14,1.1,14,p),P(0,1.1,0,13,1,13,T),P(0,2.1,0,12,.8,12,p),P(0,2.9,0,9.4,9.4,9.4,[.36,.36,.36]),P(0,12,0,11.2,.5,11.2,p),P(0,12.5,0,12.2,.9,12.2,T),P(0,13.4,0,11.2,.8,11.2,p);for(let b of[0,1,2,3])for(let I=0;I<5;I++){let S=-4.6+I*2.3,V=b<2?S:b===2?-4.75:4.75,D=b<2?b?-4.75:4.75:S;P(V,2.9,D,1.15,8.6,1.15,T),P(V,11.2,D,1.5,.6,1.5,p),P(V,2.9,D,1.5,.7,1.5,p)}for(let b=0;b<9;b++)P(0,3.2+b,0,9.55,.12,9.55,[.26,.26,.26]);let C=new gt,A=[[4.2,0],[4,3],[3.5,8],[3.1,13],[2.9,17],[3,20],[2.4,22.4],[1.1,23.6]].map(b=>new ct(...b)),k=new Kt(new Dn(A).getPoints(54),110),g=k.attributes.position;for(let b=0;b<g.count;b++){let I=Math.atan2(g.getZ(b),g.getX(b)),S=g.getY(b),V=Math.min(1,Math.max(0,(23-S)/7)),D=E=>1-Math.abs(Math.sin(E))*1.6,z=S-12-6*Math.sin(I-.6),N=Math.min(1,Math.max(0,(z+1)/2)),H=1+V*(.085*D(I*7+.5*Math.sin(S*.3))*(1-N)+.055*D(z*.75+I*1.4)*N)+.07*Math.exp(-z*z*1.2)+.03*Math.sin(I*3+S*.6);g.setX(b,g.getX(b)*H),g.setZ(b,g.getZ(b)*H*.84)}k.computeVertexNormals(),C.geo(k,d),C.geo(new wt(1.75,16,12).scale(.9,1.2,1).translate(0,25.6,.1),d),C.geo(new fe(.2,.7,6).translate(0,25.45,1.85),d);for(let b of[-1,1])C.geo(new wt(.33,8,6).scale(1.2,.4,.7).translate(b*.6,26,1.5),d),C.geo(new ft(.5,.75,3,8).translate(b*1.35,24.6,-.6),d);C.geo(new wt(.4,8,6).scale(1.2,.35,.6).translate(0,24.75,1.65),d),C.geo(new ft(1.95,1.75,.8,18,1,!0).translate(0,26.7,0),d);for(let b=0;b<7;b++)C.geo(new fe(.17,3,5).translate(0,3,0).rotateZ(-1.25+b*.417).translate(0,26.8,.4),d);let m=(b,I,S,V)=>{let D=new L(...b),z=new L(...I),N=D.distanceTo(z);C.geo(new ft(V,S,N,10).applyQuaternion(new Jt().setFromUnitVectors(new L(0,1,0),z.clone().sub(D).normalize())).translate((D.x+z.x)/2,(D.y+z.y)/2,(D.z+z.z)/2),d)};m([-2.2,21,0],[-3.6,28,.5],1.5,.9),m([-3.6,28,.5],[-3.7,33.5,.7],.9,.6),m([2.3,20.5,0],[3.7,16.4,1.4],1.4,.9),m([3.7,16.4,1.4],[2.6,16,3],.9,.7),C.geo(new ft(1.1,.35,2.2,12).translate(-3.7,34.4,.7),d),C.geo(new ft(1.35,1.35,.3,14).translate(-3.7,35.5,.7),d),C.geo(new Bt(2.4,3.6,.6).rotateX(-.3).rotateZ(-.2).translate(3.1,17.6,3),d),C.geo(new wt(.9,10,8).scale(1,1.5,1).translate(-3.7,37,.7),[1.1,.75,.25]);let w=C.build().rotateY(.6).translate(-40,14.2,1312);u.geo(w,d);for(let[b,I]of[[-9,6],[9,-4]])r.box(-40+b,.5,1312+I,.8,.3,.8,0,[.7,1,.8])}{_(9.5,9.2,7,-86,0,1322,x,28),_(8.6,8.6,1.2,-86,7,1322,[.95,.84,.7],28),_(5.6,5.6,8,-86,8,1322,[.8,.7,.58],24);for(let P=0;P<16;P++){let T=P/16*6.283;_(.5,.45,8,-86+Math.cos(T)*6.9,8,1322+Math.sin(T)*6.9,x,8)}_(8,8,1.4,-86,16,1322,x,28),_(6,5.6,2.4,-86,17.4,1322,x,24),u.geo(new wt(5.5,24,10,0,6.3,0,1.57).translate(-86,19.8,1322),x),_(1.1,.9,2.6,-86,25,1322,x,10),y(1,-86,28,1322,x)}for(let[M,U]of[[-64,1311],[-44,1288]]){for(let P=0;P<9;P++)u.box(M,P*2.4,U,7,P%2?.9:2.4,7,0,P%2?[1.05,1,.9]:v);for(let P=0;P<9;P++)u.box(M,P*2.4+1.9,U,7.2,.5,7.2,0,[1.05,1,.9]);u.box(M,21.6,U,8,1.1,8,0,[1.05,1,.9]),u.geo(new wt(3.9,18,9,0,6.3,0,1.57).scale(1,1.05,1).translate(M,22.7,U),R),_(.9,.7,1.8,M,26.6,U,R,8),u.geo(new fe(.3,2.6,6).translate(M,29.6,U),R)}{let M=[[-70,24,1300],[-104,44,1322],[-150,46,1326],[-196,30,1318],[-218,22,1290],[-212,40,1245],[-206,26,1200],[-190,20,1150],[-160,30,1112],[-118,24,1104],[-92,34,1130],[-86,21,1172],[-82,42,1204],[-72,40,1216],[-74,20,1222],[-80,30,1250],[-62,20,1276]].map(T=>new L(...T)),U=new Un(M,!0),P=[.85,.07,.08];for(let T of[-.65,.65]){let C=new zn(U,260,.24,5,!0);C.translate(T*.7,0,T*.7),u.geo(C,P)}u.geo(new zn(U,260,.34,5,!0).translate(0,-.9,0),P);for(let T=0;T<46;T++){let C=U.getPointAt(T/46);C.y<15||(_(.32,.26,C.y-1,C.x+1.6,0,C.z+1.2,[1.1,.95,.72],6),T%2&&_(.32,.26,C.y-1,C.x-1.6,0,C.z-1.2,[1.1,.95,.72],6))}for(let T=0;T<90;T++){let C=U.getPointAt(T/90);r.box(C.x,C.y+.5,C.z,.22,.22,.22,0,[1,.25,.2])}}}if(o==="s2"){i.geo(new ft(1.7,2.6,38,4).rotateY(.785).translate(-112,19,1962),[.72,.66,.58]),i.geo(new fe(1.75,3.6,4).rotateY(.785).translate(-112,39.8,1962),[1.1,.9,.5]);let a=[.75,.13,.12],c=[.12,.25,.62],h=[.95,.68,.22],f=[1.12,1.08,1];[[-150,1532,7,40,c],[-172,1545,8.5,56,a],[-160,1561,6,46,h],[-190,1557,7.5,62,c],[-206,1532,6.5,44,a],[-148,1581,6,38,a],[-184,1583,8,52,h],[-207,1577,6,48,c],[-284,1609,7,40,a],[-276,1630,8,46,c],[-287,1647,6.5,38,h],[-235,1631,8,54,a],[-256,1647,6,46,c],[-236,1659,7,50,h],[-265,1663,6,38,a]].forEach(([u,d,p,x,v])=>{i.geo(new ft(p,p*1.04,x,16,1,!0).translate(u,x/2,d),f),i.geo(new ft(p*1.16,p*1.02,3,16).translate(u,x-.5,d),f),i.geo(new fe(p*1.2,p*3.1,16).translate(u,x+1+p*1.55,d),v),r.geo(new ie(p*1.18,.14,4,20).rotateX(Math.PI/2).translate(u,x+1.05,d),[1,.75,.4])})}l&&l(),n(i,e.conc),n(s,e.metal),n(r,xi(.3,2.4),0)}var ve=[.02,.02,.022],Et=[.62,.63,.65],bf=[.72,.5,.18],za=[.022,.022,.024],Oa=(o,t,e,n,i={})=>{let s=t/o.L,r=(n-o.wr)/(o.H-o.wr),l=a=>o.wr+(a-o.wr)*(a>o.wr?r:1);return{...o,L:t,W:e,H:n,wb:o.wb.map(a=>a*s),prof:o.prof.map(([a,c,h,f])=>[a*s,c,l(h),f]),cab:o.cab.map(([a,c,h,f,u])=>[a*s,l(c),l(h),f,u]),belt:l(o.belt||.95),ly:l(o.ly||.68),my:l(o.my||.99),mz:(o.mz??.55)*s,...i}},Gt=(o,t,e,n,i,s,r=8)=>{let l=new L(...t),a=new L(...e).sub(l),c=a.length();o.geo(new ft(n,n,c,r).applyQuaternion(new Jt().setFromUnitVectors(new L(0,1,0),a.normalize())).translate(l.x+a.x*c/2,l.y+a.y*c/2,l.z+a.z*c/2),i,s)};function Ba(o,t){let e=(T,C,A,k)=>({...o(T,C,A),...k}),{sport:n,muscle:i,hyper:s,suv:r}=t,l=e(3.95,1.78,1.5,{wr:.32,wb:[1.2,-1.22],ly:.7,my:1,mz:.62,belt:.96,seats:[.1,-.7],prof:[[-1.975,.4,.95,.8],[-1.9,.28,1.04,.92],[-1.6,.2,1.05,.985],[-.8,.18,.98,1],[0,.18,.955,1],[.8,.18,.95,.997],[1.35,.19,.9,.975],[1.75,.22,.81,.9],[1.9,.26,.73,.8],[1.975,.34,.6,.66]],cab:[[-1.9,1.02,1.08,.86,.8],[-1.72,1.02,1.38,.9,.72],[-1.45,1,1.48,.92,.7],[-.6,.96,1.5,.93,.69],[0,.94,1.5,.93,.69],[.45,.94,1.4,.93,.71],[.85,.93,1.17,.92,.77],[1.2,.92,.94,.9,.83]]}),a=e(4.7,1.9,1.42,{st:1,wr:.35,wb:[1.42,-1.42],ly:.66,my:.98,mz:.78,belt:.93,rim:[.16,.17,.18],prof:[[-2.35,.36,.92,.74],[-2.28,.26,1,.88],[-1.9,.2,1.01,.975],[-1.2,.17,.97,1],[0,.17,.935,1],[1.2,.17,.92,.995],[1.75,.18,.86,.965],[2.12,.2,.77,.88],[2.28,.24,.68,.77],[2.35,.32,.56,.62]],cab:[[-2.15,.985,1.02,.82,.74],[-1.6,.97,1.2,.88,.7],[-.95,.95,1.37,.92,.68],[-.25,.93,1.42,.93,.68],[.35,.92,1.37,.93,.69],[1,.91,1.13,.92,.75],[1.5,.895,.92,.9,.82]]}),c=e(4.5,1.86,1.34,{wr:.345,cal:[.1,.25,.6],ly:.64,my:.95,mz:.42,belt:.9,wb:[1.36,-1.3],seats:[-.1],prof:[[-2.25,.36,.86,.76],[-2.18,.26,.94,.89],[-1.85,.19,.97,.975],[-1.2,.17,.96,1],[-.3,.17,.92,.99],[.6,.17,.905,.99],[1.3,.17,.89,.995],[1.8,.18,.82,.95],[2.1,.21,.72,.86],[2.25,.3,.58,.68]],cab:[[-2,.95,.985,.84,.76],[-1.35,.94,1.16,.88,.7],[-.7,.92,1.31,.91,.68],[-.2,.91,1.34,.92,.68],[.2,.9,1.3,.92,.69],[.65,.9,1.11,.91,.75],[1.1,.89,.91,.89,.81]]}),h={...n,open:1,st:4,L:4.3,W:1.9,H:1.22,lea:[.3,.1,.05],cal:[.7,.05,.04],rim:[.55,.56,.58],seats:[-.25],prof:[[-2.15,.38,.84,.78],[-2.08,.26,.9,.9],[-1.8,.18,.93,.985],[-1.3,.15,.93,1],[-.5,.14,.86,.975],[.3,.14,.83,.97],[.9,.14,.84,.985],[1.35,.14,.82,.99],[1.75,.15,.73,.95],[2.02,.17,.62,.86],[2.15,.22,.48,.68]],wb:[1.3,-1.24],ly:.56,my:.93,mz:.72,belt:.84,ws:[.92,.84,.36,1.18]},f={...i,L:4.75,W:1.98,H:1.27,st:4,scoop:0,cal:[.72,.52,.06],rim:[.3,.3,.32],wb:[1.45,-1.36],ly:.6,my:.94,mz:.22,belt:.88,seats:[-.5],prof:[[-2.375,.38,.86,.8],[-2.3,.26,.93,.92],[-1.95,.18,.965,.99],[-1.35,.15,.97,1],[-.5,.14,.89,.975],[.4,.14,.875,.965],[1.1,.14,.885,.99],[1.6,.15,.83,.98],[2,.17,.73,.91],[2.25,.2,.62,.8],[2.375,.26,.5,.66]],cab:[[-2.1,.94,.965,.8,.72],[-1.5,.92,1.09,.85,.66],[-.95,.9,1.24,.88,.645],[-.5,.885,1.27,.89,.64],[-.1,.88,1.22,.89,.655],[.32,.88,1.05,.88,.71],[.78,.875,.89,.86,.78]]},u={...s,st:4,L:4.6,W:2.04,H:1.14,wing:1.17,prof:[[-2.3,.4,.9,.86],[-2.2,.26,.96,.96],[-1.8,.16,.97,1],[-1.2,.13,.93,1],[-.4,.12,.8,.955],[.4,.12,.735,.95],[1.1,.12,.745,.99],[1.55,.12,.66,.985],[2,.13,.48,.91],[2.3,.15,.34,.8]],cab:[[-1.5,.93,.97,.66,.56],[-.9,.88,1.08,.76,.55],[-.35,.8,1.14,.83,.55],[.05,.765,1.13,.85,.56],[.5,.745,1.03,.86,.6],[1,.735,.87,.85,.68],[1.45,.715,.735,.82,.76]],ly:.47,wb:[1.4,-1.34],belt:.77,rim:[.45,.33,.12]},d={...s,st:1,L:4.85,W:2.1,H:1.08,wing:0,prof:[[-2.42,.46,.8,.74],[-2.3,.28,.88,.9],[-1.95,.16,.92,.99],[-1.35,.12,.91,1],[-.6,.11,.7,.9],[.3,.11,.64,.86],[1,.11,.74,.96],[1.48,.11,.76,1],[1.95,.12,.6,.95],[2.25,.13,.44,.84],[2.42,.17,.33,.66]],cab:[[-2,.88,.9,.3,.22],[-1.3,.86,.99,.48,.36],[-.6,.72,1.07,.66,.46],[-.1,.665,1.08,.72,.48],[.4,.65,1,.74,.52],[.95,.7,.85,.7,.56],[1.45,.745,.765,.6,.52]],ly:.5,my:.83,mz:.85,wb:[1.48,-1.42],belt:.72,rim:[.06,.06,.065],extra(T,C){for(let A of[-1,1])T.tri([A*.02,.98,-.9],[A*.02,1.24,-2.3],[A*.02,.86,-2.3],[A,0,0],[0,0],[0,0],[0,0],[.05,.05,.055],C(1)),T.tri([A*.02,.98,-.9],[A*.02,.86,-2.3],[A*.02,1.24,-2.3],[-A,0,0],[0,0],[0,0],[0,0],[.05,.05,.055],C(1));T.box(0,.12,-2.36,1.5,.14,.12,0,[.03,.03,.034],C(1))}},p=e(5.5,2.02,1.86,{st:3,wr:.42,wb:[1.72,-1.75],ly:.84,my:1.22,mz:1.02,belt:1.09,seats:[.35],prof:[[-2.75,.5,.9,.95],[-2.7,.42,.92,.99],[-.86,.32,.92,1],[-.8,.3,1.12,1],[0,.28,1.1,1],[1.3,.28,1.1,1],[2,.3,1.06,.98],[2.42,.34,1,.93],[2.64,.38,.93,.87],[2.75,.46,.82,.79]],cab:[[-.8,1.11,1.15,.92,.86],[-.76,1.11,1.8,.93,.77],[-.5,1.1,1.86,.94,.76],[.5,1.09,1.86,.94,.76],[.85,1.085,1.76,.94,.77],[1.2,1.08,1.46,.93,.8],[1.62,1.07,1.1,.92,.85]],extra(T,C){for(let A of[-1,1])T.box(A*.965,.86,-1.76,.085,.3,1.92,0,[1,1,1],C(.4));T.box(0,.86,-2.7,1.98,.3,.08,0,[1,1,1],C(.4)),T.box(0,.905,-1.75,1.84,.02,1.84,0,[.035,.035,.038],C(1));for(let A=-4;A<=4;A++)T.box(A*.2,.92,-1.75,.05,.014,1.8,0,[.06,.06,.063],C(1));for(let A of[-1,1])Gt(T,[A*.86,1.14,-.98],[A*.74,1.78,-.92],.032,Et,C(1)),Gt(T,[A*.86,1.14,-1.85],[A*.74,1.76,-.94],.026,Et,C(1));Gt(T,[-.74,1.78,-.92],[.74,1.78,-.92],.032,Et,C(1))}}),x=e(5.2,2.04,2.1,{wr:.36,wb:[1.75,-1.6],ly:.8,my:1.28,mz:1.42,belt:1.12,seats:[.95,0,-.95],prof:[[-2.6,.42,1.12,.93],[-2.54,.3,1.15,.98],[-2.1,.24,1.15,1],[0,.22,1.13,1],[1.4,.22,1.12,.997],[2,.24,1.06,.97],[2.38,.27,.94,.9],[2.54,.31,.82,.82],[2.6,.38,.7,.74]],cab:[[-2.56,1.13,1.17,.95,.92],[-2.5,1.13,1.96,.96,.86],[-2.3,1.13,2.08,.97,.85],[-1,1.12,2.1,.97,.85],[.95,1.11,2.1,.97,.85],[1.35,1.11,1.96,.96,.86],[1.8,1.09,1.55,.95,.88],[2.2,1.04,1.07,.93,.89]]}),v=Oa(r,5.25,2.08,1.88,{st:3,rim:[.62,.63,.65],wr:.42,extra(T,C){for(let A of[-1,1])Gt(T,[A*.66,1.9,-1.95],[A*.66,1.9,.35],.02,Et,C(1)),T.box(A*1,.3,0,.16,.05,1.9,0,Et,C(1))}}),R=Oa(o(4.95,1.9,1.47),5.4,1.98,1.5,{st:3,rim:[.62,.63,.65],wr:.37,seats:[.1,-.95]}),_=(T,C)=>{for(let A of[-1,1]){let k=A*.93,g=1,m=[[k,g,-.9],[k,1.27,-2.55],[k,1.22,-2.74],[k,.9,-2.74],[k-A*.12,g,-.9],[k-A*.05,1.27,-2.55],[k-A*.05,1.22,-2.74],[k-A*.16,.9,-2.74]],w=[[0,0],[0,0],[0,0],[0,0]],b=[1,1,1],I=(S,V,D,z,N)=>A>0?T.quad(m[S],m[V],m[D],m[z],N,w,b,C(.4)):T.quad(m[z],m[D],m[V],m[S],N,w,b,C(.4));I(0,3,2,1,[A,0,0]),I(4,5,6,7,[-A,.2,0]),I(0,1,5,4,[0,1,.1]),I(1,2,6,5,[0,1,0]),I(2,3,7,6,[0,0,-1]),T.geo(new fe(.055,.17,12).rotateX(-1.5708).translate(k-A*.04,1.12,-2.78),[1,.05,.03],C(8))}},y=e(5.5,2,1.36,{open:1,st:2,white:1,wr:.36,rim:Et,lea:[.75,.7,.62],wb:[1.62,-1.45],ly:.74,my:1.1,mz:.98,belt:.98,seats:[.05,-.72],ws:[1.18,.98,.72,1.36],prof:[[-2.75,.45,.92,.86],[-2.65,.34,1,.95],[-2.2,.24,1.02,.985],[-1.2,.22,.99,1],[0,.22,.975,1],[1.2,.22,.985,1],[2.1,.24,.97,.985],[2.55,.3,.92,.94],[2.75,.4,.8,.88]],extra(T,C,A){_(T,C);for(let k of[2.82,-2.8]){let g=new Ne(.075,1.72,4,A?12:6).rotateZ(1.5708).translate(0,.42,k);T.geo(g,Et,C(1))}for(let k of[-1,1])T.geo(new wt(.09,10,8).scale(1,1,1.4).translate(k*.45,.47,2.9),Et,C(1))}}),M=e(5.3,2,1.32,{st:2,wr:.315,rim:bf,sp:9,wb:[1.58,-1.4],ly:.66,my:1,mz:.62,belt:.92,seats:[0,-.85],prof:[[-2.65,.36,.88,.88],[-2.58,.24,.94,.955],[-2.1,.17,.96,.99],[-1.2,.15,.945,1],[0,.15,.925,1],[1.2,.15,.93,1],[2.05,.16,.9,.985],[2.5,.2,.85,.945],[2.65,.3,.74,.88]],cab:[[-1.75,.93,.96,.88,.82],[-1.25,.93,1.2,.9,.75],[-.95,.92,1.3,.91,.72],[-.3,.915,1.32,.92,.715],[.25,.91,1.3,.92,.72],[.6,.91,1.14,.91,.76],[1,.905,.925,.9,.83]],extra(T,C,A){for(let k of[2.71,-2.69])T.geo(new Ne(.055,1.74,4,A?10:6).rotateZ(1.5708).translate(0,.36,k),Et,C(1))}}),U=e(3.9,1.86,1.42,{bare:1,st:2,wr:.36,white:1,rim:[.55,.06,.05],wb:[1.42,-1.25],ly:.92,mir:0,belt:1.1,seats:[-.55],prof:[[-1.8,.46,1,.52],[-1.72,.38,1.1,.62],[-.9,.34,1.12,.66],[0,.34,1.11,.62],[.5,.4,1.1,.5],[.62,.62,1.09,.44],[1.5,.64,1.07,.36],[1.62,.62,1.06,.34]],cab:[[-1.45,1.1,1.14,.58,.52],[-1.25,1.1,1.36,.61,.52],[-.8,1.1,1.42,.62,.52],[-.2,1.1,1.41,.6,.52],[.05,1.1,1.32,.59,.52],[.18,1.1,1.12,.57,.53]],extra(T,C,A){let k=C(1);for(let g of[-1,1]){Gt(T,[g*.3,.46,1.9],[g*.42,.4,-1.7],.045,ve,k),T.geo(new wt(.12,14,10).scale(1,1,.8).translate(g*.44,.92,1.56),Et,k),T.geo(new Ht(.095,16).translate(g*.44,.92,1.662),[1,.95,.85],C(8)),T.geo(new Ht(.05,12).rotateY(Math.PI).translate(g*.34,.72,-1.83),[1,.04,.03],C(8));for(let m=0;m<4;m++)Gt(T,[g*.2,.82,.72+m*.17],[g*.42,.66,.62+m*.17],.028,Et,k);Gt(T,[g*.44,.62,1.2],[g*.52,.34,-1.5],.045,Et,k)}Gt(T,[-.86,.36,1.42],[.86,.36,1.42],.04,Et,k),Gt(T,[-.86,.36,-1.25],[.86,.36,-1.25],.05,ve,k),T.box(0,.62,1.05,.4,.3,.66,0,[.3,.3,.31],k),T.box(0,1.06,1,.24,.16,.34,0,Et,k)}}),P=e(3.4,1.9,1.62,{bare:1,open:1,cage:1,wr:.42,rim:[.7,.55,.08],wb:[1.15,-1.12],ly:.74,mir:0,belt:.88,lea:[.05,.05,.055],seats:[-.2],prof:[[-1.55,.5,.8,.4],[-1.4,.4,.88,.52],[-.7,.34,.9,.7],[.1,.34,.88,.7],[.7,.38,.86,.56],[1.3,.46,.76,.4],[1.6,.52,.66,.3]],extra(T,C){let A=C(1),k=[.75,.75,.74],g=.03;for(let m of[-1,1]){let w=[[m*.52,.84,.72],[m*.5,1.56,.16],[m*.5,1.6,-.62],[m*.42,.86,-1.36]];for(let b=0;b<3;b++)Gt(T,w[b],w[b+1],g,k,A);Gt(T,[m*.6,.7,-.62],w[2],g,k,A),Gt(T,[m*.6,.66,.62],[m*.6,.66,-.62],g,k,A),Gt(T,[m*.3,.5,1.15],[m*.86,.42,1.15],.04,ve,A),Gt(T,[m*.3,.5,-1.12],[m*.86,.42,-1.12],.045,ve,A),Gt(T,[m*.34,.86,1],[m*.8,.46,1.12],.03,[.75,.1,.06],A),Gt(T,[m*.36,.96,-1],[m*.8,.48,-1.08],.035,[.75,.1,.06],A),T.geo(new ft(.1,.1,.09,14).rotateX(1.5708).translate(m*.26,1.68,.12),ve,A),T.geo(new Ht(.085,14).translate(m*.26,1.68,.167),[1,.94,.8],C(8)),T.box(m*.3,.72,-1.52,.12,.06,.03,0,[1,.04,.03],C(8))}for(let m of[.16,-.62])Gt(T,[-.5,m>0?1.56:1.6,m],[.5,m>0?1.56:1.6,m],g,k,A);Gt(T,[-.5,1.6,-.62],[.42,.86,-1.36],.02,k,A),T.box(0,.56,-1.36,.62,.42,.42,0,[.22,.22,.23],A);for(let m of[-1,1])Gt(T,[m*.2,.9,-1.45],[m*.26,1.1,-1.72],.045,Et,A);T.geo(new ft(.34,.34,.2,20).rotateX(1.35).translate(0,1.18,-1.28),za,A)}});return{hatch:l,lumo:a,coupe:c,roadster:h,gt:f,wedge:u,orbita:d,pickup:p,van:x,regent:v,magnat:R,classic:y,reina:M,rusty:U,duna:P,chopper:{moto:1,bk:"chopper",L:2.45,W:.86,H:1.25,wr:.33,sit:-.1},kobra:{moto:1,bk:"kobra",L:2.05,W:.74,H:1.12,wr:.325},piccola:{moto:1,bk:"piccola",L:1.8,W:.68,H:1.1,wr:.25,sit:-.04}}}function ka(o,t,e){let n=o.bk,i=n==="chopper"?.92:n==="piccola"?.62:.7,s=n==="chopper"?-.72:n==="piccola"?-.6:-.68,r=o.wr,l=y=>({aK:[y],aD:[o.L/2,.36,r,.7],aE:[i,s,.8,o.H]}),a=l(.4),c=l(1),h=l(2),f=[1,1,1],u=y=>Math.max(5,Math.round(y*(t?1:.5))),d=(y,M,U,P,T=c)=>Gt(e,y,M,U,P,T,u(10)),p=(y,M,U,P,T,C,A,k,g)=>e.geo(new wt(y,u(20),u(14)).scale(M,U,P).translate(T,C,A),k,g),x=n==="chopper"?Et:n==="piccola"?[.5,.5,.52]:[.1,.1,.11];for(let[y,M]of[[i,n==="chopper"?.048:.058],[s,n==="chopper"?.105:n==="piccola"?.058:.092]]){e.geo(new ie(r-.06,M,u(12),u(34)).rotateY(Math.PI/2).translate(0,r,y),za,h),e.geo(new ie(r-.125,.02,u(8),u(30)).rotateY(Math.PI/2).translate(0,r,y),x,c),e.geo(new ft(.045,.045,.15,u(12)).rotateZ(Math.PI/2).translate(0,r,y),Et,c);let U=n==="chopper"?t?16:6:n==="piccola"?3:5;for(let P=0;P<U;P++){let T=P/U*6.2832;d([0,r,y],[0,r+Math.cos(T)*(r-.13),y+Math.sin(T)*(r-.13)],n==="chopper"?.005:n==="piccola"?.03:.015,x,h)}if(n!=="piccola")for(let P of y>0?[-1,1]:[1])e.geo(new ft(.135,.135,.008,u(22)).rotateZ(Math.PI/2).translate(P*.075,r,y),Et,c)}let v=(y,M,U,P)=>{p(P*1.15,1,1,.9,y,M,U-.03,Et,c),e.geo(new Ht(P,u(18)).translate(y,M,U+P*.92),[1,.96,.88],l(8))},R=(y,M,U=.12)=>e.geo(new Bt(U,.04,.03).translate(0,y,M),[1,.03,.02],l(8)),_=(y,M,U=Et)=>{e.box(0,M,y,.26,.22,.34,0,[.12,.12,.13],c);for(let P of[-.45,.45])for(let T=0;T<5;T++)e.geo(new ft(.085,.085,.018,u(14)).translate(0,.02+T*.034,0).rotateX(P).translate(0,M+.23,y),U,c)};if(n==="chopper"){for(let y of[-1,1])d([y*.09,r,i],[y*.09,.98,.42],.024,Et),d([y*.09,.98,.42],[y*.16,1.1,.36],.013,Et),d([y*.16,1.1,.36],[y*.36,1.06,.18],.013,Et),d([y*.28,1.075,.25],[y*.38,1.055,.16],.021,ve),d([y*.12,r,s],[y*.13,.42,.3],.02,Et),d([y*.13,.36,.42],[y*.24,.36,.42],.018,Et);d([0,.4,.34],[0,.94,.4],.03,f,a),d([0,.92,.38],[0,.62,-.42],.03,f,a),p(.2,.72,.62,1.45,0,.86,.12,f,a),p(.2,.8,.3,1.2,0,.68,-.34,ve,c),p(.16,.7,.3,1,0,.8,-.62,ve,c),_(.06,.38),e.geo(new ie(r+.055,.05,u(8),u(16),2).rotateY(Math.PI/2).rotateX(-.25).scale(1.7,1,1).translate(0,r,s),f,a);for(let y of[.32,.41])d([.17,y,.16],[.18,y-.04,-.98],.032,Et);v(0,.97,.52,.075),R(.74,-.98)}else if(n==="kobra"){for(let y of[-1,1])d([y*.1,r,i],[y*.1,.9,.46],.027,[.72,.5,.18]),d([y*.09,r,s],[y*.1,.46,-.1],.032,[.16,.16,.17]),d([y*.12,.93,.44],[y*.33,.93,.34],.018,ve),p(.055,1.2,.7,.35,y*.36,1.1,.46,ve,c),d([y*.18,.98,.5],[y*.34,1.09,.46],.008,ve),p(.2,.3,1.55,1.75,y*.15,.62,.3,f,a),e.geo(new wt(.05,u(12),u(8)).scale(1.6,.42,.6).rotateZ(-y*.35).translate(y*.095,.86,.735),[1,.96,.88],l(8));p(.2,.86,.66,1.35,0,.86,.1,f,a),p(.2,.98,1,1.35,0,.84,.5,f,a),e.geo(new wt(.17,u(16),u(10),0,6.283,0,1.4).scale(.8,1,.95).rotateX(.55).translate(0,.99,.5),[.012,.014,.018],c),p(.2,.75,.3,1,0,.8,-.26,ve,c),p(.2,.62,.55,1.9,0,.86,-.56,f,a),d([0,.6,-.1],[0,.82,-.52],.045,[.12,.12,.13]),p(.2,.5,.9,1.2,0,.4,.12,f,a),_(.02,.36,[.2,.2,.21]),d([.12,.34,-.1],[.19,.62,-.72],.06,[.14,.14,.15]),e.geo(new ie(r+.01,.03,u(8),u(14),1.4).rotateY(Math.PI/2).rotateX(-.75).scale(2.2,1,1).translate(0,r,i),f,a),R(.88,-.93)}else{for(let y of[-1,1])d([y*.05,1,.44],[y*.32,1.02,.36],.015,Et),d([y*.24,1.02,.385],[y*.34,1.02,.35],.023,ve),d([y*.2,1.02,.4],[y*.27,1.2,.42],.007,Et),p(.055,.9,.9,.3,y*.28,1.23,.42,Et,c),p(.2,.55,.82,1.35,y*.13,.52,-.52,f,a);d([0,r,i],[0,.98,.44],.035,Et),p(.2,1.35,1.7,.3,0,.66,.42,f,a),e.box(0,.3,.12,.36,.05,.62,0,f,a),p(.2,.9,.95,1.5,0,.58,-.46,f,a),p(.2,.78,.32,1.55,0,.8,-.36,[.34,.16,.08],c),p(.2,.62,.5,.75,0,.94,.48,f,a),e.geo(new ie(r+.03,.05,u(8),u(16),2.6).rotateY(Math.PI/2).rotateX(.15).scale(1.5,1,1).translate(0,r,i),f,a),v(0,.95,.6,.06),R(.66,-.8)}return e.build()}var Mi=(o,t=0,e=1)=>Math.max(t,Math.min(e,o)),Zt=(o,t,e)=>o+(t-o)*e,sn=(o,t,e)=>{let n=Mi((e-o)/(t-o));return n*n*(3-2*n)},_i=[[0,0],[0,0],[0,0],[0,0]],Sf=[.25,.3,.1,.15,.36,.32,.13,.22],wf=(o,t,e,n,i)=>.5*(2*t+(e-o)*i+(2*o-5*t+4*e-n)*i*i+(3*t-o-3*e+n)*i*i*i),Ns=(o,t)=>{let e=0;for(;e<o.length-2&&o[e+1][0]<t;)e++;let n=o[Math.max(0,e-1)],i=o[e],s=o[e+1],r=o[Math.min(o.length-1,e+2)],l=Mi((t-i[0])/(s[0]-i[0]||1));return i.map((a,c)=>c?Mi(wf(n[c],a,s[c],r[c],l),Math.min(a,s[c])-.006,Math.max(a,s[c])+.006):t)},ro=[[.9,0],[.955,.05],[.982,.15],[.985,.3],[.992,.46],[1,.6],[.999,.69],[.988,.755],[.966,.8],[.93,.868],[.875,.93],[.8,.978],[.71,.997],[.62,.994],[.46,1.006],[.24,1.02],[0,1.025]],Ef=[0,2,5,7,9,11,13,16],Ha=5;function Ga(o,t,e,n,i){let{L:s,W:r,H:l,prof:a,wb:c,wr:h}=t,f=r/2,u=s/2,d=t.face??[0,1,2,3,4][t.st||0],p=Sf[d],x=t.tailc??[.15,.17,.07,.07,.16,.15,.09,.13][d],v=t.ly||.68,R=l>1.7,_=l<1.3,y=[1,1,1],M=e?ro.map((E,G)=>G):Ef,U=t.yn??(R?.34:_?.15:.22),P=t.bow??(d===3||d===2||d===6?.05:.085),T=E=>{let[,G,O,B]=Ns(a,E),q=sn(u-.95,u,E),X=sn(u-.8,u,-E);if(G=Zt(G,Math.min(G,U),sn(u-.5,u-.05,E)),G=Zt(G,Math.min(G,U+.06),sn(u-.5,u-.05,-E)),u-E<.9){let ut=v+(d===3?.13:.068)+.15*(u-E),ht=ut-O;O+=ht>.05?ht:ht>-.05?(ht+.05)**2/.2:0}B=Zt(B,Math.max(B,.965),q*.85),B=Zt(B,Math.max(B,.97),X*.8);let Z=(ut,ht)=>{let pt=Math.abs(E-ut)/ht;return pt<1?.5+.5*Math.cos(pt*Math.PI):0},j=Math.max(Z(c[0],h+.42),Z(c[1],h+.46)),tt=Z(c[0],h+.55),st=Z(c[1],h+.6),ot=sn(c[1]+h+.02,c[1]+h+.55,E)*sn(c[0]-h-.02,c[0]-h-.5,E),rt=t.sculpt??(d===2?.35:_?1.25:1);return M.map(ut=>{let[ht,pt]=ro[ut],xt=f*B*ht,_t=G+(O-G)*pt,Tt=pt<.9?Math.sin(Mi((pt+.05)/.95)*Math.PI)**.7:0;xt+=j*Tt*(_?.034:.024)*rt,pt>.1&&pt<.62&&(xt-=ot*Math.sin((pt-.1)/.52*Math.PI)*.045*rt),pt<.12&&(xt+=ot*.012*rt),ht>.5&&ht<.97&&pt>.79&&(_t+=(tt*.032+st*.026)*rt*Math.sin((ht-.5)/.47*Math.PI)*(_?1.3:.8));for(let ue of c){let Ct=h+.055,At=E-ue,F=h+Ct+(_?.032:.036)-At*At/(2.1*Ct),W=G+(O-G)*.978;F>W&&(_t+=(F-W)*sn(.45,.9,pt)*(ht>.66?1:.42+.58*sn(.12,.66,ht)))}let Ot=Math.min(1.05,xt/f)**2.3;return[xt,_t,E-p*q*Ot+x*X*Ot]})},A=(()=>{let E=new Set([-u,u]),G=e===2?1:e?2.3:6.5,O=(X,Z,j)=>{let tt=Math.max(1,Math.round((Z-X)/j));for(let st=0;st<=tt;st++)E.add(+(X+(Z-X)*st/tt).toFixed(4))};O(-u,-u+.5,.055*G),O(u-.55,u,.055*G),O(-u+.5,u-.55,.1*G);for(let X of a)E.add(X[0]);let B=[...E].sort((X,Z)=>X-Z),q=[];for(let X of B)(!q.length||X-q[q.length-1]>.014||X===u)&&q.push(X);return q})().map(T),k=(E,G,O)=>{let B=E[Math.max(0,G-1)][O],q=E[Math.min(E.length-1,G+1)][O],X=E[G][Math.max(0,O-1)],Z=E[G][Math.min(E[G].length-1,O+1)],j=[q[0]-B[0],q[1]-B[1],q[2]-B[2]],tt=[Z[0]-X[0],Z[1]-X[1],Z[2]-X[2]];E.mid&&O===E[G].length-1&&(tt[1]=0,tt[2]=0);let st=[tt[1]*j[2]-tt[2]*j[1],tt[2]*j[0]-tt[0]*j[2],tt[0]*j[1]-tt[1]*j[0]],ot=Math.hypot(...st);return ot>1e-9?st.map(rt=>rt/ot):null},g=(E,G,O,B=1,q)=>{let X=E.map((J,Y)=>J.map((et,Q)=>{let it=k(E,Y,Q);return it?it=it.map(at=>at*B):it=[0,0,q||1],it})),Z=n(G),[j,tt,st]=O,[ot,rt,ut,ht]=Z.aD,[pt,xt,_t,Tt]=Z.aE,[Ot,ue,Ct,At]=Z.aF,F=o.x.aK,W=o.x.aD,K=o.x.aE,$=o.x.aF;for(let J=0;J<E.length-1;J++)for(let Y=0;Y<E[J].length-1;Y++)for(let et of[1,-1]){let Q=[[J,Y],[J+1,Y],[J+1,Y+1],[J,Y+1]],it=et*B>0?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(let at of it){let[lt,dt]=Q[at],Pt=E[lt][dt],Ft=X[lt][dt];o.p.push(Pt[0]*et,Pt[1],Pt[2]),o.n.push(Ft[0]*et,Ft[1],Ft[2]),o.u.push(0,0),o.c.push(j,tt,st),F.push(G),W.push(ot,rt,ut,ht),K.push(pt,xt,_t,Tt),$.push(Ot,ue,Ct,At)}}};A.mid=1,g(A,i,y);let m=M.map((E,G)=>[ro[E][0],G]).filter((E,G)=>M[G]>=Ha).map(([,E])=>E),w=(E,G)=>{for(let O=0;O<E.length-1&&M[O+1]<=Ha;O++)if(G>=E[O][0]&&G<=E[O+1][0]+1e-6)return Zt(E[O][1],E[O+1][1],(G-E[O][0])/Math.max(1e-5,E[O+1][0]-E[O][0]));return E[0][1]},b=e===2?14:e?6:2,I=(E,G,O)=>{let B=[];for(let q=0;q<=b;q++){let X=Math.sin((q/b*2-1)*Math.PI/2);B.push(m.map(Z=>{let[j,tt,st]=E[Z],ot=Math.min(tt,w(E,j)),rt=(ot+tt)/2,ut=(tt-ot)/2,ht=Math.pow(1-Math.abs(X)**3,1/2.4)*(1-(j/E[m[0]][0])**8);return[j,rt+ut*X,st+G*O*ht*Math.min(1,ut/.14)]}))}return B.mid=1,g(B,i,y,-G,G),B},S=I(A[A.length-1],1,P),V=I(A[0],-1,t.bowt??.045),D=new Map,z=(E,G)=>{let O=Math.round(E*1e4),B=D.get(O);B||D.set(O,B=T(E));for(let q=0;q<B.length-1;q++)if(G>=B[q][1]&&G<=B[q+1][1])return Zt(B[q][0],B[q+1][0],(G-B[q][1])/Math.max(1e-5,B[q+1][1]-B[q][1]));return G<B[0][1]?B[0][0]:B[M.length>9?9:4][0]};for(let E of c){let G=h+.055,O=e===2?36:e?14:6,B=Math.max(Ns(a,E)[1],U)-.01,q=Math.asin(Mi((B-h)/G,-.9,.9)),X=Math.PI-q,Z=n(1.5),j=[.012,.012,.014];for(let tt=0;tt<O;tt++){let st=[tt,tt+1].map(pt=>{let xt=Zt(q,X,pt/O),_t=h+Math.sin(xt)*G,Tt=E+Math.cos(xt)*G;return{a:xt,y:_t,z:Tt,x:z(Tt,_t)}}),ot=(st[0].a+st[1].a)/2,rt=[0,-Math.sin(ot),-Math.cos(ot)],ut=.016,ht=f-.34;for(let pt of[1,-1]){let xt=(_t,Tt,Ot,ue,Ct,At=0,F=0)=>{let W=(et,Q,it)=>[pt*Q(et),et.y-Math.sin(et.a)*it,et.z-Math.cos(et.a)*it],K=[W(st[0],_t,At),W(st[1],_t,At),W(st[1],Tt,F),W(st[0],Tt,F)],$=[Ot*pt,rt[1],rt[2]],J=Math.hypot(...$),Y=$.map(et=>et/J);pt>0?o.quad(K[0],K[3],K[2],K[1],Y,_i,ue,Ct):o.quad(K[0],K[1],K[2],K[3],Y,_i,ue,Ct)};e&&(xt(_t=>_t.x+.001,_t=>_t.x-.004,.9,y,n(.46),0,.012),xt(_t=>_t.x-.004,_t=>_t.x-.03,0,y.map(_t=>_t*.16),n(.46),.012,.012)),xt(_t=>_t.x-(e?.03:0),()=>ht,0,j,Z,e?.004:0,0)}}for(let tt of[1,-1])o.geo(new Ht(G,O).rotateY(tt*Math.PI/2).translate(tt*(f-.34),h,E),j,Z)}let N=(E,G,O,B,q,X,Z,j,tt=1)=>{let st=e===2?14:7,ot=f*Z,rt=ut=>{let ht=E[0],pt=ht[ht.length-1][2];for(let xt=0;xt<ht.length-1;xt++)if(ut<=ht[xt][0]&&ut>=ht[xt+1][0]){pt=Zt(ht[xt][2],ht[xt+1][2],(ht[xt][0]-ut)/Math.max(1e-5,ht[xt][0]-ht[xt+1][0]));break}return pt};for(let ut=-st;ut<st;ut++){let ht=ot*ut/st,pt=ot*(ut+1)/st,xt=rt(Math.abs(ht))+G*q,_t=rt(Math.abs(pt))+G*q,Tt=G*X,Ot=[[ht,O,xt],[pt,O,_t],[pt,O+B,_t-G*.004],[ht,O+B,xt-G*.004],[ht,O+B,xt-Tt],[pt,O+B,_t-Tt],[ht,O,xt-Tt],[pt,O,_t-Tt]],ue=[-(_t-xt)/(pt-ht)*G,.1,1].map((At,F)=>F===2?G:F?At:At*G),Ct=(At,F,W,K,$)=>G>0?o.quad(Ot[At],Ot[F],Ot[W],Ot[K],$,_i,j,n(tt)):o.quad(Ot[K],Ot[W],Ot[F],Ot[At],$,_i,j,n(tt));Ct(0,1,2,3,ue),Ct(3,2,5,4,[0,1,0]),Ct(6,7,1,0,[0,-1,0])}},H=[.016,.016,.018];if(e&&d!==2){if(N(S,1,U-.035,.03,_?.05:.012,.22,.8,H),(_||d===1)&&(N(V,-1,U+0,.03,.03,.3,.8,H),e===2))for(let E=-2;E<=2;E++)o.box(E*f*.22,U-.02,-u+.14,.012,.13,.34,0,H,n(1));if(!R&&e===2)for(let E of[-1,1]){let O=c[0]-h-.1,B=c[1]+h+.1;for(let q=0;q<6;q++){let X=Zt(B,O,q/6),Z=Zt(B,O,(q+1)/6),j=Ns(a,(X+Z)/2)[1],tt=z(X,j+.02),st=z(Z,j+.02);o.quad(...E>0?[[tt+.03,j-.01,X],[tt-.02,j+.012,X],[st-.02,j+.012,Z],[st+.03,j-.01,Z]]:[[-st-.03,j-.01,Z],[-st+.02,j+.012,Z],[-tt+.02,j+.012,X],[-tt-.03,j-.01,X]],[E*.3,.95,0],_i,H,n(1))}}}return{sec:T,wide:z,nose:S,tail:V,F:d,yn:U,ev:Ns}}function Va(o,t,e,n,i,s){let{wr:r}=t,l=t.W/2,a=e===2?44:e?18:10,c=w=>w.map(b=>new ct(...b)),h=t.rim||[.52,.53,.55],f=[.022,.022,.024],u=l-.012,d=w=>w.applyMatrix4(new It().makeRotationZ(-s*Math.PI/2)).translate(s*u,r,i),p=n(2),x=t.rs||(t.H<1.3?.74:.7),v=r*x,R=[[v,-.006],[r*.9,.012],[r*.97,-.006],[r,-.04],[r,-.2]],_=[[v-.004,-.018],[v+.004,.002],[Zt(v,r,.3),.013],[Zt(v,r,.6),.013],[Zt(v,r,.82),.003],[r*.985,-.014],[r*.998,-.034],[r,-.06],[r,-.19],[r*.985,-.225],[r*.85,-.24]];if(o.geo(d(new Kt(c(e?_:R).reverse(),a)),f,p),!e){o.geo(d(new Ht(v,10).rotateX(-Math.PI/2).translate(0,-.035,0)),[.03,.03,.032],p);for(let w=0;w<5;w++)o.geo(d(new Bt(r*.16,.01,v*.92).translate(0,-.02,v*.5).rotateY(w*1.25664)),h.map(b=>b*.75),p);return}o.geo(d(new Kt(c([[v*.9,-.17],[v*.915,-.05],[v*.94,-.02],[v*.965,-.006],[v,-.002],[v+.004,-.012]]),a)),h,p),o.geo(d(new Ht(v*.93,a).rotateX(-Math.PI/2).translate(0,-.165,0)),[.012,.012,.014],n(1.5)),o.geo(d(new ft(v*.76,v*.76,.02,a).translate(0,-.115,0)),[.3,.3,.31],p),o.geo(d(new ft(v*.33,v*.36,.05,20).translate(0,-.095,0)),[.06,.06,.064],p);{let w=t.cal||[.16,.16,.17],b=i>0?-2.62:-.52,I=e===2?6:3,S=new Kt(c([[v*.44,-.1],[v*.45,-.068],[v*.5,-.06],[v*.78,-.06],[v*.84,-.072],[v*.85,-.13]]),I,0,1.15);S.rotateY(s>0?b+1.5708+2.6:-b-.95-1.5708+2.6+1);let V=d(S);o.geo(V,w,n(1.5))}t.white&&o.geo(d(new Kt(c([[Zt(v,r,.18),.0145],[Zt(v,r,.62),.0155]]).reverse(),a)),[.85,.84,.8],p);let y=t.sp||(t.H<1.2?10:t.H>1.7?6:(t.face===6,5)),M=t.twin??y<=6,U=e===2?6:2,P=r*(M?.1:1.05/y),T=r*(M?.075:.72/y),C=t.dish??.034,A=r*.1,k=w=>-.012-C*Math.pow(1-w,1.7)+(w>.86?.004*(w-.86)/.14:0),g=[],m=(w,b,I,S)=>{let V=[b[0]-w[0],b[1]-w[1],b[2]-w[2]],D=[S[0]-w[0],S[1]-w[1],S[2]-w[2]],z=[V[1]*D[2]-V[2]*D[1],V[2]*D[0]-V[0]*D[2],V[0]*D[1]-V[1]*D[0]],N=Math.hypot(...z)||1;g.push([w,b,I,S,z.map(H=>H/N)])};for(let w=0;w<y;w++)for(let b of M?[-1,1]:[0]){let I=w/y*6.2832,S=Math.cos(I),V=Math.sin(I),D=N=>{let H=N/U,E=Zt(A,v*.955,H),G=Zt(P,T,H)*(1+.5*Math.pow(H,9)),O=k(H),B=b*r*Zt(.055,M?.17:0,H),q=(X,Z)=>{let j=B+X;return[j*S+E*V,O+Z,-j*V+E*S]};return[q(-G/2,-.03),q(-G*.34,0),q(G*.34,0),q(G/2,-.03)]},z=D(0);for(let N=1;N<=U;N++){let H=D(N);for(let E=0;E<3;E++)m(z[E],H[E],H[E+1],z[E+1]);z=H}}{let w=new Wt,b=[],I=[],S=[];for(let[V,D,z,N,H]of g){b.push(...V,...D,...z,...V,...z,...N);for(let E=0;E<6;E++)I.push(...H),S.push(0,0)}w.setAttribute("position",new Mt(b,3)),w.setAttribute("normal",new Mt(I,3)),w.setAttribute("uv",new Mt(S,2)),o.geo(d(w),h,p)}if(o.geo(d(new Kt(c([[r*.175,-.07],[r*.165,-.046],[r*.13,-.036],[r*.085,-.034]]),e===2?20:12)),h,p),o.geo(d(new ft(r*.088,r*.088,.014,16).translate(0,-.036,0)),[.03,.03,.033],p),e===2)for(let w=0;w<5;w++){let b=w*1.25664+.3;o.geo(d(new ft(.0085,.0085,.016,6).translate(Math.sin(b)*r*.128,-.036,Math.cos(b)*r*.128)),[.55,.55,.57],p)}}function Wa(o,t,e,n,i,s,r,l){let a=t.H>1.7?1.35:t.H<1.25?.88:1,c=new wt(1,e===2?20:10,e===2?14:7),h=c.attributes.position,f=(p,x)=>Math.sign(p)*Math.abs(p)**x;for(let p=0;p<h.count;p++){let x=f(h.getX(p),.72),v=f(h.getY(p),.72),R=h.getZ(p);R=R<0?R*.1:f(R,.85),h.setXYZ(p,x*.108*a*(1-.18*v*0),v*(.066+.012*x*i)*a,R*.088*a-x*i*.022)}c.computeVertexNormals(),c.translate(i*(s+.145*a),r+.03*a,l),o.geo(c,[1,1,1],n(.4));let u=new Ht(1,e===2?20:10),d=u.attributes.position;for(let p=0;p<d.count;p++)d.setXYZ(p,f(d.getX(p),.72)*.094*a,f(d.getY(p),.72)*.055*a,0);u.rotateY(Math.PI).translate(0,0,-.0125*a),u.rotateY(i*.24),u.translate(i*(s+.145*a),r+.03*a,l),o.geo(u,[.46,.5,.55],n(1)),o.box(i*(s+.02),r-.05*a,l+.01,.15*a,.03,.055,0,[.018,.018,.02],n(1))}var qa=`{ float cx=ax/hw,ly=vE.z,mid=(vE.x+vE.y)*.5; int F=int(vF.x+.5),R=int(vF.y+.5); vec3 rd=normalize(o-vCo); float sx=o.x<0.?-1.:1.; kR=.24;
  #define AA(d) smoothstep(px,-px,d)
  #define LG(x) (1.-smoothstep(.0028,.0028+px,abs(x)))*clamp(.0056/px,.25,1.)
  if(K<.3){ float d1=length(vec2(o.z-vE.x,o.y-wr)),d2=length(vec2(o.z-vE.y,o.y-wr)),d=min(d1,d2); if(d<wr+.055&&ax>hw*.5&&abs(n.y)<.94) discard;
    bool fz=o.z>vE.x+wr+.07,bz=o.z<vE.y-wr-.07; float dz=mid+.12+(f>3.?.35:.12),s=sd*step(.28,o.y)*step(o.y,bl+.03),two=vE.w<1.3?0.:1.;
    /* gaps between the panels: doors, bonnet, boot, bumpers, the flap of the tank */
    float zd=vE.x-wr-.24+.07*(o.y-.5); gap+=s*(LG(o.z-dz)+LG(o.z-zd)+two*LG(o.z-(vE.y+wr+.10+.35*smoothstep(.55,.9,o.y)))); gap+=sd*LG(o.y-.30)*step(o.z,zd)*step(vE.y+wr+.10,o.z);
    float hy=step(.35,n.y); gap+=hy*step(0.,o.z)*LG(ax-hw*mix(.80,.66,smoothstep(f-1.5,f-.2,o.z)))*step(zd-.1,o.z)*step(o.y,bl+.06); gap+=LG(o.y-(ly-.085))*step(.55,cx)*(fz?1.:0.)*step(.35,abs(n.x));
    float bt=-f+(vE.w>1.7?.06:.11)+.16*pow(cx,2.3); gap+=hy*step(o.z,-.4)*LG(ax-hw*.70)*step(bt,o.z)*step(o.z,vE.y+.3)*step(ly,o.y)*(vE.w>1.7?0.:1.); gap+=(bz?1.:0.)*LG(o.y-(vF.z-.115))*(R==3?0.:1.);
    { float r=abs(length(vec2(o.z-vE.y+.02,o.y-bl+.135))-.068); gap+=sd*(o.x>0.?1.:0.)*(1.-smoothstep(.002,.002+px,r))*.8; }
    diffuseColor.rgb*=1.-.86*clamp(gap,0.,1.);
    /* handles: a bar of the same paint over a dark hollow */
    { float h=1e3,y=o.y-(bl-.135); h=bx(vec2(o.z-(dz+.10),y),vec2(.085,.014),.012); if(two>.5) h=min(h,bx(vec2(o.z-(vE.y+wr+.38),y),vec2(.085,.014),.012)); if(f>3.||F==3) ; float hh=AA(h)*sd; float sh=sd*smoothstep(.022,.0,h)*step(y,.012)*(1.-hh); diffuseColor.rgb*=1.-.75*sh; diffuseColor.rgb=mix(diffuseColor.rgb,F==2||F==3?vec3(.62,.63,.65):diffuseColor.rgb*1.15+.012,hh); if(hh>.5&&(F==2||F==3)) kR=.06; }
    /* sill, arches, shadow under the swell */
    float sill=AA(o.y-(F==2?.25:.285)); if(sd>.3&&!fz&&!bz){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016),sill); kR=mix(kR,.6,sill); } if(F==3&&sd>.3){ float cl=step(d,wr+.115)*step(o.y,bl-.03); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018),cl); kR=mix(kR,.7,cl); }
    diffuseColor.rgb*=mix(.50,1.,smoothstep(.16,bl*.66,o.y));
    if(F==4||F==5){ /* vent behind the front wheel */ float zz=o.z-(vE.x-wr-.165),yy=o.y-(bl-.30); float h=bx(vec2(zz+yy*.42,yy),vec2(.028,.085),.012); float a=AA(h)*sd; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.010),a); kR=mix(kR,.7,a); }
    if(F==2&&sd>.3){ float cs=AA(abs(o.y-(bl-.27))-.011); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.81,.83),cs); if(cs>.5) kR=.06; }
    /* ---- the face ---- */
    if(fz&&o.y<ly+.17){ vec3 c=diffuseColor.rgb; float P=max(.22,-rd.z); vec2 q=vec2(ax,o.y),g1=vec2(abs(o.x+rd.x*.055/P),o.y+rd.y*.055/P),l1=vec2((o.x+rd.x*.045/P)*sx,o.y+rd.y*.045/P); float top=ly+.06,w; 
      /* grille: half width at the top and at the foot, top and bottom edge */
      vec4 G=F==0?vec4(.40,.33,ly-.005,ly-.20):F==2?vec4(.66,.64,ly+.005,ly-.19):F==3?vec4(.50,.47,ly+.085,ly-.30):F==5?vec4(.40,.52,ly-.13,ly-.285):F==6?vec4(.97,.97,ly+.045,ly-.10):F==7?vec4(.30,.26,ly-.015,ly-.085):vec4(0.,0.,1.,0.);
      float yy=clamp((G.z-o.y)/(G.z-G.w),0.,1.),gw=mix(G.x,G.y,yy)*hw,gd=max(ax-gw,abs(o.y-(G.z+G.w)*.5)-(G.z-G.w)*.5); if(F==0) gd=max(gd,(ax-gw+.05)*.7+(abs(o.y-(G.z+G.w)*.5)-(G.z-G.w)*.5+.05)*.7); if(G.x<.01) gd=1.;
      float ga=AA(gd); if(ga>.01){ vec3 m=vec3(.006); float e; if(F==3){ e=abs(fract(g1.x*13.)-.5)*2.; m=mix(vec3(.012),vec3(.46,.47,.49)*(.5+.5*smoothstep(0.,1.,e)),smoothstep(.52,.60,e)); } else if(F==2){ float a=smoothstep(.62,.72,abs(fract(g1.x*16.)-.5)*2.),b=smoothstep(.5,.62,abs(fract(g1.y*15.)-.5)*2.); m=mix(vec3(.010),vec3(.55,.56,.58),max(a*.7,b)); } else if(F==6||F==0){ e=abs(fract(g1.y*27.)-.5)*2.; m=mix(vec3(.008),vec3(.075),smoothstep(.45,.6,e)); m=mix(m,vec3(.05),smoothstep(.93,.97,abs(fract(g1.x*6.)-.5)*2.)); } else { e=hx(g1*24.); m=mix(vec3(.095),vec3(.006),smoothstep(.16,.16+min(.8,px*40.),e)); }
        m*=smoothstep(.0,.03,-gd)*.75+.25; c=mix(c,m,ga); kR=mix(kR,F==2||F==3?.28:.5,ga); float rim=AA(abs(gd+.006)-.0065); vec3 rc=F==0||F==2||F==3?vec3(.66,.67,.69):vec3(.02); c=mix(c,rc,rim); if(rim>.5) kR=rc.r>.5?.06:.3; }
      /* lower intakes */
      { vec2 I=F==0?vec2(.56,.075):F==1?vec2(.50,.045):F==2?vec2(0.):F==3?vec2(.60,.050):F==4?vec2(.34,.055):F==5?vec2(0.):F==6?vec2(.52,.085):vec2(.50,.085); float yc=F==4?ly-.27:F==6?ly-.245:F==7?ly-.235:F==3?ly-.385:F==1?ly-.31:ly-.30,id=I.x>0.?bx(vec2(o.x,o.y-yc),vec2(I.x*hw+(yc-o.y)*.25,I.y),.02):1.; 
        /* side intakes */ float si=1.; if(F==4||F==5||F==0||F==7||F==6){ vec2 a=F==4?vec2(.66,ly-.20):F==5?vec2(.79,ly-.21):F==6?vec2(.80,ly-.235):vec2(.78,ly-.285),h=F==4?vec2(.20,.115):F==5?vec2(.13,.085):vec2(.085,.055); vec2 p=vec2(ax-a.x*hw,o.y-a.y); p.x-=p.y*(F==4?.35:.55); si=bx(p,vec2(h.x*hw,h.y),.018); }
        float al=AA(min(id,si)); if(al>.01){ float e=hx(g1*22.); vec3 m=mix(vec3(.085),vec3(.005),smoothstep(.16,.16+min(.8,px*40.),e)); if(si<id&&F==4){ e=abs(fract(g1.y*13.-g1.x*3.)-.5)*2.; m=mix(vec3(.006),vec3(.09),smoothstep(.72,.8,e)); } m*=.25+.75*smoothstep(0.,.035,-min(id,si)); c=mix(c,m,al); kR=mix(kR,.5,al); if(F==0&&si<id){ float r=length(vec2(ax-.78*hw,o.y-ly+.285)); eye(vec2(ax-.78*hw,o.y-ly+.285),.034,c,kE,px); if(r<.034) kR=.08; } float rm=AA(abs(min(id,si)+.004)-.004)*.6; c=mix(c,vec3(.02),rm); } }
      if(F!=2&&F!=3){ float lp=AA(o.y-(ly-.40+(F==6?.03:0.))); c=mix(c,vec3(.016),lp*step(.2,n.z)); }
      /* lamps */
      vec3 L=F==0?bar(q,vec2(.47*hw,ly-.035),vec2(.99*hw,ly+.055),.022,.040):F==1?bar(q,vec2(.55*hw,ly-.03),vec2(1.0*hw,ly+.035),.016,.030):F==3?bar(q,vec2(.57*hw,ly+.02),vec2(.99*hw,ly+.03),.066,.060):F==4?bar(q,vec2(.50*hw,ly-.055),vec2(.96*hw,ly+.075),.014,.036):F==5?bar(q,vec2(.50*hw,ly-.06),vec2(.98*hw,ly+.055),.018,.040):F==7?bar(q,vec2(.44*hw,ly+.0),vec2(.97*hw,ly+.055),.046,.064):vec3(0.,0.,1.);
      if(F==2||F==6){ float r0=F==2?.105:.058; vec2 a=vec2((F==2?.80:.84)*hw,ly-(F==2?.0:.028)),b=vec2((F==2?.80:.66)*hw,a.y); float r=min(length(q-a),length(q-b)); if(r<r0+.01){ eye(q-a,r0,c,kE,px); if(F==6) eye(q-b,r0*.92,c,kE,px); kR=.07; if(F==6){ float an=min(abs(length(q-a)-r0*.9),abs(length(q-b)-r0*.83)); kE+=vec3(.9,.95,1.)*AA(an-.004)*mix(1.3,2.4,uNight); } } }
      float la=AA(L.z); if(la>.01){ vec3 m=vec3(.014,.015,.018); vec3 L1=F==0?bar(l1,vec2(.47*hw,ly-.035),vec2(.99*hw,ly+.055),.022,.040):F==1?bar(l1,vec2(.55*hw,ly-.03),vec2(1.0*hw,ly+.035),.016,.030):F==3?bar(l1,vec2(.57*hw,ly+.02),vec2(.99*hw,ly+.03),.066,.060):F==4?bar(l1,vec2(.50*hw,ly-.055),vec2(.96*hw,ly+.075),.014,.036):F==5?bar(l1,vec2(.50*hw,ly-.06),vec2(.98*hw,ly+.055),.018,.040):bar(l1,vec2(.44*hw,ly+.0),vec2(.97*hw,ly+.055),.046,.064);
        /* the floor of the lamp, its ribs, then the lenses deep inside */ m=mix(vec3(.10,.105,.115),vec3(.018),smoothstep(.0,.016,-L1.z)); m+=vec3(.05)*smoothstep(.7,.9,abs(fract(L1.x*18.)-.5)*2.); vec3 e=vec3(0.); float ln=.52*hw,h=F==3?.060:F==7?.052:F==0?.030:F==1?.020:.026; int k=F==3||F==7?2:3; for(int i=0;i<3;i++){ if(i>=k) break; float u=(float(i)+.5)/float(k)*.80+.10; vec2 p=vec2((L1.x-u)*ln,L1.y-(F==3||F==7?.004:.003)); eye(p,min(h*.86,ln/float(k)*.42),m,e,px); }
        /* light guide for the day, along the lower edge and up the outer end */ float h2=mix(F==3?.066:F==7?.046:F==0?.022:F==5?.018:.015,F==3?.060:F==7?.064:F==0?.040:F==5?.040:.034,clamp(L.x,0.,1.)),dr=AA(abs(L.y+h2-.0085)-.0042)*step(.03,L.x); if(F==3||F==5||F==4) dr=max(dr,AA(abs(L.x-.955)*ln-.0052)*step(.0,.95)); if(F==4) dr=max(dr,AA(abs(L.y-h2+.008)-.003)*step(.35,L.x)); m=mix(m,vec3(.85),dr); e+=vec3(.92,.96,1.)*dr*mix(1.25,2.7,uNight); c=mix(c,m,la); kE+=e*la; kR=mix(kR,.035,la); float fr=AA(abs(L.z+.003)-.0032); c=mix(c,vec3(.012),fr*.8); }
      if(F==1){ float b=AA(abs(o.y-(ly+.018))-.0065)*step(cx,.60); c=mix(c,vec3(.85),b); kE+=vec3(.88,.95,1.)*b*mix(1.2,2.5,uNight); }
      /* badge */ { float r=length(vec2(o.x,o.y-(F==3?ly-.10:F==6?ly-.03:F==5?ly-.045:F==0?ly-.06:F==2?ly+.055:ly-.02)))-.030; if(n.z>.3){ float a=AA(abs(r)-.005); c=mix(c,vec3(.012,.03,.016),AA(r)); c=mix(c,vec3(.72,.73,.75),a); c=mix(c,vec3(.10,.62,.24),AA(r+.017)); if(r<0.) kR=.08; } }
      diffuseColor.rgb=c; }
    /* ---- the back ---- */
    if(bz&&n.z<.55){ vec3 c=diffuseColor.rgb; float ty=vF.z,P=max(.22,rd.z),w; vec2 q=vec2(ax,o.y),q1=vec2((o.x+rd.x*.04/P)*sx,o.y+rd.y*.04/P); float td; vec3 T=vec3(0.,0.,1.),T1=T; float h0=.045,h1=.055;
      if(R==2){ td=length(q-vec2(.76*hw,ty-.02))-.082; } else if(R==4){ td=min(length((q-vec2(.56*hw,ty-.01)))-.056,length(q-vec2(.79*hw,ty-.01))-.056); } else if(R==3){ td=bx(q-vec2(.91*hw,ty-.05),vec2(.062*hw+.01,.15),.02); } else if(R==6){ td=max(abs(o.y-ty)-.062,max(.22*hw-ax,ax-.97*hw)); } else { h0=R==1?.020:R==5?.026:.040; h1=R==1?.036:R==5?.050:.060; T=bar(q,vec2((R==5?.36:.44)*hw,ty+.0),vec2(1.02*hw,ty+.02),h0,h1); T1=bar(q1,vec2((R==5?.36:.44)*hw,ty+.0),vec2(1.02*hw,ty+.02),h0,h1); td=T.z; }
      float bb=(R==1||R==5)?AA(abs(o.y-ty)-(R==1?.011:.007))*step(cx,.5):0.; float ta=max(AA(td),bb); if(ta>.01){ vec3 m=vec3(.075,.004,.004),e=vec3(0.); float rb=smoothstep(.3,.9,abs(fract(q1.x*46.)-.5)*2.); m+=vec3(.16,.006,.006)*rb; float g=0.,sg=0.;
          if(R==2){ float r=length(q1-vec2(.76*hw,ty-.02)); g=AA(abs(r-.060)-.010)+.5*AA(r-.022); m=mix(m,vec3(.72,.73,.75),AA(abs(td+.005)-.006)); } else if(R==4){ float r=min(length(q1-vec2(.56*hw,ty-.01)),length(q1-vec2(.79*hw,ty-.01))); m=mix(vec3(.012),m,AA(r-.050)); g=AA(abs(r-.036)-.0075)+.45*AA(r-.013); } else if(R==3){ g=AA(abs(bx(q1-vec2(.91*hw,ty-.05),vec2(.062*hw-.006,.128),.014))-.006); sg=AA(bx(q-vec2(.91*hw,ty-.135),vec2(.05*hw,.026),.006)); } else if(R==6){ float u=(cx-.22)/.75*3.,k=abs(fract(u)-.5); g=step(k,.40)*AA(abs(q1.y-ty)-.040); m=mix(vec3(.008),m,step(k,.44)); } else { g=AA(abs(T.y+h0*.9-.012)-.0055)+AA(abs(T.y-mix(h0,h1,clamp(T.x,0.,1.))+.010)-.0050)*step(.25,T.x)+AA(abs(T.x-.93)*.5*hw-.006); if(R==0||R==7) g+=.8*AA(abs(T1.y)-.006)*step(.3,T1.x)*step(T1.x,.86); sg=step(.05,T.x)*step(T.x,.20)*AA(abs(T.y)-h0*.42); } g=max(min(g,1.),bb);
          m=mix(m,vec3(.62,.64,.66)*(.6+.4*rb),sg); e=vec3(1.,.045,.022)*(g*mix(.95,2.7,uNight)+.05+.24*uNight)*(1.-sg); m=mix(m,vec3(.55,.02,.015),g*.8); c=mix(c,m,ta); kE+=e*ta; kR=mix(kR,.045,ta); float fr=AA(abs(td+.002)-.003)*(1.-bb); c=mix(c,vec3(.012),fr*.7); }
      /* plate in a hollow */ float py=ty-(vE.w>1.7?.21:.195); vec2 pp=vec2(-o.x,o.y-py); float hl=bx(pp,vec2(.235,.082),.02); if(R!=3||true){ float a=AA(hl); c=mix(c,c*.42,a*(1.-.6*smoothstep(.0,-.02,hl))); c=mix(c,vec3(.03),AA(abs(hl)-.0022)*.7); float pl=AA(bx(pp,vec2(.152,.076),.010)); if(pl>.01){ vec2 u=vec2(pp.x/.304+.5,pp.y/.152+.5); float ch=step(.24,u.y)*step(u.y,.74)*step(.07,u.x)*step(u.x,.93)*step(.24,fract(u.x*7.))*step(.35,fract(sin(dot(floor(vec2(u.x*21.,u.y*8.)),vec2(12.9,78.2)))*43758.5)); vec3 pc=mix(vec3(.80,.62,.42),vec3(.55,.66,.80),u.y); pc=mix(pc,vec3(.10,.14,.30),step(.84,u.y)*step(abs(u.x-.5),.26)*step(.3,fract(u.x*15.))); c=mix(c,mix(pc,vec3(.04,.05,.12),ch),pl); kE+=pc*pl*uNight*.20*smoothstep(-.1,.08,pp.y); kR=mix(kR,.5,pl); } }
      /* lower apron: dark, with slots and reflectors */ float ya=F==3?.50:wr+.055; float ap=AA(o.y-ya-.02*smoothstep(.6,.9,cx))*step(cx,.97)*(F==2?0.:1.); if(ap>.01){ vec3 m=vec3(.017); float fn2=smoothstep(.80,.88,abs(fract(o.x*(F>3?6.5:5.))-.5)*2.)*step(cx,.46); if(cx<.5&&(F==4||F==5||F==1)) m=mix(vec3(.006),vec3(.035),fn2); c=mix(c,m,ap); kR=mix(kR,.6,ap); } float rf=AA(bx(q-vec2(.80*hw,ya+.035),vec2(.085,.011),.006))*(F==2?0.:1.); c=mix(c,vec3(.30,.012,.010),rf); if(rf>.5) kR=.08;
      if(F==2){ float cb=AA(abs(o.y-(ty-.33))-.05); } { float r=length(vec2(o.x,o.y-(R==6||R==1||R==5?ty+.055:ty-.01)))-.026; if(R!=6){ c=mix(c,vec3(.70,.71,.73),AA(abs(r)-.005)); c=mix(c,vec3(.10,.55,.22),AA(r+.016)); } }
      diffuseColor.rgb=c; } }
  else { /* glass: black edges, a thin trim, the cabin behind it */
    float v=o.z,e=0.,s=smoothstep(.45,.6,abs(n.x)); diffuseColor.rgb=vec3(.008,.010,.012); kR=.03; kG=1.; float dz=mid+.12+(f>3.?.35:.12),two=vE.w<1.3?0.:1.; 
    e=s*AA(abs(o.z-dz+.02)-.040); if(f>3.) e=max(e,s*AA(abs(mod(o.z+.3,1.35)-.67)-.035)); else if(two>.5) e=max(e,s*AA(abs(o.z-(vE.y+wr+.42)-.25*(o.y-bl))-.028)); float ed=max(AA(vE.w-.088-o.y),AA(o.y-bl-.020))*s; e=max(e,ed); float tr=AA(abs(o.y-bl-.022)-.0045)*s; float fb=(1.-s)*max(smoothstep(hw*.70,hw*.72,ax)*0.,AA(o.y-bl-.045)*step(0.,-1.)); 
    float ps=smoothstep(.12,.30,abs(n.x))*(1.-smoothstep(.45,.6,abs(n.x))); 
#ifdef CABIN
    if(e<.5&&ps<.5){ vec3 c=vec3(0.),em=vec3(0.); float t=1e3,day=1.-uNight,yb=bl-.03,sb=vF.w-.17; bool tall=vE.w>1.7; float hr=min(vE.w-.30,1.0+(tall?.34:0.)); vec3 le=F==3?vec3(.30,.17,.09):F==4||F==5?vec3(.24,.05,.04):F==2?vec3(.34,.30,.24):vec3(.10,.095,.09);
      if(abs(rd.x)>.5){ /* from the side: backs in profile */ for(int i=0;i<2;i++){ float xs=(i==0?-1.:1.)*sign(rd.x)*hw*.43,q=(xs-o.x)/rd.x; if(q>0.&&q<t){ vec3 p=o+rd*q; for(int j=0;j<2;j++){ float zs=sb-float(j)*.92; if(j==1&&(two<.5||zs<vE.y-.05)) break; float z=p.z-zs+(p.y-.6)*.24; float b=min(bx(vec2(z,p.y-(yb-.24)),vec2(.075,.33),.06),bx(vec2(z+.01,p.y-(hr-.02)),vec2(.050,.080),.04)); if(b<0.){ t=q; c=le*(.5+.5*smoothstep(yb-.3,hr,p.y))*(.6+.4*smoothstep(.0,-.03,b))+le*.2; } } } } }
      else for(int i=0;i<2;i++){ float zs=i==0?sb:sb-.92; if(i==1&&(two<.5||zs<vE.y-.05)) break; float q=(zs-o.z)/rd.z; if(q>0.&&q<t){ vec3 p=o+rd*q; float x=abs(p.x)-hw*.43; float b=min(bx(vec2(x,p.y-(yb-.28)),vec2(.245,.36),.10),bx(vec2(x,p.y-(hr-.03)),vec2(.13,.085),.05)); if(b<0.&&abs(p.x)<hw*.84){ t=q; float rib=smoothstep(.10,.02,abs(abs(x)-.15)); c=le*(.55+.45*smoothstep(yb-.4,hr,p.y))*(1.-.35*rib)*smoothstep(.0,-.03,b*1.)+le*.25; } } }
      /* dashboard with its screens, and the wheel */ { float q=(yb-.03-o.y)/rd.y; if(q>0.&&q<t){ vec3 p=o+rd*q; float z0=vF.w+.62; if(p.z>z0&&abs(p.x)<hw*.84){ t=q; c=vec3(.032,.032,.035); } } q=(vF.w+.62-o.z)/rd.z; if(q>0.&&q<t){ vec3 p=o+rd*q; if(p.y<yb-.03&&abs(p.x)<hw*.84){ t=q; c=vec3(.022); float a=AA(bx(vec2(p.x-.02,p.y-yb+.12),vec2(.14,.065),.01)),b=AA(bx(vec2(p.x-hw*.43,p.y-yb+.085),vec2(.14,.045),.02)); if(rd.z>0.){ c=mix(c,vec3(.05,.09,.13),max(a,b)); em+=vec3(.16,.42,.75)*max(a*.8,b)*mix(.10,.55,uNight)*(.5+.5*step(.3,fract(p.y*38.))); } } }
        q=(vF.w+.42-o.z)/rd.z; if(q>0.&&q<t){ vec3 p=o+rd*q; float r=length(vec2(p.x-hw*.43,(p.y-yb+.03)*1.06)); float w=max(AA(abs(r-.172)-.014),AA(abs(p.y-yb+.03)-.018)*AA(r-.17)); if(w>.5){ t=q; c=vec3(.020); } } }
      if(t>99.){ /* through and out of another window: the light of the street */ float q=1e3; if(abs(rd.x)>.001) q=min(q,((rd.x>0.?hw*.78:-hw*.78)-o.x)/rd.x); if(abs(rd.z)>.001) q=min(q,((rd.z>0.?vF.w+1.1:vE.y-.1)-o.z)/rd.z); vec3 p=o+rd*max(q,0.); float w=smoothstep(bl,bl+.05,p.y)*smoothstep(vE.w-.05,vE.w-.14,p.y); c=mix(vec3(.010),mix(vec3(.05,.062,.075)*smoothstep(.0,.25,p.y-bl)+vec3(.045,.045,.042),vec3(0.),uNight),w); em+=w*uNight*cityGlow(vWp+vec3(0.,1.,0.))*.10; }
      kE+=c*(day*.62+uNight*(cityGlow(vWp)*.30+vec3(.02)))+em; }
#endif
    diffuseColor.rgb=mix(diffuseColor.rgb,vC3,ps); if(ps>.5){ kR=.24; kG=0.; } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.011),e*(1.-ps)); if(e>.5&&ps<.5) kR=.12; if(F==2||F==3||F==0){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.61,.63),tr); if(tr>.5){ kR=.08; kG=0.; } } } }`,Xa="if(vF.z>.1&&vK>1.7&&vK<2.3&&vC2.r<.31){ vec2 p=vec2(vO.y-vD.z,vO.z-(vO.z>0.?vE.x:vE.y)); float r=length(p)/vD.z,a=atan(p.y,p.x),q=max(length(fwidth(vO)),.0008)/vD.z; if(vC2.r<.03){ float side=step(.5,abs(normalize(vN0).x)); float ln=(1.-smoothstep(.006,.006+q,abs(r-.965)))+(1.-smoothstep(.005,.005+q,abs(r-.80))); float tx=step(.845,r)*step(r,.915)*step(.35,fract(a*19.))*step(.4,fract(sin(floor(a*19.)*12.9)*43758.5))*step(.55,abs(sin(a*1.)))*clamp(.01/q,0.,1.); diffuseColor.rgb+=side*(.020*min(ln,1.)+.055*tx); if(side<.5){ float x=abs(vO.x),t=max(smoothstep(.38,.46,abs(fract(x*26.)-.5)),smoothstep(.36,.45,abs(fract(a*24.+x*9.)-.5))); diffuseColor.rgb*=1.-.75*t*clamp(.02/q,0.,1.); } } else if(vC2.r>.29&&r>.30){ float h=length(vec2(fract(a*5.7296+floor(r*14.)*.37)-.5,(fract(r*14.)-.5))*vec2(r*2.4,1.)); diffuseColor.rgb*=mix(1.,smoothstep(.16,.22,h),.75*clamp(.02/q,0.,1.)); diffuseColor.rgb*=.85+.15*sin(r*240.); } }";var Si=5,Af=3,Rf=9,oo=40,Fs=32;var Dx=Si*Af*Rf;var bi=new Uint8Array(Fs*Si*oo*4),Cf=o=>{for(let t=0;t<Si;t++)for(let e=0;e<Fs;e++){let n=((o*Si+t)*Fs+e)*4,i=e<27?128:0;bi[n]=bi[n+1]=bi[n+2]=i,bi[n+3]=0}};for(let o=0;o<oo;o++)Cf(o);var Us=new Qe(bi,Fs,Si*oo,kn,Ts);Us.magFilter=Us.minFilter=Es;Us.needsUpdate=!0;var Ya=[.02,.02,.022],Ds=[.03,.04,.05],Ka=[.022,.022,.024];var Pf=(o,t,e,n,i)=>.5*(2*t+(e-o)*i+(2*o-5*t+4*e-n)*i*i+(3*t-o-3*e+n)*i*i*i),ao=(o,t)=>{let e=[];for(let n=0;n<o.length-1;n++){let i=o[Math.max(0,n-1)],s=o[n],r=o[n+1],l=o[Math.min(o.length-1,n+2)];for(let a=0;a<t;a++)e.push(s.map((c,h)=>{let f=a/t;return h?Rs(Pf(i[h],c,r[h],l[h],f),Math.min(c,r[h])-.012,Math.max(c,r[h])+.012):c+(r[0]-c)*f}))}return e.push(o[o.length-1]),e};function If(o,t){if(o.bk)return ka(o,t,new gt({aK:1,aD:4,aE:4}));let e=new gt({aK:1,aD:4,aE:4}),n=d=>({aK:[d],aD:[1.06,.36,.325,.7],aE:[.72,-.7,.8,1.1]}),i=n(.4),s=n(1),r=n(2),l=[1,1,1],a=[.42,.43,.45],c=[.02,.02,.022],h=t?1:.5,f=d=>Math.max(5,Math.round(d*h)),u=(d,p,x,v,R=s)=>{let _=new L(...d),y=new L(...p).sub(_),M=y.length();e.geo(new ft(x,x,M,f(10)).applyQuaternion(new Jt().setFromUnitVectors(new L(0,1,0),y.normalize())).translate(_.x+y.x*M/2,_.y+y.y*M/2,_.z+y.z*M/2),v,R)};for(let[d,p]of[[.72,.06],[-.7,.085]]){e.geo(new ie(.262,p,f(12),f(34)).rotateY(Math.PI/2).scale(1,1,1).translate(0,.325,d),Ka,r),e.geo(new ie(.195,.022,f(8),f(30)).rotateY(Math.PI/2).translate(0,.325,d),[.75,.48,.16],s),e.geo(new ft(.045,.045,.15,f(12)).rotateZ(Math.PI/2).translate(0,.325,d),a,s);for(let x=0;x<5;x++){let v=x*1.2566;u([0,.325,d],[0,.325+Math.cos(v)*.19,d+Math.sin(v)*.19],.014,[.75,.48,.16],r)}for(let x of d>0?[-1,1]:[1])e.geo(new ft(.135,.135,.008,f(22)).rotateZ(Math.PI/2).translate(x*.075,.325,d),a,s)}for(let d of[-1,1])u([d*.1,.33,.72],[d*.1,.98,.47],.027,[.75,.48,.16]),u([d*.09,.33,-.7],[d*.1,.44,-.12],.03,a),u([d*.1,1,.45],[d*.35,1.03,.33],.016,c),u([d*.27,1.035,.36],[d*.37,1.03,.32],.024,c),u([d*.33,1.04,.36],[d*.37,1.17,.4],.007,c),e.geo(new wt(.055,f(10),f(8)).scale(1.2,.75,.35).translate(d*.39,1.19,.4),c,s),u([d*.13,.36,.05],[d*.2,.36,.05],.018,a);e.geo(new wt(.2,f(20),f(14)).scale(.86,.72,1.45).translate(0,.865,.13),l,i),e.geo(new wt(.2,f(20),f(14)).scale(.95,1.05,1.15).translate(0,.84,.47),l,i);for(let d of[-1,1])e.geo(new wt(.2,f(16),f(12)).scale(.28,1.15,1.55).translate(d*.135,.6,.26),l,i);e.geo(new wt(.2,f(16),f(10)).scale(.62,.42,1.5).translate(0,.86,-.66),l,i),e.geo(new wt(.2,f(16),f(10)).scale(.9,.33,1.5).translate(0,.835,-.28),c,s),e.geo(new ie(.33,.035,f(8),f(16),1.5).rotateY(Math.PI/2).rotateX(-.75).scale(2.2,1,1).translate(0,.325,.72),l,i),e.geo(new wt(.17,f(16),f(10),0,6.283,0,1.4).scale(.85,.95,.75).rotateX(.35).translate(0,.98,.52),[.012,.014,.018],s),e.box(0,.3,.05,.27,.34,.42,0,[.12,.12,.13],s);for(let d=0;d<4;d++)e.box(0,.62+d*.03,.08,.3,.014,.3,0,a,s);u([.13,.36,.2],[.16,.33,-.35],.035,a),u([.17,.34,-.34],[.2,.52,-.82],.055,[.36,.36,.38]),u([.2,.52,-.82],[.203,.528,-.85],.04,c);for(let d of[-1,1])e.geo(new wt(.052,f(12),f(8)).scale(1.25,.6,.5).translate(d*.075,.87,.683),[1,.96,.88],n(8));return e.geo(new Bt(.15,.03,.03).translate(0,.875,-.95),[1,.03,.02],n(8)),e.box(0,.58,-.93,.16,.1,.01,-0,[.7,.68,.6],s),e.build()}function Za(o,t){if(o.moto)return If(o,t);let e=!o.box&&!o.bare,n=new gt(e?{aK:1,aD:4,aE:4,aF:4}:{aK:1,aD:4,aE:4}),{L:i,W:s,H:r,prof:l,cab:a,wb:c,wr:h}=o,f=s/2,u=i/2,d=o.belt||.95,p=[u,f,h,d],x=[c[0],c[1],o.ly||.68,r],v=o.face??(o.st||0),R=[v,o.back??v,o.ty??(o.ly||.68)+.12,o.seats?o.seats[0]:.05],_=g=>e?{aK:[g],aD:p,aE:x,aF:R}:{aK:[g],aD:p,aE:x},y=(g,m,w,b=g,I=0,S=0)=>{let V=(D,z)=>{D+=I,z+=S;let N=b[Math.max(0,D-1)][z],H=b[Math.min(b.length-1,D+1)][z],E=b[D][Math.max(0,z-1)],G=b[D][Math.min(b[D].length-1,z+1)],O=[H[0]-N[0],H[1]-N[1],H[2]-N[2]],B=[G[0]-E[0],G[1]-E[1],G[2]-E[2]],q=[B[1]*O[2]-B[2]*O[1],B[2]*O[0]-B[0]*O[2],B[0]*O[1]-B[1]*O[0]],X=Math.hypot(...q)||1;return q.map(Z=>Z/X)};for(let D=0;D<g.length-1;D++)for(let z=0;z<g[D].length-1;z++)for(let N of[1,-1]){let H=[[D,z],[D+1,z],[D+1,z+1],[D,z+1]].map(([X,Z])=>[g[X][Z],V(X,Z)]),E=H.map(([X])=>[X[0]*N,X[1],X[2]]),G=(g[D][0][1]+g[D][g[D].length-1][1])/2-(m===4?.6:0),O=H.map(([X,Z])=>{let j=Z[0]*X[0]+Z[1]*(X[1]-G)*1.5+Z[2]*X[2]*.15<0?-1:1;return[Z[0]*N*j,Z[1]*j,Z[2]*j]}),B=_(m),q=(...X)=>{for(let Z of X){n.p.push(...E[Z]),n.n.push(...O[Z]),n.u.push(0,0),n.c.push(...w);for(let j in B)n.x[j].push(...B[j])}};N>0?(q(0,2,1),q(0,3,2)):(q(0,1,2),q(0,2,3))}},M=t?3:1,U=ao(l,M).map(([g,m,w,b])=>{let I=f*b,S=w-m;return(t?[[.89,0],[.955,.09],[.985,.24],[.996,.46],[1,.6],[.988,.68],[.975,.8],[.935,.9],[.86,.965],[.7,.995],[.54,1.008],[.36,1.02],[.18,1.025],[0,1.026]]:[[.9,0],[.985,.2],[1,.6],[.96,.86],[.72,.99],[0,1.02]]).map(([V,D])=>[I*V,m+S*D,g])}),P=o.cop?.2:(o.st||0)*.02+(o.open?.01:0),T=null;e?T=Ga(n,o,t,_,P):y(U,P,[1,1,1]);let C=(g,m)=>{let w=g[0][1],b=g[g.length-1][1],I=Math.max(...g.map(z=>z[0])),S=z=>{let N=z[0]/I,H=(z[1]-(w+b)/2)/Math.max(.1,(b-w)/2),E=[.46*N*Math.abs(N)**.6,.34*H,m],G=Math.hypot(...E);return E.map(O=>O/G)},V=_(P),D=(...z)=>{for(let N of z){n.p.push(...N),n.n.push(...S(N)),n.u.push(0,0),n.c.push(1,1,1);for(let H in V)n.x[H].push(...V[H])}};for(let z=0;z<g.length-1;z++){let N=g[z],H=g[z+1],E=t?4:1,G=B=>[N[0]*B,N[1],N[2]],O=B=>[H[0]*B,H[1],H[2]];for(let B=-E;B<E;B++){let q=B/E,X=(B+1)/E;m>0?D(G(q),G(X),O(X),G(q),O(X),O(q)):D(G(X),G(q),O(q),G(X),O(q),O(X))}}};if(e||(C(U[0],-1),C(U[U.length-1],1)),o.open){let g=c[0]-h-.26,m=c[1]+h+.12,w=f*.76*(o.cage?.72:1),b=[.03,.03,.033],I=o.lea||[.05,.05,.055],S=_(1),V=g-m,D=(g+m)/2,z=d-.04;n.box(0,.24,D,w*2,.06,V+.1,0,b,S);for(let N of[-1,1])n.box(N*w,.26,D,.05,z-.24,V+.06,0,I.map(H=>H*.8),_(6)),n.box(N*w*.98,z-.05,D,.09,.06,V,0,b,S);n.box(0,.26,m,w*2,z-.22,.06,0,I.map(N=>N*.7),_(6)),n.box(0,.26,g,w*2,z-.24,.06,0,b,S),n.box(0,z-.24,g-.12,w*1.96,.22,.26,0,I.map(N=>N*.55),S);{let N=new ie(.17,.016,t?8:5,t?22:10).rotateX(-.45).translate(f*.42,z-.02,g-.42);n.geo(N,Ya,S),n.geo(new ft(.02,.03,.3,6).rotateX(1.1).translate(f*.42,z-.08,g-.28),Ya,S)}for(let N of o.seats)for(let H of[-1,1]){let E=Math.min(.5,w*.86);n.geo(new Ne(.1,E-.2,4,t?12:6).rotateZ(1.5708).scale(1,.75,2.1).translate(H*w*.5,.44,N+.12),I,_(6)),n.geo(new Ne(.09,.36,4,t?12:6).scale(E/2/.09,1,.75).rotateX(-.2).translate(H*w*.5,.74,N-.16),I,_(6))}if(o.ws){let[N,H,E,G]=o.ws,O=f*.78,B=f*.62,q=(X,Z,j)=>{let tt=new L(...X),st=new L(...Z).sub(tt),ot=st.length();n.geo(new ft(j,j,ot,8).applyQuaternion(new Jt().setFromUnitVectors(new L(0,1,0),st.normalize())).translate(tt.x+st.x*ot/2,tt.y+st.y*ot/2,tt.z+st.z*ot/2),o.st===2?[.62,.63,.65]:[.03,.03,.033],S)};for(let X of[-1,1])q([X*O,H,N-.12],[X*B,G,E],.02);q([-B,G,E],[B,G,E],.018),q([-O,H+.02,N-.1],[O,H+.02,N-.1],.014)}}else{let g=ao(a,t===2?5:t?3:1).map(([S,V,D,z,N])=>{let H=f*z,E=f*N,G=D-V;return(t?[[0,0],[.3,.34],[.66,.68],[.94,.9],[1.06,.968],[1.17,.993]]:[[0,0],[.55,.58],[1,.95],[1.15,.99]]).map(([O,B])=>[H+(E-H)*O,V+G*B,S]).concat(t===2?[[E*.78,D+.006,S],[E*.5,D+.013,S],[E*.25,D+.017,S],[0,D+.018,S]]:[[E*.5,D+.013,S],[0,D+.018,S]]).map(O=>{if(!e)return O;let B=a[a.length-1][0],q=a[0][0],X=Math.max(0,1-(B-S)/1.5),Z=Math.max(0,1-(S-q)/1.3),j=(O[0]/f)**2;return[O[0],O[1],S-.13*X*j+.1*Z*j]})}),m=Math.max(...a.map(S=>S[2])),w=g[0].length,b=S=>{let V=0;for(;V<a.length-2&&a[V+1][0]<S;)V++;let D=a[V],z=a[V+1],N=(S-D[0])/(z[0]-D[0]);return D[2]+(z[2]-D[2])*N>m-.085},I=t?4:3;y(g.map(S=>S.slice(0,I)),4,Ds,g);for(let S=0;S<g.length-1;S++){let V=b(g[S][0][2])&&b(g[S+1][0][2])&&!(e&&S<(t===2?5:t?3:1)&&a[1][0]-a[0][0]<.1);y([g[S].slice(I-1),g[S+1].slice(I-1)],V?P:4,V?[1,1,1]:Ds,g,S,I-1)}if(o.box)for(let[S,V]of[[g[0],-1],[g[g.length-1],1]])for(let D=0;D<S.length-1;D++){let z=S[D],N=S[D+1],H=[0,0,V],E=[[0,0],[0,0],[0,0],[0,0]],G=[[z[0],z[1],z[2]],[N[0],N[1],N[2]],[-N[0],N[1],N[2]],[-z[0],z[1],z[2]]];V>0?n.quad(G[0],G[1],G[2],G[3],H,E,Ds,_(4)):n.quad(G[3],G[2],G[1],G[0],H,E,Ds,_(4))}}let A=(g,m,w,b)=>{let I=new It().makeRotationZ(-b*Math.PI/2);return g.applyMatrix4(I).translate(m,h,w)},k=f-.02;if(e)for(let g of c)for(let m of[-1,1])Va(n,o,t,_,g,m);else for(let g of c)for(let m of[-1,1]){let w=t?28:12,b=V=>V.map(D=>new ct(...D)),I=o.rim||[.52,.53,.55],S=[.035,.035,.038];if(n.geo(A(new Kt(b(t?[[h*.69,-.01],[h*.76,.014],[h*.88,.016],[h*.965,-.004],[h,-.04],[h,-.185],[h*.95,-.215],[h*.7,-.22]]:[[h*.69,0],[h*.95,.01],[h,-.04],[h,-.2]]).reverse(),w),m*k,g,m),Ka,_(2)),t){n.geo(A(new Kt(b([[h*.6,-.14],[h*.615,-.045],[h*.665,-.012],[h*.7,.004],[h*.705,-.012]]),w),m*k,g,m),I,_(2)),n.geo(A(new Ht(h*.66,w).rotateX(-Math.PI/2).translate(0,-.142,0),m*k,g,m),[.012,.012,.014],_(1.5)),n.geo(A(new ft(h*.46,h*.46,.02,w).translate(0,-.118,0),m*k,g,m),[.3,.3,.31],_(2)),o.cal&&n.geo(A(new Bt(h*.26,.05,h*.52).translate(h*.4,-.1,0),m*k,g,m),o.cal,_(1.5)),o.white&&n.geo(A(new Kt(b([[h*.76,.017],[h*.91,.018]]).reverse(),w),m*k,g,m),[.85,.84,.8],_(2));let V=o.sp||5;for(let D=0;D<V;D++)for(let z of[-1,1]){let N=new Bt(h*.085*Math.sqrt(5/V),.034,h*.56,1,1,1),H=N.attributes.position;for(let E=0;E<H.count;E++){let G=H.getZ(E)>0;H.setX(E,H.getX(E)*(G?.85:1.25)),G?H.setY(E,H.getY(E)-.004):H.setY(E,H.getY(E)-.022)}n.geo(A(N.translate(z*h*.095,-.022,h*.37).rotateY(D*6.2832/V),m*k,g,m),I,_(2))}n.geo(A(new ft(h*.13,h*.17,.035,14).translate(0,-.026,0),m*k,g,m),I,_(2)),n.geo(A(new ft(h*.075,h*.075,.012,12).translate(0,-.005,0),m*k,g,m),S,_(2))}else{n.geo(A(new Ht(h*.7,10).rotateX(-Math.PI/2).translate(0,-.03,0),m*k,g,m),[.03,.03,.032],_(2));for(let V=0;V<5;V++)n.geo(A(new Bt(h*.2,.01,h*.6).translate(0,-.02,h*.36).rotateY(V*1.25664),m*k,g,m),I.map(D=>D*.7),_(2))}if(!o.bare){let V=h+.062,D=.36,z=t?16:8,N=_(1.5),H=[.01,.01,.012],E=m*(f-.012),G=m*(f-D);for(let B=0;B<z;B++){let q=-.42+B/z*3.98,X=-.42+(B+1)/z*3.98,Z=(rt,ut)=>[ut,Math.min(d-.07,h+Math.sin(rt)*V),g+Math.cos(rt)*V],j=[Z(q,E),Z(X,E),Z(X,G),Z(q,G)],tt=(q+X)/2,st=[0,-Math.sin(tt),-Math.cos(tt)],ot=[[0,0],[0,0],[0,0],[0,0]];m>0?n.quad(j[0],j[3],j[2],j[1],st,ot,H,N):n.quad(j[0],j[1],j[2],j[3],st,ot,H,N)}let O=new Ht(V,z+6).rotateY(m*Math.PI/2).translate(G,h,g);n.geo(O,H,N)}}if(t&&i<7&&!o.open&&!o.bare){let g=_(9),m=[.035,.035,.038],w=ao(l,1).map(([D,z,N,H])=>{let E=D>u-1.6||D<-u+.9,G=f*H*.88,O=N-(E?.3:.09),B=D*.955;return[[G*.9,z+.05,B],[G,z+.12,B],[G,O,B],[G*.6,O+.01,B],[0,O+.01,B]]});y(w,9,m),[w[0],w[w.length-1]].forEach((D,z)=>{let N=z?1:-1,H=D[0][2],E=[[-D[1][0],D[1][1],H],[D[1][0],D[1][1],H],[D[2][0],D[2][1],H],[-D[2][0],D[2][1],H]],G=[[0,0],[0,0],[0,0],[0,0]];N>0?n.quad(E[0],E[1],E[2],E[3],[0,0,1],G,m,g):n.quad(E[1],E[0],E[3],E[2],[0,0,-1],G,m,g)});let I=w.filter(D=>D[0][2]>u-1.5).reduce((D,z)=>Math.min(D,z[4][1]),9),S=u-.88,V=Math.max(.36,I-.02);n.box(0,V,S,f*.62,.17,.62,0,[.2,.2,.21],g);for(let D of[-1,1])n.box(D*f*.22,V+.17,S,f*.16,.045,.52,0,[.42,.05,.04],g),n.box(D*f*.6,V,S+.14,f*.22,.12,.26,0,[.03,.03,.034],g);n.box(0,V-.12,u-.36,f*1.1,.24,.05,0,[.26,.27,.28],g);for(let D=0;D<6;D++)n.box(0,V-.1+D*.038,u-.33,f*1.05,.012,.012,0,[.1,.1,.105],g);n.box(0,.34,u-.24,f*1.5,.12,.07,0,[.3,.3,.31],g),n.box(0,.38,-u+.22,f*1.5,.12,.07,0,[.3,.3,.31],g),n.geo(new ft(.02,.02,f*1.1,6).rotateZ(1.5708).translate(0,V+.1,S+.36),[.05,.05,.055],g)}if(e&&o.mir!==0){let g=(o.mz??.55)-.04,m=(o.my||.99)-.01;for(let w of[-1,1])Wa(n,o,t,_,w,f*.93-.02,m,g)}else if(o.mir!==0)for(let g of[-1,1]){let m=new wt(.115,t?10:5,t?8:4).scale(.95,.72,.62).translate(g*(f+.055),o.my||.99,o.mz??.55);n.geo(m,[1,1,1],_(.4)),t&&n.box(g*(f-.06),(o.my||.99)-.075,o.mz??.55,.16,.035,.07,0,[.02,.02,.022],_(1))}if(o.extra&&o.extra(n,_,t),t&&o.cabin!==0&&!o.open){let g=Math.min(1,(r-.3)/1.14)+(r>1.7?.16:0);for(let m of o.seats||[.05,-.85])for(let w of[-1,1])n.box(w*f*.42,.55,m-.18,.46,.55*g,.13,0,[.05,.045,.04],_(6)),n.box(w*f*.42,1.1*g,m-.2,.24,.16,.09,0,[.05,.045,.04],_(6));n.geo(new wt(.105,8,7).scale(.9,1.15,1).translate(f*.42,1.09*g,.02),[.45,.28,.2],_(6.3)),n.geo(new Ne(.17,.3,3,8).scale(1.1,1,.7).translate(f*.42,.76*g,.02),[.12,.14,.2],_(6.3))}if(o.bare||n.box(0,.16,0,s*.8,.1,i*.88,0,[.012,.012,.013],_(1)),t){for(let g of[-1,1])if(!o.sign&&!o.bare&&i<6){let m=r<1.3,w=e?h-.045:.27,b=m?.045:.036,I=t===2?20:8;if(e&&v===1)continue;for(let S of m?[-.055,.055]:[0]){let V=g*f*.6+S,D=-u+(e?.045:.03);n.geo(new Kt([[b*.8,.1],[b*.8,0],[b*.9,-.006],[b,0],[b,.14]].map(z=>new ct(...z)),I).rotateX(1.5708).translate(V,w,D-.05),[.42,.42,.44],_(1)),n.geo(new Ht(b*.85,I).rotateY(Math.PI).translate(V,w,D-.01),[.008,.008,.008],_(1))}}}if(o.wing){let g=[.022,.022,.024],m=s*.84,w=t===2?10:4,b=-u+.16,I=(S,V)=>[S*.3-.05,o.wing+V*.022*Math.sin(Math.PI*Math.sqrt(S))*(V>0?1:.45)+.055*(1-S)**2];for(let S=0;S<w;S++)for(let V of[1,-1]){let D=I(S/w,V),z=I((S+1)/w,V),N=[0,V*.97,.2*V],H=[[-m/2,D[1],b+D[0]],[m/2,D[1],b+D[0]],[m/2,z[1],b+z[0]],[-m/2,z[1],b+z[0]]],E=[[0,0],[0,0],[0,0],[0,0]];V<0?n.quad(H[0],H[1],H[2],H[3],N,E,g,_(1)):n.quad(H[3],H[2],H[1],H[0],N,E,g,_(1))}for(let S of[-1,1])n.box(S*s*.2,.84,b+.12,.016,o.wing-.83,.15,0,g,_(1)),n.box(S*m/2,o.wing-.035,b+.1,.012,.1,.28,0,[1,1,1],_(.4))}if(o.scoop&&(n.box(0,.94,u-1.35,.62,.085,.72,0,[1,1,1],_(.4)),n.box(0,.955,u-.985,.52,.05,.02,0,[.01,.01,.01],_(1))),o.cop){n.box(0,r+.02,-.1,1.12,.05,.3,0,[.02,.02,.022],_(1));for(let g of[-1,1])n.box(g*.31,r+.07,-.1,.5,.12,.27,0,[.5,.5,.55],_(7));n.box(0,.42,u+.05,s*.62,.3,.1,0,[.015,.015,.016],_(1))}return o.sign&&(n.box(0,r+.03,-.15,.34,.33,1.15,0,[1,1,1],_(5)),n.box(0,r+0,-.15,.5,.04,1,0,[.02,.02,.02],_(1))),n.build()}var Ve=(o,t,e,n={})=>{let i=o/2,s=o/4.85;return{L:o,W:t,H:e,wr:n.wr||.34,wb:[i-.93,-i+1],prof:[[-i,.36,.84,.72],[-i+.05,.28,.93,.86],[-i+.25,.22,.99,.945],[-i+.7,.19,1,.99],[-i+1.5,.18,.97,1],[0,.18,.94,1],[i-1.5,.18,.935,.997],[i-.8,.19,.87,.975],[i-.3,.21,.79,.9],[i-.08,.25,.71,.78],[i,.33,.6,.62]],cab:[[-i+.55*s,.97,.995,.84,.8],[-i+1*s,.96,e-.22,.89,.74],[-i+1.45*s,.95,e-.06,.92,.7],[-i+2*s,.93,e,.93,.685],[i-2.6,.92,e,.93,.685],[i-2.15,.92,e-.07,.93,.7],[i-1.7,.915,e-.27,.92,.755],[i-1.24,.91,.935,.9,.81]],my:.985,mz:i-1.78,ly:.655,belt:.94,...n}},Ja={sedan:Ve(4.85,1.86,1.44),taxi:Ve(4.95,1.88,1.5,{sign:1}),police:Ve(4.95,1.9,1.47,{cop:1}),limo:Ve(8.6,1.92,1.48,{seats:[2.1,.9,-.4,-1.7,-2.6]}),sport:{...Ve(4.55,1.98,1.2,{wr:.355}),cal:[.75,.04,.03],rim:[.44,.45,.47],prof:[[-2.27,.4,.84,.76],[-2.2,.26,.9,.9],[-1.9,.18,.945,.985],[-1.35,.14,.95,1],[-.6,.13,.86,.975],[.2,.13,.81,.965],[.9,.13,.83,.985],[1.4,.13,.82,.99],[1.8,.14,.73,.95],[2.1,.16,.62,.87],[2.27,.2,.48,.7]],cab:[[-1.95,.92,.945,.78,.72],[-1.3,.9,1.06,.83,.66],[-.75,.86,1.17,.86,.635],[-.35,.84,1.2,.87,.63],[.05,.82,1.17,.87,.645],[.5,.815,1.02,.865,.7],[1.02,.81,.83,.85,.77]],ly:.56,my:.9,mz:.6,belt:.83,wb:[1.36,-1.32],seats:[-.2]},muscle:{...Ve(4.9,1.97,1.29,{wr:.36}),cal:[.75,.55,.05],rim:[.44,.45,.47],prof:[[-2.45,.44,.86,.88],[-2.39,.32,.97,.955],[-2.1,.23,1,.99],[-1.3,.19,1,1],[-.5,.18,.95,.985],[.4,.18,.94,.985],[1.3,.18,.95,1],[2,.2,.93,.985],[2.34,.25,.89,.945],[2.45,.36,.78,.88]],cab:[[-2.05,.985,.995,.86,.8],[-1.4,.98,1.12,.88,.73],[-.85,.96,1.26,.9,.7],[-.35,.945,1.29,.9,.69],[.05,.94,1.25,.9,.705],[.42,.94,1.1,.89,.755],[.78,.94,.955,.87,.82]],ly:.7,my:1,mz:.38,belt:.95,wb:[1.5,-1.42],seats:[-.32],scoop:1},hyper:{...Ve(4.62,2.06,1.12,{wr:.35}),cal:[.75,.55,.05],rim:[.1,.1,.11],prof:[[-2.31,.42,.8,.8],[-2.24,.28,.88,.93],[-1.9,.17,.93,.995],[-1.3,.13,.92,1],[-.55,.12,.8,.955],[.3,.12,.74,.94],[1,.12,.77,.985],[1.45,.12,.76,1],[1.85,.12,.64,.96],[2.15,.13,.5,.88],[2.31,.16,.36,.72]],cab:[[-1.7,.9,.925,.62,.54],[-1,.86,1.02,.74,.56],[-.45,.8,1.1,.81,.575],[0,.77,1.12,.84,.58],[.45,.755,1.06,.85,.61],[.9,.75,.93,.85,.66],[1.4,.745,.765,.82,.74]],ly:.5,my:.86,mz:.92,belt:.77,wb:[1.42,-1.36],seats:[.1],wing:1.08},moto:{moto:1,L:2.12,W:.78,H:1.1,wr:.32},suv:{...Ve(5,2,1.82,{wr:.4}),prof:[[-2.5,.42,1.04,.84],[-2.44,.32,1.12,.93],[-2.1,.26,1.15,.99],[-1.4,.25,1.12,1],[0,.25,1.09,1],[1.2,.25,1.09,1],[1.9,.27,1.05,.98],[2.3,.31,.98,.91],[2.44,.35,.9,.84],[2.5,.42,.8,.74]],cab:[[-2.42,1.1,1.16,.9,.84],[-2.25,1.1,1.56,.92,.79],[-2.05,1.1,1.77,.935,.755],[-1.6,1.1,1.82,.94,.75],[.1,1.08,1.82,.94,.75],[.5,1.075,1.76,.94,.76],[.9,1.07,1.47,.93,.8],[1.32,1.06,1.09,.92,.85]],ly:.82,my:1.17,mz:.82,belt:1.09,wb:[1.5,-1.45],seats:[.15,-.85]},bus:{box:1,L:12.4,W:2.6,H:4.1,wr:.5,wb:[4.2,-3.4],belt:1.4,prof:[[-6.2,.45,1.35,.95],[-6.05,.35,1.4,1],[6,.35,1.4,1],[6.2,.45,1.35,.95]],cab:[[-6.15,1.4,4,.99,.95],[-6,1.4,4.1,.995,.96],[5.7,1.4,4.1,.995,.96],[6.15,1.4,4.05,.98,.93]],ly:.75,mir:0,cabin:0}},Lf=Ba(Ve,Ja),wi={...Ja,...Lf};for(let[o,t,e,n]of[["sedan",0,0],["taxi",0,0],["police",0,1],["limo",3,0],["sport",5,5],["muscle",6,6],["hyper",4,4],["suv",0,3],["hatch",7,3],["lumo",1,1],["coupe",5,0],["roadster",5,2],["gt",5,4],["wedge",4,5],["orbita",1,1],["pickup",3,3,.77],["van",7,3],["regent",3,0],["magnat",3,0],["classic",2,2],["reina",2,2]])wi[o].face=t,wi[o].back=e,n&&(wi[o].ty=n);var i2=`vec3 rxDx=dFdx(vO),rxDy=dFdy(vO); { vec3 o=vO; float f=vD.x,hw=vD.y,wr=vD.z,bl=vD.w,ax=abs(o.x),K=vK; vec3 n=normalize(vN0); float px=max(length(fwidth(o)),.0008); float sd=smoothstep(.55,.75,abs(n.x)); bool big=f>5.; vec3 paint=diffuseColor.rgb; float gap=0.;
  if(K>.1&&K<.3&&(sd>.5&&abs(o.z-((vE.x+vE.y)*.5+.02))<1.12&&o.y>.30||o.y>vE.w-.12&&n.y>.4)) diffuseColor.rgb=vec3(.86,.87,.88);
  int st=K<.1?int(K*50.+.01):0; if(K<.1&&fract(K*50.+.01)>.3&&ax<hw*.76&&o.z<vE.x-wr-.26&&o.z>vE.y+wr+.12&&n.y>.25) discard;
  if(vF.z>.1&&(K<.3||K>3.5&&K<4.5)) ${qa}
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
  else if(K>.5) { diffuseColor.rgb=vC2; kR=K>5.5?.9:.42; } if(K>.3&&K<.5) kR=.24; if(K>.9&&K<1.1) kR=vC2.r>.3?.28:.8; if(K>1.4&&K<2.3) kR=vC2.r>.2?.26:.86; ${Xa} }`;function $a(o){let t=o.attributes,e=t.position.count,n=new Int16Array(e*4),i=new Uint8Array(e*4),s=t.normal.array,r=t.color.array;for(let a=0;a<e;a++){for(let c=0;c<3;c++)n[a*4+c]=Math.round(Rs(s[a*3+c],-1,1)*32767),i[a*4+c]=Math.round(Rs(r[a*3+c],0,1)*255);i[a*4+3]=255}let l={};for(let a of["aD","aE","aF"])t[a]&&(l[a]=[...t[a].array.slice(0,4)]);return{A:{position:[t.position.array,3],normal:[n,4,1],color:[i,4,1],aK:[t.aK.array,1]},ix:o.index?o.index.array:null,all:l}}console.warn=()=>{};var lo=new Map,Nf=o=>{let t=lo.get(o);return t===void 0&&(t=ri.toHalfFloat(o),lo.size<5e3&&lo.set(o,t)),t},Os=[],rn=o=>(Os.includes(o.buffer)||Os.push(o.buffer),o),Ff=o=>{let t=Cs(o.geometry),e={},n=/^(conc|metal|dark)$/.test(o.material.name);if(!t.attributes.position.count)return null;t.boundingSphere||t.computeBoundingSphere();for(let r in t.attributes){if(r==="uv"&&n)continue;let l=t.attributes[r];if(r==="normal"){let a=l.count,c=new Int8Array(a*4),h=l.array;for(let f=0;f<a;f++)c[f*4]=h[f*3]*127,c[f*4+1]=h[f*3+1]*127,c[f*4+2]=h[f*3+2]*127;e[r]=[rn(c),4,!0]}else if(r==="color"||r==="aS"||r==="aF"){let a=l.array,c=new Uint16Array(a.length);for(let h=0;h<a.length;h++)c[h]=Nf(a[h]);e[r]=[rn(c),l.itemSize,!1,1]}else e[r]=[rn(l.array),l.itemSize,!1]}let i={mat:o.material.name,A:e,ix:t.index?rn(t.index.array):null,cast:o.castShadow,rec:o.receiveShadow,ro:o.renderOrder,small:!!o.userData.small,kd:o.userData.kd,sp:t.boundingSphere};o.isInstancedMesh&&(o.computeBoundingSphere(),i.im=rn(o.instanceMatrix.array),i.n=o.count,i.sp2=o.boundingSphere);let s=r=>({x:r.center.x,y:r.center.y,z:r.center.z,r:r.radius});return i.sp=s(i.sp),i.sp2&&(i.sp2=s(i.sp2)),i},Qa=(o,t=56e4)=>{let e=o.ix?o.ix.byteLength:0;for(let x in o.A)e+=o.A[x][0].byteLength;if(o.im||e<=t)return[o];let n=o.A.position[0],i=(o.ix?o.ix.length:n.length/3)/3,s=x=>o.ix?o.ix[x]:x;if(i<200)return[o];let r=1e9,l=-1e9,a=1e9,c=-1e9,h=new Float32Array(i),f=new Float32Array(i);for(let x=0;x<i;x++){let v=s(x*3)*3,R=s(x*3+1)*3,_=s(x*3+2)*3,y=(n[v]+n[R]+n[_])/3,M=(n[v+2]+n[R+2]+n[_+2])/3;h[x]=y,f[x]=M,r=Math.min(r,y),l=Math.max(l,y),a=Math.min(a,M),c=Math.max(c,M)}let u=l-r>c-a?h:f,d=u.slice().sort()[i>>1],p=[];for(let x of[0,1]){let v=new Map,R=[],_=[];for(let A=0;A<i;A++)if(u[A]<d!=!!x)for(let k=0;k<3;k++){let g=s(A*3+k),m=v.get(g);m===void 0&&(m=R.length,v.set(g,m),R.push(g)),_.push(m)}if(!_.length)return[o];let y={};for(let A in o.A){let[k,g,...m]=o.A[A],w=k.length/(n.length/3),b=new k.constructor(R.length*w);for(let I=0;I<R.length;I++)for(let S=0;S<w;S++)b[I*w+S]=k[R[I]*w+S];y[A]=[rn(b),g,...m]}let M=y.position[0],U=[1e9,1e9,1e9],P=[-1e9,-1e9,-1e9];for(let A=0;A<M.length;A++)U[A%3]=Math.min(U[A%3],M[A]),P[A%3]=Math.max(P[A%3],M[A]);let T=U.map((A,k)=>(A+P[k])/2),C=0;for(let A=0;A<M.length;A+=3)C=Math.max(C,Math.hypot(M[A]-T[0],M[A+1]-T[1],M[A+2]-T[2]));p.push(...Qa({...o,A:y,ix:rn(R.length<65536?new Uint16Array(_):new Uint32Array(_)),sp:{x:T[0],y:T[1],z:T[2],r:C}},t))}return p};onmessage=async({data:{id:o,base:t,low:e,car:n}})=>{if(n){try{let i=$a(Cs(Za(wi[n],2))),s=Object.values(i.A).map(r=>r[0].buffer);i.ix&&s.push(i.ix.buffer),postMessage({car:n,g:i},s)}catch{postMessage({car:n,g:null})}return}try{Os.length=0;let[i,s,r,l]=await Promise.all([fetch(t+"block.json").then(v=>{if(!v.ok)throw new Error("block "+o);return v.json()}),fetch(t+"../net.json").then(v=>v.json()),fetch(t+"walk.png").then(v=>v.blob()).then(v=>createImageBitmap(v)),fetch(t+"mini.webp").then(v=>v.blob()).then(v=>createImageBitmap(v))]),a=new OffscreenCanvas(r.width,r.height).getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0);let c=a.getImageData(0,0,r.width,r.height).data,h=rn(new Uint8Array(r.width*r.height));for(let v=0;v<h.length;v++){let R=c[v*4];h[v]=R>220?4:R>150?3:R>90?2:R>30?1:0}i.seg=s;let f=[],u={add:(...v)=>f.push(...v)},d=Ia({}),p=La(u,i,d,{},e,1);Ua(u,i,[],d,e,1),Da(o,u,d);let x=f.filter(v=>v.isMesh&&v.material.name!=="signal").map(Ff).filter(Boolean).flatMap(v=>Qa(v));if(x.some(v=>!v.mat))throw new Error("material without a name");postMessage({id:o,meshes:x,heads:p.heads,walk:{g:h,W:r.width,H:r.height},mini:l,D:{b:i.b,deck:i.deck,stairs:i.stairs,lifts:i.lifts,trees:i.trees,pn:i.pn,pe:i.pe,bush:i.bush,HB:i.HB,piers:i.piers,masts:p.masts}},[...Os,l])}catch(i){postMessage({id:o,err:String(i.message||i)})}};})();
