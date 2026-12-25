var tt=1001,Ei=1002,ac=1003,ed=1006,i=1008,a=1009,o=1014,s=1015,c=1016,l=1023,u=1026,d=1027,f=1030,p=2300,m=2301,h=`srgb`,g=`srgb-linear`,_=`linear`,v=`srgb`;function y(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var b={};function x(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function S(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function C(...e){e=S(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function w(...e){e=S(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function T(...e){let t=e.join(` `);t in b||(b[t]=!0,C(...e))}var E={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},D=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},O=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ee=1234567,k=Math.PI/180,A=180/Math.PI;function j(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(O[e&255]+O[e>>8&255]+O[e>>16&255]+O[e>>24&255]+`-`+O[t&255]+O[t>>8&255]+`-`+O[t>>16&15|64]+O[t>>24&255]+`-`+O[n&63|128]+O[n>>8&255]+`-`+O[n>>16&255]+O[n>>24&255]+O[r&255]+O[r>>8&255]+O[r>>16&255]+O[r>>24&255]).toLowerCase()}function M(e,t,n){return Math.max(t,Math.min(n,e))}function te(e,t){return(e%t+t)%t}function N(e,t,n){return(1-n)*e+n*t}function ne(e){return 2**Math.floor(Math.log2(e))}function re(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ie(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=re(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ae(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=re(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var oe={DEG2RAD:k,RAD2DEG:A,generateUUID:j,clamp:M,euclideanModulo:te,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:N,damp:function(e,t,n,r){return N(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(te(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ee=e);let t=ee+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*k},radToDeg:function(e){return e*A},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ne,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:C(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ae,denormalize:ie},P=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=M(this.x,e.x,t.x),this.y=M(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=M(this.x,e,t),this.y=M(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(M(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(M(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:C(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(M(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(le.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(le.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=M(this.x,e.x,t.x),this.y=M(this.y,e.y,t.y),this.z=M(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=M(this.x,e,t),this.y=M(this.y,e,t),this.z=M(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(M(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ce.copy(this).projectOnVector(e),this.sub(ce)}reflect(e){return this.sub(ce.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(M(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ce=new F,le=new se,I=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return T(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ue.makeScale(e,t)),this}rotate(e){return T(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ue.makeRotation(-e)),this}translate(e,t){return T(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ue.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ue=new I,de=new I().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fe=new I().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),pe=function(){let e={enabled:!0,workingColorSpace:g,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=me(e.r),e.g=me(e.g),e.b=me(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=he(e.r),e.g=he(e.g),e.b=he(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[g]:{primaries:t,whitePoint:r,transfer:_,toXYZ:de,fromXYZ:fe,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:h},outputColorSpaceConfig:{drawingBufferColorSpace:h}},[h]:{primaries:t,whitePoint:r,transfer:v,toXYZ:de,fromXYZ:fe,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:h}}}),e}();function me(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function he(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ge,_e=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ge===void 0&&(ge=y(`canvas`)),ge.width=e.width,ge.height=e.height;let t=ge.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ge}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=y(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=me(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(me(t[e]/255)*255):t[e]=me(t[e]);return{data:t,width:e.width,height:e.height}}return C(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ve=0,ye=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ve++}),this.uuid=j(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(be(r[t].image)):e.push(be(r[t]))}else e=be(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_e.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(C(`Texture: Unable to serialize Texture.`),{})}var xe=0,Se=new F,Ce=class e extends D{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=tt,o=tt,s=ed,c=i,u=l,d=a,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xe++}),this.uuid=j(),this.name=``,this.source=new ye(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=s,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Se).x}get height(){return this.source.getSize(Se).y}get depth(){return this.source.getSize(Se).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){C(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?C(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case tt:e.x=e.x<0?0:1;break;case Ei:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case tt:e.y=e.y<0?0:1;break;case Ei:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null,Ce.DEFAULT_MAPPING=300,Ce.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=M(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=M(this.x,e.x,t.x),this.y=M(this.y,e.y,t.y),this.z=M(this.z,e.z,t.z),this.w=M(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=M(this.x,e,t),this.y=M(this.y,e,t),this.z=M(this.z,e,t),this.w=M(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(M(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Te=class extends D{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ed,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new we(0,0,e,t),this.scissorTest=!1,this.viewport=new we(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ce({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ed,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ye(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ee=class extends Te{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},et=class extends Ce{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ac,this.minFilter=ac,this.wrapR=tt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Ce{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ac,this.minFilter=ac,this.wrapR=tt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},L=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nt.setFromMatrixColumn(e,0).length(),i=1/nt.setFromMatrixColumn(e,1).length(),a=1/nt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(it,e,at)}lookAt(e,t,n){let r=this.elements;return ct.subVectors(e,t),ct.lengthSq()===0&&(ct.z=1),ct.normalize(),ot.crossVectors(n,ct),ot.lengthSq()===0&&(Math.abs(n.z)===1?ct.x+=1e-4:ct.z+=1e-4,ct.normalize(),ot.crossVectors(n,ct)),ot.normalize(),st.crossVectors(ct,ot),r[0]=ot.x,r[4]=st.x,r[8]=ct.x,r[1]=ot.y,r[5]=st.y,r[9]=ct.y,r[2]=ot.z,r[6]=st.z,r[10]=ct.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*te,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*O+s*j+c*ne,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*te,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*O+d*j+f*ne,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*te,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*O+h*j+g*ne,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*te,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*O+y*j+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nt.set(r[0],r[1],r[2]).length(),o=nt.set(r[4],r[5],r[6]).length(),s=nt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rt.copy(this);let c=1/a,l=1/o,u=1/s;return rt.elements[0]*=c,rt.elements[1]*=c,rt.elements[2]*=c,rt.elements[4]*=l,rt.elements[5]*=l,rt.elements[6]*=l,rt.elements[8]*=u,rt.elements[9]*=u,rt.elements[10]*=u,t.setFromRotationMatrix(rt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nt=new F,rt=new L,it=new F(0,0,0),at=new F(1,1,1),ot=new F,st=new F,ct=new F,lt=new L,R=new se,ut=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(M(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-M(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(M(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-M(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(M(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-M(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:C(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return R.setFromEuler(this),this.setFromQuaternion(R,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ut.DEFAULT_ORDER=`XYZ`;var dt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ft=0,z=new F,pt=new se,B=new L,mt=new F,ht=new F,gt=new F,_t=new se,vt=new F(1,0,0),yt=new F(0,1,0),bt=new F(0,0,1),xt={type:`added`},St={type:`removed`},Ct={type:`childadded`,child:null},wt={type:`childremoved`,child:null},Tt=!0,Et=!0,en=class e extends D{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ft++}),this.uuid=j(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new ut,r=new se,i=new F(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new L},normalMatrix:{value:new I}}),this.matrix=new L,this.matrixWorld=new L,this.matrixAutoUpdate=Tt,this.matrixWorldAutoUpdate=Et,this.matrixWorldNeedsUpdate=!1,this.layers=new dt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pt.setFromAxisAngle(e,t),this.quaternion.multiply(pt),this}rotateOnWorldAxis(e,t){return pt.setFromAxisAngle(e,t),this.quaternion.premultiply(pt),this}rotateX(e){return this.rotateOnAxis(vt,e)}rotateY(e){return this.rotateOnAxis(yt,e)}rotateZ(e){return this.rotateOnAxis(bt,e)}translateOnAxis(e,t){return z.copy(e).applyQuaternion(this.quaternion),this.position.add(z.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vt,e)}translateY(e){return this.translateOnAxis(yt,e)}translateZ(e){return this.translateOnAxis(bt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(B.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mt.copy(e):mt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ht.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?B.lookAt(ht,mt,this.up):B.lookAt(mt,ht,this.up),this.quaternion.setFromRotationMatrix(B),r&&(B.extractRotation(r.matrixWorld),pt.setFromRotationMatrix(B),this.quaternion.premultiply(pt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?w(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xt),Ct.child=e,this.dispatchEvent(Ct),Ct.child=null):w(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(St),wt.child=e,this.dispatchEvent(wt),wt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),B.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),B.multiply(e.parent.matrixWorld)),e.applyMatrix4(B),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xt),Ct.child=e,this.dispatchEvent(Ct),Ct.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ht,e,gt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ht,_t,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return T(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tt}static set DEFAULT_MATRIX_AUTO_UPDATE(e){T(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tt=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return T(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Et}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){T(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Et=e}};en.DEFAULT_UP=new F(0,1,0);var tn=class extends en{constructor(){super(),this.isGroup=!0,this.type=`Group`}},nn={type:`move`},rn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},an={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},on={h:0,s:0,l:0},sn={h:0,s:0,l:0};function cn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=h){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pe.workingColorSpace){return this.r=e,this.g=t,this.b=n,pe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pe.workingColorSpace){if(e=te(e,1),t=M(t,0,1),n=M(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=cn(i,r,e+1/3),this.g=cn(i,r,e),this.b=cn(i,r,e-1/3)}return pe.colorSpaceToWorking(this,r),this}setStyle(e,t=h){function n(t){t!==void 0&&parseFloat(t)<1&&C(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:C(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);C(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=h){let n=an[e.toLowerCase()];return n===void 0?C(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=me(e.r),this.g=me(e.g),this.b=me(e.b),this}copyLinearToSRGB(e){return this.r=he(e.r),this.g=he(e.g),this.b=he(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=h){return pe.workingToColorSpace(ln.copy(this),e),Math.round(M(ln.r*255,0,255))*65536+Math.round(M(ln.g*255,0,255))*256+Math.round(M(ln.b*255,0,255))}getHexString(e=h){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pe.workingColorSpace){pe.workingToColorSpace(ln.copy(this),t);let n=ln.r,r=ln.g,i=ln.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=pe.workingColorSpace){return pe.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=h){pe.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,r=ln.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(on),this.setHSL(on.h+e,on.s+t,on.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(on),e.getHSL(sn),on.s===0&&(on.h=sn.h),sn.s===0&&(sn.h=on.h);let n=N(on.h,sn.h,t),r=N(on.s,sn.s,t),i=N(on.l,sn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new V;V.NAMES=an;var un=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dn=class extends en{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ut,this.environmentIntensity=1,this.environmentRotation=new ut,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fn=new F,pn=new F,mn=new F,hn=new F,gn=new F,_n=new F,vn=new F,yn=new F,bn=new F,xn=new F,Sn=new we,Cn=new we,wn=new we,Tn=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fn.subVectors(e,t),r.cross(fn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fn.subVectors(r,t),pn.subVectors(n,t),mn.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(pn),s=fn.dot(mn),c=pn.dot(pn),l=pn.dot(mn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hn)!==null&&hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hn.x),s.addScaledVector(a,hn.y),s.addScaledVector(o,hn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Sn.setScalar(0),Cn.setScalar(0),wn.setScalar(0),Sn.fromBufferAttribute(e,t),Cn.fromBufferAttribute(e,n),wn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sn,i.x),a.addScaledVector(Cn,i.y),a.addScaledVector(wn,i.z),a}static isFrontFacing(e,t,n,r){return fn.subVectors(n,t),pn.subVectors(e,t),fn.cross(pn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),fn.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gn.subVectors(r,n),_n.subVectors(i,n),yn.subVectors(e,n);let s=gn.dot(yn),c=_n.dot(yn);if(s<=0&&c<=0)return t.copy(n);bn.subVectors(e,r);let l=gn.dot(bn),u=_n.dot(bn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gn,a);xn.subVectors(e,i);let f=gn.dot(xn),p=_n.dot(xn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_n,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return vn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(vn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gn,a).addScaledVector(_n,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tr):tr.fromBufferAttribute(r,t),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lr),ur.subVectors(this.max,lr),rr.subVectors(e.a,lr),ir.subVectors(e.b,lr),ar.subVectors(e.c,lr),!mr(pr,rr,ir,ar,ur)))return!1;or.subVectors(ir,rr),sr.subVectors(ar,ir),cr.subVectors(rr,ar);let t=[0,-or.z,or.y,0,-sr.z,sr.y,0,-cr.z,cr.y,or.z,0,-or.x,sr.z,0,-sr.x,cr.z,0,-cr.x,-or.y,or.x,0,-sr.y,sr.x,0,-cr.y,cr.x,0];return mr(t,rr,ir,ar,ur)?(dr.crossVectors(or,sr),t=[dr.x,dr.y,dr.z],mr(t,rr,ir,ar,ur)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new F,new F,new F,new F,new F,new F,new F,new F],tr=new F,nr=new En,rr=new F,ir=new F,ar=new F,or=new F,sr=new F,cr=new F,lr=new F,ur=new F,dr=new F,fr=new F,pr=[1,0,0,0,1,0,0,0,1];function mr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fr.fromArray(e,a);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),s=t.dot(fr),c=n.dot(fr),l=r.dot(fr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hr=new F,gr=new P,_r=0,vr=class extends D{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_r++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=s,this.version=0,this._normalizationScale=e===void 0?void 0:re(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix4(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyNormalMatrix(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.transformDirection(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ie(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ae(e,this.array):Math.round(e*t)}},yr=class extends vr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},br=class extends vr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xr=class extends vr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sr=new En,Cr=new F,wr=new F,Tr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(wr)),this.expandByPoint(Cr.copy(e.center).sub(wr)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Er=0,ei=new L,ti=new en,ni=new F,ri=new En,ii=new En,ai=new F,oi=new F,si=new F,ci=class e extends D{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=j(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?br:yr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return ti.lookAt(e),ti.updateMatrix(),this.applyMatrix4(ti.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ni).negate(),this.translate(ni.x,ni.y,ni.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&C(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)w(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ri.setFromBufferAttribute(n),this.morphTargetsRelative?(oi.addVectors(this.boundingBox.min,ri.min),si.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(oi),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&w(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)w(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ii.setFromBufferAttribute(n),this.morphTargetsRelative?(oi.addVectors(ri.min,ii.min),si.addVectors(ri.max,ii.max),ri.expandByPoint(oi),ri.expandByPoint(si)):(ri.expandByPoint(ii.min),ri.expandByPoint(ii.max))}ri.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ai.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ai));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ai.fromBufferAttribute(a,t),o&&(ni.fromBufferAttribute(e,t),ai.add(ni)),r=Math.max(r,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&w(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){w(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let l=new F,u=new F,d=new F,f=new P,p=new P,m=new P,h=new F,g=new F;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new F,b=new F,x=new F,S=new F;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vr(a,r,i)}if(this.index===null)return C(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},li=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=j()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ui(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ui(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ui(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=j()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var di=new F,fi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:re(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){x(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){x(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ie(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ae(e,this.data.array):Math.round(e*t)}},pi=new F,mi=new F,hi=new I,gi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pi.subVectors(n,t).cross(mi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hi.getNormalMatrix(e),r=this.coplanarPoint(pi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_i=0,vi=class extends D{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_i++}),this.uuid=j(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){C(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?C(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new gi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},yi=new F,bi=new F,xi=class extends en{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){yi.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(yi);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){yi.setFromMatrixPosition(e.matrixWorld),bi.setFromMatrixPosition(this.matrixWorld);let n=yi.distanceTo(bi)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},Si=new F,Ci=new F,wi=new F,Ti=new F,t=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ci.copy(e).add(t).multiplyScalar(.5),wi.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Ci);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wi),o=Ti.dot(this.direction),s=-Ti.dot(wi),c=Ti.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ci).addScaledVector(wi,d),f}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),r=Si.dot(Si)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*k,oe=ee-N*k,P=A-te*M,se=j-N*M,F=P*oe-se*ae,ce=re*se-ie*P,le=ae*ie-oe*re;if(r){if(F<0||ce<0||le<0)return null}else if((F<0||ce<0||le<0)&&(F>0||ce>0||le>0))return null;let I=F+ce+le;if(I===0)return null;let ue=ne*(F*D+ce*k+le*M);return(I>0?ue<0:ue>0)?null:this.at(ue/I,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ea=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ta=new L,na=new t,ra=new Tr,ia=new F,aa=new F,oa=new F,sa=new F,ca=new F,la=new F,ua=new F,da=new P,fa=new P,pa=new P,ma=new we,ha=new we,ga=new F,_a=new F,va=class extends en{constructor(e=new ci,t=new ea){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ha.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ma.fromBufferAttribute(a[e],t),o?ha.addScaledVector(ma,r):ha.addScaledVector(ma.sub(n),r))}n.add(ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),na.copy(e.ray).recast(e.near),ra.containsPoint(na.origin)===!1&&(na.intersectSphere(ra,ia)===null||na.origin.distanceToSquared(ia)>(e.far-e.near)**2)||(ta.copy(i).invert(),na.copy(e.ray).applyMatrix4(ta),(n.boundingBox===null||na.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,na)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ya(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ya(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ya(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ya(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ya(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,aa),e.getVertexAttribute(`position`,c,oa),e.getVertexAttribute(`position`,l,sa);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_a.copy(s),_a.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_a);return c<n.near||c>n.far?null:{distance:c,point:_a.clone(),object:e}}(e,t,n,r,aa,oa,sa,ga);if(u){let t=new F;Tn.getBarycoord(ga,aa,oa,sa,t),i&&(e.getVertexAttribute(`uv`,s,da),e.getVertexAttribute(`uv`,c,fa),e.getVertexAttribute(`uv`,l,pa),u.uv=new P().addScaledVector(da,t.x).addScaledVector(fa,t.y).addScaledVector(pa,t.z)),a&&(e.getVertexAttribute(`uv1`,s,da),e.getVertexAttribute(`uv1`,c,fa),e.getVertexAttribute(`uv1`,l,pa),u.uv1=new P().addScaledVector(da,t.x).addScaledVector(fa,t.y).addScaledVector(pa,t.z)),o&&(e.getVertexAttribute(`normal`,s,ca),e.getVertexAttribute(`normal`,c,la),e.getVertexAttribute(`normal`,l,ua),u.normal=new F().addScaledVector(ca,t.x).addScaledVector(la,t.y).addScaledVector(ua,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new F,materialIndex:0};Tn.getNormal(aa,oa,sa,n.normal),u.face=n,u.barycoord=t}return u}var ba=new we,xa=new we,Sa=new we,Ca=new we,wa=new we,Ta=new F,Ea=new Tr,eo=new L,to=new t,no=class extends va{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new L,this.bindMatrixInverse=new L,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(r),e.ray.intersectsSphere(Ea)!==!1&&(eo.copy(r).invert(),to.copy(e.ray).applyMatrix4(eo),this.boundingBox===null||to.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,to))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(wa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,wa),n.x=wa.x,n.y=wa.y,n.z=wa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new we,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():C(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xa.fromBufferAttribute(r.attributes.skinIndex,e),Sa.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ba.copy(t),t.set(0,0,0,0)):(ba.set(t.x,t.y,t.z,1),t.set(0,0,0)),ba.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Sa.getComponent(e);if(r!==0){let i=xa.getComponent(e);Ca.copy(ba).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Ca,r)}}return t.isVector4&&(t.w=ba.w),t.applyMatrix4(this.bindMatrixInverse)}},ro=class extends en{constructor(){super(),this.isBone=!0,this.type=`Bone`}},io=class extends Ce{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ac,l=ac,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ao=new L,oo=new L,so=class e{constructor(e=[],t=[]){this.uuid=j(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){C(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new L)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new L;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:oo;ao.multiplyMatrices(i,t[r]),ao.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new io(t,e,e,l,s);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(C(`Skeleton: No bone found with UUID:`,r),i=new ro),this.bones.push(i),this.boneInverses.push(new L().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},co=class extends vr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lo=new L,uo=new L,fo=[],po=new En,mo=new L,ho=new va,go=new Tr,_o=class extends va{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new co(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,mo)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),po.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(po)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),go.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),e.ray.intersectsSphere(go)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,lo),uo.multiplyMatrices(n,lo),ho.matrixWorld=uo,ho.raycast(e,fo);for(let e=0,n=fo.length;e<n;e++){let n=fo[e];n.instanceId=i,n.object=this,t.push(n)}fo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(r*this.count),r,this.count,1028,s));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return i[c]=o,i.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vo=new Tr,yo=new P(.5,.5),bo=new F,xo=class{constructor(e=new gi,t=new gi,n=new gi,r=new gi,i=new gi,a=new gi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vo)}intersectsSprite(e){return vo.center.set(0,0,0),vo.radius=.7071067811865476+yo.distanceTo(e.center),vo.applyMatrix4(e.matrixWorld),this.intersectsSphere(vo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bo.x=r.normal.x>0?e.max.x:e.min.x,bo.y=r.normal.y>0?e.max.y:e.min.y,bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},So=new L,Co=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];So.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xo),n[e].setFromProjectionMatrix(So,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xo),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},wo=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},To=new F,Eo=new F,es=new L,ts=new t,ns=new Tr,rs=new F,is=new F,as=class extends en{constructor(e=new ci,t=new wo){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)To.fromBufferAttribute(t,e-1),Eo.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=To.distanceTo(Eo);e.setAttribute(`lineDistance`,new xr(n,1))}else C(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(r),ns.radius+=i,e.ray.intersectsSphere(ns)===!1)return;es.copy(r).invert(),ts.copy(e.ray).applyMatrix4(es);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=os(this,e,ts,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=os(this,e,ts,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=os(this,e,ts,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=os(this,e,ts,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function os(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(To.fromBufferAttribute(s,i),Eo.fromBufferAttribute(s,a),n.distanceSqToSegment(To,Eo,rs,is)>r)return;rs.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(rs);if(!(c<t.near||c>t.far))return{distance:c,point:is.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ss=new F,cs=new F,ls=class extends as{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ss.fromBufferAttribute(t,e),cs.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ss.distanceTo(cs);e.setAttribute(`lineDistance`,new xr(n,1))}else C(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},us=class extends as{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ds=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fs=new L,ps=new t,ms=new Tr,hs=new F,gs=class extends en{constructor(e=new ci,t=new ds){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(r),ms.radius+=i,e.ray.intersectsSphere(ms)===!1)return;fs.copy(r).invert(),ps.copy(e.ray).applyMatrix4(fs);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);hs.fromBufferAttribute(l,n),_s(hs,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)hs.fromBufferAttribute(l,a),_s(hs,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _s(e,t,n,r,i,a,o){let s=ps.distanceSqToPoint(e);if(s<n){let n=new F;ps.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vs=class extends Ce{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ys=class extends Ce{constructor(e,t,n=o,r,i,a,s=ac,c=ac,l,d=u,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},r,i,a,s,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ye(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bs=class extends ys{constructor(e,t=o,n=301,r,i,a=ac,s=ac,c,l=u){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,r,i,a,s,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xs=class extends Ce{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ss=class e extends ci{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xr(c,3)),this.setAttribute(`normal`,new xr(l,3)),this.setAttribute(`uv`,new xr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cs=class e extends ci{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new xr(a,3)),this.setAttribute(`normal`,new xr(o,3)),this.setAttribute(`uv`,new xr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ws=class e extends ci{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new xr(u,3)),this.setAttribute(`normal`,new xr(d,3)),this.setAttribute(`uv`,new xr(f,2));function _(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ts=class e extends ci{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new xr(i,3)),this.setAttribute(`normal`,new xr(i.slice(),3)),this.setAttribute(`uv`,new xr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Es=class e extends Ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ec=class e extends ci{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xr(p,3)),this.setAttribute(`normal`,new xr(m,3)),this.setAttribute(`uv`,new xr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tc=class e extends ci{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new F,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new xr(s,3)),this.setAttribute(`normal`,new xr(c,3)),this.setAttribute(`uv`,new xr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nc=class e extends ci{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xr(p,3)),this.setAttribute(`normal`,new xr(m,3)),this.setAttribute(`uv`,new xr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rc=class e extends ci{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new F,f=new F,p=new F;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xr(c,3)),this.setAttribute(`normal`,new xr(l,3)),this.setAttribute(`uv`,new xr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ic(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(oc(i))i.isRenderTargetTexture?(C(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(oc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=ic(e[n]);for(let e in r)t[e]=r[e]}return t}function oc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var cc={clone:ic,merge:n},lc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dc=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lc,this.fragmentShader=uc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ic(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new we().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new L().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fc=class extends dc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pc=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mc=class extends pc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new P(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new V(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new V(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new V(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return M(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return T(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){T(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hc=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _c(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function yc(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function bc(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var xc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sc=class extends xc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cc=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wc=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tc=class extends xc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tl(n,t,g,y,r);i[p]=Ec(x,o,_,b,m)}return i}};function Ec(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function el(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ec(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=el(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_c(t,this.TimeBufferType),this.values=_c(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_c(e.times,Array),values:_c(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vc(e.settings)&&(n.settings={inTangents:_c(e.settings.inTangents,Array),outTangents:_c(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case p:t=this.InterpolantFactoryMethodDiscrete;break;case m:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return C(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return p;case this.InterpolantFactoryMethodLinear:return m;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vc(this.settings)&&(rl(this.settings.inTangents,e),rl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vc(this.settings)&&(il(this.settings.inTangents,e),il(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(w(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(w(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){w(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){w(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){w(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function il(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nl.prototype.ValueTypeName=``,nl.prototype.TimeBufferType=Float32Array,nl.prototype.ValueBufferType=Float32Array,nl.prototype.DefaultInterpolation=m;var al=class extends nl{constructor(e,t,n){super(e,t,n)}};al.prototype.ValueTypeName=`bool`,al.prototype.ValueBufferType=Array,al.prototype.DefaultInterpolation=p,al.prototype.InterpolantFactoryMethodLinear=void 0,al.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends nl{constructor(e,t,n,r){super(e,t,n,r)}};ol.prototype.ValueTypeName=`color`;var sl=class extends nl{constructor(e,t,n,r){super(e,t,n,r)}};sl.prototype.ValueTypeName=`number`;var cl=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)se.slerpFlat(i,0,a,c-o,a,c,s);return i}},ll=class extends nl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};ll.prototype.ValueTypeName=`quaternion`,ll.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends nl{constructor(e,t,n){super(e,t,n)}};ul.prototype.ValueTypeName=`string`,ul.prototype.ValueBufferType=Array,ul.prototype.DefaultInterpolation=p,ul.prototype.InterpolantFactoryMethodLinear=void 0,ul.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends nl{constructor(e,t,n,r){super(e,t,n,r)}};dl.prototype.ValueTypeName=`vector`;var fl=class{constructor(e=``,t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=j(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(pl(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(nl.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=yc(o);o=bc(o,1,c),s=bc(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new sl(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function pl(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return sl;case`vector`:case`vector2`:case`vector3`:case`vector4`:return dl;case`color`:return ol;case`quaternion`:return ll;case`bool`:case`boolean`:return al;case`string`:return ul}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),vc(e.settings)&&(n.settings={inTangents:_c(e.settings.inTangents,Float32Array),outTangents:_c(e.settings.outTangents,Float32Array)}),n}var ml={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(hl(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!hl(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function hl(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var gl=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},_l=class{constructor(e){this.manager=e===void 0?gl:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var vl={},yl=class extends Error{constructor(e,t){super(e),this.response=t}},bl=class extends _l{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ml.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(vl[e]!==void 0){vl[e].push({onLoad:t,onProgress:n,onError:r});return}vl[e]=[],vl[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&C(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=vl[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new yl(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ml.add(`file:${e}`,t);let n=vl[e];delete vl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=vl[e];if(n===void 0)throw this.manager.itemError(e),t;delete vl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xl=new WeakMap,Sl=class extends _l{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ml.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=xl.get(a);e===void 0&&(e=[],xl.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=y(`img`);function s(){l(),t&&t(this);let n=xl.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}xl.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ml.remove(`image:${e}`);let n=xl.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}xl.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ml.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Cl=class extends _l{constructor(e){super(e)}load(e,t,n,r){let i=new Ce,a=new Sl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},wl=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tl=class extends wl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},El=new L,eu=new F,tu=new F,nu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=a,this.map=null,this.mapPass=null,this.matrix=new L,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ru=new F,iu=new se,au=new F,ou=class extends en{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new L,this.projectionMatrix=new L,this.projectionMatrixInverse=new L,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ru,iu,au),au.x===1&&au.y===1&&au.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,iu,au.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ru,iu,au),au.x===1&&au.y===1&&au.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,iu,au.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},su=new F,cu=new P,lu=new P,uu=class extends ou{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=A*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(k*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return A*2*Math.atan(Math.tan(k*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){su.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(su.x,su.y).multiplyScalar(-e/su.z),su.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(su.x,su.y).multiplyScalar(-e/su.z)}getViewSize(e,t){return this.getViewBounds(e,cu,lu),t.subVectors(lu,cu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(k*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},du=class extends nu{constructor(){super(new uu(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=A*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fu=class extends wl{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new du}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pu=class extends nu{constructor(){super(new uu(90,1,.5,500)),this.isPointLightShadow=!0}},mu=class extends wl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hu=class extends ou{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gu=class extends nu{constructor(){super(new hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_u=class extends wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vu=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},yu=class extends ci{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},bu=new WeakMap,xu=class extends _l{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&C(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&C(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ml.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{bu.has(a)===!0?(r&&r(bu.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return ml.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),bu.set(s,t),ml.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ml.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Su=-90,Cu=1,wu=class extends en{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uu(Su,Cu,e,t);r.layers=this.layers,this.add(r);let i=new uu(Su,Cu,e,t);i.layers=this.layers,this.add(i);let a=new uu(Su,Cu,e,t);a.layers=this.layers,this.add(a);let o=new uu(Su,Cu,e,t);o.layers=this.layers,this.add(o);let s=new uu(Su,Cu,e,t);s.layers=this.layers,this.add(s);let c=new uu(Su,Cu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tu=class extends uu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Eu=RegExp(`[\\[\\]\\.:\\/]`,`g`),r=`[^\\[\\]\\.:\\/]`,td=`((?:WC+[\\/:])*)`.replace(`WC`,r),nd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,r),rd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,r),id=RegExp(`^`+td+`([^\\[\\]:\\/]+)?`+nd+rd+`$`),ad=[`material`,`materials`,`bones`,`map`],od=[`__proto__`,`constructor`,`prototype`],sd=class{constructor(e,t,n){let r=n||cd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Eu,``)}static parseTrackName(e){let t=id.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ad.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){C(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(od.includes(r)||od.includes(n.objectIndex)||od.includes(i)||od.includes(a)){w(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){w(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){w(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){w(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){w(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){w(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){w(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){w(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){w(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){w(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){w(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){w(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cd.Composite=sd,cd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},cd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},cd.prototype.GetterByBindingType=[cd.prototype._getValue_direct,cd.prototype._getValue_array,cd.prototype._getValue_arrayElement,cd.prototype._getValue_toArray],cd.prototype.SetterByBindingTypeAndVersioning=[[cd.prototype._setValue_direct,cd.prototype._setValue_direct_setNeedsUpdate,cd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cd.prototype._setValue_array,cd.prototype._setValue_array_setNeedsUpdate,cd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cd.prototype._setValue_arrayElement,cd.prototype._setValue_arrayElement_setNeedsUpdate,cd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cd.prototype._setValue_fromArray,cd.prototype._setValue_fromArray_setNeedsUpdate,cd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var ld=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),ud=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&C(`DataUtils.toHalfFloat(): Value out of range.`),e=M(e,-65504,65504),ld.floatView[0]=e;let t=ld.uint32View[0],n=t>>23&511;return ld.baseTable[n]+((t&8388607)>>ld.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return ld.uint32View[0]=ld.mantissaTable[ld.offsetTable[t]+(e&1023)]+ld.exponentTable[t],ld.floatView[0]}(e)}};function dd(e,t,n,r){let i=function(e){switch(e){case a:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case c:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case o:case 1013:case s:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case 1021:return e*t;case 1028:case 1029:return e*t/i.components*i.byteLength;case f:case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case l:case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?C(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pd(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var md={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},hd=class extends Ee{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ss(5,5,5),i=new dc({name:`CubemapFromEquirect`,uniforms:ic(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new va(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ed),new wu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wu(1,10,null),this._boxMesh=new va(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _d(e,t,n){return new hd(e,{minFilter:i,generateMipmaps:t,type:c,colorSpace:g,depthBuffer:n})}function vd(e,t,n){return new dc({name:e,uniforms:t,vertexShader:md.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yd(e){return vd(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bd(e){return vd(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xd=256,Sd=256,Cd=512,wd=class{constructor(e){this._cubeMapGenerator=new gd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ne(6/i),16),xd),o=Math.min(2*a,Sd),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_d(a,!1,!1),n.texture.minFilter=ed);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vd(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ne(n),Sd),Cd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_d(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},Td={basic:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:md.meshbasic_vert,fragmentShader:md.meshbasic_frag},lambert:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:md.meshlambert_vert,fragmentShader:md.meshlambert_frag},phong:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:md.meshphong_vert,fragmentShader:md.meshphong_frag},standard:{uniforms:n([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:md.meshphysical_vert,fragmentShader:md.meshphysical_frag},toon:{uniforms:n([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new V(0)}}]),vertexShader:md.meshtoon_vert,fragmentShader:md.meshtoon_frag},matcap:{uniforms:n([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:md.meshmatcap_vert,fragmentShader:md.meshmatcap_frag},points:{uniforms:n([H.points,H.fog]),vertexShader:md.points_vert,fragmentShader:md.points_frag},dashed:{uniforms:n([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:md.linedashed_vert,fragmentShader:md.linedashed_frag},depth:{uniforms:n([H.common,H.displacementmap]),vertexShader:md.depth_vert,fragmentShader:md.depth_frag},normal:{uniforms:n([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:md.meshnormal_vert,fragmentShader:md.meshnormal_frag},sprite:{uniforms:n([H.sprite,H.fog]),vertexShader:md.sprite_vert,fragmentShader:md.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:md.background_vert,fragmentShader:md.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:md.backgroundCube_vert,fragmentShader:md.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:md.cube_vert,fragmentShader:md.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:md.equirect_vert,fragmentShader:md.equirect_frag},distance:{uniforms:n([H.common,H.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:md.distance_vert,fragmentShader:md.distance_frag},shadow:{uniforms:n([H.lights,H.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:md.shadow_vert,fragmentShader:md.shadow_frag}};Td.physical={uniforms:n([Td.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new I},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:md.meshphysical_vert,fragmentShader:md.meshphysical_frag};var Ed={r:0,b:0,g:0},ef=new L,tf=new I;tf.set(-1,0,0,0,1,0,0,0,1);function nf(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wd(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Ed,sc(e)),n.buffers.color.setClear(Ed.r,Ed.g,Ed.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new va(new Ss(1,1,1),new dc({name:`BackgroundCubeMaterial`,uniforms:ic(Td.backgroundCube.uniforms),vertexShader:Td.backgroundCube.vertexShader,fragmentShader:Td.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ef.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tf),l.material.toneMapped=pe.getTransfer(i.colorSpace)!==v,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new va(new ec(2,2),new dc({name:`BackgroundMaterial`,uniforms:ic(Td.background.uniforms),vertexShader:Td.background.vertexShader,fragmentShader:Td.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=pe.getTransfer(i.colorSpace)!==v,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function rf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function af(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function of(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(C(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&C(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&C(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gi,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var cf=256,lf=3,uf=20,df=256,ff=16,pf=3,mf=new F,hf=new V,gf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hf));let h=new wu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,ne(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_d(e,!1,!1),n=Math.log2(e)-lf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_d(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=vd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ff);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(df*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _f(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new gf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new hd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&T(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?br:yr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:w(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sf(e,t,n){let r=new WeakMap,i=new we;return{update:function(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new et(g,m,h,d);_.type=s,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],o=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+c+0]=i.x,g[d+c+1]=i.y,g[d+c+2]=i.z,g[d+c+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+c+4]=i.x,g[d+c+5]=i.y,g[d+c+6]=i.z,g[d+c+7]=0),a===!0&&(i.fromBufferAttribute(s,t),g[d+c+8]=i.x,g[d+c+9]=i.y,g[d+c+10]=i.z,g[d+c+11]=s.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new P(m,h)},r.set(o,f),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=o.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function Cf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tf(e,t,n,r,i,a){let o=new Ee(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,u=null,f=new ci;f.setAttribute(`position`,new xr([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new xr([0,2,0,0,2,0],2));let p=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new va(f,p),h=new hu(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Ee(t,n,{type:c,depthBuffer:!1,stencilBuffer:!1}),l=new Ee(t,n,{type:c,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new ys(t,n),a===!0&&(u.format=d,u.type=1020)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?l:s))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},pe.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=wf[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}var Ef=new Ce,ep=new ys(1,1),tp=new bs(1),np=new et,rp=new e,ip=new vs,ap=[],op=[],sp=new Float32Array(16),cp=new Float32Array(9),lp=new Float32Array(4);function up(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ap[i];if(a===void 0&&(a=new Float32Array(i),ap[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pp(e,t){let n=op[t];n===void 0&&(n=new Int32Array(t),op[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dp(n,t))return;e.uniform2fv(this.addr,t),fp(n,t)}}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dp(n,t))return;e.uniform3fv(this.addr,t),fp(n,t)}}function _p(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dp(n,t))return;e.uniform4fv(this.addr,t),fp(n,t)}}function vp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fp(n,t)}else{if(dp(n,r))return;lp.set(r),e.uniformMatrix2fv(this.addr,!1,lp),fp(n,r)}}function yp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fp(n,t)}else{if(dp(n,r))return;cp.set(r),e.uniformMatrix3fv(this.addr,!1,cp),fp(n,r)}}function bp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fp(n,t)}else{if(dp(n,r))return;sp.set(r),e.uniformMatrix4fv(this.addr,!1,sp),fp(n,r)}}function xp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dp(n,t))return;e.uniform2iv(this.addr,t),fp(n,t)}}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dp(n,t))return;e.uniform3iv(this.addr,t),fp(n,t)}}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dp(n,t))return;e.uniform4iv(this.addr,t),fp(n,t)}}function Tp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dp(n,t))return;e.uniform2uiv(this.addr,t),fp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dp(n,t))return;e.uniform3uiv(this.addr,t),fp(n,t)}}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dp(n,t))return;e.uniform4uiv(this.addr,t),fp(n,t)}}function nm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function rm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?nm(ep):Ef,n.setTexture2D(t||a,i)}function im(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rp,i)}function am(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?nm(tp):ip,n.setTextureCube(t||a,i)}function om(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||np,i)}function sm(e,t){e.uniform1fv(this.addr,t)}function cm(e,t){let n=up(t,this.size,2);e.uniform2fv(this.addr,n)}function lm(e,t){let n=up(t,this.size,3);e.uniform3fv(this.addr,n)}function um(e,t){let n=up(t,this.size,4);e.uniform4fv(this.addr,n)}function dm(e,t){let n=up(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fm(e,t){let n=up(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pm(e,t){let n=up(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mm(e,t){e.uniform1iv(this.addr,t)}function hm(e,t){e.uniform2iv(this.addr,t)}function gm(e,t){e.uniform3iv(this.addr,t)}function _m(e,t){e.uniform4iv(this.addr,t)}function vm(e,t){e.uniform1uiv(this.addr,t)}function ym(e,t){e.uniform2uiv(this.addr,t)}function bm(e,t){e.uniform3uiv(this.addr,t)}function xm(e,t){e.uniform4uiv(this.addr,t)}function Sm(e,t,n){let r=this.cache,i=t.length,a=pp(n,i),o;dp(r,a)||(e.uniform1iv(this.addr,a),fp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?nm(ep):Ef;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Cm(e,t,n){let r=this.cache,i=t.length,a=pp(n,i);dp(r,a)||(e.uniform1iv(this.addr,a),fp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rp,a[e])}function wm(e,t,n){let r=this.cache,i=t.length,a=pp(n,i),o;dp(r,a)||(e.uniform1iv(this.addr,a),fp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?nm(tp):ip;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Tm(e,t,n){let r=this.cache,i=t.length,a=pp(n,i);dp(r,a)||(e.uniform1iv(this.addr,a),fp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||np,a[e])}var Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return mp;case 35664:return hp;case 35665:return gp;case 35666:return _p;case 35674:return vp;case 35675:return yp;case 35676:return bp;case 5124:case 35670:return xp;case 35667:case 35671:return Sp;case 35668:case 35672:return Cp;case 35669:case 35673:return wp;case 5125:return Tp;case 36294:return Ep;case 36295:return em;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return om}}(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return sm;case 35664:return cm;case 35665:return lm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return hm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return ym;case 36295:return bm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Tm}}(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function rh(e,t){e.seq.push(t),e.map[t.id]=t}function ih(e,t,n){let r=e.name,i=r.length;for(nh.lastIndex=0;;){let a=nh.exec(r),o=nh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rh(n,l===void 0?new Em(s,e,t):new eh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new th(s),rh(n,e)),n=e}}}var ah=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ih(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function oh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sh=37297,ch=0,lh=new I;function uh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var dh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},fh=new F;function ph(e){return e!==``}function mh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gh=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(e){return e.replace(gh,vh)}function vh(e,t){let n=md[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _h(n)}var yh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(e){return e.replace(yh,xh)}function xh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Sh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ch={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},wh={302:`ENVMAP_MODE_REFRACTION`},Th={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Eh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Ch[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:wh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Th[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ph).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ph).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ph).join(`
`)).length>0&&(g+=`
`)):(h=[Sh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ph).join(`
`),g=[Sh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:md.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=dh[t];return n===void 0?(C(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,md.colorspace_pars_fragment,function(e,t){let n=function(e){pe._getMatrix(lh,pe.workingColorSpace,e);let t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(e)){case _:return[t,`LinearTransferOETF`];case v:return[t,`sRGBTransferOETF`];default:return C(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(pe.getLuminanceCoefficients(fh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fh.x.toFixed(4)}, ${fh.y.toFixed(4)}, ${fh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ph).join(`
`)),o=_h(o),o=mh(o,n),o=hh(o,n),s=_h(s),s=mh(s,n),s=hh(s,n),o=bh(o),s=bh(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let b=y+h+o,x=y+g+s,S=oh(i,i.VERTEX_SHADER,b),T=oh(i,i.FRAGMENT_SHADER,x);i.attachShader(m,S),i.attachShader(m,T),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function E(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(T)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,S,T);else{let e=uh(i,S,`vertex`),n=uh(i,T,`fragment`);w(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):C(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(S),i.deleteShader(T),D=new ah(i,m),O=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let O;this.getAttributes=function(){return O===void 0&&E(this),O};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(m,sh)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ch++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var eg=0,tg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ng(e),t.set(e,n)),n}},ng=class{constructor(e){this.id=eg++,this.code=e,this.usedTimes=0}};function rg(e,t,n,r,i,a){let o=new dt,s=new tg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&C(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,ee,k,A;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),S){let e=Td[S];O=e.vertexShader,ee=e.fragmentShader}else{O=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,P=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,I=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=de&&!!i.anisotropyMap,xe=fe&&!!i.clearcoatMap,Se=fe&&!!i.clearcoatNormalMap,Ce=fe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,L=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ye&&!!i.transmissionMap,at=ye&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,R=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:ee,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?dt.length-1:null,envMapSize:ae?dt[0].width:null,aoMap:oe,lightMap:P,bumpMap:se,normalMap:F,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:I,roughnessMap:ue,anisotropy:de,anisotropyMap:be,clearcoat:fe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:L,specularColorMap:nt,specularIntensityMap:rt,transmission:ye,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:L&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&pe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&pe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Td[t];n=cc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Eh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ig(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ag(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function og(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ag),r.length>1&&r.sort(t||og),i.length>1&&i.sort(t||og)}}}function cg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sg,e.set(t,[i])):n>=r.length?(i=new sg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new V};break;case`SpotLight`:n={position:new F,direction:new F,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}var ug=0;function dg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fg(e){let t=new lg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,a=new L,o=new L;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(dg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ug++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function pg(e){let t=new fg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pg(e),t.set(n,[a])):r>=i.length?(a=new pg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_g=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],vg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],yg=new L,bg=new F,xg=new F;function Sg(e,t,n){let r=new xo,i=new P,a=new P,l=new we,d=new hc,p=new gc,m={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new dc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:hg,fragmentShader:gg}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new ci;y.setAttribute(`position`,new vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new va(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,d){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(C(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],g=m.shadow;if(g===void 0){C(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;i.copy(g.mapSize);let y=g.getFrameExtents();i.multiply(y),a.copy(g.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/y.x),i.x=a.x*y.x,g.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/y.y),i.y=a.y*y.y,g.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=b,g.map===null||v===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){C(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new Ee(i.x,i.y,{format:f,type:c,minFilter:ed,magFilter:ed,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new ys(i.x,i.y,s),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=u,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=ac,g.map.depthTexture.magFilter=ac}else m.isPointLight?(g.map=new hd(i.x),g.map.depthTexture=new bs(i.x,o)):(g.map=new Ee(i.x,i.y),g.map.depthTexture=new ys(i.x,i.y,o)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=u,this.type===1?(g.map.depthTexture.compareFunction=b?518:515,g.map.depthTexture.minFilter=ed,g.map.depthTexture.magFilter=ed):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=ac,g.map.depthTexture.magFilter=ac);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==i.x||g.map.height!==i.y)&&g.map.setSize(i.x,i.y);let x=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,d);let S=g.camera.layers.mask&0xfffffffe?g.camera.layers:d.layers;for(let t=0;t<x;t++){let i=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bg.setFromMatrixPosition(m.matrixWorld),e.position.copy(bg),xg.copy(e.position),xg.add(_g[t]),e.up.copy(vg[t]),e.lookAt(xg),e.updateMatrixWorld(),n.makeTranslation(-bg.x,-bg.y,-bg.z),yg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(yg,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);l.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),_.viewport(l)}r=g.getFrustum(t),E(n,d,i,m,S,this.type)}g.isPointLightShadow!==!0&&this.type===3&&w(g,d),g.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(p,m,g)};function w(n,r){let a=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ee(i.x,i.y,{format:f,type:c}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,v,b,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:d,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cg(e,t){let n=new function(){let t=!1,n=new we,r=null,i=new we(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=E[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,T=null,D=null,O=null,ee=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(te)[1]),j=M>=1);let N=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new we().fromArray(re),oe=new we().fromArray(ie);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),F(e.CULL_FACE),ue(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let I={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:w(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:w(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:w(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:w(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(I[r],I[i],I[o],I[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function fe(t){t===0?ce(e.CULL_FACE):(F(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function pe(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(ee!==n||k!==i)&&(ee=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==O&&(j&&e.lineWidth(t),O=t)},setPolygonOffset:pe,setScissorTest:function(t){t?F(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ne={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,T=null,D=null,O=null,ee=null,k=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wg(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new P,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,v=new FinalizationRegistry(e=>g.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):y(`canvas`)}function S(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=x(n,a));let o=t?x(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),C(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&C(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];C(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||C(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_:pe.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,C(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),v.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),v.unregister(t))}function te(e){ne(e.target)}function N(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function re(t){t.removeEventListener(`dispose`,N),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],s.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)C(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)C(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,i,s){if(i.image.length!==6)return;let c=ue(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=pe.getPrimaries(pe.workingColorSpace),r=i.colorSpace===``?null:pe.getPrimaries(i.colorSpace),f=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=i.isCompressedTexture||i.image[0].isCompressedTexture,m=i.image[0]&&i.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=S(i.image[e],!0,a.maxCubemapSize):h[e]=m?i.image[e].image:i.image[e],h[e]=xe(i,h[e]);let g=h[0],_=o.convert(i.format,i.colorSpace),v=o.convert(i.type),y=ee(i.internalFormat,_,v,i.normalized,i.colorSpace),b=i.isVideoTexture!==!0,x=u.__version===void 0||c===!0,w=l.dataReady,T=A(i,g),O;if(I(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(y=k(i.format===d,i.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,y,g.width,g.height);for(let t=0;t<6;t++){O=h[t].mipmaps;for(let r=0;r<O.length;r++){let a=O[r];i.format===1023?b?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(O=i.mipmaps,b&&x){O.length>0&&T++;let t=Se(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;b?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<O.length;r++){let i=O[r];b?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(s,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+i)}let F={1e3:e.REPEAT,[tt]:e.CLAMP_TO_EDGE,[Ei]:e.MIRRORED_REPEAT},ce={[ac]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[ed]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[i]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,i){let o=i.magFilter,s=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&T(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ac,s=s!==1003&&s!==1006&&i.mipmaps.length>0?1004:ac),e.texParameteri(n,e.TEXTURE_WRAP_S,F[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),j(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,s){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=pe.getPrimaries(pe.workingColorSpace),r=i.colorSpace===``?null:pe.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=S(i.image,!1,a.maxTextureSize);r=xe(i,r);let m=o.convert(i.format,i.colorSpace),h=o.convert(i.type),g=ee(i.internalFormat,m,h,i.normalized,i.colorSpace,i.isVideoTexture);I(c,i);let _,v=i.mipmaps,y=i.isVideoTexture!==!0,b=f.__version===void 0||l===!0,x=u.dataReady,w=A(i,r);if(i.isDepthTexture)g=k(i.format===d,i.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(i.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,w,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);i.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,w,g,r.width,r.height),x&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,g,v[0].width,v[0].height,r.depth);for(let t=0,a=v.length;t<a;t++)if(_=v[t],i.format!==1023){if(m!==null){if(y){if(x){if(i.layerUpdates.size>0){let r=dd(_.width,_.height,i.format,i.type);for(let a of i.layerUpdates){let i=_.data.subarray(a*r/_.data.BYTES_PER_ELEMENT,(a+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,_.width,_.height,1,m,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,w,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(i.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,g,r.width,r.height,r.depth),x){if(i.layerUpdates.size>0){let t=dd(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,m,h,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(i.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,w,g,r.width,r.height,r.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(i.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,w,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),p.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=Se(v[0]);n.texStorage2D(e.TEXTURE_2D,w,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);i.generateMipmaps=!1}else if(y){if(b){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,w,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);E(i)&&i.mipmapsAutoUpdate===!0&&D(c),f.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=ee(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=ee(a.internalFormat,s,l,a.normalized,a.colorSpace);be(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let u=s.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(a.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(pe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&C(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):w(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=ae;return e>=a.maxTextures&&C(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),j(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=ee(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),I(c,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),E(o)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}g.clear(),p.clear()}}function Tg(e,t){return{convert:function(n,r=``){let i,a=pe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,t_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dc({vertexShader:Eg,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new va(new ec(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n_=class extends D{constructor(e,t){super();let n=this,r=null,i=1,s=null,c=`local-floor`,f=1,p=null,m=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new t_,x={},S=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new P,ee=null,k=null,j=new uu;j.viewport=new we;let M=new uu;M.viewport=new we;let te=[j,M],N=new Tu,ne=null,re=null;function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,p||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}ne=null,re=null,b.reset();for(let e in x)delete x[e];if(e.setRenderTarget(w),_=null,g=null,h=null,r=null,T=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new rn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new rn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new rn,E[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&C(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&C(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return p||s},this.setReferenceSpace=function(e){p=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(m){if((r=m)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,s=null,c=null;S.depth&&(c=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?d:u,s=S.stencil?1020:o);let f={colorFormat:t.RGBA8,depthFormat:c,scaleFactor:i};h=this.getBinding(),g=h.createProjectionLayer(f),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new Ee(g.textureWidth,g.textureHeight,{format:l,type:a,depthTexture:new ys(g.textureWidth,g.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new Ee(_.framebufferWidth,_.framebufferHeight,{format:l,type:a,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),p=null,s=await r.requestReferenceSpace(c),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),N.near=M.near=j.near=t,N.far=M.far=j.far=n,(ne!==N.near||re!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),ne=N.near,re=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;se(N,i);for(let e=0;e<a.length;e++)se(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=A*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(g!==null||_!==null)return f},this.setFoveation=function(e){f=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(N)},this.getCameraTexture=function(e){return x[e]};let F=null,ce=new fd;ce.setAnimationLoop(function(t,i){if(m=i.getViewerPose(p||s),v=i,m!==null){let t=m.views;_!==null&&(e.setRenderTargetFramebuffer(T,_.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=te[n];o===void 0&&(o=new uu,o.layers.enable(n),o.viewport=new we,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new xs,x[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,p||s)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},r_=new L,i_=new I;i_.set(-1,0,0,0,1,0,0,0,1);function a_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function o_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?C(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):C(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c_=null,l_=class{constructor(e={}){let{canvas:t=function(){let e=y(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:s=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:p=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:v=a}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);b=n.getContextAttributes().alpha}else b=l;let S=v,T=new Set([1033,1031,1029]),E=new Set([a,o,1012,1020,1017,1018]),D=new Uint32Array(4),O=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,j=[],M=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=h;let P=0,se=0,ce=null,le=-1,I=null,ue=new we,de=new we,fe=null,me=new V(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new we(0,0,ge,_e),Se=new we(0,0,ge,_e),Ce=!1,Te=new xo,et=new Co,nt=!1,rt=!1,it=new L,at=new F,ot=new we,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return ce===null?ve:1}let R=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,z,pt,B,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:s,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:g};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),R===null){let t=`webgl2`;if((R=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w(`WebGLRenderer: `+e.message),e}function on(){dt=new vf(R),dt.init(),nn=new Tg(R,dt),ft=new of(R,dt,e,nn),z=new Cg(R,dt),ft.reversedDepthBuffer&&_&&z.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),ae=R.createFramebuffer(),oe=R.createFramebuffer(),pt=new xf(R),B=new ig,mt=new wg(R,dt,z,B,ft,nn,pt),ht=new _f(N),gt=new pd(R),rn=new rf(R,gt),_t=new yf(R,gt,pt,rn),vt=new Cf(R,_t,gt,rn,pt),Et=new Sf(R,ft,mt),Ct=new sf(B),yt=new rg(N,ht,dt,ft,rn,Ct),bt=new a_(N,B),xt=new cg,St=new mg(dt),Tt=new nf(N,ht,z,vt,b,d),wt=new Sg(N,vt,ft),an=new o_(R,pt,ft,z),en=new af(R,dt,pt),tn=new bf(R,dt,pt),pt.programs=yt.programs,N.capabilities=ft,N.extensions=dt,N.properties=B,N.renderLists=xt,N.shadowMap=wt,N.state=z,N.info=pt}S!==1009&&(te=new Tf(S,t.width,t.height,u,r,s));let sn=new n_(N,R);function cn(e){e.preventDefault(),x(`WebGLRenderer: Context Lost.`),ne=!0}function ln(){x(`WebGLRenderer: Context Restored.`),ne=!1;let e=pt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),pt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){w(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),B.remove(e)}(t)}function fn(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),nt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=sn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){sn.isPresenting?C(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)w(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){C(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(ue.copy(xe).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(de.copy(Se).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=T.has(t)}if(e){let e=ce.texture.type,t=E.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferuiv(R.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,R.clearBufferiv(R.COLOR,0,O))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),te!==null&&te.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),B.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=st),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?N.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:pe.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=A.state.lights;if(nt===!0&&(rt===!0||e!==I)){let t=e===I&&r.id===le;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===Sn(A.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,_):Cn(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||I!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),I!==e&&(I=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,x.state.sunShadowMap,mt),x.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,mt),x.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,x.state.spotShadowMap,mt),x.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,x.state.pointShadowMap,mt)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,mt),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,mt),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,mt));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Et.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(c_===null&&(c_=new io(s_,16,16,f,c),c_.name=`DFG_LUT`,c_.minFilter=ed,c_.magFilter=ed,c_.wrapS=tt,c_.wrapT=tt,c_.generateMipmaps=!1,c_.needsUpdate=!0),c_)),E){if(O.setValue(R,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&bt.refreshFogUniforms(k,a),bt.refreshMaterialUniforms(k,r,ve,_e,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}ah.upload(R,wn(b),k,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ah.upload(R,wn(b),k,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,p=n.attributes.position,m=d.start*u,h=(d.start+d.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;rn.setup(i,r,s,n,l);let _,v=en;if(l!==null&&(_=gt.get(l),(v=tn).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*lt()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),A=St.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),re!==null&&re.updateLights(A.state.lightsArray),rt=this.localClippingEnabled,(nt=Ct.init(this.clippingPlanes,rt))===!0&&Ct.setGlobalState(this.clippingPlanes,t),re!==null&&wt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),A=M.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new fd;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=vt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ot.z,s,t)}}else a.visible&&k.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),nt===!0&&Ct.setGlobalState(N.clippingPlanes,n),r&&z.viewport(ue.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Ee(1,1,{generateMipmaps:!0,type:e?c:a,minFilter:i,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let o=A.state.transmissionRenderTarget[r.id],l=r.viewport||ue;o.setSize(l.z*N.transmissionResolutionScale,l.w*N.transmissionResolutionScale);let u=N.getRenderTarget(),d=N.getActiveCubeFace(),f=N.getActiveMipmapLevel();N.setRenderTarget(o),N.getClearColor(me),(he=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ct&&Tt.render(n);let p=N.toneMapping;N.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),nt===!0&&Ct.setGlobalState(N.clippingPlanes,r),bn(e,n,r),mt.updateMultisampleRenderTarget(o),mt.updateRenderTargetMipmap(o),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(o),mt.updateRenderTargetMipmap(o))}N.setRenderTarget(u,d,f),N.setClearColor(me,he),m!==void 0&&(r.viewport=m),N.toneMapping=p}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=st);let r=B.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=yt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,N),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ah.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){w(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=te!==null&&(ce===null||n)&&te.begin(N,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ce),A=St.get(e,M.length),A.init(t),A.state.textureUnits=mt.getTextureUnits(),M.push(A),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Te.setFromProjectionMatrix(it,2e3,t.reversedDepth),rt=this.localClippingEnabled,nt=Ct.init(this.clippingPlanes,rt),k=xt.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,N.sortObjects)}_n(e,t,0,N.sortObjects),k.finish(),re!==null&&re.updateLights(A.state.lightsArray),N.sortObjects===!0&&k.sort(ye,be),(ct=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Ct.beginShadows();let i=A.state.shadowsArray;if(wt.render(i,e,t),nt===!0&&Ct.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);ct&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(k,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),ct&&Tt.render(e),vn(k,e,t)}ce!==null&&se===0&&(mt.updateMultisampleRenderTarget(ce),mt.updateRenderTargetMipmap(ce)),r&&te.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),rn.resetDefaultState(),le=-1,I=null,M.pop(),M.length>0?(A=M[M.length-1],mt.setTextureUnits(A.state.textureUnits),nt===!0&&Ct.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,re!==null&&re.renderEnd()},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,P=t,se=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,z.viewport(ue),z.scissor(de),z.setScissorTest(fe),le=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(xe).multiplyScalar(ve).round(),de.copy(Se).multiplyScalar(ve).round(),fe=Ce;if(n!==0&&(r=ie),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ue),z.scissor(de),z.setScissorTest(fe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ae),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){P=0,se=0,ce=null,z.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(e),t.unpackColorSpace=pe._getUnpackColorSpace()}},U={time:0,dt:0,scene:null,camera:null,renderer:null,save:null,stats:{},paused:!1,started:!1};typeof window<`u`&&(window.__G=U);var u_={},d_=(e,t)=>((u_[e]||=[]).push(t),t),W=(e,t,n)=>{let r=u_[e];if(r)for(let e of r)e(t,n)},f_=(e,t=0,n=1)=>e<t?t:e>n?n:e,p_=(e,t,n)=>e+(t-e)*n,m_=(e,t,n)=>{let r=f_((n-e)/(t-e));return r*r*(3-2*r)},h_=(e,t,n,r)=>p_(e,t,1-Math.exp(-n*r)),g_=(e,t,n,r)=>{let i=(t-e)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),e+i*(1-Math.exp(-n*r))},G=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),__=e=>e[Math.random()*e.length|0];function v_(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var y_=new Uint8Array(512);{let e=v_(42),t=[...Array(256).keys()];for(let n=255;n>0;n--){let r=e()*(n+1)|0;[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)y_[e]=t[e&255]}function b_(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=n&255,l=r&255,u=y_[y_[c]+l],d=y_[y_[c+1]+l],f=y_[y_[c]+l+1],p=y_[y_[c+1]+l+1];return p_(p_(u,d,o),p_(f,p,o),s)/255*2-1}var x_=(e,t,n=4)=>{let r=0,i=.5;for(let a=0;a<n;a++)r+=b_(e,t)*i,e=e*2.03+17,t=t*2.03+5,i*=.5;return r},S_=[``,`B`,`M`,`Mr`,`T`,`Kt`,`Kn`,`Sk`,`Sp`,`O`,`N`];function K(e){if(!isFinite(e))return`∞`;if(e<0)return`-`+K(-e);if(e<1e3)return e<10&&e%1?e.toFixed(1).replace(`.`,`,`):Math.floor(e).toString();let t=Math.min(S_.length-1,Math.floor(Math.log10(e)/3)),n=e/10**(t*3);return(n<10?n.toFixed(2):n<100?n.toFixed(1):Math.floor(n).toString()).replace(`.`,`,`)+S_[t]}new Int32Array(new Float64Array(1).buffer);function C_(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function w_(e){let t=new Map,n=new Map,r=e.clone();return T_(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function T_(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)T_(e.children[r],t.children[r],n)}var E_=class extends _l{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new o1(e)}),this.register(function(e){return new s1(e)}),this.register(function(e){return new c1(e)}),this.register(function(e){return new _1(e)}),this.register(function(e){return new v1(e)}),this.register(function(e){return new y1(e)}),this.register(function(e){return new u1(e)}),this.register(function(e){return new d1(e)}),this.register(function(e){return new f1(e)}),this.register(function(e){return new p1(e)}),this.register(function(e){return new a1(e)}),this.register(function(e){return new m1(e)}),this.register(function(e){return new l1(e)}),this.register(function(e){return new g1(e)}),this.register(function(e){return new h1(e)}),this.register(function(e){return new r1(e)}),this.register(function(e){return new b1(e,n1.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new b1(e,n1.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new x1(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=vu.extractUrlBase(e);a=vu.resolveURL(t,this.path)}else a=vu.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new bl(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===S1){try{a[n1.KHR_BINARY_GLTF]=new T1(e)}catch(e){r&&r(e);return}i=JSON.parse(a[n1.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new S0(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case n1.KHR_MATERIALS_UNLIT:a[t]=new i1;break;case n1.KHR_DRACO_MESH_COMPRESSION:a[t]=new E1(i,this.dracoLoader);break;case n1.KHR_TEXTURE_TRANSFORM:a[t]=new e0;break;case n1.KHR_MESH_QUANTIZATION:a[t]=new t0;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function e1(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function t1(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var n1={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},r1=class{constructor(e){this.parser=e,this.name=n1.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new V(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],g);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new _u(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new mu(s),o.distance=c;break;case`spot`:o=new fu(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),g0(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},i1=class{constructor(){this.name=n1.KHR_MATERIALS_UNLIT}getMaterialType(){return ea}extendParams(e,t,n){let r=[];e.color=new V(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],g),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,h))}return Promise.all(r)}},a1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},o1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new P(e,e)}return Promise.all(r)}},s1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},c1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_DISPERSION}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},l1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},u1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_SHEEN}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new V(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],g)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,h)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},d1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},f1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_VOLUME}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new V().setRGB(i[0],i[1],i[2],g),Promise.all(r)}},p1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_IOR}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},m1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_SPECULAR}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new V().setRGB(i[0],i[1],i[2],g),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,h)),Promise.all(r)}},h1=class{constructor(e){this.parser=e,this.name=n1.EXT_MATERIALS_BUMP}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},g1=class{constructor(e){this.parser=e,this.name=n1.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return t1(this.parser,e,this.name)===null?null:mc}extendMaterialParams(e,t){let n=t1(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},_1=class{constructor(e){this.parser=e,this.name=n1.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},v1=class{constructor(e){this.parser=e,this.name=n1.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},y1=class{constructor(e){this.parser=e,this.name=n1.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},b1=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},x1=class{constructor(e){this.name=n1.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==a0.TRIANGLES&&e.mode!==a0.TRIANGLE_STRIP&&e.mode!==a0.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new L,n=new F,a=new se,s=new F(1,1,1),c=new _o(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new co(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ci,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new co(t.array,t.itemSize,t.normalized))}en.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},S1=`glTF`,C1=12,w1={JSON:0x4e4f534a,BIN:5130562},T1=class{constructor(e){this.name=n1.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,C1),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==S1)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-C1,i=new DataView(e,C1),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===w1.JSON){let r=new Uint8Array(e,C1+a,t);this.content=n.decode(r)}else if(r===w1.BIN){let n=C1+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},E1=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=n1.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=u0[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=u0[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=o0[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,g,n)})})}},e0=class{constructor(){this.name=n1.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},t0=class{constructor(){this.name=n1.KHR_MESH_QUANTIZATION}},n0=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},r0=new se,i0=class extends n0{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return r0.fromArray(i).normalize().toArray(i),i}},a0={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},o0={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},s0={9728:ac,9729:ed,9984:1004,9985:1007,9986:1005,9987:i},c0={33071:tt,33648:Ei,10497:1e3},l0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},u0={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},d0={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},f0={CUBICSPLINE:void 0,LINEAR:m,STEP:p},p0={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function m0(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new pc({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function h0(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function g0(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function _0(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function v0(e){let t,n=e.extensions&&e.extensions[n1.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+y0(n.attributes):e.indices+`:`+y0(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+y0(e.targets[n]);return t}function y0(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function b0(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var x0=new L,S0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new Cl(this.options.manager):new xu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bl(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return h0(i,a,r),g0(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[n1.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(vu.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=l0[r.type],t=o0[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new vr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=l0[r.type],o=o0[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new li(f,u/s),t.cache.add(n,c)),p=new fi(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new vr(f,a,d);if(r.sparse!==void 0){let t=l0.SCALAR,n=o0[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new vr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=s0[n.magFilter]||1006,t.minFilter=s0[n.minFilter]||1008,t.wrapS=c0[n.wrapS]||1e3,t.wrapT=c0[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Ce(e);t.needsUpdate=!0,n(t)}),t.load(vu.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),g0(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[n1.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[n1.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[n1.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ds,vi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new wo,vi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return pc}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[n1.KHR_MATERIALS_UNLIT]){let e=r[n1.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new V(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],g),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,h)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||p0.OPAQUE;if(l===p0.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===p0.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ea&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new P(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ea&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ea){let e=i.emissiveFactor;o.emissive=new V().setRGB(e[0],e[1],e[2],g)}return i.emissiveTexture!==void 0&&a!==ea&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,h)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),g0(n,i),t.associations.set(n,{materials:e}),i.extensions&&h0(r,n,i),n})}createUniqueName(e){let t=cd.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[n1.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return C0(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=v0(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[n1.KHR_DRACO_MESH_COMPRESSION]?i(o):C0(new ci,o,t),o.mode===a0.TRIANGLE_STRIP?e=e.then(e=>C_(e,1)):o.mode===a0.TRIANGLE_FAN&&(e=e.then(e=>C_(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?m0(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===a0.TRIANGLES||u.mode===a0.TRIANGLE_STRIP||u.mode===a0.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new no(l,f):new va(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===a0.LINES)d=new ls(l,f);else if(u.mode===a0.LINE_STRIP)d=new as(l,f);else if(u.mode===a0.LINE_LOOP)d=new us(l,f);else if(u.mode===a0.POINTS)d=new gs(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&_0(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),g0(d,i),u.extensions&&h0(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&h0(r,c[0],i),c[0];let l=new tn;i.extensions&&h0(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new uu(oe.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new hu(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),g0(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new L;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new so(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new fl(i,void 0,l);return g0(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,x0)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new F().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new ro:t.length>1?new tn:t.length===1?t[0]:new en)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),g0(o,i),i.extensions&&h0(n,o,i),i.matrix!==void 0){let e=new L;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new tn;n.name&&(i.name=r.createUniqueName(n.name)),g0(i,n),n.extensions&&h0(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(w_(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof vi||e instanceof Ce)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(d0[i.path]===d0.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),d0[i.path]){case d0.weights:c=sl;break;case d0.rotation:c=ll;break;case d0.translation:case d0.scale:c=dl;break;default:c=n.itemSize===1?sl:dl}let u=r.interpolation===void 0?m:f0[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+d0[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=b0(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ll?i0:n0)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function C0(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=u0[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return pe.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),g0(e,t),function(e,t,n){let r=t.attributes,i=new En;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new F(t[0],t[1],t[2]),new F(a[0],a[1],a[2])),e.normalized){let t=b0(o0[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new F,t=new F;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=b0(o0[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Tr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var w0=[`characters`,`bees`,`equipment`,`enemies`,`nature`,`build`,`icons`,`land`],T0=[`ground`,`water_n`,`noise`],E0={},ev={},tv={time:{value:0},wind:{value:1},glow:{value:1},rim:{value:new V(0x9fc8ff)},playerPos:{value:new F}};function nv({sway:e=0,tint:t=!1,rough:n=.72,side:r=0,metal:i=0,hit:a=!1}={}){let o=new pc({vertexColors:!0,roughness:n,metalness:i,side:r});return o.userData.hit={value:0},o.onBeforeCompile=n=>{n.uniforms.uTime=tv.time,n.uniforms.uWind=tv.wind,n.uniforms.uGlow=tv.glow,n.uniforms.uRim=tv.rim,n.uniforms.uHit=o.userData.hit,n.uniforms.uPl=tv.playerPos,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime,uWind; uniform vec3 uPl;`),t&&(n.vertexShader=n.vertexShader.replace(`#include <color_vertex>`,`vColor=color;
#ifdef USE_INSTANCING_COLOR
 float mk=smoothstep(.55,.8,min(color.r,min(color.g,color.b))/max(.001,max(color.r,max(color.g,color.b))))*step(.3,color.g);
 vColor.rgb=mix(color.rgb,color.rgb*instanceColor.rgb,mk);
#endif`)),e&&(n.vertexShader=n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 ip=instanceMatrix[3].xyz;
      #else
        vec3 ip=modelMatrix[3].xyz;
      #endif
      float sw=${e.toFixed(3)}*uWind*max(0.,position.y)*${t?`1.`:`.3`};
      transformed.x+=sin(uTime*1.7+ip.x*.31+ip.z*.17+position.y*.4)*sw; transformed.z+=cos(uTime*1.3+ip.z*.29+ip.x*.11)*sw*.7;
      ${t?`vec2 dp=ip.xz-uPl.xz; float dd=length(dp); if(abs(ip.y-uPl.y)<3.) transformed.xz+=dp/max(dd,.1)*max(0.,1.3-dd)*.35*max(0.,position.y);`:``}`)),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uGlow,uHit; uniform vec3 uRim;`).replace(`#include <emissivemap_fragment>`,`float em=1.-vColor.a; totalEmissiveRadiance+=vColor.rgb*em*1.15*uGlow;
        float rf=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); totalEmissiveRadiance+=uRim*rf*.1+vec3(uHit);`)},o.customProgramCacheKey=()=>`vc${e}${t}`,o}var rv,iv,av,ov,sv,cv=e=>{let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n.buffer};async function lv(e){rv=nv(),iv=nv({sway:.03}),av=nv({sway:.16,tint:!0,side:2}),ov=nv({tint:!0}),sv=nv({side:2,rough:.4});let t=window.__HL_ASSETS,n=new E_,r=w0.length+T0.length,i=0,a=t=>{e?.(++i/r,t)};await Promise.all([...w0.map(async e=>{let r=t?cv(t[e]):await fetch(`./models/${e}.glb`).then(t=>{if(!t.ok)throw Error(`${e}.glb yüklenemedi (${t.status})`);return t.arrayBuffer()}),i=await n.parseAsync(r,``);for(let e of[...i.scene.children])e.removeFromParent(),e.traverse(e=>{e.isMesh&&(e.material=/_wing/.test(e.name)||/^wing_/.test(e.name)?sv:rv,e.castShadow=!0,e.receiveShadow=!0,e.geometry.computeBoundingSphere())}),E0[e.name]=e;t&&delete t[e],a(e)}),...T0.map(async e=>{let n=t?`data:image/png;base64,`+t[e]:`./textures/${e}.png`,r=await new Cl().loadAsync(n);r.wrapS=r.wrapT=1e3,r.anisotropy=8,ev[e]=r,a(e)})])}var uv=e=>{let t=E0[e];if(!t?.geometry)throw Error(`model yok: `+e);return t.geometry};function dv(e,t){let n=E0[e];if(!n)throw Error(`model yok: `+e);let r=n.clone();return t&&r.traverse(e=>{e.isMesh&&(e.material=t)}),r}var fv=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},pv=new hu(-1,1,1,-1,0,1),mv=new class extends ci{constructor(){super(),this.setAttribute(`position`,new xr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new xr([0,2,0,0,2,0],2))}},hv=class{constructor(e){this._mesh=new va(mv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},gv={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},_v={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},vv=class e extends fv{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new P(256,256):new P(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ee(i,a,{type:c,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Ee(i,a,{type:c,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Ee(i,a,{type:c,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=_v;this.highPassUniforms=cc.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dc({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new P(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cc.clone(gv.uniforms),this.blendMaterial=new dc({uniforms:this.copyUniforms,vertexShader:gv.vertexShader,fragmentShader:gv.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new ea,this._fsQuad=new hv(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new P(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new dc({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new P(.5,.5)},direction:{value:new P(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new dc({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};vv.BlurDirectionX=new P(1,0),vv.BlurDirectionY=new P(0,1);var yv=`varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}`,bv=(e,t)=>new dc({uniforms:e,vertexShader:yv,fragmentShader:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),xv=`vec3 neutral(vec3 c){float S=.8-.04,D=.15; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<S) return c; float d=1.-S; float n=1.-d*d/(p+d-S); c*=n/p; float g=1.-1./(D*(p-n)+1.); return mix(c,vec3(n),g);} vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))-.055,step(.0031308,c));}`,Sv=class{constructor(e){this.r=e,this.quad=new hv,this.cfg={},this.ao=bv({tD:{value:null},res:{value:new P},inv:{value:new L},prj:{value:new L},nf:{value:new P}},`varying vec2 v; uniform sampler2D tD; uniform vec2 res,nf; uniform mat4 inv,prj;
      vec3 P(vec2 u){float d=texture2D(tD,u).r; vec4 p=inv*vec4(u*2.-1.,d*2.-1.,1.); return p.xyz/p.w;}
      void main(){ float d0=texture2D(tD,v).r; if(d0>=.99999){gl_FragColor=vec4(1.);return;} vec3 p=P(v); vec2 e=1./res; vec3 l=p-P(v-vec2(e.x,0.)),r=P(v+vec2(e.x,0.))-p,b=p-P(v-vec2(0.,e.y)),t=P(v+vec2(0.,e.y))-p;
        vec3 dx=abs(l.z)<abs(r.z)?l:r, dy=abs(b.z)<abs(t.z)?b:t; vec3 n=normalize(cross(dx,dy)); float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); float R=.95, sr=R*prj[1][1]*.5/max(-p.z,.1); sr=min(sr,.16); float occ=0.;
        for(int i=0;i<12;i++){ float fi=(float(i)+ig)/12.; float a=fi*20.1+ig*6.283; vec2 o=vec2(cos(a),sin(a))*sr*sqrt(fi+.02)*vec2(res.y/res.x,1.); vec3 q=P(v+o)-p; float dd=dot(q,q); float nd=dot(q,n)-.025-(-p.z)*.0012; occ+=max(nd,0.)/(dd+.06)*max(0.,1.-dd/(R*R*1.6)); }
        float ao=clamp(1.-occ*.24,0.,1.); ao=mix(ao,1.,smoothstep(70.,150.,-p.z)); gl_FragColor=vec4(ao,-p.z/400.,0.,1.); }`),this.blur=bv({t:{value:null},d:{value:new P}},`varying vec2 v; uniform sampler2D t; uniform vec2 d; void main(){vec4 c=texture2D(t,v); float s=c.r,w=1.; for(int i=1;i<=3;i++){for(int k=-1;k<=1;k+=2){vec4 q=texture2D(t,v+d*float(i*k)); float a=max(0.,1.-abs(q.g-c.g)*160.)*(1.-float(i)*.2); s+=q.r*a; w+=a;}} gl_FragColor=vec4(s/w,c.g,0.,1.);}`),this.comp=bv({t:{value:null},a:{value:null},k:{value:1}},`varying vec2 v; uniform sampler2D t,a; uniform float k; void main(){vec3 c=texture2D(t,v).rgb; float o=mix(1.,texture2D(a,v).r,k); float l=dot(c,vec3(.3,.6,.1)); o=mix(o,1.,smoothstep(.9,2.2,l)); gl_FragColor=vec4(min(c*mix(vec3(o),vec3(1.),vec3(.0,.02,.1)*(1.-o)),vec3(24.)),1.);}`),this.out=bv({t:{value:null},sat:{value:1.12},vig:{value:.22},hurt:{value:0},exp:{value:1},px:{value:new P}},`varying vec2 v; uniform sampler2D t; uniform float sat,vig,hurt,exp; uniform vec2 px; vec3 lim(vec3 q){return q/(1.+max(q.r,max(q.g,q.b)));} ${xv} void main(){vec3 c=texture2D(t,v).rgb; vec3 m=lim(c); vec3 b=(lim(texture2D(t,v+vec2(px.x,0.)).rgb)+lim(texture2D(t,v-vec2(px.x,0.)).rgb)+lim(texture2D(t,v+vec2(0.,px.y)).rgb)+lim(texture2D(t,v-vec2(0.,px.y)).rgb))*.25; m=clamp(m+(m-b)*.55,vec3(0.),vec3(.97)); c=m/(1.-max(m.r,max(m.g,m.b)))*exp; float l=dot(c,vec3(.2126,.7152,.0722)); float ch=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)); c=max(mix(vec3(l),c,sat+.1*(1.-smoothstep(0.,.6,ch))),0.); c*=mix(vec3(.95,.98,1.07),vec3(1.035,1.01,.965),smoothstep(.02,.55,l)); c=neutral(c); vec2 q=v-.5; float r=dot(q,q); c*=1.-vig*smoothstep(.12,.6,r); c=mix(c,vec3(.8,.05,.05),hurt*smoothstep(.08,.5,r)); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5); gl_FragColor=vec4(srgb(c)+(n-.5)/255.,1.);}`),this.bloom=new vv(new P(256,256),.34,.6,1)}setup(e){this.cfg=e,this.resize()}resize(){let e=this.r.getDrawingBufferSize(new P),t=Math.max(2,e.x),n=Math.max(2,e.y),r=this.cfg;for(let e of[`main`,`a1`,`a2`,`c1`,`c2`])this[e]?.depthTexture?.dispose(),this[e]?.dispose(),this[e]=null;if(!r.post)return;let i={type:c};this.main=new Ee(t,n,{...i,samples:r.msaa,depthTexture:new ys(t,n,o)}),this.c1=new Ee(t,n,i),this.c2=null;let a=r.aoFull?1:.5,s=Math.max(2,t*a|0),l=Math.max(2,n*a|0);r.ao&&(this.a1=new Ee(s,l,{...i,depthBuffer:!1}),this.a2=this.a1.clone()),r.bloom&&this.bloom.setSize(t,n)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.quad.render(this.r)}render(e,t){let n=this.r,r=this.cfg;if(!r.post){n.setRenderTarget(null),n.toneMapping=7,n.render(e,t);return}n.toneMapping=0,n.setRenderTarget(this.main),n.render(e,t);let i={calls:n.info.render.calls,tris:n.info.render.triangles},a=n.autoClear;if(r.ao){let e=this.ao.uniforms;e.tD.value=this.main.depthTexture,e.res.value.set(this.a1.width,this.a1.height),e.inv.value.copy(t.projectionMatrixInverse),e.prj.value.copy(t.projectionMatrix),this.pass(this.ao,this.a1),this.blur.uniforms.t.value=this.a1.texture,this.blur.uniforms.d.value.set(1.3/this.a1.width,0),this.pass(this.blur,this.a2),this.blur.uniforms.t.value=this.a2.texture,this.blur.uniforms.d.value.set(0,1.3/this.a1.height),this.pass(this.blur,this.a1)}this.comp.uniforms.t.value=this.main.texture,this.comp.uniforms.a.value=r.ao?this.a1.texture:null,this.comp.uniforms.k.value=+!!r.ao,this.pass(this.comp,this.c1),r.bloom&&(this.bloom.renderToScreen=!1,this.bs=(this.bs??.34)+((U.zone?.id===`buz`&&!(U.player?.pos.x>700)?.12:.34)-(this.bs??.34))*.04,this.bloom.strength=this.bs,this.bloom.render(n,null,this.c1,0,!1)),n.autoClear=a,this.out.uniforms.t.value=this.c1.texture,this.out.uniforms.px.value.set(1/this.c1.width,1/this.c1.height),this.out.uniforms.hurt.value=U.hurt||0,this.pass(this.out,null),U.rinfo=i}},Cv={low:{label:`Düşük`,pr:.9,shadow:1024,range:26,grass:5e3,gr:20,refl:0,post:0,view:230,lod:.45,parts:.35},med:{label:`Orta`,pr:1.25,shadow:2048,range:46,grass:26e3,gr:36,refl:0,post:1,msaa:4,ao:1,bloom:1,view:320,lod:.75,parts:.7},high:{label:`Yüksek`,pr:1.5,shadow:2048,range:62,grass:7e4,gr:52,refl:1,post:1,msaa:4,ao:1,bloom:1,view:430,lod:1,parts:1},ultra:{label:`Ultra`,pr:2,shadow:4096,range:85,grass:12e4,gr:62,refl:1,post:1,msaa:4,ao:1,aoFull:1,bloom:1,view:560,lod:1.5,parts:1.3}},wv={},q={mx:0,my:0,run:!1,jump:!1,jumpEdge:!1,collect:!1,dx:0,dy:0,zoom:0,touch:!1,joy:null},Tv=e=>document.getElementById(e),Ev,ey,ty,ny,ry,iy=e=>440*2**((e-69)/12);function ay(){Ev&&(ty.gain.value=U.save.set.music*.22,ny.gain.value=U.save.set.sfx*.55)}var oy=e=>{Ev&&(e?Ev.suspend():Ev.resume())};function sy(e,t,n,r,i=`sine`,a,o=ny,s=.005){let c=Ev.createOscillator(),l=Ev.createGain();c.type=i,c.frequency.setValueAtTime(e,t),a&&c.frequency.exponentialRampToValueAtTime(a,t+n),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(r,t+s),l.gain.exponentialRampToValueAtTime(1e-4,t+n),c.connect(l).connect(o),c.start(t),c.stop(t+n+.02)}function cy(e,t,n,r,i=1,a,o=`bandpass`){let s=Ev.createBufferSource();s.buffer=ry,s.loop=!0;let c=Ev.createBiquadFilter(),l=Ev.createGain();c.type=o,c.frequency.setValueAtTime(r,e),a&&c.frequency.exponentialRampToValueAtTime(a,e+t),c.Q.value=i,l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c).connect(l).connect(ny),s.start(e,Math.random()),s.stop(e+t+.02)}var ly=0,uy={},dy={swing:e=>cy(e,.16,.25,900,1.2,2600),collect:e=>{ly=(ly+1)%8,sy(iy([72,74,76,79,81,84,86,88][ly]),e,.14,.16,`triangle`)},crit:e=>{sy(iy(88),e,.2,.2,`triangle`),sy(iy(95),e+.05,.25,.16,`triangle`)},jump:e=>sy(280,e,.17,.2,`triangle`,620),flap:e=>{cy(e,.2,.4,500,1,1500)},land:e=>cy(e,.12,.45,200,1),step:e=>cy(e,.05,.1,G(500,800),1.5),dash:e=>cy(e,.28,.5,600,1,3200),coin:e=>{sy(iy(84),e,.09,.14,`square`),sy(iy(91),e+.06,.2,.12,`square`)},honey:e=>sy(G(500,640),e,.09,.12,`sine`,900),click:e=>sy(720,e,.06,.13,`triangle`,980),open:e=>{sy(420,e,.12,.12,`sine`,780)},close:e=>sy(680,e,.1,.1,`sine`,360),err:e=>{sy(190,e,.12,.16,`square`,150),sy(150,e+.1,.16,.16,`square`,110)},buy:e=>[72,76,79,84].forEach((t,n)=>sy(iy(t),e+n*.06,.24,.16,`triangle`)),level:e=>[67,72,76,79,84,88].forEach((t,n)=>sy(iy(t),e+n*.08,.4,.17,`triangle`)),quest:e=>[72,79,76,84].forEach((t,n)=>sy(iy(t),e+n*.1,.35,.17,`triangle`)),rare:e=>[60,67,72,76,79,84,88,91].forEach((t,n)=>{sy(iy(t),e+n*.09,.7,.14,`triangle`),sy(iy(t+12),e+n*.09+.03,.5,.06)}),egg:e=>{cy(e,.1,.4,1800,2),sy(300,e,.1,.2,`triangle`,200)},hit:e=>{cy(e,.08,.4,1100,1.4),sy(220,e,.08,.18,`square`,120)},hurt:e=>sy(260,e,.25,.28,`sawtooth`,90),kill:e=>{cy(e,.25,.4,700,1,180),sy(500,e,.25,.18,`triangle`,120)},zap:e=>{cy(e,.22,.4,3200,.8,900),sy(1400,e,.15,.1,`sawtooth`,160)},boom:e=>{cy(e,.6,.9,320,.7,50,`lowpass`),sy(110,e,.5,.4,`sine`,36)},magic:e=>[84,88,91].forEach((t,n)=>sy(iy(t),e+n*.05,.4,.07)),warp:e=>{sy(200,e,.5,.16,`sine`,1300),cy(e,.5,.2,500,2,4e3)},roar:e=>{sy(95,e,.9,.4,`sawtooth`,48),cy(e,.9,.5,260,1,90)},ring:e=>{sy(iy(79),e,.25,.16,`triangle`),sy(iy(86),e+.05,.3,.14,`triangle`)},chest:e=>[64,68,71,76,80].forEach((t,n)=>sy(iy(t),e+n*.11,.6,.16,`triangle`)),thunder:e=>cy(e,1.8,.8,180,.6,45,`lowpass`)},fy={collect:.045,honey:.07,step:.12,hit:.05,coin:.05,zap:.1,magic:.12,boom:.12};function J(e){if(!Ev||Ev.state!==`running`||!U.save?.set.sfx)return;let t=Ev.currentTime;t-(uy[e]||-9)<(fy[e]||.02)||(uy[e]=t,dy[e]?.(t))}var py={d:[[60,64,67,71],[57,60,64,67],[65,69,72,76],[55,59,62,67]],n:[[57,60,64,71],[53,57,60,64],[60,64,67,71],[52,55,59,64]],b:[[50,53,57],[48,52,55],[46,50,53],[45,49,52]]},my=0,hy=0,gy=[`Tahta Kepçe`,`Bahçe Tırmığı`,`Budama Makası`,`Polen Fırçası`,`Bambu Süpürge`,`Bal Kaşığı`,`Kelebek Filesi`,`Arıcı Küreği`,`Petek Çekici`,`Ayçiçeği Asası`,`Mantar Topuzu`,`Turbo Vakum`,`Kristal Orak`,`Buz Mızrağı`,`Rüzgâr Yelpazesi`,`Köz Kılıcı`,`Sakura Katana`,`Magma Çekici`,`Fırtına Dişlisi`,`Bulut Şemsiyesi`,`Güneş Diski`,`Ay Orağı`,`Galaksi Asası`,`Kadim Tırpan`,`Efsane Bal Kılıcı`],_y=[[1.7,1.3],[2,1.5],[1.8,1.8,0,.34],[2.2,1.6],[2.5,1.8],[2.3,1.6],[2.8,2],[2.5,1.8],[3,1.9,0,.55],[3,1.6],[3.3,1.4],[3,3.4,0,.22],[3.6,2.4],[2.6,4.4,0,.36],[4.4,2.8],[3.7,2.6],[3.6,2.8,0,.26],[4.5,2.4,0,.55],[4.2,3.4],[4.8,.5],[4.8,2.6],[5,3],[5.4,2.6],[5.6,3.2],[6.4,2.6,0,.32]],vy=[`#ffe14a`,`#d8c08a`,`#e8f0ff`,`#ffe07a`,`#c8d870`,`#ffb01f`,`#c8fff0`,`#ffd84a`,`#ffb52e`,`#ffd024`,`#ff7a6a`,`#4affd2`,`#d08aff`,`#a8ecff`,`#8ff0d8`,`#ff8a2e`,`#ff9dc0`,`#ff5a1f`,`#6ac8ff`,`#ffffff`,`#ffe14a`,`#d4deff`,`#c08aff`,`#7affd0`,`#fff2a0`],yy={9:0,13:1,15:2,17:2,18:1,20:0,21:1},by=gy.map((e,t)=>({name:e,m:`tool_`+t,pow:2*1.62**t,dmg:4*1.4**t,price:t?Math.round(45*2.62**(t-1)*1.028**((t-1)*(t-1)*.26)):0,r:_y[t][0],f:_y[t][1],cd:_y[t][3]||.42,fx:vy[t],el:yy[t],desc:yy[t]===void 0?``:[`Güneş`,`Çiy`,`Köz`][yy[t]]+` çiçeklerinden +%50 polen`})),xy=[`Keten Kese`,`Hasır Sepet`,`Kamp Çantası`,`Bal Kavanozu`,`Gezgin Çantası`,`Uğur Böceği`,`Petek Kutusu`,`Mantar Çanta`,`Basınçlı Tüp`,`Kristal Küfe`,`Buz Sandığı`,`Sakura Çantası`,`Magma Kasası`,`Bulut Yastığı`,`Kraliyet Sandığı`,`Güneş Çekirdeği`,`Gece Çantası`,`Galaksi Küresi`,`Kadim Lahit`,`Efsane Bal Küpü`].map((e,t)=>({name:e,m:`bag_`+t,cap:Math.round(120*3.05**t),price:t?Math.round(55*3.35**(t-1)*1.045**((t-1)*(t-1)*.26)):0})),Sy=(e,t,n)=>n.map(([n,r,i],a)=>({name:n,m:e+a,b:r,desc:i,price:Math.round(t[0]*t[1]**a)})),Cy={tool:by,bag:xy,mask:Sy(`mask_`,[400,5.4],[[`Hasır Şapka`,{pollen:1.05},`Polen +%5`],[`Arı Kepi`,{beePollen:1.12},`Arı poleni +%12`],[`Pilot Gözlüğü`,{speed:1.08},`Hız +%8`],[`Mantar Şapka`,{hp:1.25,regen:1.1},`Can +%25, çiçek büyümesi +%10`],[`Çiçek Tacı`,{pollen:1.15,luck:1.05},`Polen +%15, şans +%5`],[`Robot Miğferi`,{convert:1.5},`Bal dönüşümü +%50`],[`Kristal Taç`,{crit:.08,critMul:1.2},`Kritik şansı +%8, kritik gücü +%20`],[`Kutup Beresi`,{armor:.1,atk:1.2},`Zırh +%10, saldırı +%20`],[`Alev Maskesi`,{atk:1.4},`Arı saldırısı +%40`],[`Kitsune Maskesi`,{luck:1.2,speed:1.1},`Şans +%20, hız +%10`],[`Bulut Tacı`,{cap:1.25,jump:1.1},`Kapasite +%25, zıplama +%10`],[`Güneş Tacı`,{pollen:1.35},`Polen +%35`],[`Gölge Miğferi`,{atk:1.6,crit:.1},`Saldırı +%60, kritik +%10`],[`Kozmik Kask`,{pollen:1.4,honey:1.25},`Polen +%40, bal +%25`],[`Bal Tanrısı Tacı`,{pollen:1.6,honey:1.5,luck:1.25},`Polen +%60, bal +%50, şans +%25`]]),boot:Sy(`boot_`,[250,5.2],[[`Deri Bot`,{speed:1.05},`Hız +%5`],[`Yağmur Çizmesi`,{speed:1.07,regen:1.05},`Hız +%7, büyüme +%5`],[`Koşu Ayakkabısı`,{speed:1.13},`Hız +%13`],[`Safari Botu`,{speed:1.1,cap:1.08},`Hız +%10, kapasite +%8`],[`Yaylı Bot`,{jump:1.18},`Zıplama +%18`],[`Sporlu Terlik`,{speed:1.14,hp:1.15},`Hız +%14, can +%15`],[`Kristal Bot`,{speed:1.15,crit:.04},`Hız +%15, kritik +%4`],[`Buz Pateni`,{speed:1.25},`Hız +%25`],[`Alev Botu`,{speed:1.2,atk:1.15},`Hız +%20, saldırı +%15`],[`Geta`,{speed:1.2,jump:1.15,luck:1.05},`Hız +%20, zıplama +%15, şans +%5`],[`Bulut Adımı`,{speed:1.24,jump:1.25},`Hız +%24, zıplama +%25`],[`Hermes Botu`,{speed:1.35},`Hız +%35`],[`Gölge Botu`,{speed:1.32,atk:1.25},`Hız +%32, saldırı +%25`],[`Yörünge Botu`,{speed:1.36,jump:1.3,pollen:1.1},`Hız +%36, zıplama +%30, polen +%10`],[`Efsane Botu`,{speed:1.45,jump:1.35,pollen:1.2},`Hız +%45, zıplama +%35, polen +%20`]]),wing:Sy(`wing_`,[6e3,32],[[`Yusufçuk Kanadı`,{airJ:1},`Havada 1 ek kanat çırpışı`],[`Beyaz Tüyler`,{airJ:2},`2 ek kanat çırpışı`],[`Kelebek Kanadı`,{airJ:2,pollen:1.12},`2 çırpış, polen +%12`],[`Kristal Kanat`,{airJ:3,crit:.05},`3 çırpış, kritik +%5`],[`Anka Kanadı`,{airJ:4,atk:1.3},`4 çırpış, saldırı +%30`],[`Serafim Kanadı`,{airJ:6,pollen:1.3,speed:1.1},`6 çırpış, polen +%30, hız +%10`]]),glider:Sy(`glider_`,[2500,900],[[`Arı Planörü`,{glide:1},`Havada Space basılı tut: süzül`],[`Sakura Planörü`,{glide:1,speed:1.06},`Süzülme + hız %6`],[`Nebula Planörü`,{glide:1,speed:1.1,luck:1.1},`Süzülme + hız %10, şans %10`]]),armor:Sy(`armor_`,[1800,13],[[`Deri Yelek`,{armor:.08,hp:1.15},`Zırh %8, can +%15`],[`Petek Zırhı`,{armor:.13,hp:1.3,cap:1.08},`Zırh %13, can +%30, kapasite +%8`],[`Çelik Göğüslük`,{armor:.2,hp:1.5},`Zırh %20, can +%50`],[`Kristal Zırh`,{armor:.24,hp:1.7,crit:.05},`Zırh %24, can +%70, kritik +%5`],[`Kutup Zırhı`,{armor:.3,hp:2.1,convert:1.3},`Zırh %30, can +%110, dönüşüm +%30`],[`Magma Zırhı`,{armor:.34,hp:2.6,atk:1.35},`Zırh %34, can +%160, saldırı +%35`],[`Kozmos Zırhı`,{armor:.4,hp:3.4,pollen:1.25},`Zırh %40, can +%240, polen +%25`],[`Efsane Zırh`,{armor:.5,hp:5,pollen:1.4,atk:1.5},`Zırh %50, can +%400, polen +%40, saldırı +%50`]])},wy={tool:`Toplama Aleti`,bag:`Sırt Çantası`,mask:`Maske`,boot:`Bot`,wing:`Kanat`,glider:`Planör`,armor:`Zırh`},Ty=[{n:`Sıradan`,en:`Common`,c:`#b8c4cc`,p:1},{n:`Nadir`,en:`Rare`,c:`#4ab0ff`,p:1.7},{n:`Destansı`,en:`Epic`,c:`#c06bff`,p:2.9},{n:`Efsanevi`,en:`Legendary`,c:`#ffb52e`,p:5},{n:`Mitik`,en:`Mythic`,c:`#ff4a6a`,p:9},{n:`Göksel`,en:`Celestial`,c:`#6affea`,p:16},{n:`Gizli`,en:`Secret`,c:`#ff7af0`,p:28}],Ey=[`Güneş`,`Çiy`,`Köz`],e2=[`☀️`,`💧`,`🔥`],Y=(e,t,n,r,i,a,o,s,c,l,u,d)=>({id:`b_`+e,name:t,r:n,el:r,atk:i,spd:a,ab:o,an:s,ad:c,fly:l,tr:u,lore:d}),t2=[Y(`basic`,`Bal Arısı`,0,0,1,1,[`burst`,2.2,1],`Polen Patlaması`,`Çevresindeki çiçeklerden polen toplar.`,`hover`,`#ffd84a`,`Her büyük kovan onunla başlar.`),Y(`honey`,`Damla Arı`,0,0,.8,.95,[`honey`,1],`Bal Damlası`,`Anında bir miktar bal üretir.`,`bob`,`#ffa51f`,`Sırtındaki bal hiç bitmez.`),Y(`clover`,`Yonca Arı`,0,1,.8,1,[`luck`,1.25,12],`Dört Yaprak`,`12 sn şansı artırır.`,`hover`,`#8fe05a`,`Dört yapraklı yonca bulana kadar durmaz.`),Y(`daisy`,`Papatya Arı`,0,0,.8,1.05,[`regrow`,5],`Taze Yapraklar`,`Yakındaki çiçekleri yeniden büyütür.`,`swirl`,`#ffffff`,`Seviyor, sevmiyor, seviyor...`),Y(`farmer`,`Çiftçi Arı`,0,0,1,.9,[`boost`,`pollen`,1.2,10],`Hasat Zamanı`,`10 sn polen +%20.`,`bob`,`#e8c078`,`Şapkasını asla çıkarmaz.`),Y(`scout`,`Kâşif Arı`,0,1,.9,1.35,[`boost`,`speed`,1.2,10],`Rüzgâr İzi`,`10 sn hareket hızı +%20.`,`zig`,`#8fd8ff`,`Haritanın dışını bile gördüğünü söyler.`),Y(`sprout`,`Filiz Arı`,0,1,.7,1,[`regrow`,6.5],`Yeşerme`,`Geniş alanda çiçek büyütür.`,`hover`,`#a4ec6a`,`Başındaki filiz her bahar açar.`),Y(`brick`,`Tuğla Arı`,0,2,1.8,.75,[`slam`,3.5,2],`Tuğla Düşüşü`,`Yere çarpıp düşmanlara hasar verir.`,`heavy`,`#e07a55`,`Ağır ama güvenilir.`),Y(`sleepy`,`Uykucu Arı`,0,1,.6,.7,[`convert`,.12],`Tatlı Rüyalar`,`Çantanın bir kısmını bala çevirir.`,`sleepy`,`#c8b0ff`,`Beş dakika daha...`),Y(`berry`,`Çilek Arı`,0,2,1.1,1,[`heal`,.2],`Çilek Suyu`,`Canını yeniler.`,`bob`,`#ff7a9a`,`Reçel kokar.`),Y(`frost`,`Buz Arısı`,1,1,1.4,1,[`freeze`,3,2.5],`Don Nefesi`,`Düşmanları dondurur.`,`glide`,`#a8ecff`,`Kanat çırptığında kar yağar.`),Y(`ember`,`Kor Arı`,1,2,1.8,1.1,[`burn`,5,1.2],`Kıvılcım`,`Düşmanı tutuşturur.`,`zig`,`#ff8a2e`,`Kış gecelerinin en iyi dostu.`),Y(`aqua`,`Dalga Arı`,1,1,1.1,1.05,[`wave`,7,1.2],`Gelgit`,`Halka dalga ile polen toplar.`,`glide`,`#5ae0e8`,`Yüzgeci var, sebebini kimse bilmiyor.`),Y(`ninja`,`Ninja Arı`,1,2,2.4,1.6,[`dash`,5,1.6],`Gölge Kesik`,`Art arda hedeflere atılır.`,`dash`,`#ff5a5a`,`Görmediysen zaten geçmiştir.`),Y(`mush`,`Mantar Arı`,1,2,1,.9,[`spores`,6],`Spor Bulutu`,`Sporlar bir süre polen toplar.`,`bob`,`#ff8a7a`,`Yağmurdan sonra daha neşeli.`),Y(`music`,`Müzik Arı`,1,0,.9,1.1,[`boost`,`beeSpeed`,1.35,12],`Vızıltı Ritmi`,`Tüm arıları hızlandırır.`,`dance`,`#ff9ad8`,`Kulaklığında hep aynı şarkı.`),Y(`cactus`,`Kaktüs Arı`,1,1,1.9,.95,[`thorns`,9,1],`Diken Yağmuru`,`Etrafa dikenler fırlatır.`,`hover`,`#8fe07a`,`Sarılmak riskli.`),Y(`pirate`,`Korsan Arı`,1,0,1.6,1.05,[`tokens`,4],`Hazine Sandığı`,`Bal küreleri saçar.`,`zig`,`#ffd84a`,`X işareti hep kovandadır.`),Y(`bubble`,`Köpük Arı`,1,1,.9,1,[`bubbles`,6,.8],`Köpük Patlaması`,`Patlayan köpükler polen verir.`,`swirl`,`#c4f0ff`,`Bir tıkla: pop!`),Y(`thunder`,`Şimşek Arı`,2,0,2.6,1.5,[`chain`,7,2],`Zincir Yıldırım`,`Yıldırım çiçekten çiçeğe sıçrar.`,`zig`,`#fff04a`,`Fırtınanın göbeğinde doğdu.`),Y(`crystal`,`Kristal Arı`,2,1,1.8,1,[`shards`,8,1.6],`Kristal Yağmuru`,`Kristal parçalar polen koparır.`,`glide`,`#d8a0ff`,`Işığı yedi renge böler.`),Y(`sakura`,`Sakura Arı`,2,0,1.4,1.1,[`petals`,8,1.5],`Hanami`,`Yaprak fırtınası polen ve can verir.`,`swirl`,`#ffb0cc`,`Bir hafta açar, bir ömür hatırlanır.`),Y(`robot`,`Robot Arı`,2,0,2.2,1.15,[`laser`,6,2.2],`Polen Lazeri`,`Düz hat boyunca toplar.`,`mech`,`#4affd2`,`BZZT. SELAM. BZZT.`),Y(`vampire`,`Vampir Arı`,2,2,2.8,1.2,[`drain`,3],`Kan Bağı`,`Düşmandan can çalar.`,`glide`,`#ff3a5a`,`Yalnızca nektar içer. Çoğunlukla.`),Y(`chef`,`Aşçı Arı`,2,0,1.2,1,[`convert`,.3],`Bal Şerbeti`,`Çantanın %30'unu bala pişirir.`,`bob`,`#ffe0b0`,`Gizli malzeme: daha çok bal.`),Y(`panda`,`Panda Arı`,2,1,1.8,.85,[`boost`,`cap`,1.35,20],`Bambu Molası`,`20 sn çanta kapasitesi +%35.`,`sleepy`,`#ffffff`,`Yuvarlanarak uçar.`),Y(`ghost`,`Hayalet Arı`,2,1,1.5,1.25,[`magnet`,14],`Fısıltı`,`Tüm küreleri kendine çeker.`,`ghost`,`#d0e0ff`,`Duvarlar onun için öneridir.`),Y(`inferno`,`Cehennem Arısı`,3,2,4.5,1.3,[`meteor`,5,3],`Alev Yağmuru`,`Gökten ateş topları yağar.`,`zig`,`#ff5a1f`,`Volkanın kalbinde kıvrılıp uyur.`),Y(`solar`,`Güneş Arısı`,3,0,2.6,1.2,[`sunbeam`,8,3],`Güneş Işını`,`Işın sütunu alanı hasat eder.`,`orbit`,`#ffe14a`,`Sabahı o getirir.`),Y(`shadow`,`Gölge Arı`,3,2,5,1.6,[`dash`,9,2.4],`Karanlık Akın`,`Gölgeler arasında saldırır.`,`dash`,`#a86bff`,`Işık söndüğünde vızıldar.`),Y(`knight`,`Şövalye Arı`,3,0,4,1,[`shield`,8],`Kutsal Kalkan`,`8 sn hasar almazsın.`,`mech`,`#eef6ff`,`Kraliçesi için yemin etti.`),Y(`dragon`,`Ejder Arı`,3,2,4.8,1.15,[`breath`,9,2.6],`Ejder Nefesi`,`Koni şeklinde alev püskürtür.`,`glide`,`#ff8a4a`,`Küçük kanatlar, büyük kükreme.`),Y(`queen`,`Kraliçe Arı`,3,0,2.4,1,[`royal`,1.5,15],`Kraliyet Emri`,`Tüm arılar 15 sn %50 güçlenir.`,`royal`,`#ffc93c`,`Herkes sırasını bilir.`),Y(`galaxy`,`Galaksi Arısı`,4,1,5,1.4,[`hole`,9,4],`Kara Delik`,`Alandaki poleni merkeze çeker.`,`orbit`,`#c08aff`,`Gözlerinde yıldız kümeleri var.`),Y(`rainbow`,`Gökkuşağı Arısı`,4,0,4,1.5,[`prism`,8,3.5],`Prizma Halkaları`,`Yedi renkli halkalar hasat eder.`,`dance`,`#ff9adf`,`Yağmurun ödülü.`),Y(`phoenix`,`Anka Arısı`,4,2,7,1.4,[`phoenix`,8,4],`Yeniden Doğuş`,`Alev dalgası; canı tamamen yeniler.`,`glide`,`#ffb52e`,`Külleri polen kokar.`),Y(`storm`,`Fırtına Arısı`,4,1,6.5,1.5,[`chain`,14,3.5],`Gök Gürültüsü`,`On dört kez sıçrayan yıldırım.`,`zig`,`#8ac0ff`,`Bulutunu yanında taşır.`),Y(`kraken`,`Kraken Arı`,4,1,7.5,1.1,[`wave`,12,4],`Derinlik Çağrısı`,`Dev girdap dalgası.`,`heavy`,`#4ae0d0`,`Tek gözü her şeyi görür.`),Y(`angel`,`Melek Arı`,5,0,7,1.5,[`sunbeam`,12,6],`İlahi Işık`,`Kutsal ışık alanı arındırır.`,`royal`,`#fff2b0`,`Halesi gece lambası olur.`),Y(`moon`,`Ay Arısı`,5,1,8,1.3,[`moonfall`,12,6],`Hilal Düşüşü`,`Ay parçaları; gece iki kat güçlü.`,`sleepy`,`#d4deff`,`Yalnızca geceleri rüya görmez.`),Y(`nebula`,`Nebula Arısı`,5,2,9,1.5,[`hole`,13,6],`Yıldız Rahmi`,`Nebula girdabı her şeyi toplar.`,`orbit`,`#ff8ae0`,`İçinde yeni güneşler doğar.`),Y(`chrono`,`Zaman Arısı`,5,0,7,1.4,[`time`,10],`Zaman Bükümü`,`Çiçekler anında dolar, yetenekler tazelenir.`,`mech`,`#ffe0a0`,`Dün, yarın gelecekti.`),Y(`ancient`,`Kadim Arı`,6,1,14,1.3,[`totem`,14,8],`Kadim Mühür`,`Tapınak mührü alanı sürekli hasat eder.`,`royal`,`#7affd0`,`Tapınak ondan önce yoktu.`),Y(`glitch`,`Hata Arısı`,6,0,16,2,[`glitch`,12,8],`NULL_POLEN`,`Rastgele her yerde belirir ve toplar.`,`glitch`,`#00ffa8`,`tanımsız davranış`),Y(`void`,`Hiçlik Arısı`,6,2,18,1.5,[`hole`,16,10],`Olay Ufku`,`Tarlayı tek hamlede yutar.`,`orbit`,`#ff7ae0`,`Sana bakıyor.`),Y(`legend`,`Efsane Arı`,6,0,16,1.6,[`legend`,14,9],`Bal Efsanesi`,`Altın çiçek açtırır, tüm alanı hasat eder.`,`royal`,`#ffe88a`,`Oyunun adı ondan gelir.`),Y(`duck`,`Ördek Arı`,0,1,.9,1,[`burst`,2.6,1.1],`Vak Vak`,`Su sıçratıp polen toplar.`,`bob`,`#ffe45a`,`Yağmuru en çok o sever.`),Y(`frog`,`Kurbağa Arı`,0,1,1.2,1.1,[`slam`,3.8,1.8],`Hop!`,`Zıplayıp yere iner, polen toplar.`,`heavy`,`#8fe05a`,`Sinek yemez, söz verdi.`),Y(`bunny`,`Tavşan Arı`,0,0,.8,1.4,[`boost`,`speed`,1.25,10],`Hoplaya Zıplaya`,`10 sn hareket hızı +%25.`,`zig`,`#ffd0dc`,`Havucu polene batırıp yer.`),Y(`dog`,`Köpek Arı`,0,2,1.4,1.1,[`magnet`,10],`Getir!`,`Yerdeki küreleri sana getirir.`,`dance`,`#e8b078`,`Kovanın en sadık bekçisi.`),Y(`cat`,`Kedi Arı`,1,2,1.8,1.25,[`dash`,4,1.5],`Pati Darbesi`,`Hedeflere art arda atılır.`,`dash`,`#ffb05a`,`Kutu görürse içine girer.`),Y(`penguin`,`Penguen Arı`,1,1,1.4,.95,[`freeze`,3.5,2.8],`Buz Kayması`,`Düşmanları dondurur.`,`glide`,`#a8d8ff`,`Atkısını büyükannesi ördü.`),Y(`fox`,`Tilki Arı`,1,2,1.7,1.35,[`tokens`,5],`Kurnaz Plan`,`Sakladığı bal kürelerini saçar.`,`zig`,`#ff9a4a`,`Planın planı bile var.`),Y(`koala`,`Koala Arı`,1,1,1,.8,[`convert`,.22],`Okaliptüs Uykusu`,`Çantanın %22'sini bala çevirir.`,`sleepy`,`#c0ccd8`,`Günde 20 saat uyur, 4 saat esner.`),Y(`lion`,`Aslan Arı`,2,2,2.9,1.15,[`wave`,8,1.8],`Kükreme`,`Ses dalgası polen toplar, düşman vurur.`,`royal`,`#ffc05a`,`Yelesini her sabah tarar.`),Y(`bear`,`Ayı Arı`,2,0,2.2,.85,[`honey`,2.5],`Bal Kavanozu`,`Anında bol bal üretir.`,`heavy`,`#ffb52e`,`Arı mı ayı mı, kendisi de emin değil.`),Y(`astro`,`Astronot Arı`,2,1,1.8,1.4,[`laser`,7,2.3],`Roket Hattı`,`Düz hat boyunca polen toplar.`,`mech`,`#8ac8ff`,`Kovandan Ay'a ilk uçan arı.`),Y(`unicorn`,`Tek Boynuz Arı`,3,0,2.8,1.35,[`prism`,6,2.6],`Gökkuşağı Tozu`,`Renkli halkalar hasat eder.`,`dance`,`#ffb0f0`,`Gerçek olduğunu kanıtladı.`),Y(`dino`,`Dino Arı`,3,2,4.9,1.05,[`meteor`,6,2.8],`Göktaşı Anısı`,`Gökten taşlar yağdırır.`,`heavy`,`#6ae0b8`,`Göktaşlarını hiç sevmez ama çağırır.`),Y(`tiger`,`Kar Kaplanı`,4,1,7.2,1.5,[`shards`,14,3.8],`Buz Pençesi`,`Keskin buz parçaları savurur.`,`dash`,`#a8ecff`,`Ayak izi bırakmaz.`),Y(`whale`,`Yıldız Balinası`,4,1,5,1.1,[`bubbles`,12,4],`Kozmik Köpük`,`Dev köpükler polen patlatır.`,`glide`,`#8ad8ff`,`Şarkısı galaksiden duyulur.`),Y(`cicek`,`Çiçek Hükümdarı`,5,0,8,1.5,[`petals`,14,6.5],`Bin Bir Çiçek`,`Dev yaprak fırtınası tüm alanı hasat eder.`,`royal`,`#ff9ad0`,`Bastığı yerde bahar başlar.`)].sort((e,t)=>e.r-t.r),n2=Object.fromEntries(t2.map((e,t)=>(e.i=t,[e.id,e]))),r2=e=>1.35**Math.max(0,e-6),i2=[{id:0,name:`Sade Yumurta`,m:`egg_0`,w:[82,16.5,1.5,0,0,0,0],price:e=>60*1.42**e*r2(e),cur:`honey`},{id:1,name:`Gümüş Yumurta`,m:`egg_1`,w:[30,55,13.5,1.5,0,0,0],price:e=>1500*1.4**e*r2(e),cur:`honey`},{id:2,name:`Altın Yumurta`,m:`egg_2`,w:[0,48,42,9.4,.6,0,0],price:e=>9e4*1.42**e*r2(e),cur:`honey`},{id:3,name:`Kristal Yumurta`,m:`egg_3`,w:[0,10,58,28,3.8,.2,0],price:e=>12e6*1.45**e*r2(e),cur:`honey`},{id:4,name:`Yıldız Yumurtası`,m:`egg_4`,w:[0,0,30,54,14,1.9,.1],price:e=>4e9*1.5**e,cur:`honey`},{id:5,name:`Kraliyet Yumurtası`,m:`egg_5`,w:[0,0,0,50,38,11,1],price:()=>3,cur:`jelly`}],a2=e=>Math.round(20*1.42**(e-1)),o2=[1,1.6,2.5,4,6.5,10],s2=(...e)=>t=>e.every(e=>t.set.has(`b_`+e)),c2=(e,t)=>n=>n.el[e]>=t,l2=(e,t)=>n=>n.rar.slice(e).reduce((e,t)=>e+t,0)>=t,u2=[{n:`Güneş Korosu`,d:`4 Güneş arısı`,t:c2(0,4),b:{pollen:1.15},bt:`Polen +%15`},{n:`Sabah Çiyi`,d:`4 Çiy arısı`,t:c2(1,4),b:{convert:1.3},bt:`Dönüşüm +%30`},{n:`Kor Birliği`,d:`4 Köz arısı`,t:c2(2,4),b:{atk:1.3},bt:`Saldırı +%30`},{n:`Üç Öge`,d:`Her ögeden 3 arı`,t:e=>e.el.every(e=>e>=3),b:{pollen:1.12,atk:1.12,honey:1.12},bt:`Polen, saldırı, bal +%12`},{n:`Kahvaltı Sofrası`,d:`Damla + Çilek + Aşçı`,t:s2(`honey`,`berry`,`chef`),b:{honey:1.25},bt:`Bal +%25`},{n:`Bahçıvanlar`,d:`Yonca + Papatya + Filiz`,t:s2(`clover`,`daisy`,`sprout`),b:{regen:1.5},bt:`Çiçek büyümesi +%50`},{n:`Ateş ve Buz`,d:`Kor + Buz`,t:s2(`ember`,`frost`),b:{atk:1.25,crit:.05},bt:`Saldırı +%25, kritik +%5`},{n:`Gece Çetesi`,d:`Ninja + Vampir + Hayalet`,t:s2(`ninja`,`vampire`,`ghost`),b:{speed:1.12,atk:1.2},bt:`Hız +%12, saldırı +%20`},{n:`Kusursuz Fırtına`,d:`Şimşek + Fırtına + Dalga`,t:s2(`thunder`,`storm`,`aqua`),b:{ability:1.35},bt:`Yetenek sıklığı +%35`},{n:`Kraliyet Muhafızı`,d:`Kraliçe + Şövalye`,t:s2(`queen`,`knight`),b:{pollen:1.2,hp:1.3},bt:`Polen +%20, can +%30`},{n:`Ejder Yuvası`,d:`Ejder + Cehennem + Anka`,t:s2(`dragon`,`inferno`,`phoenix`),b:{atk:1.6},bt:`Saldırı +%60`},{n:`Yıldız Haritası`,d:`Galaksi + Nebula + Ay`,t:s2(`galaxy`,`nebula`,`moon`),b:{pollen:1.5,honey:1.2},bt:`Polen +%50, bal +%20`},{n:`Çiftlik Dostları`,d:`Köpek + Ördek + Tavşan`,t:s2(`dog`,`duck`,`bunny`),b:{pollen:1.15,speed:1.05},bt:`Polen +%15, hız +%5`},{n:`Orman Çetesi`,d:`Tilki + Ayı + Koala`,t:s2(`fox`,`bear`,`koala`),b:{honey:1.2,convert:1.2},bt:`Bal ve dönüşüm +%20`},{n:`Kediler Kulübü`,d:`Kedi + Aslan + Kar Kaplanı`,t:s2(`cat`,`lion`,`tiger`),b:{atk:1.4,crit:.05},bt:`Saldırı +%40, kritik +%5`},{n:`Efsaneler Meclisi`,d:`6 Efsanevi veya üstü arı`,t:l2(3,6),b:{pollen:1.3,luck:1.3},bt:`Polen ve şans +%30`},{n:`Kayıt Dışı`,d:`2 Gizli arı`,t:l2(6,2),b:{pollen:1.8,honey:1.5},bt:`Polen +%80, bal +%50`}],d2=[{id:`vadi`,name:`Başlangıç Vadisi`,x:0,z:40,r:56,y:4,need:0,val:1,icon:`🏡`,field:{x:28,z:14,r:15},fl:[`#ffffff`,`#8fd0ff`,`#ff9dbb`],enemy:`ladybug`,g1:`#4f9f33`,g2:`#8fd04a`,fog:`#bfe3f7`,amb:`pollen`,spawn:[0,62]},{id:`papatya`,name:`Papatya Tarlası`,x:0,z:-55,r:38,y:6,need:2,val:1.6,icon:`🌼`,field:{x:0,z:-58,r:23},fl:[`#ffffff`,`#c4d8ff`,`#ffc4d8`],enemy:`worm`,g1:`#5aa838`,g2:`#a8dc58`,fog:`#c8e8f8`,amb:`pollen`,spawn:[0,-30]},{id:`aycicek`,name:`Ayçiçeği Bahçesi`,x:108,z:8,r:42,y:8,need:5,val:3.2,icon:`🌻`,field:{x:110,z:2,r:24},fl:[`#ffd024`,`#fff0a0`,`#ff8a2e`],enemy:`hopper`,boss:`wasp`,altar:[132,32],g1:`#8a9a30`,g2:`#d8c84a`,fog:`#f8e8c0`,amb:`pollen`,spawn:[76,14]},{id:`mantar`,name:`Mantar Ormanı`,x:-110,z:0,r:44,y:5,need:8,val:6.5,icon:`🍄`,field:{x:-112,z:2,r:23},fl:[`#ff5a5a`,`#5ad0c8`,`#b070ff`],enemy:`shroom`,boss:`spider`,altar:[-138,26],g1:`#2f6a4a`,g2:`#5aa860`,fog:`#a8c8d0`,amb:`spore`,spawn:[-76,12]},{id:`sakura`,name:`Sakura Adası`,x:262,z:92,r:47,y:5,need:11,val:13,icon:`🌸`,field:{x:266,z:98,r:23},fl:[`#ffb0cc`,`#fff0f6`,`#ff6a9a`],enemy:`crab`,g1:`#6aa04a`,g2:`#e8b8c8`,fog:`#fbdce8`,amb:`petal`,spawn:[226,80]},{id:`kristal`,name:`Kristal Mağarası`,x:-215,z:-95,r:37,y:2,need:14,val:27,icon:`💎`,field:{x:-217,z:-95,r:21},fl:[`#c98bff`,`#7fd8ff`,`#ff8ad8`],enemy:`bat`,boss:`beetle`,altar:[-228,-70],g1:`#3a3468`,g2:`#6a5ab0`,fog:`#5a4a90`,amb:`spark`,cave:!0,spawn:[-184,-90]},{id:`buz`,name:`Buz Dağı`,x:-75,z:-222,r:50,y:46,need:17,val:55,icon:`❄️`,field:{x:-78,z:-226,r:24},fl:[`#e8fbff`,`#7ac8ff`,`#b8b0ff`],enemy:`snow`,boss:`golem`,altar:[-108,-200],g1:`#b4cade`,g2:`#dce8f2`,fog:`#dcecf8`,amb:`snow`,spawn:[-66,-178]},{id:`volkan`,name:`Volkan Bölgesi`,x:130,z:-205,r:50,y:28,need:20,val:110,icon:`🌋`,field:{x:124,z:-204,r:23},fl:[`#ffb52e`,`#ff7a5a`,`#ff3a2e`],enemy:`slime`,boss:`scorpion`,altar:[160,-186],g1:`#33262a`,g2:`#5a423c`,fog:`#c88a70`,amb:`ember`,spawn:[112,-162]},{id:`gok`,name:`Gökyüzü Adaları`,x:-150,z:160,r:74,y:95,need:23,val:230,icon:`☁️`,field:{x:-150,z:160,r:19},fl:[`#ffffff`,`#a8d8ff`,`#ffc4ee`],enemy:`cloud`,g1:`#5aa838`,g2:`#a8dc58`,fog:`#d4ecff`,amb:`spark`,sky:!0,spawn:[-105,128,90]},{id:`tapinak`,name:`Gizli Antik Tapınak`,x:25,z:-302,r:34,y:6,need:25,val:420,icon:`🗿`,field:{x:25,z:-290,r:17},fl:[`#ffe07a`,`#7affd0`,`#ffa0c8`],enemy:`guard`,g1:`#2f6a4a`,g2:`#6ab88a`,fog:`#a8d8c8`,amb:`fire`,secret:!0,spawn:[25,-268]},{id:`galaksi`,name:`Galaksi Dünyası`,x:1e3,z:1e3,r:130,y:100,need:28,val:850,icon:`🌌`,field:{x:1e3,z:1e3,r:20},fl:[`#ffe88a`,`#8affea`,`#ff8af0`],enemy:`alien`,boss:`dragon`,altar:[1070,1e3],g1:`#4a2ab8`,g2:`#8a5af0`,fog:`#2a1a5a`,amb:`star`,sky:!0,spawn:[1e3,1062,100]}];d2.forEach((e,t)=>e.i=t);var f2=Object.fromEntries(d2.map(e=>[e.id,e])),p2=[{w:4.5,p:[[0,62,4],[0,20,4],[-2,-8,4.6],[0,-30,6]]},{w:4,p:[[0,34,4],[30,32,4],[52,24,4.4],[76,14,8]]},{w:4,p:[[0,30,4],[-34,26,4],[-58,18,4.6],[-76,12,5]]},{w:4,p:[[128,24,8],[152,40,7],[178,54,5],[198,64,4]]},{w:4,p:[[-140,-22,5],[-160,-44,5],[-168,-76,3.2],[-164,-90,2.4],[-176,-95,2],[-200,-95,2]]},{w:4.5,p:[[-14,-84,6],[-34,-108,11],[-70,-122,19],[-96,-142,27],[-88,-164,36],[-66,-178,46]]},{w:4.5,p:[[24,-76,6],[46,-100,7],[78,-118,12],[104,-138,20],[112,-162,28]]},{w:4,p:[[-34,26,4],[-58,58,5],[-80,88,6],[-92,104,6]]},{w:3.6,p:[[25,-232,1],[25,-250,2.5],[25,-272,6]]},{w:3.5,p:[[0,62,4],[14,88,4],[22,112,3],[24,132,1.6]]}],m2=[[25,-226,11],[30,-190,6],[44,-150,6],[58,-108,6],[56,-60,6.5],[54,-10,6.5],[54,30,7],[62,70,8],[60,110,11],[70,160,18],[80,230,30]],h2=[{a:[43,27,4.6],b:[65,19,5.4],m:`bridge`},{a:[43,-98.8,7.1],b:[69,-113,9.6],m:`bridge`},{a:[198,64,4.4],b:[222,77,5.2],m:`bridge_red`}],g2=[{x:-150,y:95,z:160,s:`l`},{x:-105,y:90,z:128,s:`m`},{x:-196,y:101,z:184,s:`m`},{x:-152,y:110,z:214,s:`m`},{x:-92,y:97,z:176,s:`s`},{x:-178,y:104,z:128,s:`s`},{x:-206,y:112,z:142,s:`s`},{x:-120,y:116,z:226,s:`s`},{x:1e3,y:100,z:1e3,s:`l`,g:1},{x:1070,y:104,z:1e3,s:`l`,g:1},{x:1e3,y:100,z:1056,s:`m`,g:1},{x:938,y:106,z:985,s:`m`,g:1},{x:1e3,y:110,z:938,s:`m`,g:1},{x:958,y:114,z:945,s:`s`,g:1},{x:1040,y:112,z:950,s:`s`,g:1},{x:944,y:102,z:1040,s:`s`,g:1}],_2={s:5,m:11,l:25},v2=[{a:[-129.8,94.9,145.4],b:[-114,89.9,134.4],m:`bridge_sky`},{a:[-172,94.9,171.5],b:[-186.6,100.9,178.8],m:`bridge_sky`},{a:[-150.8,94.9,184.6],b:[-151.6,109.9,203.6],m:`bridge_sky`},{a:[1024.6,99.9,1e3],b:[1045.4,103.9,1e3],m:`bridge_star`},{a:[1e3,99.9,1024.6],b:[1e3,99.9,1045.4],m:`bridge_star`},{a:[975.5,99.9,994],b:[948.6,105.9,987.6],m:`bridge_star`},{a:[1e3,99.9,975.4],b:[1e3,109.9,948.6],m:`bridge_star`}],y2={x:-92,z:106,r:3.4,top:104},b2=[{id:`arda`,m:`npc_arda`,name:`Arda Dede`,x:-5,z:41,ry:.4,hi:`Hoş geldin evlat! Bu vadi arılarla güzel. Önce şu yoncalardan biraz polen topla.`},{id:`elif`,m:`npc_elif`,name:`Elif`,x:7,z:-29,ry:-.6,hi:`Papatyalar bugün ne güzel açmış, değil mi? Bana yardım eder misin?`},{id:`mert`,m:`npc_mert`,name:`İzci Mert`,x:-80,z:17,ry:1.9,hi:`Şşt! Ormanda bir şeyler kıpırdıyor. Dikkatli adım at.`},{id:`buz`,m:`npc_buz`,name:`Derya`,x:-58,z:-186,ry:.3,hi:`Buraya kadar tırmandın demek! Donmadan bir işe yarayalım.`},{id:`kor`,m:`npc_kor`,name:`Demirci Kor`,x:118,z:-168,ry:.2,hi:`Bu sıcakta çalışana saygı duyarım. Sana göre bir işim var.`},{id:`luna`,m:`npc_luna`,name:`Luna`,x:-108,z:121,y:90,ry:2.4,hi:`Yıldızlar geleceğini söylemişti. Biraz geç kaldın ama olsun.`},{id:`ruh`,m:`npc_ruh`,name:`Tapınak Ruhu`,x:19,z:-272,ry:.4,hi:`Şelalenin ardını bulan ilk kişi sensin. Kadim balı uyandır.`},{id:`dukkan`,m:`npc_dukkan`,name:`Tüccar Bora`,x:15.4,z:36.4,ry:-1.2,hi:`En iyi kepçeler, en geniş çantalar! Tezgâhlara bir bak.`,shop:1}],x2=Object.fromEntries(b2.map(e=>[e.id,e])),X=(e,t,n,r,i,a)=>({n:e,name:t,type:n,tgt:r,amt:i,rw:a}),S2=[X(`arda`,`İlk Polen`,`pollen`,`vadi`,60,{x:20,hh:40}),X(`arda`,`Balın Doğuşu`,`honey`,0,60,{x:25,hh:60}),X(`arda`,`Yeni Bir Dost`,`hatch`,0,1,{x:30,t:3}),X(`arda`,`Daha İyi Alet`,`buy`,`tool`,1,{x:30,hh:100}),X(`arda`,`Geniş Çanta`,`buy`,`bag`,1,{x:30,hh:120}),X(`arda`,`Haşere Kontrolü`,`kill`,`ladybug`,3,{x:40,t:4}),X(`arda`,`Arı Bakıcısı`,`feed`,0,3,{x:40,hh:200}),X(`arda`,`Papatyaları Bul`,`visit`,`papatya`,1,{x:40,e:0}),X(`arda`,`Parlayan Çiçek`,`gold`,0,1,{x:60,t:6}),X(`arda`,`Vadi Hasadı`,`pollen`,`vadi`,2500,{x:80,e:0}),X(`arda`,`Beşli Takım`,`bees`,0,5,{x:90,hh:900}),X(`arda`,`Vadi Sprinti`,`race`,`sprint`,1,{x:100,e:1}),X(`arda`,`Kovanı Büyüt`,`slots`,0,8,{x:120,t:12}),X(`arda`,`Süslü Kovan`,`decor`,0,2,{x:150,e:1}),X(`elif`,`Papatya Çayı`,`pollen`,`papatya`,900,{x:60,hh:300}),X(`elif`,`Tırtıl İstilası`,`kill`,`worm`,5,{x:70,t:5}),X(`elif`,`Güneş Çiçekleri`,`elem`,0,150,{x:70,hh:500}),X(`elif`,`Çiy Taneleri`,`elem`,1,150,{x:70,hh:500}),X(`elif`,`Köz Yaprakları`,`elem`,2,150,{x:70,hh:500}),X(`elif`,`Kombo Ustası`,`combo`,0,50,{x:90,e:0}),X(`elif`,`Ayçiçeği Buketi`,`pollen`,`aycicek`,8e3,{x:140,hh:3e3}),X(`elif`,`Çekirge Avı`,`kill`,`hopper`,8,{x:140,t:10}),X(`elif`,`Altın Dokunuş`,`gold`,0,5,{x:160,e:1}),X(`elif`,`Nadir Dost`,`rarity`,1,3,{x:180,t:14}),X(`elif`,`Kraliçenin Sınavı`,`boss`,`wasp`,1,{x:300,e:2}),X(`elif`,`Sakura Mevsimi`,`visit`,`sakura`,1,{x:200,hh:2e4}),X(`elif`,`Pembe Hasat`,`pollen`,`sakura`,15e4,{x:300,e:2}),X(`elif`,`Yengeç Dansı`,`kill`,`crab`,12,{x:300,t:25}),X(`elif`,`Mini Oyun Günü`,`mini`,0,3,{x:250,t:20}),X(`elif`,`Kusursuz Buket`,`combo`,0,150,{x:400,e:2}),X(`mert`,`Orman Keşfi`,`visit`,`mantar`,1,{x:120,hh:2e3}),X(`mert`,`Mantar Çorbası`,`pollen`,`mantar`,3e4,{x:180,hh:9e3}),X(`mert`,`Mantar Canavarları`,`kill`,`shroom`,10,{x:180,t:12}),X(`mert`,`Gizli Sandıklar`,`chest`,0,3,{x:200,e:1}),X(`mert`,`Atılgan`,`dash`,0,30,{x:150,t:10}),X(`mert`,`Zıpla Zıpla`,`jump`,0,100,{x:150,hh:9e3}),X(`mert`,`Sekiz Bacaklı`,`boss`,`spider`,1,{x:350,e:2}),X(`mert`,`Petek Merdiveni`,`race`,`merdiven`,1,{x:300,t:25}),X(`mert`,`Mağara Işıkları`,`visit`,`kristal`,1,{x:300,hh:5e4}),X(`mert`,`Kristal Hasadı`,`pollen`,`kristal`,12e5,{x:450,e:2}),X(`mert`,`Yarasa Gecesi`,`kill`,`bat`,15,{x:450,t:35}),X(`mert`,`Parlak Zırh`,`boss`,`beetle`,1,{x:600,e:3}),X(`mert`,`Hazine Avcısı`,`chest`,0,9,{x:600,t:50}),X(`mert`,`Gece Nöbeti`,`nightpollen`,0,2e6,{x:500,e:2}),X(`mert`,`Takım Ruhu`,`synergy`,0,3,{x:500,t:40}),X(`mert`,`Büyük Kovan`,`slots`,0,18,{x:700,e:3}),X(`buz`,`Zirveye Çıkış`,`visit`,`buz`,1,{x:400,hh:2e5}),X(`buz`,`Buz Çiçekleri`,`pollen`,`buz`,8e6,{x:600,e:3}),X(`buz`,`Kar Topu Savaşı`,`kill`,`snow`,18,{x:600,t:45}),X(`buz`,`Çiy Kristali`,`elem`,1,1500,{x:600,hh:1e6}),X(`buz`,`Golem Uyandı`,`boss`,`golem`,1,{x:900,e:3}),X(`buz`,`Buz Kayağı`,`race`,`kayak`,1,{x:800,t:60}),X(`buz`,`Soğuk Bal`,`honey`,0,5e7,{x:800,e:3}),X(`buz`,`Arı Akademisi`,`feed`,0,60,{x:800,t:50}),X(`buz`,`Destansı Üçlü`,`rarity`,2,5,{x:900,e:3}),X(`buz`,`Fırtına İçinde`,`weather`,`firtina`,1,{x:700,t:45}),X(`buz`,`Golem Avcısı`,`boss`,`golem`,5,{x:1500,e:4}),X(`buz`,`Buzul Ustası`,`pollen`,`buz`,15e7,{x:1600,j:1}),X(`buz`,`Yıldızlaşan Arı`,`star`,0,1,{x:1e3,t:60}),X(`buz`,`Seviye 20`,`level`,0,20,{x:1e3,e:4}),X(`kor`,`Sıcak Karşılama`,`visit`,`volkan`,1,{x:700,hh:3e6}),X(`kor`,`Köz Toplayıcı`,`pollen`,`volkan`,9e7,{x:1e3,e:3}),X(`kor`,`Lav Balçıkları`,`kill`,`slime`,22,{x:1e3,t:60}),X(`kor`,`Ateşle Dövülmüş`,`elem`,2,3e3,{x:1e3,hh:2e7}),X(`kor`,`Akrebin Kuyruğu`,`boss`,`scorpion`,1,{x:1500,e:4}),X(`kor`,`Usta Ekipman`,`gear`,0,5,{x:1200,t:70}),X(`kor`,`Efsanevi Dost`,`rarity`,3,3,{x:1500,e:4}),X(`kor`,`Yıldız Tozu`,`star`,0,4,{x:1500,j:1}),X(`kor`,`Boss Avcısı`,`boss`,`any`,15,{x:2e3,e:4}),X(`kor`,`Eriyen Altın`,`gold`,0,40,{x:1800,t:90}),X(`kor`,`Magma Hasadı`,`pollen`,`volkan`,2e9,{x:2500,j:2}),X(`kor`,`Akrep Kralı`,`boss`,`scorpion`,5,{x:2600,e:4}),X(`kor`,`Yetenekli Arıcı`,`skill`,0,20,{x:2e3,t:90}),X(`kor`,`Büyük Dükkâncı`,`spend`,0,1e10,{x:2500,e:4}),X(`luna`,`Bulutların Üstü`,`visit`,`gok`,1,{x:1200,hh:1e8}),X(`luna`,`Bulut Pamuğu`,`pollen`,`gok`,3e9,{x:2e3,e:4}),X(`luna`,`Fırtına Bulutları`,`kill`,`cloud`,26,{x:2e3,t:90}),X(`luna`,`Gök Yolu`,`race`,`gokyolu`,1,{x:2200,j:1}),X(`luna`,`Süzülüş`,`glide`,0,120,{x:1800,t:80}),X(`luna`,`Gece Balı`,`nightpollen`,0,1e10,{x:2500,e:4}),X(`luna`,`Yıldız Kapısı`,`visit`,`galaksi`,1,{x:3e3,j:2}),X(`luna`,`Yıldız Hasadı`,`pollen`,`galaksi`,5e10,{x:4e3,e:4}),X(`luna`,`Uzaylı Ziyareti`,`kill`,`alien`,30,{x:4e3,t:120}),X(`luna`,`Ejderhanın Nefesi`,`boss`,`dragon`,1,{x:6e3,j:3}),X(`luna`,`Mitik Kovan`,`rarity`,4,3,{x:6e3,j:2}),X(`luna`,`Koleksiyoncu`,`collect`,0,30,{x:6e3,j:3}),X(`luna`,`Ejder Terbiyecisi`,`boss`,`dragon`,10,{x:12e3,j:5}),X(`luna`,`Sonsuz Galaksi`,`pollen`,`galaksi`,5e12,{x:15e3,j:5}),X(`ruh`,`Şelalenin Ardı`,`visit`,`tapinak`,1,{x:2e3,j:1}),X(`ruh`,`Lotus Adağı`,`pollen`,`tapinak`,15e9,{x:3e3,e:4}),X(`ruh`,`Taş Muhafızlar`,`kill`,`guard`,28,{x:3e3,t:100}),X(`ruh`,`Kadim Hazineler`,`chest`,0,18,{x:4e3,j:2}),X(`ruh`,`Yeniden Doğuş`,`prestige`,0,1,{x:5e3,j:3}),X(`ruh`,`Göksel Bağ`,`rarity`,5,1,{x:6e3,j:3}),X(`ruh`,`Tapınak Hasadı`,`pollen`,`tapinak`,1e12,{x:8e3,j:4}),X(`ruh`,`Tüm Yarışlar`,`race`,`any`,12,{x:7e3,j:3}),X(`ruh`,`Bin Düşman`,`kill`,`any`,1e3,{x:9e3,j:4}),X(`ruh`,`Üçüncü Doğuş`,`prestige`,0,3,{x:15e3,j:6}),X(`ruh`,`Tam Kovan`,`bees`,0,30,{x:12e3,j:5}),X(`ruh`,`Honey Legends`,`collect`,0,46,{x:5e4,j:20})].map((e,t)=>({...e,i:t}));function C2(e,t){let n=f2[e.tgt]?.name,r=t(e.amt);return{pollen:`${n} bölgesinden ${r} polen topla`,honey:`${r} bal üret`,hatch:`${r} yumurta aç`,buy:`Mağazadan yeni bir ${e.tgt===`tool`?`alet`:`çanta`} al`,kill:`${r} ${{ladybug:`uğur böceği`,worm:`tırtıl`,hopper:`çekirge`,shroom:`mantar canavarı`,crab:`yengeç`,bat:`kristal yarasa`,snow:`kar ruhu`,slime:`lav balçığı`,cloud:`fırtına bulutu`,guard:`taş muhafız`,alien:`uzaylı göz`,any:`düşman`}[e.tgt]} yen`,feed:`Arılara ${r} kurabiye yedir`,visit:`${n} bölgesine git`,gold:`${r} Altın Çiçek hasat et`,bees:`${r} arıya sahip ol`,race:e.tgt===`any`?`${r} yarış tamamla`:`${{sprint:`Vadi Sprinti`,merdiven:`Petek Merdiveni`,kayak:`Buz Kayağı`,gokyolu:`Gök Yolu`}[e.tgt]} yarışını bitir`,slots:`Kovanı ${r} göze çıkar`,decor:`Kovana ${r} süs yerleştir`,elem:`${r} ${[`Güneş ☀️`,`Çiy 💧`,`Köz 🔥`][e.tgt]} çiçeği topla`,combo:`${r} komboya ulaş`,rarity:`${r} adet ${[`sıradan`,`Nadir`,`Destansı`,`Efsanevi`,`Mitik`,`Göksel`,`Gizli`][e.tgt]} veya üstü arın olsun`,boss:e.tgt===`any`?`${r} boss yen`:`${{wasp:`Dev Eşek Arısı`,spider:`Dev Örümcek`,beetle:`Kristal Böceği`,golem:`Buz Golemi`,scorpion:`Volkan Akrebi`,dragon:`Galaksi Ejderhası`,any:`herhangi bir boss`}[e.tgt]} ile savaş ve ${r} kez yen`,mini:`${r} mini oyun oyna`,chest:`${r} gizli sandık bul`,dash:`${r} kez atıl (Q)`,jump:`${r} kez zıpla`,nightpollen:`Gece ${r} polen topla`,synergy:`${r} arı kombinasyonu etkinleştir`,weather:`Fırtına sırasında polen topla`,star:`${r} kez arı kaynaştır`,level:`${r}. seviyeye ulaş`,gear:`${r} giyilebilir ekipman al`,skill:`${r} yetenek puanı harca`,spend:`${r} bal harca`,glide:`${r} saniye planörle süzül`,prestige:`${r} kez yeniden doğ`,collect:`${r} farklı arı keşfet`}[e.type]}var w2=(e,t,n,r,i,a)=>({id:e,n:t,ic:n,stat:r,t:i,d:a}),T2=[w2(`kes`,`Kaşif`,`ic_map`,`places`,[2,5,9,13,18],`Keşif yerlerini bul`),w2(`ptk`,`Petek Avcısı`,`lost_comb`,`combs`,[3,10,20,30,40],`Kayıp petekleri topla`),w2(`sur`,`Sürpriz Sever`,`ev_gift`,`events`,[3,15,50,150,400],`Sürpriz olay kazan`),w2(`zin`,`Bitmeyen Azim`,`ic_scroll`,`bounties`,[5,25,75,200,500],`Zincir görevi bitir`),w2(`pol`,`Polen Fırtınası`,`ic_pollen`,`pollen`,[1e3,1e5,1e7,1e9,1e12],`Toplam polen topla`),w2(`hon`,`Bal Denizi`,`ic_honey`,`honey`,[1e3,1e5,1e7,1e9,1e12],`Toplam bal üret`),w2(`kil`,`Vadi Koruyucusu`,`ic_sword`,`kills`,[10,50,200,600,1500],`Düşman yen`),w2(`bos`,`Boss Avcısı`,`ic_trophy`,`bosses`,[1,5,15,40,100],`Boss yen`),w2(`hat`,`Kuluçka Uzmanı`,`egg_2`,`hatched`,[3,15,40,100,250],`Yumurta aç`),w2(`col`,`Arı Ansiklopedisi`,`ic_book`,`found`,[5,15,30,45,62],`Farklı arı keşfet`),w2(`gol`,`Altın Parmaklar`,`honeyflower`,`golds`,[1,10,40,120,300],`Altın Çiçek hasat et`),w2(`com`,`Kesintisiz`,`ic_bolt`,`bestCombo`,[25,75,150,300,500],`En yüksek kombo`),w2(`che`,`Hazine Haritası`,`chest_base`,`chests`,[2,6,12,18,24],`Gizli sandık bul`),w2(`rac`,`Rüzgâr Gibi`,`flag`,`races`,[1,5,15,40,100],`Yarış tamamla`),w2(`vis`,`Gezgin`,`ic_map`,`visited`,[2,4,6,9,11],`Bölge keşfet`),w2(`lvl`,`Usta Arıcı`,`ic_star`,`level`,[5,15,30,50,80],`Seviyeye ulaş`),w2(`que`,`Yardımsever`,`ic_scroll`,`quests`,[5,20,45,75,100],`Görev tamamla`),w2(`sta`,`Yıldız Doğuyor`,`ic_combo`,`fused`,[1,5,15,40,100],`Arı kaynaştır`),w2(`pre`,`Ölümsüz Kovan`,`ic_crown`,`prestige`,[1,2,4,7,12],`Yeniden doğ`),w2(`abi`,`Yetenek Gösterisi`,`ic_combo`,`abilities`,[20,200,1e3,5e3,2e4],`Arı yeteneği tetikle`),w2(`min`,`Oyun Arası`,`ic_dice`,`minis`,[1,5,15,40,100],`Mini oyun oyna`),w2(`dst`,`Uzun Yol`,`boot_2`,`dist`,[1e3,1e4,4e4,1e5,3e5],`Metre yol git`),w2(`dec`,`İç Mimar`,`ic_deco`,`decors`,[1,3,6,9,12],`Süs satın al`),w2(`tim`,`Bal Bağımlısı`,`b_chrono`,`time`,[600,3600,18e3,72e3,18e4],`Saniye oyna`)],E2=(e,t,n,r,i,a,o,s,c,l,u)=>({id:e,n:t,ic:n,br:r,x:i,y:a,max:o,k:s,v:c,d:l,req:u}),e4=[E2(`p1`,`Çevik Eller`,`🌾`,0,0,0,5,`pollen`,.08,`Polen +%8`),E2(`p2`,`Derin Cepler`,`🎒`,0,-1,1,5,`cap`,.1,`Kapasite +%10`,`p1`),E2(`p3`,`Geniş Hareket`,`🌀`,0,1,1,4,`range`,.07,`Toplama alanı +%7`,`p1`),E2(`p4`,`Keskin Göz`,`🎯`,0,-1,2,5,`crit`,.02,`Kritik şansı +%2`,`p2`),E2(`p5`,`Bahar Dokunuşu`,`🌱`,0,1,2,4,`regen`,.15,`Çiçek büyümesi +%15`,`p3`),E2(`p6`,`Altın Dokunuş`,`✨`,0,0,3,3,`goldRate`,.25,`Altın Çiçek sıklığı +%25`,`p4`),E2(`p7`,`Kombo Sanatı`,`🔥`,0,-1,4,5,`comboMax`,.2,`Kombo tavanı +%20`,`p6`),E2(`p8`,`Bereket`,`👑`,0,1,4,5,`pollen`,.15,`Polen +%15`,`p6`),E2(`b1`,`Arı Dili`,`🐝`,1,0,0,5,`beePollen`,.1,`Arı poleni +%10`),E2(`b2`,`Hızlı Kanatlar`,`💨`,1,-1,1,4,`beeSpeed`,.08,`Arı hızı +%8`,`b1`),E2(`b3`,`Keskin İğne`,`⚔️`,1,1,1,5,`atk`,.12,`Arı saldırısı +%12`,`b1`),E2(`b4`,`Yetenek Akışı`,`⚡`,1,-1,2,4,`ability`,.1,`Yetenek sıklığı +%10`,`b2`),E2(`b5`,`Hızlı Öğrenen`,`📘`,1,1,2,4,`beeXp`,.2,`Arı tecrübesi +%20`,`b3`),E2(`b6`,`Şanslı Kuluçka`,`🍀`,1,0,3,5,`luck`,.07,`Yumurta şansı +%7`,`b4`),E2(`b7`,`Bal Simyası`,`🍯`,1,-1,4,5,`honey`,.1,`Bal +%10`,`b6`),E2(`b8`,`Sürü Zihni`,`🧠`,1,1,4,5,`beePollen`,.2,`Arı poleni +%20`,`b6`),E2(`e1`,`Hafif Adım`,`👟`,2,0,0,5,`speed`,.04,`Hız +%4`),E2(`e2`,`Yaylı Bacak`,`🦘`,2,-1,1,3,`jump`,.06,`Zıplama +%6`,`e1`),E2(`e3`,`Dayanıklılık`,`❤️`,2,1,1,5,`hp`,.15,`Can +%15`,`e1`),E2(`e4`,`Hızlı Atılma`,`💫`,2,-1,2,3,`dashCd`,.18,`Atılma bekleme -%18`,`e2`),E2(`e5`,`Kalın Deri`,`🛡️`,2,1,2,4,`armor`,.03,`Zırh +%3`,`e3`),E2(`e6`,`Hızlı Kovan`,`🏠`,2,0,3,4,`convert`,.25,`Dönüşüm hızı +%25`,`e4`),E2(`e7`,`Avcı`,`🏹`,2,-1,4,4,`loot`,.2,`Düşman ödülü +%20`,`e6`),E2(`e8`,`Bilge`,`📜`,2,1,4,4,`xp`,.12,`Tecrübe +%12`,`e6`)],t4=[[`Hasat`,`#ffb52e`],[`Kovan`,`#b86bff`],[`Kâşif`,`#3fc0a0`]],n4=(e,t,n,r,i,a,o,s=0)=>[...Array(i)].map((i,c)=>[e+Math.cos(s+c*o)*r,t+1.2+c*a,n+Math.sin(s+c*o)*r]),r4=[{id:`sprint`,name:`Vadi Sprinti`,need:0,start:[-12,16],t:[28,36,50],rw:1,desc:`Halkalardan geçerek vadiyi turla.`,rings:[[-14,2],[-4,-14],[8,-26],[12,-6],[6,14],[8,30],[2,46],[-10,62],[-16,36],[-12,18]].map(e=>[e[0],null,e[1]])},{id:`merdiven`,name:`Petek Merdiveni`,need:4,start:[-46,-46],t:[32,45,65],rw:3,desc:`Petek platformlarda yükselerek tepeye ulaş.`,plats:n4(-52,9.5,-58,9,19,1.35,.52),rings:[]},{id:`kayak`,name:`Buz Kayağı`,need:17,start:[-60,-183],sy:46,t:[22,30,44],rw:12,desc:`Buz dağından papatyalara süzül. Planör önerilir.`,rings:[[-66,45,-170],[-82,40,-157],[-92,35,-143],[-78,29,-128],[-56,24,-117],[-36,19,-106],[-20,14,-92],[-8,10,-80]]},{id:`gokyolu`,name:`Gök Yolu`,need:23,start:[-192,178],sy:101,t:[34,46,66],rw:30,desc:`Bulutların üzerinde dönen platformlar.`,plats:n4(-222,99.5,172,12,20,1.3,.46,.35),rings:[]}];for(let e of r4)e.plats&&(e.rings=e.plats.filter((t,n)=>n%3==2||n===e.plats.length-1).map(e=>[e[0],e[1]+1.6,e[2]]));var i4=(e,t,n)=>({x:e,z:t,y:n}),a4=[i4(-38,84),i4(48,78),i4(-33,0),i4(-28,-78),i4(26,-36),i4(150,30),i4(140,-30),i4(76,-20),i4(-150,14),i4(-84,-30),i4(-126,44),i4(300,100),i4(252,134),i4(-244,-88),i4(-206,-124),i4(-112,-250),i4(-40,-204),i4(92,-226),i4(172,-210),i4(46,-300),i4(4,-296),i4(-152,206,110),i4(938,978,106),i4(1086,1010,104)],o4=[[`d_lantern`,`Petek Feneri`,500,{convert:1.05},`Dönüşüm +%5`],[`d_gnome`,`Bahçe Cücesi`,4e3,{luck:1.03},`Şans +%3`],[`d_topiary`,`Çalı Arı`,2e4,{pollen:1.04},`Polen +%4`],[`d_banner`,`Kovan Sancağı`,1e5,{atk:1.06},`Saldırı +%6`],[`d_candy`,`Dev Lolipop`,6e5,{beeSpeed:1.05},`Arı hızı +%5`],[`d_campfire`,`Kamp Ateşi`,4e6,{hp:1.1},`Can +%10`],[`d_crystal`,`Kristal Saksı`,3e7,{crit:.02},`Kritik +%2`],[`d_fountain`,`Bal Çeşmesi`,25e7,{honey:1.08},`Bal +%8`],[`d_telescope`,`Teleskop`,2e9,{xp:1.1},`Tecrübe +%10`],[`d_statue`,`Arı Heykeli`,15e9,{beePollen:1.1},`Arı poleni +%10`],[`d_rainbow`,`Mini Gökkuşağı`,1e11,{pollen:1.12},`Polen +%12`],[`d_throne`,`Bal Tahtı`,8e11,{pollen:1.15,honey:1.15},`Polen ve bal +%15`]].map(([e,t,n,r,i])=>({m:e,name:t,price:n,b:r,desc:i})),s4=[[`Klasik`,`#ffffff`],[`Çilek`,`#ff9ab0`],[`Okyanus`,`#8ad0ff`],[`Orman`,`#a4e08a`],[`Lavanta`,`#c8a8ff`],[`Gece`,`#8088b8`]],c4=[[-18,41],[-26,39.6],[-34.6,42],[-18,59],[-26,60.6],[-34.6,58.4],[-15,44],[-15,56]],l4=`honey-legends-save`,u4=1,d4=()=>({v:u4,honey:0,pollen:0,jelly:0,treats:3,lvl:1,xp:0,sp:0,skills:{},eq:{tool:0,bag:0,mask:-1,boot:-1,wing:-1,glider:-1,armor:-1},own:{tool:[0],bag:[0],mask:[],boot:[],wing:[],glider:[],armor:[]},bees:[{id:`b_basic`,lv:1,xp:0,st:0,a:1}],slots:3,eggs:[1,0,0,0,0,0],bought:[0,0,0,0,0,0],found:{b_basic:1},visited:{vadi:1},q:{act:{0:0},done:{}},achs:{},chests:{},decoOwn:[],deco:{},theme:0,prestige:0,races:{},combos:{},met:{arda:1},lm:{},lmF:{},lc:{},bty:{k:``,t:``,amt:0,v:0,n:0},mg:{t:0,n:0},codes:{},wingLv:1,tut:0,st:{pollen:0,honey:0,kills:0,bosses:0,hatched:0,golds:0,bestCombo:0,chests:0,races:0,visited:1,level:1,quests:0,fused:0,prestige:0,abilities:0,minis:0,dist:0,decors:0,time:0,found:1,spent:0,bossK:{},killK:{}},acc:{id:``,name:``,t:0},lastF:`vadi`,set:{agather:!0,gfx:``,music:.6,sfx:.8,sens:1,invY:!1,lock:!0,fps:!0,shake:!0},pos:null,dayT:.34,last:Date.now()}),f4=(e,t)=>{for(let n in e)t[n]===void 0||typeof t[n]!=typeof e[n]&&e[n]!==null?t[n]=e[n]:e[n]&&typeof e[n]==`object`&&!Array.isArray(e[n])&&f4(e[n],t[n]);return t};function p4(e){if(!e||typeof e!=`object`||!Array.isArray(e.bees))throw Error(`Geçersiz kayıt`);let t=d4();t.q.act={},f4(t,e),e.bees=e.bees.filter(e=>e&&n2[e.id]);for(let t in Cy)e.own[t]=(Array.isArray(e.own[t])?e.own[t]:[]).filter(e=>Cy[t][e]),e.own[t].includes(e.eq[t])||(e.eq[t]=e.own[t].length?Math.max(...e.own[t]):-1);for(let t of[`tool`,`bag`])e.eq[t]<0&&(e.own[t]=[0],e.eq[t]=0);for(let t of[`honey`,`pollen`,`jelly`,`treats`])(!isFinite(e[t])||e[t]<0)&&(e[t]=0);return Array.isArray(e.pos)&&!e.pos.every(isFinite)&&(e.pos=null),e.acc.id=String(e.acc.id).replace(/[^\w-]/g,``),e.acc.name=String(e.acc.name).replace(/[<>&"'`]/g,``).slice(0,16)||`Arıcı`,typeof e.lastF!=`string`&&(e.lastF=`vadi`),e}var m4=[`Balcı`,`Petekçi`,`Polenci`,`Nektarcı`,`Papatyacı`,`Vızvız`,`Kovancı`,`Çiçekçi`],h4=!1;function g4(){if(h4||!U.save||!U.started)return;let e=U.save,t=U.player;t&&!t.dead&&!U.race&&(e.pos=[t.pos.x,t.pos.y,t.pos.z,t.yaw].map(e=>Math.round(e*100)/100)),e.dayT=U.dayT,e.last=Math.max(e.last,Date.now());try{localStorage.setItem(l4,JSON.stringify(e)),U.saveOk=!0}catch{U.saveOk!==!1&&W(`toast`,`⚠️ Tarayıcı kaydı engelledi. Ayarlardan dışa aktar.`),U.saveOk=!1}}var _4=e=>{let t=5381;for(let n=0;n<e.length;n++)t=(t*33^e.charCodeAt(n))>>>0;return t.toString(36)};function v4(){g4();let e=JSON.stringify(U.save);return JSON.stringify({game:`Honey Legends Simulator`,crc:_4(e),data:e})}function y4(e){let t=JSON.parse(e);if(t.game!==`Honey Legends Simulator`||typeof t.data!=`string`)throw Error(`Bu dosya bir Honey Legends kaydı değil.`);if(_4(t.data)!==t.crc)throw Error(`Kayıt dosyası bozulmuş.`);let n=p4(JSON.parse(t.data));localStorage.setItem(l4,JSON.stringify(n)),h4=!0}var b4=[];function x4(e,t,n,r,i=`✨`){let a=b4.find(e=>e.n===r);a?a.t=Math.max(a.t,n):b4.push({k:e,m:t,t:n,T:n,n:r,ic:i}),w4()}var S4=new Set([`crit`,`armor`,`airJ`,`glide`]),C4=()=>U.save.bees.filter(e=>e.a);function w4(){let e=U.save,t={pollen:1,honey:1,cap:1,speed:1,jump:1,hp:1,atk:1,beePollen:1,beeSpeed:1,luck:1,regen:1,convert:1,ability:1,crit:.05,critMul:1,armor:0,airJ:0,range:1,goldRate:1,comboMax:1,beeXp:1,loot:1,xp:1,dashCd:1,glide:0},n=e=>{for(let n in e)S4.has(n)?t[n]+=e[n]:t[n]=(t[n]??1)*e[n]};for(let t of[`mask`,`boot`,`wing`,`glider`,`armor`])e.eq[t]>=0&&n(Cy[t][e.eq[t]].b);for(let n of e4){let r=e.skills[n.id]||0;r&&(S4.has(n.k)?t[n.k]+=n.v*r:n.k===`dashCd`?t.dashCd*=1-n.v*r:t[n.k]*=1+n.v*r)}for(let t of Object.values(e.deco))o4[t]&&n(o4[t].b);let r=C4(),i={set:new Set,el:[0,0,0],rar:[0,0,0,0,0,0,0]};for(let e of r){let t=n2[e.id];i.set.add(e.id),i.el[t.el]++,i.rar[t.r]++}U.combosOn=u2.filter(e=>e.t(i));for(let t of U.combosOn)n(t.b),e.combos[t.n]||(e.combos[t.n]=1,U.started&&W(`combo`,t));_3(`synergy`,0,Object.keys(e.combos).length,!0);for(let e of b4)n({[e.k]:e.m});let a=1+e.prestige*.6;t.pollen*=a,t.honey*=1+e.prestige*.25,U.weather&&n(U.weather.b||{}),t.airJ+=e.eq.wing>=0?Math.floor((e.wingLv-1)/3):0,Object.assign(U.stats,t,{tool:by[e.eq.tool],capacity:Math.round(xy[e.eq.bag].cap*t.cap*a),speed:9.2*t.speed*(e.eq.wing>=0?1+(e.wingLv-1)*.012:1),jump:12.6*Math.sqrt(t.jump),airJumps:t.airJ,dash:30+t.speed*6,hp:Math.round((100+e.lvl*8)*t.hp),hpRegen:.02,armor:Math.min(.75,t.armor)}),U.beeCount=e.bees.length,U.maxed=r.length}function T4(e,t,n={}){let r=U.save,i=U.stats.capacity-r.pollen,a=Math.min(e,Math.max(0,i));return i<=0?((U.fullT||0)<U.time&&(U.fullT=U.time+6,W(`full`)),0):(r.pollen+=a,r.st.pollen+=a,_3(`pollen`,t.id,a),U.night>.5&&_3(`nightpollen`,0,a),U.weather?.id===`firtina`&&_3(`weather`,`firtina`,1),a)}function E4(e,t){let n=U.save;e>0&&(n.honey+=e,n.st.honey+=e,_3(`honey`,0,e),t||W(`honey`,e))}var e3=e=>{let t=U.save;return t.honey<e?(J(`err`),W(`toast`,`Yetersiz bal! ${K(e-t.honey)} bal daha gerekli.`),!1):(t.honey-=e,t.st.spent+=e,_3(`spend`,0,e),!0)},t3=()=>U.stats.tool.pow*n3()*U.stats.pollen*U.stats.honey*2.2,n3=()=>d2.reduce((e,t)=>U.save.visited[t.id]?Math.max(e,t.val):e,1);function r3(e,t,n){U.save.eq[e]=t,w4(),W(`dress`),n||J(`click`)}var i3=()=>Math.round(2e4*5.5**(U.save.wingLv-1)),a3=()=>Math.round(150*2.18**(U.save.slots-3)*1.007**(U.save.slots-3)**2);function o3(e){let t=U.save;if(t.eggs[e]<=0)return null;if(t.bees.length>=150)return W(`toast`,`Kovan deposu dolu (150). Arı kaynaştır ya da serbest bırak.`),null;t.eggs[e]--;let n=i2[e].w.map((e,t)=>e*(t>=2?U.stats.luck**(t-1):1)),r=n.reduce((e,t)=>e+t,0),i=Math.random()*r,a=0;for(;i>n[a]&&a<6;)i-=n[a++];let o=t2.filter(e=>e.r===a),s=o.filter(e=>!t.found[e.id]);s.length&&Math.random()<.6&&(o=s);let c=o[Math.random()*o.length|0],l={id:c.id,lv:1,xp:0,st:0,a:+(C4().length<t.slots)};Math.random()<.02*U.stats.luck&&(l.h=1),t.bees.push(l);let u=!t.found[c.id];return t.found[c.id]=(t.found[c.id]||0)+1,u&&(t.st.found++,_3(`collect`,0,Object.keys(t.found).length,!0)),t.st.hatched++,_3(`hatch`,0,1),_3(`bees`,0,t.bees.length,!0),s3(),w4(),W(`hive`),p3(10+a*25),g4(),{b:l,d:c,isNew:u}}var s3=()=>{for(let e=1;e<7;e++)_3(`rarity`,e,U.save.bees.filter(t=>n2[t.id].r>=e).length,!0)};function c3(e,t=1){let n=U.save;(t=Math.min(t,n.treats))<=0?(J(`err`),W(`toast`,`Kurabiyen kalmadı. Düşman, sandık ve görevlerden kazan.`)):e.lv>=25||(n.treats-=t,_3(`feed`,0,t),l3(e,18*t*(1+n.prestige*.3)),J(`coin`))}function l3(e,t){if(e.lv>=25)return;e.xp+=t*U.stats.beeXp;let n=0;for(;e.lv<25&&e.xp>=a2(e.lv);)e.xp-=a2(e.lv),e.lv++,n=1;n&&W(`beeLevel`,e)}var u3=e=>e.st<5&&U.save.bees.filter(t=>t.id===e.id&&t.st===e.st).length>=3,d3=e=>Ty[n2[e.id].r].p*(1+(e.lv-1)*.16)*o2[e.st]*(e.h?3:1),f3=e=>Math.round(50*1.17**(e-1)+20*e);function p3(e){let t=U.save;t.xp+=e*U.stats.xp;let n=0;for(;t.xp>=f3(t.lvl);)t.xp-=f3(t.lvl),t.lvl++,t.sp++,n=1;n&&(t.st.level=Math.max(t.st.level,t.lvl),_3(`level`,0,t.lvl,!0),w4(),U.player.hp=U.stats.hp,W(`level`,t.lvl),J(`level`))}var m3=()=>1e12*50**U.save.prestige,h3=()=>Math.max(1,Math.floor(3+2*U.save.prestige+Math.log10(Math.max(1,U.save.honey/m3()))*3));function g3(){let e=U.save;if(e.honey<m3())return!1;let t=h3(),n=d4();return e.jelly+=t,e.prestige++,e.st.prestige=e.prestige,Object.assign(e,{honey:0,pollen:0,eq:{...n.eq,wing:e.eq.wing,glider:e.eq.glider},own:{...n.own,wing:e.own.wing,glider:e.own.glider},bought:n.bought}),e.eggs[3]++,_3(`prestige`,0,1),w4(),W(`dress`),W(`prestige`,t),J(`rare`),g4(),!0}function _3(e,t,n,r){let i=U.save.q.act,a=U.save.bty;a.k===e&&a.v<a.amt&&(a.t===t||a.t===`any`)&&(a.v=r?Math.max(a.v,n):a.v+n,a.v>=a.amt&&W(`btyDone`));for(let a in i){let o=S2[a];if(o.type!==e||!(o.tgt===t||o.tgt===`any`||e===`rarity`&&o.tgt===t))continue;let s=i[a];i[a]=r?Math.max(i[a],n):i[a]+n,s<o.amt&&i[a]>=o.amt&&W(`questReady`,o)}}var v3=e=>S2.find(t=>t.n===e&&!U.save.q.done[t.i]);function y3(e){let t=U.save;t.q.act[e.i]=0;let n={bees:t.bees.length,slots:t.slots,level:t.lvl,collect:Object.keys(t.found).length,synergy:Object.keys(t.combos).length,chest:0,decor:Object.keys(t.deco).length,rarity:t.bees.filter(t=>n2[t.id].r>=e.tgt).length,visit:+!!t.visited[e.tgt]};n[e.type]&&_3(e.type,e.tgt,n[e.type],!0),e.type===`chest`&&(t.q.act[e.i]=Math.min(e.amt,(e.n===`mert`&&e.amt,t.st.chests))),e.type===`prestige`&&(t.q.act[e.i]=t.prestige),e.type===`skill`&&(t.q.act[e.i]=Object.values(t.skills).reduce((e,t)=>e+t,0)),e.type===`race`&&e.tgt!==`any`&&t.races[e.tgt]&&(t.q.act[e.i]=1),J(`open`),W(`quests`)}function b3(){for(let e of b2)if(!e.shop){let t=v3(e.id);t&&U.save.q.act[t.i]===void 0&&U.save.met?.[e.id]&&y3(t)}}function x3(){let e=U.save;e.st.visited=Object.keys(e.visited).length;for(let t of T2){let n=e.achs[t.id]||0;if(n<5&&(e.st[t.stat]||0)>=t.t[n]){e.achs[t.id]=n+1;let r=t3()*(20+n*15);E4(r,!0),e.treats+=3+n*3,n>=2&&(e.jelly+=n-1),p3(40*(n+1)**2),J(`quest`),W(`ach`,{a:t,t:n+1,h:r});return}}}var S3=760/512,C3=new Float32Array(263169),w3=new Uint8Array(1052676),T3=new Uint8Array(1052676);function E3(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1],o=f_(((e-n[0])*i+(t-n[1])*a)/(i*i+a*a));return[Math.hypot(e-n[0]-i*o,t-n[1]-a*o),o]}var e6=d2.filter(e=>!e.sky),t6={x:178,z:-268,r:74,h:92,cr:17},n6=[[150,-222,7],[104,-232,6],[146,-170,5],[t6.x,t6.z,t6.cr+1,72]];function r6(e,t){let n=e+x_(e*.012,t*.012)*40,r=t+x_(e*.012+40,t*.012+9)*40,i=1-m_(.86,1.02,Math.hypot((n-5)/305,(r+75)/262)),a=p_(-9,5+x_(e*.018,t*.018)*7,i),o=m_(0,.5,x_(e*.013+70,t*.013+31))*22;a+=o*i;let s=m_(-150,-290,t)*i;a+=s*(46+46*Math.abs(x_(e*.02,t*.02+5))+10*b_(e*.05,t*.05)),a+=m_(-190,-290,e)*i*(26+26*Math.abs(x_(e*.022,t*.022)));let c=Math.hypot(e-t6.x,t-t6.z),l=t6.r*(1+.12*b_(Math.atan2(t-t6.z,e-t6.x)*2.5+9,3));if(c<l*1.15){let e=t6.h*f_(1-c/(l*1.15))**1.15*1.25+10;c<t6.cr+6&&(e=Math.min(e,p_(68,84,m_(t6.cr-4,t6.cr+6,c)))),a=Math.max(a,e)}let u=Math.hypot(e-262,t-92);u<92&&(a=p_(-7,a,Math.max(m_(66,90,u),0))),u<56&&(a=p_(5,-7,m_(44,56,u+b_(e*.08,t*.08)*3)));for(let n of e6){let r=Math.hypot(e-n.x,t-n.z),i=n.id===`buz`||n.id===`tapinak`?16:22;r<n.r+i&&(a=p_(n.y+x_(e*.05,t*.05)*(n.cave?.6:1.3)*m_(0,20,Math.hypot(e-n.field.x,t-n.field.z)-n.field.r+8),a,m_(n.r-3,n.r+i,r+b_(e*.07,t*.07)*4)))}let d=0;for(let n of p2)for(let r=0;r<n.p.length-1;r++){let[i,o]=E3(e,t,n.p[r],n.p[r+1]);i<n.w+11&&(a=p_(p_(n.p[r][2],n.p[r+1][2],o),a,m_(n.w*.75,n.w+11,i)),d=Math.max(d,1-m_(n.w*.55,n.w*.8,i+b_(e*.4,t*.4)*.7)))}let f=1e9;for(let n=0;n<m2.length-1;n++){let[r,i]=E3(e,t,m2[n],m2[n+1]),a=p_(m2[n][2],m2[n+1][2],i);f=Math.min(f,r-a+b_(e*.11,t*.11)*1.4)}f<9&&(a=Math.min(a,p_(-3.4,a,m_(-4.5,8,f))));for(let n of n6)if(!n[3]){let r=Math.hypot(e-n[0],t-n[1]);r<n[2]+3&&(a=p_(a-2.2,a,m_(n[2]-1,n[2]+2.5,r)))}return[a,d,f]}var i6=e=>new V(e),a6=i6(`#ecd9a0`),o6=i6(`#7c8792`),s6=i6(`#a9b2b6`),c6=i6(`#d9b878`),l6=i6(`#4a9a35`),u6=i6(`#93d050`),d6=i6(`#8fb8a0`),f6=i6(`#dbe8f4`),p6=i6(`#33262a`),m6=i6(`#4a4080`);function h6(){let e=new Float32Array(C3.length),t=new Float32Array(C3.length);for(let n=0,r=0;n<=512;n++)for(let i=0;i<=512;i++,r++){let a=r6(i*S3-380,n*S3-380+-50);C3[r]=a[0],e[r]=a[1],t[r]=a[2]}let n=new V,r=new V,i=e6.map(e=>[i6(e.g1),i6(e.g2)]);for(let t=0,a=0;t<=512;t++)for(let o=0;o<=512;o++,a++){let s=o*S3-380,c=t*S3-380+-50,l=C3[a],u=Math.max(0,o-1),d=Math.min(512,o+1),f=Math.max(0,t-1),p=Math.min(512,t+1),m=Math.hypot(C3[t*513+d]-C3[t*513+u],C3[p*513+o]-C3[f*513+o])/(2*S3),h=f_(.5+x_(s*.035,c*.035)*1.1+b_(s*.3,c*.3)*.12);n.copy(l6).lerp(u6,h);let g=1,_=0,v=0,y=0;e6.forEach((e,t)=>{let a=1-m_(e.r-4,e.r+24,Math.hypot(s-e.x,c-e.z)+b_(s*.06,c*.06)*7);a>0&&(r.copy(i[t][0]).lerp(i[t][1],h),n.lerp(r,a),e.id===`buz`&&(g-=a,v=Math.max(v,a)),e.id===`volkan`&&(g-=a,y=Math.max(y,a)),e.cave&&(g-=a*1.2))});let b=Math.hypot(s-t6.x,c-t6.z);if(b<100){let e=1-m_(70,100,b);y=Math.max(y,e),n.lerp(p6,e),g-=e}let x=m_(34,52,l+b_(s*.05,c*.05)*8)*(1-y);n.lerp(f6,x),v=Math.max(v,x),g-=x;let S=m_(.75,1.25,m+b_(s*.2,c*.2)*.15);r.copy(o6).lerp(s6,h),y>0&&r.lerp(i6(`#3a2c30`),y),s<-165&&c<-40&&c>-150&&Math.hypot(s+215,c+95)<42&&r.copy(m6),n.lerp(r,S),g-=S*1.4,_=S,v*=1-S*.8;let C=1-m_(1,2.3,l+b_(s*.15,c*.15)*.6);n.lerp(a6,C*(1-S*.6)),g-=C*1.5,l<-.5&&n.lerp(d6,m_(.5,5,-l)*.6);let w=e[a];w>0&&(r.copy(c6),v>.5&&r.set(`#c4d4e4`),y>.5&&r.set(`#6a5048`),n.lerp(r,w*.92*(1-C*.5)),g-=w*1.6);for(let e of e6)Math.hypot(s-e.field.x,c-e.field.z)<e.field.r+1.2&&(g*=.28);let T=a*4;r.copy(n).convertLinearToSRGB(),w3[T]=r.r*255,w3[T+1]=r.g*255,w3[T+2]=r.b*255,w3[T+3]=f_(g)*255,T3[T]=_*255,T3[T+1]=Math.max(w,C)*255,T3[T+2]=v*255,T3[T+3]=y*255}let o=new Uint16Array(C3.length);for(let e=0;e<C3.length;e++)o[e]=ud.toHalfFloat(C3[e]);let s=(e,t,n,r)=>{let i=new io(e,513,513,t,n);return i.magFilter=i.minFilter=ed,r&&(i.colorSpace=h),i.needsUpdate=!0,i};U.hTex=s(o,1028,c),U.cTex=s(w3,l,a,!0),U.mTex=s(T3,l,a),U.colData=w3;let u=new pc({roughness:.95});u.onBeforeCompile=e=>{Object.assign(e.uniforms,{cT:{value:U.cTex},mT:{value:U.mTex},dT:{value:ev.ground},nT:{value:ev.noise},uTime:tv.time,uWet:U.uWet||={value:0}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 wP,wN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
wP=(modelMatrix*vec4(position,1.)).xyz; wN=normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 wP,wN; uniform sampler2D cT,mT,dT,nT; uniform float uTime,uWet;`).replace(`#include <map_fragment>`,`vec2 tuv=(wP.xz-vec2(${(-380).toFixed(1)},${(-430).toFixed(1)}))/${760 .toFixed(1)}*${(512/513).toFixed(6)}+${(.5/513).toFixed(6)};
        vec4 cc=texture2D(cT,tuv), mm=texture2D(mT,tuv); vec3 d1=texture2D(dT,wP.xz*.16).rgb, d2=texture2D(dT,wP.xz*.037+.3).rgb;
        vec3 rkS=mix(texture2D(dT,wP.zy*.09).rgb,texture2D(dT,wP.xy*.09).rgb,smoothstep(-.25,.25,abs(wN.z)-abs(wN.x))); d1=mix(d1,rkS,mm.r); d2=mix(d2,rkS,mm.r*.8);
        float gd=(d1.r-.5)*.62+(d2.r-.5)*.8, rd=(rkS.g-.5)*1.15+(d2.g-.5)*.4, sd=(d1.b-.5)*.5+(d1.g-.5)*.3*mm.g;
        float det=mix(mix(gd,sd,mm.g),rd,mm.r); det*=mix(1.,.35,mm.b);
        diffuseColor.rgb=cc.rgb*(1.+det)*mix(1.,.72,uWet);
        float cr=smoothstep(.055,.0,abs(texture2D(nT,wP.xz*.021).r-.5))*mm.a*(1.-mm.g)*step(12.,wP.y); vec3 lav=vec3(1.,.28,.05)*cr*(1.2+.6*sin(uTime*1.3+wP.x*.2));`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(.95,.5,max(mm.b*.6,uWet*.7));`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=lav; float cau=texture2D(nT,wP.xz*.09+uTime*.02).r*texture2D(nT,wP.xz*.11-uTime*.025).g; totalEmissiveRadiance+=cc.rgb*smoothstep(.27,.42,cau)*smoothstep(0.,-1.,wP.y)*.5;`)},U.terrainMat=u,U.chunks=[];let d=new tn;for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=new xi,r=-99;for(let[i,a]of[[1,0],[2,130],[4,260]]){let o=32/i+1,s=[],c=[],l=[],d=(e,t,n)=>{let i=C3[t*513+e];r=Math.max(r,i),s.push(e*S3-380,i-n,t*S3-380+-50);let a=C3[t*513+Math.max(0,e-1)]-C3[t*513+Math.min(512,e+1)],o=C3[Math.max(0,t-1)*513+e]-C3[Math.min(512,t+1)*513+e],l=Math.hypot(a,o,2*S3);c.push(a/l,2*S3/l,o/l)};for(let n=0;n<o;n++)for(let r=0;r<o;r++)d(t*32+r*i,e*32+n*i,0);for(let e=0;e<o-1;e++)for(let t=0;t<o-1;t++){let n=e*o+t;l.push(n,n+o,n+1,n+1,n+o,n+o+1)}let f=(n,r)=>{let a=s.length/3;n.forEach(([n,r])=>d(t*32+n*i,e*32+r*i,1.2*i));for(let e=0;e<n.length-1;e++){let t=n[e][1]*o+n[e][0],i=n[e+1][1]*o+n[e+1][0];r?l.push(t,i,a+e,i,a+e+1,a+e):l.push(t,a+e,i,i,a+e,a+e+1)}};{let e=[...Array(o).keys()];f(e.map(e=>[e,0]),!0),f(e.map(e=>[e,o-1]),!1),f(e.map(e=>[0,e]),!1),f(e.map(e=>[o-1,e]),!0)}let p=new ci;p.setAttribute(`position`,new xr(s,3)),p.setAttribute(`normal`,new xr(c,3)),p.setIndex(l);let m=new va(p,u);m.receiveShadow=!0,m.castShadow=i===1,n.addLevel(m,a);let h=(t+.5)*32*S3-380,g=(e+.5)*32*S3-380+-50;p.translate(-h,0,-g),n.position.set(h,0,g)}r>-8.8&&d.add(n)}U.scene.add(d),U.terrain=d}function g6(e,t){let n=(e+380)/S3,r=(t+380- -50)/S3;if(n<0||r<0||n>=512||r>=512)return-1e4;let i=n|0,a=r|0,o=n-i,s=r-a,c=C3[a*513+i],l=C3[a*513+i+1],u=C3[(a+1)*513+i],d=C3[(a+1)*513+i+1];return o+s<=1?c+(l-c)*o+(u-c)*s:d+(u-d)*(1-o)+(l-d)*(1-s)}var _6=(e,t)=>{let n=Math.round((e+380)/S3),r=Math.round((t+380- -50)/S3);return n<0||r<0||n>512||r>512?0:T3[(r*513+n)*4+1]/255},v6=(e,t)=>Math.hypot(g6(e+1.2,t)-g6(e-1.2,t),g6(e,t+1.2)-g6(e,t-1.2))/2.4,y6=14,b6=new Map,x6=(e,t)=>e*4096+t,S6=[];function C6(e){e.rot===void 0?e.br=e.r:(e.c=Math.cos(e.rot),e.s=Math.sin(e.rot),e.br=Math.hypot(e.hx,e.hz)),S6.push(e),e.id=S6.length;for(let t=Math.floor((e.x-e.br-1)/y6);t<=Math.floor((e.x+e.br+1)/y6);t++)for(let n=Math.floor((e.z-e.br-1)/y6);n<=Math.floor((e.z+e.br+1)/y6);n++){let r=x6(t,n);(b6.get(r)||b6.set(r,[]).get(r)).push(e)}return e}var w6=(e,t)=>b6.get(x6(Math.floor(e/y6),Math.floor(t/y6)))||[],T6=(e,t,n,r,i,a)=>C6({x:e,z:t,r:n,y0:r,y1:i,...a}),E6=(e,t,n,r,i,a,o,s)=>C6({x:e,z:t,hx:n,hz:r,rot:i,y0:a,y1:o,...s}),eb=(e,t,n)=>{let r=t-e.x,i=n-e.z;return[r*e.c-i*e.s,r*e.s+i*e.c]},tb=(e,t)=>e.y2===void 0?e.y1:p_(e.y1,e.y2,f_((t+e.hz)/(2*e.hz))),nb=(e,t,n,r=0)=>{if(e.rot===void 0)return(t-e.x)**2+(n-e.z)**2<(e.r+r)**2?0:null;let[i,a]=eb(e,t,n);return Math.abs(i)<e.hx+r&&Math.abs(a)<e.hz+r?a:null};function rb(e,t,n,r=.75){let i=g6(e,t),a=null;for(let o of w6(e,t)){if(o.off)continue;let s=nb(o,e,t,o.wall?-.05:.1);if(s===null)continue;let c=tb(o,s);c<=n+r&&c>i&&(i=c,a=o)}return rb.hit=a,i}function ib(e,t,n){let r=null;for(let i of w6(e.x,e.z)){if(i.off||i.floor)continue;let a=nb(i,e.x,e.z,t);if(a===null)continue;let o=tb(i,a);if(!(e.y>=o-.72||e.y+n<i.y0)){if(r=i,i.rot===void 0){let n=e.x-i.x,r=e.z-i.z,a=Math.hypot(n,r)||.01,o=i.r+t;e.x=i.x+n/a*o,e.z=i.z+r/a*o}else{let[n,r]=eb(i,e.x,e.z),a=i.hx+t-Math.abs(n),o=i.hz+t-Math.abs(r);a<o?n+=Math.sign(n)*a:r+=Math.sign(r)*o,e.x=i.x+n*i.c+r*i.s,e.z=i.z-n*i.s+r*i.c}}}let i=f2.kristal,a=e.x-i.x,o=e.z-i.z,s=Math.hypot(a,o);if(s>30&&s<48&&e.y<32&&!(a>0&&Math.abs(o)<5.4)){let n=s<40.5?36:45.5;(s<40.5?s>n-t:s<n+t)&&(e.x=i.x+a/s*(s<40.5?n-t:n+t),e.z=i.z+o/s*(s<40.5?n-t:n+t))}return r}var ab=(e,t,n)=>{let r=f2.kristal;return Math.hypot((e-r.x)/38,(n-r.z)/38,Math.max(0,t)/25)<1};function ob(e,t,n,r){if(g6(e,n)>t-.35||r&&Math.hypot((e-f2.kristal.x)/35,(n-f2.kristal.z)/35,(t-1)/20.5)>1&&!(e>f2.kristal.x+30&&Math.abs(n-f2.kristal.z)<5&&t<10)||!r&&ab(e,t,n))return!0;for(let r of w6(e,n)){if(r.off||r.nocam)continue;let i=nb(r,e,n,.25);if(i!==null&&t>r.y0-.2&&t<tb(r,i)+.25)return!0}return!1}var sb=e=>new V(e),cb=new V,lb=new V,ub=[[0,`#0b1440`,`#2a3a78`,`#a8c0ff`,.9,.75],[.17,`#1a2560`,`#5a5090`,`#b8b8ff`,.8,.75],[.23,`#4a7ac8`,`#ffb088`,`#ffc090`,2,1.1],[.32,`#2f86e0`,`#bfe6ff`,`#fff0d0`,3.3,1.5],[.5,`#1f7ae0`,`#b8e4ff`,`#fff6e4`,3.7,1.6],[.7,`#2f86e0`,`#c8e6fa`,`#ffeac0`,3.3,1.5],[.79,`#5a5ab8`,`#ff9a6a`,`#ffa060`,2.2,1.1],[.86,`#1c2868`,`#6a4a90`,`#a0a8f0`,.8,.8],[1,`#0b1440`,`#2a3a78`,`#a8c0ff`,.9,.75]].map(e=>[e[0],sb(e[1]),sb(e[2]),sb(e[3]),e[4],e[5]]);function db(){let e={top:{value:sb(`#2f86e0`)},hor:{value:sb(`#bfe6ff`)},sun:{value:new F(0,1,0)},sunC:{value:sb(`#fff`)},star:{value:0},gal:{value:0},uTime:tv.time,nT:{value:ev.noise}},t=new va(new nc(900,40,24),new dc({side:1,depthWrite:!1,fog:!1,uniforms:e,vertexShader:`varying vec3 d; void main(){d=normalize(position); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww;}`,fragmentShader:`varying vec3 d; uniform vec3 top,hor,sun,sunC; uniform float star,gal,uTime; uniform sampler2D nT;
      float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 n=normalize(d); float h=max(n.y,0.); vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.62)); c=mix(c,hor*.85,smoothstep(0.,-.35,n.y));
        float s=max(dot(n,sun),0.); c+=sunC*(pow(s,900.)*14.+pow(s,60.)*.35+pow(s,8.)*.12)*(1.-gal)*smoothstep(-.12,.02,sun.y);
        vec3 m=-sun; float md=dot(n,m); float disc=smoothstep(.9985,.9988,md); c=mix(c,vec3(1.5,1.5,1.35)*(1.-.4*texture2D(nT,n.xy*7.).r),disc*star*(1.-gal)); c+=vec3(.5,.6,1.)*pow(max(md,0.),200.)*.3*star*(1.-gal);
        vec3 g=floor(n*150.); float r=h31(g); vec3 f=fract(n*150.)-.5; float st=step(.988,r)*smoothstep(.42,.05,length(f))*(.6+.4*sin(uTime*2.+r*900.)); c+=st*max(star,gal)*vec3(1.1,1.15,1.5)*smoothstep(-.1,.2,n.y+gal);
        vec2 q=vec2(atan(n.z,n.x)*.4,n.y*.8); float a=texture2D(nT,q*.7+uTime*.0006).r, b=texture2D(nT,q*1.3+.4).g, e=texture2D(nT,q*2.6-.2).b; float neb=smoothstep(.42,.95,a*.65+b*.35+e*.2);
        vec3 nc=mix(vec3(.45,.12,.95),vec3(1.,.3,.75),b)+vec3(.05,.5,.8)*smoothstep(.55,.8,e); vec3 gc=vec3(.018,.01,.07)+nc*neb*.85+pow(max(1.-abs(n.y-.25+.15*sin(q.x*5.)),0.),6.)*vec3(.35,.2,.7)*(.4+b*.6);
        c=mix(c,gc+st*1.3,gal); c+=nc*neb*star*.1*(1.-gal); gl_FragColor=vec4(c,1.);}`}));t.frustumCulled=!1,t.renderOrder=-10,U.scene.add(t),U.sky={u:e,dome:t};let n=new _u(0xffffff,3);n.castShadow=!0,n.shadow.bias=-4e-4,n.shadow.normalBias=.06,n.shadow.camera.near=1,n.shadow.camera.far=320,U.scene.add(n,n.target);let r=new Tl(0xcfe8ff,9083482,1.5);U.scene.add(r);let i=[0,1,2,3].map(()=>{let e=new mu(0xffd090,0,26,1.6);return U.scene.add(e),e});U.sun=n,U.hemi=r,U.pts=i,U.lamps||=[],U.scene.fog=new un(0xbfe6ff,60,420),U.cloudMat=new pc({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.28}),U.clouds=[0,1,2].map(e=>{let t=new _o(uv(`cloud_`+e),U.cloudMat,16);return t.frustumCulled=!1,t.userData.c=[...Array(16)].map(()=>({x:G(-560,560),y:G(118,175),z:G(-600,500),s:G(2.2,5.2),r:G(6.28),v:G(1.2,3.2)})),U.scene.add(t),t}),U.dayT=U.save?.dayT??.34,U.amb={cave:0,gal:0,fog:sb(`#bfe3f7`),dark:0,storm:0}}var fb=new L,pb=new se,mb=new ut,hb=new F,gb=new F,_b=new F,vb=0,yb=class e extends va{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new V(8355711):new V(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,l=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,d=new gi,f=new F,p=new F,m=new F,h=new L,g=new F(0,0,-1),_=new we,v=new F,y=new F,b=new we,x=new L,S=new Ee(a,o,{samples:u,type:c}),C=new dc({name:l.name===void 0?`unspecified`:l.name,uniforms:cc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),h.extractRotation(r.matrixWorld),f.set(0,0,1),f.applyMatrix4(h),v.subVectors(p,m),v.dot(f)>0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(p),h.extractRotation(n.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(m),y.subVectors(p,g),y.reflect(f).negate(),y.add(p),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(h),i.up.reflect(f),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),d.setFromNormalAndCoplanarPoint(f,p),d.applyMatrix4(i.matrixWorldInverse),_.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(b)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};yb.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var bb={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},hT:{value:null},nT:{value:null},noT:{value:null},sunD:{value:null},sunC:{value:null},hor:{value:null},top:{value:null},refl:{value:1},fogN:{value:0},fogF:{value:1},fogC:{value:null},lum:{value:1},rain:{value:0}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 w; void main(){vUv=textureMatrix*vec4(position,1.); vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`uniform sampler2D tDiffuse,hT,nT,noT; uniform float uTime,refl,fogN,fogF,lum,rain; uniform vec3 sunD,sunC,hor,top,fogC; varying vec4 vUv; varying vec3 w;
    void main(){ vec2 huv=(w.xz-vec2(${(-380).toFixed(1)},${(-430).toFixed(1)}))/${760 .toFixed(1)}; float inb=step(0.,huv.x)*step(huv.x,1.)*step(0.,huv.y)*step(huv.y,1.); float dep=mix(9.,-texture2D(hT,huv).r,inb);
      vec3 V=cameraPosition-w; float dist=length(V); V/=dist;
      vec2 a=texture2D(nT,w.xz*.045+uTime*vec2(.012,.02)).xy, b=texture2D(nT,w.xz*.11-uTime*vec2(.022,.013)).xy, c=texture2D(nT,w.xz*.013+uTime*.004).xy; vec2 n2=(a+b*.8+c*.7-1.25)*(1.+rain);
      vec3 N=normalize(vec3(n2.x*.55,1.,n2.y*.55)); float fr=.03+.97*pow(1.-max(dot(N,V),0.),4.2);
      vec3 R=reflect(-V,N); vec3 sky=mix(hor,top,pow(clamp(R.y,0.,1.),.6)); vec2 ruv=vUv.xy/vUv.w+N.xz*.05; vec3 rc=mix(sky,texture2D(tDiffuse,ruv).rgb,refl);
      float dd=1.-exp(-max(dep,0.)*.42); vec3 body=mix(vec3(.22,.78,.74),vec3(.02,.24,.5),dd)*lum; float al=clamp(.35+dd*.6,0.,.94);
      vec3 col=mix(body,rc,clamp(fr*1.05,0.,.85)); float sp=pow(max(dot(R,sunD),0.),260.)*3.; col+=sunC*sp*lum;
      float fn=texture2D(noT,w.xz*.12+uTime*.03).g+.4*texture2D(noT,w.xz*.31-uTime*.02).r; float fo=smoothstep(1.05,.0,dep+.5*sin(uTime*1.1+fn*7.)*.5)*smoothstep(.42,.75,fn); fo+=smoothstep(.22,.0,dep)*.7; col=mix(col,vec3(1.)*max(lum,.35),clamp(fo,0.,.9)); al=max(al,fo);
      float cap=smoothstep(.8,.92,fn)*smoothstep(3.,8.,dep)*.35; col+=cap*lum; al=mix(al,.97,fr);
      float fg=smoothstep(fogN,fogF,dist); col=mix(col,fogC,fg); gl_FragColor=vec4(col,mix(al,1.,fg)); }`};function xb(){let e=e=>{let t=new ec(2600,2600),n=e?new yb(t,{textureWidth:1024,textureHeight:576,clipBias:.02,multisample:0,shader:bb}):new va(t,new dc({...bb,uniforms:cc.clone(bb.uniforms)})),r=n.material;r.transparent=!0,r.depthWrite=!0;let i=r.uniforms;return e||(i.textureMatrix.value=new L),i.uTime=tv.time,i.hT.value=U.hTex,i.nT.value=ev.water_n,i.noT.value=ev.noise,i.sunD.value=U.sky.u.sun.value,i.sunC.value=U.sky.u.sunC.value,i.hor.value=U.sky.u.hor.value,i.top.value=U.sky.u.top.value,i.fogC.value=U.scene.fog.color,i.refl.value=+!!e,n.rotation.x=-Math.PI/2,n.position.set(0,0,-50),n.renderOrder=1,U.scene.add(n),n};U.water={hi:e(!0),lo:e(!1)},U.water.hi.getReflectionCamera(U.camera).layers.set(0);let t=(e=>new dc({transparent:!0,side:2,depthWrite:!1,uniforms:{uTime:tv.time,nT:{value:ev.noise},lum:U.uLum||={value:1},c1:{value:new V(e[0])},c2:{value:new V(e[1])}},vertexShader:`varying vec2 v; uniform float uTime; void main(){v=uv; vec3 p=position; p.z+=sin(uv.y*9.+uTime*5.)*.12+(1.-uv.y)*(1.-uv.y)*.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 v; uniform float uTime,lum; uniform vec3 c1,c2; uniform sampler2D nT; void main(){float a=texture2D(nT,vec2(v.x*1.2,v.y*.5+uTime*.55)).r,b=texture2D(nT,vec2(v.x*2.7+.3,v.y*.9+uTime*.85)).g; float f=smoothstep(.5,.78,a*.6+b*.5); vec3 c=mix(c1,c2,f+smoothstep(.16,.0,v.y)); float e=smoothstep(0.,.1,v.x+a*.06)*smoothstep(1.,.9,v.x-a*.06); gl_FragColor=vec4(c*max(lum,.3),(.72+.28*f)*e);}`}))([`#5ac0ee`,`#f4fdff`]);U.falls=[];let n=(e,n,r,i,a,o)=>{let s=new va(new ec(a,r-n,6,18),t);s.position.set(e,(n+r)/2,i),s.rotation.y=o,s.renderOrder=2,U.scene.add(s),U.falls.push({x:e,y:n,z:i,w:a})};n(25,-.6,25,-238.5,13,0);for(let[e,t,r]of[[-126,166,1.35],[-162,137.6,3.6]])n(e,60,94.8,t,5,r);n(-206.6,70,100.8,184,3.4,-1.57),n(-99,66,89.8,118.4,3,2.6);let r=new dc({uniforms:{uTime:tv.time,nT:{value:ev.noise}},vertexShader:`varying vec3 w; void main(){vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 w; uniform float uTime; uniform sampler2D nT; void main(){float a=texture2D(nT,w.xz*.05+uTime*.012).r,b=texture2D(nT,w.xz*.09-uTime*.016).g; float k=a*.6+b*.5; vec3 c=mix(vec3(.35,.03,.01),vec3(1.6,.42,.06),smoothstep(.38,.62,k)); c=mix(c,vec3(2.2,1.3,.35),smoothstep(.62,.8,k)); gl_FragColor=vec4(c,1.);}`});U.lavaMat=r;for(let[e,t,n,i]of n6){let a=new va(new Cs(n+2,32),r);a.rotation.x=-Math.PI/2,a.position.set(e,i??27.1,t),U.scene.add(a),U.lamps.push({x:e,y:(i??27)+3,z:t,c:`#ff6a1f`,a:1,i:90,p:1.4})}let i=new va(new ws(y2.r,y2.r*.8,96,24,1,!0),new dc({transparent:!0,side:2,depthWrite:!1,blending:2,uniforms:{uTime:tv.time,nT:{value:ev.noise}},vertexShader:`varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v; uniform float uTime; uniform sampler2D nT; void main(){float a=texture2D(nT,vec2(v.x*2.+v.y*1.5,v.y*2.-uTime*.5)).r; float f=smoothstep(.55,.8,a)*smoothstep(1.,.7,v.y)*smoothstep(0.,.05,v.y); gl_FragColor=vec4(vec3(.7,.9,1.)*f*.55,f);}`}));i.position.set(y2.x,g6(y2.x,y2.z)+47,y2.z),U.scene.add(i)}var Sb,Cb=[[`well`,`Dilek Kuyusu`,12,166],[`tramp`,`Zıpzıp Mantarı`,-236,38],[`spring`,`Bal Kaplıcası`,28,-154],[`titan`,`Titan Çiçeği`,140,134],[`dock`,`Vadi Balon İskelesi`,-44,100],[`tramp`,`Tepe Zıpzıpı`,92,-98],[`rune`,`Fısıldayan Taşlar`,-188,70],[`titan`,`Orman Titanı`,-108,-114],[`dock`,`Doğu Balon İskelesi`,164,94],[`well`,`Yayla Kuyusu`,220,-98],[`tramp`,`Kıyı Zıpzıpı`,260,-42],[`spring`,`Dağ Kaplıcası`,180,-106],[`titan`,`Güneş Titanı`,228,-10],[`dock`,`Burun Balon İskelesi`,276,-162],[`rune`,`Kar Taşları`,-252,-186],[`dock`,`Batı Balon İskelesi`,-252,-2],[`spring`,`Buz Kaplıcası`,-220,-226],[`rune`,`Kayıp Çember`,244,-194]],wb={well:[`⛲`,`Bal at, dilek tut!`],tramp:[`🍄`,`Üstüne çık, göğe fırla!`],spring:[`♨️`,`Gir, dinlen, güçlen.`],titan:[`🌺`,`Dokun, polen yağsın!`],rune:[`🗿`,`Taşların sırasını tekrarla.`],dock:[`🎈`,`Balonla manzara turu.`]},Tb=new Map,Eb=84,e8=v_(1234),t8=new L,n8=new se,r8=new ut,i8=new F,a8=new F,o8=/^(bush|fern|reed|lily|fence|shroom_mini|stone_lamp|bench|barrel|crate|sign|rock_|crystal_|stalag|pk_|d_|bush)/,s8=/^(tree_|bush|fern|reed|sunflower_big|daisy_big)/;function c8(e,t,n,r,i=0,a=1,o=0){let s=`${e}|${Math.floor(t/Eb)}|${Math.floor(r/Eb)}`;(Tb.get(s)||Tb.set(s,[]).get(s)).push([t,n,r,i,a,o])}var l8=(e,t,n,r=0,i=1,a=0)=>{let o=g6(t,n)+a;return c8(e,t,o,n,r,i),o},u8=(e,t,n,r,i,a,o)=>(U.lamps||=[]).push({x:e,y:t,z:n,c:r,a:i,i:a,p:o}),d8={tree_oak:[.6,8],tree_round:[.5,7],tree_birch:[.4,7],tree_pine:[.5,7],tree_snow:[.5,8],tree_sakura:[.6,7],tree_sakura2:[.6,7],shroom_red:[.7,6],shroom_purple:[.8,8],shroom_teal:[.5,4.5],tree_burnt:[.55,5],tree_cloud:[.45,6],tree_galaxy:[.5,6],tree_ancient:[1.2,9],sunflower_big:[.25,5],daisy_big:[.2,3],rock_a:[1.1,1.5],rock_b:[.9,1.2],rock_snow:[1.2,1.5],rock_lava:[1.2,1.5],rock_moss:[1.3,1.6],crystal_p:[.9,3],crystal_b:[.9,3],crystal_ice:[.9,3],stalag:[.8,3.4],vent:[1.6,1.4],snowman:[.8,3],igloo:[2.5,2.6],house_shroom:[2.4,6],stone_lamp:[.45,2],lamp:[.2,3.5],barrel:[.6,1.2],column:[.85,6],column_b:[.85,2.8],bee_statue:[1.3,4],well:[1.4,3.4],windmill:[2.6,10]},f8=(e,t,n,r,i)=>{let a=d8[e];a&&T6(t,r,a[0]*i,n-1,n+a[1]*i,{nocam:a[0]<.7,wall:1})},p8=[],m8=(e,t,n)=>{for(let r of p8)if((r[0]-e)**2+(r[1]-t)**2<(r[2]+n)**2)return!1;return!0},h8=(e,t,n)=>p8.push([e,t,n]);function g8(e,t,n,{gap:r=2.4,smin:i=.8,smax:a=1.3,slope:o=.7,ymin:s=1.4,ymax:c=99,path:l=.12,tilt:u=0}={}){let d=0;for(let f=0;f<t*7&&d<t;f++){let[t,f]=n(),p=g6(t,f);if(p<s||p>c||v6(t,f)>o||_6(t,f)>l||d2.some(e=>!e.sky&&Math.hypot(t-e.field.x,f-e.field.z)<e.field.r+2.2)||n6.some(e=>Math.hypot(t-e[0],f-e[1])<e[2]+3))continue;let m=e[e8()*e.length|0],h=i+e8()*(a-i),g=r*h;m8(t,f,g)&&(h8(t,f,g),c8(m,t,p-.12-v6(t,f)*(d8[m]?.[0]||.3),f,e8()*6.28,h,u),f8(m,t,p,f,h),d++)}}var _8=(e,t,n)=>()=>{let r=e8()*6.283,i=Math.sqrt(t*t+e8()*(n*n-t*t));return[e.x+Math.cos(r)*i,e.z+Math.sin(r)*i]};function v8(e){let[t,n,r]=e.a.length===3&&e.m!==`bridge`&&e.m!==`bridge_red`?e.a:[e.a[0],e.a[2],e.a[1]],[i,a,o]=e.b.length===3&&e.m!==`bridge`&&e.m!==`bridge_red`?e.b:[e.b[0],e.b[2],e.b[1]],s=i-t,c=o-r,l=Math.hypot(s,c),u=Math.max(1,Math.round(l/4)),d=Math.atan2(s,c),f=l/u;-Math.atan2(a-n,l);let p=e.m===`bridge_red`?2.4:.6;for(let i=0;i<u;i++){let o=i/u,l=(i+1)/u,m=e=>n+(a-n)*e+Math.sin(e*Math.PI)*p,h=m(o),g=m(l),_=t+s*(o+l)/2,v=r+c*(o+l)/2;c8(e.m,_,(h+g)/2,v,d,f/4>1?[1,1,f/4+.02]:1,-Math.atan2(g-h,f)),E6(_,v,2.55,f/2+.12,d,Math.min(h,g)-.6,h,{y2:g,floor:1,nocam:1})}h8((t+i)/2,(r+o)/2,l/2)}function y8(){let e=f2.vadi;U.hivePos={x:-27,z:50,ry:Math.PI/2};let t=g6(-27,50)+.02;U.hivePos.y=t,T6(-26.5,50,7.1,t-1,t+.42,{floor:1}),E6(-29.6,50,5.6,.6,Math.PI/2,t,t+10),h8(-27,50,10),c8(`honey_pad`,-21.6,t+.42,50,0),T6(-21.6,50,2.1,t,t+.72,{floor:1}),U.padPos={x:-21.6,y:t+.7,z:50};let n=(e,t,n,r,i)=>{let a=l8(e,t,n,r);E6(t,n,2.7,1.9,r,a,a+4.5,{nocam:0}),h8(t,n,4.5),(U.spots||=[]).push({x:t+Math.sin(r)*3.6,y:a,z:n+Math.cos(r)*3.6,r:3.6,id:i,shop:1}),u8(t+Math.sin(r)*2.4,a+3,n+Math.cos(r)*2.4,`#ffd090`,0,30)};n(`shop_tool`,19,41,-Math.PI/2,`arac`),n(`shop_bag`,19,50,-Math.PI/2,`canta`),n(`shop_egg`,19,59,-Math.PI/2,`yumurta`),n(`shop_deco`,10,72,Math.PI,`dekor`);let r=(e,t,n,r)=>{let i=l8(e,t,n,r,1,-.1);E6(t,n,3.1,2.6,r,i-1,i+5.4),E6(t,n,3.2,1.2,r,i+5,i+6.6),h8(t,n,5.5),u8(t+Math.sin(r)*4,i+2.5,n+Math.cos(r)*4,`#ffd48a`,0,35)};r(`house_a`,34,47,-1.75),r(`house_b`,33,63,-2.1),r(`house_c`,-14,78,2.7),r(`house_a`,-40,71,2.1),r(`house_c`,-42,34,1.5);{let e=l8(`windmill`,-26,6,.6);f8(`windmill`,-26,e,6,1),h8(-26,6,5);let t=dv(`windmill_blades`);t.position.set(-26+Math.sin(.6)*2.9,e+7.6,6+Math.cos(.6)*2.9),t.rotation.y=.6,U.scene.add(t),U.blades=t}f8(`well`,-8,l8(`well`,-8,38,.4),38,1),h8(-8,38,2.5);for(let[e,t,n]of[[-5,28,.9],[5,44,-1.5],[-6,58,1.4],[6,67,-2.2]])l8(`bench`,e,t,n),h8(e,t,1.8);for(let[e,t]of[[4,20],[-4.5,46],[4.5,57],[3,-6],[-20,31],[-44,24],[32,36],[45,28],[70,19],[-70,18],[5,-24]]){let n=l8(`lamp`,e,t,e8()*6);f8(`lamp`,e,n,t,1),u8(e,n+3.2,t,`#ffc870`,0,50),h8(e,t,1)}for(let[e,t,n]of[[14,46,`barrel`],[15,47.4,`barrel`],[22,45,`crate`],[16,63,`crate`],[22,55,`barrel`],[-20,40,`barrel`],[-21.5,39.6,`crate`]]){let r=l8(n,e,t,e8()*6);T6(e,t,.65,r-1,r+1.15),h8(e,t,1)}let i=(e,t,n)=>{let r=Math.round(2*Math.PI*t/3.15);for(let i=0;i<r;i++){let a=(i+.5)/r*6.283;if(n.some(e=>Math.abs((a-e+9.425)%6.283-3.1416)<.32))continue;let o=e.x+Math.cos(a)*t,s=e.z+Math.sin(a)*t,c=g6(o,s);c8(`fence`,o,c,s,Math.PI/2-a),E6(o,s,1.55,.14,Math.PI/2-a,c-1,c+1.05,{nocam:1})}};i(e.field,e.field.r+1.8,[2.4,3.4,.9,5.2]),i(f2.papatya.field,25.5,[1.6,4.7,.1,3.1,5.5]),i(f2.aycicek.field,26.5,[2.8,1,4.6]);for(let[e,t,n]of[[5,12,2.4],[-5,22,-2.2],[36,27,.4],[-48,20,3.5],[6,-22,3.1],[30,-84,2.6],[-20,-88,3.9],[120,34,.7],[-136,-14,3.8]])l8(`sign`,e,t,n),h8(e,t,1.2);c8(`balloon`,-44,34,92,.4,1.1),c8(`balloon`,74,40,-38,2,1.2),c8(`balloon`,-60,44,-60,1,.9),h2.forEach(v8);for(let[e,t,n]of[[-140,-18,1],[-134,34,.9],[-86,-26,1.1],[-94,36,.85]]){let r=l8(`house_shroom`,e,t,Math.atan2(-112-e,2-t),n);f8(`house_shroom`,e,r,t,n),h8(e,t,4.4),u8(e,r+3,t,`#ffb0a0`,0,40)}r(`house_b`,92,40,-2.6+Math.PI);{let e=l8(`windmill`,140,-14,-1.2);f8(`windmill`,140,e,-14,1),h8(140,-14,5);let t=dv(`windmill_blades`);t.position.set(140-Math.sin(1.2)*2.9,e+7.6,-14+Math.cos(1.2)*2.9),t.rotation.y=-1.2,U.scene.add(t),U.blades2=t}{let e=l8(`pagoda`,272,62,.2);E6(272,62,3.7,3.7,.2,e-1,e+.62,{floor:1}),E6(272,62,2.75,2.75,.2,e,e+12),h8(272,62,7),u8(272,e+3,67,`#ffb070`,0,60);let t=(e,t,n)=>{let r=l8(`torii`,e,t,n);for(let i of[-3,3])T6(e+Math.cos(n)*i,t-Math.sin(n)*i,.5,r-1,r+7);h8(e,t,4)};t(228,80,1.1),t(244,88,1.2);for(let[e,t]of[[232,74],[226,87],[250,82],[246,96],[266,72],[280,72],[292,96],[262,126]]){let n=l8(`stone_lamp`,e,t);f8(`stone_lamp`,e,n,t,1),u8(e,n+1.6,t,`#ffc070`,0,34),h8(e,t,1.2)}}for(let[e,t,n]of[[-104,-232,1.2],[-46,-236,-1.3],[-92,-258,.5]])f8(`igloo`,e,l8(`igloo`,e,t,n),t,1),h8(e,t,4);for(let[e,t]of[[-60,-192],[-50,-214],[-100,-214]])f8(`snowman`,e,l8(`snowman`,e,t,e8()*6),t,1),h8(e,t,1.6);{let e=f2.kristal;c8(`cave_dome`,e.x,e.y-.6,e.z,0);for(let t=0;t<26;t++){let n=t*.2417*6.283+.35,r=27+t%3*3.2,i=e.x+Math.cos(n)*r,a=e.z+Math.sin(n)*r;if(i>e.x+18&&Math.abs(a-e.z)<7)continue;let o=[`crystal_p`,`crystal_b`,`stalag`][t%3],s=.8+e8()*.8,c=g6(i,a);c8(o,i,c,a,e8()*6,s),f8(o,i,c,a,s),t%3<2&&u8(i,c+3,a,t%3?`#7fd8ff`:`#b86bff`,1,60)}for(let t=0;t<16;t++){let t=e8()*6.28,n=23+e8()*10;l8(`shroom_mini`,e.x+Math.cos(t)*n,e.z+Math.sin(t)*n,t,1.2+e8())}}for(let[e,t]of[[104,-178],[148,-210],[98,-216],[140,-240],[164,-204],[120,-172]]){let n=l8(`vent`,e,t,e8()*6,1.1);f8(`vent`,e,n,t,1.1),u8(e,n+2.5,t,`#ff7a2a`,1,50),(U.vents||=[]).push([e,n+1.6,t]),h8(e,t,2.6)}{f2.tapinak;let e=l8(`temple`,25,-322,0,1,-.2);for(let t=0;t<5;t++){let n=10-1.7*t;E6(25,-322,n,n,0,e-1,e+1.95*(t+1)+.15)}E6(25,-314.85,2.3,4,0,e-1,e+10.1,{y2:e+.1}),E6(25,-322.4,2.6,2.6,0,e+9,e+15),u8(25,e+13,-314,`#7affd0`,1,90),h8(25,-322,13),c8(`rock_arch`,25,-1,-243,0,1);for(let e of[-1,1])T6(25+e*11.6,-243,5.8,-5,26,{wall:1}),T6(25+e*11,-249,6,-5,30,{wall:1});for(let[e,t,n]of[[14,-276,`column`],[36,-276,`column`],[8,-288,`column_b`],[42,-288,`column`],[10,-302,`column`],[41,-302,`column_b`]]){let r=l8(n,e,t,e8()*6);f8(n,e,r,t,1),h8(e,t,2),u8(e,r+5,t,`#7affd0`,1,30)}for(let e of[14,36])f8(`bee_statue`,e,l8(`bee_statue`,e,-309,0),-309,1),h8(e,-309,2.4)}for(let e of g2)c8((e.g?`gisl_`:`isl_`)+e.s,e.x,e.y,e.z,e8()*6),T6(e.x,e.z,_2[e.s]*.97,e.y-(e.s===`l`?9:4),e.y,{floor:0,isl:1});v2.forEach(v8);let a=(e,t,n,r,i=1,a)=>{let o=t.x+Math.cos(n)*r,s=t.z+Math.sin(n)*r;c8(e,o,t.y-.05,s,a??e8()*6,i),f8(e,o,t.y,s,i)},o=(e,t)=>v2.some(n=>[n.a,n.b].some(n=>{let r=e.x+Math.cos(t)*_2[e.s],i=e.z+Math.sin(t)*_2[e.s];return Math.hypot(n[0]-r,n[2]-i)<5.5}));for(let e of g2){let t=_2[e.s],n={l:15,m:6,s:2}[e.s],r=e.g?[`tree_galaxy`,`crystal_p`,`crystal_b`,`tree_galaxy`]:[`tree_cloud`,`tree_birch`,`tree_cloud`,`rock_b`,`tree_round`];for(let i=0;i<n;i++){let s=i/n*6.283+.2;o(e,s)||a(r[i%r.length],e,s,t*(e.s===`l`?.87:.78),.7+e8()*.45)}for(let r=0;r<n*3.2;r++){let n=e8()*6.283;o(e,n)||a(e.g?`shroom_mini`:[`bush_fl`,`fern`,`bush`,`fern`][r%4],e,n,t*(e.s===`l`?.8+e8()*.13:.55+e8()*.35),.55+e8()*.5)}}let s=f2.galaksi;c8(`planet`,s.x-130,150,s.z-170,.4,3.4),c8(`planet`,s.x+210,120,s.z+60,2,2),c8(`moonlet`,s.x+60,142,s.z+110,0,3),c8(`moonlet`,s.x-100,84,s.z+70,1,2.2),c8(`moonlet`,s.x+30,74,s.z-60,1,1.6);for(let e of[g2[8],g2[9]])for(let t=0;t<5;t++)u8(e.x+Math.cos(t*1.25)*20,e.y+4,e.z+Math.sin(t*1.25)*20,t%2?`#8affea`:`#d08aff`,1,60);let c=(e,t,n,r,i)=>{c8(`portal`,e,t,n,r),(U.spots||=[]).push({x:e,y:t,z:n,r:3.6,id:i,portal:1}),u8(e,t+4,n,`#a86bff`,1,60)};c(-152,110,214,Math.PI,`portal_galaksi`),c(1e3,100,1062.5,Math.PI,`portal_gok`);for(let e of d2)if(e.boss){let[t,n]=e.altar,r=e.sky?104:g6(t,n);c8(`altar`,t,r,n,0,1.2),T6(t,n,2.5,r-1,r+.5,{floor:1}),T6(t,n,.7,r,r+2.4),h8(t,n,7),u8(t,r+3,n,`#ff4a6a`,1,50),(U.spots||=[]).push({x:t,y:r,z:n,r:4.5,id:`boss_`+e.boss,boss:e.boss,zone:e.id})}for(let e of r4){let[t,n]=e.start,r=e.sy??g6(t,n);e.sy=r,c8(`flag`,t+1.6,r,n,0),c8(`honey_pad`,t,r-.1,n,0,.8),T6(t,n,1.7,r-1,r+.15,{floor:1}),h8(t,n,3),U.spots.push({x:t,y:r,z:n,r:3,id:`race_`+e.id,race:e}),e.plats?.forEach(e=>{c8(`pk_plat`,e[0],e[1],e[2],e8()*3),T6(e[0],e[2],1.85,e[1]-.7,e[1],{nocam:1})})}for(let e of b2)h8(e.x,e.z,2.2);for(let e of a4)h8(e.x,e.z,1.6);U.placePos=Cb.map(([e,,t,n])=>{let r=null,i=1e9;for(let e=0;e<30;e+=3)for(let a=0;a<6.28;a+=e?3/e:7){let o=t+Math.cos(a)*e,s=n+Math.sin(a)*e,c=g6(o,s);if(c<1.5||_6(o,s)>.1||!m8(o,s,7)||d2.some(e=>!e.sky&&Math.hypot(o-e.x,s-e.z)<e.r+9))continue;let l=e*.02;for(let e=0;e<8;e++)l=Math.max(l,Math.abs(g6(o+Math.cos(e*.785)*5,s+Math.sin(e*.785)*5)-c));l<i&&(i=l,r=[o,c,s])}if(!r)throw Error(`kesif yeri sigmadi: `+e+t+`,`+n);let[a,o,s]=r,c=o+Math.min(.5,i*.3);if(c8(`lm_`+e,a,c,s,0),h8(a,s,e===`rune`?9:7.5),r[1]=c,function(e,t,n){let r=Math.ceil(n/S3)+1,i=Math.round((e+380)/S3),a=Math.round((t+380- -50)/S3);for(let o=a-r;o<=a+r;o++)for(let a=i-r;a<=i+r;a++)a>=0&&o>=0&&a<=512&&o<=512&&Math.hypot(a*1.484375-380-e,o*1.484375-380+-50-t)<n+.7&&(w3[(o*513+a)*4+3]=0);U.cTex&&(U.cTex.needsUpdate=!0)}(a,s,{spring:4.4,well:3,rune:6.4,dock:3.6,titan:2.4,tramp:3}[e]),e===`well`&&T6(a,s,1.95,c-1,c+4.5,{nocam:1}),e===`titan`&&T6(a,s,.8,c-1,c+5,{nocam:1}),e===`rune`){T6(a,s,.95,c-1,c+2.4,{nocam:1});for(let e=0;e<8;e++)T6(a+Math.cos(e*.785+.39)*6.2,s-Math.sin(e*.785+.39)*6.2,.6,c-1,c+4,{nocam:1})}e===`dock`&&T6(a,s,3,c-1.5,c+.52,{floor:1}),e===`spring`&&T6(a,s-3.2,1.3,c-1,c+2.5,{nocam:1});for(let e=0;e<9;e++){let t=e/9*6.283+e8(),n=8+e8()*3.4,r=a+Math.cos(t)*n,i=s+Math.sin(t)*n;g6(r,i)<1.2||_6(r,i)>.1||v6(r,i)>.8||!m8(r,i,.9)||(l8([`bush_fl`,`daisy_big`,`bush_fl`,`stone_lamp`,`daisy_big`,`tree_sakura`,`bush_fl`,`shroom_teal`,`daisy_big`][e],r,i,t,.75+e8()*.4,-.1),h8(r,i,1.4))}return u8(a,c+3,s,{well:`#7ae0ff`,tramp:`#ff9ac0`,spring:`#ffc060`,titan:`#ff9ad8`,rune:`#7affd0`,dock:`#ffd890`}[e],0,26),r});let l=d2.reduce((e,t)=>(e[t.id]=t,e),{});g8([`tree_oak`,`tree_round`,`tree_oak`,`tree_birch`],34,_8(e,26,64),{gap:3}),g8([`bush`,`bush_fl`,`rock_b`,`bush_fl`,`fern`],70,_8(e,12,62),{gap:1.2,smin:.6,smax:1.1}),g8([`tree_oak`,`tree_birch`,`daisy_big`,`daisy_big`,`daisy_big`],50,_8(l.papatya,28,52),{gap:1.9}),g8([`bush_fl`,`daisy_big`,`fern`,`rock_b`],60,_8(l.papatya,26,52),{gap:1,smin:.5,smax:1}),g8([`sunflower_big`],110,_8(l.aycicek,28,56),{gap:1.1,smin:.7,smax:1.25}),g8([`tree_round`,`rock_b`,`bush`,`tree_birch`],36,_8(l.aycicek,28,60),{gap:2}),g8([`shroom_purple`,`shroom_red`,`shroom_teal`,`shroom_red`],62,_8(l.mantar,26,58),{gap:2.7,smin:.7,smax:1.7}),g8([`shroom_mini`,`fern`,`shroom_mini`,`rock_moss`,`fern`],120,_8(l.mantar,25,58),{gap:.9,smin:.6,smax:1.5}),g8([`tree_sakura`,`tree_sakura2`],34,_8(l.sakura,25,45),{gap:3,smin:.8,smax:1.25}),g8([`bush_fl`,`rock_a`,`fern`,`bush`],46,_8(l.sakura,24,46),{gap:1.1,smin:.5,smax:1}),g8([`tree_snow`,`tree_snow`,`crystal_ice`,`rock_snow`],70,_8(l.buz,26,66),{gap:2.4,slope:1.1}),g8([`bush_snow`,`crystal_ice`,`rock_snow`],60,_8(l.buz,25,60),{gap:1.2,smin:.4,smax:.9,slope:1}),g8([`tree_burnt`,`rock_lava`,`tree_burnt`,`rock_lava`],64,_8(l.volkan,25,62),{gap:2.4,slope:1}),g8([`bush_ember`,`rock_lava`],80,_8(l.volkan,24,60),{gap:1.1,smin:.5,smax:1.2,slope:1}),g8([`rock_lava`],40,_8(t6,26,88),{gap:3,smin:1,smax:2.6,slope:3}),g8([`tree_ancient`,`tree_ancient`,`rock_moss`],26,_8(l.tapinak,19,40),{gap:3.6,slope:1.2,smin:.7,smax:1.1}),g8([`fern`,`bush`,`rock_moss`,`fern`,`shroom_mini`],90,_8(l.tapinak,18,38),{gap:1,smin:.6,smax:1.3,slope:1});let u=()=>[(e8()-.5)*660+0,(e8()-.5)*620-60];g8([`tree_oak`,`tree_round`,`tree_birch`,`tree_oak`],330,()=>{for(let e=0;e<9;e++){let e=u();if(x_(e[0]*.02+9,e[1]*.02)>0&&e[1]>-165)return e}return u()},{gap:2.7,ymax:30,smin:.8,smax:1.5,slope:.8}),g8([`tree_pine`],260,()=>{let e=u();return e[1]=-60-e8()*260,e},{gap:2.4,ymin:9,ymax:52,slope:1.2,smin:.8,smax:1.5}),g8([`tree_snow`,`rock_snow`],170,()=>{let e=u();return e[1]=-160-e8()*180,e},{gap:2.6,ymin:44,slope:1.5,smin:.8,smax:1.5}),g8([`bush`,`bush_fl`,`fern`,`rock_a`,`rock_b`,`daisy_big`,`fern`],620,u,{gap:1.1,ymax:34,smin:.5,smax:1.25}),g8([`rock_a`,`rock_a`,`rock_snow`],200,u,{gap:2.4,smin:1,smax:3,slope:2.4}),g8([`reed`],210,u,{gap:.7,ymin:-.8,ymax:.7,slope:1,smin:.8,smax:1.4}),g8([`rock_a`,`rock_b`],80,u,{gap:1.6,ymin:-1.2,ymax:1.4,slope:1.2,smin:.5,smax:1.2});for(let e=0,t=0;e<80&&t<4e3;t++){let[t,n]=u(),r=g6(t,n);r<-.7&&r>-2.6&&m8(t,n,1.2)&&(c8(`lily`,t,.04,n,e8()*6,.7+e8()*.6),h8(t,n,1.2),e++)}(function(){let e=v_(4242),t=[],n=(e,n,r)=>t.every(t=>Math.hypot(t[0]-e,t[2]-n)>r)&&!U.placePos.some(t=>Math.hypot(t[0]-e,t[2]-n)<16)&&!(U.spots||[]).some(t=>Math.hypot(t.x-e,t.z-n)<12);for(let r=0;r<6e4&&t.length<40;r++){let i=(e()-.5)*630+10,a=(e()-.5)*570-50,o=g6(i,a);o<1.4||o>62||v6(i,a)>.6||!m8(i,a,1.6)||n6.some(e=>Math.hypot(i-e[0],a-e[1])<e[2]+6)||d2.some(e=>!e.sky&&Math.hypot(i-e.x,a-e.z)<(e.secret||e.cave?e.r+8:e.need?e.r+3:0)||Math.hypot(i-e.field.x,a-e.field.z)<e.field.r+5)||!n(i,a,r<3e4?34:24)||(t.push([i,o,a]),h8(i,a,1.6))}U.combPos=t})(),function(){U.batches=[];let e=0;for(let[t,n]of Tb){let r=t.split(`|`)[0],i=uv(r),a=E0[r+`_lod`]?.geometry,o=o8.test(r),s=s8.test(r)?iv:rv;e+=n.length;let c=e=>{let t=new _o(e,s,n.length);return n.forEach((e,n)=>{let r=e[4];t8.compose(a8.set(e[0],e[1],e[2]),n8.setFromEuler(r8.set(e[5],e[3],0,`YXZ`)),Array.isArray(r)?i8.set(...r):i8.setScalar(r)),t.setMatrixAt(n,t8)}),t.castShadow=!0,t.receiveShadow=!0,t.computeBoundingSphere(),o&&t.layers.set(1),t.matrixAutoUpdate=!1,U.scene.add(t),t},l=c(i),u=a?c(a):null,d=/cave|planet|moonlet|isl_|temple|rock_arch|balloon|hive_base|lm_/.test(r),f=l.boundingSphere;u&&(u.castShadow=!1),/^(fern|lily|reed|shroom_mini)/.test(r)&&(l.castShadow=!1),U.batches.push({a:l,b:u,c:f.center,r:f.radius,near:d?1e9:o?60:85,far:d?1e9:o?150:480})}Tb.clear(),U.instCount=e}()}var b8=0,x8=2600,S8=new Float32Array(x8*3),C8=new Float32Array(x8*4),w8=new Float32Array(x8*2),T8=[],E8=0,ex;new V;var tx={},nx=e=>tx[e]||=new V(e),rx={dot:0,star:1,petal:2,streak:3,ring:4},ix=[],ax=[],ox=[];function sx(){for(let e=0;e<x8;e++)T8.push({l:0});let e=new ci;e.setAttribute(`position`,new vr(S8,3).setUsage(35048)),e.setAttribute(`col`,new vr(C8,4).setUsage(35048)),e.setAttribute(`siz`,new vr(w8,2).setUsage(35048)),ex=new gs(e,new dc({transparent:!0,depthWrite:!1,uniforms:{sc:U.ptScale={value:500},uTime:tv.time},vertexShader:`attribute vec4 col; attribute vec2 siz; uniform float sc; varying vec4 c; varying float t; void main(){c=col; t=siz.y; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=min(siz.x*sc/max(-p.z,.2),180.); gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec4 c; varying float t; uniform float uTime; void main(){vec2 p=gl_PointCoord*2.-1.; float r=length(p),a; if(t<.5) a=smoothstep(1.,.1,r); else if(t<1.5){float s=.06/(abs(p.x*p.y)+.05)*(1.-r); a=clamp(s,0.,1.);} else if(t<2.5){a=step(length(p*vec2(1.,1.9)+vec2(0.,p.x*.7)),.9);} else if(t<3.5) a=smoothstep(.16,.0,abs(p.x))*smoothstep(1.,.2,abs(p.y)); else a=smoothstep(.16,.0,abs(r-.8)); if(a*c.a<.01) discard; gl_FragColor=vec4(c.rgb,a*c.a);

}`})),ex.frustumCulled=!1,ex.renderOrder=5,ex.layers.set(1),U.scene.add(ex);let t=new tc(.82,1,48).rotateX(-Math.PI/2);for(let e=0;e<24;e++){let e=new va(t,new ea({transparent:!0,depthWrite:!1,side:2,toneMapped:!1}));e.visible=!1,e.renderOrder=4,e.layers.set(1),U.scene.add(e),ix.push({m:e,l:0})}for(let e=0;e<14;e++){let e=new ci;e.setAttribute(`position`,new vr(new Float32Array(108),3));let t=[];for(let e=0;e<8;e++)for(let n of[0,2]){let r=e*4+n;t.push(r,r+1,r+4,r+1,r+5,r+4)}e.setIndex(t);let n=new va(e,new ea({transparent:!0,depthWrite:!1,side:2,toneMapped:!1,blending:2}));n.frustumCulled=!1,n.visible=!1,n.layers.set(1),U.scene.add(n),ax.push({m:n,l:0})}let n=new Cs(1,40).rotateX(-Math.PI/2);for(let e=0;e<16;e++){let e=new va(n,new dc({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{k:{value:0},c:{value:new V(`#ff3a2e`)}},vertexShader:`varying vec2 p; void main(){p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; uniform float k; uniform vec3 c; void main(){float r=length(p); float a=.18+.42*step(r,k)+.55*smoothstep(.9,.97,r); gl_FragColor=vec4(c*1.3,a*.75);}`}));e.visible=!1,e.renderOrder=3,e.layers.set(1),U.scene.add(e),ox.push({m:e,l:0})}}function cx(e,t,n,r={}){let i=T8[E8],a=E8;E8=(E8+1)%x8;let o=r.sp??1;i.x=e,i.y=t,i.z=n,i.vx=(r.vx||0)+G(-o,o),i.vy=(r.vy||0)+G(-o,o)*(r.fy??1),i.vz=(r.vz||0)+G(-o,o),i.l=i.m=(r.life??.8)*G(.7,1.2),i.g=r.g??0,i.s=(r.size??.3)*G(.7,1.25),i.dr=r.drag??1.5,i.a=r.a??1,i.tw=r.tw||0,i.gr=r.grow||0,i.home=r.home;let s=nx(Array.isArray(r.c)?__(r.c):r.c||`#ffe14a`),c=r.b??1.3;C8[a*4]=s.r*c,C8[a*4+1]=s.g*c,C8[a*4+2]=s.b*c,w8[a*2+1]=rx[r.t||`dot`]}var lx=(e,t,n,r,i)=>{r=Math.ceil(r*(U.gfx?.parts??1));for(let a=0;a<r;a++)cx(e,t,n,i)};function ux(e,t,n,r,i,a=.5,o=1.4){let s=ix.find(e=>e.l<=0)||ix[0];s.l=s.t=a,s.r=r,s.m.position.set(e,t+.15,n),s.m.material.color.copy(nx(i)).multiplyScalar(o),s.m.visible=!0}function dx(e,t,n=`#fff04a`,r=.16,i=.28){let a=ax.find(e=>e.l<=0)||ax[0],o=a.m.geometry.attributes.position;for(let n=0;n<9;n++){let i=n/8,a=n&&n<8?.55:0,s=e.x+(t.x-e.x)*i+G(-a,a),c=e.y+(t.y-e.y)*i+G(-a,a),l=e.z+(t.z-e.z)*i+G(-a,a);o.setXYZ(n*4,s-r,c,l),o.setXYZ(n*4+1,s+r,c,l),o.setXYZ(n*4+2,s,c-r,l),o.setXYZ(n*4+3,s,c+r,l)}o.needsUpdate=!0,a.l=a.t=i,a.m.material.color.copy(nx(n)).multiplyScalar(2.2),a.m.visible=!0}function fx(e,t,n,r,i,a=`#ff3a2e`){let o=ox.find(e=>e.l<=0)||ox[0];return o.l=o.t=i,o.m.position.set(e,t+.12,n),o.m.scale.setScalar(r),o.m.material.uniforms.c.value.copy(nx(a)),o.m.visible=!0,o}var px={pollen:{c:[`#ffe88a`,`#fff6c8`],t:`dot`,size:.16,vy:.25,sp:.4,life:5},spore:{c:[`#8affdc`,`#c88aff`],t:`dot`,size:.2,vy:.4,sp:.35,life:5,b:1.8},petal:{c:[`#ffb0cc`,`#ffe0ec`,`#ff8fb5`],t:`petal`,size:.24,vy:-.9,vx:1.2,sp:.5,life:6,b:1},spark:{c:[`#c98bff`,`#8affea`,`#fff`],t:`star`,size:.35,vy:.2,sp:.2,life:3,b:1.7},snow:{c:[`#ffffff`],t:`dot`,size:.17,vy:-1.8,vx:.7,sp:.5,life:6,b:1.1},ember:{c:[`#ff8a2e`,`#ffd04a`,`#ff4a1f`],t:`dot`,size:.17,vy:1.4,vx:.4,sp:.7,life:4,b:2.4},fire:{c:[`#c8ff7a`,`#7affd0`],t:`dot`,size:.22,vy:.1,sp:.6,life:5,b:2.2},star:{c:[`#ffe88a`,`#8affea`,`#ff8af0`],t:`star`,size:.42,vy:.12,sp:.2,life:4,b:2}},mx=0,hx=0,gx=1.55,_x={},vx=new L,yx=new se,bx=new ut,xx=new F,Sx=new F,Cx=new V;function wx(){for(let e of d2){let t=v_(e.i*77+3),n={z:e,x:e.field.x,z0:e.field.z,r:e.field.r,list:[],n:Math.ceil(e.field.r/gx),dirty:new Set,low:new Set};n.w=n.n*2+1,n.cells=Array(n.w*n.w).fill(null);for(let r=-n.n;r<=n.n;r++)for(let i=-n.n;i<=n.n;i++){let a=n.x+i*gx+(t()-.5)*.7,o=n.z0+r*gx+(t()-.5)*.7;if(Math.hypot(a-n.x,o-n.z0)>n.r)continue;let s=Math.sin(a*.23+e.i)+Math.cos(o*.27+e.i*2)+(t()-.5)*1.1,c=s>.55?1:s<-.6?2:0,l={i:n.list.length,x:a,z:o,y:e.sky?e.y:g6(a,o),v:1,d:1,el:c,r:t()*6.28,s:.95+t()*.55,F:n};n.list.push(l),n.cells[(r+n.n)*n.w+i+n.n]=l}let r=new _o(uv(`fl_`+e.id),av,n.list.length);n.m=r,r.castShadow=!0,r.receiveShadow=!0,r.layers.set(1);for(let i of n.list)Tx(n,i),Cx.set(e.fl[i.el]).offsetHSL((t()-.5)*.02,0,(t()-.5)*.06),r.setColorAt(i.i,Cx);r.computeBoundingSphere(),r.boundingSphere.radius+=2,U.scene.add(r),_x[e.id]=n}U.golds=[],U.fields=_x}function Tx(e,t){let n=t.s*(.28+.72*t.d);vx.compose(Sx.set(t.x,t.y-.02,t.z),yx.setFromEuler(bx.set(0,t.r,0)),xx.set(n,n*(.75+.25*t.d),n)),e.m.setMatrixAt(t.i,vx)}function Ex(e,t,n){for(let r in _x){let i=_x[r];if(i.z.need<=Math.max(U.beeCount||0,U.save.visited[r]?99:0)&&Math.abs(e-i.x)<i.r+3&&Math.abs(t-i.z0)<i.r+3&&Math.hypot(e-i.x,t-i.z0)<i.r+2&&Math.abs(n-(i.z.sky?i.z.y:i.list[0].y))<9)return i}return null}function e5(e,t,n,r,i){let a=Math.max(0,Math.floor((t-r-e.x)/gx+e.n)),o=Math.min(e.w-1,Math.ceil((t+r-e.x)/gx+e.n)),s=Math.max(0,Math.floor((n-r-e.z0)/gx+e.n)),c=Math.min(e.w-1,Math.ceil((n+r-e.z0)/gx+e.n));for(let l=s;l<=c;l++)for(let s=a;s<=o;s++){let a=e.cells[l*e.w+s];a&&(a.x-t)**2+(a.z-n)**2<=r*r&&i(a)}}function t5(e,t){let n=Math.min(e.v,t);return e.v-=n,e.F.low.add(e),n}function n5(e,t,n,r,i=1){e5(e,t,n,r,t=>{t.v=f_(t.v+i),e.low.add(t)})}function r5(e,t){let n=e.list[Math.random()*e.list.length|0],r=t?t.x+G(-5,5):n.x,i=t?t.z+G(-5,5):n.z,a=dv(`honeyflower`);a.position.set(r,n.y,i),U.scene.add(a);let o={x:r,y:n.y,z:i,F:e,t:24,hp:8,max:8,o:a};return U.golds.push(o),ux(r,n.y,i,6,`#ffe14a`,.8,2),lx(r,n.y+2,i,30,{c:`#ffe14a`,t:`star`,sp:5,size:.5,b:2}),W(`goldSpawn`,o),o}var i5=class{constructor(e,t){this.g=new tn,this.b=new tn,this.g.add(this.b);let n=dv(e,t),r={};for(let t of[...n.children])r[t.name.replace(e+`_`,``)]=t;this.t=r.torso,this.h=r.head,this.aL=r.armL,this.aR=r.armR,this.lL=r.legL,this.lR=r.legR,this.b.add(this.t,this.h,this.aL,this.aR,this.lL,this.lR),this.ph=Math.random()*6,this.sw=0}anim(e,t){let n=t.speed||0,r=m_(.7,1.2,n);this.ph+=e*(6+n*7.5)*(n>.05);let i=Math.sin(this.ph),a=p_(.62,1.15,r)*Math.min(1,n*1.8),o=Math.sin(U.time*2+this.g.id),s=i*a,c=-i*a,l=-i*a*.95,u=i*a*.95,d=.06+r*.12,f=-d,p=Math.abs(Math.cos(this.ph))*.09*Math.min(1,n*1.4)+(n<.05?o*.018:0),m=r*.2,h=-r*.12+(n<.05?o*.02:0),g=i*.04*Math.min(1,n);if(t.air){let e=t.vy>0;s=e?.5:.3,c=e?-.35:-.5,l=e?-2.5:-1.1+i*.1,u=e?-2.3:-1.1,d=e?.2:.9,f=-d,m=e?-.08:.1,p=0}if(t.glide&&(l=u=-Math.PI*.94,d=-.12,f=.12,s=.35+o*.08,c=.2-o*.08,m=.32,h=-.25),t.swim&&(l=Math.sin(U.time*5)*1.1-1.4,u=-Math.sin(U.time*5)*1.1-1.4,s=Math.sin(U.time*8)*.5,c=-s,m=.35*Math.min(1,n*2)),t.collect>0){let n=1-t.collect,r=n<.35?n/.35:1-(n-.35)/.65;this.sw=1,u=p_(-2.7,-.35,n<.3?0:m_(.3,.62,n)),f=p_(-.45,.4,m_(.25,.7,n)),m+=p_(-.12,.3,m_(.28,.6,n))*r,h+=.12,this.t.rotation.y=h_(this.t.rotation.y,p_(-.35,.35,m_(.2,.7,n)),24,e)}else this.t.rotation.y=h_(this.t.rotation.y,g*1.5,12,e);t.wave&&(u=-2.7,f=-.35+Math.sin(U.time*9)*.35);let _=(t,n,r=0,i=14)=>{t.rotation.x=h_(t.rotation.x,n,i,e),t.rotation.z=h_(t.rotation.z,r,i,e)};_(this.lL,s),_(this.lR,c),_(this.aL,l,d),_(this.aR,u,f,t.collect>0?34:14),_(this.t,m*.6,0),_(this.h,h,0),this.b.rotation.x=h_(this.b.rotation.x,m*.5,10,e),this.b.rotation.z=h_(this.b.rotation.z,t.lean||0,8,e),this.b.position.y=h_(this.b.position.y,p,20,e)}};function a5(){let e=U.player,t=e.rig,n=U.save.eq,r=(t,n,r,i)=>{if(e.eq[t]?.n!==n&&(e.eq[t]?.o.forEach(e=>e.removeFromParent()),e.eq[t]={n,o:[]},n))for(let[n,i,a]of r){let r=dv(n,t===`wing`?void 0:e.mat);r.position.set(0,0,0),a?.(r),i.add(r),e.eq[t].o.push(r)}};r(`tool`,`tool_`+n.tool,[[`tool_`+n.tool,t.aR,e=>{e.position.set(0,-.72,.08),e.rotation.x=Math.PI/2-.25}]]),r(`bag`,`bag_`+n.bag,[[`bag_`+n.bag,t.t,e=>e.position.set(0,.44,-.24)]]),r(`mask`,n.mask>=0?`mask_`+n.mask:``,[[`mask_`+n.mask,t.h]]),r(`boot`,n.boot>=0?`boot_`+n.boot:``,[[`boot_`+n.boot,t.lL],[`boot_`+n.boot,t.lR]]),r(`armor`,n.armor>=0?`armor_`+n.armor:``,[[`armor_${n.armor}_t`,t.t],[`armor_${n.armor}_s`,t.aL],[`armor_${n.armor}_s`,t.aR,e=>e.rotation.y=Math.PI]]),r(`wing`,n.wing>=0?`wing_`+n.wing:``,[[`wing_`+n.wing,e.wL],[`wing_`+n.wing,e.wR]]),r(`glider`,n.glider>=0?`glider_`+n.glider:``,[[`glider_`+n.glider,e.glider]])}var o5=new F,s5={x:0,y:0,z:0};function c5(e,t,n){let r=U.player;r.pos.set(e,(n??rb(e,t,60,200))+.4,t),n===void 0&&(r.pos.y=Math.max(g6(e,t),0)+.4),r.vel.set(0,0,0),lx(r.pos.x,r.pos.y+1,r.pos.z,40,{c:[`#8affea`,`#ffe14a`,`#fff`],t:`star`,sp:4,size:.5,b:2}),ux(r.pos.x,r.pos.y,r.pos.z,5,`#8affea`,.6,2),J(`warp`),U.camSnap=!0,W(`teleport`)}function l5(e){c5(e.spawn[0],e.spawn[1],e.sky?e.spawn[2]:void 0),U.player.yaw=Math.atan2(-(e.field.x-e.spawn[0]),-(e.field.z-e.spawn[1]))}function u5(e,t,n=9){let r=U.player;r.inv>0||r.dead||(e=Math.max(1,e*(1-(U.stats.armor||0))),r.hp-=e,r.inv=.6,U.hurt=.85,U.shake=Math.max(U.shake||0,.35),J(`hurt`),W(`float`,{x:r.pos.x,y:r.pos.y+2.8,z:r.pos.z,t:`-`+Math.ceil(e),c:`#ff5a5a`}),t&&(o5.set(r.pos.x-t.x,0,r.pos.z-t.z).normalize(),r.vel.x+=o5.x*n,r.vel.z+=o5.z*n,r.vel.y=Math.max(r.vel.y,5)),r.hp<=0&&(r.dead=2,W(`death`)))}var d5=new F,f5=new F;function p5(e){let t=U.player,n=U.camera,r=U.save.set.sens*.0042;U.uiOpen||(t.yaw-=q.dx*r,t.pitch=f_(t.pitch+q.dy*r*(U.save.set.invY?-1:1),-.55,1.42),t.dist=f_(t.dist+q.zoom*1.4,3.2,26)),q.dx=q.dy=q.zoom=0,d5.set(t.pos.x,t.pos.y+2.15-(t.st.swim?.4:0),t.pos.z);let i=Math.cos(t.pitch);f5.set(Math.sin(t.yaw)*i,Math.sin(t.pitch),Math.cos(t.yaw)*i);let a=t.dist,o=ab(t.pos.x,t.pos.y,t.pos.z);for(let e=1;e<=26;e++){let n=e/26*t.dist;if(n>.6&&ob(d5.x+f5.x*n,d5.y+f5.y*n,d5.z+f5.z*n,o)){a=Math.max(.35,n-.45-t.dist/26);break}}if(t.cd=a<t.cd?h_(t.cd,a,28,e):h_(t.cd,a,5,e),U.camSnap&&=(t.cd=a,!1),t.cd>a+.6&&(t.cd=a+.6),n.position.copy(d5).addScaledVector(f5,t.cd),t.pos.x<700&&(n.position.y=Math.max(n.position.y,g6(n.position.x,n.position.z)+.3,t.st.swim?.3:-1e3)),U.shake>0){U.shake=Math.max(0,U.shake-e);let t=U.shake*.5;n.position.x+=G(-t,t),n.position.y+=G(-t,t)}n.lookAt(d5),t.rig.g.visible=t.cd>1.5;let s=62+f_(t.moving-12,0,14)*.5;Math.abs(n.fov-s)>.05&&(n.fov=h_(n.fov,s,5,e),n.updateProjectionMatrix())}var m5=[...Array(90)].map(()=>({l:0})),h5,g5=new L,_5=new se,v5=new ut,y5=new F,b5=new F,x5=new V;function S5(e,t,n,r,i,a=`#ffc83a`){for(let o=0;o<r;o++){let r=m5.find(e=>e.l<=0);if(!r){E4(i);continue}let o=G(6.28),s=G(2,5);Object.assign(r,{l:25,t:0,x:e,y:t+1,z:n,vx:Math.cos(o)*s,vy:G(6,10),vz:Math.sin(o)*s,val:i,g:0,home:0}),h5.setColorAt(m5.indexOf(r),x5.set(a)),h5.instanceColor.needsUpdate=!0}}function C5(){for(let e of m5)e.l>0&&(e.home=1)}var w5,T5=[],E5,e7,t7=e=>{let t=Math.floor(e/6);return[-3.95+e%6*1.5+(t%2?.4:0),2+t*1.42,-1.95]};function n7(){if(!w5)return;let e=U.save,t=C4();T5.forEach(e=>e.removeFromParent()),T5=[];for(let n=0;n<30;n++){let[r,i,a]=t7(n),o=t[n];if(g5.compose(b5.set(r,i,a),_5.identity(),y5.setScalar(.86)),w5.setMatrixAt(n,g5),w5.setColorAt(n,x5.set(n>=e.slots?`#6a5a4a`:o?Ty[n2[o.id].r].c:`#ffe0a0`)),o){let e=dv(o.id);e.scale.setScalar(.62),e.position.set(r,i,a+.25),e.castShadow=!1,U.hiveG.add(e),T5.push(e)}}w5.instanceMatrix.needsUpdate=!0,w5.instanceColor.needsUpdate=!0,w5.computeBoundingSphere()}function r7(){if(!E5)return;E5.clear();let e=U.save;e7.color.set(s4[e.theme]?.[1]||`#fff`);for(let t in e.deco){let n=o4[e.deco[t]],r=c4[t];if(!n||!r)continue;let i=dv(n.m);i.position.set(r[0],rb(r[0],r[1],20,9),r[1]),i.rotation.y=Math.PI/2,E5.add(i)}_3(`decor`,0,Object.keys(e.deco).length,!0)}d_(`hive`,n7),d_(`deco`,r7);var i7={},a7=[],o7=[],s7=[],c7=e=>{let t=U.save;for(let n in t.q.act)if(U.QUESTS[n].n===e&&t.q.act[n]>=U.QUESTS[n].amt)return!0;return!1};function l7(e){if(e.place)return e.label();if(e.hive)return U.converting?null:U.save.pollen>0?`Poleni bala dönüştür`:`Kovanı yönet`;if(e.shop)return{arac:`Alet mağazasını aç`,canta:`Giyim mağazasını aç`,yumurta:`Yumurta mağazasını aç`,dekor:`Süs mağazasını aç`}[e.id];if(e.npc)return`${e.npc.name} ile konuş`;if(e.chest)return e.chest.open?null:`Hazine sandığını aç`;if(e.portal)return e.id===`portal_galaksi`?U.beeCount>=f2.galaksi.need?`Galaksi Dünyasına geç`:`Kapı mühürlü: ${f2.galaksi.need} arı gerekli`:`Gökyüzü Adalarına dön`;if(e.boss){let t=(U.bossCd?.[e.boss]||0)-U.time;return U.boss?null:t>0?`${v7[e.boss].n}: ${Math.ceil(t)} sn`:`${v7[e.boss].n} ile savaş!`}return e.race?U.race?null:U.beeCount>=e.race.need?`Yarışı başlat: ${e.race.name}`:`${e.race.name}: ${e.race.need} arı gerekli`:e.info?U.beeCount>=f2.gok.need?`Hava akımına gir ve yüksel!`:`Hava akımı ${f2.gok.need} arı istiyor`:null}var u7=[];function d7(){let e=U.player,t=U.stats,n=t.tool;e.swing=1,e.swingT=n.cd,e.cool=n.cd,J(`swing`),U.converting&&=!1,u7.push({t:U.time+n.cd*.42,f:()=>{if(e.dead)return;let r=q.collect?n.f:e.moving>1?n.f*.6:0,i=e.pos.x+Math.sin(e.face)*r,a=e.pos.z+Math.cos(e.face)*r,o=e.pos.y,s=n.r*t.range;ux(i,o,a,s,n.fx,.3,1.5),U.save.eq.tool>9&&lx(i,o+.7,a,5+U.save.eq.tool*.6,{c:[n.fx,`#fff`],t:`star`,sp:s*1.1,size:.42,b:1.9,fy:.4,life:.5});for(let e of t9(i,a,s))n9(e,n.dmg*t.atk,n.fx);for(let e of U.golds)if(Math.hypot(e.x-i,e.z-a)<s+1.6){e.hp--,lx(e.x,e.y+2,e.z,14,{c:[`#ffe14a`,`#fff`],t:`star`,sp:5,size:.5,b:2});let t=Math.max(4*e.F.z.val,t3()*1.1);S5(e.x,e.y+1,e.z,1,t,`#ffe14a`),e.hp<=0&&(U.save.st.golds++,_3(`gold`,0,1),p3(20+e.F.z.i*12),x4(`pollen`,1.5,20,`Altın Çiçek`,`🌟`),J(`rare`),S5(e.x,e.y+1,e.z,6,t*1.4,`#ffe14a`),W(`toast`,`🌟 Altın Çiçek! 20 sn polen +%50`))}let c=Ex(i,a,o);if(!c)return;let l=0,u=0,d=[0,0,0];if(e5(c,i,a,s,t=>{u++;let r=t5(t,.36);r>.02&&(d[t.el]++,l+=r*(t.el===n.el?1.5:1),Math.random()<.55&&cx(t.x,t.y+.6,t.z,{c:c.z.fl[t.el],sp:1.3,vy:2.6,size:.3,life:.8,home:e.pos}),Math.random()<.5&&cx(t.x,t.y+.6,t.z,{c:`#ffe88a`,sp:2,vy:1.6,size:.17,life:.7,g:3}))}),!u||l<.05)return;e.combo=Math.min(e.combo+1,999),e.comboT=2.4;let f=U.save.st;e.combo>f.bestCombo&&(f.bestCombo=e.combo),_3(`combo`,0,e.combo,!0),d.forEach((e,t)=>e&&_3(`elem`,t,e));let p=1+Math.min(e.combo/100,1)*1*t.comboMax,m=n.pow*c.z.val*t.pollen*p*1.6*l/Math.sqrt(Math.max(4,u)),h=Math.random()<t.crit;h&&(m*=2.5*t.critMul);let g=T4(m,c.z);g&&(W(`float`,{x:i+G(-.8,.8),y:o+1.9,z:a+G(-.8,.8),t:`+`+K(g)+(h?`!`:``),c:h?`#ffb01f`:`#fff`,s:h?1.5:1.05}),J(h?`crit`:`collect`),p3(.6+c.z.i*.5)),e.combo&&e.combo%50==0&&e.lastWave!==e.combo&&(e.lastWave=e.combo,function(e){let t=U.player.pos;W(`toast`,`🌊 Nektar Dalgası! Çiçekler doldu.`),J(`magic`);for(let n=0;n<4;n++)setTimeout(()=>ux(t.x,t.y,t.z,5+n*4,e.z.fl[n%3],.8,2),n*110);for(let t of e.list)t.v=1,e.low.add(t),Math.random()<.25&&cx(t.x,t.y+.6,t.z,{c:e.z.fl[t.el],t:`star`,vy:3,sp:.5,size:.5,life:1,b:2});x4(`regen`,1.6,12,`Nektar Dalgası`,`🌊`)}(c))}})}function f7(e){if(U.beeCount<e.need)return J(`err`);let t=e.rings.map(e=>new F(e[0],e[1]??Math.max(g6(e[0],e[2]),0)+1.9,e[2]));U.race={r:e,pts:t,i:0,t:-3,last:-4};let n=U.player;n.pos.set(e.start[0],e.sy+.2,e.start[1]),n.vel.set(0,0,0),n.yaw=Math.atan2(-(t[0].x-n.pos.x),-(t[0].z-n.pos.z)),U.camSnap=!0,W(`race`,U.race)}function p7(e){let t=U.race;if(t){if(U.race=null,s7.forEach(e=>e.visible=!1),e){let e=t.r,n=U.save,r=t.t,i=r<=e.t[0]?3:r<=e.t[1]?2:1,a=n.races[e.id];n.races[e.id]=a?Math.min(a,r):r,n.st.races++,_3(`race`,e.id,1);let o=Math.max(150*e.rw,t3()*14*i),s=i*2+Math.floor(e.rw/4),c=i===3&&Math.random()<.35;E4(o,!0),n.treats+=s,c&&n.eggs[1+Math.min(3,Math.floor(e.rw/8))]++,p3(40*i*(1+e.need/4)),J(`level`),W(`reward`,{t:[``,`🥉 Bronz Madalya`,`🥈 Gümüş Madalya`,`🥇 Altın Madalya`][i],ic:`ic_trophy`,out:[`Süre: ${r.toFixed(2)} sn${!a||r<a?` (yeni rekor!)`:``}`,`${K(o)} bal`,`${s} kurabiye`,...c?[`Bonus yumurta`]:[]]}),g4()}else W(`toast`,`Yarış sona erdi. Tekrar deneyebilirsin!`);W(`race`,null)}}var m7={acik:{n:`Açık`,ic:`☀️`,d:`Güzel bir gün`,b:{}},yagmur:{n:`Yağmur`,ic:`🌧️`,d:`Çiçekler 2 kat hızlı büyür`,b:{},rain:1,dark:.55,grow:2},firtina:{n:`Fırtına`,ic:`⛈️`,d:`Yetenekler +%40, yıldırım poleni`,b:{ability:1.4},rain:1.5,dark:.95,grow:1.6},ruzgar:{n:`Rüzgâr`,ic:`🍃`,d:`Hız ve arı hızı +%15`,b:{speed:1.15,beeSpeed:1.15},wind:2.4},polen:{n:`Polen Bulutu`,ic:`🌼`,d:`Polen +%40`,b:{pollen:1.4}},bal:{n:`Bal Yağmuru`,ic:`🍯`,d:`Bal +%50, gökten bal düşer`,b:{honey:1.5},rain:.6,honey:1},yildiz:{n:`Yıldız Yağmuru`,ic:`🌠`,d:`Şans +%25, yıldız tozu düşer`,b:{luck:1.25},star:1}};function h7(e,t){U.weather={id:e,...m7[e]},U.weatherT=t??G(75,130),w4(),W(`weather`,U.weather)}var g7=0;function _7(){let e=U.player;if(!(e.dead||U.uiOpen||e.dashCd>0||U.race&&U.race.t<0)){if(e.dash=.17,e.dashCd=1.4*U.stats.dashCd,e.inv=Math.max(e.inv,.28),Math.hypot(q.mx,q.my)>.1){let t=-Math.sin(e.yaw),n=-Math.cos(e.yaw);e.face=Math.atan2(t*q.my-n*q.mx,n*q.my+t*q.mx)}J(`dash`),_3(`dash`,0,1),ux(e.pos.x,e.pos.y,e.pos.z,2.6,`#fff`,.35,1.3)}}d_(`jump`,()=>_3(`jump`,0,1));var v7={wasp:{n:`Dev Eşek Arısı`,c:`#ffc21f`,r:2.2,h:5,hp:1,fly:1,atk:[`charge`,`fan`,`rain`,`charge`],zone:`aycicek`},spider:{n:`Dev Örümcek`,c:`#b8ff4a`,r:2.4,h:4,hp:1.1,atk:[`leap`,`web`,`pools`,`charge`],zone:`mantar`},beetle:{n:`Kristal Böceği`,c:`#8affea`,r:2.6,h:4,hp:1.3,atk:[`spikes`,`nova`,`charge`,`rain`],zone:`kristal`},golem:{n:`Buz Golemi`,c:`#a8ecff`,r:2.5,h:6,hp:1.6,atk:[`pound`,`boulder`,`pools`,`pound`],zone:`buz`},scorpion:{n:`Volkan Akrebi`,c:`#ff7a1f`,r:2.6,h:5,hp:1.6,atk:[`tail`,`sweep`,`rain`,`spikes`],zone:`volkan`},dragon:{n:`Galaksi Ejderhası`,c:`#ff8af0`,r:3.4,h:8,hp:2.6,fly:.4,atk:[`breath`,`rain`,`nova`,`fan`,`leap`],zone:`galaksi`}},y7=[],b7=[],x7=[],S7=e=>14*2.55**e.i,C7=e=>(e.i?5:2)*1.24**e.i,w7,T7=e=>{let t=new va(w7||=new ec(1,1),new dc({transparent:!0,depthTest:!1,uniforms:{k:{value:1},c:{value:new V(`#ff5a5a`)},w:{value:e}},vertexShader:`varying vec2 v; uniform float w; void main(){v=uv; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*vec2(w,.24); gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 v; uniform float k,w; uniform vec3 c; void main(){vec2 p=(v-.5)*vec2(w,.24); vec2 q=abs(p)-vec2(w*.5-.1,.02); float d=length(max(q,0.))-.09; if(d>0.) discard; vec3 a=d>-.035?vec3(.08,.05,.08):(v.x<k?c*(1.+.35*step(.5,v.y)):vec3(.22,.12,.16)); gl_FragColor=vec4(a,.95);}`}));return t.renderOrder=9,t.layers.set(1),t};function E7(e){for(let t=0;t<40;t++){let t=G(6.28),n=e.field.r*G(.2,1.12),r=e.field.x+Math.cos(t)*n,i=e.field.z+Math.sin(t)*n;if(e.sky)return[r,e.y,i];let a=g6(r,i);if(a>.5&&v6(r,i)<.7)return[r,a,i]}return[e.field.x,e.sky?e.y:g6(e.field.x,e.field.z),e.field.z]}function e9(e){let t=nv(),n=dv(`en_`+e.enemy,t),r=new tn;r.add(n);let[i,a,o]=E7(e),s=e.id===`vadi`?.85:1.05+G(.2);n.scale.setScalar(s),r.position.set(i,a,o);let c=T7(1.5);c.position.y=2.4*s,c.visible=!1,r.add(c),r.visible=!1,U.scene.add(r);let l=S7(e)*G(.9,1.15);y7.push({z:e,t:e.enemy,g:r,o:n,mat:t,b:c,pos:r.position,hp:l,max:l,r:.8*s,h:1.6*s,home:[i,o],yaw:G(6.28),ph:G(6),w:0,cd:0,dead:0,s})}function t9(e,t,n){let r=[];for(let i of y7)if(i.hp>0&&i.g.visible){let a=Math.hypot(i.pos.x-e,i.pos.z-t)-i.r;a<n&&Math.abs(i.pos.y-U.player.pos.y)<14&&(i._d=a,i.boss||i.agro>0||n<14&&n!==17)&&r.push(i)}return r.sort((e,t)=>e._d-t._d)}function n9(e,t,n=`#fff`,r){e.hp<=0||(!r&&Math.random()<U.stats.crit&&(t*=2*U.stats.critMul,r=1),t*=G(.88,1.12),e.hp-=t,e.agro=9,e.fl=.12,J(`hit`),e.fd=(e.fd||0)+t,e.fc||=r,(e.hp<=0||U.time-(e.ft??-9)>.22)&&(t=e.fd,r=e.fc,e.fd=0,e.fc=0,e.ft=U.time,W(`float`,{x:e.pos.x+G(-.7,.7),y:e.pos.y+e.h+.5,z:e.pos.z,t:K(t)+(r?`!`:``),c:r?`#ffb01f`:`#ffffff`,s:r?1.35:.9})),e.hp<=0&&function(e){let t=e.z,n=U.save,r=e.pos;n.st.kills++,n.st.killK[e.t]=(n.st.killK[e.t]||0)+1,lx(r.x,r.y+1,r.z,e.boss?90:26,{c:e.boss?[v7[e.t].c,`#fff`,`#ffe14a`]:[`#fff`,`#ffe14a`,t.fl[0]],t:`star`,sp:e.boss?11:5,size:e.boss?.9:.45,g:5,b:1.8}),ux(r.x,r.y,r.z,e.boss?11:3,`#fff`,.5,1.6),J(`kill`);let i=U.stats.loot;if(!e.boss){if(_3(`kill`,e.t,1),p3(6+t.i*9),S5(r.x,r.y,r.z,3,Math.max(5*t.val,t3()*.55)*i,`#ffc83a`),Math.random()<.3*i){let e=1+(Math.random()*(1+t.i/3)|0);n.treats+=e,W(`float`,{x:r.x,y:r.y+2,z:r.z,t:`+${e} 🍪`,c:`#ffd0a0`,s:1.1})}e.dead=G(9,15),e.die=.35;return}n.st.bosses++,n.st.bossK[e.t]=(n.st.bossK[e.t]||0)+1,_3(`boss`,e.t,1),p3(120*(1+t.i)**1.35);let a=Math.max(600*t.val,t3()*45)*i,o=Math.round((8+t.i*4)*i),s=Math.min(4,1+Math.floor(t.i/3)),c=n.st.bossK[e.t]===1,l=c||Math.random()<.4,u=e.t===`dragon`?3:c?1:+(Math.random()<.25);E4(a,!0),S5(r.x,r.y,r.z,14,a*.03,v7[e.t].c),n.treats+=o,l&&n.eggs[s]++,n.jelly+=u,U.boss=null,U.bossCd||={},U.bossCd[e.t]=U.time+45;for(let e of b7)e.l=0,e.m.visible=!1;W(`bossDead`,{n:v7[e.t].n,out:[`${K(a)} bal`,`${o} kurabiye`,...l?[i2[s].name]:[],...u?[`${u} Kraliyet Jölesi`]:[]]}),U.shake=.7,J(`boom`),J(`rare`),e.die=1.2,e.dead=1e9,g4()}(e))}function r9(e){let t=v7[e];if(U.boss)return W(`toast`,`Zaten bir boss savaşındasın!`);let n=(U.bossCd?.[e]||0)-U.time;if(n>0)return W(`toast`,`${t.n} dinleniyor: ${Math.ceil(n)} sn`);let r=f2[t.zone],[i,a]=r.altar,o=nv(),s=dv(`boss_`+e,o),c=new tn;c.add(s);let l=Math.atan2(r.x-i,r.z-a),u=i+Math.sin(l)*9,d=a+Math.cos(l)*9,f=rb(u,d,r.sky?110:90,99);c.position.set(u,r.sky?104:f,d),U.scene.add(c),s.traverse(e=>{e.isMesh&&(e.castShadow=!0)});let p={};s.children.forEach(t=>{p[t.name.replace(`${e}_`,``)]=t,t.userData.r=t.rotation.clone(),t.userData.p=t.position.clone()});let m=S7(r)*62*t.hp*(1+U.save.prestige*.5),h={boss:1,B:t,z:r,t:e,g:c,o:s,P:p,mat:o,pos:c.position,hp:m,max:m,r:t.r,h:t.h,yaw:Math.atan2(U.player.pos.x-u,U.player.pos.z-d),agro:1e9,cd:0,st:`spawn`,tm:1.6,ai:0,ax:i,az:a,ph:0,dead:0,base:c.position.y,w:0};y7.push(h),U.boss=h,fx(u,c.position.y,d,5,1.6,t.c),lx(u,c.position.y+2,d,70,{c:[t.c,`#fff`],t:`star`,sp:9,size:.7,b:2.2}),J(`roar`),U.shake=.6,W(`bossStart`,h)}var i9=(e,t,n,r,i)=>{let a=U.player.pos;Math.hypot(a.x-e,a.z-t)<n&&Math.abs(a.y-i)<3.2&&u5(r,{x:e,z:t})},a9=(e,t,n,r,i,a,o,s,c,l={})=>{let u=b7.find(e=>e.l<=0);u&&(Object.assign(u,{l:l.life||4,x:e,y:t,z:n,vx:r,vy:i,vz:a,s,d:c,g:l.g||0,slow:l.slow,boom:l.boom,c:o}),u.m.material.color.set(o).multiplyScalar(1.7),u.m.scale.setScalar(s),u.m.visible=!0)},o9=(e,t,n,r,i,a,o)=>{let s=x7.find(e=>!e.on);s&&(Object.assign(s,{on:1,r:1.5,x:e,y:t,z:n,sp:r,max:i,d:a,hit:0}),s.m.material.color.set(o).multiplyScalar(1.8),s.m.visible=!0,J(`boom`),U.shake=Math.max(U.shake||0,.25))},s9=[],c9=(e,t)=>s9.push({t:e,f:t});function l9(e,t){let n=U.player,r=n.pos;e.mat.userData.hit.value=Math.max(0,(e.fl=Math.max(0,(e.fl||0)-t))*2.6),e.frz=Math.max(0,(e.frz||0)-t);let i=t*(e.frz>0?.35:1),a=Math.hypot(r.x-e.pos.x,r.z-e.pos.z),o=Math.hypot(r.x-e.ax,r.z-e.az);if(e.burn>0&&(e.burn-=t,e.bt=(e.bt||0)-t,e.bt<=0&&(e.bt=.5,n9(e,e.bd*.4,`#ff7a1f`,0),lx(e.pos.x,e.pos.y+2,e.pos.z,6,{c:[`#ffe14a`,`#ff5a1f`],vy:3,size:.6,b:2}))),e.hp<=0)return;if(o>46||n.dead){if(e.away=(e.away||0)+t,e.away>(n.dead?.5:6)){W(`bossGone`,e.B.n),U.scene.remove(e.g),y7.splice(y7.indexOf(e),1),U.boss=null,s9.length=0;for(let e of b7)e.l=0,e.m.visible=!1;return}}else e.away=0;e.lock=Math.max(0,(e.lock||0)-i),e.tm-=i;let s=Math.atan2(r.x-e.pos.x,r.z-e.pos.z);if(e.lock||(e.yawT=s),e.yaw=g_(e.yaw,e.yawT??s,4,i),e.mv=0,e.dash){let t=e.dash;t.t-=i,e.pos.x+=t.dx*t.v*i,e.pos.z+=t.dz*t.v*i,e.mv=2,cx(e.pos.x,e.base+.5,e.pos.z,{c:e.B.c,sp:2,size:.8}),!t.hit&&a<e.r+1&&Math.abs(r.y-e.base)<3&&(t.hit=1,u5(t.d,e.pos,16)),t.t<=0&&(e.dash=null)}else if(e.leap){let t=e.leap;t.t+=i;let n=f_(t.t/t.T);e.pos.x=p_(t.x0,t.x,n),e.pos.z=p_(t.z0,t.z,n),e.ly=Math.sin(n*Math.PI)*7,n>=1&&(e.leap=null,e.ly=0)}else if(!e.lock&&a>e.r+2.6){let t=(e.t===`golem`?3:4.6)*(e.hp<e.max/2?1.3:1)*i;e.pos.x+=Math.sin(s)*t,e.pos.z+=Math.cos(s)*t,e.mv=1}let c=Math.hypot(e.pos.x-e.ax,e.pos.z-e.az);c>19&&(e.pos.x=e.ax+(e.pos.x-e.ax)/c*19,e.pos.z=e.az+(e.pos.z-e.az)/c*19),e.base=e.z.sky?104:h_(e.base,Math.max(0,g6(e.pos.x,e.pos.z)),8,t),e.pos.y=e.base+(e.ly||0)+(e.B.fly&&!e.dash?Math.sin(U.time*2)*.35+(e.B.fly===1?.2:0):0)-(e.st===`spawn`?Math.max(0,e.tm)*3.4:0),e.g.rotation.y=e.yaw,e.tm<=0&&(e.st=`fight`,e.tm=function(e,t){let n=U.player.pos,r=e.base,i=C7(e.z)*2.4,a=e.B.c,o=e.hp<e.max*.5,s=o?.75:1,c=e.pos.x,l=e.pos.z,u=Math.atan2(n.x-c,n.z-l);e.act=t,e.at=0;let d=(t,n,o,s,c)=>{fx(t,r,n,o,s,`#ff3a2e`),c9(s,()=>{e.hp<=0||(ux(t,r,n,o,a,.4,2.2),lx(t,r+.5,n,20,{c:[a,`#fff`],sp:5,vy:4,g:12,size:.5,b:2}),i9(t,n,o,i,r),J(`boom`),c?.())})};switch(t){case`charge`:for(let e=1;e<=7;e++)fx(c+Math.sin(u)*15*e/7,r,l+Math.cos(u)*15*e/7,2,.9*s,`#ff3a2e`);return e.lock=1.6*s,e.yawT=u,c9(.9*s,()=>{e.dash={dx:Math.sin(u),dz:Math.cos(u),t:.5,v:30,hit:0,d:i},J(`dash`)}),1.7*s;case`leap`:{e.lock=1.3;let t=n.x,o=n.z;return e.leap={x0:c,z0:l,x:t,z:o,t:0,T:+s},d(t,o,4.6,+s,()=>o9(t,r,o,11,15,i*.7,a)),1.9}case`web`:for(let t=-1;t<=1;t++)c9(.3+(t+1)*.14,()=>{let a=Math.atan2(n.x-e.pos.x,n.z-e.pos.z)+t*.22;a9(e.pos.x,r+1.7,e.pos.z,Math.sin(a)*15,0,Math.cos(a)*15,`#f4fff0`,.55,i*.6,{slow:2.2}),J(`swing`)});return 1.4*s;case`fan`:for(let t=0;t<(o?3:2);t++)c9(.35+t*.5,()=>{let o=Math.atan2(n.x-e.pos.x,n.z-e.pos.z);for(let n=-3;n<=3;n++)a9(e.pos.x+Math.sin(o)*2,r+1.5,e.pos.z+Math.cos(o)*2,Math.sin(o+n*.2+t*.1)*13,0,Math.cos(o+n*.2+t*.1)*13,a,.45,i*.65);J(`zap`)});return 2.1*s;case`rain`:for(let e=0;e<(o?11:7);e++)c9(e*.17,()=>{let t=e%3==0?n.x:n.x+G(-9,9),i=e%3==0?n.z:n.z+G(-9,9);for(let e=0;e<6;e++)cx(t,r+6+e*1.5,i,{c:a,t:`streak`,vy:-9,sp:.2,size:1.2,life:.8,b:2});d(t,i,2.5,.95*s)});return 2.4;case`pools`:for(let e=0;e<6;e++){let t=e*1.047+G(.5),r=e?5.4:0;d(n.x+Math.cos(t)*r,n.z+Math.sin(t)*r,2.7,(1.1+e*.08)*s)}return 1.9*s;case`spikes`:for(let e=-1;e<=1;e++)for(let t=1;t<=6;t++){let n=u+e*.55,i=c+Math.sin(n)*t*2.6,o=l+Math.cos(n)*t*2.6;c9(t*.09,()=>d(i,o,1.5,.75*s,()=>{for(let e=0;e<6;e++)cx(i,r+e*.4,o,{c:a,t:`star`,vy:5,sp:.6,size:.8,b:2})}))}return 2.2*s;case`nova`:return c9(.7*s,()=>o9(e.pos.x,r,e.pos.z,10,20,i*.8,a)),c9(1.35*s,()=>o9(e.pos.x,r,e.pos.z,12,20,i*.8,a)),o&&c9(1.9,()=>o9(e.pos.x,r,e.pos.z,14,20,i*.8,a)),2.6*s;case`pound`:return d(c+Math.sin(u)*3.4,l+Math.cos(u)*3.4,3.8,.95*s,()=>{o9(c,r,l,9.5,19,i*.8,a),o&&c9(.5,()=>o9(c,r,l,12,19,i*.8,a))}),2.1*s;case`boulder`:for(let t=0;t<(o?3:2);t++)c9(.55+t*.45,()=>{let t=f_(Math.max(3,Math.hypot(n.x-e.pos.x,n.z-e.pos.z))/14,.7,1.4);fx(n.x,r,n.z,2.6,t),a9(e.pos.x,r+5,e.pos.z,(n.x-e.pos.x)/t,9*t-5/t,(n.z-e.pos.z)/t,a,.95,i,{g:18,boom:2.6,life:t+.4}),J(`swing`)});return 2.3*s;case`tail`:for(let t=0;t<(o?4:3);t++)c9(t*.62*s,()=>{e.act=`tail`,e.at=0,d(n.x,n.z,2.6,.62*s)});return 2.6*s;case`sweep`:for(let e=-3;e<=3;e++){let t=u+e*.33;fx(c+Math.sin(t)*4.6,r,l+Math.cos(t)*4.6,2,.85*s)}return e.lock=1,c9(.85*s,()=>{let t=Math.atan2(n.x-e.pos.x,n.z-e.pos.z);Math.hypot(n.x-e.pos.x,n.z-e.pos.z)<6.9&&Math.abs((t-u+9.425)%6.283-3.1416)<1.2&&n.y-r<2.4&&u5(i,e.pos);for(let t=0;t<30;t++){let t=u+G(-1.1,1.1);cx(e.pos.x+Math.sin(t)*4.6,r+1,e.pos.z+Math.cos(t)*4.6,{c:a,sp:3,size:.5,b:2})}J(`dash`)}),1.6*s;case`breath`:e.lock=2.3,e.yawT=u;for(let e=1;e<=7;e++)fx(c+Math.sin(u)*e*2.7,r,l+Math.cos(u)*e*2.7,1.2+e*.35,+s);return c9(+s,()=>{for(let t=0;t<14;t++)c9(t*.07,()=>{if(e.hp<=0)return;for(let e=0;e<8;e++){let e=u+G(-.17,.17),t=G(17,24);cx(c+Math.sin(u)*5,r+5,l+Math.cos(u)*5,{c:[`#8affea`,`#ff8af0`,`#fff`],vx:Math.sin(e)*t,vz:Math.cos(e)*t,vy:-5,sp:.6,size:1.3,life:.8,b:2.4,drag:.4})}let t=Math.hypot(n.x-c,n.z-l),a=Math.atan2(n.x-c,n.z-l);t<21&&Math.abs((a-u+9.425)%6.283-3.1416)<.22&&n.y-r<4&&u5(i*.6,{x:c,z:l})});J(`roar`)}),2.7}return 1.5}(e,e.B.atk[e.ai++%e.B.atk.length])+(e.hp<e.max/2?.35:.85)),a<e.r+.6&&!e.leap&&Math.abs(r.y-e.base)<2.6&&(e.w-=t)<0&&(e.w=1.3,u5(C7(e.z)*1.3,e.pos)),function(e,t){let n=U.time,r=e.P,i=Math.min(1,e.mv||0),a=(e,n,i,a=12)=>{let o=r[e];o&&(o.rotation[n]=h_(o.rotation[n],o.userData.r[n]+i,a,t))};e.at=(e.at||0)+t;let o=Math.max(0,1-e.at/.9),s=e.act;e.ph+=t*(3+i*7);for(let t of[`L`,`R`])for(let n=0;n<4;n++){let r=t===`L`?1:-1;a(`leg${t}${n}`,`z`,Math.max(0,Math.sin(e.ph+n*1.7+(r>0?0:2.6)))*.24*r*(.25+i)),a(`leg${t}${n}`,`y`,Math.cos(e.ph+n*1.7+(r>0?0:2.6))*.2*(.2+i))}if(e.t===`wasp`){let c=Math.sin(n*46)*.65;r.wingL&&(r.wingL.rotation.z=c,r.wingR.rotation.z=-c),a(`tail`,`x`,Math.sin(n*2)*.12+(s===`fan`||s===`rain`?.9*o:0)),e.o.rotation.x=h_(e.o.rotation.x,e.dash?.5:i*.15,8,t)}if(e.t===`scorpion`){a(`tail`,`x`,s===`tail`?e.at<.45?-.5:.95*Math.max(0,1-(e.at-.45)*2.2):s===`rain`?-.3+Math.sin(n*16)*.12:Math.sin(n*1.7)*.1,20);let t=s===`sweep`?e.at<.6?.7:-.8*Math.max(0,1.6-e.at):0;a(`clawL`,`y`,t+Math.sin(n*2)*.1,16),a(`clawR`,`y`,-t-Math.sin(n*2+1)*.1,16)}if(e.t===`golem`){let t=s===`pound`&&e.at<.8?-2.6:s===`boulder`&&e.at<1.3?-2.2*Math.abs(Math.sin(e.at*4)):0;a(`armL`,`x`,t+Math.sin(e.ph)*.4*i,t?8:18),a(`armR`,`x`,t-Math.sin(e.ph)*.4*i,t?8:18),a(`legL`,`x`,-Math.sin(e.ph)*.5*i),a(`legR`,`x`,Math.sin(e.ph)*.5*i),a(`head`,`x`,Math.sin(n*1.4)*.05)}if(e.t===`beetle`&&(a(`head`,`x`,s===`charge`||s===`spikes`?.5*o:Math.sin(n*2)*.06),e.o.rotation.y=s===`nova`&&e.at<1.6?e.o.rotation.y+t*11:h_(e.o.rotation.y%6.283,0,6,t)),e.t===`spider`&&(e.o.rotation.x=h_(e.o.rotation.x,s===`web`?-.35*o:s===`pools`?.2*o:0,8,t)),e.t===`dragon`){let t=Math.sin(n*(e.leap?9:3.4))*(e.leap?.8:.42);a(`wingL`,`z`,t,20),a(`wingR`,`z`,-t,20),a(`neck`,`x`,s===`breath`?e.at<.9?-.35:.25:s===`fan`?.15*Math.sin(e.at*10):Math.sin(n*1.3)*.07,7),a(`neck`,`y`,s===`breath`?0:Math.sin(n*.8)*.15),a(`tail`,`y`,Math.sin(n*1.8)*.3+(s===`nova`?Math.sin(e.at*8)*.9*o:0))}}(e,i),!e.enr&&e.hp<e.max/2&&(e.enr=1,W(`toast`,`${e.B.n} öfkelendi!`),J(`roar`),U.shake=.5,lx(e.pos.x,e.pos.y+2,e.pos.z,50,{c:[`#ff3a2e`,e.B.c],sp:8,size:.8,b:2.2}))}var u9=[],d9=new F,f9=[];function p9(){let e=C4(),t=new Map(u9.map(e=>[e.d,e])),n=[];for(let r of e){let e=t.get(r);if(e&&e.id===r.id)t.delete(r),n.push(e);else{let t=dv(r.id),i=dv(r.id+`_wing`),a=new tn,o=i.clone(),s=new tn;i.castShadow=o.castShadow=!1;let c=i.position.clone();i.position.set(0,0,0),o.position.set(0,0,0);let l=new tn,u=new tn;l.add(i),l.position.copy(c),u.add(o),u.position.set(-c.x,c.y,c.z),u.scale.x=-1,s.add(t,l,u),a.add(s);let d=U.player.pos;a.position.set(d.x+G(-3,3),d.y+5,d.z+G(-3,3)),U.scene.add(a),e={d:r,id:r.id,t:n2[r.id],g:a,m:s,L:l,R:u,v:new F,ph:G(6.28),s:`follow`,w:G(1),cd:G(4,12),yaw:0},n.push(e)}e.g.scale.setScalar((.56+r.st*.05+e.t.r*.025)*(r.h?1.8:1))}for(let e of t.values())U.scene.remove(e.g);u9=n,U.beesE=u9}var m9=2.39996;function h9(e,t,n,r,i,a,o,s){if(!e)return 0;let c=0,l=0;if(e5(e,t,n,r,t=>{let n=t5(t,i);n>.02&&(c+=n*(t.el===o.t.el?1.5:1),l++,Math.random()<.35&&cx(t.x,t.y+.7,t.z,{c:e.z.fl[t.el],sp:1.5,vy:2.2,size:.3,life:.7,home:Math.random()<.5?U.player.pos:void 0}))}),!l)return 0;let u=T4(U.stats.tool.pow*e.z.val*U.stats.pollen*U.stats.beePollen*d3(o.d)*a*.5*(c/Math.sqrt(l)),e.z);return u&&W(`float`,{x:t,y:(s??e.list[0].y)+2.2,z:n,t:`+`+U.fmt(u),c:Ty[o.t.r].c,s:1.25}),u}var g9=e=>U.stats.tool.dmg*.34*e.t.atk*(1+(e.d.lv-1)*.12)*(1+e.d.st*.5)*U.stats.atk,_9=[],v9=(e,t)=>_9.push({t:e,f:t});function y9(e){let[t,n,r,i]=e.t.ab,a=e.F||Ex(U.player.pos.x,U.player.pos.z,U.player.pos.y),o=e.g.position,s=e.t.tr,c=o.x,l=o.z,u=a?a.z.sky?a.z.y:a.list[0].y:rb(c,l,o.y),d=U.player,f=g9(e),p=(e,t=c,n=l)=>t9(t,n,e);U.save.st.abilities++;let m=(e,t,n=c,r=l)=>{for(let i of p(e,n,r))n9(i,f*t,s)};switch(W(`float`,{x:c,y:o.y+1.3,z:l,t:e.t.an,c:s,s:.95,slow:1}),ux(c,u,l,2.5,s,.4,1.8),t){case`burst`:h9(a,c,l,n*1.6,.6,r*1.3,e),lx(c,u+1,l,22,{c:s,sp:4,size:.4,g:5});break;case`honey`:{let t=t3()*1.4*n*(.5+d3(e.d)*.2);E4(t),W(`float`,{x:c,y:o.y+2,z:l,t:`+`+U.fmt(t)+` 🍯`,c:`#ffc83a`,s:1.2}),lx(c,o.y,l,18,{c:`#ffa51f`,sp:2,g:9,size:.35});break}case`luck`:x4(`luck`,n,r,e.t.an,`🍀`),lx(c,u+1,l,20,{c:[`#5ae04a`,`#ffe14a`],t:`star`,sp:3,size:.4});break;case`boost`:x4(n,r,i,e.t.an,{pollen:`🌾`,speed:`💨`,beeSpeed:`🎵`,cap:`🎒`}[n]);for(let e=0;e<16;e++)cx(d.pos.x+Math.cos(e*.4)*1.6,d.pos.y+.3+e*.12,d.pos.z+Math.sin(e*.4)*1.6,{c:s,t:`star`,sp:.3,size:.5,vy:1,b:2});break;case`regrow`:a&&(n5(a,d.pos.x,d.pos.z,n),ux(d.pos.x,u,d.pos.z,n,`#7ae05a`,.8,1.6),lx(d.pos.x,u+.5,d.pos.z,34,{c:[`#7ae05a`,`#d4ff8a`],sp:n*.6,vy:2,size:.35,fy:.3}));break;case`heal`:d.hp=Math.min(U.stats.hp,d.hp+U.stats.hp*n),lx(d.pos.x,d.pos.y+1,d.pos.z,24,{c:[`#ff7a9a`,`#fff`],t:`star`,sp:1.5,vy:2.5,size:.5});break;case`convert`:{let e=U.save,t=Math.min(e.pollen,U.stats.capacity*n);t>0&&(e.pollen-=t,E4(t*U.stats.honey,!0),W(`float`,{x:c,y:o.y+2,z:l,t:`+`+U.fmt(t*U.stats.honey)+` 🍯`,c:`#ffc83a`,s:1.2})),lx(d.pos.x,d.pos.y+1.5,d.pos.z,20,{c:`#ffb01f`,sp:2.4,g:6,size:.36});break}case`slam`:e.s=`dive`,v9(.3,()=>{ux(c,u,l,n,s,.5,2),lx(c,u+.3,l,26,{c:[`#c8a070`,s],sp:5,g:14,size:.4}),m(n+1,r*2),h9(a,c,l,n,.5,1,e),J(`boom`),U.shake=Math.max(U.shake||0,.12)});break;case`freeze`:for(let e of p(12))e.frz=Math.max(e.frz||0,n*(e.boss?.35:1)),n9(e,f*r,s);ux(c,u,l,7,s,.7,2),lx(c,u+1.2,l,40,{c:[`#fff`,s],sp:6,size:.4,t:`star`,fy:.4}),h9(a,c,l,3.5,.5,1.1,e);break;case`burn`:for(let e of p(12).slice(0,3))e.burn=n,e.bd=f*r;for(let e=0;e<3;e++)v9(e*.12,()=>lx(c,u+.6+e*.3,l,14,{c:[`#ffe14a`,`#ff7a1f`,`#ff3a1f`],sp:2.6,vy:3,size:.6,b:2.2}));h9(a,c,l,3.2,.6,1.2,e);break;case`wave`:for(let t=0;t<3;t++)v9(t*.22,()=>{ux(c,u+.1,l,n*(.5+t*.25),s,.7,2),h9(a,c,l,n*(.5+t*.25),.35,r*.5,e),m(n*(.5+t*.25),r*.6)});break;case`dash`:{let t=p(16);for(let i=0;i<n;i++)v9(i*.09,()=>{let n=t.filter(e=>e.hp>0)[i%Math.max(1,t.length)],o=G(6.28),c=n?.pos?n.pos.x:d.pos.x+Math.cos(o)*G(2,6),l=n?.pos?n.pos.z:d.pos.z+Math.sin(o)*G(2,6);dx({x:e.g.position.x,y:e.g.position.y,z:e.g.position.z},{x:c,y:u+1,z:l},s,.07,.22),e.g.position.set(c,u+1.4,l),n?n9(n,f*r,s):h9(a,c,l,2.2,.6,r*.45,e),J(`swing`)});break}case`spores`:case`totem`:case`sunbeam`:f9.push({k:t,x:d.pos.x,z:d.pos.z,y:u,r:n*(t===`sunbeam`?.8:1),t:t===`sunbeam`?2.4:6,n:0,b:e,m:r||1,c:s,F:a});break;case`thorns`:for(let e=0;e<14;e++){let t=e*.449;cx(c,u+1,l,{c:s,t:`streak`,vx:Math.cos(t)*15,vz:Math.sin(t)*15,sp:.5,size:.9,life:.5,b:1.8})}m(n,r*1.6),h9(a,c,l,n*.5,.5,1.1,e);break;case`tokens`:S5(c,u,l,n,t3()*.7,s);break;case`bubbles`:for(let t=0;t<n;t++)v9(.25+t*.2,()=>{let t=d.pos.x+G(-6,6),n=d.pos.z+G(-6,6);lx(t,u+1,n,12,{c:[`#c4f0ff`,`#ffc4f0`,`#fff`],t:`ring`,sp:2,size:.7}),h9(a,t,n,2.6,.6,r*.6,e)});break;case`chain`:{let t={x:c,y:o.y,z:l},i=p(18),u=new Set;for(let o=0;o<n;o++)v9(o*.07,()=>{let n,c=i.filter(e=>e.hp>0)[o%3];if(c&&o%2==0)n={x:c.pos.x,y:c.pos.y+1,z:c.pos.z},n9(c,f*r*.7,s);else if(a){let i=__(a.list.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<9&&!u.has(e.i)).slice(0,60));if(!i)return;u.add(i.i),n={x:i.x,y:i.y+.6,z:i.z},h9(a,i.x,i.z,2,.8,r*.45,e)}else return;dx(t,n,s,.13),lx(n.x,n.y,n.z,8,{c:[s,`#fff`],sp:4,size:.35,b:2.2}),J(`zap`),t=n});U.flash=Math.max(U.flash||0,.12);break}case`shards`:case`meteor`:case`moonfall`:{let i=t===`shards`?n:t===`meteor`?n+2:n*.8,o=t===`moonfall`&&U.night>.5?2:1,c=t===`meteor`?[`#ffe14a`,`#ff5a1f`]:[s,`#fff`];for(let n=0;n<i;n++)v9(.1+n*.16,()=>{let i=p(18),l=i[n%Math.max(1,i.length)],m=l&&n%2?l.pos.x:d.pos.x+G(-7,7),h=l&&n%2?l.pos.z:d.pos.z+G(-7,7);for(let e=0;e<9;e++)cx(m+e*.5,u+1+e*1.6,h,{c,t:t===`meteor`?`dot`:`star`,sp:.3,vy:-9,vx:-4,size:.9-e*.06,life:.35,b:2.2});v9(.2,()=>{ux(m,u,h,3,s,.4,2.2),lx(m,u+.4,h,16,{c,sp:5,g:10,size:.45,b:2.2}),h9(a,m,h,2.8,.8,r*.45*o,e);for(let e of p(3,m,h))n9(e,f*r*.9*o,s);J(t===`meteor`?`boom`:`magic`)})});break}case`petals`:for(let e=0;e<46;e++){let t=e*.5,n=1+e*.13;cx(d.pos.x+Math.cos(t)*n,u+.5+e*.05,d.pos.z+Math.sin(t)*n,{c:[`#ffb0cc`,`#fff`,`#ff8fb5`],t:`petal`,vx:-Math.sin(t)*6,vz:Math.cos(t)*6,vy:1.5,sp:.5,size:.5,life:1.3,b:1.1})}h9(a,d.pos.x,d.pos.z,n*.7,.6,r,e),d.hp=Math.min(U.stats.hp,d.hp+U.stats.hp*.12),m(n,r);break;case`laser`:case`breath`:{let n=p(20)[0],i=n?Math.atan2(n.pos.x-c,n.pos.z-l):d.face,m=t===`breath`;for(let t=0;t<10;t++)v9(t*.05,()=>{let n=1.5+t*(m?.95:1.3),o=c+Math.sin(i)*n,d=l+Math.cos(i)*n;lx(o,u+.9,d,m?12:5,{c:m?[`#ffe14a`,`#ff7a1f`,`#ff3a1f`]:[s,`#fff`],sp:m?1+t*.35:.6,size:m?.7:.45,vx:Math.sin(i)*5,vz:Math.cos(i)*5,b:2.3,life:.5}),h9(a,o,d,m?1.4+t*.25:1.5,.6,r*.24,e);for(let e of p(2+(m?t*.2:0),o,d))n9(e,f*r*.4,s)});m||dx({x:c,y:o.y,z:l},{x:c+Math.sin(i)*14,y:u+.8,z:l+Math.cos(i)*14},s,.12,.5);break}case`drain`:{let t=p(14)[0];if(t){n9(t,f*n,s),d.hp=Math.min(U.stats.hp,d.hp+U.stats.hp*.15);for(let e=0;e<18;e++)cx(t.pos.x,t.pos.y+1,t.pos.z,{c:s,sp:2,life:1,home:d.pos,size:.4})}else h9(a,c,l,3.6,.7,1.4,e);break}case`magnet`:C5(n),ux(d.pos.x,u,d.pos.z,n,s,.8,1.5),h9(a,c,l,4,.5,1.4,e);break;case`shield`:d.inv=Math.max(d.inv,.01),d.shield=n,ux(d.pos.x,u,d.pos.z,3,s,.6,2.4);break;case`royal`:x4(`beePollen`,n,r,e.t.an,`👑`),x4(`atk`,n,r,e.t.an+` II`,`⚔️`),ux(d.pos.x,u,d.pos.z,8,s,.9,2),lx(d.pos.x,d.pos.y+3,d.pos.z,30,{c:s,t:`star`,sp:5,size:.5,b:2});break;case`hole`:f9.push({k:t,x:d.pos.x,z:d.pos.z,y:u,r:n,t:2.2,n:0,b:e,m:r,c:s,F:a});break;case`prism`:[`#ff4b5c`,`#ff9b3d`,`#ffe14a`,`#5be37a`,`#46b8ff`,`#9b6bff`,`#ff7ae0`].forEach((t,i)=>v9(i*.11,()=>{ux(d.pos.x,u+.1*i,d.pos.z,2+(n-2)*(i/6),t,.8,2.2),h9(a,d.pos.x,d.pos.z,2+(n-2)*(i/6),.22,r*.3,e),m(n,r*.3,d.pos.x,d.pos.z),J(`magic`)}));break;case`phoenix`:d.hp=U.stats.hp;for(let t=0;t<3;t++)v9(t*.2,()=>{ux(d.pos.x,u,d.pos.z,n*(.5+t*.25),t%2?`#ffe14a`:`#ff5a1f`,.7,2.6),lx(d.pos.x,u+.5,d.pos.z,34,{c:[`#ffe14a`,`#ff7a1f`,`#ff3a1f`],sp:8,vy:3,size:.7,b:2.4,fy:.4}),h9(a,d.pos.x,d.pos.z,n*(.5+t*.25),.5,r*.5,e),m(n,r*.7,d.pos.x,d.pos.z)});J(`boom`);break;case`time`:a&&n5(a,d.pos.x,d.pos.z,99);for(let t of u9)t!==e&&(t.cd*=.35);ux(d.pos.x,u,d.pos.z,n,s,1.1,2.2),x4(`pollen`,1.3,8,e.t.an,`⏳`);break;case`glitch`:for(let t=0;t<n;t++)v9(t*.08,()=>{let t=a&&__(a.list),n=t?t.x:d.pos.x+G(-9,9),i=t?t.z:d.pos.z+G(-9,9);e.g.position.set(n,u+1.2,i),lx(n,u+1,i,9,{c:[`#00ffa8`,`#ff2ad0`,`#00e0ff`,`#ffe600`],sp:3,size:.55,b:2}),h9(a,n,i,3,.9,r*.35,e);for(let e of p(5,n,i))n9(e,f*r*.4,s);J(`zap`)});break;case`legend`:a&&r5(a,d.pos);for(let t=0;t<4;t++)v9(t*.15,()=>{ux(d.pos.x,u,d.pos.z,n*(.4+t*.2),`#ffe88a`,.8,2.6),h9(a,d.pos.x,d.pos.z,n*(.4+t*.2),.45,r*.5,e)});lx(d.pos.x,u+3,d.pos.z,60,{c:[`#ffe14a`,`#fff`],t:`star`,sp:8,size:.6,b:2.4}),m(n,r,d.pos.x,d.pos.z),J(`rare`)}J(`magic`)}d_(`hive`,()=>p9());var b9=()=>U.save.st.time,x9=()=>d2.reduce((e,t)=>U.save.visited[t.id]?t:e,d2[0]),S9=(e,t=120)=>{let n=Math.max(t,t3()*e);return E4(n,!0),`${K(n)} bal`},C9=e=>(U.save.treats+=e,`${e} kurabiye`),w9=(e=0)=>{let t=f_(Math.floor((x9().i+e)/3),0,4);return U.save.eggs[t]++,i2[t].name},T9=(e,t,n,r,i=`#ffe14a`)=>W(`float`,{x:e,y:t,z:n,t:r,c:i,s:1.6,slow:1}),E9=[];U.places=E9;var eS=new L,tS=new se,nS=new ut,rS=new F,iS=new F;new V;var aS,oS={well:100,spring:200,titan:240,rune:360,tramp:45},sS=e=>(U.save.lm[e.i]||0)<=b9(),cS=e=>U.save.lm[e.i]=b9()+oS[e.k],lS=e=>Math.ceil(U.save.lm[e.i]-b9()),uS=[`#ff6a6a`,`#ffd84a`,`#5ad0ff`,`#7be05f`],dS=()=>Math.max(20,Math.round(t3()*4)),fS=()=>E9.filter(e=>e.k===`dock`),pS=e=>{let t=fS();return t[(t.indexOf(e)+1)%t.length]},mS=(e,t)=>{e.pads[t].g=1;let n=e.pads[t].m.position;ux(n.x,n.y+.2,n.z,2,uS[t],.5,2.2),J([`collect`,`ring`,`coin`,`magic`][t])};function hS(e,t,n){for(let n of e.pads)n.g=Math.max(0,n.g-t*1.7),n.m.material.color.copy(n.c).multiplyScalar(.5+n.g*1.5);let r=e.pz;if(!r)return;if(r.show){(r.t-=t)<0&&(r.k<r.q.length?(mS(e,r.q[r.k++]),r.t=.75):(r.show=0,W(`toast`,`🗿 Sıra sende!`)));return}if((r.T-=t)<0||Math.hypot(n.x-e.x,n.z-e.z)>16)return e.pz=null,W(`toast`,`🗿 Taşlar sustu. Tekrar deneyebilirsin.`);let i=e.pads.findIndex(e=>Math.hypot(n.x-e.m.position.x,n.z-e.m.position.z)<1.25&&n.y<e.m.position.y+1.2);if(i!==r.on&&(r.on=i,!(i<0))){if(mS(e,i),i!==r.q[r.i])return e.pz=null,J(`err`),W(`toast`,`🗿 Yanlış taş! Bilmeceyi yeniden başlat.`);++r.i===r.q.length&&(e.pz=null,cS(e),lx(e.x,e.y+2,e.z,70,{c:[`#7affd0`,`#fff`,`#ffe14a`],t:`star`,sp:6,vy:6,g:6,size:.6,life:1.5,b:2.2}),J(`rare`),W(`reward`,{t:`Bilmece Çözüldü!`,ic:`ic_star`,out:[S9(30,400),C9(5),w9()]}),g4())}}var gS=0,_S={fly:[`🦋 Altın Kelebek`,`Kelebeği 3 kez yakala!`,26],gift:[`🎁 Hediye Paketi`,`Paraşütle inen hediyeyi kap!`,26],twist:[`🌪️ Polen Hortumu`,`Hortumun içinde kal, çantan dolsun!`,15],queen:[`👑 Kraliçenin İzi`,`Işıklı 6 noktayı sırayla gez!`,26],rain:[`🍯 Bal Sağanağı`,`Gökten bal yağıyor, topla!`,11]},vS=``,yS=40;function bS(e){let t=U.player.pos,n=Ex(t.x,t.z,t.y);if(!n||U.ev)return!1;let r=n.z.sky?n.z.y:n.list[0].y,i=G(6.28),a={k:e,F:n,t:_S[e][2],n:0,a:i,o:[],x:n.x+Math.cos(i)*n.r*.5,z:n.z0+Math.sin(i)*n.r*.5,y:r},o=e=>{let t=dv(e);return U.scene.add(t),a.o.push(t),t};return e===`fly`&&o(`ev_fly`).scale.setScalar(1.7),e===`gift`&&(o(`ev_gift`),o(`ev_chute`),a.h=24),e===`queen`&&(a.p=Array.from({length:6},(e,t)=>{let r=i+t*2.2+G(-.3,.3),a=n.r*G(.35,.85);return[n.x+Math.cos(r)*a,n.z0+Math.sin(r)*a]}),o(`ic_crown`)),U.ev=a,vS=e,W(`banner`,_S[e][0],_S[e][1]),J(`magic`),!0}function xS(e){let t=U.ev;if(!t)return;if(t.o.forEach(e=>e.removeFromParent()),U.ev=null,yS=G(38,62),!e)return W(`toast`,`${_S[t.k][0]} bu kez kaçtı. Birazdan yenisi gelir!`);let n=U.save;n.st.events=(n.st.events||0)+1,_3(`event`,0,1),p3(12+n.lvl*5);let r=[S9(t.k===`twist`?6:12)];Math.random()<.55&&r.push(C9(2+Math.floor(x9().i/2))),(t.k===`gift`&&Math.random()<.3||Math.random()<.05)&&r.push(w9());let i=U.player.pos;lx(i.x,i.y+1.4,i.z,50,{c:[`#ffe14a`,`#fff`,`#ff9ad8`],t:`star`,sp:6,size:.55,b:2}),J(`quest`),W(`toast`,`${_S[t.k][0]}: <b>${r.join(`, `)}</b>`,`gold`)}var SS=e=>({pollen:`${f2[e.t]?.name}: ${K(e.amt)} polen topla`,kill:`${e.amt} düşman yen`,combo:`${e.amt} komboya ulaş`,gold:`${e.amt} Altın Çiçek topla`,event:`${e.amt} sürpriz olay kazan`,comb:`${e.amt} Kayıp Petek bul`,place:`Yeni bir keşif yeri bul`,race:`1 yarış bitir`,boss:`1 boss yen`,mini:`1 mini oyun oyna`})[e.k];function CS(){let e=U.save,t=d2.filter(t=>e.visited[t.id]&&U.beeCount>=t.need).pop()||d2[0],n=e.bty.n,r=[[`pollen`,t.id,U.stats.capacity*3],[`kill`,`any`,5+Math.min(7,t.i)],[`combo`,0,__([50,75,100])],[`gold`,0,1],[`event`,0,2],[`pollen`,t.id,U.stats.capacity*4]];Object.keys(e.lc).length<38&&r.push([`comb`,0,1]),Object.keys(e.lmF).length<E9.length&&r.push([`place`,0,1]),t.i>1&&r.push([`race`,`any`,1],[`boss`,`any`,1]),n>3&&r.push([`mini`,0,1]);let[i,a,o]=__(r.filter(t=>t[0]!==e.bty.k));U.player.combo=Math.min(U.player.combo||0,20),e.bty={k:i,t:a,amt:Math.round(o),v:0,n}}var wS=0,TS=-1,ES=0;d_(`btyDone`,()=>wS=1);var eC=0,tC=null,nC=()=>{let e=U.save.lastF,t=d2.find(t=>t.id===e)||d2[0];return{z:t,F:U.fields[t.id]}},rC=null,iC=(e,t,n)=>{c5(e,t,n),U.camSnap=!0,rC=null},aC=()=>{let{z:e,F:t}=nC();iC(t.x,t.z0,e.sky?e.y:void 0)};function oC(e){e!==!!U.afk&&(e&&(U.race||U.boss||U.ride)||(U.afk=e,tC=null,J(`click`),W(`toast`,e?`🤖 AFK farm açık. Yürüyünce kapanır.`:`AFK farm kapandı.`),e&&(U.save.set.agather=!0,aC())))}U.autoMove=(e,t,n)=>{if(!U.afk)return;if(e.mx||e.my||e.jumpEdge||U.race||U.ride)return oC(!1);if(U.player.dead){rC=null;return}let r=U.player.pos,i=rC&&Math.hypot(r.x-rC.x,r.z-rC.z)>12;if((rC||={x:0,z:0}).x=r.x,rC.z=r.z,i)return oC(!1);if(U.uiOpen||U.boss)return;let a=U.save,o=U.player.pos,{F:s}=nC();if(!tC&&a.pollen>=U.stats.capacity*.985){tC=1,iC(U.padPos.x,U.padPos.z,U.padPos.y);return}if(tC){a.pollen<1&&!U.converting&&(tC=null,aC());return}eC+=U.dt*.3;let c=s.x+Math.cos(eC)*s.r*.6-o.x,l=s.z0+Math.sin(eC)*s.r*.6-o.z,u=Math.hypot(c,l);if(u>s.r*2.5)return aC();u<1||(e.my=(t*c+n*l)/u,e.mx=(t*l-n*c)/u)};var sC=(e,t)=>E4(Math.max(t,t3()*e),!0),cC={HASANCICEK:[`Gümüş Yumurta + 10 kurabiye`,e=>{e.eggs[1]++,e.treats+=10}],BALKOVANI:[`Bol bal`,()=>sC(120,1500)],ARIGUCU:[`10 dk polen x1.5`,()=>x4(`pollen`,1.5,600,`Kod: Arı Gücü`,`🐝`)],SANSLIPET:[`10 dk şans x1.5`,()=>x4(`luck`,1.5,600,`Kod: Şanslı Pet`,`🍀`)]},lC=[2,5,10,15,25,40],uC=[e=>(e.treats+=8,`8 kurabiye`),e=>(e.eggs[1]++,i2[1].name),()=>(sC(90,1e3),`bol bal`),e=>(e.treats+=25,`25 kurabiye`),e=>(e.eggs[2]++,i2[2].name),e=>(e.jelly+=2,`2 Kraliyet Jölesi`)],dC=0,fC=0,pC={},mC,hC,gC,_C,vC,yC,bC=(e,t=``)=>pC[e]?`<img class="${t}" src="${pC[e]}" alt="" draggable="false">`:`<img class="${t}" data-ic="${e}" alt="" draggable="false">`;function xC(e,t){mC||function(){mC=new dn,hC=new uu(24,1,.05,200);let e=new _u(`#fff4dc`,2.9),t=new _u(`#9ac8ff`,1.3);e.position.set(-2,4,4),t.position.set(3,1,-3),mC.add(e,t,new Tl(`#ffffff`,`#c8a878`,1.7)),gC=new Ee(144,144,{type:c,samples:4}),_C=document.createElement(`canvas`),_C.width=_C.height=144,vC=_C.getContext(`2d`),yC=new Uint16Array(82944)}();let n=function(e){if(E0[e+`_wing`]){let t=new tn,n=dv(e+`_wing`),r=n.position.clone(),i=new tn,a=new tn,o=n.clone();return n.position.set(0,0,0),o.position.set(0,0,0),i.add(n),i.position.copy(r),i.rotation.z=.35,a.add(o),a.position.set(-r.x,r.y,r.z),a.scale.x=-1,a.rotation.z=-.35,t.add(dv(e),i,a),t}if(e===`chest_base`){let t=new tn,n=dv(`chest_lid`);return n.rotation.x=-.7,t.add(dv(e),n),t}if(/^wing_/.test(e)){let t=new tn,n=new tn,r=dv(e),i=dv(e);return r.position.set(.1,0,0),i.position.set(.1,0,0),n.add(i),n.scale.x=-1,t.add(r,n),t}if(/^boot_/.test(e)){let t=new tn,n=dv(e),r=dv(e);return n.position.set(.3,0,0),r.position.set(-.3,0,0),t.add(n,r),t}if(/^armor_\d$/.test(e)){let t=new tn,n=dv(e+`_t`),r=dv(e+`_s`),i=dv(e+`_s`);return n.position.set(0,0,0),r.position.set(.63,.74,0),i.position.set(-.63,.74,0),i.rotation.y=Math.PI,t.add(n,r,i),t}let t=dv(e);return t.position.set(0,0,0),t}(e),r=new tn;r.add(n),/^tool_/.test(e)&&n.rotation.set(0,0,-.7),mC.add(r),r.updateMatrixWorld(!0);let i=new En().setFromObject(r,!0),a=i.getCenter(new F),o=i.getSize(new F).length()/2||1,s=/^bag_/.test(e)?new F(-.55,.4,-1):/^(ic_|flag|tool_)/.test(e)?new F(.28,.2,1):new F(.5,.36,1);s.normalize();let l=o/Math.sin(hC.fov*Math.PI/360)*.86;hC.position.copy(a).addScaledVector(s,l),hC.lookAt(a),hC.near=l*.1,hC.far=l*4,hC.updateProjectionMatrix();let u=U.renderer,d=u.toneMapping;u.shadowMap.autoUpdate;let f=u.getClearAlpha(),p=u.getClearColor(new V);u.toneMapping=0,u.setRenderTarget(gC),u.setClearColor(0,0),u.clear(),u.render(mC,hC),u.readRenderTargetPixels(gC,0,0,144,144,yC),u.setRenderTarget(null),u.toneMapping=d,u.setClearColor(p,f),mC.remove(r);let m=vC.createImageData(144,144),h=m.data,g=ud.fromHalfFloat,_=144,v=0,y=144,b=0;for(let e=0;e<144;e++)for(let t=0;t<144;t++){let n=((143-e)*144+t)*4,r=(e*144+t)*4,i=Math.min(1,g(yC[n+3]));if(!(i<.004)){t<_&&(_=t),t>v&&(v=t),e<y&&(y=e),e>b&&(b=e);for(let e=0;e<3;e++){let t=g(yC[n+e])/i;t=t>.8?.8+(1-Math.exp(-(t-.8)*2))*.2:t,h[r+e]=255*(t<.0031?t*12.92:1.055*t**.4167-.055)}h[r+3]=i*255}}vC.putImageData(m,0,0);let x=Math.max(v-_,b-y)+4,S=document.createElement(`canvas`);return S.width=S.height=128,S.getContext(`2d`).drawImage(_C,(_+v)/2-x/2,(y+b)/2-x/2,x,x,2,2,124,124),S.toDataURL()}function SC(e=2){let t=document.querySelectorAll(`img[data-ic]`),n=0;for(let r of t){let t=r.dataset.ic;if(!pC[t]){if(n>=e)continue;n++;try{pC[t]=xC(t)}catch(e){console.error(`ikon`,t,e),pC[t]=`data:,`}}r.src=pC[t],r.removeAttribute(`data-ic`)}return n}var CC=pC,wC=null;function TC(){wC&&=(cancelAnimationFrame(wC.raf),clearTimeout(wC.t),wC.off?.(),null)}var EC=()=>{let e=new Date;return e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()},ew=()=>(U.save.daily?.d||0)<EC(),tw=[[`5 kurabiye`,e=>e.treats+=5],[`Sade Yumurta`,e=>e.eggs[0]++],[`Bol bal`,()=>E4(Math.max(500,t3()*90),!0)],[`Gümüş Yumurta`,e=>e.eggs[1]++],[`25 kurabiye`,e=>e.treats+=25],[`Altın Yumurta`,e=>e.eggs[2]++],[`2 Kraliyet Jölesi`,e=>e.jelly+=2]],nw=[`ic_treat`,`egg_0`,`ic_honey`,`egg_1`,`ic_treat`,`egg_2`,`ic_jelly`];function rw(e,t,n){let r=U.save,i=r.st.time,a=r.mg||={t:0,n:0};i-a.t>420&&(a.t=i,a.n=0),a.n++,n<=0&&(t=0);let o=[1,.8,.6][a.n-1]??.15,s=t?Math.max(20,t3()*45*t*o):0,c=Math.round(t*6*o);E4(s,!0),r.treats+=c,p3((20+r.lvl*9)*t*o),r.st.minis++,_3(`mini`,0,1),r.mini||={};let l=n>(r.mini[e]||0);return l&&(r.mini[e]=n),g4(),J(`quest`),`<div class="bx on" style="text-align:center"><h3>${l?`🏆 Yeni rekor! `:``}Skor: ${n}</h3><p>${s?`+${K(s)} bal`:`Bu kez ödül yok, bir daha dene!`}${o<.5&&s?` (art arda oynadın, birazdan ödül tekrar artar)`:``}${c?`, +${c} kurabiye`:``}</p></div>`}var iw={mem:[`Arı Hafızası`,`Aynı arıları eşleştir. Az hamle, çok ödül.`,`b_queen`],sim:[`Vızıltı Dansı`,`Arıların dansını izle, aynı sırayla tekrarla.`,`b_music`],cat:[`Bal Yağmuru`,`40 saniyede düşen balları yakala, dikenlerden kaç.`,`ic_honey`]},aw=(e,t)=>`<div class="gh"><span id="gl">${e}</span><span id="gr">${t}</span><button class="btn red sm" data-a="fun:back">Çık</button></div>`,ow=[`#ffd84a`,`#5ac8ff`,`#ff6a4a`,`#8fe06a`],sw=[`b_solar`,`b_aqua`,`b_ember`,`b_clover`],cw=[`collect`,`ring`,`coin`,`magic`];function lw(e){let t=document.querySelectorAll(`.sim button`)[e];t&&(t.classList.add(`l`),J(cw[e]),setTimeout(()=>t.classList.remove(`l`),280))}function uw(e){e.q.push(Math.random()*4|0),e.show=1,e.i=0;let t=document.getElementById(`gl`);t&&(t.textContent=`Adım: ${e.q.length}`);let n=document.getElementById(`gr`);n&&(n.textContent=`İzle!`);let r=0,i=Math.max(330,620-e.q.length*25),a=()=>{r<e.q.length?(lw(e.q[r++]),wC={t:setTimeout(a,i)}):(e.show=0,n&&(n.textContent=`Sıra sende!`))};wC={t:setTimeout(a,500)}}var dw=e=>document.querySelector(e),fw,pw,Z=null,mw=e=>String(e).replace(/[<>&"]/g,e=>({"<":`&lt;`,">":`&gt;`,"&":`&amp;`,'"':`&quot;`})[e]),hw={more:[`ic_star`,`Menü`],shop:[`ic_shop`,`Mağaza`],hive:[`ic_hive`,`Arı Kovanı`],inv:[`ic_bag`,`Çanta`],quests:[`ic_scroll`,`Görevler`],book:[`ic_book`,`Pet Koleksiyonu`],skill:[`ic_tree`,`Beceri Ağacı`],ach:[`ic_trophy`,`Başarımlar`],map:[`ic_map`,`Dünya Haritası`],code:[`ic_ticket`,`Kodlar`],fun:[`ic_dice`,`Eğlence Köşesi`],set:[`ic_gear`,`Ayarlar`],help:[`ic_star`,`Nasıl Oynanır?`],talk:[`ic_scroll`,``],confirm:[`ic_star`,`Emin misin?`]},Q=(e,t,n=`green`,r=``)=>`<button class="btn ${n}" data-a="${e}" ${r}>${t}</button>`,gw=(e,t,n=`ic_honey`)=>`${bC(n)}${K(e)}`,_w=e=>`★`.repeat(e),vw=()=>{let e=U.save;return`<div class="res"><span>${bC(`ic_honey`)}${K(e.honey)}</span><span title="Arı kurabiyesi">${bC(`ic_treat`)}${K(e.treats)}</span><span title="Kraliyet Jölesi">${bC(`ic_jelly`)}${e.jelly}</span></div>`},yw=e=>Z?.n===e;function bw(e,t,n){e===`shop`&&(t={arac:`tool`,canta:`mask`,yumurta:`egg`,dekor:`deco`}[t]||t),tT[e]&&(TC(),document.exitPointerLock?.(),Z={n:e,tab:t,...n||{}},U.uiOpen=!0,J(`open`),Sw(!0))}function xw(){if(Z){if(Z.n===`confirm`&&Z.back){let e=Z.back;Z=null,bw(e)}else TC(),Z=null,fw.hidden=!0,fw.innerHTML=``,U.uiOpen=!pw.hidden,J(`close`)}}function Sw(e){if(!Z)return;let t=[...fw.querySelectorAll(`[data-s]`)].map(e=>[e.dataset.s,e.scrollTop]),n=tT[Z.n](),[r,i]=hw[Z.n],a=n.tabs?`<div class="tabs">${n.tabs.map(([e,t])=>`<button data-a="tab:${e}" class="${e===Z.tab?`on`:``}">${t}</button>`).join(``)}</div>`:``;if(fw.innerHTML=`<div class="win ${n.s?`s`:``} ${e?``:`still`}" role="dialog" aria-label="${n.t||i}"><div class="wh">${bC(n.i||r)}<h2>${n.t||i}</h2>${n.nores?`<div class="res"></div>`:vw()}<button class="x" data-a="close" aria-label="Kapat">✕</button></div>${a}<div class="bd" data-s="b">${n.h.replace(/(\bx\d+)\.(\d)/g,`$1,$2`).replace(/(\d)\.(\d) m/g,`$1,$2 m`)}</div></div>`,fw.hidden=!1,n.f?.(),!e)for(let[e,n]of t){let t=fw.querySelector(`[data-s="${e}"]`);t&&(t.scrollTop=n)}}var Cw=[[`tool`,`Aletler`],[`bag`,`Çantalar`],[`mask`,`Maskeler`],[`boot`,`Botlar`],[`armor`,`Zırhlar`],[`wing`,`Kanatlar`],[`glider`,`Planörler`]],ww=(e,t,n)=>{let r=U.save,i=Cy[e][t],a=r.own[e].includes(t),o=r.eq[e]===t,s=e===`tool`||e===`bag`,c=!s||r.own[e].includes(t-1);return`<div class="card ${o?`eq`:a?`own`:c?``:`lock`}">${bC(i.m)}<h3>${i.name}</h3><p>${e===`tool`?`Güç ${K(i.pow)} · Alan ${i.r.toFixed(1)} m${i.desc?`<br>`+i.desc:``}`:e===`bag`?`Kapasite ${K(i.cap)}`:i.desc}</p>${o?s?Q(`noop`,`Kuşanıldı`,`off`):Q(`unequip:${e}`,`Çıkar`,`amber`):a?Q(`equip:${e}:${t}`,`Kuşan`,`blue`):c?Q(`buy:${e}:${t}`,gw(i.price),r.honey>=i.price?`green`:`off`):Q(`locked`,`🔒 Sıradaki değil`,`off`)}</div>`},Tw=()=>{let e=U.save;if(e.eq.wing<0)return``;let t=e.wingLv>=10;return`<div class="bx li">${bC(Cy.wing[e.eq.wing].m)}<div><h3>Kanat Yükseltmesi · Seviye ${e.wingLv}/10</h3><p>Her seviye hız +%1,2; her 3 seviyede bir +1 kanat çırpışı.</p></div>${t?Q(`noop`,`En üst seviye`,`off`):Q(`upwing`,gw(i3()),e.honey>=i3()?`green`:`off`)}</div>`},Ew=(e,t,n)=>{let r=U.save,i=e.price(r.bought[t]),a=e.w.map((e,t)=>[e,t]).filter(e=>e[0]).map(([e,t])=>`<span style="color:color-mix(in srgb,${Ty[t].c} 70%,#200)">${Ty[t].n} %${String(e).replace(`.`,`,`)}</span>`).join(` · `);return`<div class="card rar" style="--r:${Ty[Math.min(6,t+0)].c}">${bC(e.m)}<b class="n">${r.eggs[t]?`x`+r.eggs[t]:``}</b><h3>${e.name}</h3><p>${a}</p>${Q(`buyegg:${t}`,gw(i,0,e.cur===`jelly`?`ic_jelly`:`ic_honey`),(e.cur===`jelly`?r.jelly:r.honey)>=i?`green`:`off`)}${r.eggs[t]?`<div class="row" style="width:100%;flex-wrap:nowrap">${Q(`hatch:${t}:1`,`Aç`,`purple`)}${r.eggs[t]>1?Q(`hatch:${t}:5`,`${Math.min(5,r.eggs[t])} tane aç`,`purple`):``}${r.eggs[t]>5?Q(`hatch:${t}:150`,`Hepsi (${r.eggs[t]})`,`amber`):``}</div>`:``}</div>`},eT=e=>{let t=n2[e.id],n=Ty[t.r];return`<button class="card rar bee ${Z.sel===U.save.bees.indexOf(e)?`sel`:``}" style="--r:${n.c}" data-a="selbee:${U.save.bees.indexOf(e)}">${bC(e.id)}${e.a?`<i class="on">✓</i>`:``}<h3>${e.h?`🌟 DEV `:``}${t.name}</h3><span class="lv">Sv ${e.lv} ${e2[t.el]}${e.st?` <b class="stars">${_w(e.st)}</b>`:``}</span></button>`},tT={shop(){Z.tab||=`tool`,U.save;let e=Z.tab,t;return t=e===`egg`?`<div class="grid">${i2.map((e,t)=>Ew(e,t)).join(``)}</div>`:e===`deco`?rT():(e===`wing`?Tw():``)+`<div class="grid">${Cy[e].map((t,n)=>ww(e,n)).join(``)}</div>`,{h:t,tabs:[...Cw,[`egg`,`Yumurtalar`],[`deco`,`Süsler`]],f:()=>{if(Z.at!==e){Z.at=e;let t=fw.querySelector(`.bd .card:not(.own):not(.lock):not(.eq)`);t&&(e===`tool`||e===`bag`)&&(dw(`#modal .bd`).scrollTop=Math.max(0,t.offsetTop-dw(`#modal .bd`).offsetTop-170))}}}},inv(){Z.tab||=`tool`;let e=U.save,t=U.stats,n=Z.tab,r=Cw.some(e=>e[0]===n)?e.own[n].slice().sort((e,t)=>t-e):[];return{h:n===`stats`?`<div class="sets"><div class="bx"><h3>Toplama</h3><div class="st"><span>Alet gücü</span><b>${K(t.tool.pow)}</b><span>Polen çarpanı</span><b>x${t.pollen.toFixed(2)}</b><span>Bal çarpanı</span><b>x${t.honey.toFixed(2)}</b><span>Çanta</span><b>${K(t.capacity)}</b><span>Kritik şansı</span><b>%${Math.round(t.crit*100)}</b><span>Çiçek büyümesi</span><b>x${t.regen.toFixed(2)}</b><span>Dönüşüm hızı</span><b>x${t.convert.toFixed(2)}</b></div></div><div class="bx"><h3>Karakter</h3><div class="st"><span>Can</span><b>${t.hp}</b><span>Zırh</span><b>%${Math.round(t.armor*100)}</b><span>Hız</span><b>${t.speed.toFixed(1).replace(`.`,`,`)}</b><span>Hava çırpışı</span><b>${t.airJumps}</b><span>Şans</span><b>x${t.luck.toFixed(2)}</b><span>Arı saldırısı</span><b>x${t.atk.toFixed(2)}</b><span>Arı hızı</span><b>x${t.beeSpeed.toFixed(2)}</b></div></div><div class="bx"><h3>Macera</h3><div class="st"><span>Oynama süresi</span><b>${Math.floor(e.st.time/3600)} sa ${Math.floor(e.st.time%3600/60)} dk</b><span>Toplam polen</span><b>${K(e.st.pollen)}</b><span>Toplam bal</span><b>${K(e.st.honey)}</b><span>Yenilen düşman</span><b>${e.st.kills}</b><span>Yenilen boss</span><b>${e.st.bosses}</b><span>Yürünen yol</span><b>${K(e.st.dist)} m</b><span>Yeniden doğuş</span><b>${e.prestige}</b></div></div><div class="bx"><h3>Eşyalar</h3><div class="st"><span>Arı kurabiyesi</span><b>${K(e.treats)}</b><span>Kraliyet Jölesi</span><b>${e.jelly}</b>${i2.map((t,n)=>`<span>${t.name}</span><b>${e.eggs[n]}</b>`).join(``)}</div><div class="row" style="margin-top:9px">${Q(`menu:hive:eggs`,`Yumurta aç`,`purple sm`)}</div></div></div>`:(n===`wing`?Tw():``)+(r.length?`<div class="grid">${r.map(e=>ww(n,e)).join(``)}</div>`:`<div class="bx" style="text-align:center"><h3>Henüz ${wy[n].toLocaleLowerCase(`tr`)} yok</h3><p>Mağazadan alabilirsin.</p></div>`)+`<div class="row" style="justify-content:center;margin-top:12px">${Q(`menu:shop:`+n,`Mağazaya git`,`green`)}</div>`,tabs:[...Cw,[`stats`,`Durum`]]}},hive(){Z.tab||=U.save.eggs.some(e=>e)&&U.save.bees.length<2?`eggs`:`bees`;let e=U.save,t=Z.tab,n=C4().length,r;return t===`bees`?(Z.sel=Z.sel??0,r=`<div class="two"><div data-s="l"><div class="row sp" style="margin-bottom:9px"><b>Görevde ${n}/${e.slots} · Depoda ${e.bees.length}/150</b><div class="row">${Q(`best`,`En iyileri seç`,`blue sm`)}${e.slots<30?Q(`slot`,`Göz aç ${gw(a3())}`,e.honey>=a3()?`green sm`:`off sm`):``}</div></div><div class="grid bees">${[...U.save.bees].sort((e,t)=>t.a-e.a||d3(t)-d3(e)).map(eT).join(``)}</div></div>${function(){let e=U.save,t=e.bees[Z.sel];if(!t)return`<div class="det"><p>Ayrıntı için bir arı seç.</p></div>`;let n=n2[t.id],r=Ty[n.r],i=e.bees.filter(e=>e.id===t.id&&e.st===t.st).length,a=t.lv>=25;return`<div class="det" data-s="d">${bC(t.id)}<h3>${n.name}</h3><div class="row"><b style="padding:0 11px;border-radius:9px;color:#fff;background:${r.c};text-shadow:0 1px 1px #0008">${r.n}</b><b>${e2[n.el]} ${Ey[n.el]}</b><b class="stars">${_w(t.st)}</b></div><div class="pb"><i style="width:${a?100:t.xp/a2(t.lv)*100}%"></i><span>${a?`En üst seviye`:`Seviye ${t.lv} · ${K(t.xp)}/${K(a2(t.lv))}`}</span></div><p><b>${n.an}:</b> ${n.ad}</p><div class="st"><span>Polen gücü</span><b>${d3(t).toFixed(1).replace(`.`,`,`)}</b><span>Saldırı</span><b>${(n.atk*(1+(t.lv-1)*.12)*(1+t.st*.5)).toFixed(1).replace(`.`,`,`)}</b><span>Uçuş hızı</span><b>${n.spd.toFixed(2).replace(`.`,`,`)}</b></div><p style="color:#8a6a48;font-style:italic">“${n.lore}”</p><div class="row">${Q(`feed:1`,`${bC(`ic_treat`)}1`,e.treats&&!a?`amber sm`:`off sm`)}${Q(`feed:10`,`${bC(`ic_treat`)}10`,e.treats>=10&&!a?`amber sm`:`off sm`)}${Q(`feed:9999`,`Hepsini ver`,e.treats&&!a?`amber sm`:`off sm`)}</div><div class="row">${Q(`togglebee`,t.a?`Dinlendir`:`Göreve al`,`blue sm`)}${Q(`fuse`,t.st>=5?`5 yıldız`:`Kaynaştır ${Math.min(i,3)}/3`,u3(t)?`purple sm`:`off sm`)}</div>${Q(`release`,`Serbest bırak (+${3+n.r*6} kurabiye)`,`red sm`)}</div>`}()}</div>`):r=t===`eggs`?`<div class="grid">${i2.map((e,t)=>Ew(e,t)).join(``)}</div>`:t===`combo`?`<div class="sets">${u2.map(t=>{let n=U.combosOn.includes(t);return`<div class="bx ${n?`on`:``}" style="margin:0"><h3>${n?`✅ `:``}${e.combos[t.n],t.n}</h3><p>${t.d}</p><b>${t.bt}</b></div>`}).join(``)}</div>`:rT(),{h:r,tabs:[[`bees`,`Arılarım`],[`eggs`,`Yumurtalar`],[`combo`,`Uyum Bonusları`],[`deco`,`Süsleme`]]}},quests(){Z.tab||=`act`;let e=U.save,t=(e,t)=>{let n=t>=e.amt,r=x2[e.n];return`<div class="bx li ${n?`on`:``}">${bC(r.m)}<div><h3>${e.name}</h3><p>${C2(e,K)}</p><div class="pb"><i style="width:${Math.min(100,t/e.amt*100)}%"></i><span>${K(Math.min(t,e.amt))} / ${K(e.amt)}</span></div><p style="margin-top:3px">Ödül: ${nT(e.rw)}</p></div>${n?Q(`claim:`+e.i,`Ödülü al`):Q(`track:`+e.i,`Göster`,`blue`)}</div>`},n,r=Object.keys(e.q.done).length;if(Z.tab===`act`){n=Object.keys(e.q.act).map(e=>S2[e]).sort((t,n)=>(e.q.act[n.i]>=n.amt)-(e.q.act[t.i]>=t.amt)).map(n=>t(n,e.q.act[n.i])).join(``)||`<div class="bx"><h3>Aktif görev yok</h3><p>Haritadaki beyaz noktalı kişilerle konuş.</p></div>`;let r=b2.filter(t=>!t.shop&&!e.met[t.id]);r.length&&(n+=`<div class="bx"><h3>Tanışmadığın kişiler</h3><p>${r.map(t=>{let n=[...d2].sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z))[0];return n.secret&&!e.visited[n.id]?`???`:`${t.name} (${n.name})`}).join(`, `)}. Konuştuğunda yeni görevler verirler.</p></div>`)}else n=b2.filter(e=>!e.shop).map(t=>{let n=S2.filter(e=>e.n===t.id),r=n.filter(t=>e.q.done[t.i]).length;return`<div class="bx li">${bC(t.m)}<div><h3>${t.name}</h3><div class="pb"><i style="width:${r/n.length*100}%"></i><span>${r} / ${n.length} görev</span></div><p>${n.map(t=>e.q.done[t.i]?`✅ `+t.name:e.q.act[t.i]===void 0?``:`▶️ `+t.name).filter(Boolean).join(` · `)||`Henüz görev yok`}</p></div></div>`}).join(``);return{h:n,t:`Görevler ${r}/100`,tabs:[[`act`,`Aktif`],[`all`,`Görev Defteri`]]}},book(){let e=U.save,t=Object.keys(e.found).length;Z.tab||=`all`;let n=Z.tab===`all`?t2:t2.filter(e=>e.r===+Z.tab),r=Z.bk&&n2[Z.bk];return{h:`<div class="pb" style="margin-bottom:11px"><i style="width:${t/t2.length*100}%"></i><span>${t} / ${t2.length} arı keşfedildi</span></div><div class="two" style="height:calc(100% - 34px)"><div data-s="l"><div class="grid bees">${n.map(t=>`<button class="card rar bee ${e.found[t.id]?``:`unk`} ${Z.bk===t.id?`sel`:``}" style="--r:${Ty[t.r].c}" data-a="book:${t.id}">${bC(t.id)}<h3>${e.found[t.id]?t.name:`???`}</h3><span class="lv">${e.found[t.id]?`x${e.found[t.id]}`:Ty[t.r].n}</span></button>`).join(``)}</div></div><div class="det ${r&&!e.found[r.id]?`unk`:``}">${r?e.found[r.id]?`${bC(r.id)}<h3>${r.name}</h3><b style="padding:0 11px;border-radius:9px;color:#fff;background:${Ty[r.r].c}">${Ty[r.r].n} · ${Ty[r.r].en}</b><b>${e2[r.el]} ${Ey[r.el]}</b><p><b>${r.an}</b><br>${r.ad}</p><p style="font-style:italic">“${r.lore}”</p>`:`${bC(r.id)}<h3>???</h3><b>${Ty[r.r].n}</b><p>Bu arı şu yumurtalardan çıkabilir: ${i2.filter(e=>e.w[r.r]).map(e=>e.name).join(`, `)}.</p>`:`<p>Bir arı seç.</p>`}</div></div>`,tabs:[[`all`,`Hepsi`],...Ty.map((e,t)=>[String(t),e.n])]}},skill(){Z.tab||=`tree`;let e=U.save;if(Z.tab===`pres`){let t=m3(),n=e.honey>=t;return{h:`<div class="bx li">${bC(`ic_crown`)}<div><h3>Yeniden Doğuş ${e.prestige?`· ${e.prestige}. kez`:``}</h3><p>Balını, aletini, çantanı, maske, bot ve zırhlarını bırakıp daha güçlü başlarsın. <b>Arıların, kovan gözlerin, kanatların, planörün, seviyen, becerilerin, görevlerin ve koleksiyonun seninle kalır.</b></p></div></div><div class="sets"><div class="bx"><h3>Kazanacakların</h3><div class="st"><span>Kalıcı polen ve kapasite</span><b>+%60</b><span>Kalıcı bal</span><b>+%25</b><span>Kurabiye etkisi</span><b>+%30</b><span>Kraliyet Jölesi</span><b>+${h3()}</b><span>Kristal Yumurta</span><b>+1</b></div></div><div class="bx"><h3>Şu anki bonusun</h3><div class="st"><span>Polen ve kapasite</span><b>x${(1+e.prestige*.6).toFixed(1)}</b><span>Bal</span><b>x${(1+e.prestige*.25).toFixed(2)}</b></div></div></div><div class="pb"><i style="width:${Math.min(100,e.honey/t*100)}%"></i><span>${K(e.honey)} / ${K(t)} bal</span></div><div class="row" style="justify-content:center;margin-top:14px">${Q(`ask:prestige`,`Yeniden doğ`,n?`purple`:`off`)}</div>`,tabs:[[`tree`,`Beceriler`],[`pres`,`Yeniden Doğuş`]]}}let t=e4.find(e=>e.id===Z.sk)||e4[0],n=e=>[50+e.x*29,88+e.y*72],r=e.skills[t.id]||0;return{h:`<div class="bx li"><span style="font-size:38px">${t.ic}</span><div><h3>${t.n} ${r}/${t.max}</h3><p>${t.d} (seviye başına)${t.req&&!e.skills[t.req]?`. Önce <b>${e4.find(e=>e.id===t.req).n}</b> gerekli.`:``}</p></div><b>${e.sp} puan</b>${r>=t.max?Q(`noop`,`Tamam`,`off`):Q(`learn:`+t.id,`Öğren`,e.sp&&(!t.req||e.skills[t.req])?`green`:`off`)}${Q(`resetskills`,`Sıfırla ${bC(`ic_jelly`)}1`,`red sm`)}</div><div class="tree">${t4.map(([r,i],a)=>`<div class="br" style="--c:${i}"><h3>${r}</h3><svg>${e4.filter(e=>e.br===a&&e.req).map(t=>{let r=e4.find(e=>e.id===t.req),[i,a]=n(t),[o,s]=n(r);return`<line class="${e.skills[r.id]?`on`:``}" x1="${o}%" y1="${s}" x2="${i}%" y2="${a}"/>`}).join(``)}</svg>${e4.filter(e=>e.br===a).map(r=>{let i=e.skills[r.id]||0,[a,o]=n(r);return`<button class="sk ${!r.req||e.skills[r.req]?`av`:``} ${i>=r.max?`max`:``} ${r===t?`sel`:``}" style="left:${a}%;top:${o}px" title="${r.n}" data-a="sk:${r.id}">${r.ic}<i>${i}/${r.max}</i></button>`}).join(``)}</div>`).join(``)}</div>`,tabs:[[`tree`,`Beceriler`],[`pres`,`Yeniden Doğuş`]]}},ach(){let e=U.save;return{h:`<div class="sets">${T2.map(t=>{let n=e.achs[t.id]||0,r=e.st[t.stat]||0,i=t.t[Math.min(n,4)];return`<div class="bx li ${n>=5?`on`:``}" style="margin:0">${bC(t.ic)}<div><h3>${t.n}</h3><b class="stars">${_w(n)}<span style="color:#d8c8a8">${_w(5-n)}</span></b><p>${t.d}</p><div class="pb"><i style="width:${Math.min(100,r/i*100)}%"></i><span>${n>=5?`Tamamlandı`:`${K(r)} / ${K(i)}`}</span></div></div></div>`}).join(``)}</div>`,t:`Başarımlar ${Object.values(e.achs).reduce((e,t)=>e+t,0)}/${T2.length*5}`}},map(){let e=U.save;Z.tab;let t=U.player.pos;Z.tab||=t.x>700?`gal`:`earth`;let n=Z.tab===`gal`,r=d2.filter(e=>e.id===`galaksi`===n),i=(e,t)=>n?[(e-872)/256*100,(t-872)/256*100]:vT(e,t).map(e=>e/512*100),a=f2[Z.z]||r.find(e=>e===U.zone)||r[0],o=e.visited[a.id],s=a.secret&&!o,c=t.x>700===n,[l,u]=i(t.x,t.z),d=a4.map((e,t)=>[e,t]).filter(([e])=>d2.filter(t=>t.x>700==e.x>700).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z))[0]===a);return{h:`<div class="two"><div style="overflow:hidden"><div class="map"><p class="mst">🧭 Keşif yeri ${Object.keys(e.lmF).length}/${U.places.length} · 🍯 Kayıp petek ${Object.keys(e.lc).length}/40</p><canvas></canvas>${r.map(t=>{let[n,r]=i(t.x,t.z),o=e.visited[t.id],s=t.secret&&!o;return`<button class="pin ${o?``:`no`} ${t===a?`sel`:``}" style="left:${n}%;top:${r}%" data-a="zone:${t.id}">${s?`❔`:t.icon}<span>${s?`???`:t.name}</span></button>`}).join(``)}${n?``:U.places.map(t=>{let[n,r]=i(t.x,t.z),a=e.lmF[t.i];return`<button class="lmp ${a?`on`:``}" style="left:${n}%;top:${r}%" data-a="lmway:${t.i}" aria-label="${a?t.n:`Keşfedilmemiş yer`}" title="${a?t.n:`Keşfedilmemiş yer`}">${a?wb[t.k][0]:`?`}</button>`}).join(``)}${c?`<i class="me" style="left:${l}%;top:${u}%"></i>`:``}</div></div><div class="det"><div style="font-size:58px;line-height:1">${s?`❔`:a.icon}</div><h3>${s?`???`:a.name}</h3>${s?`<p>Eski bir efsane, suyun gizlediği bir kapıdan söz eder. Nehrin doğduğu yere bak.</p>`:`<div class="st"><span>Gereken arı</span><b>${a.need} (sende ${U.beeCount})</b><span>Polen değeri</span><b>x${K(a.val)}</b>${a.boss?`<span>Boss</span><b>${v7[a.boss].n}</b>`:``}<span>Gizli sandık</span><b>${d.filter(([,t])=>e.chests[t]).length}/${d.length}</b></div><div class="row">${a.fl.map((e,t)=>`<span style="padding:0 9px;border-radius:9px;background:${e};border:2px solid var(--ink);font-size:13px">${e2[t]} ${Ey[t]}</span>`).join(``)}</div>`}${o?Q(`travel:`+a.id,`Işınlan`,U.beeCount>=a.need&&!U.race&&!U.boss?`green`:`off`):s?``:Q(`waypoint:`+a.id,`Yolu göster`,`blue`)}${Q(`home`,`Kovana dön`,U.race?`off`:`amber`)}</div></div>`,f(){let e=fw.querySelector(`.map canvas`),t=n?yT:_T;e.width=t.width,e.height=t.height,e.getContext(`2d`).drawImage(t,0,0)},tabs:[[`earth`,`Yeryüzü ve Gökyüzü`],[`gal`,`Galaksi`]]}},fun(){return function(e){if(e.game===`mem`)return function(e){if(!e.st){let t=[...t2].sort(()=>Math.random()-.5).slice(0,8);e.st={c:[...t,...t].map(e=>({id:e.id})).sort(()=>Math.random()-.5),o:[],m:0}}let t=e.st;return{s:1,t:`Arı Hafızası`,nores:1,h:aw(`Hamle: ${t.m}`,`${t.c.filter(e=>e.k).length/2}/8`)+`<div class="mem">${t.c.map((e,t)=>`<button class="${e.k?`k`:e.f?`f`:``}" data-a="fun:flip:${t}" aria-label="Kart ${t+1}">${bC(e.id)}<em>🐝</em></button>`).join(``)}</div>`}}(e);if(e.game===`sim`)return function(e){let t=!e.st;return t&&(e.st={q:[],i:0,show:1}),{s:1,t:`Vızıltı Dansı`,nores:1,h:aw(`Adım: 1`,`İzle!`)+`<div class="sim">${ow.map((e,t)=>`<button style="--c:${e}" data-a="fun:pad:${t}" aria-label="Arı ${t+1}">${bC(sw[t])}</button>`).join(``)}</div>`,f:()=>t&&uw(e.st)}}(e);if(e.game===`cat`)return function(e){return{s:1,t:`Bal Yağmuru`,nores:1,h:aw(`Skor: 0`,`40`)+`<canvas id="cg" width="540" height="420"></canvas>`,f(){let t=document.getElementById(`cg`),n=t.getContext(`2d`),r={};for(let e of[`ic_honey`,`ic_jelly`,`ic_bag`,`ic_treat`]){r[e]=new Image;let t=()=>CC[e]?r[e].src=CC[e]:setTimeout(t,100);t()}let i=270,a=270,o=0,s=40,c=0,l=[],u=[],d=performance.now(),f=0,p=e=>{let n=t.getBoundingClientRect();a=(e.clientX-n.left)/n.width*540};t.addEventListener(`pointermove`,p),t.addEventListener(`pointerdown`,p);let m=new Image;m.dataset.ic=`ic_jelly`;for(let e of Object.keys(r))if(!CC[e]){let n=document.createElement(`img`);n.dataset.ic=e,n.style.display=`none`,t.after(n)}wC={};let h=t=>{let p=Math.min(.05,(t-d)/1e3);if(d=t,s-=p,i+=(a-i)*Math.min(1,p*14),(c-=p)<0){c=.22+s*.011;let e=Math.random();l.push({x:G(30,510),y:-30,v:G(150,230)+(40-s)*4.5,k:e<.2?`x`:e<.28?`ic_jelly`:e<.4?`ic_treat`:`ic_honey`,r:G(6)})}let m=n.createLinearGradient(0,0,0,420);m.addColorStop(0,`#6ac4f4`),m.addColorStop(.75,`#d8f2ff`),m.addColorStop(.76,`#7cc84a`),m.addColorStop(1,`#4f9f33`),n.fillStyle=m,n.save(),f>0&&(f-=p,n.translate(G(-6,6),G(-6,6))),n.fillRect(-8,-8,560,440);for(let e of l){if(e.y+=e.v*p,e.y>340&&e.y<392&&Math.abs(e.x-i)<48){if(e.d=1,e.k===`x`)o=Math.max(0,o-5),f=.25,J(`hurt`);else{let t=e.k===`ic_jelly`?5:e.k===`ic_treat`?2:1;o+=t,J(`coin`),u.push({x:e.x,y:335,t:.7,s:`+`+t})}}if(e.k===`x`){n.save(),n.translate(e.x,e.y),n.rotate(e.r+t/400),n.fillStyle=`#3f6f34`,n.strokeStyle=`#1f3a1a`,n.lineWidth=3,n.beginPath();for(let e=0;e<16;e++){let t=e%2?11:22,r=e/16*6.283;n.lineTo(Math.cos(r)*t,Math.sin(r)*t)}n.closePath(),n.fill(),n.stroke(),n.restore()}else r[e.k].complete&&r[e.k].naturalWidth&&n.drawImage(r[e.k],e.x-23,e.y-23,46,46)}l=l.filter(e=>!e.d&&e.y<450),r.ic_bag.complete&&r.ic_bag.naturalWidth&&n.drawImage(r.ic_bag,i-48,326,96,96),n.font=`800 25px Baloo,sans-serif`,n.textAlign=`center`;for(let e of u)e.t-=p,e.y-=60*p,n.globalAlpha=Math.max(0,e.t/.7),n.strokeStyle=`#3d230e`,n.lineWidth=5,n.strokeText(e.s,e.x,e.y),n.fillStyle=`#ffe14a`,n.fillText(e.s,e.x,e.y);n.globalAlpha=1,u=u.filter(e=>e.t>0),n.restore();let g=document.getElementById(`gl`);if(g){if(g.textContent=`Skor: ${o}`,document.getElementById(`gr`).textContent=Math.ceil(s)+` sn`,s<=0){e.msg=rw(`cat`,f_(o/70,.1,1.5),o),TC(),e.game=null;let{draw:t}=U._menu;t()}else wC&&(wC.raf=requestAnimationFrame(h))}};wC.raf=requestAnimationFrame(h)}}}(e);let t=U.save,n=t.daily||{d:0,n:0},r=ew(),i=n.n%7;return{h:`${e.msg||``}<div class="bx"><h3>Günlük Hediye</h3><p>Her gün bir hediye. Gün kaçırsan da sıran kaybolmaz.</p><div class="row" style="margin:9px 0">${tw.map((e,t)=>{let a=r?t<i:t<=(n.n-1)%7;return`<div class="card ${a?`own`:r&&t===i?`eq`:``}" style="flex:1;min-width:94px;padding:6px">${bC(nw[t])}<h3>${a?`✅`:e[0]}</h3></div>`}).join(``)}</div><div class="row" style="justify-content:center"><button class="btn ${r?`green`:`off`}" data-a="fun:daily">${r?`Hediyeyi al`:`Yarın yeni hediye`}</button></div></div><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${Object.entries(iw).map(([e,n])=>`<div class="card">${bC(n[2])}<h3>${n[0]}</h3><p>${n[1]}<br>Rekor: ${t.mini?.[e]||0}</p><button class="btn blue" data-a="fun:start:${e}">Oyna</button></div>`).join(``)}</div>`}}(Z)},more(){return{s:1,h:`<div class="more">${[[`inv`,`ic_bag`,`Çanta ve kıyafet`],[`book`,`ic_book`,`Pet koleksiyonu`],[`skill`,`ic_tree`,`Beceriler`,U.save.sp],[`ach`,`ic_trophy`,`Başarımlar`],[`code`,`ic_ticket`,`Kod gir`],[`fun`,`ic_dice`,`Mini oyunlar`,U.dailyReady?.()?`!`:0],[`set`,`ic_gear`,`Ayarlar`],[`help`,`ic_scroll`,`Nasıl oynanır?`]].map(([e,t,n,r])=>`<button data-a="menu:${e}">${bC(t)}<b>${n}</b>${r?`<i>${r}</i>`:``}</button>`).join(``)}</div>`}},code(){let e=fC<lC.length?Math.ceil(lC[fC]*60-dC):0;return{s:1,t:`Kodlar ve hediyeler`,h:`<div class="bx"><h3>Kod gir</h3><div class="row" style="margin:8px 0"><input id="codein" maxlength="20" placeholder="KOD" aria-label="Kod">${Q(`redeem`,`Kullan`,`green`)}</div><p>${Z.msg||`İlk kodun: <b>HASANCICEK</b>`}</p></div><div class="bx"><h3>Süre hediyesi</h3><p>${e>0?`Sıradaki hediye ${Math.ceil(e/60)} dakika sonra. Oynamaya devam et!`:`Bu oturumun bütün hediyelerini aldın.`}</p></div>`}},set(){let e=U.save.set,t=(t,n)=>`<label>${n}<button class="sw ${e[t]!==!1&&e[t]?`on`:``}" data-a="sw:${t}" role="switch" aria-checked="${!!e[t]}" aria-label="${n}"></button></label>`,n=(t,n,r,i)=>`<label>${n}<input type="range" data-r="${t}" min="${r}" max="${i}" step="0.05" value="${e[t]}"></label>`;return U.draw,{h:`<div class="sets"><div class="bx"><h3>Hesabım</h3><p>Giriş ya da şifre yok. Hesabın bu cihazdaki tarayıcıda durur.</p><div class="row" style="margin:8px 0"><input id="accn" maxlength="16" value="${U.save.acc.name}" aria-label="Oyuncu adı">${Q(`rename`,`Adı kaydet`,`green sm`)}</div><p>Hesap no: <b>${U.save.acc.id}</b></p></div><div class="bx"><h3>Grafik</h3><div class="seg" style="margin:8px 0">${Object.entries(Cv).map(([e,t])=>Q(`gfx:`+e,t.label,U.gfxId===e?`green sm`:`off sm`)).join(``)}</div>${t(`auto`,`Otomatik çözünürlük (akıcılık için)`)}${t(`fps`,`FPS sayacı`)}${t(`shake`,`Kamera sarsıntısı`)}${Q(`full`,`Tam ekran`,`blue sm`)}</div><div class="bx"><h3>Ses</h3>${n(`music`,`Müzik`,0,1)}${n(`sfx`,`Efektler`,0,1)}</div><div class="bx"><h3>Kontrol</h3>${n(`sens`,`Kamera hassasiyeti`,.2,3)}${t(`agather`,`Tarlada otomatik topla`)}${t(`invY`,`Dikey ekseni ters çevir`)}${t(`lock`,`Sağ tıkta fareyi kilitle`)}${Q(`menu:help`,`Tuşları göster`,`blue sm`)}</div><div class="bx"><h3>Kayıt</h3><p>Oyun 12 saniyede bir ve sekme kapanırken kendiliğinden kaydedilir. ${U.saveOk===!1?`<b style="color:#c33">Tarayıcın kaydı engelliyor, dosyaya aktar!</b>`:``}</p><div class="row" style="margin-top:8px">${Q(`save`,`Şimdi kaydet`,`green sm`)}${Q(`export`,`Dışa aktar`,`blue sm`)}${Q(`import`,`İçe aktar`,`amber sm`)}${Q(`ask:wipe`,`Sıfırla`,`red sm`)}</div><input type="file" id="imp" accept=".json,application/json" hidden></div></div>`,nores:!U.started}},help(){return{h:`<div class="sets"><div class="bx"><h3>Bilgisayar</h3><div class="keys"><kbd>WASD</kbd><span>Yürü</span><kbd>Shift</kbd><span>Koş</span><kbd>Space</kbd><span>Zıpla; havada kanat çırp, basılı tutunca planörle süzül</span><kbd>Q</kbd><span>Atıl</span><kbd>Sol tık</kbd><span>Polen topla ve saldır (basılı tut)</span><kbd>Sağ tık</kbd><span>Kamerayı çevir</span><kbd>Tekerlek</kbd><span>Yakınlaş, uzaklaş</span><kbd>E</kbd><span>Etkileşim</span><kbd>Esc</kbd><span>Menü / kapat</span></div></div><div class="bx"><h3>Oyunun özü</h3><p>1. Tarlada gez. Polen kendiliğinden toplanır, petlerin yardım eder.<br>2. Çanta dolunca <b>Kovana git</b> düğmesine bas. Polen bala dönüşür.<br>3. Balla alet, çanta ve yumurta al. Arı sayın arttıkça yeni bölgeler açılır.</p><h3 style="margin-top:8px">İpuçları</h3><p>• Çiçek renkleri üç ögedir: ☀️ Güneş, 💧 Çiy, 🔥 Köz. Arılar kendi ögesinden +%50 toplar.<br>• Durmadan topla: kombo poleni artırır, her 50 komboda <b>Nektar Dalgası</b> tüm tarlayı doldurur.<br>• <b>Altın Çiçek</b> açınca hemen vur.<br>• Aynı arıdan üç tane, yıldızlı tek arıya kaynaşır.<br>• Belli arıları birlikte görevlendirmek uyum bonusu verir.<br>• Bosslar kırmızı alan gösterir; <b>Q</b> ile kaç.</p></div><div class="bx"><h3>Telefon ve tablet</h3><p>Sol çubukla yürü, ekranı sürükleyerek bak, iki parmakla yakınlaş. Sarı düğmeye basılı tutarak topla. Yatay ekran önerilir.</p></div></div>`,nores:!U.started}},talk(){let e=Z.npc,t=U.save,n=S2.filter(n=>n.n===e.id&&t.q.act[n.i]!==void 0),r=S2.filter(n=>n.n===e.id&&t.q.done[n.i]).length===S2.filter(t=>t.n===e.id).length;return{s:1,i:e.m,t:e.name,h:`<div class="bx"><p style="font-size:17px">${r?`Bütün işlerimi hallettin. Bu diyar sana minnettar, efsane arıcı!`:n.some(e=>t.q.act[e.i]>=e.amt)?`İşte bu! Ödülünü hak ettin.`:e.hi}</p></div>${n.map(e=>{let n=t.q.act[e.i],r=n>=e.amt;return`<div class="bx ${r?`on`:``}"><h3>${e.name}</h3><p>${C2(e,K)}</p><div class="pb"><i style="width:${Math.min(100,n/e.amt*100)}%"></i><span>${K(Math.min(n,e.amt))} / ${K(e.amt)}</span></div><p style="margin:5px 0">Ödül: ${nT(e.rw)}</p>${r?Q(`claim:`+e.i,`Ödülü al`):Q(`track:`+e.i,`Yolu göster`,`blue`)}</div>`}).join(``)}<div class="row" style="justify-content:center">${Q(`close`,`Görüşürüz`,`amber`)}</div>`}},confirm(){let e={prestige:[`Yeniden doğacaksın. Balın, aletlerin, çantan, maske, bot ve zırhların sıfırlanır.`,`Evet, yeniden doğ`,`purple`],wipe:[`Bütün ilerlemen kalıcı olarak silinir. Önce dışa aktarmanı öneririz.`,`Her şeyi sil`,`red`],release:[`Bu arı kovandan ayrılacak ve geri gelmeyecek.`,`Serbest bırak`,`red`]}[Z.tab];return{s:1,nores:1,h:`<div class="bx"><p style="font-size:17px">${e[0]}</p></div><div class="row" style="justify-content:center">${Q(`yes:`+Z.tab,e[1],e[2])}${Q(`close`,`Vazgeç`,`amber`)}</div>`}}},nT=e=>[e.x&&`${K(e.x)} TP`,e.hh&&`en az ${K(e.hh)} bal`,e.t&&`${e.t} kurabiye`,e.e!==void 0&&i2[e.e].name,e.j&&`${e.j} Kraliyet Jölesi`].filter(Boolean).join(`, `);function rT(){let e=U.save;Z.slot??=0;let t=e.deco[Z.slot];return`<div class="bx"><h3>Bahçe yeri seç</h3><p>Kovanının çevresinde ${c4.length} yer var. Yerleştirilen her süs kalıcı bonus verir.</p><div class="row" style="margin-top:7px">${c4.map((t,n)=>`<button class="btn sm ${Z.slot===n?`green`:`off`}" data-a="dslot:${n}">${n+1}${e.deco[n]===void 0?``:` ●`}</button>`).join(``)}${t===void 0?``:Q(`undeco`,`${o4[t].name}: kaldır`,`red sm`)}</div></div><div class="grid">${o4.map((t,n)=>{let r=e.decoOwn.includes(n),i=Object.values(e.deco).includes(n);return`<div class="card ${i?`eq`:r?`own`:``}">${bC(t.m)}<h3>${t.name}</h3><p>${t.desc}</p>${i?Q(`noop`,`Yerleşti`,`off`):r?Q(`deco:`+n,`Buraya koy`,`blue`):Q(`buydeco:`+n,gw(t.price),e.honey>=t.price?`green`:`off`)}</div>`}).join(``)}</div><div class="bx" style="margin-top:12px"><h3>Kovan rengi</h3><div class="row" style="margin-top:7px">${s4.map(([t,n],r)=>`<button class="btn sm" style="--a:${n};--b:${n};${e.theme===r?`outline:4px solid var(--ink)`:``}" data-a="theme:${r}">${t}</button>`).join(``)}</div></div>`}var iT=[],aT=(e,t)=>{let n=i2[e].w,r=n[t]/n.reduce((e,t)=>e+t,0)/t2.filter(e=>e.r===t).length;return r>=.01?`%${(r*100).toFixed(1).replace(`.`,`,`)}`:`${K(Math.round(1/r))}'de 1`};function oT(){let e=iT.shift();if(!e){pw.hidden=!0,U.uiOpen=!!Z,Sw();return}let{b:t,d:n,isNew:r,egg:i}=e,a=Ty[n.r];U.uiOpen=!0,pw.hidden=!1,J(`egg`),pw.innerHTML=`<div class="hatch" style="--r:${a.c}"><img class="egg" data-ic="egg_${i}"><h1>Çatlıyor...</h1></div>`;let o=0,s=()=>{o||(o=1,J(n.r>=2||t.h?`rare`:`quest`),pw.innerHTML=`<div class="hatch" style="--r:${a.c}"><div class="rays"></div>${bC(n.id,`beei`)}${r?`<div class="new">YENİ ARI!</div>`:``}<h1>${t.h?`🌟 DEV `:``}${n.name}</h1>${t.h?`<div class="new">DEV PET! 3 KAT GÜÇ</div>`:``}<h3>${a.n}</h3><p><b>Çıkma şansı: ${aT(i,n.r)}</b></p><p>${e2[n.el]} <b>${n.an}:</b> ${n.ad}</p>${Q(`hnext`,iT.length?`Sıradaki (${iT.length})`:`Harika!`,`green`)}</div>`)};pw._skip=s,setTimeout(s,e.fast?450:1100)}function sT(e){pw.hidden?(U.uiOpen=!0,document.exitPointerLock?.(),pw.hidden=!1,pw._skip=null,pw.innerHTML=`<div class="hatch" style="--r:#ffc93a"><div class="rays"></div>${bC(e.ic,`beei`)}<h1>${e.t}</h1><p style="font-size:21px">${e.out.join(`<br>`)}</p>${Q(`rclose`,`Topla!`,`green`)}</div>`,J(`chest`)):cT.push(e)}var cT=[];function lT(e){let t=U.save;t.met[e.id]||(t.met[e.id]=1,b3(),W(`toast`,`🤝 ${e.name} ile tanıştın!`)),bw(`talk`,null,{npc:e})}function uT(e){bw(`confirm`,e,{back:Z?.n,sel:Z?.sel})}var dT={play:()=>U.play(),close:xw,afk:()=>{xw(),oC(!U.afk)},redeem:()=>{Z.msg=function(e){let t=String(e||``).trim().toLocaleUpperCase(`tr`).replace(/İ/g,`I`).replace(/Ç/g,`C`).replace(/Ü/g,`U`).replace(/Ş/g,`S`).replace(/\s/g,``),n=cC[t],r=U.save;return!n||!Object.hasOwn(cC,t)?`Böyle bir kod yok.`:r.codes[t]?`Bu kodu zaten kullandın.`:(r.codes[t]=1,n[1](r),J(`chest`),g4(),`🎁 ${n[0]} kazandın!`)}(document.getElementById(`codein`)?.value),Sw()},bty:()=>function(){let e=U.save,t=e.bty,n=U.player.pos,r=e=>e.sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z))[0],i=f2[t.t]||x9(),a=null;if(t.k===`comb`)a=r(U.combPos.filter((t,n)=>!e.lc[n]).map(e=>({x:e[0],y:e[1]+3,z:e[2],l:`Kayıp Petek`})));else if(t.k===`place`)a=r(E9.filter(t=>!e.lmF[t.i]).map(e=>({x:e.x,y:e.y+3,z:e.z,l:`Keşif yeri`})));else if(t.k===`race`||t.k===`boss`)a=r(U.spots.filter(e=>e[t.k]&&U.beeCount>=(e.race?.need??d2.find(t=>t.boss===e.boss)?.need??0)).map(e=>({x:e.x,y:e.y+3,z:e.z,l:t.k===`race`?`Yarış`:`Boss`})));else if(t.k===`mini`)return U._menu.A.menu(`fun`,``);else a={x:i.field.x,y:i.y+4,z:i.field.z,l:i.name};a&&(U.way={...a,q:-1},W(`toast`,`📍 İşaretçi: ${a.l}`))}(),lmway:e=>{let t=U.places[e];U.way={x:t.x,y:t.y+3,z:t.z,l:U.save.lmF[e]?t.n:`Keşif yeri`,q:-1},J(`click`),xw()},noop:()=>J(`click`),locked:()=>{J(`err`),TT(`Önce bir önceki seviyeyi satın al.`)},menu:(e,t)=>{Z?.n===e&&!t?xw():bw(e,t)},tab:e=>{TC(),Object.assign(Z,{tab:e,game:null}),J(`click`),Sw();let t=dw(`#modal .bd`);t&&(t.scrollTop=0)},dash:_7,quitRace:()=>p7(!1),buy:(e,t)=>{(function(e,t){let n=U.save,r=Cy[e][t];return r?n.own[e].includes(t)?(r3(e,t),!0):(e===`tool`||e===`bag`)&&!n.own[e].includes(t-1)&&t>0?(J(`err`),W(`toast`,`Önce bir önceki seviyeyi satın almalısın.`),!1):e3(r.price)?(n.own[e].push(t),_3(`buy`,e,1),e!==`tool`&&e!==`bag`&&_3(`gear`,0,1),J(`buy`),r3(e,t,!0),W(`bought`,r),g4(),!0):!1:!1})(e,+t),Sw()},equip:(e,t)=>{r3(e,+t),Sw()},unequip:e=>{r3(e,-1),Sw()},upwing:()=>{U.save.wingLv>=10||!e3(i3())||(U.save.wingLv++,J(`level`),w4()),Sw()},slot:()=>{(function(){let e=U.save;if(e.slots>=30||!e3(a3()))return!1;e.slots++;let t=e.bees.find(e=>!e.a);return t&&(t.a=1),w4(),_3(`slots`,0,e.slots,!0),J(`buy`),W(`hive`),!0})(),Sw()},buyegg:e=>{(function(e,t){let n=U.save,r=i2[e],i=r.price(n.bought[e]);if(r.cur===`jelly`){if(n.jelly<i)return J(`err`),W(`toast`,`Yetersiz Kraliyet Jölesi.`),!1;n.jelly-=i}else if(!e3(i))return!1;return n.bought[e]++,n.eggs[e]++,J(`buy`),!0})(+e),Sw()},hatch:(e,t)=>{let n=[];for(let r=0;r<+t&&U.save.eggs[e]>0;r++){let t=o3(+e);if(!t)break;n.push({...t,egg:e,fast:r>0})}n.length&&(iT=n,oT())},hnext:()=>{iT.length?oT():(pw.hidden=!0,U.uiOpen=!!Z,Sw(),cT.length&&sT(cT.shift())),J(`click`)},rclose:()=>{pw.hidden=!0,U.uiOpen=!!Z,J(`coin`),cT.length?sT(cT.shift()):Sw()},selbee:e=>{Z.sel=+e,J(`click`),Sw()},feed:e=>{let t=U.save.bees[Z.sel];if(t){if(+e>999){let e=0;for(;t.lv<25&&U.save.treats>0&&e++<5e3;)c3(t,Math.min(U.save.treats,Math.max(1,Math.ceil((a2(t.lv)-t.xp)/(18*U.stats.beeXp)))));e||c3(t,1)}else c3(t,+e);Sw()}},togglebee:()=>{let e=U.save.bees[Z.sel];e&&(!e.a&&C4().length>=U.save.slots?(J(`err`),W(`toast`,`Kovan gözleri dolu. Yeni göz aç ya da bir arıyı dinlendir.`)):e.a&&C4().length<=1||(e.a=+!e.a,w4(),W(`hive`),J(`click`))),Sw()},fuse:()=>{let e=U.save.bees[Z.sel];!e||!u3(e)?(J(`err`),TT(`Kaynaştırmak için aynı yıldızda 3 aynı arı gerekli.`)):(function(e){let t=U.save;if(!u3(e))return;let n=t.bees.filter(t=>t!==e&&t.id===e.id&&t.st===e.st).sort((e,t)=>e.lv-t.lv).slice(0,2),r;for(e.lv=Math.max(e.lv,...n.map(e=>e.lv)),t.bees=t.bees.filter(e=>!n.includes(e)),e.st++,n.some(e=>e.h)&&(e.h=1);C4().length<t.slots&&(r=t.bees.find(e=>!e.a));)r.a=1;t.st.fused++,_3(`star`,0,1),J(`rare`),w4(),W(`hive`),g4()}(e),Z.sel=U.save.bees.indexOf(e),TT(`⭐ ${n2[e.id].name} artık ${e.st} yıldızlı!`,`gold`),Sw())},release:()=>{U.save.bees.length<2?(J(`err`),TT(`Son arını bırakamazsın.`)):uT(`release`)},best:()=>{let e=U.save,t=[...e.bees].sort((e,t)=>d3(t)-d3(e)),n=e.bees[Z.sel];t.forEach((t,n)=>t.a=+(n<e.slots)),w4(),W(`hive`),Z.sel=e.bees.indexOf(n),J(`buy`),Sw()},claim:e=>{(function(e){let t=U.save;if(!(t.q.act[e.i]>=e.amt))return null;delete t.q.act[e.i],t.q.done[e.i]=1,t.st.quests++;let n=e.rw,r=[];if(n.x&&(p3(n.x),r.push(`${K(n.x)} TP`)),n.hh){let e=Math.max(n.hh,t3()*12);E4(e),r.push(`${K(e)} bal`)}n.t&&(t.treats+=n.t,r.push(`${n.t} kurabiye`)),n.e!==void 0&&(t.eggs[n.e]++,r.push(i2[n.e].name)),n.j&&(t.jelly+=n.j,r.push(`${n.j} Kraliyet Jölesi`)),J(`quest`);let i=v3(e.n);return i&&y3(i),W(`questDone`,{q:e,out:r}),g4(),r})(S2[e]),U.way?.q===+e&&(U.way=null),Sw()},track:e=>{rE(+e),Z&&U.way?.q===+e&&xw()},book:e=>{Z.bk=e,J(`click`),Sw()},sk:e=>{Z.sk=e,J(`click`),Sw()},learn:e=>{(function(e){let t=U.save,n=t.skills[e.id]||0;return n>=e.max||t.sp<1||e.req&&!t.skills[e.req]?(J(`err`),!1):(t.sp--,t.skills[e.id]=n+1,_3(`skill`,0,1),w4(),J(`buy`),!0)})(e4.find(t=>t.id===e)),Sw()},resetskills:()=>{(function(){let e=U.save;e.jelly<1?(J(`err`),W(`toast`,`Sıfırlamak için 1 Kraliyet Jölesi gerekli.`)):(e.jelly--,e.sp+=Object.values(e.skills).reduce((e,t)=>e+t,0),e.skills={},w4(),J(`buy`))})(),Sw()},zone:e=>{Z.z=e,J(`click`),Sw()},travel:e=>{let t=f2[e];if(U.race||U.boss)return J(`err`),TT(`Yarış ya da boss savaşı sırasında ışınlanamazsın.`);if(U.beeCount<t.need)return J(`err`),TT(`${t.need} arı gerekli.`);xw(),l5(t)},waypoint:e=>{let t=f2[e];rE(S2.find(t=>t.type===`visit`&&t.tgt===e)?.i??0),U.way&&(U.way.l=t.name,U.way.q=-1),xw()},home:()=>{if(U.race)return J(`err`);xw(),c5(U.padPos.x,U.padPos.z),U.player.yaw=Math.PI/2},rename:()=>{let e=function(e){if((e=String(e||``).replace(/[<>&"'`]/g,``).replace(/\s+/g,` `).trim().slice(0,16)).length<2)return!1;U.save.acc.name=e;try{localStorage.setItem(l4,JSON.stringify(U.save))}catch{}return!0}(document.getElementById(`accn`)?.value);J(e?`coin`:`err`),TT(e?`Yeni adın: ${U.save.acc.name}`:`Ad en az 2 harf olmalı.`,e?`ok`:``),e&&(U.accCard(),Sw())},sw:e=>{let t=U.save.set;t[e]=t[e]===!1||t[e]===void 0||!t[e],J(`click`),g4(),Sw()},gfx:e=>{U.save.set.gfx=e,U.applyGfx(e),J(`click`),g4(),Sw()},full:()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>TT(`Tarayıcı tam ekrana izin vermedi.`))},save:()=>{g4(),TT(U.started?`💾 Kaydedildi`:`Kayıt, oyuna girince başlar.`,`ok`),Sw()},export:()=>{if(self!==top)return navigator.clipboard.writeText(v4()).then(()=>TT(`📋 Kayıt panoya kopyalandı. Bir .json dosyasına yapıştırıp sakla.`,`ok`),()=>TT(`Tarayıcı kopyalamaya izin vermedi.`));let e=new Blob([v4()],{type:`application/json`}),t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`honey-legends-kayit-${new Date().toISOString().slice(0,10)}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),TT(`💾 Kayıt dosyası indirildi`,`ok`)},import:()=>dw(`#imp`).click(),ask:e=>{e===`prestige`&&U.save.honey<m3()?(J(`err`),TT(`Yeniden doğuş için ${K(m3())} bal gerekli.`)):uT(e)},yes:e=>{Z.back;let t=Z.sel;if(e===`prestige`){Z=null,fw.hidden=!0,U.uiOpen=!1;let e=h3();g3()&&sT({t:`Yeniden Doğdun!`,ic:`ic_crown`,out:[`Kalıcı polen x${(1+U.save.prestige*.6).toFixed(1)}`,`+${e} Kraliyet Jölesi`,`+1 Kristal Yumurta`]})}else e===`wipe`?(localStorage.removeItem(l4),h4=!0,location.reload()):(function(e){let t=U.save;t.bees.length<=1||(t.bees=t.bees.filter(t=>t!==e),t.treats+=3+n2[e.id].r*6,w4(),W(`hive`))}(U.save.bees[t]),Z=null,bw(`hive`,`bees`,{sel:0}))},dslot:e=>{Z.slot=+e,J(`click`),Sw()},buydeco:e=>{let t=U.save;e3(o4[e].price)&&(t.decoOwn.push(+e),t.st.decors++,t.deco[Z.slot]===void 0&&dT.deco(e),J(`buy`),g4()),Sw()},deco:e=>{U.save.deco[Z.slot]=+e,w4(),r7(),J(`buy`);let t=c4.findIndex((e,t)=>U.save.deco[t]===void 0);t>=0&&(Z.slot=t),Sw()},undeco:()=>{delete U.save.deco[Z.slot],w4(),r7(),J(`click`),Sw()},theme:e=>{U.save.theme=+e,r7(),J(`click`),Sw()},fun:(...e)=>function(e,t,n,r){if(n===`daily`){if(!ew())return J(`err`);let n=U.save,r=n.daily||={d:0,n:0},i=tw[r.n%7];return i[1](n),r.d=EC(),r.n++,e.msg=`<div class="bx on" style="text-align:center"><h3>🎁 ${i[0]} kazandın!</h3></div>`,J(`chest`),g4(),t()}if(n===`start`)return TC(),e.msg=``,e.game=r,e.st=null,J(`open`),t();if(n===`back`)return TC(),e.game=null,e.st=null,t();if(n===`flip`){let n=e.st,i=n?.c[r];if(!i||n.lock||i.f||i.k)return;if(i.f=1,J(`click`),n.o.push(i),n.o.length===2){if(n.m++,n.o[0].id===n.o[1].id){if(n.o.forEach(e=>e.k=1),n.o=[],J(`ring`),n.c.every(e=>e.k)){let t=Math.max(1,40-n.m);e.msg=rw(`mem`,f_((30-n.m)/20,.2,1.2),t),e.game=null,e.st=null}}else n.lock=1,wC={t:setTimeout(()=>{n.o.forEach(e=>e.f=0),n.o=[],n.lock=0,e.game===`mem`&&t()},750)}}return t()}if(n===`pad`){let n=e.st;if(!n||n.show)return;if(lw(+r),n.q[n.i]!==+r){J(`err`);let r=n.q.length-1;return TC(),e.msg=rw(`sim`,f_(r/8,.1,1.5),r),e.game=null,e.st=null,t()}n.i++,n.i===n.q.length&&(n.show=1,wC={t:setTimeout(()=>uw(n),700)})}}(Z,Sw,...e)};function fT(e){let t=dw(`#modal .bx:last-child p`);t&&(t.innerHTML=`<b style="color:#c33">${mw(e)}</b>`)}var pT=e=>document.querySelector(e),$={},mT=(e,t)=>{e._t!==t&&(e._t=t,e.textContent=t)},hT=(e,t)=>{e._t!==t&&(e._t=t,e.innerHTML=t)},gT=(e,t)=>{e.hidden!==t&&(e.hidden=t)},_T=document.createElement(`canvas`),vT=(e,t)=>[(e+380)/760*512,(t+380- -50)/760*512],yT=document.createElement(`canvas`),bT={},xT=0,ST=[],CT=new F;function wT(e){if(!U.started)return;let t=ST.find(e=>e.l<=0)||ST.reduce((e,t)=>e.l<t.l?e:t),n=(e.s||1)>1.6?.2:.75;Object.assign(t,{x:e.x+(Math.random()-.5)*n*2,y:e.y+(Math.random()-.5)*n,z:e.z+(Math.random()-.5)*n*2,l:e.slow?1.5:1,T:e.slow?1.5:1,s:e.s||1}),t.e.textContent=e.t,t.e.style.color=e.c||`#fff`,t.e.className=e.s>1.2?`big`:``,t.e.style.display=`block`}function TT(e,t=``){let n=$.toasts;if([...n.children].some(t=>t.dataset.t===e))return;let r=document.createElement(`div`);for(r.className=t,r.dataset.t=e,r.innerHTML=e,n.append(r);n.children.length>4;)n.firstChild.remove();setTimeout(()=>r.classList.add(`out`),3200),setTimeout(()=>r.remove(),3600)}var ET,eE=[];function tE(e,t,n=``){eE.push([e,t,n]),eE.length===1&&nE()}function nE(){if(!eE.length)return;let[e,t,n]=eE[0],r=$.banner;r.className=`on `+n,r.innerHTML=`<b>${e}</b><span>${t}</span>`,clearTimeout(ET),ET=setTimeout(()=>{r.className=``,setTimeout(()=>{eE.shift(),nE()},350)},2600)}function rE(e){let t=S2[e],n=function(e){let t=(e,t)=>{let n=U.spots.find(t=>t.id===e);return n&&{x:n.x,y:n.y+3,z:n.z,l:t}},n=(e,n)=>{let r=f2[e];if(!r)return null;let i=r.sky&&U.player.pos.y<60&&U.player.pos.x<700?t(e===`galaksi`?`portal_galaksi`:`updraft`):null;return i?{...i,l:r.name}:r.secret&&!U.save.visited[e]?{x:25,y:5,z:-240,l:`Şelalenin ardı`}:{x:r.field.x,y:r.y+4,z:r.field.z,l:n||r.name}},r=[...d2].reverse().find(e=>U.save.visited[e.id]&&!e.secret)||d2[0];switch(e.type){case`pollen`:case`visit`:return n(e.tgt);case`kill`:return n(d2.find(t=>t.enemy===e.tgt)?.id||r.id,`Düşmanlar`);case`boss`:{let t=v7[e.tgt],r=f2[t?.zone||`aycicek`];return r.id===`galaksi`&&U.player.pos.x<700?n(`galaksi`):{x:r.altar[0],y:r.y+5,z:r.altar[1],l:(t||v7.wasp).n}}case`race`:return t(`race_`+(e.tgt===`any`?`sprint`:e.tgt),`Yarış`);case`hatch`:case`bees`:case`rarity`:case`collect`:return t(`yumurta`,`Yumurta Mağazası`);case`buy`:return t((e.tgt,`arac`),`Alet Mağazası`);case`gear`:return t(`canta`,`Giyim Mağazası`);case`decor`:return t(`dekor`,`Süs Mağazası`);case`honey`:case`slots`:return t(`hive`,`Kovan`);case`elem`:case`combo`:case`gold`:case`nightpollen`:return n(r.id)}return null}(t);n?(U.way={...n,q:e},W(`toast`,`📍 İşaretçi: ${n.l}`)):W(`toast`,C2(t,K))}var iE=()=>{let e=U.save;return U.inputTouch,e.st.pollen<1?Math.hypot(U.player.pos.x-28,U.player.pos.z-14)<17?(document.body.classList.contains(`touch`),`Harika! Çiçeklerin içinde <b>gez</b>, polen kendiliğinden toplanır.`):document.body.classList.contains(`touch`)?`Sol çubukla yürü, ekranı sürükleyip bak. <b>İşaretçiyi</b> takip et.`:`<b>WASD</b> ile yürü, <b>sağ tık</b> ile kamerayı çevir, <b>Shift</b> ile koş. İşaretçiyi takip et.`:e.st.honey<1?e.pollen>=Math.min(60,U.stats.capacity*.5)?`Harika! Şimdi <b>kovanın önündeki pada</b> git. Orada dur, polenin bala dönüşür.`:`Arın da sana yardım ediyor. Çantanı doldurmaya devam et!`:e.st.hatched<1&&e.eggs[0]>0&&e.q.done[1]?`<b>Petler</b> menüsünden ilk yumurtanı aç!`:``},aE=()=>{let e=U.save;return e.st.pollen<1?{x:28,y:7,z:14,l:`Yonca tarlası`}:e.st.honey<1&&e.pollen>=Math.min(60,U.stats.capacity*.5)?{...U.padPos,y:U.padPos.y+3,l:`Kovanın`}:null},oE;function sE(){let e=U.save;$.bar.innerHTML=[`tool`,`bag`,`mask`,`boot`,`armor`,`wing`,`glider`].map(t=>{let n=Cy[t][e.eq[t]];return`<button data-a="menu:inv:${t}" title="${wy[t]}: ${n?n.name:`yok`}" class="${n?``:`none`}">${n?bC(n.m):`<em>${wy[t].split(` `).pop()}</em>`}</button>`}).join(``)+`<button data-a="dash" title="Atıl (Q)" id="dashb"><em>⚡</em><u>Q</u><i></i></button>`,$.dash=pT(`#dashb i`)}var cE=0,lE=0,uE=new F,dE=e=>document.querySelector(e),fE=dE(`#load i`),pE=dE(`#load span`),mE=(e,t)=>{fE.style.width=Math.round(e*100)+`%`,t&&(pE.textContent=t)},hE=()=>new Promise(e=>setTimeout(e,0));U.fmt=K,U.QUESTS=S2,U.weather={id:`acik`,n:`Açık`,b:{}},U.windV=1;var gE,_E,vE=e=>{console.error(e),dE(`#load`).innerHTML=`<p class="err">Oyun açılamadı: ${String(e?.message||e)}<br>Tarayıcının donanım hızlandırmasını açıp sayfayı yenile. Dosyayı doğrudan açtıysan <b>oyna.html</b> sürümünü ya da çalıştırma dosyasını kullan.</p>`};function yE(){let e=innerWidth,t=innerHeight,n=U.gfx,r=devicePixelRatio||1;gE.setPixelRatio((n.pr<1?n.pr*Math.min(r,1.5):Math.min(r,n.pr))*(U.prScale||1)),gE.setSize(e,t),U.camera.aspect=e/t,U.camera.updateProjectionMatrix(),_E.setup(n),U.ptScale&&(U.ptScale.value=gE.domElement.height/(2*Math.tan(U.camera.fov*Math.PI/360)))}U.applyGfx=e=>{let t=Cv[e];U.gfx=t,U.gfxId=e,U.prScale=1,function(e,t){let n=U.sun.shadow;U.sun.castShadow=e>0,e&&(n.mapSize.x!==e&&(n.mapSize.set(e,e),n.map?.dispose(),n.map=null),Object.assign(n.camera,{left:-t,right:t,top:t,bottom:-t}),n.camera.updateProjectionMatrix(),U.shadowRange=t)}(t.shadow,t.range),function(e,t){if(Sb&&(U.scene.remove(Sb),Sb.geometry.dispose(),Sb.material.dispose(),Sb=null,U.grass=null),U.grassC||={value:new P},!e)return;let n=new yu,r=[],i=[];for(let e=0;e<=3;e++){let t=e/3,n=.5*(1-t*t*.95);e<3?r.push(-n,t,0,n,t,0):r.push(0,1,0)}for(let e=0;e<2;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}i.push(4,5,6),n.setAttribute(`position`,new xr(r,3)),n.setIndex(i);let a=new Float32Array(e*4),o=v_(5);for(let n=0;n<e;n++)a[n*4]=o()*2*t,a[n*4+1]=o()*2*t,a[n*4+2]=o()*6.283,a[n*4+3]=o();n.setAttribute(`off`,new co(a,4)),n.instanceCount=e;let s=new pc({side:2,roughness:.85});s.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:tv.time,uWind:tv.wind,pl:tv.playerPos,hT:{value:U.hTex},cT:{value:U.cTex},nT:{value:ev.noise},cen:U.grassC}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 off; uniform float uTime,uWind; uniform vec3 pl; uniform vec2 cen; uniform sampler2D hT,cT,nT; varying vec3 gc; varying float gt;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`).replace(`#include <begin_vertex>`,`float R=${t.toFixed(1)}; vec2 p=mod(off.xy-cen,2.*R)-R+cen; vec2 uv2=(p-vec2(${(-380).toFixed(1)},${(-430).toFixed(1)}))/${760 .toFixed(1)}*${(512/513).toFixed(6)}+${(.5/513).toFixed(6)};
        vec4 cc=texture2D(cT,uv2); float hh=texture2D(hT,uv2).r; float d=distance(p,cen); float fade=1.-smoothstep(R*.7,R*.98,d); float keep=step(off.w*.9+.05,cc.a);
        float hgt=(.34+.5*fract(off.w*7.3))*fade*keep*(.6+.6*cc.a), wd=(.075+.05*fract(off.w*13.))*(1.+d*.025)*step(.03,hgt); float t=position.y; float ca=cos(off.z),sa=sin(off.z);
        vec3 transformed=vec3(position.x*wd*ca,t*hgt,position.x*wd*sa); vec2 lean=vec2(sa,ca)*.22*t*t*hgt;
        float gust=texture2D(nT,p*.012-uTime*.05*vec2(1.,.4)).r; float w=(gust-.35)*1.3*uWind+sin(uTime*2.4+p.x*.7+p.y*.5)*.1; lean+=vec2(.9,.35)*w*t*t*hgt;
        vec2 dp=p-pl.xz; float dl=length(dp); if(abs(hh-pl.y)<2.) lean+=dp/max(dl,.1)*max(0.,1.25-dl)*.65*t; transformed.xz+=lean; transformed.y-=dot(lean,lean)*.5; transformed+=vec3(p.x,hh-.03,p.y);
        gc=cc.rgb*mix(.62,1.32+gust*.25,t)*(.88+.24*fract(off.w*31.)); gt=t;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 gc; varying float gt;`).replace(`#include <color_fragment>`,`diffuseColor.rgb=gc;`).replace(`#include <normal_fragment_begin>`,`float faceDirection=1.; vec3 normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); vec3 nonPerturbedNormal=normal;`)},Sb=new va(n,s),Sb.frustumCulled=!1,Sb.receiveShadow=!0,Sb.layers.set(1),U.scene.add(Sb),U.grass=Sb}(t.grass,t.gr),U.scene.traverse(e=>{e.isLOD&&e.levels.forEach((e,n)=>e.distance=[0,130,260][n]*t.lod)}),U.camera.far=1e3,yE()},U.play=function(){if(U.started)return;(function(){if(Ev){Ev.resume();return}try{Ev=new(window.AudioContext||window.webkitAudioContext)}catch{return}(ey=Ev.createDynamicsCompressor()).connect(Ev.destination),ty=Ev.createGain(),ny=Ev.createGain(),ty.connect(ey),ny.connect(ey),ay(),ry=Ev.createBuffer(1,Ev.sampleRate,Ev.sampleRate);let e=ry.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;hy=Ev.currentTime+.1,setInterval(()=>{if(Ev.state!==`running`||!U.save.set.music)hy=Math.max(hy,Ev.currentTime+.1);else for(;hy<Ev.currentTime+.6;){let e=!!U.boss,t=e?`b`:U.night>.5||U.zone?.cave||U.zone?.id===`galaksi`?`n`:`d`,n=py[t][my%4],r=e?.19:t===`n`?.36:.28;n.forEach(e=>sy(iy(+e),hy,r*8*1.05,.05,`sine`,void 0,ty,.4)),sy(iy(n[0]-24),hy,r*3,.2,`triangle`,void 0,ty),sy(iy(n[0]-24+(e?0:7)),hy+r*4,r*3,.16,`triangle`,void 0,ty);for(let t=0;t<8;t++)Math.random()<(e?.85:.62)&&sy(iy(n[Math.random()*n.length|0]+12*(1+ +(Math.random()<.35))),hy+t*r,r*2.2,e?.08:.1,e?`sawtooth`:`triangle`,void 0,ty,.01);hy+=r*8,my++}},200)})(),ay(),U.started=!0,document.body.classList.add(`playing`),dE(`#start`).classList.add(`out`),setTimeout(()=>dE(`#start`).hidden=!0,700),dE(`#hud`).hidden=!1,U.camSnap=!0,gE.domElement.focus();let e=function(){let e=U.save,t=f_((Date.now()-e.last)/1e3,0,28800);if(t<120)return 0;let n=C4().reduce((e,t)=>e+d3(t),0),r=t3()*n*.02*t*.25;return r>1&&E4(r,!0),{h:r,sec:t}}();e&&e.h>1&&W(`offline`,e),W(`start`),g4()};var bE=0,xE=0;setInterval(()=>{let e=performance.now(),t=bE?Math.min((e-bE)/1e3,2):0;if(!document.hidden||!U.afk||!U.started)bE=0;else{bE=e;for(let e=0;e<t*20;e++)nD(.05);(xE+=t)>12&&(xE=0,b3(),x3(),g4())}},250),U.accCard=()=>{let e=U.save.acc;dE(`#acc`).innerHTML=`<p>${U.newAcc?`Hesabın hazır! Giriş yapman gerekmez.`:`Tekrar hoş geldin!`}</p><b>${e.name}</b><span>Seviye ${U.save.lvl} · ${e.id}</span>`},setTimeout(()=>dE(`#credit`).classList.add(`out`),3200),setTimeout(()=>dE(`#credit`).remove(),3900);var SE=0,CE=0,wE=0,TE=0,EE=0,eD=0,tD=new F;function nD(e){if(U.dt=e,U.time+=e,tv.time.value=U.time,function(e){let t=U.player,n=U.stats,r=t.vel,i=t.pos;if(function(){let e=(wv.KeyD||wv.ArrowRight?1:0)-(wv.KeyA||wv.ArrowLeft?1:0),t=(wv.KeyW||wv.ArrowUp?1:0)-(wv.KeyS||wv.ArrowDown?1:0),n=Math.hypot(e,t);n>1&&(e/=n,t/=n),q.joy&&(e=q.joy.x,t=-q.joy.y),q.mx=e,q.my=t,q.running=wv.ShiftLeft||wv.ShiftRight||q.run,q.jump=wv.Space||q.tj}(),U.autoMove?.(q,-Math.sin(t.yaw),-Math.cos(t.yaw)),(U.uiOpen||t.dead||!U.started)&&(q.mx=q.my=0,q.jumpEdge=!1),t.dead){if(t.dead-=e,t.rig.b.rotation.x=h_(t.rig.b.rotation.x,-1.5,8,e),t.dead<=0){t.dead=0,t.hp=n.hp,t.inv=2;let e=U.zone||d2[0];l5(e.need<=U.beeCount?e:d2[0]),W(`respawn`)}U.camera&&p5(e);return}t.inv=Math.max(0,t.inv-e),U.hurt=Math.max(0,(U.hurt||0)-e*2),t.hurtT=(t.hurtT||0)+e,t.hp=Math.min(n.hp,t.hp+e*n.hpRegen*n.hp),t.mat.userData.hit.value=t.inv>.35?.5:0;let a=-Math.sin(t.yaw),o=-Math.cos(t.yaw),s=a*q.my-o*q.mx,c=o*q.my+a*q.mx,l=Math.min(1,Math.hypot(s,c)),u=rb(i.x,i.z,i.y),d=u<-1.1&&i.y<-.55&&i.x<700,f=q.running?1.62:1,p=n.speed*f*(d?.62:1)*(t.st.glide?1.25:1);t.slow>0&&(t.slow-=e,p*=.45);let m=t.air>.05?4.5:13;if(r.x=h_(r.x,s*p,m,e),r.z=h_(r.z,c*p,m,e),l>.1?t.face=g_(t.face,Math.atan2(s,c),13,e):t.swing>0&&!q.touch&&(t.face=g_(t.face,Math.atan2(a,o),9,e)),t.dashCd=Math.max(0,(t.dashCd||0)-e),t.dash>0){t.dash-=e;let a=n.dash;r.x=Math.sin(t.face)*a,r.z=Math.cos(t.face)*a,r.y=Math.max(r.y,0),cx(i.x,i.y+1,i.z,{c:[`#ffe14a`,`#fff`],t:`dot`,size:.7,sp:.8,life:.4})}let h=t.air<.12||d;q.jumpEdge&&=(h&&!t.jl?(r.y=n.jump,t.air=1,t.jl=.18,t.jumps=0,J(`jump`),lx(i.x,i.y,i.z,8,{c:`#fff`,sp:2,size:.35,life:.4,fy:.3,b:.9}),W(`jump`)):t.jumps<n.airJumps&&(t.jumps++,r.y=n.jump*.95,J(`flap`),t.flap=.4,lx(i.x,i.y+.6,i.z,16,{c:[`#fff`,`#ffe88a`,`#8ae8ff`],t:`star`,sp:3,size:.4,b:1.8})),!1),t.jl=Math.max(0,(t.jl||0)-e),t.flap>0&&(t.flap-=e);let g=q.jump&&r.y<1&&t.air>.28&&U.save.eq.glider>=0&&!d;g&&!t.st.glide&&J(`flap`),t.st.glide=g,r.y-=(g?9:r.y>0?30:37)*e,g&&(r.y=Math.max(r.y,-2.6)),r.y=Math.max(r.y,-48),Math.hypot(i.x-y2.x,i.z-y2.z)<y2.r&&i.y<y2.top&&U.beeCount>=f2.gok.need&&(r.y=h_(r.y,26,5,e),t.air=1,t.inv=Math.max(t.inv,.1),Math.random()<e*30&&cx(i.x+G(-2,2),i.y,i.z+G(-2,2),{c:`#c8f0ff`,t:`streak`,size:1,vy:14,life:.6})),d&&(r.y=h_(r.y,(-1.05-i.y)*5,9,e),t.jl>0&&(r.y=n.jump),t.air=0,l>.1&&Math.random()<e*9&&ux(i.x,-.1,i.z,1.6,`#e8fbff`,.9,1));let _=Math.max(1,Math.ceil(Math.hypot(r.x,r.y,r.z)*e/.4)),v=e/_,y=u,b=t.air>.2,x=r.y;for(let e=0;e<_;e++){let e=i.x,n=i.z;s5.x=i.x+r.x*v,s5.z=i.z+r.z*v,s5.y=i.y;let a=g6(s5.x,s5.z),o=Math.hypot(s5.x-e,s5.z-n);if(a>i.y+.05&&o>1e-5&&(g6(s5.x+r.x/(o/v)*.5,s5.z+r.z/(o/v)*.5)-g6(e,n))/(o+.5)>1.35&&a>i.y+.02){let t=g6(e+.5,n)-g6(e-.5,n),a=g6(e,n+.5)-g6(e,n-.5),o=Math.hypot(t,a)||1,s=(r.x*t+r.z*a)/o;s>0&&(s5.x-=t/o*s*v*1.05,s5.z-=a/o*s*v*1.05),g6(s5.x,s5.z)>i.y+.35&&(s5.x=e,s5.z=n)}ib(s5,.48,2.3),i.x=s5.x,i.z=s5.z,i.y+=r.y*v,y=rb(i.x,i.z,i.y-r.y*v,r.y>0?.3:.75),i.y<=y?(i.y=y,r.y<0&&(r.y=0)):!d&&t.air<.1&&r.y<=0&&i.y-y<.55&&(i.y=y)}let S=i.y-y<.06;S?(b&&x<-9&&(J(`land`),lx(i.x,i.y,i.z,10,{c:`#fff8e0`,sp:2.6,size:.4,life:.45,fy:.2,b:.9}),x<-30&&(U.shake=.2)),t.air=0,t.jumps=0):d||(t.air+=e),i.y<(i.x>700?62:-30)&&(l5(i.x>700?f2.galaksi:d2[0]),W(`toast`,`Boşluğa düştün, güvenli noktaya alındın.`));for(let e of n6)i.y<(e[3]??27.1)+.25&&Math.hypot(i.x-e[0],i.z-e[1])<e[2]&&(u5(12,{x:e[0],z:e[1]},-14),r.y=11,t.air=1);let C=Math.hypot(r.x,r.z);t.swing=Math.max(0,t.swing-e/Math.max(.12,t.swingT||.4)),t.moving=C;let w=t.st;w.speed=C/9,w.air=t.air>.12&&!d,w.vy=r.y,w.collect=t.swing,w.swim=d,w.lean=0,t.rig.anim(e,w),t.rig.g.position.copy(i),t.rig.g.rotation.y=t.face,t.glider.visible=!!g,g&&(t.glider.rotation.z=Math.sin(U.time*2)*.06);let T=t.flap>0?Math.sin(t.flap*32)*.9:Math.sin(U.time*2.4)*.12+(w.air?.25:0);t.wL.rotation.y=.42-T*.7,t.wR.rotation.y=-.42+T*.7,C>3&&S&&(t.step=(t.step||0)+C*e)>3&&(t.step=0,C>11&&cx(i.x,i.y+.1,i.z,{c:`#f4e4c0`,size:.5,sp:.6,life:.5,vy:.8,b:.8,a:.6}),J(`step`)),p5(e)}(e),!U.started){let e=2.35+Math.sin(U.time*.09)*.42,t=U.camera;t.position.set(-4+Math.cos(e)*34,17+Math.sin(e*.7)*3,34+Math.sin(e)*34),tD.set(-6,6,36),t.lookAt(tD),U.player.rig.g.visible=!0}(function(e){let t=U.player,n=t.pos,r=U.save;for(r.st.time+=e;u7.length&&u7[0].t<=U.time;)u7.shift().f();t.moving>1&&(r.st.dist+=t.moving*e),t.st.glide&&_3(`glide`,0,e),t.comboT=(t.comboT||0)-e,t.comboT<=0&&(t.combo=0),t.combo||=0,t.cool=Math.max(0,(t.cool||0)-e);let i=U.started&&!U.uiOpen&&r.set.agather!==!1?Ex(n.x,n.z,n.y):null;i&&r.lastF!==i.z.id&&(r.lastF=i.z.id);let a=i&&r.pollen<U.stats.capacity*.995||r.set.agather!==!1&&U.boss&&Math.hypot(U.boss.pos.x-n.x,U.boss.pos.z-n.z)<U.boss.r+5;if(U.started&&!U.uiOpen&&U.spot?.hive&&r.pollen>=1&&!U.converting&&!(t.moving>1)&&(U.converting=!0,U.convAcc=0,J(`open`)),!q.collect&&!a||t.cool||U.uiOpen||t.dead||t.st.glide||t.st.swim||U.race&&U.race.t<0||d7(),(g7-=e)<0){g7=.15;let e=null;for(let t of d2)(t.sky?Math.hypot(n.x-t.x,n.z-t.z)<t.r&&n.y>t.y-14:Math.hypot(n.x-t.x,n.z-t.z)<t.r+4&&n.y<t.y+40)&&(e=t,!t.sky&&n.y>80&&(e=null));if(!e&&U.zone?.sky&&U.zone.id===`gok`&&n.y<60&&n.x<700&&(U.zone=d2[0],W(`zone`,d2[0],!1)),e&&e!==U.zone&&U.beeCount>=e.need){if(U.zone=e,r.visited[e.id])W(`zone`,e);else{r.visited[e.id]=1,_3(`visit`,e.id,1);let t=Math.max(e.val*130,t3()*20);E4(t,!0),r.treats+=3+e.i,p3(40*(e.i+1)**1.6),e.secret&&(r.jelly+=2),J(`rare`),g4(),W(`discover`,{z:e,h:t})}}let t=null,i=1e9;for(let e of U.spots){let r=Math.hypot(n.x-e.x,n.z-e.z);r<e.r&&Math.abs(n.y-e.y)<3.5&&r/e.r<i&&!e.chest?.open&&(i=r/e.r,t=e)}U.spot=t;let a=U.padPos;U.nearHive=Math.hypot(n.x-a.x,n.z-a.z)<9.5,U.converting&&!U.nearHive&&(U.converting=!1)}for(let e in i7){let r=f2[e],i=U.beeCount<r.need,a=i7[e];if(a.visible=i&&Math.abs(Math.hypot(n.x-r.x,n.z-r.z)-r.r)<60,!i)continue;a.material.uniforms.p.value.copy(n);let o=n.x-r.x,s=n.z-r.z,c=Math.hypot(o,s);if(c<r.r+.6){let e=(r.r+.7)/Math.max(c,.01);n.x=r.x+o*e,n.z=r.z+s*e,n.y=Math.max(n.y,g6(n.x,n.z)),t.vel.x*=-.3,t.vel.z*=-.3,(U.lockT||0)<U.time&&(U.lockT=U.time+3,J(`err`),W(`toast`,`🔒 ${r.secret?`???`:r.name}: ${r.need} arı gerekli (sende ${U.beeCount})`))}}if(U.converting){let t=U.hivePos;if(Math.random()<e*45){let e=n.y+1.4;cx(n.x,e,n.z,{c:[`#ffe14a`,`#ffb01f`],sp:1.5,vy:3,vx:(t.x-n.x)*1.1,vz:(t.z-n.z)*1.1,size:.34,life:1,drag:.4,b:1.8})}}for(let t of a7){let i=Math.hypot(n.x-t.n.x,n.z-t.n.z);if(i>90){t.r.g.visible=!1;continue}t.r.g.visible=!0,t.r.anim(e,{speed:0,wave:i<9&&i>3.4}),t.r.g.rotation.y=g_(t.r.g.rotation.y,i<9?Math.atan2(n.x-t.n.x,n.z-t.n.z):t.n.ry,5,e);let a=c7(t.n.id),o=!r.met[t.n.id]&&!t.n.shop;t.mk.visible=a||o,t.mk.rotation.y=U.time*2,t.mk.position.y=3.15+Math.sin(U.time*3)*.12}for(let t of o7)t.anim?t.l.rotation.x=h_(t.l.rotation.x,-1.9,5,e):!t.open&&Math.abs(t.g.position.x-n.x)<26&&Math.abs(t.g.position.z-n.z)<26&&Math.random()<e*5&&cx(t.g.position.x+G(-1,1),t.y+G(.4,1.6),t.g.position.z+G(-1,1),{c:`#ffe14a`,t:`star`,vy:.8,sp:.2,size:.45,b:2});(function(e){let t=U.player.pos,n=0;m5.forEach((r,i)=>{if(r.l<=0){r.on!==0&&(h5.setMatrixAt(i,g5.makeScale(0,0,0)),r.on=0,n=1);return}n=1,r.on=1,r.l-=e,r.t+=e;let a=t.x-r.x,o=t.y+1-r.y,s=t.z-r.z,c=Math.hypot(a,o,s);if(r.t>.6&&(c<6||r.home)){let n=12+r.t*6;r.x+=a/c*n*e,r.y+=o/c*n*e,r.z+=s/c*n*e,c<1.2&&(r.l=0,E4(r.val,!0),W(`float`,{x:t.x+G(-1,1),y:t.y+2.6,z:t.z,t:`+`+K(r.val)+` 🍯`,c:`#ffc83a`}),J(`coin`),lx(r.x,r.y,r.z,6,{c:`#ffe14a`,t:`star`,sp:2,size:.3}))}else{r.vy-=22*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let t=rb(r.x,r.z,r.y,1)+.6;r.y<t&&(r.y=t,r.vy=Math.abs(r.vy)>3?-r.vy*.4:0,r.vx*=.6,r.vz*=.6)}let l=r.t>21?Math.abs(Math.sin(r.t*9)):1;g5.compose(b5.set(r.x,r.y+Math.sin(U.time*3+i)*.12,r.z),_5.setFromEuler(v5.set(0,U.time*3+i,0)),y5.setScalar(.85*l+.01)),h5.setMatrixAt(i,g5)}),n&&(h5.instanceMatrix.needsUpdate=!0)})(e),function(e){let t=U.race;if(!t)return;let n=U.player.pos;if(t.t+=e,t.t<0){U.player.vel.x=U.player.vel.z=0,n.x=t.r.start[0],n.z=t.r.start[1];let e=Math.ceil(-t.t);e!==t.last&&(t.last=e,W(`count`,e),J(`click`));return}t.last!==0&&(t.last=0,W(`count`,`BAŞLA!`),J(`ring`)),s7.forEach((e,r)=>{let i=t.pts[t.i+r];if(e.visible=!!i&&r<4,!e.visible)return;e.position.copy(i);let a=t.pts[t.i+r-1]||n;e.rotation.y=Math.atan2(i.x-a.x,i.z-a.z),e.scale.setScalar(r?.8:1+Math.sin(U.time*5)*.06),e.material.color.setScalar(r?.5:1)});let r=t.pts[t.i];Math.hypot(n.x-r.x,(n.y+1.2-r.y)*.8,n.z-r.z)<2.9?(t.i++,J(`ring`),lx(r.x,r.y,r.z,24,{c:[`#ffe14a`,`#fff`],t:`star`,sp:6,size:.5,b:2}),t.i>=t.pts.length&&p7(!0)):(t.t>t.r.t[2]*2.2||t.r.plats&&n.y<t.r.sy-6)&&p7(!1)}(e),function(e){U.weatherT-=e;let t=U.weather,n=U.player.pos;if(U.weatherT<=0&&h7(__(t.id!==`acik`&&Math.random()<.7?[`acik`]:U.night>.5?[`yildiz`,`acik`,`yagmur`,`ruzgar`,`firtina`,`yildiz`]:[`yagmur`,`polen`,`ruzgar`,`bal`,`firtina`,`acik`,`polen`])),U.windV=h_(U.windV||1,t.wind||(t.id===`firtina`?2.1:1),.7,e),tv.wind.value=U.windV,!(U.amb.cave>.5)){if(t.id===`firtina`&&Math.random()<e*.17){U.flash=1,setTimeout(()=>J(`thunder`),G(200,900));let e=Ex(n.x,n.z,n.y),t=n.x+G(-13,13),r=n.z+G(-13,13),i=rb(t,r,n.y+9,9);if(dx({x:t+3,y:i+34,z:r},{x:t,y:i,z:r},`#c8e0ff`,.4,.4),ux(t,i,r,5,`#8ac0ff`,.5,2.4),lx(t,i+.5,r,24,{c:[`#fff`,`#8ac0ff`],sp:7,size:.5,b:2.4}),e){let n=0;if(e5(e,t,r,4,e=>n+=t5(e,.9)),n){let a=T4(U.stats.tool.pow*e.z.val*U.stats.pollen*n*.4,e.z);a&&W(`float`,{x:t,y:i+2,z:r,t:`⚡+`+K(a),c:`#8ae0ff`,s:1.4})}}}if((t.honey||t.star)&&Math.random()<e*.55){let e=n.x+G(-12,12),r=n.z+G(-12,12);if(t.star)for(let t=0;t<8;t++)cx(e+t,n.y+4+t*2,r,{c:[`#fff`,`#ffe88a`],t:`star`,vy:-12,vx:-6,sp:.2,size:.9-t*.08,life:.5,b:2.3});S5(e,n.y+11,r,1,t3()*.9,t.star?`#8affea`:`#ffb01f`)}}}(e)})(e),function(e){U.started&&(U.ride&&function(e){let t=U.ride,n=U.player.pos,{a:r,b:i}=t;if(t.p&&n.distanceTo(t.p)>7||U.race||U.boss){r.b.position.set(r.x,r.y-1.05,r.z),U.ride=null;return}t.t+=e;let a=f_(t.t/t.T),o=a*a*(3-2*a),s=r.x+(i.x-r.x)*o,c=r.z+(i.z-r.z)*o,l=Math.max(r.y+(i.y-r.y)*o+Math.sin(a*Math.PI)*48,a>.08&&a<.92?g6(s,c)+9:-99)+.55;t.y=h_(t.y??l,l,6,e),n.set(s,t.y,c),U.player.vel.set(0,0,0),U.player.air=0,U.player.inv=Math.max(U.player.inv,.3),(t.p||=new F).copy(n),r.b.position.set(s,t.y-1.6,c);let u=t.t>1.2&&q.jump;(a>=1||u)&&(r.b.position.set(r.x,r.y-1.05,r.z),U.ride=null,u?(U.player.vel.y=8,W(`toast`,`🪂 Atladın! Zıplamayı basılı tut, planörle süzül.`)):n.set(i.x,i.y+.7,i.z))}(e),U.uiOpen||(function(e){let t=U.player.pos,n=U.save;for(let r of E9){let i=Math.hypot(t.x-r.x,t.z-r.z);if(r.b&&U.ride?.a!==r&&(r.b.visible=i<260),!(i>60||Math.abs(t.y-r.y)>40)){if(!n.lmF[r.i]&&i<11&&Math.abs(t.y-r.y)<8){n.lmF[r.i]=1,n.st.places=Object.keys(n.lmF).length,_3(`place`,0,1),p3(60+x9().i*60);let e=S9(18,300),i=C9(4);lx(t.x,t.y+1.5,t.z,50,{c:[`#ffe14a`,`#fff`,`#8affea`],t:`star`,sp:5,size:.5,b:2}),J(`rare`),W(`banner`,`${wb[r.k][0]} ${r.n}`,`${wb[r.k][1]} +${e}, +${i} (${n.st.places}/${E9.length})`),g4()}if(r.k===`tramp`&&i<2.5&&t.y<r.y+2.7&&t.y>r.y-1&&U.player.vel.y<9&&U.time>r.sp&&(r.sp=U.time+.5,t.y=Math.max(t.y,r.y+2.2),U.player.vel.y=40,U.player.air=.1,J(`jump`),ux(r.x,r.y+2.3,r.z,4,`#ff8ab0`,.5,2),lx(r.x,r.y+2.3,r.z,26,{c:[`#ff8ab0`,`#fff`],sp:6,size:.45,b:1.6}),sS(r))){cS(r);for(let e=0;e<7;e++)S5(r.x+G(-2,2),r.y+6+e*2.4,r.z+G(-2,2),1,Math.max(6,t3()*.8),`#ff8ab0`)}r.k===`rune`&&hS(r,e,t),r.k===`spring`&&Math.random()<e*14&&cx(r.x+G(-2.6,2.6),r.y+.5,r.z+G(-2.6,2.6),{c:`#fff6e0`,vy:1.3,sp:.2,size:1.1,life:1.9,b:.9}),(r.k===`titan`||r.k===`well`)&&sS(r)&&Math.random()<e*8&&cx(r.x+G(-2,2),r.y+G(1,5),r.z+G(-2,2),{c:r.k===`well`?`#8ae8ff`:`#ffb0e0`,t:`star`,vy:.8,sp:.3,size:.5,life:1.3,b:2})}}}(e),function(e){let t=U.player.pos,n=U.save;U.combNear=null;let r=0;U.combPos.forEach((i,a)=>{if(n.lc[a]){i.on&&(i.on=0,aS.setMatrixAt(a,eS.makeScale(0,0,0)),r=1);return}let o=Math.hypot(t.x-i[0],t.z-i[2]);if(o>130)i.on&&(i.on=0,aS.setMatrixAt(a,eS.makeScale(0,0,0)),r=1);else if(i.on=1,r=1,aS.setMatrixAt(a,eS.compose(iS.set(i[0],i[1]+1.5+Math.sin(U.time*2+a)*.2,i[2]),tS.setFromEuler(nS.set(0,U.time*1.6+a,0)),rS.setScalar(1.25))),o<60&&((!U.combNear||o<U.combNear.d)&&(U.combNear={d:o,x:i[0],z:i[2]}),Math.random()<e*5&&cx(i[0]+G(-.4,.4),i[1]+G(1,7),i[2]+G(-.4,.4),{c:`#ffe14a`,t:`star`,vy:2.4,sp:.1,size:.55,life:1.6,b:2.4})),o<2.1&&Math.abs(t.y-i[1])<4){n.lc[a]=1;let e=n.st.combs=Object.keys(n.lc).length;_3(`comb`,0,1),p3(30+x9().i*30);let t=[S9(8,150),C9(2)];lx(i[0],i[1]+1.5,i[2],40,{c:[`#ffd84a`,`#fff`],t:`star`,sp:5,size:.5,b:2}),J(`rare`),e===40?(n.jelly+=10,t.push(`10 Kraliyet Jölesi`),W(`reward`,{t:`Bütün Petekler Bulundu!`,ic:`lost_comb`,out:t})):e%5==0?(t.push(w9(1)),W(`reward`,{t:`Kayıp Petek ${e}/40`,ic:`lost_comb`,out:t})):W(`toast`,`🍯 Kayıp Petek ${e}/40: ${t.join(`, `)}. ${5-e%5} tane sonra yumurta!`,`gold`),g4()}}),r&&(aS.instanceMatrix.needsUpdate=!0)}(e),function(e){let t=U.player.pos,n=U.ev;if(!n){if(U.boss||U.race||U.ride||U.converting||U.player.dead)return;Ex(t.x,t.z,t.y)&&U.save.st.honey>0&&(yS-=e)<0&&bS(__(Object.keys(_S).filter(e=>e!==vS)));return}n.t-=e;let r=n.F;if(n.t<=0)return xS(n.k===`rain`||n.k===`twist`&&n.n>2.5);if(U.boss||U.race||U.ride||Math.hypot(t.x-r.x,t.z-r.z0)>r.r+60)return xS(!1);let i=()=>Math.hypot(t.x-n.x,t.z-n.z),a=U.time;if(n.k===`fly`){n.a+=e*.55;let t=Math.sin(n.a*2.3)*.35+.5,o=r.x+Math.cos(n.a)*r.r*t,s=r.z0+Math.sin(n.a)*r.r*t,c=n.o[0];if(c.rotation.y=Math.atan2(o-n.x,s-n.z)+Math.PI,n.x=o,n.z=s,c.position.set(o,n.y+1.7+Math.sin(a*3)*.35,s),c.scale.x=1.7*(.35+Math.abs(Math.sin(a*13))*.75),Math.random()<e*30&&cx(o,c.position.y,s,{c:`#ffe14a`,t:`star`,sp:.4,size:.5,life:.9,b:2.4}),i()<2.4){if(n.n++,J(`ring`),T9(o,n.y+3,s,`${n.n}/3`),lx(o,n.y+1.7,s,26,{c:[`#ffe14a`,`#fff`],t:`star`,sp:6,size:.5,b:2}),n.n>=3)return xS(!0);n.a+=2.4}}else if(n.k===`gift`){n.h=Math.max(0,n.h-e*4.5);let t=n.y+n.h;if(n.o[0].position.set(n.x,t,n.z),n.o[1].position.set(n.x,t,n.z),n.o[1].visible=n.h>0,n.o[0].rotation.y=a,Math.random()<e*14&&cx(n.x+G(-1,1),t+G(0,2),n.z+G(-1,1),{c:`#ff9ad8`,t:`star`,vy:1,sp:.3,size:.5,b:2}),n.h<2&&i()<2.4)return xS(!0)}else if(n.k===`twist`){n.a+=e*.42,n.x=r.x+Math.cos(n.a)*r.r*.5,n.z=r.z0+Math.sin(n.a)*r.r*.5;let o=e*90*(U.gfx?.parts??1);for(let e=0;(e<o||Math.random()<o-e)&&!(e>8);e++){let e=G(0,9),t=a*9+e*1.4+G(-.5,.5),i=.7+e*.34;cx(n.x+Math.cos(t)*i,n.y+e,n.z+Math.sin(t)*i,{c:__([...r.z.fl,`#ffe14a`]),vx:-Math.sin(t)*7,vz:Math.cos(t)*7,vy:2,size:.42,life:.5,b:1.6})}if(i()<4.6&&(n.n+=e,(n.q=(n.q||0)-e)<0)){n.q=.5;let e=T4(U.stats.capacity*.07,r.z);n5(r,n.x,n.z,5),e&&T9(t.x,t.y+2.6,t.z,`+`+K(e)+` 🌪️`,`#8affea`),J(`collect`)}}else if(n.k===`queen`){let t=n.p[n.n];if(n.x=t[0],n.z=t[1],n.o[0].position.set(t[0],n.y+2.2+Math.sin(a*4)*.2,t[1]),n.o[0].rotation.y=a*2,(n.q=(n.q||0)-e)<0&&(n.q=.45,ux(t[0],n.y+.3,t[1],2.6,`#ffd84a`,.6,2.4)),Math.random()<e*24&&cx(t[0]+G(-.5,.5),n.y+G(0,6),t[1]+G(-.5,.5),{c:`#ffe14a`,t:`star`,vy:3,sp:.1,size:.6,life:1,b:2.4}),i()<2.6&&(n.n++,J(`ring`),n5(r,t[0],t[1],6),T9(t[0],n.y+3,t[1],`${n.n}/6`),n.n>=6))return x4(`beeSpeed`,1.3,45,`Kraliçe Selamı`,`👑`),xS(!0)}else n.x=t.x,n.z=t.z,(n.q=(n.q||0)-e)<0&&(n.q=.55,S5(t.x+G(-9,9),t.y+11,t.z+G(-9,9),1,Math.max(4,t3()*.7),`#ffb01f`));U.ev&&(U.ev.l=`${_S[n.k][0]} · ${Math.ceil(n.t)} sn`)}(e),(gS-=e)<0&&(gS=.4,function(){let e=U.save,t=e.bty;if(wS){wS=0,t.n++,e.st.bounties=t.n;let n=[S9(22),C9(3+Math.floor(x9().i/3))];p3(25+e.lvl*10),t.n%5==0&&n.push(w9(1)),t.n%25==0&&(e.jelly+=2,n.push(`2 Kraliyet Jölesi`)),W(`banner`,`Görev zinciri x${t.n}`,`+${n.join(`, +`)}`),J(`quest`),CS(),g4()}else!t.k&&e.q.done[4]?CS():t.k&&(t.v===TS?b9()-ES>150&&(ES=b9(),W(`toast`,`⛓️ Zincir görevin değişti, yenisi daha kolay olabilir!`),CS()):(TS=t.v,ES=b9()))}())))}(e),function(e){if(!U.started||fC>=lC.length||(dC+=e)<lC[fC]*60)return;let t=uC[fC++](U.save);J(`rare`),W(`banner`,`🎁 Süre hediyesi!`,t),g4()}(e),function(e){for(let t=_9.length-1;t>=0;t--)if((_9[t].t-=e)<=0){let e=_9[t].f;_9.splice(t,1),e()}for(let t=f9.length-1;t>=0;t--){let n=f9[t];n.t-=e,n.n-=e;let r=U.time*3;if(n.k===`hole`)for(let e=0;e<3;e++){let e=G(6.28),t=n.r*G(.5,1);cx(n.x+Math.cos(e)*t,n.y+G(.3,2.4),n.z+Math.sin(e)*t,{c:[n.c,`#fff`,`#8ac8ff`],sp:.2,vx:-Math.cos(e)*t*1.7-Math.sin(e)*5,vz:-Math.sin(e)*t*1.7+Math.cos(e)*5,life:.6,size:.45,b:2,drag:0})}else if(n.k===`sunbeam`)for(let e=0;e<4;e++)cx(n.x+G(-n.r,n.r)*.6,n.y+G(3,12),n.z+G(-n.r,n.r)*.6,{c:n.c,t:`streak`,vy:-14,sp:.2,size:1.7,life:.5,b:2,drag:0});else for(let e=0;e<2;e++)cx(n.x+Math.cos(r+e*3.14)*n.r*.8,n.y+.6,n.z+Math.sin(r+e*3.14)*n.r*.8,{c:n.c,sp:1,size:.6,vy:1,b:1.6});if(n.n<=0){n.n=.4,ux(n.x,n.y,n.z,n.r,n.c,.5,1.6),h9(n.F,n.x,n.z,n.r,n.k===`hole`?.4:.2,n.m*(n.k===`hole`?.4:.26),n.b);for(let e of t9(n.x,n.z,n.r))n9(e,g9(n.b)*n.m*.35,n.c)}n.t<=0&&f9.splice(t,1)}let t=U.player,n=t.pos,r=u9.length,i=Ex(n.x,n.z,n.y),a=t9(n.x,n.z,17),o=U.stats,s=U.time;for(let c=0;c<r;c++){let l=u9[c],u=l.g.position,d=l.t;l.w-=e,l.cd-=e*o.ability,l.F=i;let f=Math.hypot(u.x-n.x,u.y-n.y,u.z-n.z);f>60&&(u.set(n.x+G(-2,2),n.y+3,n.z+G(-2,2)),l.v.set(0,0,0),l.s=`follow`);let p=9.5*d.spd*o.beeSpeed,m,h,g;if(a.length&&l.s!==`atk`?(l.s=`atk`,l.w=G(.2,.7)):!a.length&&l.s===`atk`&&(l.s=`follow`),l.s===`atk`){let e=a.find(e=>e.boss)||a[c%a.length],t=e.h||1;if(l.w<=0)p*=2.2,m=e.pos.x,h=e.pos.y+t*.5,g=e.pos.z,Math.hypot(u.x-m,u.z-g)<e.r+.9&&(n9(e,g9(l),d.tr),l.w=G(.7,1.1)/(d.spd*o.beeSpeed),l3(l.d,.5),lx(u.x,u.y,u.z,5,{c:d.tr,sp:3,size:.3}),l.v.multiplyScalar(-.6));else{let n=s*1.3+c*m9;m=e.pos.x+Math.cos(n)*(e.r+2.6),h=e.pos.y+t*.6+1.2+Math.sin(s*2+c),g=e.pos.z+Math.sin(n)*(e.r+2.6)}l.cd<=0&&(l.cd=G(9,17),y9(l))}else if(i&&l.s===`follow`&&l.w<=0&&f<20){let e=null;for(let t=0;t<7;t++){let t=G(6.28),r=G(1.5,8.5);if(e5(i,n.x+Math.cos(t)*r,n.z+Math.sin(t)*r,1.1,t=>{t.v>.45&&(!e||t.el===d.el)&&(e=t)}),e&&e.el===d.el)break}e?(l.f=e,l.s=`go`,l.w=5):l.w=.5}if(l.s===`go`&&(!i||f>24||l.w<=0?(l.s=`follow`,l.w=.3):(m=l.f.x,h=l.f.y+1.25,g=l.f.z,Math.hypot(u.x-m,u.z-g)<.7&&(l.s=`pick`,l.w=.75/(d.spd*o.beeSpeed)))),l.s===`pick`&&(m=l.f.x,h=l.f.y+.95,g=l.f.z,Math.random()<e*9&&cx(u.x,u.y-.3,u.z,{c:l.F?.z.fl[l.f.el]||d.tr,sp:.7,size:.2,life:.7,g:1}),l.w<=0)){if(i){let e=T4(t5(l.f,.6)*o.tool.pow*i.z.val*o.pollen*o.beePollen*d3(l.d)*.3*(l.f.el===d.el?1.5:1),i.z);e&&(_3(`elem`,l.f.el,1),l3(l.d,1),Math.random()<.3&&W(`float`,{x:u.x,y:u.y+.6,z:u.z,t:`+`+U.fmt(e),c:`#fff2b0`,s:.72}))}l.s=`follow`,l.w=G(.1,.5),l.cd<=0&&(l.cd=G(11,20),y9(l))}if(l.s===`follow`||l.s===`dive`||m===void 0){l.s===`dive`&&(l.s=`follow`);let e=1.9+Math.sqrt(c+.6)*.62,r=c*m9+s*(d.fly===`orbit`?.9:d.fly===`royal`?.2:.35)*(c%2?1:-1);m=n.x+Math.cos(r)*e-Math.sin(t.face)*.6,g=n.z+Math.sin(r)*e-Math.cos(t.face)*.6,h=n.y+2+c%5*.42+(t.st.speed>.2?.3:0),p=Math.max(p,t.moving*1.25+f*1.4)}let _=l.ph,v=l.s===`pick`?.25:1;switch(d.fly){case`bob`:h+=Math.sin(s*3.2+_)*.4*v;break;case`zig`:m+=Math.sin(s*6+_)*.7*v,h+=Math.cos(s*7+_)*.25*v;break;case`swirl`:m+=Math.cos(s*3+_)*.65*v,g+=Math.sin(s*3+_)*.65*v;break;case`heavy`:h+=-.3+Math.abs(Math.sin(s*2+_))*.5*v;break;case`sleepy`:h+=Math.sin(s*1.1+_)*.55*v;break;case`glide`:h+=Math.sin(s*1.6+_)*.35*v,m+=Math.sin(s*.9+_)*.6*v;break;case`dance`:h+=Math.abs(Math.sin(s*5+_))*.5*v,m+=Math.sin(s*2.5+_)*.5*v;break;case`mech`:h+=Math.round(Math.sin(s*2+_)*2)*.13;break;case`ghost`:m+=Math.sin(s*.8+_)*1.1*v,h+=Math.cos(s*1.3+_)*.4*v;break;case`glitch`:Math.random()<e*1.4&&(u.x+=G(-.9,.9));break;default:h+=Math.sin(s*2.4+_)*.22*v}let y=0,b=0,x=0;for(let e=0;e<r;e++)if(e!==c){let t=u9[e].g.position,n=u.x-t.x,r=u.y-t.y,i=u.z-t.z,a=n*n+r*r+i*i;if(a<1.21&&a>1e-5){let e=(1.1-Math.sqrt(a))*9/Math.sqrt(a);y+=n*e,b+=r*e,x+=i*e}}d9.set(m-u.x,h-u.y,g-u.z);let S=d9.length();d9.multiplyScalar(Math.min(p,S*5.5)/Math.max(S,.001)),l.v.x=h_(l.v.x,d9.x+y,7,e),l.v.y=h_(l.v.y,d9.y+b,7,e),l.v.z=h_(l.v.z,d9.z+x,7,e),u.addScaledVector(l.v,e);let C=Math.hypot(l.v.x,l.v.z),w=l.s===`atk`&&a[0]?Math.atan2(a[0].pos.x-u.x,a[0].pos.z-u.z):C>1.2?Math.atan2(l.v.x,l.v.z):t.face,T=l.yaw;l.yaw=g_(l.yaw,w,7,e),l.g.rotation.y=l.yaw,l.g.visible=u.distanceToSquared(U.camera.position)>3;let E=f_((l.yaw-T)/Math.max(e,.001),-4,4);l.m.rotation.x=h_(l.m.rotation.x,f_(C*.035,0,.55)+(l.s===`pick`?.5:0)+f_(-l.v.y*.05,-.3,.3),8,e),l.m.rotation.z=h_(l.m.rotation.z,-E*.14+(d.fly===`dance`?Math.sin(s*5+_)*.3:0),8,e),d.fly===`mech`&&(l.m.rotation.x*=.5);let D=d.fly===`heavy`?34:d.fly===`sleepy`?20:d.fly===`ghost`?13:d.fly===`royal`?15:d.fly===`glide`?19:44,O=Math.sin(s*D+_)*(D<25?.75:.6);l.L.rotation.z=.25+O,l.R.rotation.z=-.25-O;let ee=1+Math.sin(s*6+_)*.02;l.m.scale.set(ee,2-ee,ee),d.r>=2&&Math.random()<e*(1.5+d.r*2.2)*U.gfx.parts&&cx(u.x,u.y,u.z,{c:d.r>=4?[d.tr,`#fff`]:d.tr,t:d.r>=3?`star`:`dot`,sp:.3,size:.18+d.r*.035,life:.8,b:1.7})}}(e),function(e){let t=U.player,n=t.pos;if(t.shield>0&&(t.shield-=e,t.inv=Math.max(t.inv,.05),Math.random()<e*40)){let e=G(6.28);cx(n.x+Math.cos(e)*1.4,n.y+G(.2,2.4),n.z+Math.sin(e)*1.4,{c:`#ffe88a`,t:`star`,sp:.2,size:.4,b:2})}for(let t=s9.length-1;t>=0;t--)if((s9[t].t-=e)<=0){let e=s9[t].f;s9.splice(t,1),e()}for(let r=y7.length-1;r>=0;r--){let i=y7[r];if(i.die>0){i.die-=e;let t=Math.max(.01,i.die/(i.boss?1.2:.35));i.o.scale.setScalar(t*(i.s||1)),i.o.rotation.y+=e*14,i.boss&&Math.random()<.4&&lx(i.pos.x+G(-2,2),i.pos.y+G(0,4),i.pos.z+G(-2,2),6,{c:[i.B.c,`#fff`],sp:4,size:.6,b:2}),i.die<=0&&(i.g.visible=!1,i.boss&&(U.scene.remove(i.g),y7.splice(r,1)));continue}if(i.boss){l9(i,e);continue}if(i.dead>0){if(i.dead-=e,i.dead<=0){let[e,t,n]=E7(i.z);i.pos.set(e,t,n),i.home=[e,n],i.hp=i.max,i.agro=0,i.o.scale.setScalar(i.s),i.o.rotation.set(0,0,0),i.burn=i.frz=0}continue}let a=n.x-i.pos.x,o=n.z-i.pos.z,s=Math.hypot(a,o),c=s<95&&Math.abs(n.y-i.pos.y)<40;if(i.g.visible=c,!c)continue;if(i.agro=Math.max(0,(i.agro||0)-e),i.fl=Math.max(0,(i.fl||0)-e),i.mat.userData.hit.value=i.fl*5,i.frz=Math.max(0,(i.frz||0)-e),i.cd-=e,i.burn>0){if(i.burn-=e,i.bt=(i.bt||0)-e,i.bt<=0&&(i.bt=.6,n9(i,i.bd*.5,`#ff7a1f`),i.hp<=0))continue;Math.random()<.3&&cx(i.pos.x,i.pos.y+1,i.pos.z,{c:[`#ffe14a`,`#ff5a1f`],vy:3,sp:.6,size:.4,b:2})}i.b.visible=i.hp<i.max,i.b.material.uniforms.k.value=f_(i.hp/i.max);let l=(s<(i.z.i===0?4:8.5)||i.agro>0)&&!t.dead&&Math.abs(n.y-i.pos.y)<5&&s<26;l&&s<14&&(i.agro=Math.max(i.agro,1.5));let u=i.t===`bat`||i.t===`cloud`||i.t===`alien`,d=0;if(i.frz>0?Math.random()<.1&&cx(i.pos.x,i.pos.y+1,i.pos.z,{c:`#c4f4ff`,t:`star`,sp:1,size:.4}):l?(i.yaw=g_(i.yaw,Math.atan2(a,o),6,e),s>i.r+.7?d=3.6+i.z.i*.28:i.cd<=0&&(i.cd=1.25,i.bite=.3,u5(C7(i.z),i.pos,7))):(i.w-=e,i.w<=0&&(i.w=G(1.5,4),i.ty=Math.hypot(i.home[0]-i.pos.x,i.home[1]-i.pos.z)>6?Math.atan2(i.home[0]-i.pos.x,i.home[1]-i.pos.z):G(6.28),i.go=Math.random()<.65),i.yaw=g_(i.yaw,i.ty||0,3,e),d=i.go?1.4:0),d){let t=i.pos.x+Math.sin(i.yaw)*d*e,n=i.pos.z+Math.cos(i.yaw)*d*e;(i.z.sky?Math.hypot(t-i.z.field.x,n-i.z.field.z)<23:g6(t,n)>.2&&Math.abs(g6(t,n)-i.pos.y)<.8)?(i.pos.x=t,i.pos.z=n):i.ty+=2}i.z.sky||(i.pos.y=g6(i.pos.x,i.pos.z)),i.ph+=e*(3+d*1.7),i.g.rotation.y=i.yaw;let f=(i.bite=Math.max(0,(i.bite||0)-e))>0?Math.sin(i.bite/.3*Math.PI):0,p=i.s;if(u)i.o.position.y=.3+Math.sin(U.time*2.6+i.ph*.1)*.25,i.t===`bat`&&i.o.scale.set(p*(1+Math.sin(U.time*15+i.max)*.16),p,p);else if(i.t===`worm`)i.o.scale.set(p,p,p*(1+Math.sin(i.ph*1.6)*.1));else{let e=Math.abs(Math.sin(i.ph)),t=i.t===`hopper`||i.t===`slime`||i.t===`shroom`?1:.18;i.o.position.y=d?e*.45*t:0;let n=1+(e-.5)*.14*t*(d?1:.35);i.o.scale.set(p/Math.sqrt(n),p*n,p/Math.sqrt(n)),i.o.rotation.z=Math.sin(i.ph)*.06}i.o.position.z=f*.8,i.o.rotation.x=f*.35}for(let t of y7)if(!t.boss&&t.g.visible){for(let n of y7)if(n!==t&&n.z===t.z&&n.hp>0){let r=t.pos.x-n.pos.x,i=t.pos.z-n.pos.z,a=Math.hypot(r,i);a<1.7&&a>.01&&(t.pos.x+=r/a*e*2,t.pos.z+=i/a*e*2)}}for(let r of b7)if(r.l>0){r.l-=e,r.vy-=r.g*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.m.position.set(r.x,r.y,r.z),Math.random()<.6&&cx(r.x,r.y,r.z,{c:r.c,sp:.5,size:r.s,life:.4});let i=r.boom?U.boss?.base??n.y:-1e9,a=r.l<=0;r.boom&&r.y<i+.4&&r.vy<0?(ux(r.x,i,r.z,r.boom,r.c,.4,2),lx(r.x,i+.5,r.z,20,{c:r.c,sp:6,g:12,size:.6}),i9(r.x,r.z,r.boom,r.d,i),J(`boom`),a=1):Math.hypot(r.x-n.x,r.y-n.y-1.2,r.z-n.z)<r.s+.75&&(u5(r.d,r),r.slow&&(t.slow=r.slow),a=1),a&&(r.l=0,r.m.visible=!1)}for(let t of x7)if(t.on){t.r+=t.sp*e,t.m.position.set(t.x,t.y+.35,t.z),t.m.scale.set(t.r,5,t.r),t.m.material.opacity=1-t.r/t.max;let r=Math.hypot(n.x-t.x,n.z-t.z);!t.hit&&Math.abs(r-t.r)<.75&&n.y-t.y<.9&&(t.hit=1,u5(t.d,t)),t.r>t.max&&(t.on=0,t.m.visible=!1)}}(e),function(e){let t=.045*(U.stats.regen||1)*(U.weather?.grow||1),n=U.player.pos;for(let r in _x){let i=_x[r],a=Math.hypot(n.x-i.x,n.z-i.z0)<260&&Math.abs(n.y-i.z.y)<130;if(i.m.visible=a,i.low.size){for(let n of i.low){n.v=Math.min(1,n.v+t*e);let r=n.d;n.d+=(n.v-n.d)*Math.min(1,e*9),n.v>=1&&n.d>.995&&(n.d=1,i.low.delete(n)),(a&&Math.abs(r-n.d)>4e-4||n.d===1)&&Tx(i,n)}a&&(i.m.instanceMatrix.needsUpdate=!0)}}if((U.goldT=(U.goldT??14)-e)<0){U.goldT=G(22,40)/(U.stats.goldRate||1);let e=Ex(n.x,n.z,n.y);e&&U.golds.length<3&&r5(e)}for(let t=U.golds.length-1;t>=0;t--){let n=U.golds[t];n.t-=e,n.o.rotation.y+=e;let r=Math.min(1,(24-n.t)*2.5,n.t*2)*(1+Math.sin(U.time*3)*.04);n.o.scale.setScalar(Math.max(.01,r*(.6+.4*n.hp/n.max))),Math.random()<e*12&&cx(n.x+G(-1.2,1.2),n.y+G(1,3),n.z+G(-1.2,1.2),{c:`#ffe14a`,t:`star`,size:.5,vy:1,sp:.3,life:1,b:2}),(n.t<=0||n.hp<=0)&&(U.scene.remove(n.o),U.golds.splice(t,1))}}(e),function(e){let t=U.save;if(!U.converting)return;if(t.pollen<=0){U.converting=!1,W(`converted`);return}let n=Math.max(U.stats.capacity/5,25)*U.stats.convert*e,r=Math.min(t.pollen,n);t.pollen-=r,t.pollen<.5&&(t.pollen=0),E4(r*U.stats.honey,!0),U.convAcc=(U.convAcc||0)+r*U.stats.honey,J(`honey`)}(e),function(e){let t=0;for(let n=b4.length-1;n>=0;n--)(b4[n].t-=e)<=0&&(b4.splice(n,1),t=1);t&&w4()}(e),function(e){U.dayT=(U.dayT+e/720)%1;let t=U.dayT,n=U.player.pos,r=U.amb,i=0;for(;i<ub.length-2&&ub[i+1][0]<t;)i++;let a=ub[i],o=ub[i+1],s=f_((t-a[0])/(o[0]-a[0]));U.night=f_(1-m_(.2,.3,t)+m_(.78,.87,t));let c=U.zone||d2[0],l=+(n.x>700),u=+!!ab(n.x,n.y,n.z);r.gal=l,r.cave=h_(r.cave,u,3,e),r.storm=h_(r.storm,U.weather?.dark||0,.8,e);let{u:d}=U.sky;d.top.value.copy(a[1]).lerp(o[1],s),d.hor.value.copy(a[2]).lerp(o[2],s);let f=p_(.25,1,1-U.night);cb.set(c.fog).multiplyScalar(f),r.fog.lerp(cb,1-Math.exp(-e*1.2)),d.hor.value.lerp(r.fog,.42);let p=.55*f;lb.setRGB(p*.75,p*.85,p),d.top.value.lerp(lb,r.storm*.8),d.hor.value.lerp(lb,r.storm*.7),d.star.value=U.night*(1-r.storm),d.gal.value=l;let m=t<.25?-((.25-t)/.5)*Math.PI:t>.8?Math.PI+(t-.8)/.5*Math.PI:(t-.25)/.55*Math.PI;_b.set(Math.cos(m)*.8,Math.sin(m),.42).normalize(),d.sun.value.copy(_b),d.sunC.value.copy(a[3]).lerp(o[3],s);let h=_b.y>.04?_b:_b.clone().multiplyScalar(-1);h.y<.25&&(h.y=.25,h.normalize()),l&&h.set(.4,.8,.35).normalize();let g=p_(a[4],o[4],s)*m_(0,.16,Math.abs(_b.y)+.06)*(1-r.storm*.6);U.sun.color.copy(d.sunC.value);let _=p_(a[5],o[5],s)*(1-r.storm*.2);l&&(U.sun.color.set(`#d8c0ff`),g=2.1,_=1.5),g*=1-r.cave*.92,_=p_(_,1.25,r.cave),U.sun.intensity=g+(U.flash||0)*5,U.hemi.intensity=_+(U.flash||0)*2,U.flash=Math.max(0,(U.flash||0)-e*4),U.hemi.color.set(`#d4e8ff`).lerp(d.top.value,.35).lerp(cb.set(`#9a7aff`),Math.max(r.cave,l*.7)),U.hemi.groundColor.set(`#a89a68`).multiplyScalar(p_(.45,1,f)).lerp(cb.set(`#4a3a9a`),Math.max(r.cave,l)),tv.rim.value.copy(d.hor.value);let v=2*(U.shadowRange||60)/(U.sun.shadow.mapSize.x||2048);gb.copy(n),gb.x=Math.round(gb.x/v)*v,gb.z=Math.round(gb.z/v)*v,gb.y=Math.round(gb.y/v)*v,U.sun.target.position.copy(gb),U.sun.position.copy(gb).addScaledVector(h,150);let y=U.scene.fog,b=(U.gfx?.view||420)*(l?1:p_(1,.55,r.storm));y.color.copy(d.hor.value),l&&y.color.set(`#1c1048`),y.color.lerp(cb.set(`#2a1c5a`),r.cave*.9),y.near=p_(b*.25,18,r.cave),y.far=p_(b,130,r.cave);let x=1-l;U.cloudMat.emissiveIntensity=p_(.07,.3,f)*(1-r.storm*.6),U.cloudMat.color.setScalar(1-r.storm*.45);for(let t of U.clouds)t.visible=!!x,x&&(t.userData.c.forEach((n,r)=>{n.x+=n.v*e*tv.wind.value,n.x>580&&(n.x=-580),fb.compose(gb.set(n.x,n.y,n.z),pb.setFromEuler(mb.set(0,n.r,0)),hb.setScalar(n.s)),t.setMatrixAt(r,fb)}),t.instanceMatrix.needsUpdate=!0);if((vb-=e)<0){vb=.25;let e=U.lamps.map(e=>[((e.x-n.x)**2+(e.z-n.z)**2+(e.y-n.y)**2)/(e.p||1),e]).filter(e=>e[0]<2600).sort((e,t)=>e[0]-t[0]);U.pts.forEach((t,n)=>{let r=e[n]?.[1];r!==t.userData.q&&(t.userData.q=r,t.intensity=0,r&&(t.position.set(r.x,r.y,r.z),t.color.set(r.c||`#ffc878`)))})}for(let t of U.pts){let n=t.userData.q;t.intensity=n?h_(t.intensity,(n.a?1:U.night)*(n.i||45),4,e):0}}(e),function(e){if(U.blades&&(U.blades.rotation.z+=e*.7*U.windV,U.blades2.rotation.z+=e*.8*U.windV),(b8-=e)>0)return;b8=.2;let t=U.camera.position,n=U.gfx.lod;for(let e of U.batches){let r=Math.hypot(e.c.x-t.x,e.c.y-t.y,e.c.z-t.z)-e.r,i=r<e.far*n,a=!e.b||r<e.near*n;e.a.visible=i&&a,e.b&&(e.b.visible=i&&!a)}U.vents&&U.zone?.id===`volkan`&&(U.smoke=!0)}(e),function(){if(!Sb)return;let e=U.player.pos;Sb.visible=e.x<700&&e.y<82;let t=U.camera,n=e.x-t.position.x,r=e.z-t.position.z,i=Math.hypot(n,r)||1;U.grassC.value.set(e.x+n/i*14,e.z+r/i*14)}(),function(e){let t=U.player.pos,n=U.gfx.parts;mx+=e*26*n;let r=px[U.zone?.amb||`pollen`],i=U.night>.6&&U.zone&&!U.zone.cave&&!U.zone.sky&&U.zone.id!==`buz`&&U.zone.id!==`volkan`;for(;mx>1;){mx--;let e=t.x+G(-24,24),n=t.z+G(-24,24),a=i&&Math.random()<.5?px.fire:r;cx(e,t.y+(a.vy<-.5?G(4,13):G(.3,6)),n,{...a,g:0,drag:0,tw:1,a:.85})}let a=U.weather;if(a?.rain&&!(U.amb.cave>.5)&&t.x<700){hx+=e*420*a.rain*n;let r=U.zone?.id===`buz`;for(;hx>1;)hx--,cx(t.x+G(-20,20),t.y+G(7,15),t.z+G(-20,20),r?{...px.snow,vy:-6,drag:0,life:2}:{c:a.honey?`#ffc83a`:`#a8d8ff`,t:`streak`,size:.75,vy:-26,vx:3,sp:.2,life:.55,drag:0,a:.55,b:1})}for(let t=0;t<x8;t++){let n=T8[t];if(n.l<=0){w8[t*2]&&(w8[t*2]=0);continue}n.l-=e;let r=Math.exp(-n.dr*e);if(n.vx*=r,n.vy=n.vy*r-n.g*e,n.vz*=r,n.home){let t=1-n.l/n.m,r=n.home;n.vx+=(r.x-n.x)*t*e*60,n.vy+=(r.y+1.2-n.y)*t*e*60,n.vz+=(r.z-n.z)*t*e*60}n.tw&&(n.vx+=Math.sin(U.time*2+t)*e*.8,n.vz+=Math.cos(U.time*1.7+t)*e*.8),n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;let i=f_(n.l/n.m);S8[t*3]=n.x,S8[t*3+1]=n.y,S8[t*3+2]=n.z,C8[t*4+3]=n.a*Math.min(1,i*3,(1-i)*8+ +!n.tw),w8[t*2]=n.l<=0?0:n.s*(n.gr?1+(1-i)*n.gr:.4+.6*i)}let o=ex.geometry.attributes;o.position.needsUpdate=o.col.needsUpdate=o.siz.needsUpdate=!0;for(let t of ix)if(t.l>0){t.l-=e;let n=1-t.l/t.t;t.m.scale.setScalar(Math.max(.01,t.r*(1-(1-n)**3))),t.m.material.opacity=1-n,t.l<=0&&(t.m.visible=!1)}for(let t of ax)t.l>0&&(t.l-=e,t.m.material.opacity=t.l/t.t*(Math.random()*.4+.6),t.l<=0&&(t.m.visible=!1));for(let t of ox)t.l>0&&(t.l-=e,t.m.material.uniforms.k.value=1-t.l/t.t,t.l<=0&&(t.m.visible=!1))}(e)}function rD(e){requestAnimationFrame(rD);let t=(e-SE)/1e3;SE=e;let n=f_(t,.001,.05);document.hidden||(gE.info.reset(),nD(n),function(){let{hi:e,lo:t}=U.water,n=U.gfx.refl&&U.player.pos.y<60,r=U.player.pos.x<700;e.visible=r&&n,t.visible=r&&!n;let i=(n?e:t).material.uniforms,a=U.scene.fog;i.fogN.value=a.near,i.fogF.value=a.far,i.lum.value=U.uLum.value=1-U.night*.72,i.rain.value=U.weather?.rain||0}(),_E.render(U.scene,U.camera),U.draw={c:gE.info.render.calls,t:gE.info.render.triangles},function(e){if(!U.started)return;let t=U.save,n=U.player,r=U.stats;(function(e){let t=U.camera,n=innerWidth/2,r=innerHeight/2;for(let i of ST){if(i.l<=0)continue;if(i.l-=e,i.l<=0){i.e.style.display=`none`;continue}let a=1-i.l/i.T;if(CT.set(i.x,i.y+a*1.7,i.z).project(t),CT.z>1){i.e.style.opacity=0;continue}let o=i.s*(a<.12?.5+a*5.4:1.15-Math.min(.15,(a-.12)*.8));i.e.style.opacity=Math.min(1,i.l*3),i.e.style.transform=`translate(${(CT.x*n+n).toFixed(1)}px,${(-CT.y*r+r).toFixed(1)}px) translate(-50%,-50%) scale(${o.toFixed(2)})`}})(e),function(e){if((xT-=e)>0)return;xT=.08;let t=bT.c,n=U.player.pos,r=n.x>700,i=r?1.15:1.5;t.save(),t.clearRect(0,0,184,184),t.beginPath(),t.arc(92,92,88,0,7),t.clip(),t.fillStyle=r?`#160c3c`:`#2f86b8`,t.fillRect(0,0,184,184),t.translate(92,92),t.rotate(U.player.yaw),t.scale(i,i);let[a,o]=r?[n.x-872,n.z-872]:vT(n.x,n.z);t.drawImage(r?yT:_T,-a,-o);let s=(e,a,o,s)=>{let c=r?e-n.x:(e-n.x)/1.484375,l=r?a-n.z:(a-n.z)/1.484375;Math.hypot(c,l)*i>86||(t.fillStyle=`#3a2410`,t.beginPath(),t.arc(c,l,(s+1.4)/i,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(c,l,s/i,0,7),t.fill())};for(let e of U.spots)e.chest||e.place||s(e.x,e.z,e.hive?`#ffb01f`:e.shop?`#4ab0ff`:e.npc?`#fff`:e.boss?`#ff4a4a`:e.race?`#4affa0`:`#c08aff`,e.hive?5:3.6);for(let e of U.enemies)e.hp>0&&e.g.visible&&s(e.pos.x,e.pos.z,`#ff5a5a`,2.4);for(let e of U.golds)s(e.x,e.z,`#ffe14a`,4.5);for(let e of U.places)s(e.x,e.z,U.save.lmF[e.i]?`#ff9ad8`:`#9a8a78`,4);U.combNear&&s(U.combNear.x,U.combNear.z,`#ffd84a`,4),U.ev&&U.ev.k!==`rain`&&s(U.ev.x,U.ev.z,`#ff8af0`,5.5),U.way&&s(U.way.x,U.way.z,`#ff4adf`,5),t.restore(),t.save(),t.translate(92,92),t.rotate(U.player.yaw-U.player.face+Math.PI),t.fillStyle=`#fff`,t.strokeStyle=`#3a2410`,t.lineWidth=2.5,t.beginPath(),t.moveTo(0,-10),t.lineTo(7,7),t.lineTo(0,3),t.lineTo(-7,7),t.closePath(),t.stroke(),t.fill(),t.restore();let c=U.player.yaw,l=$.north.parentElement.clientWidth/2+2;$.north.style.transform=`translate(${Math.sin(c)*l}px,${-Math.cos(c)*l}px)`}(e),cE=Math.abs(cE-t.honey)>Math.max(.5,t.honey*.001)?h_(cE,t.honey,9,e):t.honey,mT($.hon,K(cE));let i=f_(t.pollen/r.capacity);$.pbar.style.transform=`scaleX(${i.toFixed(3)})`,mT($.pol,`${K(t.pollen)} / ${K(r.capacity)}`),$.pbox.classList.toggle(`full`,i>.985);let a=n.combo>4;$.combo.classList.toggle(`on`,a),a&&(mT($.combo.children[0],`x`+n.combo),$.combo.children[2].style.transform=`scaleX(${f_(n.comboT/2.4).toFixed(2)})`);let o=f_(n.hp/r.hp);$.hp.firstChild.style.transform=`scaleX(${o.toFixed(3)})`,mT($.hp.children[1],`${Math.ceil(Math.max(0,n.hp))} / ${r.hp}`),$.dash.style.transform=`scaleY(${f_((n.dashCd||0)/(1.4*r.dashCd)).toFixed(2)})`;let s=U.boss,c=!s;if(gT($.boss,c),s&&(mT($.boss.children[0],s.B?.n||v7[s.t].n),$.boss.querySelector(`i`).style.transform=`scaleX(${f_(s.hp/s.max).toFixed(3)})`,mT($.boss.querySelector(`span`),`${K(Math.max(0,s.hp))} / ${K(s.max)}`)),U.race){let e=U.race;mT($.race.children[0],e.t<0?e.r.name:e.t.toFixed(1)+` sn`),hT($.race.children[1],`Halka ${e.i}/${e.pts.length} · 🥇${e.r.t[0]} 🥈${e.r.t[1]} 🥉${e.r.t[2]}`)}let l=i>.985&&!U.nearHive&&!U.race?{x:U.padPos.x,y:U.padPos.y+3,z:U.padPos.z,l:`Kovan`}:U.ev&&U.ev.k!==`rain`?{x:U.ev.x,y:U.ev.y+3.4,z:U.ev.z,l:U.ev.l||``}:U.way;if(t.st.honey<1&&(l=aE()||l),U.race&&U.race.t>=0){let e=U.race.pts[U.race.i];l={x:e.x,y:e.y,z:e.z,l:`Halka`}}if(l&&!U.uiOpen){let e=Math.hypot(l.x-n.pos.x,l.y-2-n.pos.y,l.z-n.pos.z);if(l===U.way&&e<7)U.way=null,gT($.way,!0);else{uE.set(l.x,l.y,l.z).project(U.camera);let t=uE.x,n=uE.y,r=uE.z>1;r&&(t=-t,n=-1);let i=Math.max(Math.abs(t)/.86,Math.abs(n)/.72),a=i>1||r;a&&(t/=Math.max(i,.01),n/=Math.max(i,.01)),gT($.way,!1),$.way.style.transform=`translate(${((t*.5+.5)*innerWidth).toFixed(0)}px,${((-n*.5+.5)*innerHeight).toFixed(0)}px) translate(-50%,-50%)`,$.way.firstChild.style.transform=`rotate(${a?Math.atan2(t,n)*57.3:180}deg)`,mT($.way.children[1],`${l.l} · ${Math.round(e)} m`)}}else gT($.way,!0);let u=!U.uiOpen&&U.spot&&!n.dead?l7(U.spot):U.converting?`Dönüştürülüyor...`:null;if(gT($.prompt,!u),u&&mT($.prompt.children[1],u),document.body.classList.toggle(`canuse`,!!u),(lE-=e)>0)return;lE=.2,mT($.lvn,t.lvl),$.xpc.style.strokeDasharray=`${t.xp/f3(t.lvl)*100} 100`,gT($.spn,!t.sp),mT($.spn,t.sp);let d=U.zone;mT($.zone,`${d.icon} ${d.name}`);let f=Math.floor(U.dayT*24%24),p=Math.floor(U.dayT*1440%60/10)*10;hT($.wx,`<span title="${U.weather.d}">${U.weather.ic||`☀️`} ${U.weather.n}</span><span>${U.night>.5?`🌙`:`🕐`} ${String(f).padStart(2,`0`)}:${String(p).padStart(2,`0`)}</span>`),gT($.fps,!t.set.fps),t.set.fps&&mT($.fps,`${U.fps||0} FPS`),hT($.buffs,b4.map(e=>`<div title="${e.n}"><b>${e.ic}</b><span>${e.n}</span><u>${Math.ceil(e.t)}</u><i style="transform:scaleX(${(e.t/e.T).toFixed(2)})"></i></div>`).join(``));let m=Object.keys(t.q.act).map(Number).map(e=>S2[e]).sort((e,n)=>(t.q.act[n.i]>=n.amt)-(t.q.act[e.i]>=e.amt)||e.i-n.i),h=5-t.bty.n%5,g=innerHeight<560,_=t.bty.k&&!(g&&(m[0]&&t.q.act[m[0].i]>=m[0].amt||Math.floor(U.time/7)%2))?`<button data-a="bty" class="bty"><b>⛓️ Zincir x${t.bty.n}</b><span>${SS(t.bty)}</span><div><i style="width:${Math.min(100,t.bty.v/t.bty.amt*100).toFixed(1)}%"></i><u>${K(Math.min(t.bty.v,t.bty.amt))}/${K(t.bty.amt)} · ${h===1?`🥚 bu görevde!`:`🥚 ${h} görev sonra`}</u></div></button>`:``;hT($.quests,(g&&_?[]:m.slice(0,g?1:2)).map(e=>{let n=t.q.act[e.i],r=n>=e.amt;return`<button data-a="${r?`claim`:`track`}:${e.i}" class="${r?`ready`:``}"><b>${e.name}</b><span>${r?`Ödülü almak için tıkla!`:C2(e,K)}</span>${r?``:`<div><i style="width:${Math.min(100,n/e.amt*100).toFixed(1)}%"></i><u>${K(Math.min(n,e.amt))}/${K(e.amt)}</u></div>`}</button>`}).join(``)+_);let v=(e,t)=>{let n=$[`n`+e]||=document.querySelector(`#side i[data-n="${e}"]`);gT(n,!t),t&&mT(n,t===!0?`!`:t)};v(`hive`,t.eggs.reduce((e,t)=>e+t,0)),v(`quests`,m.filter(e=>t.q.act[e.i]>=e.amt).length),v(`more`,t.sp||U.dailyReady?.());let y=Cy.tool[Math.max(...t.own.tool)+1],b=Cy.bag[Math.max(...t.own.bag)+1];v(`shop`,y&&y.price<=t.honey||b&&b.price<=t.honey),mT($.pname,t.acc.name),document.getElementById(`afk`).classList.toggle(`on`,!!U.afk);let x=U.nearHive&&!U.converting&&t.pollen<1&&t.st.honey>=1,S=f2[t.lastF]||d2[0],C=U.uiOpen||U.race||U.boss||U.ride||n.dead?``:i>.985&&!U.nearHive?`home`:x?`travel:`+S.id:``;gT($.go,!C),C&&$.go.dataset.a!==C&&($.go.dataset.a=C,$.go.innerHTML=C===`home`?`${bC(`ic_hive`)}Kovana git`:`${bC(`honeyflower`)}Tarlaya dön`);let w=iE();gT($.tut,!w),w&&hT($.tut,w)}(n),SC(U.uiOpen?3:1),U.started&&((CE+=n)>12&&(CE=0,g4()),(wE+=n)>.5&&(wE=0,b3(),x3()),EE++,(TE+=t)>=.5&&(U.fps=Math.round(EE/TE),EE=TE=0,U.save.set.auto!==!1&&((eD=U.fps<48?eD+1:U.fps>57?eD-.34:0)>5&&U.prScale>.6?(U.prScale-=.1,eD=0,yE()):eD>7&&U.fps<34&&U.prScale<=.61&&!U.save.set.gfx&&U.gfxId!==`low`?(eD=0,U.applyGfx({ultra:`high`,high:`med`,med:`low`}[U.gfxId])):eD<-12&&U.prScale<1&&(U.prScale=Math.min(1,U.prScale+.1),eD=0,yE())))))}U.step=nD,U.dbg={on:d_,prestige:g3,prog:_3,startEvent:bS,summon:r9,startRace:f7,swing:d7,PATHS:p2,BRIDGES:h2,SKYBR:v2,ZONES:d2,blocked:ob,groundAt:rb,terrainY:g6,inCave:ab,setWeather:h7,hurtEnemy:n9,damage:u5,ability:y9,syncBees:p9,BEES:t2,get bees(){return u9}},d_(`dress`,a5),addEventListener(`resize`,()=>U.gfx&&U.camera&&_E&&yE()),addEventListener(`orientationchange`,()=>setTimeout(()=>U.ready&&yE(),300)),addEventListener(`pagehide`,g4),addEventListener(`beforeunload`,g4),document.addEventListener(`visibilitychange`,()=>{document.hidden&&g4(),oy(document.hidden),SE=performance.now()}),async function(){(function(){try{let e=localStorage.getItem(l4);U.save=e?p4(JSON.parse(e)):d4(),U.isNew=!e}catch(e){console.warn(`Kayıt okunamadı`,e);try{localStorage.setItem(l4+`-bozuk`,localStorage.getItem(l4)||``)}catch{}U.save=d4(),U.isNew=!0}})(),U.newAcc=function(){let e=U.save,t=e=>Math.floor(Math.random()*e);if(e.acc.id)return!1;e.acc={id:`HL-`+Array.from({length:6},()=>`ABCDEFGHJKLMNPRSTUVYZ23456789`[t(29)]).join(``),name:m4[t(m4.length)]+(100+t(900)),t:Date.now()};try{localStorage.setItem(l4,JSON.stringify(e))}catch{}return!0}(),gE=U.renderer=new l_({canvas:dE(`#c`),antialias:!1,powerPreference:`high-performance`,stencil:!1}),gE.shadowMap.enabled=!0,gE.shadowMap.type=1,gE.info.autoReset=!1,U.scene=new dn,U.camera=new uu(62,1,.15,1e3),U.camera.layers.enable(1),_E=new Sv(gE);let e=new URLSearchParams(location.search).get(`gfx`);U.gfxId=Cv[e]?e:Cv[U.save.set.gfx]?U.save.set.gfx:function(){let e=gE.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``;return/swiftshader|llvmpipe|software|basic render/i.test(n)?`low`:matchMedia(`(pointer: coarse)`).matches?/apple gpu|adreno \(tm\) [678]|mali-g[67]|xclipse|immortalis/i.test(n)?`med`:`low`:/intel|uhd|iris|radeon\(tm\) graphics|vega [38]/i.test(n)?`med`:`high`}(),U.gfx=Cv[U.gfxId],await lv((e,t)=>mE(e*.55,`Modeller yükleniyor...`));let t=[[`Vadi şekilleniyor...`,h6],[`Güneş doğuyor...`,db],[`Nehirler akıyor...`,xb],[`Evler kuruluyor...`,y8],[`Çiçekler açıyor...`,wx],[`Polen uçuşuyor...`,sx],[`Arılar uyanıyor...`,()=>{w4(),function(){let e=nv(),t=new i5(`player`,e);U.scene.add(t.g),t.g.traverse(e=>{e.isMesh&&(e.castShadow=!0)});let n=d2[0].spawn,r=U.save.pos,i={rig:t,mat:e,pos:new F(n[0],6,n[1]),vel:new F,yaw:0,face:Math.PI,pitch:.32,dist:9,cd:9,air:0,jumps:0,swing:0,hp:100,st:{},inv:0,eq:{},dash:0,coy:0};r&&isFinite(r[0]+r[1]+r[2])&&i.pos.set(r[0],r[1]+.3,r[2]),r&&r[3]!==void 0&&(i.yaw=r[3]),i.glider=new tn,i.glider.position.y=2.75,i.glider.visible=!1,t.g.add(i.glider),i.wL=new tn,i.wR=new tn,i.wR.scale.x=-1;for(let e of[i.wL,i.wR])e.position.set(e===i.wL?.12:-.12,.62,-.34),t.t.add(e);return U.player=i,tv.playerPos.value=i.pos,a5(),i}(),p9(),function(){b7.length=0;let e=new Es(1,2);for(let t=0;t<34;t++){let t=new va(e,new ea({toneMapped:!1}));t.visible=!1,t.layers.set(1),U.scene.add(t),b7.push({m:t,l:0})}let t=new rc(1,.045,8,56).rotateX(Math.PI/2);for(let e=0;e<8;e++){let e=new va(t,new ea({toneMapped:!1,transparent:!0}));e.visible=!1,e.layers.set(1),U.scene.add(e),x7.push({m:e,on:0})}for(let e of d2)for(let t=0;t<(e.id===`vadi`?3:6);t++)e9(e);U.enemies=y7}()}],[`Köylüler geliyor...`,()=>{(function(){h5=new _o(uv(`token`),ov,90),h5.frustumCulled=!1,h5.layers.set(1),U.scene.add(h5);for(let e=0;e<90;e++)h5.setMatrixAt(e,g5.makeScale(0,0,0)),h5.setColorAt(e,x5.set(`#fff`));(function(){let e=U.hivePos;e7=nv();let t=dv(`hive_base`,e7);t.position.set(e.x,e.y,e.z),t.rotation.y=e.ry,U.scene.add(t),U.hiveG=new tn,U.hiveG.position.copy(t.position),U.hiveG.rotation.y=e.ry,U.scene.add(U.hiveG),w5=new _o(uv(`hive_cell`),ov,30),w5.receiveShadow=!0,U.hiveG.add(w5),E5=new tn,U.scene.add(E5),n7(),r7()})(),function(){for(let e of d2)if(e.need&&!e.sky){let t=new va(new ws(e.r,e.r,34,72,1,!0),new dc({transparent:!0,side:2,depthWrite:!1,blending:2,uniforms:{uTime:tv.time,p:{value:new F},c:{value:new V(e.fl[0])}},vertexShader:`varying vec3 w; varying vec2 v; void main(){v=uv; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 w; varying vec2 v; uniform float uTime; uniform vec3 p,c; void main(){float d=distance(w,p); float a=smoothstep(26.,3.,d); vec2 q=vec2(v.x*110.,w.y*.52); q.x+=mod(floor(q.y),2.)*.5; vec2 f=abs(fract(q)-.5); float e=smoothstep(.36,.49,max(f.x,f.y)); float s=.3+.7*sin(w.y*1.5-uTime*3.)*.5; gl_FragColor=vec4(c*(e*.9+.12+s*.12),a*.7);}`}));t.position.set(e.x,e.y+10,e.z),t.renderOrder=6,t.layers.set(1),U.scene.add(t),i7[e.id]=t}}(),U.spots||=[];for(let e of b2){let t=new i5(e.m),n=e.y??rb(e.x,e.z,60,200);t.g.position.set(e.x,n,e.z),t.g.rotation.y=e.ry,t.g.scale.setScalar(1.02),U.scene.add(t.g);let r=dv(`ic_scroll`);r.scale.setScalar(.62),r.position.y=3.2,r.castShadow=!1,t.g.add(r),T6(e.x,e.z,.6,n-1,n+2.6,{nocam:1});let i={n:e,r:t,y:n,mk:r};a7.push(i),U.spots.push({x:e.x,y:n,z:e.z,r:3.4,id:`npc_`+e.id,npc:e})}a4.forEach((e,t)=>{let n=e.y??rb(e.x,e.z,90,200),r=new tn,i=dv(`chest_base`),a=dv(`chest_lid`);r.add(i,a),r.position.set(e.x,n,e.z),r.rotation.y=t*1.7,U.scene.add(r),T6(e.x,e.z,.85,n-1,n+.8,{nocam:1});let o={g:r,l:a,i:t,y:n,open:!!U.save.chests[t]};a.rotation.x=o.open?-1.9:0,o7.push(o),U.spots.push({x:e.x,y:n,z:e.z,r:2.6,id:`chest_`+t,chest:o})}),U.spots.push({x:U.padPos.x,y:U.padPos.y,z:U.padPos.z,r:7.5,id:`hive`,hive:1});for(let e=0;e<10;e++){let e=dv(`ring`,nv());e.visible=!1,U.scene.add(e),s7.push(e)}for(let e of d2)e.sky&&e.id===`gok`&&U.spots.push({x:y2.x,y:g6(y2.x,y2.z),z:y2.z,r:6,id:`updraft`,info:1});h7(`acik`,80)})(),Cb.forEach(([e,t],n)=>{let[r,i,a]=U.placePos[n],o={i:n,k:e,n:t,x:r,y:i,z:a};E9.push(o),e===`tramp`?o.sp=0:(e===`dock`&&(o.b=dv(`balloon`),o.b.position.set(r,i-1.05,a),o.b.scale.setScalar(1),U.scene.add(o.b)),e===`rune`&&(o.pads=uS.map((e,t)=>{let n=t*Math.PI/2+Math.PI/4,o=dv(`lm_pad`,nv());return o.position.set(r+Math.cos(n)*3.9,i+.14,a+Math.sin(n)*3.9),o.material.color.set(e).multiplyScalar(.55),U.scene.add(o),{m:o,c:new V(e),g:0}})),U.spots.push({x:r,y:e===`dock`?i+.5:i,z:a,r:e===`rune`?2.6:e===`spring`?4:4.4,id:`lm_`+n,place:1,label:()=>function(e){if(U.ride)return null;let t=!sS(e);return e.k===`dock`?`Balona bin: ${pS(e).n}`:e.pz?e.pz.show?`Sırayı izle...`:`Taşlara aynı sırayla bas!`:t?`${e.n}: ${lS(e)} sn sonra`:{well:`Dilek tut (${K(dS())} bal)`,spring:`Bal kaplıcasında dinlen`,titan:`Titan Çiçeğine dokun`,rune:`Taş bilmecesini başlat`}[e.k]}(o),fn:()=>function(e){let{x:t,y:n,z:r}=e;if(!(U.ride||U.race||e.pz)){if(e.k===`dock`)return function(e,t){U.ride={a:e,b:t,t:0,T:f_(Math.hypot(e.x-t.x,e.z-t.z)/24,6,14)},U.player.yaw=Math.atan2(-(t.x-e.x),-(t.z-e.z)),W(`toast`,`🎈 ${t.n} yolundasın. Zıplarsan atlarsın!`),J(`rare`)}(e,pS(e));if(!sS(e))return J(`err`);if(e.k===`well`){if(!e3(dS()))return;cS(e);let i=Math.random(),a=i<.42?S9(13):i<.68?C9(6+x9().i):i<.88?(x4(`luck`,1.4,90,`Kuyu Şansı`,`🍀`),`90 sn şans +%40`):w9();lx(t,n+1.2,r,46,{c:[`#5ae0ff`,`#fff`,`#ffe14a`],t:`star`,sp:3,vy:7,g:9,size:.5,life:1.3,b:2}),T9(t,n+3,r,`✨ `+a),W(`toast`,`⛲ Dileğin tuttu: <b>${a}</b>`,`gold`),J(`magic`)}if(e.k===`spring`){cS(e),U.player.hp=U.stats.hp,x4(`pollen`,1.3,90,`Bal Kaplıcası`,`♨️`),x4(`speed`,1.15,90,`Zinde`,`💨`);for(let e=0;e<4;e++)setTimeout(()=>ux(t,n+.4,r,3+e,`#ffb52e`,.8,2),e*160);lx(t,n+.6,r,40,{c:[`#ffb52e`,`#fff2a8`],sp:2,vy:4,size:.5,life:1.6,b:1.8}),W(`toast`,`♨️ Dinlendin! 90 sn polen +%30, hız +%15`,`gold`),J(`heal`)}if(e.k===`titan`){cS(e);let i=Math.max(8,t3()*1.1);for(let e=0;e<6;e++)setTimeout(()=>{lx(t,n+5.4,r,20,{c:[`#ff9ad8`,`#ffe14a`,`#fff`],t:`star`,sp:5,vy:5,g:6,size:.55,life:1.4,b:2}),S5(t,n+5,r,3,i,`#ff9ad8`),J(`collect`)},e*170);T4(U.stats.capacity*.5,x9()),W(`toast`,`🌺 Titan Çiçeği patladı! Çantan yarı yarıya doldu, balları topla!`,`gold`),J(`rare`)}if(e.k===`rune`){e.pz={q:Array.from({length:4},()=>Math.random()*4|0),i:0,show:1,t:1,k:0,on:-1,T:40};for(let t=1;t<4;t++)e.pz.q[t]===e.pz.q[t-1]&&(e.pz.q[t]=(e.pz.q[t]+1+(Math.random()*2|0))%4);W(`toast`,`🗿 Işıkların sırasını izle, sonra taşlara bas!`),J(`open`)}}}(o)}))}),aS=new _o(uv(`lost_comb`),nv(),40),aS.frustumCulled=!1,U.scene.add(aS),U.combPos.forEach((e,t)=>aS.setMatrixAt(t,eS.makeScale(0,0,0)))}]];for(let e=0;e<t.length;e++)mE(.55+e/t.length*.35,t[e][0]),await hE(),t[e][1]();U.zone=d2[0],function(e){let t=()=>U.uiOpen||!U.started;addEventListener(`keydown`,e=>{e.target.tagName!==`INPUT`&&e.target.tagName!==`TEXTAREA`&&([`Space`,`Tab`,`ArrowUp`,`ArrowDown`].includes(e.code)&&e.preventDefault(),e.repeat||(e.code===`Space`&&(q.jumpEdge=!0),W(`key`,e.code)),wv[e.code]=!0)}),addEventListener(`keyup`,e=>{wv[e.code]=!1}),addEventListener(`blur`,()=>{for(let e in wv)wv[e]=!1;q.collect=!1,n=null});let n=null;e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`mousedown`,r=>{t()||(r.button===0&&(q.collect=!0),(r.button===2||r.button===1)&&(n=1,r.preventDefault()),r.button===2&&U.save?.set.lock&&e.requestPointerLock&&e.requestPointerLock()?.catch?.(()=>{}))}),addEventListener(`mouseup`,e=>{e.button===0?q.collect=!1:n=null}),addEventListener(`mousemove`,e=>{(document.pointerLockElement||n)&&(q.dx+=e.movementX,q.dy+=e.movementY)}),document.addEventListener(`pointerlockchange`,()=>{q.locked=!!document.pointerLockElement}),e.addEventListener(`wheel`,e=>{e.preventDefault(),q.zoom+=Math.sign(e.deltaY)},{passive:!1}),(matchMedia(`(pointer: coarse)`).matches||`ontouchstart`in window&&navigator.maxTouchPoints>0)&&r(),addEventListener(`touchstart`,()=>{q.touch||r()},{passive:!0,once:!0});function r(){q.touch=!0,document.body.classList.add(`touch`)}let i=Tv(`joy`),a=Tv(`knob`),o=null,s=null,c=0,l=0,u=0,d=e=>{let t=i.getBoundingClientRect(),n=t.width/2,r=(e.clientX-t.left-n)/n,o=(e.clientY-t.top-n)/n,s=Math.hypot(r,o);s>1&&(r/=s,o/=s),q.joy={x:r,y:o,l:Math.min(1,s)},a.style.transform=`translate(${r*n*.6}px,${o*n*.6}px)`};i.addEventListener(`touchstart`,e=>{e.preventDefault(),o=e.changedTouches[0].identifier,d(e.changedTouches[0])},{passive:!1}),e.addEventListener(`touchstart`,e=>{if(e.preventDefault(),!t()){for(let t of e.changedTouches)s===null&&(s=t.identifier,c=t.clientX,l=t.clientY);e.targetTouches.length===2&&(u=Math.hypot(e.targetTouches[0].clientX-e.targetTouches[1].clientX,e.targetTouches[0].clientY-e.targetTouches[1].clientY))}},{passive:!1}),addEventListener(`touchmove`,t=>{for(let e of t.changedTouches)e.identifier===o?d(e):e.identifier===s&&t.targetTouches.length<2&&(q.dx+=(e.clientX-c)*1.7,q.dy+=(e.clientY-l)*1.7,c=e.clientX,l=e.clientY);if(t.target===e&&t.targetTouches.length===2){let e=Math.hypot(t.targetTouches[0].clientX-t.targetTouches[1].clientX,t.targetTouches[0].clientY-t.targetTouches[1].clientY);Math.abs(e-u)>18&&(q.zoom+=e>u?-1:1,u=e)}},{passive:!0});let f=e=>{for(let t of e.changedTouches)t.identifier===o&&(o=null,q.joy=null,a.style.transform=``),t.identifier===s&&(s=null)};addEventListener(`touchend`,f),addEventListener(`touchcancel`,f);let p=(e,t,n)=>{let r=Tv(e);r.addEventListener(`touchstart`,e=>{e.preventDefault(),r.classList.add(`on`),t()},{passive:!1});for(let e of[`touchend`,`touchcancel`])r.addEventListener(e,e=>{e.preventDefault(),r.classList.remove(`on`),n?.()})};p(`tCollect`,()=>q.collect=!0,()=>q.collect=!1),p(`tJump`,()=>{q.jumpEdge=!0,q.tj=!0},()=>q.tj=!1),p(`tUse`,()=>W(`key`,`KeyE`)),p(`tRun`,()=>{q.run=!q.run,Tv(`tRun`).classList.toggle(`lit`,q.run)}),p(`tDash`,()=>W(`key`,`KeyQ`))}(gE.domElement),fw=dw(`#modal`),pw=dw(`#over`),U.dailyReady=ew,U._menu={draw:Sw,A:dT,V:tT,open:bw,close:xw,EQ:Cy,EGGS:i2,SKILLS:e4,slotCost:a3},document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);if(t){let[e,...n]=t.dataset.a.split(`:`);if(!dT[e]){console.error(`eylem yok`,e);return}dT[e](...n),t.closest(`#hud`)&&t.blur()}else e.target===fw?xw():!pw.hidden&&pw._skip&&pw._skip()}),fw.addEventListener(`input`,e=>{let t=e.target.dataset.r;t&&(U.save.set[t]=+e.target.value,ay())}),fw.addEventListener(`change`,async e=>{if(e.target.id===`imp`&&e.target.files[0])try{y4(await e.target.files[0].text()),location.reload()}catch(e){J(`err`),TT(`⚠️ `+mw(e.message),`warn`),fT(e.message)}}),d_(`offline`,e=>sT({t:`Tekrar hoş geldin!`,ic:`ic_hive`,out:[`Sen yokken arıların ${Math.floor(e.sec/3600)?Math.floor(e.sec/3600)+` saat `:``}${Math.floor(e.sec%3600/60)} dakika çalıştı`,`+${K(e.h)} bal`]})),d_(`hive`,()=>{Z?.n===`hive`&&pw.hidden&&Sw()}),function(){for(let e of`hon.inc.pol.pbar.pbox.combo.hp.zone.boss.race.wx.fps.quests.side.buffs.bar.prompt.count.banner.toasts.tut.go.pname.way.lvn.spn.xpc`.split(`.`))$[e]=document.getElementById(e);bT.c=pT(`#mm canvas`).getContext(`2d`),$.north=pT(`#mm b`),function(){_T.width=_T.height=513;let e=_T.getContext(`2d`),t=e.createImageData(513,513),n=U.colData;for(let e=0;e<513;e++)for(let r=0;r<513;r++){let i=e*513+r,a=C3[i],o=i*4;if(a<-.15){let e=f_(-a/9);t.data[o]=96-60*e,t.data[o+1]=206-80*e,t.data[o+2]=226-40*e}else{let e=f_(1+((C3[i-1]??a)-a)*.22+((C3[i-513]??a)-a)*.12,.62,1.35);for(let r=0;r<3;r++)t.data[o+r]=Math.min(255,n[o+r]*e*1.12+10)}t.data[o+3]=255}e.putImageData(t,0,0);for(let t of g2)if(!t.g){let[n,r]=vT(t.x,t.z);e.fillStyle=`rgba(255,255,255,.85)`,e.beginPath(),e.arc(n,r,_2[t.s]*.72+2,0,7),e.fill(),e.fillStyle=`#8fd04a`,e.beginPath(),e.arc(n,r,_2[t.s]*.67,0,7),e.fill()}yT.width=yT.height=256;let r=yT.getContext(`2d`);r.fillStyle=`#160c3c`,r.fillRect(0,0,256,256);for(let e=0;e<160;e++)r.fillStyle=`rgba(255,255,255,${Math.random()*.7})`,r.fillRect(Math.random()*256,Math.random()*256,1.3,1.3);for(let e of g2)e.g&&(r.fillStyle=`#8a5af0`,r.beginPath(),r.arc(e.x-1e3+128,e.z-1e3+128,_2[e.s],0,7),r.fill())}();let e=pT(`#floats`);for(let t=0;t<44;t++){let t=document.createElement(`div`);t.style.display=`none`,e.append(t),ST.push({e:t,l:0})}$.side.innerHTML=[[`shop`,`ic_shop`,`Mağaza`,`B`],[`hive`,`ic_hive`,`Petler`,`H`],[`quests`,`ic_scroll`,`Görevler`,`J`],[`map`,`ic_map`,`Harita`,`M`],[`more`,`ic_star`,`Menü`,`Tab`]].map(([e,t,n,r])=>`<button data-a="menu:${e}" title="${n} (${r})">${bC(t)}<span>${n}</span><i data-n="${e}" hidden></i></button>`).join(``),sE(),d_(`dress`,sE),d_(`float`,wT),d_(`toast`,(e,t)=>TT(e,t)),d_(`banner`,(e,t)=>tE(e,t,`gold`)),d_(`full`,()=>{TT(`🎒 Çantan doldu! Kovana dön.`,`warn`),J(`err`)}),d_(`level`,e=>tE(`Seviye ${e}!`,`1 beceri puanı kazandın`,`gold`)),d_(`beeLevel`,e=>e.lv%5==0&&TT(`🐝 ${n2[e.id].name} seviye ${e.lv} oldu`)),d_(`ach`,({a:e,t,h:n})=>{tE(`${bC(e.ic)}${e.n}`,`Başarım kademe ${t}/5 · +${K(n)} bal`,`ach`)}),d_(`questReady`,e=>{TT(`✅ Görev hazır: <b>${e.name}</b>`,`ok`),J(`ring`)}),d_(`questDone`,({q:e,out:t})=>TT(`🎁 ${e.name}: ${t.join(`, `)}`,`ok`)),d_(`combo`,e=>tE(`Arı Uyumu: `+e.n,e.bt,`ach`)),d_(`goldSpawn`,()=>{TT(`🌟 Yakında bir Altın Çiçek açtı! Vurarak hasat et.`,`gold`),J(`magic`)}),d_(`bossDead`,e=>{sT({t:`${e.n} yenildi!`,ic:`ic_trophy`,out:e.out})}),d_(`bossGone`,e=>TT(`${e} geri çekildi.`)),d_(`death`,()=>{tE(`Bayıldın!`,`Birazdan güvenli noktada uyanacaksın. Hiçbir şey kaybetmedin.`,`bad`),U.race&&p7(!1)}),d_(`zone`,e=>function(e){oE!==e&&U.started&&(oE=e,TT(`${e.icon} ${e.name}`))}(e)),d_(`discover`,({z:e,h:t})=>{tE(`${e.icon} ${e.name}`,`Yeni bölge keşfedildi! +${K(t)} bal`,`gold`)}),d_(`weather`,e=>{U.started&&e.id!==`acik`&&TT(`${e.ic} ${e.n}: ${e.d}`)}),d_(`reward`,sT),d_(`talk`,lT),d_(`open`,e=>bw(...e.split(`:`))),d_(`converted`,()=>{U.convAcc>=1&&(TT(`🍯 +${K(U.convAcc)} bal üretildi`,`ok`),J(`coin`)),U.convAcc=0}),d_(`count`,e=>{$.count.textContent=e,$.count.className=``,$.count.offsetWidth,$.count.className=`go`}),d_(`race`,e=>gT($.race,!e)),d_(`teleport`,()=>{U.spot=null}),d_(`key`,e=>{if(!U.started)return;let t={KeyB:`shop`,KeyH:`hive`,KeyI:`inv`,KeyJ:`quests`,KeyC:`book`,KeyK:`skill`,KeyL:`ach`,KeyM:`map`,KeyN:`fun`,KeyO:`set`,Tab:`more`};e===`Escape`||e===`KeyP`?U.uiOpen?xw():U.race?p7(!1):bw(`set`):t[e]?yw(t[e])?xw():bw(t[e]):U.uiOpen||(e===`KeyE`&&(U.player.dead||function(){let e=U.spot;if(e&&l7(e)){if(e.place)return e.fn();e.hive?U.save.pollen>0?(U.converting=!0,U.convAcc=0,J(`open`)):W(`open`,`hive`):e.shop?W(`open`,`shop:`+e.id):e.npc?e.npc.shop?W(`open`,`shop:arac`):W(`talk`,e.npc):e.chest?function(e){let t=U.save;if(e.open)return;e.open=1,e.anim=1,t.chests[e.i]=1,t.st.chests++,_3(`chest`,0,1);let n=Math.max(400,t3()*50),r=6+e.i,i=e.i>20?4:e.i>14?3:e.i>7?2:1;E4(n,!0),t.treats+=r,t.eggs[i]++,e.i%6==5&&t.jelly++,p3(60+e.i*40),J(`chest`);let a=e.g.position;lx(a.x,a.y+1,a.z,60,{c:[`#ffe14a`,`#fff`,`#ffb01f`],t:`star`,sp:3,vy:6,g:9,size:.55,life:1.4,b:2}),W(`reward`,{t:`Gizli Hazine!`,ic:`chest_base`,out:[`${K(n)} bal`,`${r} kurabiye`,i2[i].name,...e.i%6==5?[`1 Kraliyet Jölesi`]:[]]}),g4()}(e.chest):e.portal?e.id===`portal_galaksi`?U.beeCount>=f2.galaksi.need?l5(f2.galaksi):J(`err`):c5(-152,207,110):e.boss?r9(e.boss):e.race&&f7(e.race)}}()),e===`KeyQ`&&_7())})}(),U.applyGfx(U.gfxId),mE(.92,`Işıklar ayarlanıyor...`),await hE(),U.player.hp=U.stats.hp,U.isNew&&!Object.keys(U.save.q.act).length&&y3(v3(`arda`)),nD(.016);try{await Promise.race([gE.compileAsync(U.scene,U.camera),new Promise(e=>setTimeout(e,6e3))])}catch{}mE(1,`Hazır!`),dE(`#load`).hidden=!0,dE(`#sbtn`).hidden=!1,U.accCard(),SE=performance.now(),requestAnimationFrame(rD),U.ready=!0}().catch(vE);