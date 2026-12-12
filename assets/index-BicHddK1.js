const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./still-D8v4FjbR.js","./base-DnT0Y5gN.js"])))=>i.map(i=>d[i]);
import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,r as c,s as l,t as u}from"./base-DnT0Y5gN.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,k=1018,A=1020,j=35902,ee=35899,M=1021,te=1022,ne=1023,re=1026,ie=1027,ae=1028,oe=1029,se=1030,ce=1031,le=1033,ue=33776,N=33777,de=33778,fe=33779,pe=35840,me=35841,he=35842,ge=35843,_e=36196,ve=37492,ye=37496,be=37488,xe=37489,Se=37490,Ce=37491,we=37808,Te=37809,Ee=37810,De=37811,Oe=37812,ke=37813,Ae=37814,je=37815,Me=37816,Ne=37817,Pe=37818,Fe=37819,P=37820,Ie=37821,Le=36492,Re=36494,F=36495,ze=36283,I=36284,Be=36285,Ve=36286,He=2300,Ue=2301,We=2302,Ge=2303,Ke=2400,qe=2401,Je=2402,Ye=3200,Xe=`srgb`,Ze=`srgb-linear`,Qe=`linear`,$e=`srgb`,et=7680,tt=35044,nt=35048,rt=2e3;function it(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function at(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ot(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function st(){let e=ot(`canvas`);return e.style.display=`block`,e}var ct={};function lt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ut(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=ut(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=ut(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dt(...e){let t=e.join(` `);t in ct||(ct[t]=!0,L(...e))}function ft(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ht=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gt=1234567,_t=Math.PI/180,vt=180/Math.PI;function yt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ht[e&255]+ht[e>>8&255]+ht[e>>16&255]+ht[e>>24&255]+`-`+ht[t&255]+ht[t>>8&255]+`-`+ht[t>>16&15|64]+ht[t>>24&255]+`-`+ht[n&63|128]+ht[n>>8&255]+`-`+ht[n>>16&255]+ht[n>>24&255]+ht[r&255]+ht[r>>8&255]+ht[r>>16&255]+ht[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function bt(e,t){return(e%t+t)%t}function xt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function St(e,t,n){return e===t?0:(n-e)/(t-e)}function Ct(e,t,n){return(1-n)*e+n*t}function wt(e,t,n,r){return Ct(e,t,1-Math.exp(-n*r))}function Tt(e,t=1){return t-Math.abs(bt(e,t*2)-t)}function Et(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ot(e,t){return e+Math.floor(Math.random()*(t-e+1))}function kt(e,t){return e+Math.random()*(t-e)}function At(e){return e*(.5-Math.random())}function jt(e){e!==void 0&&(gt=e);let t=gt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mt(e){return e*_t}function Nt(e){return e*vt}function Pt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ft(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function It(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Lt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Rt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zt(e,t){if(t.constructor===Float32Array)return e;let n=Rt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Bt(e,t){if(t.constructor===Float32Array)return e;let n=Rt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Vt={DEG2RAD:_t,RAD2DEG:vt,generateUUID:yt,clamp:z,euclideanModulo:bt,mapLinear:xt,inverseLerp:St,lerp:Ct,damp:wt,pingpong:Tt,smoothstep:Et,smootherstep:Dt,randInt:Ot,randFloat:kt,randFloatSpread:At,seededRandom:jt,degToRad:Mt,radToDeg:Nt,isPowerOfTwo:Pt,ceilPowerOfTwo:Ft,floorPowerOfTwo:It,setQuaternionFromProperEuler:Lt,normalize:Bt,denormalize:zt},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ut.copy(this).projectOnVector(e),this.sub(Ut)}reflect(e){return this.sub(Ut.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ut=new V,Wt=new Ht,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Gt.makeScale(e,t)),this}rotate(e){return dt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Gt.makeRotation(-e)),this}translate(e,t){return dt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Gt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gt=new H,Kt=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qt=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jt(){let e={enabled:!0,workingColorSpace:Ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Xt(e.r),e.g=Xt(e.g),e.b=Xt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Zt(e.r),e.g=Zt(e.g),e.b=Zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Qe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ze]:{primaries:t,whitePoint:r,transfer:Qe,toXYZ:Kt,fromXYZ:qt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:r,transfer:$e,toXYZ:Kt,fromXYZ:qt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),e}var Yt=Jt();function Xt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Qt,$t=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qt===void 0&&(Qt=ot(`canvas`)),Qt.width=e.width,Qt.height=e.height;let t=Qt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Qt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ot(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Xt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Xt(t[e]/255)*255):t[e]=Xt(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},en=0,tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=yt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nn(r[t].image)):e.push(nn(r[t]))}else e=nn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?$t.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var rn=0,an=new V,on=class e extends mt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=ne,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=yt(),this.name=``,this.source=new tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(an).x}get height(){return this.source.getSize(an).y}get depth(){return this.source.getSize(an).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null,on.DEFAULT_MAPPING=300,on.DEFAULT_ANISOTROPY=1;var sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cn=class extends mt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new on({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ln=class extends cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},un=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dn=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pn.setFromMatrixColumn(e,0).length(),i=1/pn.setFromMatrixColumn(e,1).length(),a=1/pn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hn,e,gn)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),_n.crossVectors(n,yn),_n.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),_n.crossVectors(n,yn)),_n.normalize(),vn.crossVectors(yn,_n),r[0]=_n.x,r[4]=vn.x,r[8]=yn.x,r[1]=_n.y,r[5]=vn.y,r[9]=yn.y,r[2]=_n.z,r[6]=vn.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pn.set(r[0],r[1],r[2]).length(),o=pn.set(r[4],r[5],r[6]).length(),s=pn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mn.copy(this);let c=1/a,l=1/o,u=1/s;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=l,mn.elements[5]*=l,mn.elements[6]*=l,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pn=new V,mn=new fn,hn=new V(0,0,0),gn=new V(1,1,1),_n=new V,vn=new V,yn=new V,bn=new fn,xn=new Ht,Sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xn.setFromEuler(this),this.setFromQuaternion(xn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER=`XYZ`;var Cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wn=0,Tn=new V,En=new Ht,Dn=new fn,On=new V,kn=new V,An=new V,jn=new Ht,Mn=new V(1,0,0),Nn=new V(0,1,0),Pn=new V(0,0,1),Fn={type:`added`},In={type:`removed`},Ln={type:`childadded`,child:null},Rn={type:`childremoved`,child:null},zn=class e extends mt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=yt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Sn,r=new Ht,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fn},normalMatrix:{value:new H}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.multiply(En),this}rotateOnWorldAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.premultiply(En),this}rotateX(e){return this.rotateOnAxis(Mn,e)}rotateY(e){return this.rotateOnAxis(Nn,e)}rotateZ(e){return this.rotateOnAxis(Pn,e)}translateOnAxis(e,t){return Tn.copy(e).applyQuaternion(this.quaternion),this.position.add(Tn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mn,e)}translateY(e){return this.translateOnAxis(Nn,e)}translateZ(e){return this.translateOnAxis(Pn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?On.copy(e):On.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(kn,On,this.up):Dn.lookAt(On,kn,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),En.setFromRotationMatrix(Dn),this.quaternion.premultiply(En.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fn),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(In),Rn.child=e,this.dispatchEvent(Rn),Rn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fn),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,e,An),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,jn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};zn.DEFAULT_UP=new V(0,1,0),zn.DEFAULT_MATRIX_AUTO_UPDATE=!0,zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=class extends zn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Vn={type:`move`},Hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Un={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Wn={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function Kn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Yt.workingColorSpace){if(e=bt(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kn(i,r,e+1/3),this.g=Kn(i,r,e),this.b=Kn(i,r,e-1/3)}return Yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Xe){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xe){let n=Un[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}copyLinearToSRGB(e){return this.r=Zt(e.r),this.g=Zt(e.g),this.b=Zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xe){return Yt.workingToColorSpace(qn.copy(this),e),Math.round(z(qn.r*255,0,255))*65536+Math.round(z(qn.g*255,0,255))*256+Math.round(z(qn.b*255,0,255))}getHexString(e=Xe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.workingToColorSpace(qn.copy(this),t);let n=qn.r,r=qn.g,i=qn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Yt.workingColorSpace){return Yt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Xe){Yt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,r=qn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Gn);let n=Ct(Wn.h,Gn.h,t),r=Ct(Wn.s,Gn.s,t),i=Ct(Wn.l,Gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new U;U.NAMES=Un;var Jn=class extends zn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new V,Xn=new V,Zn=new V,Qn=new V,$n=new V,er=new V,tr=new V,nr=new V,rr=new V,ir=new V,ar=new sn,or=new sn,sr=new sn,cr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yn.subVectors(e,t),r.cross(Yn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Yn.subVectors(r,t),Xn.subVectors(n,t),Zn.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Xn),s=Yn.dot(Zn),c=Xn.dot(Xn),l=Xn.dot(Zn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qn)!==null&&Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Qn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Qn.x),s.addScaledVector(a,Qn.y),s.addScaledVector(o,Qn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ar.setScalar(0),or.setScalar(0),sr.setScalar(0),ar.fromBufferAttribute(e,t),or.fromBufferAttribute(e,n),sr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ar,i.x),a.addScaledVector(or,i.y),a.addScaledVector(sr,i.z),a}static isFrontFacing(e,t,n,r){return Yn.subVectors(n,t),Xn.subVectors(e,t),Yn.cross(Xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Yn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;$n.subVectors(r,n),er.subVectors(i,n),nr.subVectors(e,n);let s=$n.dot(nr),c=er.dot(nr);if(s<=0&&c<=0)return t.copy(n);rr.subVectors(e,r);let l=$n.dot(rr),u=er.dot(rr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector($n,a);ir.subVectors(e,i);let f=$n.dot(ir),p=er.dot(ir);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(er,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return tr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(tr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector($n,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,dr):dr.fromBufferAttribute(r,t),dr.applyMatrix4(e.matrixWorld),this.expandByPoint(dr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dr),dr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),br.subVectors(this.max,yr),pr.subVectors(e.a,yr),mr.subVectors(e.b,yr),hr.subVectors(e.c,yr),gr.subVectors(mr,pr),_r.subVectors(hr,mr),vr.subVectors(pr,hr);let t=[0,-gr.z,gr.y,0,-_r.z,_r.y,0,-vr.z,vr.y,gr.z,0,-gr.x,_r.z,0,-_r.x,vr.z,0,-vr.x,-gr.y,gr.x,0,-_r.y,_r.x,0,-vr.y,vr.x,0];return!Cr(t,pr,mr,hr,br)||(t=[1,0,0,0,1,0,0,0,1],!Cr(t,pr,mr,hr,br))?!1:(xr.crossVectors(gr,_r),t=[xr.x,xr.y,xr.z],Cr(t,pr,mr,hr,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new V,new V,new V,new V,new V,new V,new V,new V],dr=new V,fr=new lr,pr=new V,mr=new V,hr=new V,gr=new V,_r=new V,vr=new V,yr=new V,br=new V,xr=new V,Sr=new V;function Cr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sr.fromArray(e,a);let o=i.x*Math.abs(Sr.x)+i.y*Math.abs(Sr.y)+i.z*Math.abs(Sr.z),s=t.dot(Sr),c=n.dot(Sr),l=r.dot(Sr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wr=Tr();function Tr(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Er(e){Math.abs(e)>65504&&L(`DataUtils.toHalfFloat(): Value out of range.`),e=z(e,-65504,65504),wr.floatView[0]=e;let t=wr.uint32View[0],n=t>>23&511;return wr.baseTable[n]+((t&8388607)>>wr.shiftTable[n])}function Dr(e){let t=e>>10;return wr.uint32View[0]=wr.mantissaTable[wr.offsetTable[t]+(e&1023)]+wr.exponentTable[t],wr.floatView[0]}var Or=class{static toHalfFloat(e){return Er(e)}static fromHalfFloat(e){return Dr(e)}},kr=new V,Ar=new B,jr=0,Mr=class extends mt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tt,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:Rt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix4(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyNormalMatrix(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.transformDirection(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?zt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Bt(e,this.array):Math.round(e*t)}},Nr=class extends Mr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Pr=class extends Mr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends Mr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fr=new lr,Ir=new V,Lr=new V,Rr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Fr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ir,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Lr)),this.expandByPoint(Ir.copy(e.center).sub(Lr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zr=0,Br=new fn,Vr=new zn,Hr=new V,Ur=new lr,Wr=new lr,Gr=new V,G=class e extends mt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zr++}),this.uuid=yt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(it(e)?Pr:Nr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Br.makeRotationFromQuaternion(e),this.applyMatrix4(Br),this}rotateX(e){return Br.makeRotationX(e),this.applyMatrix4(Br),this}rotateY(e){return Br.makeRotationY(e),this.applyMatrix4(Br),this}rotateZ(e){return Br.makeRotationZ(e),this.applyMatrix4(Br),this}translate(e,t,n){return Br.makeTranslation(e,t,n),this.applyMatrix4(Br),this}scale(e,t,n){return Br.makeScale(e,t,n),this.applyMatrix4(Br),this}lookAt(e){return Vr.lookAt(e),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ur.setFromBufferAttribute(n),this.morphTargetsRelative?(Gr.addVectors(this.boundingBox.min,Ur.min),this.boundingBox.expandByPoint(Gr),Gr.addVectors(this.boundingBox.max,Ur.max),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(Ur.min),this.boundingBox.expandByPoint(Ur.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Ur.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Wr.setFromBufferAttribute(n),this.morphTargetsRelative?(Gr.addVectors(Ur.min,Wr.min),Ur.expandByPoint(Gr),Gr.addVectors(Ur.max,Wr.max),Ur.expandByPoint(Gr)):(Ur.expandByPoint(Wr.min),Ur.expandByPoint(Wr.max))}Ur.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Gr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Gr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Gr.fromBufferAttribute(a,t),o&&(Hr.fromBufferAttribute(e,t),Gr.add(Hr)),r=Math.max(r,n.distanceToSquared(Gr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Mr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Mr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gr.fromBufferAttribute(e,t),Gr.normalize(),e.setXYZ(t,Gr.x,Gr.y,Gr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Mr(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=tt,this.updateRanges=[],this.version=0,this.uuid=yt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=yt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Jr=new V,Yr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Rt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix4(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyNormalMatrix(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.transformDirection(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){lt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Mr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?zt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Bt(e,this.data.array):Math.round(e*t)}},Xr=new V,Zr=new V,Qr=new H,$r=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Xr.subVectors(n,t).cross(Zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qr.getNormalMatrix(e),r=this.coplanarPoint(Xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ei=0,ti=class extends mt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=yt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=et,this.stencilZFail=et,this.stencilZPass=et,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new $r().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ni=new V,ri=new V,ii=new V,ai=new V,oi=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ri.copy(e).add(t).multiplyScalar(.5),ii.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ri);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ii),o=ai.dot(this.direction),s=-ai.dot(ii),c=ai.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ri).addScaledVector(ii,d),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,N=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=re*(ue*D+N*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new fn,li=new oi,ui=new Rr,di=new V,fi=new V,pi=new V,mi=new V,hi=new V,gi=new V,_i=new V,vi=new V,K=class extends zn{constructor(e=new G,t=new si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2)||(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),(n.boundingBox===null||li.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=yi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new V;cr.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=cr.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=cr.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=cr.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};cr.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends on{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=class extends Mr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new fn,wi=new fn,Ti=[],Ei=new lr,Di=new fn,Oi=new K,ki=new Rr,Ai=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Ei.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),ki.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ci),wi.multiplyMatrices(n,Ci),Oi.matrixWorld=wi,Oi.raycast(e,Ti);for(let e=0,n=Ti.length;e<n;e++){let n=Ti[e];n.instanceId=i,n.object=this,t.push(n)}Ti.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,ae,E));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new Rr,Mi=new B(.5,.5),Ni=new V,Pi=class{constructor(e=new $r,t=new $r,n=new $r,r=new $r,i=new $r,a=new $r){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476+Mi.distanceTo(e.center),ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ni.x=r.normal.x>0?e.max.x:e.min.x,Ni.y=r.normal.y>0?e.max.y:e.min.y,Ni.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ni)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fi=new fn,Ii=class e{constructor(){this.coordinateSystem=rt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Fi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Pi),n[e].setFromProjectionMatrix(Fi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Li=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ri=new V,zi=new V,Bi=new fn,Vi=new oi,Hi=new Rr,Ui=new V,Wi=new V,Gi=class extends zn{constructor(e=new G,t=new Li){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ri.fromBufferAttribute(t,e-1),zi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ri.distanceTo(zi);e.setAttribute(`lineDistance`,new W(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hi.copy(n.boundingSphere),Hi.applyMatrix4(r),Hi.radius+=i,e.ray.intersectsSphere(Hi)===!1)return;Bi.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Bi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ki(this,e,Vi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ki(this,e,Vi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ki(this,e,Vi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ki(this,e,Vi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ri.fromBufferAttribute(s,i),zi.fromBufferAttribute(s,a),n.distanceSqToSegment(Ri,zi,Ui,Wi)>r)return;Ui.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ui);if(!(c<t.near||c>t.far))return{distance:c,point:Wi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var qi=new V,Ji=new V,Yi=class extends Gi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)qi.fromBufferAttribute(t,e),Ji.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+qi.distanceTo(Ji);e.setAttribute(`lineDistance`,new W(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Xi=class extends Gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Zi=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qi=new fn,$i=new oi,ea=new Rr,ta=new V,na=class extends zn{constructor(e=new G,t=new Zi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ea.radius+=i,e.ray.intersectsSphere(ea)===!1)return;Qi.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Qi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ta.fromBufferAttribute(l,n),ra(ta,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ta.fromBufferAttribute(l,a),ra(ta,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ra(e,t,n,r,i,a,o){let s=$i.distanceSqToPoint(e);if(s<n){let n=new V;$i.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends on{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},aa=class extends on{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},oa=class extends on{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=re,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends oa{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=re){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},la=class e extends G{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ua=class e extends G{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class e extends G{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fa=class e extends da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pa=class e extends G{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ma=class e extends G{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ha=class e extends G{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ga=class extends G{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new V,i=new V;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start,u=c.count;for(let e=l,s=l+u;e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),_a(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),_a(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new W(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function _a(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)===!0||n.has(i)===!0?!1:(n.add(r),n.add(i),!0)}function va(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ba(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ba(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ya(e){let t={};for(let n=0;n<e.length;n++){let r=va(e[n]);for(let e in r)t[e]=r[e]}return t}function ba(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Ca={clone:va,merge:ya},wa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ta=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,q=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wa,this.fragmentShader=Ta,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=xa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends q{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Da=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ye,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Aa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ja=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ma=class extends ja{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ke,endingEnd:Ke}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qe:i=e,o=2*t-n;break;case Je:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case qe:a=e,s=2*n-t;break;case Je:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Na=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Pa=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fa=class extends ja{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ra(n,t,g,y,r);i[p]=Ia(x,o,_,b,m)}return i}};function Ia(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function La(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ra(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ia(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=La(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var za=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Aa(e.settings)&&(n.settings={inTangents:ka(e.settings.inTangents,Array),outTangents:ka(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case He:t=this.InterpolantFactoryMethodDiscrete;break;case Ue:t=this.InterpolantFactoryMethodLinear;break;case We:t=this.InterpolantFactoryMethodSmooth;break;case Ge:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return He;case this.InterpolantFactoryMethodLinear:return Ue;case this.InterpolantFactoryMethodSmooth:return We;case this.InterpolantFactoryMethodBezier:return Ge}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Aa(this.settings)&&(Ba(this.settings.inTangents,e),Ba(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Aa(this.settings)&&(Va(this.settings.inTangents,e),Va(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&at(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===We,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Aa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ba(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Va(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}za.prototype.ValueTypeName=``,za.prototype.TimeBufferType=Float32Array,za.prototype.ValueBufferType=Float32Array,za.prototype.DefaultInterpolation=Ue;var Ha=class extends za{constructor(e,t,n){super(e,t,n)}};Ha.prototype.ValueTypeName=`bool`,Ha.prototype.ValueBufferType=Array,Ha.prototype.DefaultInterpolation=He,Ha.prototype.InterpolantFactoryMethodLinear=void 0,Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends za{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName=`color`;var Wa=class extends za{constructor(e,t,n,r){super(e,t,n,r)}};Wa.prototype.ValueTypeName=`number`;var Ga=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ht.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ka=class extends za{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName=`quaternion`,Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends za{constructor(e,t,n){super(e,t,n)}};qa.prototype.ValueTypeName=`string`,qa.prototype.ValueBufferType=Array,qa.prototype.DefaultInterpolation=He,qa.prototype.InterpolantFactoryMethodLinear=void 0,qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends za{constructor(e,t,n,r){super(e,t,n,r)}};Ja.prototype.ValueTypeName=`vector`;var Ya={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Xa(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Xa(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Xa(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Za=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Qa=class{constructor(e){this.manager=e===void 0?Za:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var $a=new WeakMap,eo=class extends Qa{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ya.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=$a.get(a);e===void 0&&(e=[],$a.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ot(`img`);function s(){l(),t&&t(this);let n=$a.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}$a.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ya.remove(`image:${e}`);let n=$a.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}$a.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ya.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},to=class extends Qa{constructor(e){super(e)}load(e,t,n,r){let i=new on,a=new eo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},no=new V,ro=new Ht,io=new V,ao=class extends zn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=rt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,ro,io),io.x===1&&io.y===1&&io.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,ro,io.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(no,ro,io),io.x===1&&io.y===1&&io.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,ro,io.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oo=new V,so=new B,co=new B,lo=class extends ao{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_t*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vt*2*Math.atan(Math.tan(_t*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oo.x,oo.y).multiplyScalar(-e/oo.z),oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oo.x,oo.y).multiplyScalar(-e/oo.z)}getViewSize(e,t){return this.getViewBounds(e,so,co),t.subVectors(co,so)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_t*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uo=class extends ao{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fo=class extends G{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},po=new WeakMap,mo=class extends Qa{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ya.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{po.has(a)===!0?(r&&r(po.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Ya.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),po.set(s,t),Ya.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ya.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ho=-90,go=1,_o=class extends zn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lo(ho,go,e,t);r.layers=this.layers,this.add(r);let i=new lo(ho,go,e,t);i.layers=this.layers,this.add(i);let a=new lo(ho,go,e,t);a.layers=this.layers,this.add(a);let o=new lo(ho,go,e,t);o.layers=this.layers,this.add(o);let s=new lo(ho,go,e,t);s.layers=this.layers,this.add(s);let c=new lo(ho,go,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vo=class extends lo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yo=`\\[\\]\\.:\\/`,bo=RegExp(`[\\[\\]\\.:\\/]`,`g`),xo=`[^\\[\\]\\.:\\/]`,So=`[^`+yo.replace(`\\.`,``)+`]`,Co=`((?:WC+[\\/:])*)`.replace(`WC`,xo),wo=`(WCOD+)?`.replace(`WCOD`,So),To=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xo),Eo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xo),Do=RegExp(`^`+Co+wo+To+Eo+`$`),Oo=[`material`,`materials`,`bones`,`map`],ko=class{constructor(e,t,n){let r=n||Ao.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ao=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bo,``)}static parseTrackName(e){let t=Do.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Oo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ao.Composite=ko,Ao.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ao.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ao.prototype.GetterByBindingType=[Ao.prototype._getValue_direct,Ao.prototype._getValue_array,Ao.prototype._getValue_arrayElement,Ao.prototype._getValue_toArray],Ao.prototype.SetterByBindingTypeAndVersioning=[[Ao.prototype._setValue_direct,Ao.prototype._setValue_direct_setNeedsUpdate,Ao.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ao.prototype._setValue_array,Ao.prototype._setValue_array_setNeedsUpdate,Ao.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ao.prototype._setValue_arrayElement,Ao.prototype._setValue_arrayElement_setNeedsUpdate,Ao.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ao.prototype._setValue_fromArray,Ao.prototype._setValue_fromArray_setNeedsUpdate,Ao.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jo=class extends Kr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Mo=new fn,No=class{constructor(e,t,n=0,r=1/0){this.ray=new oi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Mo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mo),this}intersectObject(e,t=!0,n=[]){return Fo(e,this,n,t),n.sort(Po),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Fo(e[r],this,n,t);return n.sort(Po),n}};function Po(e,t){return e.distance-t.distance}function Fo(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Fo(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Io=new V,Lo=new V,Ro=new V,zo=new V,Bo=new V,Vo=new V,Ho=new V,Uo=class{constructor(e=new V,t=new V){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Io.subVectors(e,this.start),Lo.subVectors(this.end,this.start);let n=Lo.dot(Lo);if(n===0)return 0;let r=Lo.dot(Io)/n;return t&&(r=z(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Vo,n=Ho){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;Ro.subVectors(c,o),zo.subVectors(l,s),Bo.subVectors(o,s);let u=Ro.dot(Ro),d=zo.dot(zo),f=zo.dot(Bo);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=z(a,0,1);else{let e=Ro.dot(Bo);if(d<=r)a=0,i=z(-e/u,0,1);else{let t=Ro.dot(zo),n=u*d-t*t;i=n===0?0:z((t*f-e*d)/n,0,1),a=(t*i+f)/d,a<0?(a=0,i=z(-e/u,0,1)):a>1&&(a=1,i=z((t-e)/u,0,1))}}return t.copy(o).addScaledVector(Ro,i),n.copy(s).addScaledVector(zo,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Wo(e,t,n,r){let i=Go(r);switch(n){case M:return e*t;case ae:case oe:return e*t/i.components*i.byteLength;case se:case ce:return e*t*2/i.components*i.byteLength;case te:return e*t*3/i.components*i.byteLength;case ne:case le:return e*t*4/i.components*i.byteLength;case ue:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:case ge:return Math.max(e,16)*Math.max(t,8)/4;case pe:case he:return Math.max(e,8)*Math.max(t,8)/2;case _e:case ve:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ye:case Se:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ee:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case P:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ie:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Le:case Re:case F:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ze:case I:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Be:case Ve:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Go(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case k:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case j:case ee:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ko(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function qo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Jo={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
		return vec3( texture2D( gradientMap, coord ).r );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},J={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Yo={basic:{uniforms:ya([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Jo.meshbasic_vert,fragmentShader:Jo.meshbasic_frag},lambert:{uniforms:ya([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Jo.meshlambert_vert,fragmentShader:Jo.meshlambert_frag},phong:{uniforms:ya([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jo.meshphong_vert,fragmentShader:Jo.meshphong_frag},standard:{uniforms:ya([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jo.meshphysical_vert,fragmentShader:Jo.meshphysical_frag},toon:{uniforms:ya([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new U(0)}}]),vertexShader:Jo.meshtoon_vert,fragmentShader:Jo.meshtoon_frag},matcap:{uniforms:ya([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Jo.meshmatcap_vert,fragmentShader:Jo.meshmatcap_frag},points:{uniforms:ya([J.points,J.fog]),vertexShader:Jo.points_vert,fragmentShader:Jo.points_frag},dashed:{uniforms:ya([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jo.linedashed_vert,fragmentShader:Jo.linedashed_frag},depth:{uniforms:ya([J.common,J.displacementmap]),vertexShader:Jo.depth_vert,fragmentShader:Jo.depth_frag},normal:{uniforms:ya([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Jo.meshnormal_vert,fragmentShader:Jo.meshnormal_frag},sprite:{uniforms:ya([J.sprite,J.fog]),vertexShader:Jo.sprite_vert,fragmentShader:Jo.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jo.background_vert,fragmentShader:Jo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Jo.backgroundCube_vert,fragmentShader:Jo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jo.cube_vert,fragmentShader:Jo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jo.equirect_vert,fragmentShader:Jo.equirect_frag},distance:{uniforms:ya([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jo.distance_vert,fragmentShader:Jo.distance_frag},shadow:{uniforms:ya([J.lights,J.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Jo.shadow_vert,fragmentShader:Jo.shadow_frag}};Yo.physical={uniforms:ya([Yo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Jo.meshphysical_vert,fragmentShader:Jo.meshphysical_frag};var Xo={r:0,b:0,g:0},Zo=new fn,Qo=new H;Qo.set(-1,0,0,0,1,0,0,0,1);function $o(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new la(1,1,1),new q({name:`BackgroundCubeMaterial`,uniforms:va(Yo.backgroundCube.uniforms),vertexShader:Yo.backgroundCube.vertexShader,fragmentShader:Yo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qo),l.material.toneMapped=Yt.getTransfer(i.colorSpace)!==$e,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new ma(2,2),new q({name:`BackgroundMaterial`,uniforms:va(Yo.background.uniforms),vertexShader:Yo.background.vertexShader,fragmentShader:Yo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(i.colorSpace)!==$e,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Xo,Sa(e)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function es(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ts(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ns(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new $r,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var is=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ia(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new la(5,5,5),i=new q({name:`CubemapFromEquirect`,uniforms:va(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new _o(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},as=256,os=3,ss=20,cs=256,ls=16,us=3,ds=new V,fs=new U,ps=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _o(1,10,null),this._boxMesh=new K(new la(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ds}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fs));let h=new _o(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ys(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(as,It(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?as:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ms(e,!1,!1),n=Math.log2(e)-os;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ms(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ys()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gs(),this._integrationMaterial=_s());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ls);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-us)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vs());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ms(e,t,n){return new is(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:Ze,depthBuffer:n})}function hs(e,t,n){return new q({name:e,uniforms:t,vertexShader:Jo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gs(){return hs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cs}u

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
	`)}function _s(){return hs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ls}},`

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
	`)}function vs(){return hs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ss}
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
	`)}function ys(){return hs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bs(){return hs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new is(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ps(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ps(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ss(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Pr:Nr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ws(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ts(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Es(e,t,n){let r=new WeakMap,i=new sn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new un(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ds(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Os={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ks(e,t,n,r,i,a){let o=new ln(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new G;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new uo(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ln(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new ln(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new oa(t,n),a===!0&&(l.format=ie,l.type=A)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Yt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Os[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var As=new on,js=new oa(1,1),Ms=new sa(1),Ns=new un,Ps=new dn,Fs=new ia,Is=[],Ls=[],Rs=new Float32Array(16),zs=new Float32Array(9),Bs=new Float32Array(4);function Vs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Is[i];if(a===void 0&&(a=new Float32Array(i),Is[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Us(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ws(e,t){let n=Ls[t];n===void 0&&(n=new Int32Array(t),Ls[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2fv(this.addr,t),Us(n,t)}}function qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hs(n,t))return;e.uniform3fv(this.addr,t),Us(n,t)}}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4fv(this.addr,t),Us(n,t)}}function Ys(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;Bs.set(r),e.uniformMatrix2fv(this.addr,!1,Bs),Us(n,r)}}function Xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;zs.set(r),e.uniformMatrix3fv(this.addr,!1,zs),Us(n,r)}}function Zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;Rs.set(r),e.uniformMatrix4fv(this.addr,!1,Rs),Us(n,r)}}function Qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2iv(this.addr,t),Us(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hs(n,t))return;e.uniform3iv(this.addr,t),Us(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4iv(this.addr,t),Us(n,t)}}function nc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2uiv(this.addr,t),Us(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hs(n,t))return;e.uniform3uiv(this.addr,t),Us(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4uiv(this.addr,t),Us(n,t)}}function oc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?oc(js):As,n.setTexture2D(t||a,i)}function cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ps,i)}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?oc(Ms):Fs,n.setTextureCube(t||a,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ns,i)}function dc(e){switch(e){case 5126:return Gs;case 35664:return Ks;case 35665:return qs;case 35666:return Js;case 35674:return Ys;case 35675:return Xs;case 35676:return Zs;case 5124:case 35670:return Qs;case 35667:case 35671:return $s;case 35668:case 35672:return ec;case 35669:case 35673:return tc;case 5125:return nc;case 36294:return rc;case 36295:return ic;case 36296:return ac;case 35678:case 36198:case 36298:case 36306:case 35682:return sc;case 35679:case 36299:case 36307:return cc;case 35680:case 36300:case 36308:case 36293:return lc;case 36289:case 36303:case 36311:case 36292:return uc}}function fc(e,t){e.uniform1fv(this.addr,t)}function pc(e,t){let n=Vs(t,this.size,2);e.uniform2fv(this.addr,n)}function mc(e,t){let n=Vs(t,this.size,3);e.uniform3fv(this.addr,n)}function hc(e,t){let n=Vs(t,this.size,4);e.uniform4fv(this.addr,n)}function gc(e,t){let n=Vs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _c(e,t){let n=Vs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vc(e,t){let n=Vs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yc(e,t){e.uniform1iv(this.addr,t)}function bc(e,t){e.uniform2iv(this.addr,t)}function xc(e,t){e.uniform3iv(this.addr,t)}function Sc(e,t){e.uniform4iv(this.addr,t)}function Cc(e,t){e.uniform1uiv(this.addr,t)}function wc(e,t){e.uniform2uiv(this.addr,t)}function Tc(e,t){e.uniform3uiv(this.addr,t)}function Ec(e,t){e.uniform4uiv(this.addr,t)}function Dc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?oc(js):As;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Oc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ps,a[e])}function kc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?oc(Ms):Fs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ac(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ns,a[e])}function jc(e){switch(e){case 5126:return fc;case 35664:return pc;case 35665:return mc;case 35666:return hc;case 35674:return gc;case 35675:return _c;case 35676:return vc;case 5124:case 35670:return yc;case 35667:case 35671:return bc;case 35668:case 35672:return xc;case 35669:case 35673:return Sc;case 5125:return Cc;case 36294:return wc;case 36295:return Tc;case 36296:return Ec;case 35678:case 36198:case 36298:case 36306:case 35682:return Dc;case 35679:case 36299:case 36307:return Oc;case 35680:case 36300:case 36308:case 36293:return kc;case 36289:case 36303:case 36311:case 36292:return Ac}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dc(t.type)}},Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jc(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function Ic(e,t){e.seq.push(t),e.map[t.id]=t}function Lc(e,t,n){let r=e.name,i=r.length;for(Fc.lastIndex=0;;){let a=Fc.exec(r),o=Fc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ic(n,l===void 0?new Mc(s,e,t):new Nc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pc(s),Ic(n,e)),n=e}}}var Rc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Lc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Bc=37297,Vc=0;function Hc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Uc=new H;function Wc(e){Yt._getMatrix(Uc,Yt.workingColorSpace,e);let t=`mat3( ${Uc.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(e)){case Qe:return[t,`LinearTransferOETF`];case $e:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hc(e.getShaderSource(t),r)}return i}function Kc(e,t){let n=Wc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var qc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Jc(e,t){let n=qc[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yc=new V;function Xc(){return Yt.getLuminanceCoefficients(Yc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yc.x.toFixed(4)}, ${Yc.y.toFixed(4)}, ${Yc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(el).join(`
`)}function Qc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $c(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function el(e){return e!==``}function tl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rl=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(e){return e.replace(rl,al)}function al(e,t){let n=Jo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return il(n)}var ol=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(e){return e.replace(ol,cl)}function cl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ll(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ul={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function dl(e){return ul[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fl={302:`ENVMAP_MODE_REFRACTION`};function pl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ml={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ml[e.combine]||`ENVMAP_BLENDING_NONE`}function gl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=dl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=pl(n),d=hl(n),f=Zc(n),p=Qc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(el).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(el).join(`
`),g.length>0&&(g+=`
`)):(h=[ll(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(el).join(`
`),g=[ll(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Jo.tonemapping_pars_fragment,n.toneMapping===0?``:Jc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Jo.colorspace_pars_fragment,Kc(`linearToOutputTexel`,n.outputColorSpace),Xc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(el).join(`
`)),o=il(o),o=tl(o,n),o=nl(o,n),s=il(s),s=tl(s,n),s=nl(s,n),o=sl(o),s=sl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=zc(i,i.VERTEX_SHADER,v),x=zc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Gc(i,b,`vertex`),n=Gc(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Rc(i,m),w=$c(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Bc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _l=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yl(e),t.set(e,n)),n}},yl=class{constructor(e){this.id=_l++,this.code=e,this.usedTimes=0}};function bl(e){return e===1030||e===37490||e===36285}function xl(e,t,n,r,i,a){let o=new Cn,s=new vl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Yo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&bl(i.normalMap.format),metalnessMap:N,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Yt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Yo[t];n=Ca.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new gl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Sl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Cl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Cl),r.length>1&&r.sort(t||wl),i.length>1&&i.sort(t||wl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function El(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Tl,e.set(t,[i])):n>=r.length?(i=new Tl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Dl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Ol(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var kl=0;function Al(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function jl(e){let t=new Dl,n=Ol(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new fn,o=new fn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Al);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=kl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ml(e){let t=new jl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Nl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ml(e),t.set(n,[a])):r>=i.length?(a=new Ml(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fl=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Il=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ll=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Rl=new fn,zl=new V,Bl=new V;function Vl(e,t,n){let r=new Pi,i=new B,a=new B,o=new sn,s=new Da,c=new Oa,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new q({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Pl,fragmentShader:Fl}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new G;h.setAttribute(`position`,new Mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new K(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ln(i.x,i.y,{format:se,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new oa(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=re,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new is(i.x),d.map.depthTexture=new sa(i.x,T)):(d.map=new ln(i.x,i.y),d.map.depthTexture=new oa(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=re,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),zl.setFromMatrixPosition(l.matrixWorld),e.position.copy(zl),Bl.copy(e.position),Bl.add(Il[t]),e.up.copy(Ll[t]),e.lookAt(Bl),e.updateMatrixWorld(),n.makeTranslation(-zl.x,-zl.y,-zl.z),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Rl,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ln(i.x,i.y,{format:se,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Hl(e,t){function n(){let t=!1,n=new sn,r=null,i=new sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new sn().fromArray(ae),ce=new sn().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)}function Te(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function I(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:I,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:Be}}function Ul(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ot(`canvas`)}function D(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Qe:Yt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,re),ne(e),ce(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),ne(e),ue(e)}function ce(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ue(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&oe(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},he={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Yt.getPrimaries(Yt.workingColorSpace),r=o.colorSpace===``?null:Yt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=je(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===ie,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&be(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Wo(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Wo(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Me(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Yt.getPrimaries(Yt.workingColorSpace),r=o.colorSpace===``?null:Yt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=je(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);_e(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===ie,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=Oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Yt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ae),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ke(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function Wl(e,t){function n(n,r=``){let i,a=Yt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Gl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kl=`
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

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new q({vertexShader:Gl,fragmentShader:Kl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends mt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ql,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new B,w=null,E=null,D=new lo;D.viewport=new sn;let O=new lo;O.viewport=new sn;let k=[D,O],j=new vo,ee=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getHandSpace()};function te(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ie:re,a=_.stencil?A:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ln(d.textureWidth,d.textureHeight,{format:ne,type:b,depthTexture:new oa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ln(f.framebufferWidth,f.framebufferHeight,{format:ne,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(ee!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,M=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let le=null;function ue(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new lo,o.layers.enable(n),o.viewport=new sn,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ca,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let N=new Ko;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Yl=new fn,Xl=new H;Xl.set(-1,0,0,0,1,0,0,0,1);function Zl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Sa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Yl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Xl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ql(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var $l=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),eu=null;function tu(){return eu===null&&(eu=new xi($l,16,16,se,D),eu.name=`DFG_LUT`,eu.minFilter=_,eu.magFilter=_,eu.wrapS=f,eu.wrapT=f,eu.generateMipmaps=!1,eu.needsUpdate=!0),eu}var nu=class{constructor(e={}){let{canvas:t=st(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([le,ce,oe]),g=new Set([b,T,C,A,O,k]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,E=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=Xe;let se=0,ue=0,N=null,de=-1,fe=null,pe=new sn,me=new sn,he=null,ge=new U(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new sn(0,0,ve,ye),we=new sn(0,0,ve,ye),Te=!1,Ee=new Pi,De=new Ii,Oe=!1,ke=!1,Ae=new fn,je=new V,Me=new sn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,I,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Ze,Qe,$e,et,tt,nt,it,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),R(`WebGLRenderer: `+e.message),e}function ot(){Le=new Ss(P),Le.init(),nt=new Wl(P,Le),Re=new ns(P,Le,e,nt),F=new Hl(P,Le),Re.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),re=P.createFramebuffer(),ie=P.createFramebuffer(),ae=P.createFramebuffer(),ze=new Ts(P),I=new Sl,Be=new Ul(P,Le,F,I,Re,nt,ze),Ve=new xs(M),He=new qo(P),it=new es(P,He),Ue=new Cs(P,He,ze,it),We=new Ds(P,Ue,He,it,ze),$e=new Es(P,Re,Be),Ye=new rs(I),Ge=new xl(M,Ve,Le,Re,it,Ye),Ke=new Zl(M,I),qe=new El,Je=new Nl(Le),Qe=new $o(M,Ve,F,We,p,s),Ze=new Vl(M,We,Re),at=new Ql(P,ze,Re,F),et=new ts(P,Le,ze),tt=new ws(P,Le,ze),ze.programs=Ge.programs,M.capabilities=Re,M.extensions=Le,M.properties=I,M.renderLists=qe,M.shadowMap=Ze,M.state=F,M.info=ze}m!==1009&&(ee=new ks(m,t.width,t.height,o,r,i));let ct=new Jl(M,P);this.xr=ct,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ct.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),Qe.dispose(),qe.dispose(),Je.dispose(),Be.dispose(),I.dispose(),Ve.dispose(),We.dispose(),Ue.dispose(),it.dispose(),at.dispose(),Ge.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,z),ct.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),lt(`WebGLRenderer: Context Lost.`),te=!0}function dt(){lt(`WebGLRenderer: Context Restored.`),te=!1;let e=ze.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ot(),ze.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function pt(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),ht(t)}function ht(e){gt(e),I.remove(e)}function gt(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=He.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Oe===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),w=Je.get(n),w.init(t),j.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),ne!==null&&ne.updateLights(w.state.lightsArray),ke=this.localClippingEnabled,Oe=Ye.init(this.clippingPlanes,ke),Oe===!0&&Ye.setGlobalState(this.clippingPlanes,t),ne!==null&&Ze.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),w=j.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(e){vt&&vt(e)}function z(){xt.stop()}function bt(){xt.start()}let xt=new Ko;xt.setAnimationLoop(yt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){vt=e,ct.setAnimationLoop(e),e===null?xt.stop():xt.start()},ct.addEventListener(`sessionstart`,z),ct.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ee!==null&&(N===null||n)&&ee.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),w=Je.get(e,j.length),w.init(t),w.state.textureUnits=Be.getTextureUnits(),j.push(w),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,rt,t.reversedDepth),ke=this.localClippingEnabled,Oe=Ye.init(this.clippingPlanes,ke),S=qe.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,M.sortObjects)}St(e,t,0,M.sortObjects),S.finish(),ne!==null&&ne.updateLights(w.state.lightsArray),M.sortObjects===!0&&S.sort(xe,Se),Pe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Pe&&Qe.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Ye.beginShadows();let i=w.state.shadowsArray;if(Ze.render(i,e,t),Oe===!0&&Ye.endShadows(),(r&&ee.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Pe&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(S,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Pe&&Qe.render(e),Ct(S,e,t)}N!==null&&ue===0&&(Be.updateMultisampleRenderTarget(N),Be.updateRenderTargetMipmap(N)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),it.resetDefaultState(),de=-1,fe=null,j.pop(),j.length>0?(w=j[j.length-1],Be.setTextureUnits(w.state.textureUnits),Oe===!0&&Ye.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,ne!==null&&ne.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=We.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Me.z,s,t)}}else a.visible&&S.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),Oe===!0&&Ye.setGlobalState(M.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new ln(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(0xffffff,.5),M.clear(),Pe&&Qe.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),Oe===!0&&Ye.setGlobalState(M.clippingPlanes,r),Tt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=Ne);let r=I.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ge.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,M),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Yt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=w.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;Ye.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?kt(r,t,i,s,h):Ot(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(F.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==de&&(de=r.id,E=!0),T||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,Be),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,Be),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,Be));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&$e.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=tu()),E){if(O.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Nt(k,D),a&&r.fog===!0&&Ke.refreshFogUniforms(k,a),Ke.refreshMaterialUniforms(k,r,be,ye,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Rc.upload(P,At(v),k,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rc.upload(P,At(v),k,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,C),at.bind(n,C)}}return C}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,se=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=re),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function Ft(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ft(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ie),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){se=0,ue=0,N=null,F.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}},ru=t.lat*Math.PI/180,iu=111132.954-559.822*Math.cos(2*ru)+1.175*Math.cos(4*ru),au=111412.84*Math.cos(ru)-93.5*Math.cos(3*ru)+.118*Math.cos(5*ru),ou=e=>(e-t.lon)*au,su=e=>-(e-t.lat)*iu,cu=e=>e/au+t.lon,lu=e=>-e/iu+t.lat,uu=n.text?.ui??{},Y=e=>uu[e]??e;function X(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(typeof n==`string`&&(e===`title`||e===`aria-label`||e===`placeholder`)&&(n=Y(n)),e.startsWith(`on`)?r.addEventListener(e.slice(2).toLowerCase(),n):e===`class`?r.className=n:e===`style`?r.style.cssText=n:e in r&&e!==`list`?r[e]=n:r.setAttribute(e,n===!0?``:String(n)));for(let e of n.flat())e!=null&&e!==!1&&r.append(e instanceof Node?e:Y(String(e)));return r}function du(e,t=18,n=``){let r=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);r.setAttribute(`viewBox`,`0 0 24 24`),r.setAttribute(`width`,String(t)),r.setAttribute(`height`,String(t)),r.setAttribute(`aria-hidden`,`true`),n&&r.setAttribute(`class`,n);let i=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return i.setAttribute(`d`,e),r.append(i),r}var fu=n.tz,pu=n.units===`metric`,mu=e=>new Date(e).toLocaleTimeString(pu?`en-GB`:`en-US`,{timeZone:fu,hour:pu?`2-digit`:`numeric`,minute:`2-digit`}),hu=e=>`${Math.round(pu?e:e*1.8+32)}°`,gu=e=>pu?`${Math.round(e*3.6)} km/h`:`${Math.round(e*2.237)} mph`,_u=e=>pu?`${Math.round(e)} m`:`${Math.round(e*3.281)} ft`,vu=e=>new Date(e).toLocaleDateString(n.text?.ui?document.documentElement.lang:`en-US`,{timeZone:fu,weekday:`short`,month:`short`,day:`numeric`}),yu=e=>new Date(e).toLocaleDateString(`en-CA`,{timeZone:fu}),bu=(e,t=Date.now())=>yu(e)===yu(t)?mu(e):`${vu(e)}, ${mu(e)}`;function xu(e){let t=Math.max(0,Math.round(e/1e3));return t<60?`${t} ${Y(`s`)}`:t<5400?`${Math.round(t/60)} ${Y(`min`)}`:t<129600?`${Math.round(t/3600)} ${Y(`h`)}`:`${Math.round(t/86400)} ${Y(`d`)}`}var Su=e=>{let t=new Date(e).toLocaleTimeString(`en-GB`,{timeZone:fu,hour:`2-digit`,minute:`2-digit`}).split(`:`);return t[0]%24+t[1]/60},Cu=e=>typeof e==`string`&&/^https?:\/\//i.test(e)?e:void 0,wu={name:`Λάθος όνομα`,look:`Είναι διαφορετικό`,place:`Λάθος θέση`,closed:`Έκλεισε ή δεν υπάρχει πια`,missing:`Κάτι λείπει`,house:`Λείπει σπίτι`,hide:`Δεν πρέπει να φαίνεται`,other:`Κάτι άλλο`},Tu=`εγκρίθηκε`,Eu=(e,t)=>typeof e==`string`?e.replace(/[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,` `).trim().slice(0,t):``;function Du(e,t){if(!e||typeof e!=`object`||!Object.hasOwn(wu,e.kind))return null;let n=Eu(e.text,1500);return!n||![e.x,e.z,e.lat,e.lon].every(e=>typeof e==`number`&&Number.isFinite(e))||t&&(e.lat<t.south||e.lat>t.north||e.lon<t.west||e.lon>t.east)?null:{kind:e.kind,text:n,about:Eu(e.about,160).replace(/\n/g,` `),ref:Eu(e.ref,80).replace(/\n/g,` `),x:e.x,z:e.z,lat:e.lat,lon:e.lon}}var Ou=e=>e.replace(/@/g,`@​`).replace(/[\\`*_[\]<>#!|~]/g,`\\$&`).replace(/(https?):\/\//gi,`$1:​//`),ku=e=>e.replace(/\\([\\`*_[\]<>#!|~])/g,`$1`).replace(/\u200b/g,``);function Au(e){let t=JSON.stringify({kind:e.kind,about:e.about,ref:e.ref,x:+e.x.toFixed(1),z:+e.z.toFixed(1)}).replace(/[-<>@]/g,e=>`\\u`+e.charCodeAt(0).toString(16).padStart(4,`0`)).replace(/:\\u002d(?=\d)/g,`:-`);return{title:`Διόρθωση: ${wu[e.kind]}${e.about?` (${e.about.replace(/@/g,`@​`)})`:``}`.slice(0,200),body:[...e.text.split(`
`).map(e=>`> `+Ou(e)),``,`**Τι:** ${wu[e.kind]}  `,...e.about?[`**Πού:** ${Ou(e.about)}  `]:[],`**Σημείο:** [${e.lat.toFixed(6)}, ${e.lon.toFixed(6)}](https://www.openstreetmap.org/?mlat=${e.lat.toFixed(6)}&mlon=${e.lon.toFixed(6)}#map=19/${e.lat.toFixed(6)}/${e.lon.toFixed(6)})`,``,`<!-- kornos ${t} -->`].join(`
`)}}function ju(e){try{let t=JSON.parse(/<!-- kornos (\{.*\}) -->/.exec(e)[1]),n=e.split(/\r?\n/).filter(e=>e.startsWith(`>`)).map(e=>ku(e.replace(/^> ?/,``))).join(`
`).trim();return!Object.hasOwn(wu,t.kind)||!n||![t.x,t.z].every(e=>typeof e==`number`&&Math.abs(e)<2e4)?null:{kind:t.kind,text:n.slice(0,1500),about:Eu(t.about,160),ref:Eu(t.ref,80),x:t.x,z:t.z}}catch{return null}}var Mu=[[`name`,`Wrong name`],[`look`,`Looks different`],[`place`,`Wrong position`],[`closed`,`Closed or gone`],[`missing`,`Something is missing`],[`house`,`My house is missing`],[`hide`,`Should not be shown`],[`other`,`Something else`]],Nu=e=>Y(Mu.find(t=>t[0]===e)?.[1]??e),Pu={open:`To check`,yes:`Approved`,no:`Rejected`},Fu=`M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19zM14 6.500l3.500 3.500`,Iu=class{en;app;on=!1;list=[];pins=X(`div`,{class:`pins`});box=null;armed=!1;kind=`missing`;known=new Set;show=`open`;drawer=null;constructor(e,t){this.en=e,this.app=t,this.load().then(()=>{if(this.on){for(let e of this.list)this.known.add(e.id);(document.getElementById(`b-ambient`)??document.getElementById(`b-settings`))?.before(X(`button`,{class:`ib more`,id:`b-notes`,title:`Corrections`,onclick:()=>{document.querySelector(`.rail`)?.classList.remove(`all`),t.toggle(`notes`)}},du(Fu),X(`span`,{},`Corrections`),this.badge)),this.count(),document.getElementById(`ui`).before(this.pins),t.sel&&t.select(t.sel)}}),e.canvas.addEventListener(`click`,t=>{if(!this.armed||e.rig.wasDrag)return;t.stopImmediatePropagation();let n=e.city.ground(e.rig.ray(t.clientX,t.clientY));if(!n)return;let r=this.kind;this.arm(!1),this.write({about:``,ref:``,x:n.x,z:n.z},r)},{capture:!0}),addEventListener(`keydown`,e=>{e.key===`Escape`&&this.armed&&this.arm(!1)})}async load(){try{{if(this.on=!!n.issues,!this.on)return;let[e,t]=await Promise.all([this.localNotes().catch(()=>[]),this.approved()]);this.list=[...t,...e.map(e=>({...e,state:`open`}))];return}}catch{}}badge=X(`b`,{class:`count`,hidden:!0});count(){this.badge.hidden=!0,this.badge.textContent=`0`}async look(){try{let e=await c(`/api/notes`,{cache:`no-store`});if(!e.ok)return;let t=await e.json(),n=t.filter(e=>!this.known.has(e.id)&&e.state===`open`);if(JSON.stringify(t)===JSON.stringify(this.list))return;this.list=t;for(let e of t)this.known.add(e.id);if(this.count(),this.drawer?.isConnected&&this.drawer.classList.contains(`d-notes`)&&!this.drawer.hidden&&this.render(this.drawer),!n.length)return;let r=n.length===1?`${Y(`New correction to check`)}: ${n[0].text.slice(0,80)}`:`${n.length} ${Y(`new corrections to check`)}`;if(this.app.say(r),document.hidden&&`Notification`in window&&Notification.permission===`granted`)try{new Notification(r,{tag:`notes`}).onclick=()=>focus()}catch{}}catch{}}arm(e,t=`missing`){this.kind=t,this.armed=e,document.body.classList.toggle(`arming`,e),e&&(this.app.close(),this.app.say(Y(`Click the spot on the map`)))}foot(e){return this.on?[X(`div`,{class:`fixes`},...this.list.filter(t=>t.state!==`no`&&(e.ref?t.ref===e.ref:Math.hypot(t.x-e.x,t.z-e.z)<2)).map(e=>X(`p`,{class:`fix `+e.state},X(`b`,{},Nu(e.kind)),` `,X(`span`,{},e.text),X(`em`,{},e.state===`open`?`Δική σου, περιμένει έγκριση`:Pu[e.state]))),X(`button`,{class:`fixbtn`,onclick:()=>this.write(e)},du(Fu,15),`Something wrong here?`))]:[]}async approved(){let e=`approved:`+n.issues;try{let t=JSON.parse(localStorage.getItem(e)??`null`);if(t&&Date.now()-t.t<6e5)return t.l}catch{}try{let t=await fetch(`https://api.github.com/repos/${n.issues}/issues?state=open&per_page=100&labels=${encodeURIComponent(Tu)}`,{credentials:`omit`,referrerPolicy:`no-referrer`,signal:AbortSignal.timeout(8e3)});if(!t.ok)return[];let r=(await t.json()).flatMap(e=>{let t=e.pull_request?null:ju(String(e.body??``));return t?[{...t,id:`gh`+e.number,t:Date.parse(e.created_at)||0,by:``,photos:0,state:`yes`,sent:+e.number}]:[]});try{localStorage.setItem(e,JSON.stringify({t:Date.now(),l:r}))}catch{}return r}catch{return[]}}async share(e){let t=`Διόρθωση στον χάρτη του Κόρνου\n${Nu(e.kind)}${e.about?` (${e.about})`:``}: ${e.text}\nhttps://www.openstreetmap.org/?mlat=${lu(e.z).toFixed(6)}&mlon=${cu(e.x).toFixed(6)}`;try{navigator.share?await navigator.share({text:t}):(await navigator.clipboard.writeText(t),this.app.say(`Αντιγράφηκε. Επικόλλησέ το σε μήνυμα.`))}catch(e){e.name!==`AbortError`&&this.app.say(`Δεν έγινε. Δοκίμασε ξανά.`)}}async send(e){let t=Du({...e,lat:lu(e.z),lon:cu(e.x)});if(!t)throw Error(`not a correction`);let r=Au(t),i=window.open(`https://github.com/${n.issues}/issues/new?title=${encodeURIComponent(r.title)}&body=${encodeURIComponent(r.body)}`,`_blank`);if(!i)throw Error(`the window was not opened`);return i.opener=null,e.sent=!0,await this.localNotes(t=>t.put({...e})).catch(()=>{}),`Άνοιξε το GitHub. Πάτησε εκεί «Create» για να σταλεί.`}renderPublic(e){let t=`https://github.com/${n.issues}/issues`,r=(e,t)=>X(`a`,{href:t,target:`_blank`,rel:`noopener`},e),i=this.list.filter(e=>e.state===`yes`),a=this.list.filter(e=>e.state===`open`),o=[...i,...a],s=(e,n)=>X(`li`,{class:e.state},X(`button`,{class:`fixgo`,onclick:()=>this.go(e)},X(`b`,{},`${n+1}. ${Nu(e.kind)}`),e.about?X(`i`,{},e.about):null,X(`span`,{},e.text),X(`em`,{},vu(e.t))),X(`div`,{class:`fixacts`},typeof e.sent==`number`?r(`Στο GitHub`,`${t}/${e.sent}`):null,e.state===`open`&&typeof e.sent!=`number`?X(`button`,{class:`go`,onclick:()=>void this.send(e).then(e=>{this.app.say(e),this.again()},()=>this.app.say(`Δεν στάλθηκε. Δοκίμασε ξανά.`))},e.sent?`Άνοιξε ξανά στο GitHub`:`Αποστολή`):null,e.state===`open`?X(`button`,{onclick:()=>void this.share(e)},`Στείλε με μήνυμα`):null,e.state===`open`?X(`button`,{onclick:()=>void this.localNotes(t=>t.delete(e.id)).then(()=>{this.list=this.list.filter(t=>t!==e),this.again()})},e.sent?`Βγάλε από τη λίστα μου`:`Διαγραφή`):null));e.replaceChildren(X(`div`,{class:`dh`},X(`h2`,{},`Corrections`)),X(`p`,{class:`hint`},`Open a house or a shop and press “Something wrong here?”, or mark a spot where something is missing.`),X(`button`,{class:`fixbtn`,onclick:()=>this.arm(!0)},du(Fu,15),`Mark a spot on the map`),X(`button`,{class:`fixbtn`,onclick:()=>this.arm(!0,`house`)},du(Fu,15),`Add a missing house`),X(`div`,{class:`dh`},X(`h2`,{},`Εγκρίθηκαν και θα μπουν στον χάρτη`)),i.length?X(`ol`,{class:`fixlist`},...i.map(s)):X(`p`,{class:`quiet`},`Nothing here yet.`),...a.length?[X(`div`,{class:`dh`},X(`h2`,{},`Οι δικές σου`)),X(`ol`,{class:`fixlist`},...a.map((e,t)=>s(e,i.length+t)))]:[],X(`p`,{class:`hint`},r(`Όλες οι προτάσεις στο GitHub`,t))),this.pin(o)}localNotes(e){return new Promise((t,n)=>{let r=indexedDB.open(`notes:`+new URL(`.`,document.baseURI).pathname,1);r.onupgradeneeded=()=>r.result.createObjectStore(`notes`,{keyPath:`id`}),r.onerror=()=>n(r.error),r.onsuccess=()=>{let i=r.result,a=i.transaction(`notes`,e?`readwrite`:`readonly`),o=a.objectStore(`notes`);e?.(o);let s=o.getAll();a.oncomplete=()=>{i.close(),t(s.result.sort((e,t)=>t.t-e.t))},a.onabort=()=>{i.close(),n(a.error)}}})}async post(e,t){{let e={...t,id:crypto.randomUUID(),t:Date.now(),state:`open`,photos:0};return await this.localNotes(t=>t.add(e)),e}}async shrink(e){let t=await createImageBitmap(e,{imageOrientation:`from-image`}),n=1600,r=``;for(let e of[.82,.7,.55]){let i=Math.min(1,n/Math.max(t.width,t.height)),a=document.createElement(`canvas`);if(a.width=Math.round(t.width*i),a.height=Math.round(t.height*i),a.getContext(`2d`).drawImage(t,0,0,a.width,a.height),r=a.toDataURL(`image/jpeg`,e),r.length<19e5)break;n*=.8}return t.close(),r}write(e,t=``){this.box?.remove();let n=[],r=X(`div`,{class:`fixpics`}),i=X(`p`,{class:`fixerr`,role:`alert`}),a=X(`textarea`,{rows:4,maxlength:2e3,placeholder:`What is the right thing?`,"aria-label":`What is the right thing?`}),o=X(`input`,{type:`text`,maxlength:80,placeholder:`Who says so (optional)`,"aria-label":`Who says so (optional)`,autocomplete:`off`}),s=()=>r.replaceChildren(...n.map((e,t)=>X(`button`,{type:`button`,title:`Remove`,onclick:()=>{n.splice(t,1),s()}},X(`img`,{src:e,alt:``}))));X(`input`,{type:`file`,accept:`image/*`,multiple:!0,onchange:async e=>{let t=e.target;i.textContent=``;for(let e of[...t.files??[]]){if(n.length>=3){i.textContent=Y(`Up to three photographs`);break}try{n.push(await this.shrink(e))}catch{i.textContent=Y(`That picture could not be read`)}}t.value=``,s()}});let c=X(`select`,{},...[1,2,3].map(e=>X(`option`,{value:String(e)},String(e)))),l=X(`select`,{},X(`option`,{value:`tiles`},`Tiles`),X(`option`,{value:`flat`},`Flat`)),u=X(`div`,{},X(`div`,{class:`fixhouse`},X(`label`,{},`Floors`,c),X(`label`,{},`Roof`,l)),null),d=()=>h.querySelector(`input[name=fixkind]:checked`)?.value===`house`,f=()=>{u.hidden=!d(),a.placeholder=Y(d()?`Anything else? (optional)`:`What is the right thing?`)},p=X(`button`,{type:`submit`,class:`go`},`Save`),m=()=>{this.box?.remove(),this.box=null},h=X(`form`,{onsubmit:async t=>{t.preventDefault();let r=h.querySelector(`input[name=fixkind]:checked`)?.value;if(!r){i.textContent=Y(`Choose what is wrong`);return}let s=r===`house`?{floors:+c.value,roof:l.value}:void 0,u=s?[`${Y(`Floors`)}: ${s.floors}, ${Y(`Roof`)}: ${Y(s.roof===`flat`?`Flat`:`Tiles`)}`,a.value.trim()].filter(Boolean).join(`. `):a.value;if(!u.trim())i.textContent=Y(`Write a few words`),a.focus();else{p.disabled=!0;try{let t=await this.post(`/api/notes`,{kind:r,house:s,text:u,by:o.value,about:e.about,ref:e.ref,x:e.x,z:e.z,lat:lu(e.z),lon:cu(e.x),photos:n});this.list.unshift(t),this.known.add(t.id),this.count(),m(),this.app.say(await this.send(t).catch(()=>`Δεν στάλθηκε ακόμη. Θα τη βρεις στις Διορθώσεις, με κουμπί «Αποστολή».`)),this.again()}catch{i.textContent=Y(`It was not saved. Try again`),p.disabled=!1}}}},X(`h2`,{},`Correction`),e.about?X(`p`,{class:`fixabout`},e.about):null,X(`fieldset`,{},X(`legend`,{},`What is wrong`),...Mu.map(([e,n])=>X(`label`,{},X(`input`,{type:`radio`,name:`fixkind`,value:e,checked:e===t,onchange:()=>f()}),X(`span`,{},n)))),u,X(`p`,{class:`hint`},`Η πρόταση θα είναι δημόσια. Μη γράψεις ονόματα, τηλέφωνα ή άλλα προσωπικά στοιχεία. Για την αποστολή χρειάζεται λογαριασμός GitHub. Αν δεν έχεις, στείλε τη με μήνυμα σε κάποιον που έχει.`),a,r,i,X(`div`,{class:`fixacts`},X(`button`,{type:`button`,onclick:m},`Cancel`),p));p.textContent=`Αποστολή`,this.box=X(`section`,{class:`fixbox`,role:`dialog`,"aria-label":`Correction`,onkeydown:e=>{e.stopPropagation(),e.key===`Escape`&&m()},onkeyup:e=>e.stopPropagation()},h),document.getElementById(`ui`).append(this.box),f(),a.focus()}again(){this.drawer?.isConnected&&this.drawer.classList.contains(`d-notes`)&&!this.drawer.hidden&&this.render(this.drawer),this.app.sel&&this.app.select(this.app.sel)}async mark(e,t){try{await this.post(`/api/notes/state`,{id:e.id,state:t}),t===`gone`?this.list=this.list.filter(t=>t!==e):e.state=t,this.count(),this.again()}catch{this.app.say(Y(`It was not saved. Try again`))}}async copy(){let e=this.shown().map((e,t)=>`${t+1}. ${Nu(e.kind)}${e.about?` (${e.about})`:``}: ${e.text}${e.by?` [${e.by}]`:``}\n   ${lu(e.z).toFixed(6)}, ${cu(e.x).toFixed(6)}`).join(`
`);try{await navigator.clipboard.writeText(e),this.app.say(Y(`List copied`))}catch{this.app.say(Y(`The list could not be copied`))}}shown(){return this.list.filter(e=>this.show===`all`||e.state===this.show)}go(e){this.en.rig.flyTo({x:e.x,z:e.z,dist:Math.min(this.en.rig.goal.dist,160)})}render(e){return this.drawer=e,this.renderPublic(e)}pin(e){this.pins.replaceChildren(...e.map((e,t)=>{let n=X(`button`,{class:`pin `+e.state,title:e.text,onclick:()=>this.go(e)},String(t+1));return n.n=e,n})),this.raf||=requestAnimationFrame(this.move)}sure(e){let t=X(`button`,{onclick:()=>{t.dataset.sure?this.mark(e,`gone`):(t.dataset.sure=`1`,t.textContent=Y(`Delete for good?`))}},`Delete`);return t}raf=0;v=new V;move=()=>{if(!this.drawer||this.drawer.hidden||!this.drawer.classList.contains(`d-notes`)){this.pins.replaceChildren(),this.raf=0;return}let e=this.en.canvas.clientWidth,t=this.en.canvas.clientHeight;for(let n of[...this.pins.children]){let r=n.n;this.v.set(r.x,this.en.city.height(r.x,r.z)+4,r.z).project(this.en.rig.cam);let i=this.v.z<1&&Math.abs(this.v.x)<1&&Math.abs(this.v.y)<1;n.hidden=!i,i&&(n.style.transform=`translate(${((this.v.x+1)*e/2).toFixed(1)}px,${((1-this.v.y)*t/2).toFixed(1)}px) translate(-50%,-100%)`)}this.raf=requestAnimationFrame(this.move)}},Lu=class{scene;height;tours=[];current=null;at=0;line=null;constructor(e,t){this.scene=e,this.height=t}async load(){try{let e=await c(`/city/tours/tours.json`,{priority:`low`});e.ok&&(this.tours=(await e.json()).tours)}catch{}return this.tours.length>0}audio(e,t){return e.stops[t]?.a?u(`/city/tours/audio/${e.id}/${t}.mp3`):null}image(e,t){return e.stops[t]?.i?u(`/city/tours/img/${e.id}/${t}.jpg`):null}start(e){this.line&&=(this.scene.remove(this.line),this.line.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose?.()}),null),this.current=this.tours.find(t=>t.id===e)??null,this.at=0;let t=this.current;if(!t)return;let n=[],r=[],i=t.stops;for(let e=0;e+1<i.length;e++){let t=Math.max(1,Math.ceil(Math.hypot(i[e+1].x-i[e].x,i[e+1].z-i[e].z)/30));for(let r=0;r<t;r++)for(let a of[r/t,(r+1)/t]){let t=i[e].x+(i[e+1].x-i[e].x)*a,r=i[e].z+(i[e+1].z-i[e].z)*a;n.push(t,this.height(t,r)+3,r)}}for(let e of i)r.push(e.x,this.height(e.x,e.z)+4,e.z);let a=new Bn,o=new U(`#f0c36a`),s=new Yi(new G().setAttribute(`position`,new W(n,3)),new Li({color:o,transparent:!0,opacity:.95,depthTest:!1}));s.renderOrder=46,s.frustumCulled=!1;let c=new na(new G().setAttribute(`position`,new W(r,3)),new Zi({color:o,size:9,sizeAttenuation:!1,transparent:!0,opacity:1,depthTest:!1}));c.renderOrder=47,c.frustumCulled=!1,a.add(s,c),this.line=a,this.scene.add(a)}},Ru=(e=0,t=0,n=0)=>({value:new V(e,t,n)}),zu=(e=0)=>({value:e}),Bu=()=>{let e=new un(new Uint8Array([128,128,128,255]),1,1,1);return e.needsUpdate=!0,e},Z={uSunDir:Ru(.4,.7,.3),uSunCol:Ru(2.6,2.4,2.1),uSkyCol:Ru(.5,.6,.75),uGndCol:Ru(.3,.28,.25),uHorizon:Ru(.8,.85,.9),uZenith:Ru(.3,.5,.8),uFogCol:Ru(.8,.85,.9),uFogDen:zu(2e-5),uHaze:zu(0),uFocusDist:zu(5e3),uYear:zu(9999),uNight:zu(0),uLamps:zu(0),uTime:zu(0),uHour:zu(12),uWet:zu(0),uSnow:zu(0),uLeaf:zu(1),uAutumn:zu(0),uSpring:zu(0),uGrass:zu(1),uShadowMap:{value:null},uShadowMat:{value:new fn},uShadowOn:zu(1),uShadowTexel:zu(1/4096),uShadowWorld:zu(1),uNoise:{value:null},uHeight:{value:null},uHeightBox:{value:new sn(0,0,1,1)},uGlow:{value:null},uGlowBox:{value:new sn(0,0,1,1)},uGlowOn:zu(0),uCloudOff:{value:new B},uCloud:zu(.2),uWind:{value:new B(1,0)},uTide:zu(0),uWave:zu(.4),uRefl:zu(0),uReflOn:zu(0),uReflTex:{value:null},uRes:{value:new B(1,1)},uTraffic:zu(.5),uTrafficOn:zu(1),uSolid:Ru(),uXray:zu(0),uPx:zu(.001),uMoonDir:Ru(-.4,.5,.2),uMoon:zu(0),uFlash:zu(0),uPlain:zu(0),uSurfC:{value:Bu()},uSurfN:{value:Bu()},uSurfOn:zu(0)},Vu=`
precision highp float; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform vec3 uSunDir,uSunCol,uSkyCol,uGndCol,uHorizon,uZenith,uFogCol,uMoonDir;
uniform float uFogDen,uHaze,uFocusDist,uNight,uLamps,uTime,uHour,uWet,uSnow,uLeaf,uAutumn,uSpring,uGrass,uShadowOn,uShadowTexel,uShadowWorld,uCloud,uXray,uPx,uMoon,uFlash,uPlain,uTraffic,uTrafficOn,uTide,uWave,uRefl,uReflOn;
uniform vec3 uSolid; uniform vec2 uCloudOff,uWind; uniform vec4 uHeightBox;
uniform sampler2DArray uSurfC,uSurfN; uniform float uSurfOn; uniform sampler2DShadow uShadowMap; uniform sampler2D uNoise,uHeight; uniform mat4 uShadowMat;
// true where a 4 km far tile must give way to a loaded 1 km tile. Integer maths, because floating-point powers of two are not exact on every GPU.
bool farMasked(vec2 L,float mask){ vec2 c=floor((vec2(L.x,-L.y)+2000.)/1000.); c=clamp(c,0.,3.); /* what hangs over the edge goes with the cell it hangs from */ int b=int(c.y)*4+int(c.x); return ((int(mask+.5)>>b)&1)==1; }
// the mirrored pass for water reflections keeps only what stands above the water
#define REFLCLIP if(uRefl>.5&&vW.y<uTide+.05) discard;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float noise(vec2 p){return texture(uNoise,p).r;}
// a surface at p metres: what it does to a colour, and its slope (x along u, y against v) with its height in z. Laid twice, turned, and mixed in patches, so that no sheet is seen to repeat.
const float SURFM[12]=float[12](3.,2.07,2.,2.,2.,2.5,1.8,2.,2.,2.,2.5,1.);
void surf1(float l,vec2 p,vec2 dx,vec2 dy,out vec3 c,out vec3 n){ float s=1./SURFM[int(l)]; c=textureGrad(uSurfC,vec3(p*s,l),dx*s,dy*s).rgb; c=3.*c*c; n=textureGrad(uSurfN,vec3(p*s,l),dx*s,dy*s).xyz; n.xy=n.xy*2.-1.; }
void surf(float l,vec2 p,vec2 dx,vec2 dy,out vec3 c,out vec3 n){ surf1(l,p,dx,dy,c,n); if(l>5.5&&l<10.5&&l!=7.) return; const mat2 M=mat2(.8,.6,-.6,.8); vec3 c2,n2; surf1(l,M*p*.83+7.3,M*dx*.83,M*dy*.83,c2,n2); n2.xy=n2.xy*M; float k=smoothstep(.38,.62,texture(uNoise,p*.07).r+(n2.z-n.z)*.25); c=mix(c,c2,k); n=mix(n,n2,k); }
float shadowAt(vec3 wp, vec3 N){
  if(uShadowOn<.5) return 1.;
  float ndl=clamp(dot(N,uSunDir),0.,1.);
  vec3 p=wp+N*uShadowWorld*(1.4-ndl)*1.6;
  vec4 c=uShadowMat*vec4(p,1.); vec3 s=c.xyz/c.w*.5+.5;
  if(s.z>1.||s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.;
  float e=min(min(s.x,1.-s.x),min(s.y,1.-s.y)); float fade=smoothstep(0.,.06,e);
  s.z-=.0006; float a=h21(gl_FragCoord.xy)*6.283; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a)); float r=0.;
  for(int i=0;i<7;i++){float t=(float(i)+.5)/7.;vec2 o=R*(vec2(cos(float(i)*2.4),sin(float(i)*2.4))*sqrt(t)*2.1);r+=texture(uShadowMap,vec3(s.xy+o*uShadowTexel,s.z));}
  return mix(1.,r/7.,fade);
}
float cloudAt(vec2 xz){
  vec2 p=xz*.000055+uCloudOff; float n=noise(p)*.62+noise(p*2.7+.3)*.26+noise(p*7.1+.7)*.12;
  return smoothstep(.74-uCloud*.5,.98-uCloud*.42,n+.06);
}
float cloudShadow(vec3 wp){ return 1.-.5*cloudAt(wp.xz-uSunDir.xz/max(uSunDir.y,.25)*1400.)*smoothstep(0.,.15,uCloud)*(1.-smoothstep(.8,1.,uCloud)); }
vec3 sky(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHorizon,uZenith,1.-exp(-h*3.6)); float s=max(dot(d,uSunDir),0.); if(d.y>.01&&uCloud>.02){ vec2 p=d.xz/(d.y+.20)*.80; float n=texture(uNoise,p*.11).r*.6+texture(uNoise,p.yx*.27+.37).r*.3, t=mix(.72,.16,uCloud); c=mix(c,uSkyCol*(.95+.5*n)+uHorizon*.25,smoothstep(t,t+.3,n)*smoothstep(.01,.12,d.y)*.9); } c+=uSunCol*(pow(s,350.)*1.2+pow(s,9.)*.055)*(1.-uCloud*.85); return c; }
vec3 lit(vec3 alb, vec3 N, vec3 wp, float ao){
  float ndl=max(dot(N,uSunDir),0.); float sh=ndl>0.?shadowAt(wp,N)*cloudShadow(wp):0.;
  vec3 amb=mix(uGndCol,uSkyCol,N.y*.5+.5);
  vec3 moon=vec3(.10,.14,.24)*uMoon*max(dot(N,uMoonDir),0.);
  return alb*(uSunCol*ndl*sh+(amb+moon)*ao+uFlash*vec3(1.6,1.7,2.1));
}
vec3 fog(vec3 c, vec3 wp, vec3 cam){
  float d=distance(wp,cam), k=1./(1.+uFocusDist/7000.); float x=max(0.,d-uFocusDist*.8);
  float f=1.-exp(-x*uFogDen*(.25+.75*k)); f=max(f,uHaze*(1.-exp(-d/uFocusDist*1.1))*(.35+.65*k)); f*=mix(1.,exp(-max(wp.y,0.)*.0016),.6);
  vec4 b=uHeightBox; float e=min(wp.x-b.x-700.,min(wp.z-b.y-1200.,b.y+b.w-1700.-wp.z)); e-=(noise(wp.xz*.00017)-.5)*2600.; f=max(f,1.-smoothstep(-200.,3000.,e)); float east=b.x+b.z-wp.x; f=max(f,1.-smoothstep(-30000.,3000.,east));
  return mix(c,uFogCol,clamp(f,0.,1.));
}
vec3 terrainN(vec2 xz,float k){
  vec2 uv=(xz-uHeightBox.xy)/uHeightBox.zw, e=1./vec2(textureSize(uHeight,0));
  float l=texture(uHeight,uv-vec2(e.x,0.)).r,r=texture(uHeight,uv+vec2(e.x,0.)).r,d=texture(uHeight,uv-vec2(0.,e.y)).r,t=texture(uHeight,uv+vec2(0.,e.y)).r;
  return normalize(vec3((l-r)*k,2.*uHeightBox.z*e.x,(d-t)*k));
}
`,Hu=`precision highp float; uniform float uTime,uTide;`;function Uu(e=256){let t=new Uint8Array(e*e),n=[8,16,32,64],r=new Float32Array(e*e),i=1337,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;n.forEach((t,n)=>{let i=Float32Array.from({length:t*t},a),o=.5**n;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let s=a/e*t,c=n/e*t,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u;d=d*d*(3-2*d),f=f*f*(3-2*f);let p=(e,n)=>i[n%t*t+e%t];r[n*e+a]+=o*((p(l,u)*(1-d)+p(l+1,u)*d)*(1-f)+(p(l,u+1)*(1-d)+p(l+1,u+1)*d)*f)}});let o=1/0,s=-1/0;for(let e of r)o=Math.min(o,e),s=Math.max(s,e);for(let e=0;e<r.length;e++)t[e]=(r[e]-o)/(s-o)*255;let c=new xi(t,e,e,ae);return c.wrapS=c.wrapT=d,c.minFilter=y,c.magFilter=_,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}var Wu=Hu+`
attribute float st; varying vec3 vW; varying float vS;
void main(){ vW=position; vS=st; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,Gu=Vu+`
varying vec3 vW; varying float vS;
void main(){
  vec3 N=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(N,cameraPosition-vW)<0.) N=-N;
  vec3 alb=mix(vec3(.42,.60,.88),vec3(.88,.62,.34),vS);
  // a line at every floor on the walls, none on roofs
  float wall=1.-smoothstep(.6,.9,abs(N.y)), line=smoothstep(.42,.5,abs(fract(vW.y/3.6)-.5));
  alb*=1.-.22*wall*line;
  gl_FragColor=vec4(fog(lit(alb,N,vW,1.),vW,cameraPosition),1.);
}`,Ku=class{scene;on=!1;models=[];credit=``;meta=null;mesh=null;loading=null;constructor(e){this.scene=e}async load(){try{let e=await c(`/city/future/meta.json`,{priority:`low`});e.ok&&(this.meta=await e.json(),this.models=this.meta.models,this.credit=this.meta.credit??``)}catch{}return this.models.length>0}async show(e){this.on=e&&this.models.length>0,this.on&&!this.mesh&&await(this.loading??=this.build()),this.mesh&&(this.mesh.visible=this.on)}async build(){try{let e=await(await c(`/city/future/mesh.bin?v=${this.meta.v}`)).arrayBuffer(),t=new DataView(e);if(t.getUint32(0,!0)!==843465292)throw Error(`not a future mesh`);let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=new G;i.setAttribute(`position`,new Mr(new Float32Array(e,12,n*3),3)),i.setIndex(new Mr(new Uint32Array(e,12+n*12,r),1)),i.setAttribute(`st`,new Mr(new Float32Array(e,12+n*12+r*4,n),1)),this.mesh=new K(i,new q({uniforms:{...Z},vertexShader:Wu,fragmentShader:Gu,side:2})),this.mesh.frustumCulled=!1,this.mesh.visible=this.on,this.scene.add(this.mesh)}catch{this.on=!1}}pick(e){if(!this.on)return null;let t=null,n=1/0,r=e.origin,i=e.direction;for(let e of this.models){let[a,o,s,c,l,u]=e.b,d=0,f=n;for(let[e,t,n,p]of[[a,s,r.x,i.x],[l,u,r.y,i.y],[o,c,r.z,i.z]]){let r=(e-n)/p,i=(t-n)/p;d=Math.max(d,Math.min(r,i)),f=Math.min(f,Math.max(r,i))}d<=f&&d<n&&(n=d,t=e)}return t?{m:t,dist:n}:null}},qu=40,Ju=class{height;view;maps=[];current=null;group=new Bn;tiles=new Map;bitmaps=typeof createImageBitmap==`function`?new mo().setOptions({imageOrientation:`flipY`}):null;loader=new to;constructor(e,t,n){this.height=t,this.view=n,this.group.renderOrder=1,e.add(this.group)}async load(){try{let e=await c(`/city/past/maps.json`,{priority:`low`});e.ok&&(this.maps=(await e.json()).maps)}catch{}return this.maps.length>0}at(e,t){let n=cu(e),r=lu(t);return this.maps.filter(e=>n>=e.b[0]&&n<=e.b[2]&&r>=e.b[1]&&r<=e.b[3])}alone=!1;show(e){this.current=this.maps.find(t=>t.id===e)??null,this.update()}sheets=new Map;async best(t,n,r){let i=cu(t),a=lu(n);for(let o of this.at(t,n).filter(e=>e.year<=r).reverse().slice(0,6)){let t=Math.min(o.z[1],Math.max(o.z[0],16)),n=2**t,r=Math.floor((i+180)/360*n),s=Math.floor((1-Math.asinh(Math.tan(a*Math.PI/180))/Math.PI)/2*n),c=`${o.id}/${t}/${r}/${s}`,l=this.sheets.get(c);if(l||this.sheets.set(c,l=fetch(e(o,t,r,s)).then(e=>e.ok,()=>!1)),await l)return o}return null}update(){let e=this.current,t=new Set;if(e){let n=this.view(),r=lu(n.z),i=cu(n.x),a=Math.min(Math.max(n.mpp*1100,250),9e3),o=Math.min(e.z[1],Math.max(e.z[0],Math.floor(Math.log2(156543.03*Math.cos(r*Math.PI/180)/Math.max(n.mpp,.05))))),s=[0,0,0,0],c=a/111132,l=a/(111320*Math.cos(r*Math.PI/180));for(;;o--){let t=2**o,n=e=>Math.floor((e+180)/360*t),a=e=>Math.floor((1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)/2*t);if(s=[n(Math.max(i-l,e.b[0])),a(Math.min(r+c,e.b[3])),n(Math.min(i+l,e.b[2])),a(Math.max(r-c,e.b[1]))],(s[2]-s[0]+1)*(s[3]-s[1]+1)<=qu||o<=e.z[0])break}if((s[2]-s[0]+1)*(s[3]-s[1]+1)<=qu)for(let n=s[0];n<=s[2];n++)for(let r=s[1];r<=s[3];r++)t.add(`${e.id}/${o}/${n}/${r}`)}for(let[e,n]of this.tiles)if(!t.has(e)){this.group.remove(n),n.geometry.dispose();let t=n.material;(t.map?.image)?.close?.(),t.map?.dispose(),t.dispose(),this.tiles.delete(e)}for(let e of t)this.tiles.has(e)||this.add(e)}add(t){let[,n,r,i]=t.split(`/`),a=+n,o=+r,s=+i,c=2**a,l=Math.min(180,Math.max(6,Math.round(40075016*Math.cos(lu(0)*Math.PI/180)/c/10))),u=[],d=[],f=[];for(let e=0;e<=l;e++)for(let t=0;t<=l;t++){let n=(o+t/l)/c*360-180,r=Math.atan(Math.sinh(Math.PI*(1-2*(s+e/l)/c)))*180/Math.PI,i=ou(n),a=su(r);u.push(i,this.height(i,a)+.6,a),d.push(t/l,1-e/l)}for(let e=0;e<l;e++)for(let t=0;t<l;t++){let n=e*(l+1)+t,r=n+1,i=n+l+1,a=i+1;f.push(n,i,r,r,i,a)}let p=new G;p.setAttribute(`position`,new W(u,3)),p.setAttribute(`uv`,new W(d,2)),p.setIndex(f);let m=new si({transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40}),h=new K(p,m);h.renderOrder=1,h.frustumCulled=!1,this.tiles.set(t,h),this.group.add(h);let g=e(this.current,a,o,s),_=e=>{this.tiles.get(t)===h?(e.colorSpace=Xe,e.anisotropy=4,e.needsUpdate=!0,m.map=e,m.opacity=.95,m.needsUpdate=!0):(e.dispose(),e.image?.close?.())},v=()=>{};this.bitmaps?this.bitmaps.load(g,e=>{let t=new on(e);t.flipY=!1,_(t)},void 0,v):this.loader.load(g,_,void 0,v)}},Yu=new lr,Xu=new V,Zu=class extends fo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new W([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new W([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new jo(t,6,1);return this.setAttribute(`instanceStart`,new Yr(n,3,0)),this.setAttribute(`instanceEnd`,new Yr(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new jo(t,6,1);return this.setAttribute(`instanceColorStart`,new Yr(n,3,0)),this.setAttribute(`instanceColorEnd`,new Yr(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ga(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Yu.setFromBufferAttribute(t),this.boundingBox.union(Yu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)Xu.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(Xu)),Xu.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(Xu));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};J.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new B},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},Yo.line={uniforms:Ca.merge([J.common,J.fog,J.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Qu=class extends q{constructor(e){super({type:`LineMaterial`,uniforms:Ca.clone(Yo.line.uniforms),vertexShader:Yo.line.vertexShader,fragmentShader:Yo.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},$u=new sn,ed=new V,td=new V,nd=new sn,rd=new sn,id=new sn,ad=new V,od=new fn,sd=new Uo,cd=new V,ld=new lr,ud=new Rr,dd=new sn,fd,pd;function md(e,t,n){return dd.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),dd.multiplyScalar(1/dd.w),dd.x=pd/n.width,dd.y=pd/n.height,dd.applyMatrix4(e.projectionMatrixInverse),dd.multiplyScalar(1/dd.w),Math.abs(Math.max(dd.x,dd.y))}function hd(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){sd.start.fromBufferAttribute(i,r),sd.end.fromBufferAttribute(a,r),sd.applyMatrix4(n);let o=new V,s=new V;fd.distanceSqToSegment(sd.start,sd.end,s,o),s.distanceTo(o)<pd*.5&&t.push({point:s,pointOnLine:o,distance:fd.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function gd(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;fd.at(1,id),id.w=1,id.applyMatrix4(t.matrixWorldInverse),id.applyMatrix4(r),id.multiplyScalar(1/id.w),id.x*=i.x/2,id.y*=i.y/2,id.z=0,ad.copy(id),od.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(nd.fromBufferAttribute(s,t),rd.fromBufferAttribute(c,t),nd.w=1,rd.w=1,nd.applyMatrix4(od),rd.applyMatrix4(od),nd.z>u&&rd.z>u)continue;if(nd.z>u){let e=nd.z-rd.z,t=(nd.z-u)/e;nd.lerp(rd,t)}else if(rd.z>u){let e=rd.z-nd.z,t=(rd.z-u)/e;rd.lerp(nd,t)}nd.applyMatrix4(r),rd.applyMatrix4(r),nd.multiplyScalar(1/nd.w),rd.multiplyScalar(1/rd.w),nd.x*=i.x/2,nd.y*=i.y/2,rd.x*=i.x/2,rd.y*=i.y/2,sd.start.copy(nd),sd.start.z=0,sd.end.copy(rd),sd.end.z=0;let o=sd.closestPointToPointParameter(ad,!0);sd.at(o,cd);let l=Vt.lerp(nd.z,rd.z,o),d=l>=-1&&l<=1,f=ad.distanceTo(cd)<pd*.5;if(d&&f){sd.start.fromBufferAttribute(s,t),sd.end.fromBufferAttribute(c,t),sd.start.applyMatrix4(a),sd.end.applyMatrix4(a);let r=new V,i=new V;fd.distanceSqToSegment(sd.start,sd.end,i,r),n.push({point:i,pointOnLine:r,distance:fd.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var _d=class extends K{constructor(e=new Zu,t=new Qu({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)ed.fromBufferAttribute(t,e),td.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+ed.distanceTo(td);let i=new jo(r,2,1);return e.setAttribute(`instanceDistanceStart`,new Yr(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new Yr(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;fd=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;pd=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),ud.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?pd*.5:md(r,Math.max(r.near,ud.distanceToPoint(fd.origin)),s.resolution),ud.radius+=c,fd.intersectsSphere(ud)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ld.copy(o.boundingBox).applyMatrix4(a);let l;l=n?pd*.5:md(r,Math.max(r.near,ld.distanceToPoint(fd.origin)),s.resolution),ld.expandByScalar(l),fd.intersectsBox(ld)!==!1&&(n?hd(this,t):gd(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport($u),this.material.uniforms.resolution.value.set($u.z,$u.w))}},vd=[{id:`rail`,name:`Subway & trolleys`,group:`Moving`,on:!0,kinds:[`subway`,`lightrail`],icon:`train`,color:`#c9574d`,far:99},{id:`commuter`,name:`Commuter rail & Amtrak`,group:`Moving`,on:!0,kinds:[`commuter`,`amtrak`],icon:`train`,color:`#80276C`,far:99},{id:`bus`,name:`Buses & shuttles`,group:`Moving`,on:!0,kinds:[`bus`,`silverline`,`shuttle`],icon:`bus`,color:`#e0a526`,far:99},{id:`air`,name:`Aircraft`,group:`Moving`,on:!0,kinds:[`aircraft`,`helicopter`],icon:`plane`,color:`#7d9db5`,far:99},{id:`sea`,name:`Ferries & vessels`,group:`Moving`,on:!0,kinds:[`ferry`,`vessel`],icon:`boat`,color:`#2f86a6`,far:99},{id:`traffic`,name:`Ambient traffic`,group:`Moving`,on:!0,icon:`car`,color:`#8d8a86`,far:99,note:`simulated`},{id:`stations`,name:`Stations`,group:`Moving`,on:!0,kinds:[`station`],icon:`T`,color:`#3a3f45`,far:5.5},{id:`transitalerts`,name:`Transit alerts`,group:`Moving`,on:!0,events:[`transit-alert`,`elevator-outage`],icon:`alert`,color:`#d98a2b`,far:4},{id:`groundwater`,name:`Groundwater wells`,group:`Under the city`,on:!1,kinds:[`gauge`],icon:`drop`,color:`#4d86a8`,far:3,sources:/^groundwater/},{id:`buoys`,name:`Buoys, tides & currents`,group:`Harbor & sky`,on:!0,kinds:[`buoy`,`gauge`],icon:`wave`,color:`#3f8fa8`,far:14},{id:`marine`,name:`Notices to mariners`,group:`Harbor & sky`,on:!0,events:[`marine`,`port-call`,`bridge`],icon:`anchor`,color:`#4d6f8f`,far:7},{id:`sky`,name:`Sky & satellites`,group:`Harbor & sky`,on:!0,events:[`astronomy`,`satellite-pass`,`launch`],icon:`star`,color:`#8f86c9`,far:99},{id:`weatheralerts`,name:`Weather alerts`,group:`Harbor & sky`,on:!0,events:[`weather-alert`,`flood`,`lightning`,`emergency-alert`],icon:`alert`,color:`#c9574d`,far:99},{id:`clouds`,name:`Clouds`,group:`Harbor & sky`,on:!0,icon:`cloud`,color:`#9aa7b3`,far:99},{id:`radar`,name:`Precipitation radar`,group:`Harbor & sky`,on:!1,icon:`cloud`,color:`#5b93c9`,far:99},{id:`cameras`,name:`Public webcams`,group:`Harbor & sky`,on:!0,kinds:[`camera`],icon:`camera`,color:`#4f5a63`,far:5},{id:`roads`,name:`Closures & incidents`,group:`Streets`,on:!0,events:[`traffic`,`road-closure`,`snow-emergency`,`flight-delay`],icon:`cone`,color:`#d9772b`,far:6},{id:`speed`,name:`Observed road speeds`,group:`Streets`,on:!0,kinds:[`roadsegment`,`sign`],icon:`car`,color:`#9a9a4d`,far:99},{id:`construction`,name:`Street work & construction`,group:`Streets`,on:!1,events:[`construction`,`public-works`],icon:`cone`,color:`#c9a23f`,far:3.2},{id:`bikes`,name:`Bike share docks`,group:`Streets`,on:!0,kinds:[`bikeshare`],icon:`bike`,color:`#2f7fc1`,far:1.4},{id:`ev`,name:`EV charging & parking`,group:`Streets`,on:!1,kinds:[`ev`,`parking`],events:[`parking`,`street-cleaning`],icon:`bolt`,color:`#4a9a6a`,far:3.5},{id:`crashes`,name:`Past crashes`,group:`Streets`,on:!1,events:[`crash`],icon:`dot`,color:`#a35b4d`,far:5,note:`historical`},{id:`counters`,name:`Bike & traffic counters`,group:`Streets`,on:!1,kinds:[`sensor`],icon:`dot`,color:`#7f8a5d`,far:5,sources:/count/},{id:`sports`,name:`Games & matches`,group:`City life`,on:!0,events:[`sports`],icon:`ball`,color:`#c9574d`,far:16},{id:`stage`,name:`Concerts, theater & film`,group:`City life`,on:!0,events:[`concert`,`theater`,`film`,`fireworks`,`parade`,`festival`],icon:`note`,color:`#b0568f`,far:6},{id:`culture`,name:`Museums, talks & campus`,group:`City life`,on:!1,events:[`museum`,`lecture`,`university`],icon:`book`,color:`#6f7fb8`,far:4},{id:`community`,name:`Neighborhood events & markets`,group:`City life`,on:!1,events:[`community`,`market`,`demonstration`,`news`,`other`],icon:`flag`,color:`#5f9a7a`,far:4,notSources:/osm/},{id:`venues`,name:`Venues`,group:`City life`,on:!0,kinds:[`venue`],icon:`venue`,color:`#8a6f5a`,far:1.5},{id:`art`,name:`Public art`,group:`City life`,on:!1,kinds:[`art`],icon:`art`,color:`#b88a4d`,far:3},{id:`311`,name:`311 requests`,group:`City life`,on:!1,events:[`311`],icon:`dot`,color:`#4f8fb8`,far:5},{id:`dev`,name:`Development & permits`,group:`City life`,on:!1,events:[`development`,`permit`,`business`],icon:`crane`,color:`#b8864d`,far:5},{id:`meetings`,name:`Public meetings`,group:`City life`,on:!1,events:[`public-meeting`],icon:`gavel`,color:`#6d6f7a`,far:8},{id:`outages`,name:`Outages & water mains`,group:`City life`,on:!0,events:[`power-outage`,`water-main`,`internet-outage`],icon:`bolt`,color:`#d98a2b`,far:14},{id:`safety`,name:`Published safety reports`,group:`City life`,on:!1,events:[`crime-report`,`fire-report`],icon:`dot`,color:`#7a7f88`,far:30,note:`historical`},{id:`wildlife`,name:`Wildlife sightings`,group:`Nature`,on:!1,kinds:[`wildlife`],events:[`wildlife`],icon:`bird`,color:`#5f8f4d`,far:12},{id:`air-sensors`,name:`Weather & environment sensors`,group:`Nature`,on:!1,kinds:[`sensor`],events:[`water-quality`,`air-quality`,`earthquake`],icon:`sensor`,color:`#5f9a9a`,far:24,notSources:/count/},{id:`infra`,name:`Internet & radio`,group:`World`,on:!1,kinds:[`radio`,`satellite`,`place`,`other`],events:[`other`],icon:`sensor`,color:`#7a6fb0`,far:24,sources:/./}];for(let e of[...n.layers??[]].reverse())vd.unshift({far:3,on:!0,icon:`dot`,color:`#8a6f5a`,group:`City life`,...e,sources:e.sources?new RegExp(e.sources):void 0});if(n.id===`kornos`){let e=vd.findIndex(e=>e.id===`roads`);vd.splice(e,0,{id:`waze`,name:`Waze · CyNAP`,group:`Streets`,on:!0,events:[`crash`,`traffic`,`road-closure`],sources:/^cynap-waze$/,icon:`cone`,color:`#b04a26`,far:6})}for(let e of n.without??[]){let t=vd.findIndex(t=>t.id===e);t>=0&&vd.splice(t,1)}for(let e of vd)n.open?.includes(e.id)&&(e.on=!0);for(let e of vd){let t=n.text?.layers?.[e.id];t&&(e.name=t)}var yd=new Map,bd=new Map;for(let e of vd){for(let t of e.kinds??[])yd.set(t,[...yd.get(t)??[],e]);for(let t of e.events??[])bd.set(t,[...bd.get(t)??[],e])}var xd=(e,t)=>e?.find(e=>(!e.sources||e.sources.test(t))&&(!e.notSources||!e.notSources.test(t))),Sd=e=>xd(yd.get(e.kind),e.source),Cd=e=>xd(bd.get(e.kind),e.source),wd=`lb.layers`;try{let e=JSON.parse(localStorage.getItem(wd)??`{}`);for(let t of vd)t.id in e&&(t.on=!!e[t.id])}catch{}var Td={id:``,name:``,group:`World`,on:!1,icon:`dot`,color:`#888888`,far:0},Ed=e=>vd.find(t=>t.id===e)??Td;function Dd(e){if(e.name=n.text?.layers?.[e.id]??e.name,vd.some(t=>t.id===e.id))return;try{let t=JSON.parse(localStorage.getItem(wd)??`{}`);e.id in t&&(e.on=!!t[e.id])}catch{}let t=vd.findIndex(e=>e.group===`World`);vd.splice(t<0?vd.length:t,0,e)}var Od=()=>{try{localStorage.setItem(wd,JSON.stringify(Object.fromEntries(vd.map(e=>[e.id,e.on]))))}catch{}},kd=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r},Ad=class{scene;height;lots=[];zones=[];ring=null;lot(e,t){if(!vd.some(e=>e.overlay===`parcels`&&e.on))return null;for(let n of this.lots)if(n[6].filter(n=>kd(e,-t,n)).length%2)return{lot:n,zone:this.zones[n[3]]??``};return null}mark(e){if(this.ring&&=(this.scene.remove(this.ring),this.ring.geometry.dispose(),null),!e)return;let t=[];this.run(e[6],12,.5,t),this.ring=new _d(new Zu().setPositions(t),new Qu({color:1631982,linewidth:4,transparent:!0,depthTest:!1,depthWrite:!1})),this.ring.renderOrder=46,this.ring.frustumCulled=!1,this.scene.add(this.ring)}run(e,t,n,r){for(let i of e)for(let e=0;e+3<i.length;e+=2){let a=Math.max(1,Math.ceil(Math.hypot(i[e+2]-i[e],i[e+3]-i[e+1])/t));for(let t=0;t<a;t++)for(let o of[t/a,(t+1)/a]){let t=i[e]+(i[e+2]-i[e])*o,a=i[e+1]+(i[e+3]-i[e+1])*o;r.push(t,this.height(t,-a)+n,-a)}}}objs=new Map;v=``;fine=new Set;names=new Map;said=()=>{};constructor(e,t){this.scene=e,this.height=t}async load(){try{let e=await c(`/city/o/meta.json`,{priority:`low`});if(!e.ok)return!1;let t=await e.json();this.v=t.v;for(let e of t.overlays)e.fine&&this.fine.add(e.id);for(let e of t.overlays)Dd({id:`o:`+e.id,name:e.name,group:e.group??`Under the city`,on:!1,icon:`dot`,color:/^#[0-9a-f]{6}$/i.test(e.color)?e.color:`#c9a23f`,far:99,note:e.note,overlay:e.id});return t.overlays.length>0}catch{return!1}}walking(e){for(let t of this.objs.values())t!==`loading`&&t.scale.setScalar(+!e)}sync(){for(let e of vd){if(!e.overlay)continue;let t=this.objs.get(e.overlay);t&&t!==`loading`?(!e.on&&e.overlay===`parcels`&&this.mark(null),t.visible!==e.on&&this.said(e.overlay,e.on?this.names.get(e.overlay)??[]:[]),t.visible=e.on):!t&&e.on&&(this.objs.set(e.overlay,`loading`),this.build(e).then(t=>{t?(t.visible=e.on,e.on&&this.said(e.overlay,this.names.get(e.overlay)??[]),this.objs.set(e.overlay,t),this.scene.add(t)):this.objs.delete(e.overlay)}))}}async build(e){try{let t=await c(`/city/o/${e.overlay}.json?v=${this.v}`);if(!t.ok)return null;let n=await t.json(),r=this.fine.has(e.overlay),i=r?15:40;n.lots&&(this.lots=n.lots,this.zones=n.zones??[],n.lines=n.lots.flatMap(e=>e[6]),this.names.set(e.overlay,n.lots.map(e=>[e[0],e[4],e[5]])));let a=new Bn,o=new U(e.color),s=[];if(this.run(n.lines??[],i,r?.4:2.5,s),s.length){let e=new Zu().setPositions(s);for(let[t,n]of r?[[2,.95]]:[[7,.22],[2.6,.96]]){let r=new _d(e,new Qu({color:o,linewidth:t,transparent:!0,opacity:n,depthTest:!1,depthWrite:!1}));r.renderOrder=45,r.frustumCulled=!1,a.add(r)}}let l=[];for(let e=0;e+1<(n.points?.length??0);e+=2){let t=n.points[e],r=n.points[e+1];l.push(t,this.height(t,-r)+3,-r)}if(l.length){let e=new na(new G().setAttribute(`position`,new W(l,3)),new Zi({color:o,size:8,sizeAttenuation:!1,transparent:!0,opacity:.95,depthTest:!1}));e.renderOrder=45,e.frustumCulled=!1,a.add(e)}return a}catch{return null}}},jd=22,Md=1700,Nd=matchMedia(`(pointer: coarse)`).matches?0:1100,Pd=`uniform sampler2D uPhoto; uniform vec3 uPhotoBox; uniform float uPhotoOn;
vec3 lift(vec3 c){ c=pow(max(c,0.),vec3(.74))*1.30; float l=dot(c,vec3(.3,.59,.11)); return max(mix(vec3(l),c,1.10),.012); }
/* a roof that crosses the sheet's edge goes on in mirror image, instead of smearing the last row */ vec2 photoUv(vec2 p){ vec2 q=abs((p-uPhotoBox.xy)/uPhotoBox.z); return clamp(1.-abs(1.-q),.0005,.9995); }
vec3 photoAt(vec2 p,float lod){ return lift(textureLod(uPhoto,photoUv(p),lod).rgb); }
vec3 photoAt(vec2 p){ return lift(texture(uPhoto,photoUv(p)).rgb); }`,Fd=()=>Ca.clone(Id),Id={uPhoto:{value:null},uPhotoBox:{value:new V(0,0,1)},uPhotoOn:{value:0}},Ld=class{on=!0;meta=null;n=new Set;f=new Set;h=new Set;pics=new Map;tick=0;busy=0;async load(){try{let e=await c(`/city/photo/meta.json`,{priority:`low`});if(e.ok){let t=await e.json();this.n=new Set(t.near),this.f=new Set(t.far),this.h=new Set(t.fine),this.meta=t}}catch{}return!!this.meta}pic(e,t,n){let r=`${t}_${n}`,i=e+r;if(!(e===`n`?this.n:e===`h`?this.h:this.f).has(r))return null;let a=this.pics.get(i);if(!a){if(this.busy>5)return null;let o=e===`f`?4e3:1e3;a={tex:null,box:new V(t*o,-(n+1)*o,o),used:0},this.pics.set(i,a);let s=a;this.busy++,new to().load(u(`/city/photo/${e}/${r}.jpg?v=${this.meta.v}`),e=>{this.busy--,e.colorSpace=Xe,e.flipY=!1,e.anisotropy=8,e.needsUpdate=!0,s.tex=e},void 0,()=>{this.busy--})}return a.used=++this.tick,a}bind(e,t,n,r,i){let a=e.uniforms;if(!a.uPhotoOn)return;let o=null;if(this.on&&this.meta){if(!t){let e=Math.hypot(i.position.x-n*1e3-500,i.position.y,i.position.z+r*1e3+500)-500;e<Nd&&(o=this.pic(`h`,n,r)),!o?.tex&&e<Md&&(o=this.pic(`n`,n,r))}o?.tex||(o=t?this.pic(`f`,n,r):this.pic(`f`,Math.floor(n/4),Math.floor(r/4)))}a.uPhotoOn.value=+!!o?.tex,o?.tex&&(a.uPhoto.value=o.tex,a.uPhotoBox.value.copy(o.box)),e.uniformsNeedUpdate=!0}evict(){for(let[e,t]of[[`n`,jd],[`h`,5]]){let n=[...this.pics].filter(([t,n])=>t[0]===e&&n.tex).sort((e,t)=>e[1].used-t[1].used);for(let[e,r]of n.slice(0,Math.max(0,n.length-t)))r.tex.dispose(),this.pics.delete(e)}}},Rd=matchMedia(`(pointer: coarse)`).matches,zd=Rd?130:210,Bd=Rd?.34:.24,Vd=64,Hd=7,Ud=class{mesh;paved=null;mask=new Uint8Array(4096);tex=new xi(this.mask,Vd,Vd,ae);at=[1e9,1e9];u;constructor(){let e=new fo,t=[];for(let e=0;e<Hd;e++)t.push(-1,0,e,1,0,e,-.7,.55,e,1,0,e,.7,.55,e,-.7,.55,e,-.7,.55,e,.7,.55,e,0,1,e);e.setAttribute(`position`,new W(t,3));let n=new Float32Array(zd*zd*2);for(let e=0;e<zd*zd;e++)n[e*2]=e%zd-zd/2,n[e*2+1]=Math.floor(e/zd)-zd/2;e.setAttribute(`cell`,new Si(n,2)),e.instanceCount=zd*zd,this.tex.magFilter=this.tex.minFilter=m,this.u={...Z,...Fd(),uMask:{value:this.tex},uMaskAt:{value:new B}},this.mesh=new K(e,new q({uniforms:this.u,side:2,vertexShader:Hu+Pd+`precision highp sampler2D; attribute vec2 cell; varying vec3 vW; varying vec3 vC; varying float vT; uniform sampler2D uHeight,uMask; uniform vec4 uHeightBox; uniform vec2 uMaskAt; uniform float uLeaf;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){ vec2 c=floor(cameraPosition.xz/${Bd})+cell; float a=h(c),b=h(c+71.3),d=h(c+17.9); vec2 xz=(c+vec2(a,b))*${Bd}; vec3 ph=vec3(.3); float grow=0.;
  vec2 m=xz-uMaskAt; bool in_=uPhotoOn>.5&&all(greaterThan(xz,uPhotoBox.xy))&&all(lessThan(xz,uPhotoBox.xy+uPhotoBox.z))&&all(greaterThan(m,vec2(0.)))&&all(lessThan(m,vec2(${Vd}.)));
  if(in_&&texelFetch(uMask,ivec2(m),0).r<.5){ ph=photoAt(xz,1.); float l=dot(ph,vec3(.3,.59,.11)), warm=(ph.r-ph.b)/max(l,.05), green=(ph.g-(ph.r+ph.b)*.5)/max(l,.05); grow=max(smoothstep(.12,.36,warm)*(1.-smoothstep(.45,.75,l))*.62,smoothstep(.02,.10,green)); }
  float patchy=smoothstep(.25,.75,h(floor(xz/2.3))*.6+h(floor(xz/.9)+5.)*.4), far=1.-smoothstep(${(zd*Bd/2-8).toFixed(1)},${(zd*Bd/2).toFixed(1)},distance(xz,cameraPosition.xz)); float s=step(d,grow*(.25+.75*patchy))*far;
  float bl=position.z, an=h(c+bl*3.1)*6.283, ht=(.06+.34*h(c+bl+9.)*patchy*(.5+.8*h(floor(xz/5.)+3.)))*s, w=.0035+.0035*a; vec2 dir=vec2(cos(an),sin(an)), q=vec2(-dir.y,dir.x)*position.x*w*s+dir*(.05*h(c+bl*1.7)+position.y*position.y*ht*.55); q+=vec2(sin(uTime*1.9+xz.x*.7+xz.y),cos(uTime*1.5+xz.y*.8))*.02*position.y;
  float y=texture(uHeight,(xz-uHeightBox.xy)/uHeightBox.zw).r; vec3 w3=vec3(xz.x+q.x,y-.01+position.y*ht,xz.y+q.y); vW=w3; vT=position.y; float l=dot(ph,vec3(.3,.59,.11)); vec3 straw=mix(vec3(.46,.40,.23),vec3(.34,.33,.18),b), live=mix(vec3(.15,.21,.07),vec3(.25,.29,.11),a); float gr=smoothstep(.0,.10,(ph.g-(ph.r+ph.b)*.5)/max(l,.05)); vC=mix(straw,live,max(gr,step(.72,d*1.3)*.7))*clamp(l*2.4,.55,1.25);
  gl_Position=s<.5&&ht<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w3,1.); }`,fragmentShader:Vu+`varying vec3 vW; varying vec3 vC; varying float vT; void main(){ gl_FragColor=vec4(fog(lit(vC*(.55+.6*vT),normalize(vec3(0.,1.,0.)+.2*normalize(cameraPosition-vW)),vW,mix(.6,1.,vT)),vW,cameraPosition),1.); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8}update(e,t,n){if(this.mesh.visible=e,!e)return;let{x:r,z:i}=t.position;n(this.mesh.material,Math.floor(r/1e3),Math.floor(-i/1e3));let a=Math.floor(r/4)*4-Vd/2,o=Math.floor(i/4)*4-Vd/2;if(a!==this.at[0]||o!==this.at[1]){this.at=this.paved?[a,o]:[1e9,1e9];for(let e=0;e<Vd;e++)for(let t=0;t<Vd;t++)this.mask[e*Vd+t]=this.paved?.(a+t+.5,o+e+.5)?255:0;this.tex.needsUpdate=!0,this.u.uMaskAt.value.set(a,o)}}},Wd=`
attribute vec4 inst; varying vec3 vW; varying vec3 vN; varying float vR; varying float vY; varying vec3 vLp; uniform float uKeep,uLeaf; uniform vec3 uNear; varying vec4 vPh;
${Pd}
float hh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
void main(){
  vec4 I=inst*32767.; float r=I.w<0.?.998:min(hh(I.xyz*.01),.995); float H=abs(I.w)*.1; vec3 p=position; float rad=min((.95+.19*H)*(.85+.3*r),.62*H); bool con=r>.86; if(!con) rad*=mix(.84,1.,uLeaf); vR=r; vY=position.y;
  if(con){ float t=clamp((p.y-.12)/.88,0.,1.); p.xz*=mix(1.25,.18,t)*.62; rad*=r>.996?.50:.85; H*=1.08; }
  else { float w=.82+.36*hh(position*3.1+I.xyz*.01); p.xz*=w; p.y*=.92+.16*hh(position+I.zxy*.013); }
  float a=r*40.; p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz; vec3 q=vec3(p.x*rad,p.y*H,p.z*rad); q.x+=sin(uTime*1.3+I.x*.02+I.z*.013)*.02*H*p.y*p.y; vLp=position;
  if(hh(I.zyx*.017)>uKeep) q*=0.;
  vec4 root=modelMatrix*vec4(I.xyz*.0625,1.); if(uNear.z>0.&&distance(root.xz,uNear.xy)<uNear.z) q*=0.; vPh=uPhotoOn>.5?vec4(photoAt(root.xz,1.),1.):vec4(0.);
  vec4 w=modelMatrix*vec4(I.xyz*.0625+q,1.); vW=w.xyz; vN=normalize(vec3(p.x/max(rad*.4,.1),(position.y-.55)*1.6,p.z/max(rad*.4,.1)));
  gl_Position=projectionMatrix*viewMatrix*w; }`,Gd=Vu+`
uniform float uA2C; varying vec4 vPh; varying vec3 vW; varying vec3 vN; varying float vR; varying float vY; varying vec3 vLp;
void main(){
  bool con=vR>.86; float r2=fract(vR*13.7), r3=fract(vR*31.3); vec3 N=normalize(vN); float bare=con?0.:1.-uLeaf;
  float alpha=1.;
  if(bare>.02){
    
    float px=length(dFdx(vW)), ang=atan(vLp.x,vLp.z), crown=smoothstep(.14,.36,vLp.y);
    float l1=abs(fract(ang*3.5+vR*9.)-.5), reach=.62+.6*h11(floor(ang*3.5+vR*9.)+vR*31.);
    float limb=smoothstep(.17,.06,l1)*step(vLp.y,reach), l2=abs(fract(ang*9.3+vR*3.+vLp.y*1.7)-.5), twig=smoothstep(.22,.08,l2)*.55*smoothstep(.3,.62,vLp.y);
    float a=mix(max(limb,twig)*.9+.05,.2,smoothstep(.05,.28,px)); alpha=mix(1.,a,bare*crown);
    if(alpha<.1||(uA2C<.5&&alpha<fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))) discard;
  }
  vec3 g=mix(vec3(.115,.170,.070),vec3(.185,.225,.095),r2); if(con) g=mix(vec3(.060,.112,.072),vec3(.092,.140,.084),r2);
  vec3 fall=r3<.28?vec3(.62,.20,.07):r3<.55?vec3(.70,.40,.08):r3<.78?vec3(.66,.52,.12):vec3(.42,.30,.12); vec3 spr=mix(vec3(.42,.50,.20),vec3(.82,.55,.60),step(.9,r3));
  if(!con){ g=mix(g,fall,uAutumn*smoothstep(0.,.35,uAutumn+.35-r2*.5)); g=mix(g,spr,uSpring*.6); g=mix(g,mix(vec3(.20,.17,.15),vec3(.27,.23,.20),r2),bare); }
  
  if(vPh.a>.5){ float l=dot(vPh.rgb,vec3(.3,.59,.11)); vec3 seen=vPh.rgb*clamp(.135/max(l,.02),.8,2.4); g=mix(g*.8,seen,.62); g=mix(g,vec3(dot(g,vec3(.333)))*vec3(1.,1.04,.86),.22);
    float px=length(fwidth(vW)), k=smoothstep(.5,.05,px); vec3 lp=vW*2.6; float n1=h21(floor(lp.xy+lp.z*.7))-.5, n2=h21(floor(lp.zy*1.3+lp.x*.5)+9.)-.5; N=normalize(N+vec3(n1,n2*.6,n1*n2*2.)*.95*k); g*=1.+(n1+n2)*.42*k; }
  float ao=mix(.42,1.,smoothstep(.05,.85,vY)); vec3 alb=mix(g,vec3(.86,.89,.93),uSnow*smoothstep(.1,.8,N.y)*(con?.75:.5)); alb*=.9+.2*h21(floor(vLp.xy*9.)+vR*77.);
  vec3 c=lit(alb,N,vW,ao); float back=pow(max(dot(normalize(vW-cameraPosition),uSunDir),0.),3.); c+=g*uSunCol*back*.35*(1.-bare);
  c+=vec3(1.,.72,.42)*alb*uLamps*.10*(1.-vY);
  if(uXray>.01) c=mix(c,c*.25,uXray);
  gl_FragColor=vec4(fog(c,vW,cameraPosition),alpha);
}`,Kd={uKeep:{value:1},uA2C:{value:1},uNear:{value:new V}},qd=new q({uniforms:{...Z,...Kd,...Fd()},vertexShader:Hu+Wd,fragmentShader:Gd,alphaToCoverage:!0}),Jd=new q({uniforms:{...Z,...Kd,...Fd()},vertexShader:Hu+Wd,fragmentShader:`precision highp float; uniform float uLeaf; varying vec3 vLp; varying float vR; void main(){ if(vR<=.86&&vLp.y>.2&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<(1.-uLeaf)*.72) discard; }`,colorWrite:!1});function Yd(e){let t=new fa(e?.62:.68,e).getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getY(e);t.setXYZ(e,t.getX(e)*1.55,.58+n*.68,t.getZ(e)*1.55)}let n=new ua(.07,.11,.34,5,1,!0).toNonIndexed();if(n.translate(0,.1,0),!e)return new G().setAttribute(`position`,t);let r=t.array,i=n.getAttribute(`position`).array,a=new Float32Array(r.length+i.length);a.set(r),a.set(i,r.length);let o=new G;return o.setAttribute(`position`,new Mr(a,3)),o}var Xd=new q({uniforms:{...Z},transparent:!0,depthWrite:!1,blending:2,vertexShader:Hu+`uniform float uPx; varying float vA; void main(){ vec4 w=modelMatrix*vec4(position.xyz,1.); w.y+=7.5; vec4 mv=viewMatrix*w; gl_Position=projectionMatrix*mv; float s=2.4/(uPx*-mv.z); gl_PointSize=clamp(s,1.6,22.); vA=min(1.,s/1.6); }`,fragmentShader:`precision highp float; uniform float uLamps; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); if(d>1.) discard; gl_FragColor=vec4(vec3(1.,.70,.40)*(exp(-d*5.)*1.2+exp(-d*28.)*3.2)*uLamps*vA,1.); }`}),Zd=[`olive`,`olive2`,`pine`,`gum`,`carob`,`bush`,`cypress`],Qd=[[.15,.172,.104],[.16,.182,.112],[.098,.13,.052],[.142,.172,.082],[.085,.12,.042],[.13,.16,.072],[.046,.072,.034]],$d=8,ef=224,tf=256,nf=460,rf=7e3,af=`attribute vec4 aC; attribute vec4 aA; attribute vec4 aS; attribute vec4 aQ; attribute vec4 aZ; varying vec3 vN; varying vec3 vQ; varying vec2 vU; varying float vK; varying float vSky; varying float vRnd; varying vec3 vL;`,of=`vec3 shape(float grow,float H,float wide){ float k=floor(aS.w*127.+.5); vec3 c=aC.xyz*1.63835, A=aA.xyz; vK=k; vQ=aQ.rgb; vSky=aQ.a; vRnd=aZ.z; vec3 mid=vec3(0.,.5,0.), out_=normalize(c-mid+vec3(0.,.18,0.));
  if(k>6.5){ vN=A; vU=vec2(0.); vL=c; return c*vec3(wide,1.,wide); }
  vec3 S=aS.xyz; float id=aA.w*127., l=aZ.x*.159375*(k==3.?1.:grow), w=aZ.y*.0425*(k==3.?1.:grow); vec2 u;
  if(k<.5) u=id<.5?vec2(-1.,0.):id<1.5?vec2(-.12,1.):id<2.5?vec2(1.,0.):vec2(-.12,-1.); else u=id<.5?vec2(-1.,-1.):id<1.5?vec2(1.,-1.):id<2.5?vec2(1.,1.):vec2(-1.,1.);
  if(k==1.){ w=max(w,l*.8); l*=1.2; } else if(k>1.5&&k!=3.){ w=max(w,l*.55); l*=1.1; } vU=u; vec3 f=cross(A,S); vN=normalize(f*sign(dot(f,out_)+.001)*.75+out_); if(k==3.) vN=normalize(S*u.y+f*.6); vL=c; return c*vec3(wide,1.,wide)+(A*u.x*l+S*u.y*w)*.5; }`,sf=`varying vec3 vN; varying vec3 vQ; varying vec2 vU; varying float vK; varying float vSky; varying float vRnd; varying vec3 vL;
float cover(){ float k=vK; if(k<.5||k==3.||k>6.5) return 1.; vec2 u=vU; float px=length(fwidth(u)), a;
  if(k<1.5){ vec2 p=vec2((u.x+1.)*.5,u.y*.5); float r=length(p), an=atan(p.y,p.x+.06)*5.2+vRnd*6.; a=smoothstep(.36+px*2.,.22-px,abs(fract(an)-.5)*(.35+r))*step(r,.86+.2*fract(sin(floor(an)*7.7)*9.)); }
  else if(k<2.5){ float s=abs(u.y), f=fract(u.x*6.5-s*1.3), w=1.-.55*u.x*u.x; a=max(step(s,.05),smoothstep(.46+px,.34-px,abs(f-.5))*step(s,w)*step(.02,s)); }
  else { float s=abs(u.y), w=(1.-u.x)*.42+.10, f=fract(u.x*4.-s*2.6+vRnd); a=max(smoothstep(.14,.08,s),smoothstep(.44,.30,abs(f-.5))*step(s,w*(1.+.4*sin(u.x*19.+vRnd*9.)))); }
  /* smaller than a pixel: some leaves whole, some not at all. Half a leaf would always cover the same samples and let the sky through */ return mix(a,step(fract(vRnd*37.7),.62),smoothstep(.45,.9,px)); }
vec3 leafCol(float tone){ vec3 c=pow(vQ,vec3(2.2)); if(vK>6.5){ c=vec3(.17,.135,.105)*mix(1.25,.8,smoothstep(.2,.9,vL.y)); return c; } if(vK==3.) return mix(c,vec3(.15,.12,.09),.5); c*=mix(.80,1.22,vRnd)*mix(.9,1.12,tone); if(vK<.5) c*=.90+.16*abs(vU.y); return c; }`,cf=`float ign(){ return fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); }`,lf=Hu+af+of+`attribute vec4 spot; attribute vec4 dim; uniform float uGrow; uniform vec4 uBand; uniform vec2 uWind; varying vec3 vW; varying float vD; varying float vTone;
void main(){ float H=dim.x, c=cos(spot.w), s=sin(spot.w); mat2 m=mat2(c,s,-s,c); vec3 p=shape(uGrow,H,dim.y)*H; p.xz=m*p.xz; vN.xz=m*vN.xz; vTone=dim.z;
  float h=p.y/H, t=uTime; vec2 gust=uWind*(sin(t*.9+spot.x*.07+spot.z*.05)*.5+.6)*.018*H*h*h; p.xz+=gust; if(vK<6.5) p+=vec3(sin(t*3.1+p.x*5.+aZ.z*20.),sin(t*2.3+p.z*6.+aZ.z*11.),cos(t*2.7+p.y*5.+aZ.z*17.))*.011*(.4+h);
  vD=distance(vec2(cameraPosition.x,cameraPosition.z),spot.xz); vec4 w=vec4(spot.xyz+p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
  #ifndef DEPTH
  if(vD<uBand.x||vD>uBand.w) gl_Position=vec4(2.,2.,2.,1.);
  #endif
}`,uf=`vec3 leafLit(vec3 alb,vec3 N,vec3 wp,float sky_,float thin){ vec3 V=normalize(cameraPosition-wp); float sh=shadowAt(wp+N*.1,uSunDir)*cloudShadow(wp), nl=dot(N,uSunDir); float ao=mix(.20,1.,sky_); vec3 amb=mix(uGndCol,uSkyCol,N.y*.5+.5)*ao;
  vec3 moon=vec3(.10,.14,.24)*uMoon*max(dot(N,uMoonDir),0.)*ao; float front=max(nl*.8+.2,0.), back=max(-nl,0.)*.55+.5*pow(max(dot(-V,uSunDir),0.),4.); vec3 c=alb*(uSunCol*front*sh*mix(.45,1.,sky_)+amb+moon+uFlash*1.8); c+=alb*vec3(1.15,1.25,.45)*uSunCol*back*sh*thin*mix(.4,1.,sky_); vec3 Hh=normalize(V+uSunDir); c+=uSunCol*pow(max(dot(N,Hh),0.),22.)*.045*sh*thin*sky_; c+=vec3(1.,.72,.42)*alb*uLamps*.10; return c; }`,df=Vu+sf+cf+uf+`varying vec3 vW; varying float vD; varying float vTone; uniform vec4 uBand; uniform float uA2C;
void main(){ float d=ign(); if(vD<uBand.y&&d>smoothstep(uBand.x,uBand.y,vD)) discard; if(vD>uBand.z&&d<smoothstep(uBand.z,uBand.w,vD)) discard;
  float a=cover(); if(a<.12||uA2C<.5&&a<.5) discard; vec3 N=normalize(vN), alb=leafCol(vTone); bool wood=vK>6.5||vK==3.;
  if(vK>6.5){ vec3 b=abs(N); vec2 q=b.x>b.z?vW.zy:vW.xy; vec3 r,n; surf(11.,q*vec2(1.,.8),dFdx(q),dFdy(q),r,n); alb*=mix(vec3(1.),r,uSurfOn); vec3 T=normalize(vec3(N.z,0.,-N.x)+1e-4); N=normalize(N+(T*n.x+vec3(0.,1.,0.)*n.y)*.9*uSurfOn); }
  vec3 c=wood?lit(alb,N,vW,mix(.35,1.,vSky)*mix(.6,1.,smoothstep(0.,.5,vL.y*4.))):leafLit(alb,N,vW,vSky,vK<.5?.55:.35); gl_FragColor=vec4(fog(c,vW,cameraPosition),a); }`,ff=`precision highp float;`+sf+`void main(){ if(cover()<.5) discard; }`,pf=Hu+af+of+`uniform float uGrow; void main(){ vec3 p=shape(uGrow,1.,1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,mf=`precision highp float; uniform float uWhat;`+sf+`void main(){ float a=cover(); if(a<.4) discard; gl_FragColor=uWhat<.5?vec4(sqrt(leafCol(.5)),1.):vec4(normalize(vN).xz*.5+.5,vSky,1.); }`,hf=`attribute vec4 spot; attribute vec4 dim; varying vec3 vW; varying vec2 vA; varying vec2 vB; varying float vF; varying float vR; varying float vTone; varying float vD; varying float vY; uniform vec4 uBand; uniform float uWideOf[7]; uniform vec3 uSunDir;
void main(){ int k=int(dim.w+.5); float H=dim.x, W=uWideOf[k]*H*dim.y; vec2 to=cameraPosition.xz-spot.xz; vD=length(to);
  #ifdef DEPTH
  to=uSunDir.xz;
  #endif
  to=normalize(to+1e-4); vec2 side=vec2(to.y,-to.x); vec3 p=vec3(side.x*position.x*W,position.y*H*1.06-.02*H,side.y*position.x*W); vec4 w=vec4(spot.xyz+p,1.); vW=w.xyz; vY=position.y;
  float an=(atan(to.x,to.y)+spot.w)/6.2831853*${$d}.; an=mod(an,${$d}.); float i=floor(an); vF=an-i; vec2 uv=vec2(position.x+.5,position.y); uv=uv*.985+.0075; vA=(vec2(i,dim.w)+uv)/vec2(${$d}.,7.); vB=(vec2(mod(i+1.,${$d}.),dim.w)+uv)/vec2(${$d}.,7.); vR=spot.w; vTone=dim.z; gl_Position=projectionMatrix*viewMatrix*w;
  #ifndef DEPTH
  if(vD<uBand.x||vD>uBand.w) gl_Position=vec4(2.,2.,2.,1.);
  #endif
}`,gf=Vu+cf+uf+`varying vec3 vW; varying vec2 vA; varying vec2 vB; varying float vF; varying float vR; varying float vTone; varying float vD; varying float vY; uniform sampler2D uPicC,uPicN; uniform vec4 uBand; uniform float uA2C;
void main(){ float d=ign(); if(vD<uBand.y&&d>smoothstep(uBand.x,uBand.y,vD)) discard; float f=smoothstep(.46,.54,vF); vec4 c=mix(texture(uPicC,vA),texture(uPicC,vB),f), n=mix(texture(uPicN,vA),texture(uPicN,vB),f); float a=clamp((c.a-.34)/max(fwidth(c.a),.08)+.5,0.,1.); if(a<.12||uA2C<.5&&a<.5) discard;
  vec3 alb=pow(c.rgb/max(c.a,.01),vec3(2.))*mix(.84,1.18,vTone); n/=max(n.a,.01); vec3 N=vec3(n.x*2.-1.,0.,n.y*2.-1.); float s=sin(vR), q=cos(vR); N.xz=mat2(q,s,-s,q)*N.xz; N.y=sqrt(max(1.-dot(N.xz,N.xz),.04))*mix(-.2,1.,n.z); N=normalize(N);
  gl_FragColor=vec4(fog(leafLit(alb,N,vW,n.z,.4),vW,cameraPosition),a); }`,_f=`precision highp float; varying vec2 vA; uniform sampler2D uPicC; void main(){ if(texture(uPicC,vA).a<.4) discard; }`;function vf(e,t){if(e>.9965)return 6;let n=e*57.31%1;return t<2.5?5:e>.86?t<4?n<.4?6:0:n<.26?6:2:t<7?n<.52?0:n<.72?1:n<.9?4:3:n<.56?2:n<.74?3:n<.93?4:0}async function yf(e,t,n){let r=`/city/nature/${e}.bin`,i=await fetch(o(r)),a=await(await l(i)).arrayBuffer();if(!i.ok)throw Error(e);let[s,c,u]=new Uint32Array(a,0,3),d=new Float32Array(a,12,2),f=Math.min(s,t),p=new DataView(a),m=f*4+c,h=[0,0,0],g=0;for(let e=0;e<f;e+=5){let t=20+e*20;if(p.getUint8(t+17)!==3){g++;for(let e=0;e<3;e++)h[e]+=(p.getUint8(t+14+e)/255)**2.2}}let _=n.map((e,t)=>(e/(h[t]/g))**(1/2.2)),v=new Int16Array(m*4),y=new Int8Array(m*4),b=new Int8Array(m*4),x=new Uint8Array(m*4),S=new Uint8Array(m*4),C=new Uint32Array(u*3+f*6),w=20+s*20,T=0;for(let e=0;e<f;e++){let t=20+e*20;for(let e=0;e<4;e++,T+=4){for(let e=0;e<3;e++){v[T+e]=p.getInt16(t+e*2,!0),y[T+e]=p.getInt8(t+6+e),b[T+e]=p.getInt8(t+9+e);let r=p.getUint8(t+14+e);x[T+e]=p.getUint8(t+17)===3?r:Math.min(255,r*_[e]*.45+n[e]**(1/2.2)*255*.55)}y[T+3]=e,b[T+3]=p.getUint8(t+17),x[T+3]=p.getUint8(t+18),S[T]=p.getUint8(t+12),S[T+1]=p.getUint8(t+13),S[T+2]=p.getUint8(t+19)}}return{geo:E(),wood:u*3,leaves:f,ratio:d[1]/d[0]};function E(){for(let e=0;e<c;e++,T+=4){let t=w+e*16;for(let e=0;e<3;e++)v[T+e]=p.getInt16(t+e*2,!0),y[T+e]=p.getInt8(t+6+e);b[T+3]=7,x[T+3]=190}for(let e=0;e<u*3;e++)C[e]=p.getUint32(w+c*16+e*4,!0)+f*4;for(let e=0,t=u*3;e<f;e++,t+=6)C.set([e*4,e*4+1,e*4+2,e*4,e*4+2,e*4+3],t);let e=new G,t=(t,n)=>e.setAttribute(t,new Mr(n,4,!0));return t(`aC`,v),t(`aA`,y),t(`aS`,b),t(`aQ`,x),t(`aZ`,S),e.setIndex(new Mr(C,1)),e}}function bf(e){let t=new fo;t.setAttribute(`position`,new W([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),t.setIndex([0,2,1,0,3,2]);let n=new Si(new Float32Array(e*4),4),r=new Si(new Float32Array(e*4),4);for(let e of[n,r])e.setUsage(nt);t.setAttribute(`spot`,n),t.setAttribute(`size`,r),t.instanceCount=0;let i=new K(t,new q({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60,blending:5,blendSrc:200,blendDst:202,side:2,vertexShader:`attribute vec4 spot; attribute vec4 size; varying vec2 vU; varying float vS; varying float vD; void main(){ vU=position.xz; vS=size.z; float c=cos(spot.w),s=sin(spot.w); vec2 p=position.xz*size.xy; vec4 w=vec4(spot.x+c*p.x-s*p.y,spot.y-p.y*size.w,spot.z+s*p.x+c*p.y,1.); vD=distance(w.xyz,cameraPosition); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; varying vec2 vU; varying float vS; varying float vD; void main(){ vec2 q=abs(vU); float box=length(max(q-vec2(.50,.68),0.)/vec2(.50,.32)), d=vS>.7?box:length(vU); gl_FragColor=vec4(vec3(1.-vS*(vS>.7?smoothstep(1.,.25,d):pow(max(1.-d,0.),.9))*(1.-smoothstep(60.,110.,vD))),1.); }`}));i.frustumCulled=!1,i.renderOrder=7,i.matrixAutoUpdate=!1;let a=0;return{mesh:i,clear(){a=0},add(...t){a<e&&(n.setXYZW(a,t[0],t[1],t[2],t[3]),r.setXYZW(a,t[4],t[5],t[6],t[7]),a++)},done(){t.instanceCount=a,i.visible=a>0;for(let e of[n,r])e.clearUpdateRanges(),e.addUpdateRange(0,a*4),e.needsUpdate=!0}}}var xf=class{under=bf(500);group=new Bn;casters=[];lite=!1;ready=!1;asked=!1;kinds=[];near=[];mid=[];far;at=new V(1e9,0,0);last=0;count=-1;bands=[new sn,new sn,new sn];constructor(){this.group.matrixAutoUpdate=!1,this.under.mesh.visible=!1,this.group.add(this.under.mesh)}batch(e,t,n,r){let i=new fo;for(let t in e.attributes)i.setAttribute(t,e.attributes[t]);i.setIndex(e.index);let a=new Si(new Float32Array(t*4),4),o=new Si(new Float32Array(t*4),4);for(let e of[a,o])e.setUsage(nt);i.setAttribute(`spot`,a),i.setAttribute(`dim`,o),i.instanceCount=0;let s=new K(i,n);return s.frustumCulled=!1,s.visible=!1,s.renderOrder=8,s.matrixAutoUpdate=!1,r&&(s.userData.depth=r,this.casters.push(s)),this.group.add(s),{mesh:s,spot:a,dim:o,max:t,n:0}}async start(e){this.asked=!0;let t=this.lite?15e3:6e4,n=[];for(let[e,r]of Zd.entries())n.push(await yf(r,t,Qd[e]));this.kinds=n;let r=this.photograph(e),i=this.lite?4500:10500,a=Kd.uA2C,o=(e,t,n)=>new q({uniforms:{...Z,uGrow:{value:e},uBand:{value:t},uA2C:a},vertexShader:lf,fragmentShader:n?ff:df,defines:n?{DEPTH:1}:{},side:2,alphaToCoverage:!n,colorWrite:!n});for(let e of n){let t=Math.min(i,e.leaves),n=Math.sqrt(e.leaves/t)*.94;this.near.push(this.batch(e.geo,24,o(1,this.bands[0],!1),null));let r=this.batch(e.geo,160,o(n,this.bands[1],!1),o(n,this.bands[1],!0));r.mesh.geometry.setDrawRange(0,e.wood+t*6),this.mid.push(r)}let s=new G;s.setAttribute(`position`,new W([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),s.setIndex([0,1,2,0,2,3]);let c={...Z,uPicC:{value:r[0]},uPicN:{value:r[1]},uBand:{value:this.bands[2]},uA2C:a,uWideOf:{value:n.map(e=>this.wide(e))}};this.far=this.batch(s,rf,new q({uniforms:c,vertexShader:hf,fragmentShader:gf,side:2,alphaToCoverage:!0}),new q({uniforms:c,vertexShader:hf,fragmentShader:_f,defines:{DEPTH:1},side:2,colorWrite:!1})),this.ready=!0,this.at.x=1e9}wide(e){return e.ratio*1.25+.06}photograph(e){let t=[],n=e.getRenderTarget(),r=e.getClearColor(new U),i=e.getClearAlpha(),a=e.info.autoReset;e.setClearColor(0,0);let o=new uo;o.near=-6,o.far=6;let s=new Jn;for(let n of[0,1]){let r=new ln(1792,tf*Zd.length,{samples:4,generateMipmaps:!0,minFilter:y,magFilter:_,anisotropy:4});r.texture.generateMipmaps=!1,e.setRenderTarget(r),e.clear(),r.scissorTest=!0,this.kinds.forEach((t,i)=>{let a=new q({uniforms:{...Z,uGrow:{value:1.1},uWhat:{value:n}},vertexShader:pf,fragmentShader:mf,side:2}),c=new K(t.geo,a);c.frustumCulled=!1,s.children=[c];let l=this.wide(t)/2;o.left=-l,o.right=l,o.bottom=-.02,o.top=1.04,o.updateProjectionMatrix();for(let t=0;t<$d;t++){let n=t/$d*Math.PI*2;o.position.set(Math.sin(n),0,Math.cos(n)),o.up.set(0,1,0),o.lookAt(0,0,0),o.updateMatrixWorld(!0),r.viewport.set(t*ef,i*tf,ef,tf),r.scissor.set(t*ef,i*tf,ef,tf),t===7&&i===this.kinds.length-1&&(r.texture.generateMipmaps=!0),e.setRenderTarget(r),e.render(s,o)}s.children=[],a.dispose()}),t.push(r.texture)}return e.setRenderTarget(n),e.setClearColor(r,i),e.info.autoReset=a,t}update(e,t,n,r){if(e&&!this.asked&&this.start(r).catch(e=>console.warn(`trees stay simple:`,e)),!this.ready){Kd.uNear.value.set(0,0,0);return}let i=[...this.near,...this.mid,this.far];if(!e){this.under.mesh.visible=!1;for(let e of i)e.mesh.visible=!1;Kd.uNear.value.set(0,0,0),this.at.x=1e9;return}let a=performance.now();if(Math.hypot(t.x-this.at.x,t.z-this.at.z)<2&&a-this.last<1500){for(let e of i)e.mesh.visible=e.n>0;this.under.mesh.visible=!0;return}this.last=a;let o=0,s=[...n()];for(let e of s)o+=e.n;if(o===this.count&&Math.hypot(t.x-this.at.x,t.z-this.at.z)<2)return;this.count=o,this.at.copy(t);let c=this.lite?260:nf,l=(e,t,n)=>{let r=Math.sin(Math.fround(e*12.9898+t*78.233+n*37.719))*43758.5453;return r-Math.floor(r)},u=[];for(let{cx:e,cz:n,t:r,n:i}of s)for(let a=0;a<i;a++){let i=r[a*4],o=r[a*4+2],s=e+i/16,d=n+o/16,f=Math.hypot(s-t.x,d-t.z);if(f<c){let e=r[a*4+1],t=r[a*4+3];u.push([f,s,e/16,d,Math.abs(t)/10,t<0?.998:Math.min(.995,l(i*.01,e*.01,o*.01))])}}u.sort((e,t)=>e[0]-t[0]),this.under.clear();for(let e of i)e.n=0;let d=(e,t)=>u.length>e?Math.min(t,u[e][0]):t,f=Math.max(5,d(this.lite?4:12,this.lite?8:17)),p=Math.max(f+6,d(this.lite?30:60,this.lite?26:46)),m=u.length>rf?u[rf][0]:c;this.bands[0].set(-2,-1,f,f+1.5),this.bands[1].set(f-1.5,f,p,p+2),this.bands[2].set(p-2,p,1e4,1e5),Kd.uNear.value.set(t.x,t.z,m);for(let[e,t,n,r,i,a]of u){if(e>m)break;let o=vf(a,i),s=this.kinds[o],c=o===2||o===6?1:Math.min(1.5,Math.max(.5,Math.min((1.9+.38*i)*(.85+.3*a),1.24*i)/(s.ratio*i))),l=e=>{e.n>=e.max||(e.spot.setXYZW(e.n,t,n,r,a*40),e.dim.setXYZW(e.n,i,c,a*91.7%1,o),e.n++)};if(e<110&&i>1.6){let e=s.ratio*i*c*(o===6?.75:.56);this.under.add(t,n+.05,r,0,e,e,o===6?.6:.52,0)}e<f+4&&l(this.near[o]),e<p+5&&l(this.mid[o]),e>p-5&&l(this.far)}this.under.done();for(let e of i){e.mesh.geometry.instanceCount=e.n,e.mesh.visible=e.n>0;for(let t of[e.spot,e.dim])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}}},Sf=!1;async function Cf(e,t){if(!Sf){Sf=!0;try{let n=()=>{let n=new un(new Uint8Array(t*t*4*12),t,t,12);return n.wrapS=n.wrapT=d,n.minFilter=y,n.magFilter=_,n.generateMipmaps=!0,n.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),n},r=n(),i=n(),a=document.createElement(`canvas`);a.width=a.height=t;let o=a.getContext(`2d`,{willReadFrequently:!0});for(let[e,n]of[[`c`,r],[`n`,i]])await Promise.all(Array.from({length:12},async(r,i)=>{let a=await fetch(u(`/city/nature/${e}${i}.webp`));if(!a.ok)throw Error(`sheet `+e+i);let s=await createImageBitmap(await a.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`});o.drawImage(s,0,0,t,t),n.image.data.set(o.getImageData(0,0,t,t).data,i*t*t*4),s.close()}));r.needsUpdate=i.needsUpdate=!0,Z.uSurfC.value?.dispose(),Z.uSurfN.value?.dispose(),Z.uSurfC.value=r,Z.uSurfN.value=i;let s=performance.now(),c=()=>{let e=Math.min(1,(performance.now()-s)/800);Z.uSurfOn.value=e,e<1&&requestAnimationFrame(c)};c()}catch(e){console.warn(`surfaces stay plain:`,e)}}}var wf=[[`land`,`#cdc5b3`],[`park`,`#a3b57c`],[`wood`,`#869b68`],[`grass`,`#adbb85`],[`pitch`,`#93b070`],[`cemetery`,`#a9b68c`],[`golf`,`#a6ba7d`],[`beach`,`#e6d8b4`],[`wetland`,`#a5ad84`],[`rock`,`#b3ada2`],[`residential`,`#c9c4ae`],[`commercial`,`#d4cabb`],[`industrial`,`#c9c3b8`],[`campus`,`#d2cfb4`],[`railyard`,`#b8b0a3`],[`construction`,`#cdb997`],[`parking`,`#b9b4aa`],[`plaza`,`#d9cbb3`],[`aerodrome`,`#b9bd96`],[`apron`,`#bdb9b0`],[`pier`,`#b39f84`],[`seawall`,`#a1988a`],[`track`,`#b56a50`],[`playground`,`#cdb58b`],[`scrub`,`#9ba878`],[`reserve`,`#9fb07c`],[`pool`,`#6fb7c4`],[`sidewalk`,`#c3bbac`],[`footpath`,`#d6cbb4`],[`service`,`#a19b90`],[`street`,`#86837f`],[`avenue`,n.roads?.lanes===!1?`#86837f`:`#7a7774`],[`highway`,`#6f6d6b`],[`runway`,`#6e6f72`],[`taxiway`,`#8a8987`],[`rail`,`#8d8274`],[`breakwater`,`#9c948a`],[`water`,`#4f7f8e`],[`deckside`,`#b2aca2`],[`busway`,`#a0685a`],[`concourse`,`#c8c0b0`]],Tf=wf.map(([,e])=>{let t=new U(e);return new V(t.r,t.g,t.b)});Object.fromEntries(wf.map(([e],t)=>[e,t]));var Ef=Hu+`
attribute vec4 pos4; attribute vec4 attr; varying vec3 vW; varying float vAlong; varying float vMat; varying float vW8; varying float vInfo; varying float vAcross; varying vec2 vL;
void main(){ vec4 A=floor(attr*255.+.5); vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; vMat=A.x; vAcross=A.y/127.5-1.; vW8=A.z*.25; vInfo=A.w; vAlong=pos4.w*8191.75; gl_Position=projectionMatrix*viewMatrix*w; }`,Df=Vu+`
varying vec3 vW; varying float vAlong; varying float vMat; varying float vW8; varying float vInfo; varying float vAcross; varying vec2 vL;
uniform sampler2D uGlow; uniform vec4 uGlowBox; uniform float uGlowOn; uniform vec3 uPal[41]; uniform float uMode; uniform vec2 uFarO; uniform float uMaskLo;
${Pd}

float band(float x,float c,float w,float aa){return 1.-smoothstep(w,w+aa,abs(x-c));}

vec4 pebbles(vec2 p){ vec2 c=floor(p), f=fract(p); float a=9., b=9.; vec2 w=c; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=vec2(float(i),float(j)), h=vec2(h21(c+o),h21(c+o+41.)), d=o+.15+.7*h-f; float e=dot(d,d); if(e<a){ b=a; a=e; w=c+o; } else b=min(b,e); } return vec4(smoothstep(.02,.22,sqrt(b)-sqrt(a)),h21(w+7.),h21(w+19.),a); }
void main(){
  int m=int(vMat+.5);
  
  REFLCLIP
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  float px=max(length(dFdx(vW)),length(dFdy(vW)));
  vec3 alb=uPal[m]; vec3 N=terrainN(vW.xz,2.1); float rough=noise(vW.xz*.011)*.6+noise(vW.xz*.0017)*.4; vec3 emit=vec3(0.); float road=0., kerb=0.;
  bool veg=(m>=1&&m<=6)||m==8||m==18||m==24||m==25;
  if(m==21||m==38||m==20&&abs(normalize(cross(dFdx(vW),dFdy(vW))).y)<.4){ N=normalize(cross(dFdx(vW),dFdy(vW))); if(m==21) alb*=.82+.18*step(.12,fract(vW.y*.8)); }
  if(veg||m==10||m==13){
    float g=veg?1.:.35; float s=noise(vW.xz*.05);
    vec3 dorm=mix(vec3(.47,.45,.29),vec3(.40,.41,.27),s); alb=mix(alb,dorm,(1.-uGrass)*.5*g);
    if(m==2||m==24||m==25) alb=mix(alb,mix(vec3(.44,.25,.09),vec3(.50,.36,.12),s),uAutumn*uLeaf*.4);
    alb*=.86+.26*rough; if(m==4&&px<2.) alb*=.97+.06*step(.5,fract(dot(vW.xz,vec2(.7,.7))*.1));
  } else if(m==0||m==11||m==12||m==15||m==16) alb*=.93+.13*rough;
  if(m==20){ alb*=.9+.14*step(.5,fract(vW.x*.35+vW.z*.2))*smoothstep(1.5,.2,px); }
  if(m==7) alb*=.95+.1*rough;
  if(m>=28&&m<=34||m==39){
    road=1.; float ax=abs(vAcross), hw=vW8*.5, d=vAcross*hw, aa=px*.9; float n=floor(mod(vInfo,8.)+.5), one=step(15.5,mod(vInfo,32.));
    alb*=.94+.1*noise(vW.xz*.021);
    if(m>=30&&m<=32){
      float vis=smoothstep(1.3,.25,px), dash=step(.6,fract(vAlong/12.)); vec3 wl=vec3(.93,.91,.86), yl=${n.roads?.centre===`white`?`wl`:`vec3(.86,.66,.2)`};${n.roads?.lanes===!1?` if(m==30&&mod(vInfo,64.)<31.5) vis=0.;`:``}
      float lw=(hw*2.-(m==32?2.4:m==31?1.6:2.))/max(n,1.);
      if(n>1.5){ for(float k=1.;k<n;k++){ float c=-lw*n*.5+lw*k; bool ctr=one<.5&&abs(k-floor(n*.5))<.1; if(ctr) alb=mix(alb,yl,${n.roads?.centre===`white`?`band(d,c,.06,aa)`:`(band(d,c-.16,.05,aa)+band(d,c+.16,.05,aa))`}*.8*vis*step(30.5,float(m)+.6)); else alb=mix(alb,wl,band(d,c,.07,aa)*dash*.75*vis); } }
      
      if(m>=31${n.roads?.edge?`||mod(vInfo,64.)>31.5`:``}) alb=mix(alb,${n.roads?.edge?`mix(wl,vec3(.80,.60,.27),step(distance(vW.xz,vec2(${n.roads.edge[0].toFixed(1)},${(-n.roads.edge[1]).toFixed(1)})),${n.roads.edge[2].toFixed(1)}))`:`wl`},band(abs(d),hw-.42,.055,aa)*${n.roads?.edge?`.72`:`.5`}*vis);
    } else if(m==33){ float c=band(d,0.,.45,aa)*step(.45,fract(vAlong/60.)); alb=mix(alb,vec3(.95),max(c,band(abs(d),hw-1.2,.4,aa))*.8*smoothstep(6.,1.,px)); float el=step(.93,fract(vAlong/60.))*step(.96,ax); emit+=vec3(1.,.95,.7)*el*uLamps*6.; }
    else if(m==34){ alb=mix(alb,vec3(.8,.62,.15),band(d,0.,.18,aa)*.8*smoothstep(2.5,.5,px)); float el=step(.9,fract(vAlong/30.))*step(.93,ax); emit+=vec3(.15,.35,1.)*el*uLamps*3.; }
    
    if(m>=30&&m<=32&&(d<0.?mod(vInfo,128.)>63.5:vInfo>127.5)){ float kb=smoothstep(hw-.24,hw-.20,abs(d))*smoothstep(.6,.12,px); kerb=kb; alb=mix(alb,mod(vInfo,16.)>7.5?mix(vec3(.07),vec3(.80,.79,.75),step(.5,fract(vAlong/1.5))):vec3(.56,.55,.52),kb); }
    if(m==39) alb=mix(vec3(.52,.36,.31),vec3(.45),.35);
  }
  if(m==35){ road=.3; float vis=smoothstep(1.4,.3,px); float tie=step(.55,fract(vAlong/1.6)); float ra=band(abs(vAcross*1.5),.72,.06,px*.6); alb=mix(mix(alb,vec3(.50,.46,.40),.5),mix(vec3(.52,.47,.41)*(.75+.35*tie),vec3(.40,.38,.37),ra),vis); }
  
  if(uPhotoOn>.5&&m<=29&&m!=20&&m!=21&&m!=26&&m!=17) alb=photoAt(vW.xz); if(m==17) alb=vec3(.54,.52,.48)*(.92+.12*noise(vW.xz*.3));
  
  float occl=1.; vec2 gx=dFdx(vW.xz), gy=dFdy(vW.xz);
  if(px<.5&&m!=20&&m!=26){ vec3 sr=vec3(1.), sn3=vec3(0.,0.,.5); float sk=smoothstep(.30,.06,px)*uSurfOn; float k=smoothstep(.5,.07,px), fine=smoothstep(.035,.008,px); vec2 q=vW.xz; float n1=noise(q*.11), n2=noise(q.yx*.47+.3), n3=noise(q*1.9+.7), n4=noise(q.yx*5.3); vec2 bump=vec2(noise(q*1.3)-.5,noise(q.yx*1.3+.5)-.5);
    if(m<=29&&uPhotoOn>.5){
      vec3 p=photoAt(q,1.5); float l=dot(p,vec3(.3,.59,.11)), warm=(p.r-p.b)/max(l,.05), gr=(p.g-(p.r+p.b)*.5)/max(l,.05)+((n3-.5)*.07+(n4-.5)*.07)*k, green=smoothstep(.02,.11,gr), hard=(1.-smoothstep(.10,.30,warm+(n2-.5)*.10+((n3-.5)*.16+(n4-.5)*.14)*k))*(1.-green)*smoothstep(.10,.20,l);
      if(m==27||m==29||m==16||m==17) hard=max(hard,.85);
      
      if(uSurfOn>.01&&m!=17){ 
        vec3 c1,n_1,c2,n_2; float g0=smoothstep(.36,.62,n2+(n1-.5)*.4); surf(1.,q,gx,gy,c1,n_1); surf(hard>.5?(m==27?6.:n1>.56?5.:2.):green>.5?4.:3.,q,gx,gy,c2,n_2); float w=max(max(smoothstep(.35,.65,hard),smoothstep(.35,.65,green)),g0*.85); float t=smoothstep(-.18,.18,(w-.5)*1.5+(n_2.z-n_1.z)*.45*(1.-abs(w*2.-1.))); sr=mix(c1,c2,t); sn3=mix(n_1,n_2,t);
        float lm=min(l,.46)/max(l,.02); vec3 soil_=mix(vec3(.40,.30,.205),vec3(.50,.40,.29),n1), dry=mix(vec3(.43,.37,.24),vec3(.50,.45,.32),n3), con_=mix(vec3(.44,.43,.40),vec3(.53,.51,.475),n1), grn=mix(vec3(.20,.235,.10),vec3(.30,.32,.155),n3); vec3 b2=hard>.5?con_:green>.5?grn:dry; vec3 mt=mix(soil_,b2,t); float ml=dot(mt,vec3(.3,.59,.11)); mt*=clamp(mix(1.,l*lm/ml,.55),.62,1.25); mt=mix(mt,p*lm,.28)*sr; alb=mix(alb*lm,mt,k*uSurfOn); occl=mix(1.,.62+.5*sn3.z,sk); }
      vec4 pb=pebbles(q*7.), gv=pebbles(q*23.+3.); vec3 soil=mix(vec3(.37,.27,.18),vec3(.52,.41,.29),n1*.5+n3*.5); soil=mix(soil,vec3(.50,.45,.38)*(.65+.6*pb.y),pb.x*step(.60,pb.z)*fine); soil*=mix(1.,.80+.36*gv.y*gv.x+.06,fine); soil=mix(soil,vec3(.45,.39,.24),smoothstep(.45,.68,n2)*.55);
      vec3 turf=mix(vec3(.17,.21,.085),vec3(.30,.31,.15),n3)*(.8+.4*n4); vec3 con=mix(vec3(.47,.46,.43),vec3(.58,.56,.52),n1)*(.90+.14*n3)*(1.-.10*smoothstep(.52,.70,n2)); con*=mix(1.,.93+.14*gv.y,fine); float ck=abs(noise(q*.35+noise(q*1.1)*.06)-.5); con*=1.-.35*smoothstep(.006,.001,ck)*fine;
      vec3 mt=mix(mix(soil,turf,green),con,hard); mt*=clamp(mix(1.,l/mix(.30,.50,hard),.62),.5,1.4); alb=mix(alb,mix(mt,alb,.22),k*(1.-uSurfOn)); bump*=mix(1.,.25,hard);
      if(m==17){ vec2 fq=mat2(.80,-.60,.60,.80)*q; vec4 fs=pebbles(fq*vec2(1.05,1.75)); float jt=smoothstep(.03,.12,fs.x); vec3 fl=mix(vec3(.50,.495,.48),vec3(.65,.64,.615),fs.y); fl=mix(fl,fl*vec3(1.03,.98,.91),step(.7,fs.z)); fl*=(.90+.16*n1)*(.94+.10*n4); alb=mix(alb,vec3(.56,.54,.50)*(.9+.16*n1),smoothstep(.5,.3,px)); alb=mix(alb,mix(vec3(.36,.345,.32),fl,jt),smoothstep(.22,.05,px)); bump*=.2; if(uSurfOn>.01){ surf(5.,q,gx,gy,sr,sn3); alb*=mix(vec3(1.),sr,sk*.8); } }
      if(m==27){ vec2 sl=abs(fract(vec2(vAlong/1.2,vAcross*vW8*.5/1.2))-.5); alb*=1.-.28*smoothstep(.485,.497,max(sl.x,sl.y))*fine; float kb=smoothstep(.965,.98,abs(vAcross)); alb=mix(alb,vec3(.60,.59,.56),kb*k*.7); }
    } else if(m>=30&&m<=34||m==28||m==29){ vec3 was=alb; if(uSurfOn>.01) surf(0.,q,gx,gy,sr,sn3);  { float worn=smoothstep(.56,.66,n1), lo=dot(sr,vec3(.33)), dip=(1.-worn)*smoothstep(.80,.55,lo); sr=mix(sr,vec3(.86),dip); sn3=mix(sn3,vec3(0.,0.,.5),dip); } sr=mix(vec3(1.),sqrt(sr),sk);
      vec4 gv=pebbles(q*31.); float ax=abs(vAcross), ck=abs(noise(q*.27+noise(q*.9)*.10)-.5), old=smoothstep(.52,.60,noise(floor(vec2(vAlong/9.,vAcross*1.5))*.37)); alb=mix(alb,vec3(.226,.230,.236)*(1.-.18*old),k*.75); alb*=1.+k*((n1-.5)*.22+(n3-.5)*.14); alb*=mix(1.,.78+.40*gv.y*gv.x+.10,fine*.9*(1.-uSurfOn)); alb*=sr; occl=mix(1.,.75+.35*sn3.z,sk); alb*=1.-.36*smoothstep(.0035,.001,ck)*smoothstep(.60,.68,n1)*fine;
      float tr=abs(abs(vAcross*vW8*.5)-1.55); alb*=1.+.07*smoothstep(.45,.1,abs(tr-.75))*k; alb=mix(alb,mix(vec3(.40,.31,.22),vec3(.50,.43,.33),n3),smoothstep(.86,1.,ax+(n2-.5)*.22)*.8*k*(vAcross<0.?step(mod(vInfo,128.),63.5):step(vInfo,127.5))); alb=mix(alb,was*(.85+.2*n3),max(kerb,smoothstep(.42,.6,dot(was,vec3(.33)))*.7)); bump*=.25;
    }
    N=normalize(N+vec3(bump.x,0.,bump.y)*.55*k*(1.-.6*uSurfOn)+vec3(sn3.x,0.,-sn3.y)*.95*sk); }
   if(m<=29&&cameraPosition.y-vW.y<30.&&distance(cameraPosition,vW)<3000.){ float la=dot(alb,vec3(.3,.59,.11)); alb=mix(alb,mix(vec3(.16,.125,.080),vec3(.105,.125,.055),smoothstep(-.1,.12,(alb.g-alb.r)/max(la,.02)))*(.8+2.*la),smoothstep(.17,.05,la)*.88); }
  
  float plow=road>.5?mix(.55,.12,smoothstep(28.5,31.5,float(m))):1.; float sn=uSnow*plow*smoothstep(.2,.75,N.y)*(.72+.28*smoothstep(.2,.7,rough)); if(m==26||m==37) sn*=.15;
  alb=mix(alb,vec3(.86,.88,.92),clamp(sn,0.,1.)); alb*=1.-.34*uWet*(1.-sn)*(road>.5||!veg?1.:.45);
  vec3 c=lit(alb,N,vW,occl);
  if(uWet>.02&&!veg&&sn<.5){ vec3 V=normalize(cameraPosition-vW); vec3 R=reflect(-V,normalize(N+vec3(noise(vW.xz*.09)-.5,0.,noise(vW.zx*.09+.4)-.5)*.05)); float fr=.03+.6*pow(1.-max(V.y,0.),5.); c+=sky(R)*fr*uWet*(road>.5?1.:.35); }
  
  if(road>.5&&m!=33&&m!=34&&uLamps>.01){
    float sp=m==32?46.:m==31?36.:44.; float a=fract(vAlong/sp)-.5; float sd=m==32?vAcross*.4:vAcross*vW8*.5; float q=exp(-(a*a*sp*sp+sd*sd)/(m==32?260.:120.));
    
    if(uGlowOn>.5){ vec2 gu=(vW.xz-uGlowBox.xy)/uGlowBox.zw; q=.26+.95*(gu.x>0.&&gu.y>0.&&gu.x<1.&&gu.y<1.?texture(uGlow,gu).r:0.); }
    
    float far=smoothstep(1.,6.,px), lum=mix(q,.24,far)*mix(.34,1.,smoothstep(.04,.5,px)), k=m==28?0.:m==29?.13:m==30?.56:m==31?.98:m==39?.6:1.;
    vec3 lc=m==32?vec3(1.,.70,.40):mix(vec3(1.,.62,.30),vec3(1.,.83,.60),smoothstep(.35,.65,noise(vW.xz*.0006+.37)));
    if(uGlowOn>.5&&m==30) k=.9;
    emit+=lc*lum*k*uLamps*.8*(alb+.12);
  } else if(uLamps>.01&&(m==27||m==16||m==17||m==19||m==20||m==11)) emit+=vec3(1.,.75,.5)*alb*uLamps*(m==17?.12:m==19?.22:m==27?.09:.045);
  
  if(uTrafficOn>.5&&(uSolid.z<=0.||max(abs(vW.x-uSolid.x),abs(vW.z-uSolid.y))>uSolid.z)&&m>=30&&m<=32){
    float n=max(1.,floor(mod(vInfo,8.)+.5)), one=step(15.5,mod(vInfo,32.)), hw=vW8*.5, lw=(hw*2.-(m==32?2.4:m==31?1.6:2.))/n, d=vAcross*hw+lw*n*.5, ln=floor(d/lw);
    if(ln>=0.&&ln<n){
      float dir=one>.5?1.:(ln>=n*.5?${n.roads?.drive===`left`?`-1.:1.`:`1.:-1.`}); float spd=(m==32?24.:m==31?10.:7.5)*(.9+.2*h11(ln+3.)); float gap=m==32?42.:m==31?38.:74.;
      float s=dir*vAlong-uTime*spd; float cell=floor(s/gap); float r=h21(vec2(cell+ln*17.,floor(vInfo)+7.)); float den=uTraffic*(m==32?.95:m==31?.7:.42);
      if(r<den){
        float o=fract(s/gap)*gap-gap*.5+(h11(cell*3.7+ln)-.5)*gap*.4, x=d-(ln+.5)*lw, big=step(.93,h11(cell+9.)); float L=2.2+big*2.4, W=.92+big*.25;
        float vis=smoothstep(2.6,.9,px); float body=(1.-smoothstep(L-.1,L+px*.6,abs(o)))*(1.-smoothstep(W-.1,W+px*.6,abs(x)));
        float sh=(1.-smoothstep(L,L+.6+px,abs(o+.3)))*(1.-smoothstep(W,W+.6+px,abs(x-.3))); c*=1.-sh*.4*vis;
        vec3 cc=h11(cell*7.3)<.24?vec3(.82):h11(cell*5.1)<.35?vec3(.12,.13,.15):h11(cell*2.9)<.4?vec3(.42,.44,.47):mix(vec3(.36,.07,.06),vec3(.10,.17,.32),step(.5,h11(cell*1.7)));
        float cab=(1.-smoothstep(1.1,1.2,abs(o+.2)))*(1.-smoothstep(.7,.8,abs(x))); cc=mix(cc,vec3(.05,.06,.08),cab*.55); c=mix(c,lit(cc,vec3(0.,1.,0.),vW,1.),body*vis);
        
        float hl=exp(-pow(max(0.,o-L)/7.,2.)-x*x*.5)*step(L-.3,o); float tl=exp(-pow((o+L)/1.1,2.)-x*x*.9); float gl=max(uLamps,uWet*.35); float k=mix(1.,2.1,smoothstep(1.,5.,px));
        emit+=(vec3(1.,.92,.76)*hl*.8+vec3(1.,.06,.03)*tl*.9)*gl*k;
      }
    }
  }
  c+=emit;
  if(uXray>.01){ float g=max(0.,1.-abs(fract(vW.x/200.)-.5)*200./max(px*1.2,.6))*0.; c=mix(c,c*.32+vec3(.012,.018,.026),uXray); }
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);
}`;function Of(e){let t=e.startsWith(`far`),n=e===`overlay`||e===`faroverlay`,r=new q({uniforms:{...Z,uPal:{value:Tf},uMode:{value:t?2:0},uMaskLo:{value:0},uFarO:{value:new B},...Fd()},vertexShader:Ef,fragmentShader:Df,side:e===`structure`||e===`base`||e===`far`?2:0});return n?(r.depthWrite=!1,r.polygonOffset=!0,r.polygonOffsetFactor=-1.5,r.polygonOffsetUnits=-6):e===`structure`?(r.polygonOffset=!0,r.polygonOffsetFactor=-1,r.polygonOffsetUnits=-1600):(r.polygonOffset=!0,r.polygonOffsetFactor=1,r.polygonOffsetUnits=4),r}var kf=Hu+`
attribute vec4 pos4; attribute vec4 attr; attribute vec4 yr4; uniform float uYear; varying vec3 vW; varying vec3 vE; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL;
// yr4 holds the year a building was built, low byte then high; a tile without it reads as zero, which always shows
void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vE=w.xyz-cameraPosition; vP=pos4.xyz*2047.9375; vL=vP.xz; vH=pos4.w*4095.875; vA=floor(attr*255.+.5); gl_Position=projectionMatrix*viewMatrix*w;
  if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }`,Af=Vu+`
varying vec3 vW; varying vec3 vE; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL; uniform float uMode,uMaskLo; uniform sampler2D uRoofs;
${Pd}
/* stones of every size, as in a rubble wall: nearest and second nearest of scattered points */
vec3 rubble(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,id=0.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(float(x),float(y)), c=i+g; float h=h21(c), k=h21(c+17.3); vec2 d=g+vec2(h,k)*.8+.1-f; float q=length(d)-.22*h21(c+5.1); if(q<a){ b=a; a=q; id=h21(c+9.7); } else if(q<b) b=q; } return vec3(a,b-a,id); }
vec3 pick(vec3 a,vec3 b,vec3 c,vec3 d,float r){return r<.25?a:r<.5?b:r<.75?c:d;}
void main(){
  REFLCLIP
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  vec3 N=normalize(cross(dFdx(vE),dFdy(vE))); vec3 V=normalize(cameraPosition-vW); if(dot(N,V)<0.) N=-N;
  int st=int(vA.x+.5); float r=floor(vA.y+.5)/255., H=floor(vA.z+.5); int tint=int(vA.w+.5);  vec3 coat=floor(vA.yzw+.5)/255.; bool told=st>=16; if(told){ r=.37; H=6.; tint=0; } float r2=fract(r*7.31+.13), r3=fract(r*17.7+.41); float px=max(length(dFdx(vE)),length(dFdy(vE)));
  vec3 wall,roof; float fh=3.3, ww=2.6, wf=.46, wfh=.5; float glass=0.;
  if(st==0){ wall=pick(vec3(.72,.69,.60),vec3(.62,.64,.60),vec3(.76,.72,.65),vec3(.50,.55,.57),r); wall=mix(wall,pick(vec3(.62,.47,.36),vec3(.66,.60,.42),vec3(.44,.50,.43),vec3(.80,.79,.75),r2),step(.55,r3)); roof=pick(vec3(.30,.28,.27),vec3(.37,.33,.30),vec3(.34,.35,.36),vec3(.42,.34,.29),r2); fh=2.9; ww=2.9; wf=.3; wfh=.42; }
  else if(st==1){ wall=pick(vec3(.43,.235,.18),vec3(.50,.295,.225),vec3(.39,.225,.18),vec3(.54,.37,.29),r); roof=pick(vec3(.34,.32,.31),vec3(.46,.44,.42),vec3(.28,.27,.27),vec3(.52,.50,.47),r2); fh=3.2; ww=2.3; wf=.38; wfh=.52; }
  else if(st==2){ wall=pick(vec3(.40,.25,.20),vec3(.46,.30,.23),vec3(.52,.36,.28),vec3(.42,.22,.17),r); roof=pick(vec3(.30,.29,.29),vec3(.36,.36,.38),vec3(.41,.38,.35),vec3(.27,.26,.27),r2); fh=3.4; ww=2.2; wf=.42; wfh=.56; }
  else if(st==3){ wall=pick(vec3(.72,.67,.58),vec3(.66,.61,.53),vec3(.76,.72,.65),vec3(.60,.56,.50),r); roof=vec3(.48,.47,.45); fh=3.6; ww=2.4; wf=.42; wfh=.55; }
  else if(st==4){ wall=pick(vec3(.60,.58,.54),vec3(.66,.63,.57),vec3(.54,.53,.51),vec3(.58,.52,.46),r); roof=vec3(.50,.49,.47); fh=3.5; ww=2.2; wf=.62; wfh=.5; }
  else if(st==5){ wall=pick(vec3(.22,.30,.36),vec3(.28,.36,.40),vec3(.18,.24,.30),vec3(.34,.38,.40),r); roof=vec3(.42,.43,.44); fh=3.9; ww=1.6; wf=.88; wfh=.84; glass=1.; }
  else if(st==6){ wall=pick(vec3(.60,.59,.56),vec3(.52,.42,.35),vec3(.66,.64,.60),vec3(.48,.50,.52),r); roof=pick(vec3(.60,.60,.59),vec3(.70,.70,.69),vec3(.50,.50,.50),vec3(.44,.43,.42),r2); fh=4.6; ww=5.5; wf=.4; wfh=.28; }
  else if(st==7){ wall=pick(vec3(.70,.66,.58),vec3(.55,.31,.24),vec3(.64,.62,.58),vec3(.73,.70,.64),r); roof=pick(vec3(.40,.39,.38),vec3(.38,.46,.42),vec3(.45,.43,.41),vec3(.32,.33,.35),r2); fh=3.9; ww=3.; wf=.4; wfh=.56; }
  else if(st==8){ wall=vec3(.62,.60,.57); roof=vec3(.60,.585,.56); wf=0.; }
  else if(st==10){ wall=pick(vec3(.60,.50,.39),vec3(.66,.57,.45),vec3(.54,.45,.36),vec3(.70,.63,.52),r); roof=vec3(.60,.42,.32); fh=2.9; ww=3.6; wf=.24; wfh=.38; }
  else if(st==11){ wall=pick(vec3(.86,.84,.79),vec3(.84,.78,.66),vec3(.80,.70,.55),vec3(.88,.87,.85),r2); roof=vec3(.60,.42,.32); fh=3.1; ww=3.5; wf=.36; wfh=.42; }
  else if(st==12){ wall=pick(vec3(.52,.52,.50),vec3(.60,.56,.50),vec3(.46,.40,.35),vec3(.66,.66,.64),r); roof=vec3(.60,.42,.32); fh=3.; ww=4.; wf=0.; wfh=.3; }
  else if(st==13){ wall=pick(vec3(.70,.71,.70),vec3(.62,.66,.68),vec3(.76,.73,.66),vec3(.58,.60,.58),r); roof=vec3(.60,.42,.32); fh=4.5; ww=9.; wf=0.; wfh=.3; }
  else if(st==14){ wall=pick(vec3(.84,.82,.77),vec3(.78,.74,.67),vec3(.87,.86,.83),vec3(.72,.66,.57),r2); roof=vec3(.60,.42,.32); fh=3.4; ww=3.2; wf=.5; wfh=.46; }
  else if(st==15){ wall=pick(vec3(.80,.70,.54),vec3(.84,.76,.61),vec3(.77,.67,.52),vec3(.86,.81,.70),r); roof=pick(vec3(.56,.27,.17),vec3(.60,.31,.20),vec3(.52,.25,.16),vec3(.58,.33,.23),r3); fh=5.4; ww=3.6; wf=.15; wfh=.5; }
  else { wall=pick(vec3(.56,.55,.53),vec3(.64,.60,.55),vec3(.40,.38,.37),vec3(.58,.40,.31),r); roof=vec3(.52,.51,.49); fh=3.4; ww=2.1; wf=.6; wfh=.62; glass=.35; }
  if(tint==2){ wall=vec3(.13,.21,.30); fh=3.8; ww=1.5; wf=.97; wfh=.9; glass=1.; }
  if(tint==20&&st>=10) roof=pick(vec3(.60,.30,.19),vec3(.66,.36,.23),vec3(.54,.27,.18),vec3(.68,.42,.29),r3);
  else if(tint==20){ wall=pick(vec3(.83,.80,.72),vec3(.78,.71,.58),vec3(.86,.84,.79),vec3(.72,.63,.49),r2); roof=pick(vec3(.60,.30,.19),vec3(.66,.36,.23),vec3(.54,.27,.18),vec3(.68,.42,.29),r3); fh=3.1; ww=3.; wf=.3; wfh=.4; }
  if(tint>=40){ vec3 rc=texelFetch(uRoofs,ivec2(tint-40,0),0).rgb; if(st==3||st==0||st==1||st==6||st==4) wall=pick(vec3(.83,.80,.72),vec3(.78,.72,.60),vec3(.86,.84,.79),vec3(.74,.67,.54),r2); roof=uPhotoOn>.5?lift(rc):rc; if(st<10) fh=3.1; }
  if(tint>=23&&tint<=29){ wall=vec3(.9); wf=0.; } 
  if(tint==21&&st>=10) roof=vec3(.66,.64,.60);
  else if(tint==21){ wall=pick(vec3(.84,.82,.76),vec3(.80,.75,.66),vec3(.87,.86,.83),vec3(.76,.70,.60),r2); roof=vec3(.66,.64,.60); fh=3.1; ww=3.; wf=.36; wfh=.42; }
  if(tint>=30&&tint<=33){ wf=0.; wall=tint==31?vec3(.05,.07,.12):tint==32?vec3(.80,.81,.82):wall; roof=tint==31?vec3(.05,.08,.15):tint==32?vec3(.84,.85,.86):wall*1.04; }
  if(tint==9){ wall=vec3(.84,.84,.82); roof=vec3(.80,.80,.78); }
  vec3 sr=vec3(1.), sn3=vec3(0.,0.,.5); vec2 px3=vec2(0.); float sk=smoothstep(.22,.03,px)*uSurfOn; vec3 dPx=dFdx(vP), dPy=dFdy(vP); float dHx=dFdx(vH), dHy=dFdy(vH);
  wall=mix(vec3(dot(wall,vec3(.333))),wall,.92); wall*=.92+.18*r3; if(told){ wall=pow(coat,vec3(1.12)); roof=wall; wf=0.; }
  float up=N.y, spec=0.; vec3 alb; vec3 emit=vec3(0.); float ao=1.;
  if(up>.32){ if(tint>=40||st==15&&tint<30||tint==20||tint==21){ 
      alb=roof*(.94+.12*r3); float tile=step(roof.g*1.2,roof.r), qa=40.74367, ta=up>.9995?0.:floor(atan(N.x,N.z)*qa+.5)/qa; vec2 dn=vec2(sin(ta),cos(ta)), al=vec2(dn.y,-dn.x); float s=dot(vP.xz,dn)/max(up,.3), q=dot(vP.xz,al), big=noise(vP.xz*.35+r*40.), mid=noise(vP.xz*1.3+r*9.);
      if(tile>.5&&sk>.01){ surf(10.,vec2(q,s),vec2(dot(dPx.xz,al),dot(dPx.xz,dn)/max(up,.3)),vec2(dot(dPy.xz,al),dot(dPy.xz,dn)/max(up,.3)),sr,sn3); vec3 A3=vec3(al.x,0.,al.y), D3=normalize(vec3(dn.x*up,-sqrt(max(0.,1.-up*up)),dn.y*up)); N=normalize(N+(A3*sn3.x-D3*sn3.y)*.9*sk); }
      if(tile>.5){ float cr=s/.36, cl=q/.24, k=smoothstep(.16,.05,px)*(1.-sk), k2=smoothstep(.5,.15,px); vec2 id=vec2(floor(cl),floor(cr)); alb*=mix(1.,.80+.36*h21(id*1.13+r*7.),k2*.7); alb=mix(alb,alb*vec3(1.10,.94,.84),h21(id+3.7)*.6*k2); float arc=sin(fract(cl)*3.14159); alb*=mix(1.,.66+.48*arc,k); alb*=1.-.42*k*smoothstep(.80,.98,fract(cr)); alb*=.90+.20*big; alb=mix(alb,alb*vec3(.80,.80,.76),smoothstep(.62,.9,mid)*.5); alb*=mix(vec3(1.),sqrt(sr)*1.04,sk); }
      else if(st==12||st==13){ float k=smoothstep(.22,.06,px); alb*=1.-.20*k*smoothstep(.30,.5,abs(fract(q/.28)-.5)); alb*=.94+.12*big; alb=mix(alb,vec3(.42,.25,.15),.35*smoothstep(.72,.95,mid)*float(st==12)); }
      else { alb*=.90+.16*big; alb*=.96+.08*mid; float k=smoothstep(.05,.015,px); alb*=1.+k*(h21(floor(vP.xz*60.))-.5)*.10; float sm=noise(vP.xz*.16+r*77.); alb=mix(alb,alb*.80,smoothstep(.58,.80,sm)*.6); } }
    else if(uPhotoOn>.5&&st!=15&&(tint<30||tint>33)) alb=lift(vec3(.52,.49,.45))*(.9+.2*r3)*(.92+.14*noise(vP.xz*.35)); else { alb=roof*(.9+.2*r3); float pitched=1.-smoothstep(.93,.985,up); alb*=.94+.1*noise(vP.xz*.07+r);
    if(pitched>.5&&px<.5) alb*=.93+.09*step(.5,fract(vP.y*3.2));
    if(pitched<.5&&st!=0&&st!=8){ float g=h21(floor(vP.xz/5.)+r*91.); alb=mix(alb,alb*.72,step(.94,g)*smoothstep(3.,.8,px)); } } ao=1.;
  } else {
    
    float qn=st>=10?40.74367:162.97466, th=floor(atan(N.x,-N.z)*qn+.5)/qn; vec2 tq=vec2(cos(th),sin(th)); float u=dot(vP.xz,tq); float v=vH; alb=wall;
    
    if(st==10||st==15&&tint<23){ float bh=st==15?.42:.26, row=floor(v/bh), bu=u/(bh*2.1)+h11(row)*3., k=smoothstep(.34,.08,px); vec2 bl=vec2(floor(bu),row); alb*=mix(1.,.80+.36*h21(bl+r*9.),k); alb=mix(alb,alb*vec3(1.06,.97,.88),h21(bl*1.7)*k); float jt=max(smoothstep(.10,.02,fract(v/bh)),smoothstep(.05,.01,fract(bu))); alb*=1.-.26*jt*smoothstep(.12,.03,px)*(st==15?.6:1.); }
    if(st==12||st==13){ alb*=1.-.16*smoothstep(.25,.05,px)*step(.5,fract(u*(st==13?2.2:4.))); if(st==12) alb=mix(alb,vec3(.42,.24,.14),.45*smoothstep(.45,.75,noise(vec2(u,v)*.04+r))); if(st==13&&v<3.8&&v>0.){ float d=abs(fract(u/11.+r)-.5)*11.; alb=mix(alb,vec3(.30,.36,.42)*(.9+.2*step(.5,fract(v*3.))),smoothstep(1.9,1.8,d)*step(.2,r3)); } }
    if(px<.06){ float k=smoothstep(.06,.01,px); alb*=1.+k*((noise(vec2(u,v)*1.7+r*7.)-.5)*.10+(h21(floor(vec2(u,v)*55.))-.5)*.07); }
    if(st==11&&tint!=33){ alb*=.95+.08*noise(vec2(u,v)*.03+r); if(v<.5&&v>0.) alb*=.80; }
    float win=0., lum=0., id=0.; float top=step(v,H-.5);
    if(wf>.01&&v>0.){
      float fu=u/ww, fv=v/fh; vec2 ce=floor(vec2(fu,fv)); vec2 fr=fract(vec2(fu,fv))-.5; float ax=px/ww, ay=px/fh; float lod=smoothstep(.95,.34,max(ax,ay*.8)), lodF=smoothstep(1.25,.5,ay);
      float wx=smoothstep(wf*.5+ax*.5,wf*.5-ax*.5,abs(fr.x)), wy=smoothstep(wfh*.5+ay*.5,wfh*.5-ay*.5,abs(fr.y-.04)); if(st==5&&r2<.4) wx=1.; if(st==4&&r2>.6) wx=1.;
      
      win=mix(mix(wf*wfh*.92,wy*wf*.96,lodF),wx*wy,lod)*top; id=h21(ce+vec2(r*311.,floor(th*20.)));
      vec3 gl=mix(vec3(.13,.15,.17),vec3(.26,.31,.35),r3); alb=mix(alb,mix(gl,wall*.55,glass*.35),win*(.86));
      if(st==14&&v<3.4){ float g=smoothstep(.46,.44,abs(fract(u/3.2)-.5))*step(.35,v)*step(v,2.9); alb=mix(alb,vec3(.12,.15,.17),g*.85); win=max(win,g); }
      
      if(st>=10&&st!=15&&px<.09){ float k=smoothstep(.09,.03,px), ix=abs(fr.x)*ww, iy=abs(fr.y-.04)*fh, hx=wf*ww*.5, hy=wfh*fh*.5; vec3 fc=r3<.55?vec3(.80,.80,.78):r3<.8?vec3(.28,.20,.14):vec3(.22,.24,.25);
        float inb=step(ix,hx)*step(iy,hy); float frm=max(max(step(hx-.06,ix),step(hy-.06,iy)),step(ix,.03))*inb*top; alb=mix(alb,fc,frm*k*.95); win*=1.-frm*k;
        float sill=step(ix,hx+.09)*step(hy,iy)*step(iy,hy+.08)*step(fr.y,.04)*top; alb=mix(alb,wall*1.12,sill*k);
        if(ce.y<.5&&(st==10||st==11)&&h21(vec2(ce.x,floor(th*20.)+r*77.))<.22){ float dr=step(ix,.56)*step(v,2.2), jamb=dr*max(step(.49,ix),step(2.12,v)), hide=step(ix,hx+.4)*k; vec3 dc=r2<.4?vec3(.36,.21,.12):r2<.7?vec3(.20,.31,.36):vec3(.62,.60,.56); dc*=.86+.14*step(.09,abs(fract(v*1.4)-.5)); alb=mix(mix(alb,wall,hide),mix(dc,fc,jamb),dr*k); win*=1.-hide; } }
      
      if((st==10||st==11)&&r2>.35&&px<.5){ float sh=smoothstep(wf*.5+.10,wf*.5+.095,abs(fr.x))*step(wf*.5+.01,abs(fr.x))*wy*top; vec3 sc=r<.3?vec3(.16,.30,.42):r<.55?vec3(.34,.20,.12):r<.8?vec3(.18,.33,.24):vec3(.50,.36,.22); alb=mix(alb,sc*(.85+.25*step(.5,fract(v*9.))),sh*lod*.9); }
      if(st==15&&px<.6){ float ar=length(vec2(fr.x*ww,(fr.y-.04-wfh*.5)*fh)), hd=smoothstep(wf*ww*.5+.04,wf*ww*.5-.02,ar)*step(wfh*.5,fr.y-.04)*top; alb=mix(alb,gl,hd*.86); float su=smoothstep(wf*.5+.07,wf*.5+.055,abs(fr.x))*step(wf*.5,abs(fr.x))*wy*top; alb=mix(alb,wall*1.12,su*.7*lod); }
      if(st!=5&&px<.45&&lod>.5) alb*=1.-.18*smoothstep(wf*.5+.06,wf*.5,abs(fr.x))*smoothstep(wfh*.5+.02,wfh*.5+.10,-(fr.y-.04)+.02)*(1.-win);
      
      float hr=uHour, home=smoothstep(16.,19.5,hr)*(1.-smoothstep(21.8,25.,hr))+(1.-smoothstep(0.,1.2,hr))*.28+smoothstep(5.2,7.,hr)*(1.-smoothstep(7.5,9.5,hr))*.6, off=smoothstep(6.,8.5,hr)*(1.-smoothstep(17.5,21.5,hr))+.11;
      bool office=H>42.||st==5||st==4||st==7||st==6; float occ=office?off*.56+.06:home*.42+.03; if(st==6) occ*=.35; if(st==3) occ*=.8;
      occ*=mix(.12,1.15,smoothstep(.12,.55,fract(r*29.3))); 
      float fl=h21(vec2(ce.y,r*97.)); float oc=office?occ*(.25+1.15*step(.45,fl)*fl)*(.45+.75*r3):occ*(.5+r3); float on=step(id,oc); float flick=h21(ce+r*13.);
      vec3 lc=office?mix(vec3(1.,.83,.60),vec3(.80,.89,1.),step(.62,h21(vec2(ce.y*.37,r*71.)))*.85):mix(vec3(1.,.58,.26),vec3(1.,.77,.50),flick); if(flick>.965&&!office) lc=vec3(.45,.6,1.);
      float blk=h21(floor(vec2(u/11.,v/(fh*3.)))+r*53.); float Lf=office?step(h21(vec2(ce.y,r*191.)),oc*1.15)*(.3+.6*blk):oc*(.3+1.2*blk*blk);
      float L=mix(mix(oc*(.25+1.3*blk*blk),Lf,lodF),on*(.35+1.1*flick*flick),lod); lum=win*L*uLamps*(tint==2?.4:1.); emit+=lc*lum*(office?.95:1.05);
      float floorLine=smoothstep(.06,.0,abs(fract(fv)-.02))*lod; if(st==4||st==3||st==9) alb*=1.-.1*floorLine;
      
      if((st==1||st==3||st==9||st==5)&&v<4.&&r3>.45) emit+=vec3(1.,.78,.5)*uLamps*.3*smoothstep(.2,1.,v)*(h21(vec2(floor(u/7.),r*31.))>.45?1.:.1)*(1.-smoothstep(1.5,6.,px)*.6);
      spec=win*(.35+glass*.5);
    }
    if(sk>.01&&(told&&st!=19||st==10||st==11||st==14||st==15)){ float l=st==17||st==10?8.:st==18||st==15?9.:7.; surf(l,vec2(u,-v),vec2(dot(dPx.xz,tq),-dHx),vec2(dot(dPy.xz,tq),-dHy),sr,sn3); float glz=1.-win; N=normalize(N+(vec3(tq.x,0.,tq.y)*sn3.x+vec3(0.,1.,0.)*sn3.y)*(l==7.?.75:1.)*sk*glz); if(!told) alb*=mix(vec3(1.),sr,sk*glz*(l==7.?1.:.7)); }
    if(told){ vec2 uv=vec2(u,v); float big=noise(uv*.045), mid=noise(uv*.21+7.), k=smoothstep(.2,.05,px);
      if(st==17){ vec3 q=rubble(uv*vec2(3.2,4.2)); vec3 c=wall*(.62+.75*q.z)*mix(vec3(1.06,.98,.88),vec3(.94,.98,1.04),fract(q.z*7.)); c=mix(wall*1.22,c,smoothstep(.03,.13,q.y)); alb=mix(wall*.96,c,smoothstep(.22,.06,px)); alb=mix(alb,wall*1.02*sr,sk); }
      else if(st==18){ float row=floor(v/.34), bu=u/.6+h11(row)*3.; alb=wall*mix(1.,.84+.3*h21(vec2(floor(bu),row)),k); alb*=1.-.3*k*max(smoothstep(.07,.015,fract(v/.34)),smoothstep(.045,.01,fract(bu))); alb=mix(alb,wall*1.04*sr,sk); }
      else if(st==19) alb=wall*(1.-.15*smoothstep(.25,.05,px)*step(.5,fract(u*4.)));
      else { float run=noise(vec2(u*.55,v*.018+3.)), top_=smoothstep(2.4,.3,v)*step(.0,v), cr=abs(noise(uv*.09+vec2(noise(uv*.4)*.10))-.5), fine=smoothstep(.03,.008,px); alb=wall*(.95+.10*big); alb*=1.-.07*smoothstep(.56,.80,run)*smoothstep(.3,.02,px); alb*=1.-.35*smoothstep(.0035,.0,cr)*smoothstep(.45,.7,big)*smoothstep(.04,.012,px); alb=mix(alb,vec3(.50,.45,.38)*(.85+.3*mid),smoothstep(.66,.70,noise(uv*.13+21.))*top_*.75*step(wall.b,wall.r*.84)); float g0=noise(uv*2.3+noise(uv*.31)*.4), g1=h21(floor(uv*130.)); alb*=1.+fine*((g0-.5)*.10+(g1-.5)*.06); alb=mix(alb,alb*vec3(.86,.85,.82),smoothstep(.55,.85,mid)*.35); alb=mix(alb,alb*vec3(.80,.77,.72),smoothstep(1.1,.0,v)*(.25+.5*mid)*step(-.5,v)); alb*=mix(vec3(1.),sr,sk); } }
    if(up<-.6&&st>=10){  alb=mix(wall,vec3(.80,.78,.74),.35)*(.90+.14*noise(vP.xz*.9))*(1.-.05*noise(vP.xz*6.)); emit*=0.; spec=0.; N=vec3(0.,-1.,0.); }
    if(st==0&&px<.25) alb*=.95+.07*step(.5,fract(v*4.));
    if(st==2&&v<1.4) alb*=.85; if(v>H-.7&&st!=0&&st!=8&&H>6.) alb*=1.1;
    ao=mix(mix(.52,.74,smoothstep(.6,.1,px)),1.,smoothstep(-1.,9.,v)); if(glass>.5) ao=mix(ao,1.,.3);
  }
  if(tint>=23&&tint<=29){ 
     float qn=40.74367, th=floor(atan(N.x,-N.z)*5.09296+.5)/5.09296; if(abs(up)<.4&&tint<28) N=vec3(sin(th),0.,-cos(th)); float u=dot(vP.xz,vec2(cos(th),sin(th))), v=vH; vec2 uv=up>.6?vP.xz:vec2(u,v); emit*=0.; spec=0.; ao=mix(.82,1.,smoothstep(0.,1.6,v));
    float fine=smoothstep(.06,.01,px);
    if(tint==23){ alb=vec3(.93,.93,.92)*(.97+.05*noise(uv*.13)); alb=mix(alb,alb*vec3(.86,.85,.81),smoothstep(.9,.0,v)*(.3+.6*noise(uv*.4))*step(0.,v)); alb*=1.+fine*(h21(floor(uv*70.))-.5)*.05; }
    else if(tint==24){ vec3 q=rubble(uv*vec2(4.4,5.6)), far=vec3(.47,.40,.32); float h=q.z; vec3 c=h<.30?vec3(.66,.57,.44):h<.52?vec3(.52,.42,.31):h<.70?vec3(.36,.29,.23):h<.86?vec3(.27,.25,.24):vec3(.74,.66,.53); c*=.86+.28*noise(uv*2.3+h*9.); c=mix(vec3(.70,.63,.52),c,smoothstep(.03,.12,q.y)); alb=mix(far*(.9+.2*noise(uv*.6)),c,smoothstep(.22,.06,px)); }
    else if(tint==25){ float bh=.36, row=floor(v/bh), bu=u/.62+h11(row)*3.; vec2 id=vec2(floor(bu),row); float k=smoothstep(.2,.05,px); alb=vec3(.78,.70,.56)*(.92+.14*noise(uv*.7)); alb*=mix(1.,.84+.28*h21(id),k); alb=mix(alb,alb*vec3(.80,.72,.62),step(.8,h21(id+3.1))*k*.7); if(up<.6){ float j=max(smoothstep(.07,.015,fract(v/bh)),smoothstep(.045,.01,fract(bu))); alb*=1.-.30*j*k; } alb*=1.+fine*(h21(floor(uv*45.))-.5)*.10; }
    else if(tint==26){ alb=vec3(.045,.05,.055); spec=.25; float k=smoothstep(.08,.02,px); vec2 g=abs(fract(uv/.15)-.5); alb=mix(alb,vec3(.30,.27,.23),k*step(.42,max(g.x,g.y))); emit=vec3(1.,.72,.40)*uLamps*.22; }
    else if(tint==27){ alb=vec3(.42,.23,.11)*(.85+.3*noise(vec2(uv.x*6.,uv.y*.6))); alb*=1.-.45*smoothstep(.08,.02,px)*step(.46,abs(fract(uv.x/.14)-.5)); }
    else if(tint==28){ float ta=atan(N.x,N.z), qa=floor(ta*qn+.5)/qn; vec2 al=vec2(cos(qa),-sin(qa)); float q=dot(vP.xz,al)/.23, k=smoothstep(.16,.05,px), arc=sin(fract(q)*3.14159); alb=vec3(.66,.235,.115)*(.90+.2*noise(vP.xz*.6)); alb*=.86+.28*h21(vec2(floor(q),floor(v/.33))); alb*=mix(1.,.55+.60*arc,k); }
    else alb=vec3(.055,.052,.05);
  }
  if(tint==1&&H>40.&&up>.12&&up<.93&&vH>H*.72){ alb=vec3(.93,.66,.17); spec=.6; emit+=vec3(1.,.72,.28)*uLamps*.3; } 
  if(tint==3&&vH>H*.6){ alb=vec3(.88,.87,.83); emit*=0.; spec=0.; }
  if(tint==5&&up<=.32) alb=mix(alb,vec3(.09,.23,.16),.85);
  if(tint==6){ alb=vec3(.92,.92,.94); emit=mix(vec3(1.,.96,.92),vec3(1.,.12,.08),smoothstep(.22,.3,abs(vH/max(H,1.)-.55)))*uLamps*1.4; }
  if(st==8){ ao=.95; if(up>.93){ alb=mix(alb,vec3(.235,.235,.24),.72); emit+=vec3(1.,.72,.42)*uLamps*.12*(.6+.8*noise(vP.xz*.02)); } else emit+=vec3(1.,.8,.55)*uLamps*(tint==9?.09:.03); }
  if(uPlain>0.){ vec3 pc=up>.32?vec3(.80,.78,.73):vec3(.72,.70,.65); alb=mix(alb,pc,uPlain); spec*=1.-uPlain; }
  float sn=uSnow*smoothstep(.45,.8,up)*(st==8?.3:.94); alb=mix(alb,vec3(.88,.90,.94),sn); alb*=1.-.2*uWet*(1.-sn);
  vec3 c=lit(alb,N,vW,ao);
  if(spec>.01){ vec3 R=reflect(-V,N); float fr=.06+.82*pow(1.-max(dot(N,V),0.),4.); vec3 s=sky(vec3(R.x,max(R.y,.02),R.z)); float skyK=mix(.55,1.,smoothstep(-.1,.4,R.y)); s=mix(uGndCol*1.2,s,skyK);
    c=mix(c,s*(.75+.25*r3),spec*fr*(st==5?.95:.6)); c+=uSunCol*pow(max(dot(R,uSunDir),0.),90.)*spec*.55*(1.-uCloud); }
  c+=emit*1.15;
  
  if(H>120.&&vH>H-3.5&&up<.5) c+=vec3(1.,.05,.02)*uLamps*.22*(.35+.65*smoothstep(-.2,.8,sin(uTime*1.6+r*20.)));
  if(uXray>.01){ c=mix(c,c*.28+vec3(.012,.018,.026),uXray); }
  c=fog(c,vW,cameraPosition); if(!(c.r+c.g+c.b<1e4)) c=vec3(.04); 
  gl_FragColor=vec4(c,1.);
}`,jf={value:new xi(new Float32Array(4),1,1,ne,E)};function Mf(e){let t=new Float32Array(e.length*4);e.forEach((e,n)=>t.set([...e,1],n*4));let n=new xi(t,e.length,1,ne,E);n.needsUpdate=!0,jf.value.dispose(),jf.value=n}function Nf(e){return new q({uniforms:{...Z,uRoofs:jf,...Fd(),uMode:{value:e?2:0},uMaskLo:{value:0}},vertexShader:kf,fragmentShader:Af,side:2})}var Pf=new q({uniforms:{uYear:Z.uYear},vertexShader:`attribute vec4 pos4; attribute vec4 yr4; uniform float uYear; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(pos4.xyz,1.); if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`void main(){}`,side:2,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2}),Ff=Vu+`
varying vec3 vW; varying vec2 vL;
uniform float uMode,uMaskLo,uInland; uniform sampler2D uShore,uReflTex; uniform vec4 uShoreBox; uniform vec2 uRes;

// Surface slope from three drifting octaves of the shared noise.
vec2 slope(vec2 p,float t){
  const float e=1./256.; vec2 w=uWind, s=vec2(0.);
  vec2 a=p*.011+w*t*1.1;        float a0=noise(a); s+=vec2(noise(a+vec2(e,0.))-a0,noise(a+vec2(0.,e))-a0)*.9;
  vec2 b=p*.027-w.yx*t*.7+.37;  float b0=noise(b); s+=vec2(noise(b+vec2(e,0.))-b0,noise(b+vec2(0.,e))-b0)*.6;
  vec2 c=p*.0041+w*t*.5;        float c0=noise(c); s+=vec2(noise(c+vec2(e,0.))-c0,noise(c+vec2(0.,e))-c0)*1.4;
  return s*2.;
}
void main(){
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  vec3 V=normalize(cameraPosition-vW); float dist=distance(cameraPosition,vW), px=max(length(dFdx(vW)),length(dFdy(vW)));
  float calm=uInland>.5?.55:1., chop=mix(.5,1.7,uWave)*calm, fade=1./(1.+px*.09);
  vec2 sl=slope(vW.xz,uTime*.012)*chop*(.25+.75*fade)*1.7; vec3 N=normalize(vec3(-sl.x,1.,-sl.y));
  float sd=uInland>.5?.12:texture(uShore,(vW.xz-uShoreBox.xy)/uShoreBox.zw).r;

  // body: green-grey in the shallows, deepening to a cold Atlantic blue
  vec3 wc=mix(vec3(.100,.200,.205),vec3(.040,.118,.150),smoothstep(0.,.13,sd)); wc=mix(wc,vec3(.020,.066,.104),smoothstep(.2,1.,sd));
  wc*=.94+.12*noise(vW.xz*.0006+uCloudOff*.3);
  float sh=shadowAt(vW,vec3(0.,1.,0.)); sh=mix(1.,sh,clamp(dot(uSunCol,vec3(.333))*.75-.1,0.,1.))*cloudShadow(vW); /* tower shadows leave the water as the sun does */
  vec3 c=wc*(uSunCol*(.22+.5*max(uSunDir.y,0.))*(.35+.65*sh)+uSkyCol*1.05);

  // sky, then the city itself: the scene mirrored about the waterline, broken by the waves and drawn out toward the viewer
  float fr=.02+.98*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); R.y=abs(R.y);
  vec3 env=sky(R)*(.8+.2*sh); float k=clamp(fr*1.25+.06,0.,1.);
  float rk=uReflOn*(1.-smoothstep(2.5,5.,abs(vW.y-uTide))); vec3 tail=vec3(0.);
  if(rk>.01){
    vec2 q=gl_FragCoord.xy/uRes; q.y=1.-q.y; float amp=(.010+.022*uWave)*calm/(1.+dist*.00022); vec2 d0=sl*amp*7.; vec4 acc=vec4(0.);
    for(int i=0;i<3;i++){ float t=float(i)*.5-.5; acc+=texture(uReflTex,q+d0*(1.+t*.8)+vec2(0.,t*amp*(1.2+abs(sl.y)*14.))); }
    acc/=3.; float w=acc.a*rk; env=mix(env,acc.rgb,w); k=mix(k,clamp(fr*1.6+.16+.14*uLamps,0.,1.),w);
    // Waves tilt toward the viewer and catch lights from far up the shore: each lamp and window becomes a broken column across the water.
    // Only true light sources carry; sunlit walls do not.
    float thr=.2+1.9*dot(uSunCol,vec3(.333)), len=(.09+.15*uWave)*calm*(1.-.55*smoothstep(.45,.95,V.y)), tw=0.;
    for(int i=1;i<=7;i++){ float f=float(i)/7., wt=exp(-f*2.4); vec4 s=texture(uReflTex,q+d0*(1.+f*2.)+vec2(sl.x*amp*9.*f,-f*f*len)); tail+=max(s.rgb-thr,0.)*s.a*wt; tw+=wt; }
    tail*=rk/tw*(.3+1.5*smoothstep(.34,.72,noise(vW.xz*.05+uWind*uTime*.02)+sl.y*3.));
  }
  c=mix(c,env,k)+tail*1.9;

  // sun: a broad glint and a field of sparkle; moon: a soft path
  vec3 Hv=normalize(V+uSunDir); float nh=max(dot(N,Hv),0.), day=smoothstep(-.02,.1,uSunDir.y)*(1.-uCloud*.8)*sh;
  float spark=smoothstep(.56,.9,noise(vW.xz*.23+uWind*uTime*.045))*fade;
  c+=uSunCol*(pow(nh,mix(90.,420.,fade))*.5+pow(nh,700.)*spark*5.)*day;
  c+=vec3(.5,.6,.85)*uMoon*pow(max(dot(N,normalize(V+uMoonDir)),0.),160.)*.4;

  if(uInland<.5){
    float foam=smoothstep(.035,0.,sd)*smoothstep(.42,.75,noise(vW.xz*.02+vec2(uTime*.01,sin(uTime*.4)*.02)))*smoothstep(14.,2.,px);
    float cap=smoothstep(.80-uWave*.16,.94-uWave*.1,noise(vW.xz*.016+uWind*uTime*.006)*.6+noise(vW.xz*.06-uWind*uTime*.02)*.4)*smoothstep(8.,1.,px)*uWave;
    c+=(vec3(.8)*foam*.22+vec3(.75)*cap)*(uSunCol*.19+uSkyCol*.6);
  }
  if(uXray>.01) c=mix(c,c*.3+vec3(.008,.016,.026),uXray);
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);
}`,If=Hu+`attribute vec4 pos4; varying vec3 vW; varying vec2 vL; void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; gl_Position=projectionMatrix*viewMatrix*w; }`,Lf={uShore:{value:null},uShoreBox:{value:new sn(0,0,1,1)}};function Rf(e){let t=new q({uniforms:{...Z,...Lf,uInland:{value:e===`sea`?0:1},uMode:{value:e===`far`?2:0},uMaskLo:{value:0}},vertexShader:If,fragmentShader:Ff});return e===`sea`?(t.polygonOffset=!0,t.polygonOffsetFactor=2.5,t.polygonOffsetUnits=16):t.side=2,t}var zf=(e,t,n,r)=>{let i=new Int16Array(n*r);for(let a=0;a<r;a++){let o=t+a*2*n,s=o+n,c=0;for(let t=0,l=a;t<n;t++,l+=r){let n=e[o+t]|e[s+t]<<8;c=c+(n>>>1^-(n&1))|0,i[l]=c}}return i};function Bf(e,t,n){let r=new Uint8Array(e);if(new DataView(e).getUint32(0)!==0x4c424832)return new Int16Array(e);let i=zf(r,4,t*n,1);for(let e=0;e<n;e++){let n=0;for(let r=e*t,a=r+t;r<a;r++)n=n+i[r]|0,i[r]=n}return i}var Vf=32767/16;function Hf(e){return e.onUpload(function(){this.array=null}),e}function Uf(e,t,n,r){let i=new G;return i.setAttribute(`pos4`,Hf(new Mr(e,4,!0))),i.setAttribute(`attr`,Hf(new Mr(t,4,!0))),i.setIndex(Hf(new Mr(n,1))),i.boundingSphere=new Rr(new V(0,40/Vf,0),r/Vf),i}var Wf=class{group=new Bn;landOnly=!1;photo=new Ld;heightData;meta;version=``;have={};tiles=new Map;queue=[];inflight=0;ready=[];mats={base:Of(`base`),overlay:Of(`overlay`),structure:Of(`structure`),far:Of(`far`),farov:Of(`faroverlay`),bld:Nf(!1),bldFar:Nf(!0),water:Rf(`inland`),waterFar:Rf(`far`),sea:Rf(`sea`)};treeGeo=[Yd(1),Yd(0)];quality=1;showTrees=!0;frame=0;built=0;sea;loadedOnce=!1;pending=0;casters=[];lights=[];budget=26e7;workers=[];jobs=new Map;jid=0;decode(e){if(!this.workers.length)for(let e=0;e<Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-1));e++){let e=new Worker(new URL(new URL(`tile.worker-nxdpEPEP.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=e=>{let t=this.jobs.get(e.data.id);this.jobs.delete(e.data.id),e.data.error?t?.no(e.data.error):t?.ok(e.data)},this.workers.push(e)}return new Promise((t,n)=>{let r=++this.jid;this.jobs.set(r,{ok:t,no:n}),this.workers[r%this.workers.length].postMessage({id:r,url:new URL(e,location.href).href})})}async init(e){if(this.meta=await(await c(`/city/meta.json`,{cache:`no-cache`})).json(),this.version=this.meta.v??this.meta.built,this.meta.roofs?.length&&Mf(this.meta.roofs),this.meta.glow){let e=this.meta.glow;new to().load(u(`/city/glow.png?v=`+this.version),t=>{t.flipY=!1,t.colorSpace=``,t.needsUpdate=!0,Z.uGlow.value=t,Z.uGlowBox.value.set(...e),Z.uGlowOn.value=1})}for(let[e,t]of Object.entries(this.meta.tiles))this.have[e]=new Set(t.map(([e,t])=>`${e}_${t}`));e(`terrain`);let t=this.meta,n=Bf(await(await c(`/city/height.bin?v=`+this.version)).arrayBuffer(),t.gw,t.gh);this.heightData=new Float32Array(n.length);let r=new Uint16Array(t.gw*t.gh);for(let e=0;e<t.gh;e++)for(let i=0;i<t.gw;i++){let a=n[e*t.gw+i]/16;this.heightData[e*t.gw+i]=a,r[(t.gh-1-e)*t.gw+i]=Or.toHalfFloat(a)}let i=new xi(r,t.gw,t.gh,ae,D);i.minFilter=i.magFilter=_,i.needsUpdate=!0,Z.uHeight.value=i;let a=-(t.gn0+(t.gh-1)*t.cell);Z.uHeightBox.value.set(t.gx0-t.cell/2,a-t.cell/2,t.gw*t.cell,t.gh*t.cell);try{let e=await(await c(`/city/shore.bin?v=`+this.version)).arrayBuffer(),[t,n,r,i,a,o]=new Float32Array(e,0,6);this.shoreData=new Uint8Array(e,24),this.shoreBox=[t,n,r,i,a,o];let s=new xi(new Uint8Array(e,24),a,o,ae);s.minFilter=s.magFilter=_,s.wrapS=s.wrapT=f,s.needsUpdate=!0,Lf.uShore.value=s,Lf.uShoreBox.value.set(t,n,r,i)}catch{}let o=new ma(26e4,26e4,1,1);o.rotateX(-Math.PI/2);{let e=o.getAttribute(`position`),t=new Float32Array(e.count*4);for(let n=0;n<e.count;n++)t.set([e.getX(n),e.getY(n),e.getZ(n),0],n*4);o.setAttribute(`pos4`,new Mr(t,4))}this.sea=new K(o,this.mats.sea),this.sea.frustumCulled=!1,this.sea.renderOrder=9,this.group.add(this.sea)}*nearTrees(e){for(let t of this.tiles.values())if(t.kind===`t`&&t.state===2&&Math.abs(t.cx-e.x)<600&&Math.abs(t.cz-e.z)<600)for(let e of t.objs)e.userData.t&&(yield{cx:t.cx,cz:t.cz,t:e.userData.t,n:e.geometry.instanceCount})}raised=[];height(e,t){for(let n of this.raised){let r=(e-n.x0)/n.step,i=(n.n0+t)/n.step;if(r<1||i<1||r>=n.w-2||i>=n.h-2)continue;let a=r|0,o=i|0,s=r-a,c=i-o,l=o*n.w+a,u=n.y,d=(u[l*3+1]*(1-s)+u[l*3+4]*s)*(1-c)+(u[(l+n.w)*3+1]*(1-s)+u[(l+n.w)*3+4]*s)*c;return Math.max(d,this.land(e,t))}return this.land(e,t)}land(e,t){let n=this.meta,r=Math.min(Math.max((e-n.gx0)/n.cell,0),n.gw-1.001),i=Math.min(Math.max((-t-n.gn0)/n.cell,0),n.gh-1.001),a=r|0,o=i|0,s=r-a,c=i-o,l=this.heightData,u=o*n.gw+a;return s+c<=1?l[u]+(l[u+1]-l[u])*s+(l[u+n.gw]-l[u])*c:l[u+n.gw+1]+(l[u+n.gw]-l[u+n.gw+1])*(1-s)+(l[u+1]-l[u+n.gw+1])*(1-c)}waterInView=!0;shoreData=null;shoreBox=[0,0,1,1,1,1];ray=new No;seaInView(e){let t=this.shoreData;if(!t)return!0;let[n,r,i,a,o,s]=this.shoreBox,c=new B,l=new V;for(let u=0;u<4;u++)for(let d=0;d<6;d++){this.ray.setFromCamera(c.set((d+.5)/3-1,(u+.5)/2-1),e);let f=this.ray.ray;if(f.direction.y>-.02)continue;l.copy(f.origin).addScaledVector(f.direction,-f.origin.y/f.direction.y);let p=Math.floor((l.x-n)/i*o),m=Math.floor((l.z-r)/a*s);if(p<0||m<0||p>=o||m>=s||t[m*o+p]>0)return!0}return!1}build(e,t){let{head:n,s:r}=t;e.bytes=t.bytes;let i=(t,n,r=!1)=>{t.position.set(e.cx,0,e.cz),t.scale.setScalar(Vf),t.renderOrder=n,t.matrixAutoUpdate=!1,t.updateMatrix(),t.visible=!1,r&&(t.userData.cast=!0,t.userData.depth=Pf),this.group.add(t),e.objs.push(t),t.updateMatrixWorld(!0)},a=(t,n)=>{t.onBeforeRender=(t,r,i,a,o)=>{o.uniforms?.uMaskLo&&(o.uniforms.uMaskLo.value=e[n]??0,o.uniformsNeedUpdate=!0)}},o=e.kind===`f`||e.kind===`l`?2900:740,s=t=>{let n=t.onBeforeRender;return t.onBeforeRender=(r,i,a,o,s,c)=>{n.call(t,r,i,a,o,s,c),this.photo.bind(s,e.kind===`f`||e.kind===`l`,e.tx,e.ty,a)},t};if(e.kind===`g`)r.bp&&i(s(new K(Uf(r.bp,r.ba,r.bi,o),this.mats.base)),0),r.wp&&(i(new K(Uf(r.wp,r.wa,r.wi,o),this.mats.water),4),e.wet=Math.abs(this.height(e.cx,e.cz)-2)<6),r.op&&i(s(new K(Uf(r.op,r.oa,r.oi,o),this.mats.overlay)),1),r.sp&&i(new K(Uf(r.sp,r.sa,r.si,o+500),this.mats.structure),6,!0);else if(e.kind===`f`){if(r.bp){let e=new K(Uf(r.bp,r.ba,r.bi,o),this.mats.far);a(e,`gmask`),s(e),i(e,0)}if(r.wp){let e=new K(Uf(r.wp,r.wa,r.wi,o),this.mats.waterFar);a(e,`gmask`),i(e,4)}if(r.op){let e=new K(Uf(r.op,r.oa,r.oi,o),this.mats.farov);a(e,`gmask`),s(e),i(e,1)}}else if(e.kind===`b`||e.kind===`m`){let t=new K(Uf(r.p,r.a,r.i,o+200),this.mats.bld);if(s(t),i(t,7,!0),e.kind===`b`){if(e.info=r.info.slice(),r.foot&&r.footn){e.foot=r.foot.slice(),e.at=new Uint32Array(r.footn.length+1);for(let t=0;t<r.footn.length;t++)e.at[t+1]=e.at[t]+r.footn[t]}e.names=n.names}e.bmesh=t,e.dated=!1,this.yearOn&&this.dated(e)}else if(e.kind===`l`){let t=new K(Uf(r.p,r.a,r.i,o),this.mats.bldFar);a(t,`bmask`),s(t),i(t,7,!0),e.bmesh=t,e.dated=!1,this.yearOn&&this.dated(e)}else if(e.kind===`t`){if(r.t){let t=new fo;t.setAttribute(`position`,this.treeGeo[0].getAttribute(`position`)),t.setAttribute(`inst`,Hf(new Si(r.t,4,!0))),t.instanceCount=r.t.length/4,t.boundingSphere=new Rr(new V(0,20,0),o);let n=new K(t,qd);s(n),n.position.set(e.cx,0,e.cz),n.renderOrder=8,n.visible=!1,n.matrixAutoUpdate=!1,n.updateMatrix(),n.userData.cast=!0,n.userData.depth=Jd,n.userData.n=r.t.length/4,n.userData.t=r.t,this.group.add(n),e.objs.push(n),n.updateMatrixWorld(!0)}if(r.l){let t=new G;t.setAttribute(`position`,Hf(new Mr(r.l,4,!0))),t.boundingSphere=new Rr(new V(0,20/Vf,0),o/Vf);let n=new na(t,Xd);n.position.set(e.cx,0,e.cz),n.scale.setScalar(Vf),n.renderOrder=30,n.visible=!1,n.matrixAutoUpdate=!1,n.updateMatrix(),n.userData.lamp=!0,this.group.add(n),e.objs.push(n),n.updateMatrixWorld(!0)}}}get(e,t,n){let r=`${t}_${n}`;if(!this.have[e]?.has(r))return null;let i=e+r,a=this.tiles.get(i);if(!a){let r=e===`f`||e===`l`?4e3:1e3;a={key:i,kind:e,tx:t,ty:n,cx:t*r+r/2,cz:-(n*r+r/2),state:0,objs:[],used:0,bytes:0,wantT:0,fails:0},this.tiles.set(i,a)}return a}want(e,t){e&&(e.used=this.frame,e.wantT=t,e.state===0&&(e.state=1,this.queue.push(e)))}pump(){for(this.queue.length>1&&this.queue.sort((e,t)=>e.wantT-t.wantT);this.inflight<10&&this.queue.length;){let e=this.queue.shift();this.frame-e.used>90?e.state=0:(this.inflight++,this.decode(o(`/city/${e.kind}/${e.tx}_${e.ty}.bin?v=${this.version}`)).then(t=>this.ready.push(()=>{this.build(e,t),e.state=2,this.built++})).catch(()=>{e.fails++,setTimeout(()=>{e.state=0},Math.min(3e4,1e3*2**e.fails))}).finally(()=>{this.inflight--}))}}show(e,t){if(e&&e.state===2)for(let n of e.objs)n.visible=t}update(e,t,n,r=5){this.frame++;let i=performance.now()+r;for(;this.ready.length&&performance.now()<i;)this.ready.shift()();let a=Math.tan(e.fov*Math.PI/360)*2,o=this.quality,s=new Rr,c=3300*o/a,l=2100*o/a,u=6400*o/a,d=2700*o/a,f=1e3*o/a,p=!1;for(let e of this.tiles.values())if(e.state===2)for(let t of e.objs)t.visible=!1;let m=new Map,h=new Map;this.casters.length=0,this.lights.length=0;let g=e.position,_=0,v=this.meta.gx0/1e3,y=v+(this.meta.gw-1)*this.meta.cell/1e3,b=this.meta.gn0/1e3,x=b+(this.meta.gh-1)*this.meta.cell/1e3,S=Math.ceil(Math.min(u,g.distanceTo(n)*2.2)/1e3)+1,C=Math.floor(n.x/1e3),w=Math.floor(-n.z/1e3),T=Math.min(S,20);for(let e=Math.max(b,w-T);e<=Math.min(x-1,w+T);e++)for(let n=Math.max(v,C-T);n<=Math.min(y-1,C+T);n++){let r=n*1e3+500,i=-(e*1e3+500),a=Math.max(1,Math.hypot(g.x-r,g.y,g.z-i)-500);if(a>u)continue;s.center.set(r,60,i),s.radius=800;let v=t.intersectsSphere(s);if(s.radius=1500,!(v||t.intersectsSphere(s)))continue;let y=`${Math.floor(n/4)}_${Math.floor(e/4)}`,b=2**((e%4+4)%4*4+(n%4+4)%4),x=a+(v?0:1e5);if(a<c){let t=this.get(`g`,n,e);t&&(this.want(t,x),t.state===2?(v&&(this.show(t,!0),t.wet&&(p=!0)),m.set(y,(m.get(y)??0)+b)):v&&_++)}let S=a<l,C=S?this.get(`b`,n,e):null,w=this.get(`m`,n,e);this.want(C,x+50);let T=null;if(C&&C.state===2)T=C;else{if(this.want(w,x+20),w&&w.state===2)T=w;else if(S===!1){let t=this.tiles.get(`b${n}_${e}`);t?.state===2&&(T=t)}v&&(S?C:w&&!T)&&_++}if(T){T.used=this.frame,h.set(y,(h.get(y)??0)+b);for(let e of T.objs)e.visible=v,this.casters.push(e)}let E=this.tiles.get(`g${n}_${e}`);if(E?.state===2&&a<c)for(let e of E.objs)e.userData.cast&&this.casters.push(e);if(a<d&&this.showTrees){let t=this.get(`t`,n,e);if(this.want(t,x+400),t?.state===2)for(let e of t.objs)if(e.userData.lamp)e.visible=v&&Z.uLamps.value>.02,Z.uLamps.value>.02&&this.lights.push(e);else{e.visible=v;let t=e.geometry,n=this.treeGeo[a<f?0:1].getAttribute(`position`);t.getAttribute(`position`)!==n&&t.setAttribute(`position`,n);let r=Math.min(1,Math.max(.22,1.25-a/d));t.instanceCount=Math.round(e.userData.n*r*(.4+.6*Math.min(1,o))),a<d*.6&&this.casters.push(e)}}}for(let e of[`f`,`l`])for(let n of this.have[e]??[]){let[r,i]=n.split(`_`).map(Number),a=r*4e3+2e3,o=-(i*4e3+2e3);s.center.set(a,60,o),s.radius=3e3;let c=(e===`f`?m:h).get(n)??0;if(!t.intersectsSphere(s))continue;let l=Math.hypot(g.x-a,g.y,g.z-o),d=this.get(e,r,i);if(this.want(d,l*.5+(e===`l`?3e3:0)),d.gmask=d.bmask=c,d.state===2&&c<65535)for(let t of d.objs)t.visible=!0,e===`l`&&l<u*1.6&&this.casters.push(t);else d.state!==2&&_++}if(this.loadedOnce&&o>=.7&&this.queue.length===0&&this.inflight<3)for(let e of[`f`,`l`]){let t=0;for(let n of this.have[e]){let[r,i]=n.split(`_`).map(Number),a=this.get(e,r,i);a.state===0&&t++<2?this.want(a,9e5):a.state!==0&&(a.used=this.frame)}}if(this.waterInView=p||this.seaInView(e),this.pending=_+this.ready.length,!this.loadedOnce&&_===0&&this.frame>5&&(this.loadedOnce=!0),this.landOnly){for(let e of this.tiles.values())if(e.state===2&&e.kind!==`g`&&e.kind!==`f`)for(let t of e.objs)t.visible=!1;this.casters.length=this.lights.length=0}this.pump(),this.frame%120==0&&(this.evict(),this.photo.evict()),this.sea.position.set(0,Z.uTide.value,0),Kd.uKeep.value=1}evict(){let e=[...this.tiles.values()].filter(e=>e.state===2&&e.kind!==`f`&&e.kind!==`l`).sort((e,t)=>e.used-t.used),t=e.reduce((e,t)=>e+t.bytes,0),n=this.budget*Math.min(1,this.quality);for(let r of e){if(t<n||this.frame-r.used<240)break;t-=r.bytes;for(let e of r.objs)this.group.remove(e),e.geometry.dispose();r.objs=[],r.state=0,r.info=void 0}}yearOn=!1;yearMeta;yearHas=new Set;async yearSpan(){if(this.yearMeta===void 0){try{let e=await c(`/city/years/meta.json`,{priority:`low`});this.yearMeta=e.ok?await e.json():null}catch{this.yearMeta=null}for(let[e,t]of Object.entries(this.yearMeta?.tiles??{}))for(let n of t)this.yearHas.add(e+n)}return this.yearMeta?{from:this.yearMeta.from,to:this.yearMeta.to}:null}async showYear(e){if((e==null||await this.yearSpan())&&(Z.uYear.value=e??9999,!(e==null||this.yearOn))){this.yearOn=!0;for(let e of this.tiles.values())e.bmesh&&this.dated(e)}}async dated(e){let t=e.bmesh,n=`${e.tx}_${e.ty}`;if(t&&!e.dated&&this.yearHas.has(e.kind+n)){e.dated=!0;try{let r=await c(`/city/years/${e.kind}/${n}.bin?v=${this.yearMeta.v}`);if(!r.ok)return;let i=new Uint16Array(await r.arrayBuffer()),a=t.geometry.getAttribute(`pos4`)?.count??0,o=new Uint8Array(a*4),s=0;for(let e=0;e+1<i.length&&s<a;e+=2){let t=i[e+1],n=Math.min(a,s+i[e]);if(t)for(;s<n;s++)o[s*4]=t&255,o[s*4+1]=t>>8;else s=n}e.bmesh===t&&t.geometry.setAttribute(`yr4`,Hf(new Mr(o,4,!0)))}catch{e.dated=!1}}}enters(e,t,n,r,i,a){let o=e.foot,s=e.at[t],c=e.at[t+1],l=t=>e.cx+o[t*2]/4,u=t=>e.cz-o[t*2+1]/4,d=1/0,f=(a-n.y)/r.y,p=n.x+r.x*f,m=n.z+r.z*f,h=!1;for(let e=s,t=c-1;e<c;t=e++){let o=l(t),s=u(t),c=l(e)-o,f=u(e)-s,g=r.x*f-r.z*c;if(Math.abs(g)>1e-9){let e=((o-n.x)*f-(s-n.z)*c)/g,t=((o-n.x)*r.z-(s-n.z)*r.x)/g,l=n.y+r.y*e;e>0&&t>=0&&t<=1&&l>=i&&l<=a&&e<d&&(d=e)}s>m!=u(e)>m&&p<c*(m-s)/f+o&&(h=!h)}return h&&f>0?Math.min(d,f):d}pick(e){let t=null,n=1/0,r=null,i=1/0,a=e.origin,o=e.direction;for(let s of this.tiles.values()){if(!s.info||s.state!==2||this.frame-s.used>5)continue;let c=new Rr(new V(s.cx,60,s.cz),820);if(!e.intersectsSphere(c))continue;let l=s.info;for(let e=0;e<l.length;e+=7){let c=s.cx+l[e]/4,u=s.cz-l[e+1]/4,d=s.cx+l[e+2]/4,f=s.cz-l[e+3]/4,p=l[e+4]/4,m=l[e+5]/4,h=d-c>250||f-u>250||u-f>250,g=0,_=h?i:n,v=(c-a.x)/o.x,y=(d-a.x)/o.x;g=Math.max(g,Math.min(v,y)),_=Math.min(_,Math.max(v,y)),v=(f-a.z)/o.z,y=(u-a.z)/o.z,g=Math.max(g,Math.min(v,y)),_=Math.min(_,Math.max(v,y)),v=(p-a.y)/o.y,y=(m-a.y)/o.y,g=Math.max(g,Math.min(v,y)),_=Math.min(_,Math.max(v,y)),h?g<=_&&g<i&&(i=g,r={id:`${s.key}:${e/7}`,name:s.names?.[l[e+6]]??``,x:(c+d)/2,z:(f+u)/2,base:p,top:m,box:[c,f,d,u],point:a.clone().addScaledVector(o,g)}):(g<=_&&s.foot&&s.at&&(g=this.enters(s,e/7,a,o,p,m)),g<=_&&g<n&&(n=g,t={id:`${s.key}:${e/7}`,name:s.names?.[l[e+6]]??``,x:(c+d)/2,z:(f+u)/2,base:p,top:m,box:[c,f,d,u],point:a.clone().addScaledVector(o,g)}))}}return t??r}ground(e,t=new V){if(e.direction.y>-.01)return null;let n=10;for(let r=0;r<5;r++){let r=(n-e.origin.y)/e.direction.y;t.copy(e.origin).addScaledVector(e.direction,r),n=Math.max(0,this.height(t.x,t.z))}return t}stats(){let e=0,t=0;for(let n of this.tiles.values())n.state===2&&(e++,t+=n.bytes);return{tiles:e,mb:Math.round(t/1e6),queue:this.queue.length,pending:this.pending}}},Gf=(e,t,n)=>Math.min(n,Math.max(t,e)),Kf=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,qf=14,Jf=class{el;groundAt;h;cam=new lo(20,1,10,2e5);pose={x:900,z:-300,dist:6400,az:318,tilt:42};goal={...this.pose};focus=new V;focusY=10;follow=null;walk=null;blocked=()=>!1;onWalkEnd=null;get low(){return!!this.walk||this.pose.dist<150}lift=0;startWalk(e,t,n){this.fly=null,this.follow=null,this.drift=0,this.vel.x=this.vel.z=0,this.walk={x:e,z:t,az:n,pitch:2,eye:this.h(e,t)+1.7},this.cam.fov=62,this.stride(0)}endWalk(){this.walk&&(this.walk=null,this.cam.fov=20,this.onWalkEnd?.())}press(e,t){t?this.keys.add(e):this.keys.delete(e)}stride(e){let t=this.walk,n=e=>this.keys.has(e),r=(n(`arrowup`)||n(`w`)?1:0)-(n(`arrowdown`)||n(`s`)?1:0),i=+!!n(`d`)-!!n(`a`),a=(n(`arrowright`)||n(`e`)?1:0)-(n(`arrowleft`)||n(`q`)?1:0),o=(n(`shift`)?13:4)*e;t.az+=a*75*e;let s=t.az*Math.PI/180;if(r||i){t.to=void 0;let e=Math.hypot(r,i),n=(Math.sin(s)*r+Math.cos(s)*i)/e*o,a=(-Math.cos(s)*r+Math.sin(s)*i)/e*o,c=.6,l=(e,t)=>!this.blocked(e+Math.sign(n)*c,t)&&!this.blocked(e,t+Math.sign(a)*c);l(t.x+n,t.z+a)?(t.x+=n,t.z+=a):l(t.x+n,t.z)?t.x+=n:l(t.x,t.z+a)&&(t.z+=a)}else if(t.to){let n=1-Math.exp(-e*3.2);t.x+=(t.to[0]-t.x)*n,t.z+=(t.to[1]-t.z)*n,Math.hypot(t.to[0]-t.x,t.to[1]-t.z)<.2&&(t.to=void 0)}t.eye+=(this.h(t.x,t.z)+1.7-t.eye)*(e?1-Math.exp(-e*8):1);let c=t.pitch*Math.PI/180,l=this.pose;l.x=t.x+Math.sin(s)*60,l.z=t.z-Math.cos(s)*60,l.dist=60,l.az=t.az,l.tilt=12,Object.assign(this.goal,l),this.focusY=t.eye,this.focus.set(l.x,t.eye,l.z);let u=this.cam;u.position.set(t.x,t.eye,t.z),u.up.set(0,1,0),u.lookAt(t.x+Math.sin(s)*Math.cos(c),t.eye+Math.sin(c),t.z-Math.cos(s)*Math.cos(c)),u.near=.3,u.far=14e3,u.updateProjectionMatrix(),u.updateMatrixWorld(!0)}onUser=null;onFollowLost=null;fly=null;ptr=new Map;mode=null;grab=null;pinch=0;pinchAng=0;vel={x:0,z:0};moved=0;keys=new Set;drift=0;followBlend=0;constructor(e,t,n){this.el=e,this.groundAt=t,this.h=n,e.addEventListener(`pointerdown`,t=>{if(e.setPointerCapture(t.pointerId),this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.moved=0,this.vel.x=this.vel.z=0,this.ptr.size===1)this.mode=t.button===2||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey||t.button===1?`rot`:`pan`,this.grab=this.rayGround(t.clientX,t.clientY);else{this.mode=null;let[e,t]=[...this.ptr.values()];this.pinch=Math.hypot(e.x-t.x,e.y-t.y),this.pinchAng=Math.atan2(t.y-e.y,t.x-e.x)}}),e.addEventListener(`pointermove`,e=>{let t=this.ptr.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(this.moved+=Math.abs(n)+Math.abs(r),this.walk){if(this.moved<4)return;t.x=e.clientX,t.y=e.clientY,this.walk.az-=n*.16,this.walk.pitch=Gf(this.walk.pitch+r*.14,-60,70)}else if(this.ptr.size===2){t.x=e.clientX,t.y=e.clientY;let[n,i]=[...this.ptr.values()],a=Math.hypot(n.x-i.x,n.y-i.y),o=Math.atan2(i.y-n.y,i.x-n.x);this.user(),this.pinch>0&&(this.goal.dist=Gf(this.goal.dist*(this.pinch/Math.max(a,1)),qf,13e4));let s=o-this.pinchAng;s>Math.PI&&(s-=2*Math.PI),s<-Math.PI&&(s+=2*Math.PI),this.goal.az-=s*180/Math.PI,this.goal.tilt=Gf(this.goal.tilt+r*.06,12,89),this.pinch=a,this.pinchAng=o}else if(!(this.moved<4)){if(t.x=e.clientX,t.y=e.clientY,this.mode===`rot`)this.user(!0),this.goal.az-=n*.28,this.goal.tilt=Gf(this.goal.tilt+r*.2,12,89);else if(this.mode===`pan`){this.user();let t=this.rayGround(e.clientX,e.clientY);if(t&&this.grab){let e=this.grab.x-t.x,n=this.grab.z-t.z;this.goal.x+=e,this.goal.z+=n,this.pose.x+=e,this.pose.z+=n,this.vel.x=this.vel.x*.6+e*.4,this.vel.z=this.vel.z*.6+n*.4,this.place()}else this.grab=t}}});let r=e=>{if(this.ptr.delete(e.pointerId)&&!this.walk&&this.mode===`pan`&&this.moved>4&&(this.goal.x+=this.vel.x*7,this.goal.z+=this.vel.z*7),this.mode=null,this.ptr.size===1){let[e]=this.ptr.values();this.mode=`pan`,this.grab=this.rayGround(e.x,e.y)}};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{if(e.preventDefault(),this.walk){let t=this.walk,n=t.az*Math.PI/180,r=-Math.sign(e.deltaY)*2.5,i=t.x+Math.sin(n)*r,a=t.z-Math.cos(n)*r;this.blocked(i,a)||(t.to=[i,a]);return}this.user(!0);let t=Math.exp(Gf(e.deltaY*(e.deltaMode?18:1),-240,240)*(e.ctrlKey?.006:.0016)),n=Gf(this.goal.dist*t,qf,13e4),r=n/this.goal.dist;if(!this.follow){let t=this.rayGround(e.clientX,e.clientY);t&&t.distanceTo(this.focus)<this.goal.dist*1.5&&(this.goal.x+=(t.x-this.goal.x)*(1-r),this.goal.z+=(t.z-this.goal.z)*(1-r))}this.goal.dist=n},{passive:!1}),addEventListener(`keydown`,e=>{e.target.closest?.(`input,textarea`)||!e.metaKey&&!e.ctrlKey&&this.keys.add(e.key.toLowerCase())}),addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>this.keys.clear())}get wasDrag(){return this.moved>6}user(e=!1){this.fly=null,this.drift=0,!e&&this.follow&&(this.follow=null,this.onFollowLost?.()),this.onUser?.()}ray(e,t){let n=this.el.getBoundingClientRect(),r=new B((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),i=new No;return i.setFromCamera(r,this.cam),i.ray}rayGround(e,t){return this.groundAt(this.ray(e,t),new V)}flyTo(e,t){this.endWalk();let n={...this.pose},r={...this.goal,...e};r.az=n.az+((r.az-n.az)%360+540)%360-180;let i=Math.hypot(r.x-n.x,r.z-n.z),a=Math.max(0,i*1.1-Math.max(n.dist,r.dist))*.8;this.follow=null,this.fly={a:n,b:r,t:0,T:t??Gf(.9+Math.log10(1+i/400)*.9,.9,4),hop:a},this.goal={...r}}startFollow(e){this.endWalk(),this.follow=e,this.fly=null,this.followBlend=0}snap(e){this.endWalk(),Object.assign(this.pose,e),Object.assign(this.goal,e),this.fly=null}place(){if(this.walk){this.stride(0);return}let e=this.pose,t=e.tilt*Math.PI/180,n=e.az*Math.PI/180;this.focus.set(e.x,this.focusY,e.z),this.cam.position.set(e.x-Math.sin(n)*Math.cos(t)*e.dist,this.focusY+Math.sin(t)*e.dist,e.z+Math.cos(n)*Math.cos(t)*e.dist),this.cam.up.set(0,1,0);{let t=this.cam.position,n=e.dist<400?this.h(t.x,t.z):-1e9,r=Math.max(0,n+(e.dist<400&&this.blocked(t.x,t.z)?11:1.5)-t.y);this.lift+=(r-this.lift)*.12,(r>0||this.lift>.01)&&(t.y=Math.max(t.y+this.lift,n+1.5))}this.cam.lookAt(this.focus),this.cam.near=Math.max(.5,Math.min(e.dist*.12,e.dist<70?e.dist*.05:1e9)),this.cam.far=Math.max(16e3,e.dist*(e.tilt<25?9:5)+12e3),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(!0)}update(e){if(this.walk){this.stride(e);return}let t=this.goal,n=this.pose;if(this.keys.size){let n=e=>this.keys.has(e),r=t.dist*.42*e,i=t.az*Math.PI/180,a=(n(`arrowup`)||n(`w`)?1:0)-(n(`arrowdown`)||n(`s`)?1:0),o=(n(`arrowright`)||n(`d`)?1:0)-(n(`arrowleft`)||n(`a`)?1:0);(a||o)&&(this.user(),t.x+=(Math.sin(i)*a+Math.cos(i)*o)*r,t.z+=(-Math.cos(i)*a+Math.sin(i)*o)*r);let s=+!!n(`q`)-!!n(`e`);s&&(this.user(!0),t.az+=s*55*e);let c=+!!n(`r`)-!!n(`f`);c&&(this.user(!0),t.tilt=Gf(t.tilt+c*34*e,12,89));let l=(n(`-`)||n(`_`)?1:0)-(n(`=`)||n(`+`)?1:0);l&&(this.user(!0),t.dist=Gf(t.dist*Math.exp(l*e*1.4),qf,13e4))}if(this.drift&&(t.az+=this.drift*e),this.fly){let r=this.fly;r.t=Math.min(1,r.t+e/r.T);let i=Kf(r.t),a=(e,t)=>e+(t-e)*i;n.x=a(r.a.x,r.b.x),n.z=a(r.a.z,r.b.z),n.az=a(r.a.az,r.b.az),n.tilt=a(r.a.tilt,r.b.tilt),n.dist=Math.exp(a(Math.log(r.a.dist),Math.log(r.b.dist)))+Math.sin(r.t*Math.PI)**2*r.hop,r.t>=1?this.fly=null:Object.assign(t,r.b)}else{if(this.follow){let n=this.follow();n?(t.x=n.x,t.z=n.z,this.followBlend=Math.min(1,this.followBlend+e*.7)):(this.follow=null,this.onFollowLost?.())}t.x=Gf(t.x,-26e3,29e3),t.z=Gf(t.z,-27e3,25e3);let r=1-Math.exp(-e*9),i=this.follow?1-Math.exp(-e*(2+10*this.followBlend)):this.mode===`pan`?1:1-Math.exp(-e*6);n.x+=(t.x-n.x)*i,n.z+=(t.z-n.z)*i,n.dist*=Math.exp((Math.log(t.dist)-Math.log(n.dist))*r),n.az+=(t.az-n.az)*r,n.tilt+=(t.tilt-n.tilt)*r}let r=this.follow?.()?.y??Math.max(0,this.h(n.x,n.z));this.focusY+=(r-this.focusY)*(1-Math.exp(-e*4)),this.place()}resize(e,t){this.cam.aspect=e/t,this.place()}},Yf=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,Xf=class{r;quad=new K(new ma(2,2));scene=new Jn;cam=new uo(-1,1,1,-1,0,1);rt;refl;ao;ao2;ldr;mips=[];ups=[];edges=null;edgeK=0;edgeFailed=!1;mEdge=null;ldr2=null;aoOn=!0;bloomOn=!0;reflOn=!0;dof=1;dofMax=1;samples=4;sharp=.5;w=1;h=1;ow=1;oh=1;mDown=this.mat(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv;
    void main(){ vec3 c=vec3(0.); float w=0.;
      for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec3 s=texture2D(t,vUv+vec2(x,y)*px).rgb; float k=(x==0?2.:1.)*(y==0?2.:1.);
        if(first>.5){ s=min(s,vec3(16.)); k/=1.+dot(s,vec3(.3)); } c+=s*k; w+=k; }
      gl_FragColor=vec4(c/w,1.); }`,{t:null,px:new B,first:0});mUp=this.mat(`uniform sampler2D t,b; uniform vec2 px; varying vec2 vUv;
    void main(){ vec3 c=vec3(0.); float w=0.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ float k=(x==0?2.:1.)*(y==0?2.:1.); c+=texture2D(t,vUv+vec2(x,y)*px).rgb*k; w+=k; }
      gl_FragColor=vec4(texture2D(b,vUv).rgb+c/w,1.); }`,{t:null,b:null,px:new B});mAo=this.mat(`precision highp float; uniform highp sampler2D d; uniform vec2 px; uniform mat4 ip; uniform float rad; varying vec2 vUv;
    vec3 vp(vec2 u){ u=(floor(u/px+.25)+.5)*px; float z=texture2D(d,u).r; vec4 p=ip*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
    void main(){ float z=texture2D(d,vUv).r; if(z>=.99999){ gl_FragColor=vec4(1.); return; }
      vec3 P=vp(vUv), r=vp(vUv+vec2(px.x,0.))-P, l=P-vp(vUv-vec2(px.x,0.)), u=vp(vUv+vec2(0.,px.y))-P, b=P-vp(vUv-vec2(0.,px.y));
      vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(b.z)?u:b));
      float a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283, occ=0., sr=clamp(rad/(-P.z)*.9/px.y,3.,64.);
      for(int i=0;i<10;i++){ float t=(float(i)+.5)/10., an=a+float(i)*2.39996; vec3 v=vp(vUv+vec2(cos(an),sin(an))*sr*sqrt(t)*px)-P; float L=length(v);
        occ+=max(0.,dot(N,v/max(L,1e-3))-.07)*smoothstep(1.,0.,L/(rad*2.4)); }
      gl_FragColor=vec4(vec3(clamp(1.-occ/10.*(rad<2.?1.9:2.6),0.,1.)),1.); }`,{d:null,px:new B,ip:new fn,rad:20});mBlur=this.mat(`uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px; uniform float near,far; varying vec2 vUv;
    float lz(float z){ return near*far/(far-z*(far-near)); }
    void main(){ float c=0.,w=0.,z0=lz(texture2D(d,vUv+px*.12).r);
      for(int x=-2;x<=1;x++) for(int y=-2;y<=1;y++){ vec2 u=vUv+(vec2(x,y)+.5)*px; float k=exp(-abs(lz(texture2D(d,u+px*.12).r)-z0)/(z0*.006)); c+=texture2D(t,u).r*k; w+=k; }
      gl_FragColor=vec4(vec3(c/max(w,1e-4)),1.); }`,{t:null,d:null,px:new B,near:1,far:2});mGrade=this.mat(`precision highp float; uniform sampler2D t,a,b,m1,m2; uniform highp sampler2D d; uniform float walk,bloom,aoK,night,soft,dof,time,expo,near,far,foc,flash; varying vec2 vUv;
    float lz(float z){ return near*far/(far-z*(far-near)); }
    vec3 agx(vec3 v){
      const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
      const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
      v=M*v; v=clamp((log2(max(v,1e-10))+12.47393)/16.5,0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
      // look: a firmer toe by day for clarity, a gentler one at night so the dark keeps its colour
      float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(mix(1.44,1.27,soft))); v=l+(v-l)*mix(1.34,1.42,night); return I*clamp(v,0.,1.); }
    void main(){ vec2 p=vUv-.5; float z=lz(texture2D(d,vUv).r); vec3 c=texture2D(t,vUv).rgb;
      float ao=mix(1.,texture2D(a,vUv).r,aoK); c*=vec3(ao,ao*.985+.015,ao*.96+.04);
      float df=dof*.8*smoothstep(.22,.74,abs(z-foc)/foc*1.6+abs(p.y)*.3-.10);
      if(df>.01){ vec3 bl=mix(c,texture2D(m1,vUv).rgb,smoothstep(0.,.55,df)); c=mix(bl,texture2D(m2,vUv).rgb,smoothstep(.55,1.2,df)); }
      c+=texture2D(b,vUv).rgb*bloom; c*=expo; c+=flash*vec3(.05,.055,.07);
      c*=1.-dot(p*vec2(.9,1.),p*vec2(.9,1.))*.36; c*=1.+.22*walk*(1.-night); c=agx(c); c=mix(c,c*c*(3.-2.*c),.30*walk*(1.-night)); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.+.10*walk); c=mix(c,c*vec3(1.025,1.,.965)+vec3(0.,.002,.005),1.-night*.6);
      float n=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(clamp(c,0.,1.)+(n-.5)*.009,1.); }`,{t:null,a:null,b:null,m1:null,m2:null,d:null,bloom:.05,aoK:1,night:0,soft:0,dof:1,time:0,expo:1,near:1,far:2,foc:1,flash:0,walk:0});mFinal=this.mat(`precision highp float; uniform sampler2D t; uniform vec2 px; uniform float sharp; varying vec2 vUv;
    void main(){ vec3 c=texture2D(t,vUv).rgb, n=texture2D(t,vUv+vec2(0.,px.y)).rgb, s=texture2D(t,vUv-vec2(0.,px.y)).rgb, e=texture2D(t,vUv+vec2(px.x,0.)).rgb, w=texture2D(t,vUv-vec2(px.x,0.)).rgb;
      vec3 mn=min(c,min(min(n,s),min(e,w))), mx=max(c,max(max(n,s),max(e,w)));
      vec3 k=sqrt(clamp(min(mn,1.-mx)/max(mx,vec3(1e-4)),0.,1.))*(-1./mix(8.,5.,sharp));
      gl_FragColor=vec4((c+(n+s+e+w)*k)/(1.+4.*k),1.); }`,{t:null,px:new B,sharp:.5});constructor(e){this.r=e,this.quad.frustumCulled=!1,this.scene.add(this.quad)}mat(e,t){return new q({vertexShader:Yf,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([e,t])=>[e,{value:t}])),depthTest:!1,depthWrite:!1,toneMapped:!1})}size(e,t,n,r){this.w=e,this.h=t,this.ow=n,this.oh=r;for(let e of[this.rt,this.refl,this.ao,this.ao2,this.ldr,this.ldr2,...this.mips,...this.ups])e?.dispose();this.ldr2=null;let i=(e,t,n={})=>new ln(Math.max(1,e|0),Math.max(1,t|0),{type:D,depthBuffer:!1,...n});this.rt=i(e,t,{depthBuffer:!0,samples:this.samples}),this.rt.depthTexture=new oa(e,t,T),this.refl=i(e/2,t/2,{depthBuffer:!0}),this.refl.texture.minFilter=this.refl.texture.magFilter=_,this.ao=i(e/2,t/2,{type:b}),this.ao2=i(e/2,t/2,{type:b}),this.ldr=i(e,t,{type:b}),this.mips=[],this.ups=[];let a=e/2,o=t/2;for(let e=0;e<6&&a>8&&o>8;e++,a/=2,o/=2)this.mips.push(i(a,o)),this.ups.push(i(a,o))}dropEdges(){this.ldr2?.dispose(),this.ldr2=null}drawEdges(e,t,n,r){let i=!this.mEdge;this.mEdge??=this.mat(`precision highp float; uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px,tf; uniform vec3 line,back; uniform float near,far,foc,k,keep,time; varying vec2 vUv;
      float lz(float z){ return near*far/(far-z*(far-near)); }
      vec3 vp(vec2 u){ float z=lz(texture2D(d,u).r); return vec3((u*2.-1.)*tf*z,-z); }
      float bend(vec3 a,vec3 b){ return 1.-abs(dot(normalize(a),normalize(b))); }
      
      float edge(vec2 u,vec2 o){ vec3 P=vp(u); float m=-P.z*tf.y*2.*o.y; vec3 r=vp(u+vec2(o.x,0.))-P, l=P-vp(u-vec2(o.x,0.)), a=vp(u+vec2(0.,o.y))-P, b=P-vp(u-vec2(0.,o.y));
        float weak=mix(.7,.07,smoothstep(.4,2.4,m)); return smoothstep(.012,.09,max(bend(r,l),bend(a,b)))*mix(weak,1.,smoothstep(1.5,9.,max(length(r-l),length(a-b))/m)); }
      void main(){ vec3 c=texture2D(t,vUv).rgb; float z=lz(texture2D(d,vUv).r);
        float e=edge(vUv,px), halo=edge(vUv,px*2.6);
        
        float reach=1.-.93*smoothstep(foc*1.05,foc*2.6,z), close=1.-smoothstep(foc*.7,foc*1.5,z), lum=dot(c,vec3(.2126,.7152,.0722));
        vec3 w=back+line*((e+halo*.3*close)*reach+pow(lum,2.)*keep); w+=vec3(.5,.18,.45)*e*reach*close*.5;
        
        float n=fract(sin(dot(vec2(floor(vUv.y*140.),floor(time*26.)),vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(mix(c,min(w,vec3(1.)),clamp(k*1.7-n*.7,0.,1.)),1.); }`,{t:null,d:null,px:new B,tf:new B,line:new V,back:new V,near:1,far:2,foc:1,k:0,keep:0,time:0}),this.ldr2??=new ln(this.w,this.h,{type:b,depthBuffer:!1});let a=this.mEdge.uniforms,o=Math.tan(e.fov*Math.PI/360);if(a.t.value=this.ldr.texture,a.d.value=this.rt.depthTexture,a.px.value.set(1/this.w,1/this.h),a.tf.value.set(o*e.aspect,o),a.line.value.fromArray(t.line),a.back.value.fromArray(t.back),a.keep.value=t.keep,a.near.value=e.near,a.far.value=e.far,a.foc.value=r,a.k.value=this.edgeK,a.time.value=n%1e3,this.pass(this.mEdge,this.ldr2),i){let e=this.r.properties.get(this.mEdge)?.currentProgram?.diagnostics;if(e&&!e.runnable)throw Error(`shader did not compile`)}return this.ldr2}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t,n){let r=this.r;r.setRenderTarget(this.rt),r.clear(),r.render(e,t);let i=this.rt.depthTexture;if(this.aoOn){let e=this.mAo.uniforms;e.d.value=i,e.px.value.set(1/this.w,1/this.h),e.ip.value.copy(t.projectionMatrixInverse),e.rad.value=n.dist<61?1.4:Math.min(90,Math.min(10,n.dist*.02)+n.dist*.0035),this.pass(this.mAo,this.ao),e=this.mBlur.uniforms,e.t.value=this.ao.texture,e.d.value=i,e.px.value.set(2/this.w,2/this.h),e.near.value=t.near,e.far.value=t.far,this.pass(this.mBlur,this.ao2)}let a=this.rt;this.mips.forEach((e,t)=>{let n=this.mDown.uniforms;n.t.value=a.texture,n.px.value.set(1/a.width,1/a.height),n.first.value=+(t===0),this.pass(this.mDown,e),a=e});let o=this.mips[this.mips.length-1];for(let e=this.mips.length-2;e>=0;e--){let t=this.mUp.uniforms;t.t.value=o.texture,t.b.value=this.mips[e].texture,t.px.value.set(1/o.width,1/o.height),this.pass(this.mUp,this.ups[e]),o=this.ups[e]}let s=this.mGrade.uniforms;s.t.value=this.rt.texture,s.d.value=i,s.a.value=this.ao2.texture,s.b.value=o.texture,s.m1.value=this.mips[0].texture,s.m2.value=(this.mips[1]??this.mips[0]).texture,s.walk.value=+(n.dist<61),s.bloom.value=this.bloomOn?.012+.03*n.night:0,s.aoK.value=this.aoOn?1-.4*n.night:0,s.night.value=n.night,s.soft.value=Math.max(n.night,n.soft),s.dof.value=n.dist<61?0:this.dof*this.dofMax,s.time.value=n.time,s.expo.value=n.expo,s.near.value=t.near,s.far.value=t.far,s.foc.value=n.dist,s.flash.value=n.flash,this.pass(this.mGrade,this.ldr);let c=this.ldr;if(this.edgeK>0&&this.edges)try{c=this.drawEdges(t,this.edges,n.time,n.dist)}catch(e){console.warn(`edge stage off:`,e),this.edges=null,this.edgeK=0,this.edgeFailed=!0}let l=this.mFinal.uniforms;l.t.value=c.texture,l.px.value.set(1/this.w,1/this.h),l.sharp.value=this.sharp,this.pass(this.mFinal,null)}},Zf=[`mini`,`low`,`medium`,`high`],Qf={high:{dpr:2,maxPx:42e5,minScale:.72,ao:!0,refl:!0,samples:4,shadow:4096,city:1,budget:64e7,drops:9e3,dof:1},medium:{dpr:2,maxPx:3e6,minScale:.7,ao:!0,refl:!0,samples:4,shadow:2048,city:.72,budget:32e7,drops:6e3,dof:1},low:{dpr:1.5,maxPx:21e5,minScale:.65,ao:!1,refl:!1,samples:2,shadow:2048,city:.5,budget:16e7,drops:3500,dof:.8},mini:{dpr:1.5,maxPx:15e5,minScale:.55,ao:!1,refl:!1,samples:0,shadow:1024,city:.36,budget:8e7,drops:1800,dof:0}},$f=()=>matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<820;function ep(e){let t=e.toLowerCase(),n=navigator.deviceMemory??8,r=navigator.hardwareConcurrency??4;return/swiftshader|llvmpipe|softpipe|basic render|software/.test(t)?`software`:$f()?/adreno \(tm\) (7[3-9]|8)|apple gpu|immortalis|xclipse/.test(t)&&n>=6?`low`:`mini`:/rtx|gtx|radeon (rx|pro)|geforce|quadro|\barc\b.*[ab]\d{3}|apple m\d/.test(t)?/mx\d{3}|gt \d{3}|gtx (7|9)\d0m/.test(t)?`medium`:`high`:/intel.*(hd graphics|uhd)|mali|adreno|videocore/.test(t)||r<=4||n<=4?`low`:`medium`}var tp={default:{id:`default`,edges:null,overlay:!1,mono:!1},wireframe:{id:`wireframe`,edges:{line:[.2,1,.42],back:[0,.016,.006],keep:.22},overlay:!0,mono:!0}},np={in:.7,out:.45},rp=class extends Error{},ip=class{canvas;r;scene=new Jn;city=new Wf;rig;post;sCam=new uo(-1,1,1,-1,1,2);sRT;sScene=new Jn;onFrame=[];casters=[];fps=60;frameMs=16;night=0;soft=0;exposure=1;time=0;tier=`high`;gpu=``;scale=1;auto=!0;slow=0;fast=0;ceiling=3;settle=0;rCam=new lo;get quality(){return this.tier}flash=0;paused=!1;frustum=new Pi;near=new xf;grass=new Ud;mode=`default`;onMode=[];modeK=0;modeTick=this.onFrame.push(e=>this.fadeMode(e));setMode(e){try{let t=tp[e];if(!t)throw Error(`unknown mode `+e);t.edges&&(this.post.edges=t.edges,this.post.edgeFailed=!1),this.mode=e}catch(e){console.warn(`display mode:`,e),this.mode=`default`}let t=tp[this.mode];for(let e of this.onMode)try{e(t)}catch{}return t}fadeMode(e){if(this.post.edgeFailed){this.post.edgeFailed=!1,this.modeK=0,this.mode!=="default"&&this.setMode(`default`);return}let t=+!!tp[this.mode].edges;this.modeK!==t&&(this.modeK=t?Math.min(1,this.modeK+e/np.in):Math.max(0,this.modeK-e/np.out),this.post.edgeK=this.modeK,this.modeK===0&&this.post.dropEdges())}constructor(e,t=!1){this.canvas=e,this.r=new nu({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.outputColorSpace=Ze,this.r.toneMapping=0,this.r.info.autoReset=!1,this.r.sortObjects=!0;let n=this.r.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);if(this.gpu=String(n.getParameter(r?r.UNMASKED_RENDERER_WEBGL:n.RENDERER)??``),ep(this.gpu)===`software`&&!t)throw this.r.dispose(),new rp(this.gpu);this.post=new Xf(this.r),Z.uNoise.value=Uu(),this.rig=new Jf(e,(e,t)=>this.city.ground(e,t),(e,t)=>this.city.heightData?this.city.height(e,t):5),this.scene.add(this.city.group,this.near.group,this.grass.mesh),this.scene.matrixAutoUpdate=!1;let i=new K(new ma(2,2),new q({uniforms:{...Z,ip:{value:new fn}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec3 vD; uniform mat4 ip; void main(){ vec4 a=ip*vec4(position.xy,1.,1.); vD=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`precision highp float; varying vec3 vD; uniform vec3 uHorizon,uZenith,uFogCol,uSunDir,uSunCol,uMoonDir; uniform float uNight,uMoon,uCloud,uTime,uFlash; uniform vec3 uSkyCol; uniform vec2 uWind; uniform sampler2D uNoise; float fb(vec2 p){ float a=texture2D(uNoise,p*.11).r*.52+texture2D(uNoise,p.yx*.27+.37).r*.27; p+=a*.5; return a+texture2D(uNoise,p*.71+.11).r*.13+texture2D(uNoise,p.yx*1.9).r*.08; } float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);} void main(){ vec3 d=normalize(vD); vec3 c=mix(uFogCol,mix(uHorizon,uZenith,1.-exp(-max(d.y,0.)*4.)),smoothstep(-.02,.10,d.y)); float s=max(dot(d,uSunDir),0.); float disc=pow(s,1800.)*8.; vec3 q=floor(d*420.); float st=step(.9975,h(q)); c+=st*uNight*(1.-uCloud)*.5*smoothstep(0.,.2,d.y); c+=vec3(.8,.85,1.)*smoothstep(.99985,.9999,dot(d,uMoonDir))*uNight*2.*uMoon; float dens=0.; if(d.y>.004){ vec2 p=d.xz/(d.y+.20)*.80+uWind*uTime*.0016; float n=fb(p), t=mix(.80,.20,pow(uCloud,.8)); dens=smoothstep(t,t+mix(.16,.34,uCloud),n); float n2=fb(p+uSunDir.xz*.10), n3=fb(p*.5+3.); float li=clamp(.55+(n-n2)*3.2-(n-t)*mix(.9,.25,uCloud),0.,1.); vec3 lo=mix(uSkyCol*1.02,uHorizon*.86,.45)*mix(1.,.80+.36*n3,uCloud), hi=uSkyCol*1.25+uSunCol*.34+uHorizon*.15; vec3 cc=mix(lo,hi,li); cc+=uSunCol*pow(s,14.)*.30*(1.-dens*.7); cc+=uFlash*.6; dens*=smoothstep(.004,.11,d.y)*.96; c=mix(c,cc,dens); } c+=uSunCol*(disc*(1.-dens)+pow(s,24.)*.12)*(1.-uCloud*.6); gl_FragColor=vec4(c,1.); }`}));i.frustumCulled=!1,i.renderOrder=-100,i.onBeforeRender=(e,t,n)=>{i.material.uniforms.ip.value.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse)},this.scene.add(i),addEventListener(`resize`,()=>this.resize()),new ResizeObserver(()=>this.resize()).observe(e.parentElement)}setShadow(e){this.sRT?.dispose(),this.sRT=new ln(e,e,{depthBuffer:!0});let t=new oa(e,e,T);t.compareFunction=515,t.minFilter=t.magFilter=_,this.sRT.depthTexture=t,Z.uShadowMap.value=t,Z.uShadowTexel.value=1/e,this.r.setRenderTarget(this.sRT),this.r.clear(),this.r.setRenderTarget(null)}setQuality(e){this.auto=e===`auto`;let t=e===`auto`?ep(this.gpu):e;this.ceiling=3,this.apply(t===`software`?`mini`:t)}apply(e){let t=Qf[e];this.tier=e,this.post.aoOn=t.ao,this.post.reflOn=t.refl,this.post.dofMax=t.dof,this.city.quality=t.city,this.city.budget=t.budget,Kd.uA2C.value=+!!t.samples,this.near.lite=e===`mini`||e===`low`,this.sRT?.width!==t.shadow&&this.setShadow(t.shadow),this.scale=1,this.slow=this.fast=0,this.settle=performance.now()+2500,this.sDirty=!0,this.resize()}pxBudget=null;resize(){let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),r=Qf[this.tier],i=Math.min(devicePixelRatio,r.dpr),a=Math.round(t*i),o=Math.round(n*i),s=Math.min(1,Math.sqrt((this.pxBudget??r.maxPx)/(a*o)))*this.scale,c=Math.max(2,Math.round(a*s)),l=Math.max(2,Math.round(o*s));this.post.samples=r.samples>2&&c*l>33e5?2:r.samples,this.r.setPixelRatio(i),this.r.setSize(t,n,!1),this.post.sharp=s<.99?.75:.4,this.post.size(c,l,a,o),this.rig.resize(t,n),Z.uPx.value=2*Math.tan(this.rig.cam.fov*Math.PI/360)/l,Z.uRes.value.set(c,l),Z.uReflTex.value=this.post.refl.texture}diag(){return`${this.gpu.replace(/^ANGLE \((.*)\)$/,`$1`).replace(/ \(0x[0-9A-Fa-f]+\)/g,``).replace(/Direct3D11 vs_\S+ ps_\S+,?\s*/,`D3D11 `).slice(0,90)} · ${this.tier}${this.auto?` (auto)`:``} · ${this.post.w}×${this.post.h} → ${this.post.ow}×${this.post.oh} · ${Math.round(this.fps)} fps`}get mpp(){return this.rig.pose.dist*2*Math.tan(this.rig.cam.fov*Math.PI/360)/this.canvas.clientHeight}sDirty=!0;sKey=``;sAge=0;rTick=0;shadow(){let e=(Z.uSunCol.value.x+Z.uSunCol.value.y)*.5>.06;if(Z.uShadowOn.value=+!!e,!e)return;let t=this.rig.pose,n=Z.uSunDir.value,r=`${Math.round(t.x/(t.dist*.02))},${Math.round(t.z/(t.dist*.02))},${Math.round(Math.log(t.dist)*30)},${Math.round(t.az/3)},${Math.round(t.tilt/3)},${n.x.toFixed(3)},${n.y.toFixed(3)},${this.city.casters.length},${this.city.built}`;if(r===this.sKey&&!this.sDirty&&++this.sAge<24)return;this.sKey=r,this.sDirty=!1,this.sAge=0;let i=this.rig.low?95:Math.min(Math.max(420,t.dist*.44),14e3)*Math.max(1,this.rig.cam.aspect*.62),a=this.sCam,o=this.rig.focus,s=t.az*Math.PI/180,c=Math.cos(t.tilt*Math.PI/180)*i*.3,l=o.x+Math.sin(s)*c,u=o.z-Math.cos(s)*c;a.left=a.bottom=-i,a.right=a.top=i,a.near=10,a.far=i*6+4e3;let d=this.rig.low?this.rig.cam.position.y:0;a.position.set(l+n.x*(i*3+1e3),d+n.y*(i*3+1e3),u+n.z*(i*3+1e3)),a.up.set(0,1,0),a.lookAt(l,d,u),a.updateMatrixWorld(!0),a.updateProjectionMatrix();let f=2*i/this.sRT.width,p=new V(0,0,0).applyMatrix4(a.matrixWorldInverse),m=p.x-Math.round(p.x/f)*f,h=p.y-Math.round(p.y/f)*f,g=new V().setFromMatrixColumn(a.matrixWorld,0),_=new V().setFromMatrixColumn(a.matrixWorld,1);a.position.addScaledVector(g,m).addScaledVector(_,h),a.updateMatrixWorld(!0),Z.uShadowMat.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Z.uShadowWorld.value=f,Z.uShadowTexel.value=(this.rig.low?.6:1)/this.sRT.width,this.drawList([...this.city.casters,...this.near.casters.filter(e=>e.visible),...this.casters.filter(e=>e.visible)],a,this.sRT,!0)}drawList(e,t,n,r){let i=[];for(let t of e)i.push([t,t.material,t.visible]),r&&(t.material=t.userData.depth??Pf),t.visible=!0;this.sScene.children=e,this.sScene.matrixWorldAutoUpdate=!1,this.r.setRenderTarget(n),this.r.clear(),this.r.render(this.sScene,t),this.sScene.children=[];for(let[e,t,n]of i)e.material=t,e.visible=n}reflect(){let e=this.post.reflOn&&this.rig.pose.dist<3e4&&this.city.waterInView;if(Z.uReflOn.value=+!!e,!e||++this.rTick%2)return;let t=this.rig.cam,n=this.rCam,r=Z.uTide.value;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld.set(1,0,0,0,0,-1,0,2*r,0,0,1,0,0,0,0,1).multiply(t.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.set(1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1).multiply(t.projectionMatrix),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let i=new Set,a=[...this.city.casters,...this.city.lights,...this.casters.filter(e=>e.visible)].filter(e=>!e.userData.n&&!i.has(e)&&i.add(e)),o=this.r.getClearColor(new U),s=this.r.getClearAlpha();this.r.setClearColor(0,0),Z.uRefl.value=1,this.drawList(a,n,this.post.refl,!1),Z.uRefl.value=0,this.r.setClearColor(o,s)}frame(e,t){this.time+=e,Z.uTime.value=this.time%3600,this.r.info.reset(),this.rig.update(e);let n=this.rig.cam;this.frustum.setFromProjectionMatrix(new fn().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),Z.uFocusDist.value=this.rig.walk?1600:this.rig.pose.dist,this.near.update(this.rig.low&&this.city.showTrees,n.position,()=>this.city.nearTrees(n.position),this.r),this.rig.low&&Cf(this.r,this.tier===`high`||this.tier===`medium`?1024:512),this.grass.update(this.rig.low&&this.city.photo.on,n,(e,t,r)=>this.city.photo.bind(e,!1,t,r,n)),this.city.update(n,this.frustum,this.rig.focus);for(let n of this.onFrame)n(e,t);let r=[];if(this.only)for(let e of this.scene.children)e.visible&&!this.only.has(e)&&e!==this.city.group&&e.renderOrder!==-100&&(e.visible=!1,r.push(e));this.only?Z.uShadowOn.value=0:this.shadow(),this.reflect(),this.post.render(this.scene,n,{night:this.night,soft:this.soft,dist:this.rig.pose.dist,time:t/1e3,expo:this.exposure,flash:this.flash});for(let e of r)e.visible=!0}only=null;alone(e){this.only=e&&new Set(e),this.city.landOnly=!!e,this.sDirty=!0,document.body.classList.toggle(`maponly`,!!e)}manual=!1;start(){let e=performance.now(),t=0,n=0,r=()=>{if(requestAnimationFrame(r),document.hidden||this.manual){e=performance.now(),t=n=0;return}let i=performance.now(),a=i-e;e=i;let o=Math.min(.1,a/1e3);t+=a,n++,t>500&&(this.fps=n*1e3/t,this.frameMs=t/n,t=0,n=0,this.adapt(i)),this.frame(o,i)};r()}cap=1;capUntil=0;raisedAt=0;dire=0;adapt(e){if(!this.auto||e<this.settle||this.city.pending>6)return;let t=Qf[this.tier],n=Zf.indexOf(this.tier);this.frameMs>20?(this.slow+=this.frameMs>45?2:1,this.fast=0):this.frameMs<17.6?(this.fast++,this.slow=Math.max(0,this.slow-1)):(this.slow=Math.max(0,this.slow-1),this.fast=0),e>this.capUntil&&(this.cap=1),this.slow>=5?(this.slow=0,e-this.raisedAt<9e3&&(this.cap=this.scale-.1,this.capUntil=e+18e4),this.scale>t.minScale+.01?(this.scale=Math.max(t.minScale,this.scale-.1),this.settle=e+1500,this.resize()):n>0&&this.frameMs>36&&++this.dire>=3&&(this.dire=0,this.ceiling=n-1,this.apply(Zf[n-1]))):this.fast>=24&&(this.fast=0,this.dire=0,this.scale<Math.min(1,this.cap)-.01?(this.scale=Math.min(1,this.scale+.1),this.raisedAt=e,this.settle=e+1500,this.resize()):this.scale>=.99&&n<this.ceiling&&this.apply(Zf[n+1]))}},ap=Math.PI/180;function op(e,n=t.lat,r=t.lon){let i=e/864e5-10957.5,a=(357.529+.98560028*i)*ap,o=(280.459+.98564736*i+1.915*Math.sin(a)+.02*Math.sin(2*a))*ap,s=(23.439-36e-8*i)*ap,c=((18.697374558+24.06570982441908*i)*15+r)*ap,l=(e,t)=>{let r=c-e,i=n*ap,a=Math.asin(Math.sin(i)*Math.sin(t)+Math.cos(i)*Math.cos(t)*Math.cos(r)),o=Math.atan2(-Math.sin(r),Math.tan(t)*Math.cos(i)-Math.sin(i)*Math.cos(r));return{alt:a/ap,az:(o/ap%360+360)%360}},u=(e,t)=>[Math.atan2(Math.sin(e)*Math.cos(s)-Math.tan(t)*Math.sin(s),Math.cos(e)),Math.asin(Math.sin(t)*Math.cos(s)+Math.cos(t)*Math.sin(s)*Math.sin(e))],d=218.316+13.176396*i,f=(134.963+13.064993*i)*ap,p=(93.272+13.22935*i)*ap,m=(d+6.289*Math.sin(f))*ap,h=5.128*Math.sin(p)*ap,g=(m-o)/(2*Math.PI)%1;return g<0&&(g+=1),{sun:l(...u(o,0)),moon:l(...u(m,h)),phase:g,illum:(1-Math.cos(g*2*Math.PI))/2}}var sp=(e,t,n)=>n.set(Math.cos(e*ap)*Math.sin(t*ap),Math.sin(e*ap),-Math.cos(e*ap)*Math.cos(t*ap)),cp=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},lp=[{a:-20,sun:[0,0,0],sky:[.014,.021,.042],gnd:[.016,.014,.016],hor:[.02,.026,.046],zen:[.004,.008,.02]},{a:-11,sun:[0,0,0],sky:[.024,.035,.07],gnd:[.024,.023,.032],hor:[.06,.064,.115],zen:[.012,.022,.058]},{a:-5,sun:[.1,.055,.07],sky:[.085,.115,.215],gnd:[.05,.043,.055],hor:[.46,.27,.25],zen:[.05,.09,.22]},{a:-.5,sun:[2.1,.86,.36],sky:[.12,.165,.3],gnd:[.12,.085,.075],hor:[.95,.5,.3],zen:[.11,.2,.44]},{a:4,sun:[4.2,2.05,.92],sky:[.185,.235,.295],gnd:[.185,.135,.1],hor:[.98,.7,.49],zen:[.22,.36,.58]},{a:12,sun:[3.5,2.45,1.55],sky:[.31,.37,.46],gnd:[.22,.19,.17],hor:[.9,.8,.68],zen:[.28,.47,.7]},{a:28,sun:[2.95,2.48,1.92],sky:[.38,.46,.56],gnd:[.27,.245,.215],hor:[.8,.85,.88],zen:[.28,.51,.77]},{a:60,sun:[2.7,2.46,2.1],sky:[.45,.55,.66],gnd:[.3,.28,.25],hor:[.78,.86,.92],zen:[.26,.5,.78]}];function up(e,t,n){let{sun:r,moon:i,illum:a,phase:o}=op(e),s=r.alt,c=0;for(;c<lp.length-2&&lp[c+1].a<s;)c++;let l=lp[c],u=lp[c+1],d=Math.min(1,Math.max(0,(s-l.a)/(u.a-l.a))),f=e=>l[e].map((t,n)=>t+(u[e][n]-t)*d),p=Math.min(1,t.cloud??.25),m=cp(.55,1,p),h=Math.max(m,Math.min(1,(t.precipMmH??0)*.35)),g=f(`sun`),_=f(`sky`),v=f(`gnd`),y=f(`hor`),b=f(`zen`),x=cp(-4,10,s),S=e=>e[0]*.3+e[1]*.59+e[2]*.11,C=(e,t,n=1)=>{let r=S(e);return e.map((e,i)=>(e+(r*[.96,1,1.05][i]-e)*t)*n)};sp(Math.max(s,3.2),r.az,Z.uSunDir.value);let w=1-h*.86;Z.uSunCol.value.fromArray(C(g,h*.8,w));let T=1+h*.5*x;Z.uSkyCol.value.fromArray(C(_,h*.75,T)),Z.uGndCol.value.fromArray(C(v,h*.6,1+h*.25)),Z.uHorizon.value.fromArray(C(y,h*.85,1-h*.2)),Z.uZenith.value.fromArray(C(b,h*.85,1+h*.2*x));let E=.34*cp(9,1,s)*cp(-12,-4,s),D=C(y,h*.8+.1,.92-h*.12).map((e,t)=>e*(.72-E)+b[t]*(.28+E));Z.uFogCol.value.fromArray(D);let O=t.visibilityM??16e3;Z.uHaze.value=Math.min(.9,cp(9e3,400,O)*.85+(t.wx===`fog`?.15:0)),Z.uFogDen.value=16e-6+cp(12e3,500,O)*22e-5+h*8e-6,sp(i.alt,i.az,Z.uMoonDir.value),Z.uMoon.value=cp(-2,12,i.alt)*a*(1-h*.9)*(1-x);let k=cp(3.5,-3.5,s+(h>.6?-2.5:0));Z.uLamps.value=k,Z.uNight.value=cp(0,-10,s),Z.uCloud.value=p,Z.uLeaf.value=n.leaf,Z.uAutumn.value=n.autumn,Z.uSpring.value=n.spring,Z.uGrass.value=n.grass,Z.uSnow.value=n.snow,Z.uWet.value=n.wet,Z.uWave.value=Math.min(1,(t.windMps??3)/13);let A=((t.windDir??230)+180)*ap;return Z.uWind.value.set(Math.sin(A),-Math.cos(A)),{alt:s,night:Z.uNight.value,sunAlt:s,phase:o}}function dp(e,t=n.seasons??`north`){if(t===`evergreen`)return{leaf:1,autumn:0,spring:0,grass:1};let r=new Date(e),i=(Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate())-Date.UTC(r.getUTCFullYear(),0,1))/864e5+1;if(t===`south`&&(i=(i+182)%365+1),t===`mediterranean`)return{leaf:1,autumn:0,spring:cp(45,70,i)*(1-cp(105,130,i)),grass:i<200?1-cp(125,165,i):cp(305,350,i)};let a=cp(108,140,i),o=1-cp(298,332,i);return{leaf:Math.max(0,Math.min(a,o)),autumn:cp(262,292,i),spring:cp(104,118,i)*(1-cp(125,148,i)),grass:Math.min(cp(88,122,i),1-cp(305,345,i)*.85)}}var fp=class{en;fall;clouds=[];radar;rain=0;snow=0;fm;lightning=0;next=0;cloudsOn=!0;constructor(e){this.en=e;let t=9e3,n=new fo,r=new ma(1,1);n.index=r.index,n.setAttribute(`position`,r.getAttribute(`position`));let i=new Float32Array(t*4);for(let e=0;e<i.length;e++)i[e]=Math.random();n.setAttribute(`seed`,new Si(i,4)),n.instanceCount=t,this.fm=new q({transparent:!0,depthWrite:!1,uniforms:{...Z,uRain:{value:0},uSnowF:{value:0},uC:{value:new V},uR:{value:1e3},uRt:{value:new V},uUp:{value:new V}},vertexShader:Hu+`attribute vec4 seed; uniform float uRain,uSnowF,uR; uniform vec2 uWind; uniform vec3 uC,uRt,uUp; varying vec2 vU; varying float vA; varying float vS; void main(){ float isS=step(seed.w,uSnowF/max(uSnowF+uRain,.001)); float amt=max(uRain,uSnowF); vS=isS; float sp=mix(.55,.11,isS); float t=fract(seed.y-uTime*sp*(.85+.3*seed.w)); vec3 p=vec3(seed.x-.5,t,seed.z-.5); p.xz+=uWind*(1.-t)*mix(.10,.16,isS); p.x+=isS*sin(uTime*.9+seed.w*40.)*.012; vec3 base=floor(uC/(2.*uR))*0.; p.xz=fract(p.xz+.5-uC.xz/(2.*uR))-.5; p*=vec3(2.*uR,uR*.9,2.*uR); vec3 w=p+vec3(uC.x,0.,uC.z); vec3 dir=normalize(mix(vec3(uWind.x*.18,-1.,uWind.y*.18),uUp*-1.,isS)); vec3 side=normalize(cross(dir,normalize(cameraPosition-w))); float L=mix(uR*.030,uR*.0034,isS),W=mix(uR*.0007,uR*.0034,isS); vec3 v=w+dir*position.y*L+side*position.x*W; vU=position.xy*2.; vA=step(seed.x*.999+.0005,amt)*smoothstep(0.,.08,t)*smoothstep(1.,.85,t); gl_Position=projectionMatrix*viewMatrix*vec4(v,1.); }`,fragmentShader:Vu+`varying vec2 vU; varying float vA,vS; void main(){ float a=mix(1.-abs(vU.x),smoothstep(1.,.1,length(vU)),vS)*vA; vec3 c=mix(vec3(.72,.78,.86),vec3(.96,.97,1.),vS)*(uSkyCol*1.5+uSunCol*.12+vec3(1.,.8,.6)*uLamps*.10); gl_FragColor=vec4(c,a*mix(.34,.85,vS)); }`}),this.fall=new K(n,this.fm),this.fall.frustumCulled=!1,this.fall.renderOrder=70,e.scene.add(this.fall);for(let t=0;t<5;t++){let n=new K(new ma(16e4,16e4).rotateX(-Math.PI/2),new q({transparent:!0,depthWrite:!1,side:2,uniforms:{...Z,uK:{value:t/4},uVis:{value:0}},vertexShader:`varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Vu+`varying vec3 vW; uniform float uK,uVis; void main(){ float c=cloudAt(vW.xz); float d=noise(vW.xz*.00042+uCloudOff*5.)*.5+noise(vW.xz*.0011+uCloudOff*8.)*.3; float a=smoothstep(uK*.55+.12,uK*.55+.62,c*.95+d*.42-.22); float l=mix(.62,1.05,uK); vec3 col=(uSunCol*.30*max(uSunDir.y+.12,0.)+uSkyCol*.85+vec3(1.,.7,.45)*uLamps*.015)*l; float ctr=smoothstep(uFocusDist*.12,uFocusDist*.42,distance(vW.xz,cameraPosition.xz+normalize(vW.xz-cameraPosition.xz+1e-3)*0.)); gl_FragColor=vec4(col,a*uVis*.34); }`}));n.position.y=1500+t*130,n.frustumCulled=!1,n.renderOrder=55+t,e.scene.add(n),this.clouds.push(n)}this.radar=new K(new ma(1,1).rotateX(-Math.PI/2),new q({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{t:{value:null}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; void main(){ vec4 c=texture2D(t,vUv); gl_FragColor=vec4(c.rgb*.9,c.a*.5); }`})),this.radar.visible=!1,this.radar.renderOrder=48,this.radar.frustumCulled=!1,e.scene.add(this.radar)}update(e,t){let n=this.en.rig.pose,r=this.en.rig.focus,i=this.fm.uniforms,a=Math.min(Math.max(n.dist*.3,180),2600),o=1-Math.min(1,Math.max(0,(n.dist-14e3)/22e3)),s=1-Math.exp(-e);i.uRain.value+=(this.rain*o-i.uRain.value)*s,i.uSnowF.value+=(this.snow*o-i.uSnowF.value)*s,this.fall.visible=i.uRain.value+i.uSnowF.value>.01,i.uR.value=a,i.uC.value.copy(r),i.uUp.value.setFromMatrixColumn(this.en.rig.cam.matrixWorld,1),this.fall.geometry.instanceCount=Qf[this.en.tier].drops;let c=Math.min(18,t.windMps??4)*55e-6*2.2;Z.uCloudOff.value.x-=Z.uWind.value.x*c*e,Z.uCloudOff.value.y-=Z.uWind.value.y*c*e;let l=this.cloudsOn?Math.min(1,Math.max(0,(n.dist-12e3)/26e3)):0;for(let e of this.clouds)e.visible=l>.01&&Z.uCloud.value>.04,e.material.uniforms.uVis.value=l;this.lightning>0&&performance.now()>this.next&&(this.next=performance.now()+(3e3+Math.random()*14e3)/this.lightning,this.en.flash=1),this.en.flash*=Math.exp(-e*9),Z.uFlash.value=this.en.flash*.35}},pp=`modulepreload`,mp=function(e,t){return new URL(e,t).href},hp={},gp={},_p=function(e){return e.pathname.endsWith(`.css`)},vp=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},yp=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=mp(t,n);let r=s(t),i=_p(r);return vp(hp,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?gp[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:pp,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete gp[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(gp[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},bp=class{entities=new Map;events=new Map;env=new Map;obs=new Map;health=new Map;skew=0;connected=!1;lastMsg=0;es=null;wait=1e3;onEntity=[];onDrop=[];onStatic=[];onEvents=[];onEnv=[];onObs=[];onState=[];onReset=[];now(){return Date.now()+this.skew}get(e){return this.env.get(e)?.value}start(){yp(()=>import(`./still-D8v4FjbR.js`).then(e=>e.still(e=>{e.up?this.snapshot(e):this.delta(e,!1),this.state(!0)})),__vite__mapDeps([0,1]),import.meta.url)}dog=0;state(e){e!==this.connected&&(this.connected=e,this.onState.forEach(e=>e()))}clock(e){let t=e-Date.now();this.skew=this.skew?this.skew*.9+t*.1:t}snapshot(e){let t=new Set((e.up??[]).map(e=>e.id));for(let e of[...this.entities.keys()])t.has(e)||(this.entities.delete(e),this.onDrop.forEach(t=>t(e)));this.events.clear(),this.obs.clear(),this.env.clear(),this.lastMsg=Date.now(),this.delta(e,!0)}delta(e,t){this.clock(e.now);let n=!1;for(let t of e.up??[])this.entities.set(t.id,t),this.onEntity.forEach(e=>e(t,!0)),n=!0;for(let t of e.add??[]){let e=this.entities.has(t.id);this.entities.set(t.id,t),this.onEntity.forEach(n=>n(t,!e)),n=!0}for(let t of e.patch??[]){let e=this.entities.get(t.id);if(e){for(let[n,r]of Object.entries(t))r===null?delete e[n]:e[n]=r;this.onEntity.forEach(t=>t(e,!1)),(t.props||t.lat!==void 0)&&(n=!0)}}for(let t of e.del??[])this.entities.delete(t),this.onDrop.forEach(e=>e(t)),n=!0;let r=[];for(let t of e.ev??[])this.events.has(t.id)||r.push(t),this.events.set(t.id,t);for(let t of e.evDel??[])this.events.delete(t);(e.ev||e.evDel||t)&&this.onEvents.forEach(e=>e(r,t));for(let t of e.env??[])this.env.set(t.key,t),this.onEnv.forEach(e=>e(t.key));for(let t of e.obs??[])this.obs.set(t.id,t);for(let t of e.obsDel??[])this.obs.delete(t);(e.obs||e.obsDel||t)&&this.onObs.forEach(e=>e());for(let t of e.health??[])this.health.set(t.id,t);n&&this.onStatic.forEach(e=>e())}};function xp(e,t,n,r,i,a,o){let s=1e9;for(let c of a){if(c===o||c.fx*n+c.fz*r<.3)continue;let a=c.x-e,l=c.z-t,u=a*n+l*r;u<=0||u>60+i||Math.abs(l*n-a*r)<1.9+u*.03&&(s=Math.min(s,u-i-c.half))}return s}function Sp(e,t,n,r,i,a,o){let s=i;for(let i of o){let o=i.x-e,c=i.z-t,l=o*n+c*r;if(l<-9||l>16)continue;let u=o*r-c*n;if(u<.4||u>6)continue;let d=.9+Math.abs(i.fx*r-i.fz*n)*(i.half-.9);s=Math.min(s,u-d-a/2-.25)}return Math.max(-1.2,s)}var Cp=class{p=[];n=[];c=[];g=[];tri(e,t,n,r,i,a){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=Math.hypot(c[0],c[1],c[2])||1;for(let o of[e,t,n])this.p.push(...o),this.n.push(c[0]/l,c[1]/l,c[2]/l),this.c.push(...r,i),this.g.push(a)}quad(e,t,n,r,i,a=0,o=0){return this.tri(e,t,n,i,a,o),this.tri(e,n,r,i,a,o),this}box(e,t,n,r,i,a,o,s={}){let c=new U(o),l=[c.r,c.g,c.b],{tint:u=0,glow:d=0,tx:f=0,tz:p=0,dz:m=0}=s,h=r/2,g=a/2,_=[e-h,t,n-g],v=[e+h,t,n-g],y=[e+h,t,n+g],b=[e-h,t,n+g],x=[e-h+f,t+i,n-g+p+m],S=[e+h-f,t+i,n-g+p+m],C=[e+h-f,t+i,n+g-p+m],w=[e-h+f,t+i,n+g-p+m];return this.quad(x,w,C,S,l,u,d),this.quad(_,x,S,v,l,u,d),this.quad(v,S,C,y,l,u,d),this.quad(y,C,w,b,l,u,d),this.quad(b,w,x,_,l,u,d),this}tube(e,t,n,r,i={}){for(let a=0;a<t.length-1;a++)for(let o=0;o<n;o++){let s=(t,r)=>{let i=r/n*Math.PI*2;return[e+Math.sin(i)*t[1],t[2]+Math.cos(i)*t[1]*(t[3]??1),t[0]]},c=new U(typeof r==`string`?r:r(a,o));this.quad(s(t[a],o),s(t[a+1],o),s(t[a+1],o+1),s(t[a],o+1),[c.r,c.g,c.b],typeof i.tint==`function`?i.tint(a,o):i.tint??0,i.glow?.(a,o)??0)}return this}flat(e,t,n,r=0){let i=new U(n),a=[i.r,i.g,i.b];for(let n=1;n<e.length-1;n++){this.tri(e[0],e[n+1],e[n],a,r,0);let i=e=>[e[0],e[1]-t,e[2]];this.tri(i(e[0]),i(e[n]),i(e[n+1]),a,r,0)}return this}fin(e,t,n=0){let r=new U(t),i=[r.r,r.g,r.b];for(let t=1;t<e.length-1;t++)this.tri(e[0],e[t],e[t+1],i,n,0),this.tri(e[0],e[t+1],e[t],i,n,0);return this}build(){let e=new G;return e.setAttribute(`position`,new W(this.p,3)),e.setAttribute(`normal`,new W(this.n,3)),e.setAttribute(`col`,new W(this.c,4)),e.setAttribute(`glow`,new W(this.g,1)),e.computeBoundingBox(),e}},wp=`#20262c`,Tp=`#2b2d30`,Ep=`#f1efe9`;function Dp(e,t,n,r,i,a=`#8d9194`){let o=new Cp;o.box(0,.3,0,t*.8,.8,e*.94,Tp),o.box(0,1,0,t,n-1.25,e,r,{tint:i===`full`?.85:0}),o.box(0,n-.25,0,t,.45,e,a,{tx:.45,tz:.2}),o.box(0,n*.5,0,t+.06,n*.24,e*.95,wp,{glow:1}),i===`stripe`&&o.box(0,1.15,0,t+.08,.5,e*.995,`#ffffff`,{tint:1}),o.box(0,n*.46,-e/2-.04,t*.8,n*.3,.1,wp),o.box(-t*.3,1.2,-e/2-.06,.4,.3,.14,`#fff`,{glow:2}).box(t*.3,1.2,-e/2-.06,.4,.3,.14,`#fff`,{glow:2}),o.box(-t*.3,1.2,e/2+.06,.4,.3,.14,`#a00`,{glow:3}).box(t*.3,1.2,e/2+.06,.4,.3,.14,`#a00`,{glow:3});for(let r of[-.28,0,.28])o.box(0,n+.12,r*e,t*.5,.28,e*.12,`#73777a`);return o}function Op(e,t,n){let r=new Cp,i=t?[[-e*.21,e*.56],[e*.295,e*.39]]:[[0,e]];t&&r.box(0,.6,e*.085,2.3,2.4,1.2,`#333`);for(let[e,t]of i)r.box(0,.25,e,2.45,.75,t*.98,Tp),r.box(0,.7,e,2.55,2.25,t,Ep,{tint:0}),r.box(0,.75,e,2.6,.62,t*1.002,`#ffffff`,{tint:n}),r.box(0,1.55,e,2.6,.95,t*.96,wp,{glow:1}),r.box(0,2.95,e,2.4,.22,t*.94,`#ffffff`,{tint:n*.8,tx:.15}),r.box(0,3.15,e+t*.12,1.5,.28,t*.2,`#8a8d8f`);r.box(0,1.35,-e/2-.03,2.3,1.35,.08,wp),r.box(0,2.6,-e/2-.05,1.7,.28,.08,`#f5a623`,{glow:1});for(let t of[-.9,.9])r.box(t,.75,-e/2-.05,.35,.25,.1,`#fff`,{glow:2}).box(t,.9,e/2+.05,.3,.35,.1,`#a00`,{glow:3});return r}function kp(e,t,n,r,i={}){let a=new Cp,o=n+1.2;a.tube(0,[[-e/2,n*.08,o-n*.18],[-e*.47,n*.55,o-n*.08],[-e*.42,n*.88,o],[-e*.36,n,o],[e*.22,n,o],[e*.38,n*.62,o+n*.25],[e/2,n*.12,o+n*.55]],10,(e,t)=>e===1&&(t===0||t===9)?wp:t>=4&&t<=5?`#c9cdd0`:Ep,{tint:e=>e>=5?.9:0,glow:(e,t)=>+((t===2||t===7)&&e>=2&&e<=4)});let s=e*.17,c=s*.3,l=t*.23,u=-e*.1;for(let d of[-1,1]){a.flat(d>0?[[0,o-n*.5,u],[0,o-n*.5,u+s],[d*t/2,o+n*.15,u+l+c],[d*t/2,o+n*.15,u+l]]:[[0,o-n*.5,u],[d*t/2,o+n*.15,u+l],[d*t/2,o+n*.15,u+l+c],[0,o-n*.5,u+s]],n*.14,`#cdd1d4`),a.box(d*t/2,o+n*.1,u+l+c*.4,.5,.5,.8,`#fff`,{glow:d<0?4:5});let f=i.tTail?o+n*3.1:o+n*.5,p=t*.17,m=e*.37;if(a.flat(d>0?[[0,f,m],[0,f,m+s*.5],[d*p,f,m+s*.7],[d*p,f,m+s*.45]]:[[0,f,m],[d*p,f,m+s*.45],[d*p,f,m+s*.7],[0,f,m+s*.5]],n*.1,`#cdd1d4`),i.tProp)a.tube(d*t*.2,[[u-2.2,.15,o+n*.2],[u-1.6,n*.42,o+n*.2],[u+s*.5,n*.36,o+n*.2]],8,`#d9dcde`),a.tube(d*t*.2,[[u-1.9,1.9,o+n*.2],[u-1.85,.1,o+n*.2]],10,`#7c8084`);else if(i.tTail)a.tube(d*n*1.5,[[e*.2,n*.4,o+n*.5],[e*.26,n*.48,o+n*.5],[e*.36,n*.3,o+n*.5]],8,`#d4d7d9`,{tint:.4});else for(let i=0;i<r/2;i++){let r=d*t*(.17+i*.13),s=u+l*(.36+i*.26)-e*.03;a.tube(r,[[s-n*.95,n*.5,o-n*.85],[s-n*.5,n*.58,o-n*.85],[s+n*.6,n*.46,o-n*.85],[s+n*1.1,n*.2,o-n*.85]],9,`#d9dcdf`,{tint:.35})}}return a.fin([[0,o+n*.5,e*.28],[0,o+n*3.3,e*.44],[0,o+n*3.3,e*.5],[0,o+n*.6,e*.45]],Ep,1),a.box(0,o-n-.15,0,.5,.3,.8,`#f33`,{glow:6}).box(0,o+n,-e*.05,.4,.3,.6,`#fff`,{glow:6}),a.box(0,o-n*.3,-e*.49,n*.5,.3,.4,`#fff`,{glow:2}),i.hump&&a.box(0,o+n*.55,-e*.3,n*1.2,n*.75,e*.26,Ep,{tx:n*.3,tz:2.5}),a}function Ap(e,t,n,r,i,a=0,o=.28){let s=new U(i),c=[s.r,s.g,s.b],l=t/2,u=[];for(let e=0;e<=6;e++){let i=e/6;u.push([n/2*Math.sqrt(1-(1-i)**2),r*(1+.28*(1-i)**2),-t/2+i*t*o])}u.push([n/2,r,l]);for(let n=0;n<u.length-1;n++){let[r,i]=[u[n],u[n+1]],s=e=>[e[0]*.8,-1.5,e[2]+(e[2]<-t/2+t*o?t*.02:0)];e.quad(r,i,s(i),s(r),c,a);let l=e=>[-e[0],e[1],e[2]];e.quad(l(i),l(r),l(s(r)),l(s(i)),c,a),e.quad(r,l(r),l(i),i,[.42,.38,.33],0)}e.quad([n/2,r,l],[-n/2,r,l],[-n*.4,-1.5,l],[n*.4,-1.5,l],c,a)}function jp(){let e=new Cp;for(let t of[-2.9,2.9])e.box(t,-1,0,2,2.6,30,`#1f3d63`,{tz:.6});return e.box(0,1.2,.5,8.6,.7,29,`#e9e7e0`,{tz:-.4}),e.box(0,1.9,1.5,7.8,2.5,22,`#f3f1ea`,{tint:0}),e.box(0,2.5,1.5,7.9,1.1,20.5,wp,{glow:1}),e.box(0,4.4,3,6.8,.3,18,`#ffffff`,{tint:1}),e.box(0,4.7,-3.2,5.2,2.1,6,`#f3f1ea`,{tz:.5,tx:.2}),e.box(0,5.3,-3.4,5.3,1,5.6,wp,{glow:1}),e.box(0,6.8,-2.5,.25,3,.25,`#ddd`).box(0,9.6,-2.5,.5,.4,.5,`#fff`,{glow:6}),e.box(-4.2,2.6,-10,.4,.4,.6,`#f00`,{glow:4}).box(4.2,2.6,-10,.4,.4,.6,`#0f0`,{glow:5}),e}function Mp(){let e=new Cp;Ap(e,100,15,5,`#27374a`,.5);let t=[`#9a4434`,`#35627f`,`#c08a3a`,`#4b7256`,`#7d8387`,`#a8a294`,`#5d3f55`],n=0;for(let r=-34;r<34;r+=6.2)for(let i=-5.2;i<=5.3;i+=2.6){let a=2+n*7%4;for(let o=0;o<a;o++)e.box(i,5+o*1.35,r,2.4,1.25,5.6,t[(n*5+o*3)%t.length]);n++}return e.box(0,5,40,13,12,5,`#efeadf`).box(0,14,39.6,14.5,1.6,5,wp,{glow:7}),e.box(0,17,41,2.6,4,2.6,`#27374a`,{tint:1}),e.box(0,8,-46,.4,4,.4,`#ddd`).box(0,12,-46,.8,.8,.8,`#fff`,{glow:6}),e}function Np(){let e=new Cp;Ap(e,100,16,5,`#5c2b26`,.4),e.box(0,5.3,-6,13,.6,72,`#7c4a3d`),e.box(0,5.9,-6,1.2,1,70,`#8d8d86`);for(let t=-38;t<28;t+=11)e.box(0,5.8,t,11,.5,.7,`#8d8d86`);return e.box(0,5,38,13.5,10,8,`#efeadf`).box(0,12.6,37.4,15,1.6,8,wp,{glow:7}),e.box(0,15,41,2.6,3.4,2.6,`#333`,{tint:.7}),e.box(0,6,-44,.4,5,.4,`#ddd`).box(0,11,-44,.8,.8,.8,`#fff`,{glow:6}),e}function Pp(){let e=new Cp;Ap(e,100,13,5,`#f4f3ee`);for(let t=0;t<6;t++)e.box(0,5+t*1.9,2+t*.6,12.2-t*.25,1.9,80-t*3.5,`#f7f5ef`),e.box(0,5.6+t*1.9,2+t*.6,12.4-t*.25,.75,78-t*3.5,wp,{glow:7});return e.box(0,16.4,18,4,4.6,7,`#2f5d8c`,{tint:1,tz:1}),e.box(0,16.4,-20,8,.4,26,`#5fb2c2`),e}function Fp(){let e=new Cp;return Ap(e,28,10,3.2,`#23262b`,.2),e.box(0,3.2,0,7,3,12,`#a33f2c`,{tint:.5}).box(0,6.2,-2,5,2.8,5.5,`#efe9dc`).box(0,7,-2,5.1,1.1,5.2,wp,{glow:1}).box(0,6,4,2,4,2,`#23262b`),e.box(0,9,-1,.3,4,.3,`#ddd`).box(0,13,-1,.6,.6,.6,`#fff`,{glow:6}),e}function Ip(){let e=new Cp;return Ap(e,14,4,1.3,`#f2efe6`),e.box(0,1.3,1,2.4,.8,5,`#d8c9a8`),e.box(0,1.3,-.6,.25,17,.25,`#ddd`),e.fin([[.05,2.6,0],[.05,17.5,-.4],[.5,2.6,6.2]],`#f7f4ea`,0),e.fin([[-.05,16,-.8],[-.4,1.8,-6.4],[-.1,2.2,-.8]],`#f1ede0`,.25),e}function Lp(){let e=new Cp;return Ap(e,20,6,2,`#f0ede4`,.35),e.box(0,2,1,4.2,2.2,8,`#f4f1e9`).box(0,2.7,.8,4.3,.9,7.6,wp,{glow:1}).box(0,4.2,1.6,3,1.2,4,`#e6e2d6`),e.box(0,5.4,1,.2,2.2,.2,`#ddd`).box(0,7.5,1,.5,.5,.5,`#fff`,{glow:6}),e}function Rp(){let e=new Cp;Ap(e,24,7,2.6,`#2d5f6e`,.3),e.box(0,2.6,-4,4.6,3.4,6,`#efe9dc`).box(0,4.2,-4.2,4.7,1.1,5.7,wp,{glow:1});for(let t of[-2.4,2.4])e.box(t,2.6,6,.3,8,.3,`#c9b27a`);return e.box(0,10.2,6,5.2,.3,.3,`#c9b27a`),e.box(0,6,-4,.25,6,.25,`#ddd`).box(0,12,-4,.6,.6,.6,`#fff`,{glow:6}),e}function zp(){let e=new Cp;e.tube(0,[[-5,.2,2],[-4,1.1,2.1],[-1.5,1.5,2.4],[1.5,1.3,2.5],[3,.5,2.9],[8,.18,3.2]],8,e=>e===1?wp:`#e7e4dc`,{tint:e=>e>2?.8:.2}),e.fin([[0,3.1,6.8],[0,4.8,8],[0,4.8,8.6],[0,2.8,8.2]],`#ddd`,1),e.box(0,3.8,0,.4,.8,.4,Tp),e.box(0,4.5,0,.35,.1,13.5,`#50555a`).box(0,4.5,0,13.5,.1,.35,`#50555a`);for(let t of[-1.1,1.1])e.box(t,.2,-.5,.2,.2,5.5,Tp).box(t,.3,-1.5,.15,.9,.15,Tp).box(t,.3,1,.15,.9,.15,Tp);return e.box(0,1.1,0,.5,.3,.5,`#f33`,{glow:6}),e}function Bp(){let e=new Cp;e.tube(0,[[-4,.25,1.4],[-3.6,.6,1.5],[-1,.75,1.8],[1,.55,1.8],[4.2,.14,1.9]],7,Ep,{tint:e=>e>1?.5:0});for(let t of[-1,1])e.flat(t>0?[[0,2.5,-1.3],[0,2.5,.3],[5.4,2.7,.2],[5.4,2.7,-1]]:[[0,2.5,-1.3],[-5.4,2.7,-1],[-5.4,2.7,.2],[0,2.5,.3]],.15,`#e8e6df`);return e.flat([[-1.7,2,3.4],[-1.7,2,4.2],[1.7,2,4.2],[1.7,2,3.4]],.1,`#e8e6df`),e.fin([[0,1.9,3],[0,3.4,4],[0,3.4,4.4],[0,1.9,4.3]],Ep,1),e.box(0,1.35,-4.1,1.9,.1,.1,Tp),e.box(0,2.8,0,.3,.2,.3,`#f33`,{glow:6}),e}var Vp=Object.fromEntries(Object.entries({subway:[Dp(20,3,3.7,`#c9cccd`,`stripe`),20],trolley:[Dp(21,2.65,3.6,`#ffffff`,`full`,`#dfe0dc`),21],coach:[Dp(25.5,3.1,4.7,`#b4b8ba`,`stripe`),25.5],loco:[(()=>{let e=new Cp;e.box(0,.4,0,2.7,1,17.5,Tp),e.box(0,1.3,.8,3.05,3.1,16,`#b9b6c2`,{tint:.55}),e.box(0,1.3,-8.2,3.05,2.4,2.4,`#80276C`,{tint:.6,tz:.5,dz:.5}),e.box(0,3,-7.2,2.8,.9,1.2,wp),e.box(0,4.4,2,1.8,.4,8,`#6f6f73`);for(let t of[-.9,.9])e.box(t,1.6,-9.4,.4,.3,.2,`#fff`,{glow:2});return e})(),18.5],bus:[Op(12.2,!1,1),12.2],artic:[Op(18.3,!0,1),18.3],shuttle:[Op(8,!1,.9),8],ferry:[jp(),30],narrow:[kp(39,35,1.95,2),39],wide:[kp(64,60,3,2),64],quad:[kp(71,66,3.1,4,{hump:!0}),71],regional:[kp(32,27,1.4,2,{tTail:!0}),32],prop:[kp(22,27,1.2,2,{tProp:!0}),22],bizjet:[kp(20,19,1.05,2,{tTail:!0}),20],ga:[Bp(),9],heli:[zp(),13],container:[Mp(),100],tanker:[Np(),100],cruise:[Pp(),100],tug:[Fp(),28],sail:[Ip(),14],boat:[Lp(),20],fishing:[Rp(),24]}).map(([e,[t,n]])=>[e,{geo:t.build(),len:n}])),Hp=Hu+`attribute vec4 col; attribute float glow; attribute vec3 iTint; attribute vec2 iState; varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vC=col; vG=glow; vT=iTint; vS=iState; gl_Position=projectionMatrix*viewMatrix*w; }`,Up=Vu+`varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS; uniform float uGhost;
void main(){ vec3 N=normalize(vN); vec3 alb=mix(vC.rgb,vC.rgb*vT,vC.a); float g=floor(vG+.5); vec3 c=lit(alb,N,vW,mix(.7,1.,N.y*.5+.5)); vec3 V=normalize(cameraPosition-vW); vec3 R=reflect(-V,N); c+=sky(vec3(R.x,abs(R.y),R.z))*(g==1.?.28:.05)*pow(1.-max(dot(N,V),0.),2.)+uSunCol*pow(max(dot(R,uSunDir),0.),40.)*.12;
  c+=vT*vC.a*.10*(uSkyCol+.05); float L=uLamps; if(g==1.) c+=vec3(1.,.80,.50)*L*1.35; else if(g==7.) c+=vec3(1.,.78,.48)*L*1.5; else if(g==2.) c+=vec3(1.,.95,.82)*(L*7.+.25); else if(g==3.) c+=vec3(1.,.05,.02)*(L*3.+.1); else if(g==4.) c+=vec3(1.,.05,.04)*(L*6.+.3); else if(g==5.) c+=vec3(.1,1.,.3)*(L*5.+.3); else if(g==6.){ float s=smoothstep(.9,1.,sin(uTime*5.+vS.x*40.)); c+=vec3(1.,.9,.85)*s*(L*14.+2.); }
  c+=alb*L*.10*vC.a*vT; c+=(vec3(1.,.90,.62)*.9+c*.25)*vS.y*pow(1.-max(dot(N,V),0.),2.2);
  if(uGhost>.5){ float f=pow(1.-max(dot(N,V),0.),1.4); gl_FragColor=vec4(vT*(.40+.7*f)*(1.+uLamps*.35+uXray*1.4),(.26+.4*f)*(1.+uXray)); return; }
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`,Wp=new q({uniforms:{...Z,uGhost:{value:0}},vertexShader:Hp,fragmentShader:Up}),Gp=new q({uniforms:{...Z,uGhost:{value:1}},vertexShader:Hp,fragmentShader:Up,transparent:!0,depthTest:!1,depthWrite:!1,blending:1}),Kp=new q({vertexShader:`void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`void main(){}`,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2}),qp=class{geo;ghost;parent;reg;mesh;n=0;tint;state;cap;constructor(e,t,n,r,i=32){this.geo=e,this.ghost=t,this.parent=n,this.reg=r,this.cap=i,this.mesh=null,this.tint=null,this.state=null,this.make()}make(){let e=new G;for(let t of[`position`,`normal`,`col`,`glow`])e.setAttribute(t,this.geo.getAttribute(t));this.tint=new Si(new Float32Array(this.cap*3),3),this.state=new Si(new Float32Array(this.cap*2),2),e.setAttribute(`iTint`,this.tint),e.setAttribute(`iState`,this.state);let t=new Ai(e,this.ghost?Gp:Wp,this.cap);t.frustumCulled=!1,t.renderOrder=this.ghost?40:10,t.instanceMatrix.setUsage(nt),t.userData.depth=Kp,t.matrixAutoUpdate=!1,this.mesh&&(t.instanceMatrix.array.set(this.mesh.instanceMatrix.array),this.parent.remove(this.mesh),this.mesh.dispose()),this.mesh=t,this.parent.add(t),this.ghost||this.reg(t)}add(e,t,n,r){if(this.n>=this.cap){let e=this.tint.array.slice(0),t=this.state.array.slice(0);this.cap*=2,this.make(),this.tint.array.set(e),this.state.array.set(t)}e.toArray(this.mesh.instanceMatrix.array,this.n*16);let i=this.n++;this.tint.setXYZ(i,t.r,t.g,t.b),this.state.setXY(i,n,r)}flush(){let e=this.mesh;if(e.count=this.n,e.visible=this.n>0,this.n)for(let t of[e.instanceMatrix,this.tint,this.state])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0;this.n=0}},Jp=class{p;dir;closed;s;len;n;constructor(e,t=-1,n=!1){this.p=e,this.dir=t,this.closed=n,this.n=e.length/4,this.s=new Float32Array(this.n);for(let t=1;t<this.n;t++)this.s[t]=this.s[t-1]+Math.hypot(e[t*4]-e[t*4-4],e[t*4+1]-e[t*4-3]);this.len=this.s[this.n-1]}at(e,t){e=Math.min(this.len,Math.max(0,e));let n=0,r=this.n-1;for(;r-n>1;){let t=n+r>>1;this.s[t]<=e?n=t:r=t}let i=this.s[r]-this.s[n]||1,a=(e-this.s[n])/i,o=this.p,s=n*4,c=r*4;return t.x=o[s]+(o[c]-o[s])*a,t.z=o[s+1]+(o[c+1]-o[s+1])*a,t.y=o[s+2]<0&&o[s+2]===-1||o[c+2]===-1?-1:o[s+2]+(o[c+2]-o[s+2])*a,t.tx=(o[c]-o[s])/i,t.tz=(o[c+1]-o[s+1])/i,t.u=a<.5?o[s+3]:o[c+3],t}project(e,t,n=-1){let r=1/0,i=0,a=this.p;for(let o=0;o<this.n-1;o++){let s=a[o*4],c=a[o*4+1],l=a[o*4+4]-s,u=a[o*4+5]-c,d=l*l+u*u||1,f=Math.min(1,Math.max(0,((e-s)*l+(t-c)*u)/d)),p=s+l*f-e,m=c+u*f-t,h=this.s[o]+Math.sqrt(d)*f,g=p*p+m*m;n>=0&&(g+=Math.min(400,Math.abs(h-n))*4),g<r&&(r=g,i=h)}return[i,Math.sqrt(r)]}},Yp=new Set([`aircraft`,`helicopter`,`vessel`]),Xp=/^(B76|B77|B78|A33|A34|A35|A30|A31[0]|MD11|DC10|B74|A38|IL96)/,Zp=/^(E1[0-9]|E7|E9[0]|CRJ|E45|E135|E145|E170|E75)/,Qp=/^(DH8|AT[4-7]|DHC|SF34|C402|TECN|P212|PC12|C208|B190|BE[129]|SW4|JS|E120)/,$p=/^(GL|CL[36]|C25|C5[0-9]|C6[0-9]|C7[0-9]|LJ|F2T|F9|FA|E5|H25|G[A1-9]|GA|ASTR|BE40|HDJT|PRM|PC24|SF50|EA50)/;function em(e=``,t=``){return/^B74|A38|A34/.test(e)?`quad`:Xp.test(e)||t===`A5`?`wide`:Zp.test(e)?`regional`:Qp.test(e)?`prop`:$p.test(e)?`bizjet`:t===`A7`||/^(H60|EC|AS3|B40|B06|R44|R22|S76|A109|A139|B429)/.test(e)?`heli`:t===`A1`||/^(C1|P28|SR2|DA|BE3|M20|PA|C82)/.test(e)?`ga`:t===`A2`?`bizjet`:`narrow`}var tm=e=>e<250?e:250+(e-250)*.22,nm=[[/^JBU/,`#1b4f9c`],[/^DAL|^EDV/,`#a3132f`],[/^AAL|^RPA|^ENY|^JIA|^PDT/,`#2f66a8`],[/^UAL/,`#12418c`],[/^SWA/,`#e0a526`],[/^NKS/,`#e5c419`],[/^FFT/,`#2c7a4b`],[/^KAP/,`#2a6ca0`],[/^BAW/,`#1f3c7d`],[/^DLH/,`#1b2f5f`],[/^AFR/,`#2a3f8f`],[/^EIN/,`#1d8a6b`],[/^ICE/,`#173a72`],[/^UAE/,`#b4232c`],[/^QTR/,`#6b2140`],[/^THY/,`#b3202b`],[/^FDX/,`#5b2c86`],[/^UPS/,`#5c3b1e`],[/^ACA|^JZA/,`#b3202b`],[/^VIR/,`#a8182f`],[/^KLM/,`#2f9fd0`],[/^TAP/,`#2e8a4e`],[/^SAS/,`#23357a`],[/^IBE/,`#c8872a`],[/^HAL/,`#5b2a7a`],[/^ASA/,`#1d4f72`]],rm=class{en;tracks=new Map;rail={};bus={};group=new Bn;batch=new Map;hidden=new Set;selected=null;hover=null;trails=!0;xray=0;playback=1;lines=new Bn;dots;dotN=0;trailMesh;wake;wakeN=0;visible=[];show=()=>!0;stationsY=new Map;M=new fn;Q=new Ht;E=new Sn(0,0,0,`YXZ`);V=new V;S=new V;o={x:0,y:0,z:0,tx:0,tz:0,u:0};constructor(e){this.en=e,this.group.matrixAutoUpdate=!1,e.scene.add(this.group);let t=new G;for(let[e,n]of[[`position`,3],[`col`,4]]){let r=new Mr(new Float32Array(3e3*n),n);r.setUsage(nt),t.setAttribute(e,r)}this.dots=new na(t,new q({transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{...Z},vertexShader:`attribute vec4 col; varying vec4 vC; void main(){ vC=col; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_Position.z-=.0006*gl_Position.w; gl_PointSize=8.; }`,fragmentShader:`precision highp float; uniform float uLamps; varying vec4 vC; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=length(p); if(d>1.) discard; float a=smoothstep(1.,.6,d); float r=smoothstep(.62,.5,d); vec3 c=mix(vec3(.98,.97,.94),vC.rgb,r); gl_FragColor=vec4(c*(1.+uLamps*1.6*r),a*vC.a); }`})),this.dots.frustumCulled=!1,this.dots.renderOrder=45,this.group.add(this.dots);let n=new G;for(let[e,t]of[[`position`,3],[`col`,4]]){let r=new Mr(new Float32Array(4e4*t),t);r.setUsage(nt),n.setAttribute(e,r)}this.trailMesh=new Yi(n,new q({transparent:!0,depthWrite:!1,uniforms:{...Z},vertexShader:`attribute vec4 col; varying vec4 vC; void main(){ vC=col; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; uniform float uLamps; varying vec4 vC; void main(){ gl_FragColor=vec4(vC.rgb*(1.+uLamps*.8),vC.a); }`})),this.trailMesh.frustumCulled=!1,this.trailMesh.renderOrder=44,this.group.add(this.trailMesh);let r=new ma(1,1);r.rotateX(-Math.PI/2),r.translate(0,0,.5),this.wake=new Ai(r,new q({transparent:!0,depthWrite:!1,uniforms:{...Z},vertexShader:`varying vec2 vU; varying vec3 vW; void main(){ vU=vec2(position.x*2.,position.z); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z-=.0002*gl_Position.w; }`,fragmentShader:Vu+`varying vec2 vU; varying vec3 vW; void main(){ float x=abs(vU.x),t=vU.y; float arm=exp(-pow((x-.12-t*.8)/(.05+t*.12),2.))*(1.-t); float core=exp(-pow(x/(.16+t*.2),2.))*exp(-t*3.); float n=.45+.8*noise(vW.xz*.05); float a=(arm*.5+core*.65)*n*smoothstep(0.,.03,t); gl_FragColor=vec4(vec3(.85,.9,.92)*(uSunCol*.28+uSkyCol*.9+uLamps*.02),a*.62); }`}),128),this.wake.frustumCulled=!1,this.wake.renderOrder=6,this.group.add(this.wake),e.scene.add(this.lines)}async load(){let e=await(await c(`/city/shapes.json?v=`+this.en.city.version)).json();for(let[t,n]of Object.entries(e.rail))this.rail[t]={...n,lines:n.lines.map(e=>new Jp(Float32Array.from(e)))};for(let[t,n]of Object.entries(e.bus))this.bus[t]=n.map(e=>{let t=(e.length-1)/3,n=new Float32Array(t*4);for(let r=0;r<t;r++)n[r*4]=e[1+r*3],n[r*4+1]=e[2+r*3],n[r*4+2]=e[3+r*3];return new Jp(n,e[0])});this.buildLines();for(let e of this.tracks.values())this.snap(e,e.x1,e.z1)}buildLines(){let e=[],t=[],n=[],r=[],i=[],a=[];for(let o of Object.values(this.rail)){let s=new U(o.color),c=o.type===`ferry`;for(let l of o.lines){let u=l.p;for(let d=0;d<l.n-1;d++){let f=d*4,p=f+4,m=u[p]-u[f],h=u[p+1]-u[f+1],g=Math.hypot(m,h)||1,_=-h/g,v=m/g,y=u[f+3]===1||u[p+3]===1,b=y?r:e,x=y?i:t,S=y?a:n,C=(e,t,n)=>{b.push(u[e],u[e+2]+(c?.8:1.2),u[e+1]),x.push(s.r,s.g,s.b),S.push(_*t*1,v*t*1,n,c?1:o.type===`commuter`?2:o.type===`silverline`?3:0)};C(f,1,l.s[d]),C(f,-1,l.s[d]),C(p,1,l.s[d+1]),C(p,1,l.s[d+1]),C(f,-1,l.s[d]),C(p,-1,l.s[d+1])}}}let o=(e,t,n,r)=>{let i=new G;i.setAttribute(`position`,new W(e,3)),i.setAttribute(`col`,new W(t,3)),i.setAttribute(`ex`,new W(n,4));let a=new K(i,new q({side:2,transparent:!0,depthWrite:!1,depthTest:!r,uniforms:{...Z,uMpp:{value:1},uUnder:{value:+!!r}},vertexShader:`attribute vec3 col; attribute vec4 ex; uniform float uMpp; varying vec3 vC; varying float vS,vK; void main(){ float w=max(ex.w==1.?1.:1.6,uMpp*(ex.w==1.?.5:ex.w==2.?.9:ex.w==3.?.8:1.25)); vC=col; vS=ex.z; vK=ex.w; vec3 p=position; p.xz+=ex.xy*w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_Position.z-=.0007*gl_Position.w; }`,fragmentShader:`precision highp float; uniform float uMpp,uUnder,uLamps,uXray; varying vec3 vC; varying float vS,vK; void main(){ float a=smoothstep(.35,2.6,uMpp)*.55; if(uUnder>.5){ float d=step(.45,fract(vS/(uMpp*9.))); a=mix(a*.30*mix(.12,1.,d),.95,uXray); } else a=max(a,uXray*.9); if(vK==1.){ float d=step(.5,fract(vS/(uMpp*10.))); a*=.1*d*(1.-.6*uLamps); } if(vK==2.) a*=.75; vec3 col=vK==1.?mix(vC,vec3(.72,.86,.92),.55):vC; gl_FragColor=vec4(col*(1.+uLamps*(vK==1.?-.5:.12)+uXray*.6),a); }`}));a.frustumCulled=!1,a.renderOrder=r?38:20,this.lines.add(a)};o(e,t,n,!1),o(r,i,a,!0)}set(e,t){if(!a.has(e.kind))return;let n=performance.now(),r=ou(e.lon),i=su(e.lat),o=e.kind===`aircraft`||e.kind===`helicopter`,s=this.tracks.get(e.id),c=o&&e.props.onGround===!0,l=o?c?-2:Math.max(0,e.alt??0):-1;if(!s){s={e,kind:e.kind,x:r,y:0,z:i,hd:e.heading??0,path:null,s:0,s0:0,s1:0,x0:r,z0:i,y0:l,x1:r,z1:i,y1:l,t0:n,T:1,sgn:1,lastFix:e.t,gap:8e3,u:0,vx:0,vz:0,vy:0,seed:Math.random(),color:new U,model:``,born:n,trail:new Float32Array,tn:0,ti:0,tt:0,fade:0,speed:e.speed??0,fixes:1},this.tracks.set(e.id,s),this.style(s),this.snap(s,r,i),s.s=s.s0=s.s1,o&&l>=0&&(s.y=tm(l));return}if(s.e=e,this.style(s),s.speed=e.speed??s.speed,e.t===s.lastFix&&r===s.x1&&i===s.z1)return;let u=Math.max(800,e.t-s.lastFix);if(s.gap=s.gap*.6+Math.min(u,3e4)*.4,s.lastFix=e.t,s.fixes++,Yp.has(e.kind)){let a=e.speed??0,o=(e.heading??s.hd)*Math.PI/180;s.vx=Math.sin(o)*a,s.vz=-Math.cos(o)*a,s.vy=Number(e.props.vr??0)||0,s.x1=r,s.z1=i,s.y1=l,s.t0=n,s.T=t??Math.min(2500,s.gap),s.x0=s.x,s.z0=s.z,s.y0=s.y;return}let d=s.x,f=s.z;s.x0=d,s.z0=f,s.x1=r,s.z1=i,s.t0=n,s.T=t??Math.min(22e3,Math.max(3e3,s.gap*1.08));let p=s.path;if(this.snap(s,r,i),s.path&&s.path===p){s.s0=s.s;let e=s.s1-s.s0;Math.abs(e)>2500?s.s0=s.s1:Math.abs(e)>12&&(s.sgn=Math.sign(e))}else if(s.path){let[e,t]=s.path.project(d,f);s.s0=t<260?e:s.s1,s.s=s.s0;let n=s.s1-s.s0;Math.abs(n)>2500?s.s0=s.s1:Math.abs(n)>6&&(s.sgn=Math.sign(n))}Math.hypot(r-d,i-f)>4e3&&(s.x=s.x0=r,s.z=s.z0=i)}snap(e,t,n){let r=String(e.e.props.route??``),i=this.rail[r],a=i?i.lines:this.bus[r];if(!a||e.kind===`shuttle`){e.path=null;return}let o=i?i.type===`ferry`?500:130:42,s=e.e.props.dir,c=null,l=1/0,u=0;for(let r of a){let[i,a]=r.project(t,n,r===e.path?e.s:-1),o=a+(r===e.path?-14:0)+(r.dir>=0&&r.dir!==s?9:0);o<l&&(l=o,c=r,u=i)}if(!c||l>o){e.path=null;return}let d=e.path!==c;if(e.path=c,e.s1=u,d){let t=c.at(u,this.o);if(e.fixes<=1||!e.sgn){if(c.dir>=0)e.sgn=c.dir===s?1:-1;else{let n=(e.e.heading??e.hd)*Math.PI/180;e.sgn=t.tx*Math.sin(n)-t.tz*Math.cos(n)>=0?1:-1}}}}style(e){let t=e.e,n=t.props,r=String(n.callsign??``),i=String(n.color??``);switch(t.kind){case`subway`:e.model=`subway`;break;case`lightrail`:e.model=`trolley`;break;case`commuter`:e.model=`coach`,i||=`#80276C`;break;case`amtrak`:e.model=`coach`,i||=`#1c5c8c`;break;case`bus`:e.model=`bus`,i||=`#FFC72C`;break;case`silverline`:e.model=`artic`,i=`#8a959c`;break;case`shuttle`:e.model=`shuttle`,i||=`#b5653a`;break;case`ferry`:e.model=`ferry`,i=`#2f86a6`;break;case`helicopter`:e.model=`heli`,i||=`#c25b3a`;break;case`aircraft`:e.model=em(String(n.type??``),String(n.category??``)),i=nm.find(([e])=>e.test(r))?.[1]??i,i||=`#7d8a94`;break;case`vessel`:e.model={cargo:`container`,container:`container`,tanker:`tanker`,tug:`tug`,pilot:`boat`,passenger:`ferry`,ferry:`ferry`,cruise:`cruise`,sailing:`sail`,fishing:`fishing`,research:`fishing`}[String(n.class)]??`boat`,i||={cargo:`#3a5a7a`,container:`#3a5a7a`,tanker:`#9a4a38`,tug:`#c98a2b`,cruise:`#2f6da8`,sailing:`#e8dcc0`,fishing:`#3d7d78`}[String(n.class)]??`#56707f`}i&&e.color.set(i)}drop(e){this.tracks.delete(e),this.selected===e&&(this.selected=null)}clear(){this.tracks.clear()}pos(e){let t=this.tracks.get(e);return t?new V(t.x,t.y,t.z):null}b(e,t){let n=e+(t?`!`:``),r=this.batch.get(n);return r||this.batch.set(n,r=new qp(Vp[e].geo,t,this.group,e=>this.en.casters.push(e))),r}scaleOf(e,t){let n=e.kind===`vessel`?Math.max(8,Number(e.e.props.length)||20):Vp[e.model].len,r=e.kind===`aircraft`||e.kind===`helicopter`,i=r?e.model===`ga`||e.model===`heli`?14:22:e.kind===`ferry`?20:e.kind===`vessel`?15:e.kind===`bus`||e.kind===`shuttle`?9.5:e.kind===`commuter`||e.kind===`amtrak`?11:10;return Math.max(1,Math.min(i*t/n,r?46:16))}street=null;drive(e,t,n){let r=this.street,i=e.path,a=Vp[e.model].len/2,o=e.held;(!o||o.path!==i||Math.abs(e.s-o.s)>260)&&(o=e.held={path:i,s:e.s,off:r.left?1.5:-1.5,me:{x:0,z:0,fx:0,fz:1,half:a}});let s=(e.s-o.s)*e.sgn,c=Math.abs(e.s1-e.s0)/Math.max(1,e.T/1e3),l=Math.max(0,Math.min(s,Math.max(c*1.5,5)*t));(o.me.x||o.me.z)&&(l=Math.min(l,Math.max(0,xp(o.me.x,o.me.z,o.me.fx,o.me.fz,a,r.moving,o.me)-2.5))),o.s+=l*e.sgn,i.at(o.s,n);let u=e.hd*Math.PI/180,d=Math.sin(u),f=-Math.cos(u),p=r.left?Sp(n.x,n.z,d,f,1.5,2.5,r.parked):-1.5;o.off+=(p-o.off)*(1-Math.exp(-t*1.2)),n.x+=f*o.off,n.z-=d*o.off,o.me.x=n.x,o.me.z=n.z,o.me.fx=d,o.me.fz=f}buses(){let e=[];for(let t of this.tracks.values())t.held&&e.push(t.held.me);return e}update(e,t,n){let r=this.en.mpp,i=this.en.city,a=this.o,o=this.en.frustum,s=new Rr;this.visible.length=0,this.dotN=0,this.wakeN=0;let c=this.dots.geometry.getAttribute(`position`),l=this.dots.geometry.getAttribute(`col`),u=Math.min(1,Math.max(0,(r-4.5)/6)),d=Date.now()+n,f=Z.uTide.value,p=this.trailMesh.geometry.getAttribute(`position`),m=this.trailMesh.geometry.getAttribute(`col`),h=0;for(let e of this.lines.children)e.material.uniforms.uMpp.value=r;for(let n of this.tracks.values()){let g=Math.min(1,(e-n.t0)/n.T),_=n.x,v=n.z,y=0,b=0;if(Yp.has(n.kind)){let r=Math.min(25,Math.max(0,this.playback===1?(d-n.lastFix)/1e3:0)),a=n.x1+n.vx*r,o=n.z1+n.vz*r,s=1-Math.exp(-t*(this.playback===1?1.6:5));Math.hypot(a-n.x,o-n.z)>6e3&&(n.x=a,n.z=o),this.playback===1?(n.x+=n.vx*t,n.z+=n.vz*t,n.x+=(a-n.x)*s,n.z+=(o-n.z)*s):(n.x=n.x0+(n.x1-n.x0)*g,n.z=n.z0+(n.z1-n.z0)*g);let c=(((n.e.heading??n.hd)-n.hd)%360+540)%360-180;if(n.hd+=c*(1-Math.exp(-t*2)),b=Math.max(-.4,Math.min(.4,c*.03)),n.kind===`vessel`)n.y=f+Math.sin(e*.001+n.seed*9)*.12;else{let e=n.y1===-2?-2:n.y1+n.vy*r,a=Math.max(0,i.height(n.x,n.z)),o=e===-2?a+.1:Math.max(a+.1,tm(e));n.y+=(o-n.y)*(1-Math.exp(-t*1.2)),y=e===-2?0:Math.max(-.12,Math.min(.25,n.vy*.016)),e===-2&&(b=0)}}else if(n.path){n.s=n.s0+(n.s1-n.s0)*g,n.kind===`bus`&&this.street&&r<3?this.drive(n,t,a):(n.held=null,n.path.at(n.s,a)),n.x=a.x,n.z=a.z,n.y=a.y===-1?i.height(a.x,a.z)+.25:n.kind===`ferry`?f:a.y,n.u=a.u;let e=((Math.atan2(a.tx*n.sgn,-a.tz*n.sgn)*57.2958-n.hd)%360+540)%360-180;n.hd+=e*(1-Math.exp(-t*7))}else{n.x=n.x0+(n.x1-n.x0)*g,n.z=n.z0+(n.z1-n.z0)*g,n.u=0,n.y=n.kind===`ferry`?f:Math.max(i.height(n.x,n.z),0)+.25;let e=(((Math.hypot(n.x1-n.x0,n.z1-n.z0)>8?Math.atan2(n.x1-n.x0,-(n.z1-n.z0))*57.2958:n.e.heading??n.hd)-n.hd)%360+540)%360-180;n.hd+=e*(1-Math.exp(-t*3))}if(!this.show(n))continue;n.fade=Math.min(1,n.fade+t*1.5);let x=this.scaleOf(n,r),S=Vp[n.model],C=n.kind===`aircraft`||n.kind===`helicopter`;if(this.trails&&(C||n.kind===`ferry`||n.kind===`vessel`)){let t=C?700:2500,r=C?110:90;e-n.tt>t/Math.max(1,this.playback)&&(n.tt=e,Math.hypot(_-n.x,v-n.z)<3e3&&(n.tn===0||Math.hypot(n.trail[(n.ti+r-1)%r*3]-n.x,n.trail[(n.ti+r-1)%r*3+2]-n.z)>(C?18:5))&&(n.trail.length||(n.trail=new Float32Array(r*3)),n.trail.set([n.x,n.y+(C?2*x:.8),n.z],n.ti*3),n.ti=(n.ti+1)%r,n.tn=Math.min(r,n.tn+1)));let i=n.tn;if(i>1&&(!n.e.props.onGround||!C)){let e=n.x,t=n.y+(C?2*x:.8),a=n.z;for(let o=1;o<=i&&h<39990;o++){let s=(n.ti-o+r)%r*3,c=(1-o/(i+1))**1.5*(n.e.id===this.selected?.95:.42)*n.fade;Math.hypot(e-n.trail[s],a-n.trail[s+2])<2500&&(p.setXYZ(h,e,t,a),p.setXYZ(h+1,n.trail[s],n.trail[s+1],n.trail[s+2]),m.setXYZW(h,.95,.95,.92,c),m.setXYZW(h+1,.95,.95,.92,c*.95),h+=2),e=n.trail[s],t=n.trail[s+1],a=n.trail[s+2]}}}if(s.center.set(n.x,n.y,n.z),s.radius=S.len*x*6,!o.intersectsSphere(s))continue;this.visible.push(n);let w=n.e.id===this.selected?1:n.e.id===this.hover?.6:0,T=n.u===1;if(u>.01&&!C&&this.dotN<3e3&&(c.setXYZ(this.dotN,n.x,n.y+4*x,n.z),l.setXYZW(this.dotN++,n.color.r,n.color.g,n.color.b,u*n.fade*(n.kind===`bus`?.75:1)*(T?.6:1))),n.path&&this.rail[String(n.e.props.route)]&&n.kind!==`ferry`&&n.kind!==`silverline`)this.consist(n,x,w,T);else{let e=n.kind===`vessel`?Math.max(8,Number(n.e.props.length)||20)/S.len*x:x;this.E.set(y,-n.hd*Math.PI/180,-b),this.Q.setFromEuler(this.E),this.V.set(n.x,n.y,n.z),this.S.setScalar(e*n.fade),this.M.compose(this.V,this.Q,this.S),this.b(n.model,T).add(this.M,n.color,n.seed,w)}if((n.kind===`vessel`||n.kind===`ferry`)&&this.wakeN<128){let e=n.kind===`ferry`?n.path?Math.abs(n.s1-n.s0)/(n.T/1e3):Math.hypot(n.x1-n.x0,n.z1-n.z0)/(n.T/1e3):n.speed;if(e>1&&g<1.01){let t=S.len*x*(n.kind===`vessel`?Math.max(8,Number(n.e.props.length)||20)/S.len:1);this.E.set(0,-n.hd*Math.PI/180,0),this.Q.setFromEuler(this.E),this.V.set(n.x,f+.25,n.z),this.S.set(t*1.5,1,t*Math.min(6,1.5+e*.45)),this.M.compose(this.V,this.Q,this.S),this.wake.setMatrixAt(this.wakeN++,this.M)}}}for(let e of this.batch.values())e.flush();for(let e of[c,l])e.clearUpdateRanges(),e.addUpdateRange(0,this.dotN*e.itemSize),e.needsUpdate=this.dotN>0;this.dots.geometry.setDrawRange(0,this.dotN),this.dots.visible=this.dotN>0;for(let e of[p,m])e.clearUpdateRanges(),e.addUpdateRange(0,h*e.itemSize),e.needsUpdate=h>0;this.trailMesh.geometry.setDrawRange(0,h),this.trailMesh.visible=h>0,this.wake.count=this.wakeN,this.wake.visible=this.wakeN>0,this.wake.instanceMatrix.needsUpdate=this.wakeN>0}consist(e,t,n,r){let i=e.path,a=this.o,o=Number(e.e.props.cars)||1,s=e.kind===`subway`?Math.max(o,e.e.props.route===`Blue`||e.e.props.route===`Red`||e.e.props.route===`Orange`?6:1):e.kind===`lightrail`?Math.min(2,Math.max(1,o)):6,c=t>3?Math.min(s,e.kind===`lightrail`?2:4):s,l=e.kind===`commuter`||e.kind===`amtrak`?`coach`:e.model,u=(Vp[l].len+.8)*t;for(let o=0;o<c;o++){let s=e.s-e.sgn*u*(o-(t>3?(c-1)/2:0));i.at(s,a);let{x:d,y:f,z:p}=a,m=s<0?s:s>i.len?s-i.len:0;d+=a.tx*m,p+=a.tz*m;let h=e.sgn;this.E.set(0,Math.atan2(-a.tx*h,-a.tz*h)+0,0),this.Q.setFromEuler(this.E),this.V.set(d,f,p),this.S.setScalar(t*e.fade),this.M.compose(this.V,this.Q,this.S),this.b(o===0&&l===`coach`?`loco`:l,r||a.u===1).add(this.M,e.color,e.seed,n)}}pick(e,t,n,r,i,a=18){let o=null,s=a*a,c=this.V,l=this.en.mpp;for(let a of this.visible){c.set(a.x,a.y+1.5*this.scaleOf(a,l),a.z).project(n);let u=(c.x+1)/2*r-e,d=(1-c.y)/2*i-t,f=u*u+d*d;f<s&&c.z<1&&(s=f,o=a)}return o}},im={fork:`M8 4v5a2 2 0 0 0 4 0V4M10 4v16M16.500 20V4c-2 1-3 3.500-3 7h3`,pot:`M9 4h6M9.500 4c0 2-.5 3-2 4.500C5.500 10.500 5.500 15 8 18.500h8c2.500-3.500 2.500-8 .5-10C15 7 14.500 6 14.500 4M6.800 12h10.400`,shop:`M5 9l1.500-4h11L19 9M5 9v10h14V9M5 9h14M10 19v-5h4v5`,church:`M12 3v5M10 5h4M7 12l5-4 5 4M7 12v8h10v-8M12 20v-4`,bed:`M5 18V8M5 15h14v3M19 15v-2a2 2 0 0 0-2-2h-7v4`,train:`M8 5h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM6 11h12M9 13.6v.1M15 13.6v.1M9 16l-2 3M15 16l2 3`,bus:`M6 6h12v10H6zM6 11h12M8.5 16v2M15.5 16v2`,plane:`M12 4v16M4 13l8-4 8 4M9 20l3-2 3 2`,boat:`M4 14h16l-3 5H7zM8 14V9h8v5M12 9V5`,car:`M5 15v-3l2-4h10l2 4v3zM5 15v2M19 15v2`,T:`M12 8.200a3.800 3.800 0 1 0 0 7.600a3.800 3.800 0 1 0 0-7.600`,alert:`M12 5l8 14H4zM12 10v4M12 16.4v.2`,wave:`M4 10c2.7-3 5.3 3 8 0s5.3 3 8 0M4 15c2.7-3 5.3 3 8 0s5.3 3 8 0`,anchor:`M12 8v11M8 11h8M5 14c0 3 3 5 7 5s7-2 7-5M12 8a1.6 1.6 0 1 0 0-3.2A1.6 1.6 0 0 0 12 8`,star:`M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z`,cloud:`M7 16a3.5 3.5 0 0 1 0-7 5 5 0 0 1 9.5 1A3 3 0 0 1 17 16z`,camera:`M5 8h9v8H5zM14 11l5-2.5v7L14 13`,cone:`M10.5 5h3l4 13h-11zM9 13h6M4.5 18.5h15`,bike:`M7.5 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16.500 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM7.500 15l3-6h4l2 6M10.500 9l2.500 6`,bolt:`M13 4l-6 9h5l-1 7 6-9h-5z`,dot:`M12 10.200a1.800 1.800 0 1 0 0 3.600a1.800 1.800 0 1 0 0-3.600`,ball:`M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM8 6.500c3 3 3 8 0 11M16 6.500c-3 3-3 8 0 11`,note:`M9 17V6l8-1.500V15M9 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM17 15a2 2 0 1 1-4 0 2 2 0 0 1 4 0`,book:`M12 7c-2-1.500-5-1.500-7-1v11c2-.5 5-.5 7 1 2-1.500 5-1.500 7-1V6c-2-.5-5-.5-7 1zM12 7v11`,flag:`M7 19V5l10 3-10 4`,venue:`M5 18V10l7-5 7 5v8M9 18v-6M15 18v-6M4 18.500h16`,art:`M12 5l6 7-6 7-6-7z`,crane:`M8 19V5M5 8h14M8 5l8 3M16 8v5M5.500 19h5`,gavel:`M7 18h10M9 15l6-6M12 6l5 5`,bird:`M4 13c4 0 4-5 8-5 2 0 3 1 4 2l4 0-3 2c0 4-4 6-8 5`,sensor:`M12 19v-8M8.500 11.500a5 5 0 1 1 7 0M12 8.200v.2`,drop:`M12 4.500c3 3.800 5 6.500 5 9.200a5 5 0 0 1-10 0c0-2.700 2-5.400 5-9.200z`},am=Object.keys(im),om=8,sm=64;function cm(){let e=document.createElement(`canvas`);e.width=512,e.height=Math.ceil(am.length/om)*sm;let t=e.getContext(`2d`);t.strokeStyle=`#fff`,t.lineWidth=2,t.lineCap=t.lineJoin=`round`,am.forEach((e,n)=>{t.save(),t.translate(n%om*sm,Math.floor(n/om)*sm),t.scale(sm/24,sm/24),t.stroke(new Path2D(im[e])),t.restore()});let n=new aa(e);return n.flipY=!1,n.generateMipmaps=!0,n.minFilter=y,n.colorSpace=``,{t:n,w:om,h:Math.ceil(am.length/om)}}var lm=e=>im[e]??im.dot,um=6e3,dm=class{en;live;fleet;marks=new Map;geo=new fo;mat;stem;order=[];dirty=!0;selected=null;hover=null;group=new Bn;beams;beamList=[];activeVenues=new Map;venues=new Map;paths;shown=[];playback=!1;time=()=>this.live.now();constructor(e,t,n){this.en=e,this.live=t,this.fleet=n,e.scene.add(this.group);let r=cm(),i=new ma(2,2);this.geo.index=i.index,this.geo.setAttribute(`position`,i.getAttribute(`position`));for(let[e,t]of[[`iPos`,4],[`iCol`,4],[`iInf`,4]]){let n=new Si(new Float32Array(um*t),t);n.setUsage(nt),this.geo.setAttribute(e,n)}this.mat=new q({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{...Z,uAtlas:{value:r.t},uGrid:{value:new B(r.w,r.h)},uRes:{value:new B(1,1)}},vertexShader:`attribute vec4 iPos,iCol,iInf; uniform vec2 uRes; varying vec2 vU; varying vec4 vC,vI; void main(){ vU=position.xy; vC=iCol; vI=iInf; vec4 p=projectionMatrix*viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*iPos.w*2./uRes*p.w; p.z-=.0012*p.w; gl_Position=p; }`,fragmentShader:`precision highp float; uniform sampler2D uAtlas; uniform vec2 uGrid; uniform float uNight,uLamps,uTime; varying vec2 vU; varying vec4 vC,vI; void main(){ float d=length(vU); float aa=fwidth(d); float disc=1.-smoothstep(.80-aa,.80,d); float rim=1.-smoothstep(.93-aa,.93,d); float halo=0.; if(vI.w>.5){ halo=(1.-smoothstep(.75,1.,d))*(.5+.5*sin(uTime*3.)); } if(rim<.01&&halo<.01) discard; vec2 uv=(vU*vec2(1.,-1.)*.82*.5+.5); vec2 cell=vec2(mod(vI.x,uGrid.x),floor(vI.x/uGrid.x)); float ic=texture2D(uAtlas,(cell+clamp(uv,.02,.98))/uGrid).r; vec3 paper=mix(vec3(.93,.91,.86),vec3(.16,.17,.19),uNight*.0); float sel=vI.z; vec3 base=mix(paper,vC.rgb,max(sel,step(.5,vI.w))); vec3 ink=mix(vC.rgb*.8,vec3(1.),max(sel,step(.5,vI.w))); float ang=atan(vU.x,vU.y)/6.2832+.5; ang=fract(ang+.5); float arc=vI.y>=0.?step(ang,vI.y):1.; vec3 ringc=mix(vec3(.72,.70,.66),vC.rgb,arc); vec3 c=mix(ringc,base,disc); c=mix(c,ink,ic*disc); c*=mix(.8,.5,uNight)*mix(1.,1.5,sel); gl_FragColor=vec4(c,max(rim,halo*.5)*vC.a); }`});let a=new K(this.geo,this.mat);a.frustumCulled=!1,a.renderOrder=60,this.group.add(a);let o=new G;for(let[e,t]of[[`position`,3],[`col`,4]]){let n=new Mr(new Float32Array(um*2*t),t);n.setUsage(nt),o.setAttribute(e,n)}let s=new q({transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 col; varying vec4 vC; void main(){ vC=col; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z-=.0008*gl_Position.w; }`,fragmentShader:`precision highp float; varying vec4 vC; void main(){ gl_FragColor=vC; }`});this.stem=new Yi(o,s),this.stem.frustumCulled=!1,this.stem.renderOrder=59,this.group.add(this.stem);let c=new G;this.paths=new Yi(c,s.clone()),this.paths.frustumCulled=!1,this.paths.renderOrder=42,this.group.add(this.paths);let l=new ua(1,.55,1,28,1,!0);l.translate(0,.5,0),this.beams=new Ai(l,new q({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{...Z},vertexShader:Hu+`varying vec3 vP; varying vec3 vC; varying vec3 vW; void main(){ vP=position; vC=instanceColor; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Vu+`varying vec3 vP; varying vec3 vC; varying vec3 vW; void main(){ float a=atan(vP.x,vP.z); float s=.55+.45*sin(a*3.+uTime*.35+vW.x*.01)*sin(a*5.-uTime*.22); float f=pow(clamp(1.-vP.y,0.,1.),1.7); gl_FragColor=vec4(vC*f*f*s*(.02+.2*uLamps),1.); }`}),160),this.beams.frustumCulled=!1,this.beams.renderOrder=50,this.beams.setColorAt(0,new U),this.group.add(this.beams),t.onStatic.push(()=>this.dirty=!0),t.onEvents.push(()=>this.dirty=!0),setInterval(()=>this.dirty=!0,3e4)}invalidate(){this.dirty=!0}cols=new Map;col(e){let t=this.cols.get(e);return t||this.cols.set(e,t=new U(e)),t}isLive(e,t){if(e.props.state===`live`)return!0;if(!e.start)return!1;let n=e.end&&e.end>e.start?e.end:e.start+(e.kind===`sports`?3:2.5)*36e5;return t>e.start-27e5&&t<n&&n-e.start<936e5}rebuild(){this.dirty=!1;let e=this.time(),t=this.marks;this.marks=new Map,this.activeVenues.clear(),this.venues.clear();let r=[],i=[],o=(e,t,n)=>{if(Array.isArray(e))for(let a=0;a+1<e.length;a++){let[o,s]=e[a],[c,l]=e[a+1],u=ou(s),d=su(o),f=ou(l),p=su(c),m=Math.min(12,Math.max(1,Math.ceil(Math.hypot(f-u,p-d)/60)));for(let e=0;e<m;e++)for(let a of[e/m,(e+1)/m]){let e=u+(f-u)*a,o=d+(p-d)*a;r.push(e,this.en.city.height(e,o)+2.5,o),i.push(t.r,t.g,t.b,n)}}};for(let e of this.live.entities.values())e.kind===`venue`&&this.venues.set(String(e.props.venue),e);let s=new Map,c=(e,n,r,i,a)=>{let o=ou(r),c=su(n),l=`${Math.round(o/6)},${Math.round(c/6)}`,u=l+i.id,d=s.get(l)??0;if(d&&e!==this.selected&&s.has(u))return;s.set(u,1),s.set(l,d+1);let f=Math.max(this.en.city.height(o,c),0);this.marks.set(e,{id:e,x:o,y:f,z:c,lift:1+d*.9,size:9.5,color:this.col(i.color),icon:am.indexOf(i.icon),layer:i,state:0,fill:-1,n:1,a:t.get(e)?.a??0,...a})};for(let e of this.live.entities.values()){if(a.has(e.kind))continue;let t=Sd(e);if(!t||!t.on&&e.id!==this.selected)continue;let r=e.props;if(e.kind===`roadsegment`){o(r.path,this.col(r.ratio>.85?`#5f9a5d`:r.ratio>.6?`#d9b02b`:r.ratio>.35?`#d9772b`:`#b8322b`),.8);continue}let i={e};if(e.kind===`bikeshare`&&(i.fill=r.capacity?Math.min(1,(r.bikes??0)/r.capacity):0,i.size=7.5),e.kind===`station`){let e=this.col(/^#[0-9a-f]{6}$/i.test(r.color??``)?r.color:`#3a3f45`);i.color=Math.min(e.r,e.g,e.b)>.6?this.col(`#3a3f45`):e,i.size=r.lines?.length>1?9.5:8.5}e.kind===`venue`&&(i.size=n.layers?10:8.5),(e.kind===`ev`||e.kind===`art`)&&(i.size=8),c(e.id,e.lat,e.lon,t,i)}this.beamList=[];for(let t of this.live.events.values()){if(!this.playback&&t.end&&t.end<e-36e5&&t.basis===`scheduled`)continue;let n=Cd(t);if(!n)continue;let r=this.isLive(t,e),i=t.props.venue?this.venues.get(String(t.props.venue)):void 0,a=t.lat??i?.lat,s=t.lon??i?.lon;if(r&&i){let e=this.activeVenues.get(String(t.props.venue))??[];if(e.push(t),this.activeVenues.set(String(t.props.venue),e),n.on&&[`sports`,`concert`,`theater`,`festival`,`fireworks`].includes(t.kind)&&e.length===1){let e=ou(i.lon),n=su(i.lat),r=Number(i.props.capacity)||1500;this.beamList.push({x:e,z:n,y:this.en.city.height(e,n),c:this.col(t.kind===`sports`?`#ffe2b0`:t.kind===`concert`?`#e07ac0`:`#f0b070`),r:22+Math.sqrt(r)*.55,h:110+Math.sqrt(r)*2.2})}}if(!n.on&&t.id!==this.selected)continue;let l=t.props.path??t.props.polygon;l&&n.id!==`weatheralerts`&&(t.id===this.selected||![`marine`,`fireworks`,`community`,`port-call`].includes(t.kind)&&(!t.start||t.start<e+108e5))&&o(l,this.col(n.color),.75),a!=null&&s!=null&&([`sports`,`concert`,`theater`,`film`,`museum`,`lecture`,`university`,`community`,`market`,`festival`].includes(t.kind)&&t.start&&t.start>e+72e6||c(t.id,a,s,n,{ev:t,state:r||t.severity>=2?1:0,size:r?11.5:t.severity>=2?11:n.icon===`dot`?6.5:9,far:t.kind===`elevator-outage`?1.5:t.kind===`transit-alert`&&t.severity<2?2.4:void 0}))}this.paths.geometry.dispose();let l=new G;l.setAttribute(`position`,new W(r,3)),l.setAttribute(`col`,new W(i,4)),this.paths.geometry=l,this.paths.visible=r.length>0;let u=new fn;this.beamList.slice(0,160).forEach((e,t)=>{u.makeScale(e.r,e.h,e.r).setPosition(e.x,e.y,e.z),this.beams.setMatrixAt(t,u),this.beams.setColorAt(t,e.c)}),this.beams.count=Math.min(160,this.beamList.length),this.beams.instanceMatrix.needsUpdate=!0,this.beams.instanceColor&&(this.beams.instanceColor.needsUpdate=!0),this.order=[...this.marks.values()].sort((e,t)=>t.state-e.state)}update(e){this.dirty&&this.rebuild();let t=!!this.en.rig.walk,n=this.en.mpp,r=this.en.frustum,i=new V,a=this.en.rig.cam,o=this.en.canvas.clientWidth,s=this.en.canvas.clientHeight;this.mat.uniforms.uRes.value.set(o,s);let c=this.geo.getAttribute(`iPos`),l=this.geo.getAttribute(`iCol`),u=this.geo.getAttribute(`iInf`),d=this.stem.geometry.getAttribute(`position`),f=this.stem.geometry.getAttribute(`col`),p=0;this.shown.length=0;let m=new Map;for(let h of this.order){let g=(h.far??h.layer.far)*(h.state?2.6:1),_=+(h.id===this.selected||(t?Math.hypot(h.x-a.position.x,h.z-a.position.z)<110:n<g));if(i.set(h.x,h.y,h.z),!_&&h.a<=.01)continue;if(!r.containsPoint(i)){h.a=_;continue}let v=h.id===this.selected||h.id===this.hover,y=h.size*(v?1.35:1)*(n>g*.6?.8:1),b=(y*1.1+5)*n*h.lift;i.y+=b;let x=i.clone().project(a),S=(x.x+1)/2*o,C=(1-x.y)/2*s,w=Math.round(S/(y*1.9))*4096+Math.round(C/(y*1.9)),T=_,E=m.get(w);E&&!v?(T=0,E.n++):(m.set(w,h),h.n=1),h.a+=(T-h.a)*Math.min(1,e*8),h.a<.02||p>=um||(c.setXYZW(p,i.x,i.y,i.z,y),l.setXYZW(p,h.color.r,h.color.g,h.color.b,h.a),u.setXYZW(p,h.icon,h.fill,+!!v,h.state),d.setXYZ(p*2,h.x,h.y,h.z),d.setXYZ(p*2+1,i.x,i.y,i.z),f.setXYZW(p*2,h.color.r,h.color.g,h.color.b,0),f.setXYZW(p*2+1,.9,.88,.84,h.a*.6),p++,h.sx=S,h.sy=C,h.a>.4&&this.shown.push(h))}this.geo.instanceCount=p;for(let e of[c,l,u])e.clearUpdateRanges(),e.addUpdateRange(0,p*4),e.needsUpdate=p>0;d.clearUpdateRanges(),d.addUpdateRange(0,p*6),f.clearUpdateRanges(),f.addUpdateRange(0,p*8),d.needsUpdate=f.needsUpdate=p>0,this.stem.geometry.setDrawRange(0,p*2),this.beams.visible=this.beams.count>0}pick(e,t){let n=null,r=1e9;for(let i of this.shown){let a=Math.hypot(i.sx-e,i.sy-t);a<i.size*1.35&&a<r&&(r=a,n=i)}return n}},fm=`584997619da0929759304de3ebf02ad5196dd67d71cfc6d23e1884998e7e7dcd`,pm=[74,33,100,245,230,242,239,127,32,18,199,135,51,196,210],mm=async e=>new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e))),hm=e=>[...e].map(e=>e.toString(16).padStart(2,`0`)).join(``),gm=class{en;panel;last=[``,!1];run=0;timer=0;skip=null;down=null;watch=null;shown=!1;constructor(e,t){this.en=e,this.panel=t,e.onMode.push(e=>{let t=document.body.classList;t.toggle(`rm-overlay`,e.overlay),t.toggle(`rm-mono`,e.mono),e.id==="default"&&this.reset()})}offer(e,t){e&&globalThis.crypto?.subtle&&setTimeout(()=>void this.check(e,t),0)}async check(e,t){try{if(this.last[0]!==e&&(this.last=[e,hm(await mm(e))===fm]),!this.last[1]||!t()||this.panel.querySelector(`.pm`))return;this.panel.append(X(`button`,{class:`pm`,type:`button`,"aria-label":`Display options`,onclick:()=>void this.flip(e)},String.fromCodePoint(128007)))}catch{}}async flip(e){try{let t=this.en.mode!==`wireframe`,n=this.en.setMode(t?`wireframe`:`default`);t&&n.id===`wireframe`&&await this.print(e)}catch(e){console.warn(`display options:`,e),this.en.setMode(`default`)}}back(){return this.skip?(this.skip(),!0):this.en.mode!=="default"&&(this.en.setMode(`default`),!0)}reset(){this.shown&&(this.shown=!1,this.run++,clearTimeout(this.timer),this.unhook(),this.watch?.disconnect(),this.watch=null,this.panel.classList.remove(`typing`,`typed`),this.panel.querySelector(`.tl`)?.remove())}unhook(){this.down&&removeEventListener(`pointerdown`,this.down,!0),this.down=this.skip=null}async print(e){this.reset();let t=await mm(`note:`+e),n=new TextDecoder().decode(new Uint8Array(pm.map((e,n)=>e^t[n])));if(this.en.mode!==`wireframe`)return;let r=++this.run,i=this.panel,a=X(`span`),o=X(`p`,{class:`tl`},a,X(`i`));(i.querySelector(`.x`)??i.firstElementChild)?.after(o),i.classList.add(`typing`),this.shown=!0;let s=0;this.watch=new MutationObserver(()=>{o.isConnected||this.reset()}),this.watch.observe(i,{childList:!0});let c=e=>{r===this.run&&(this.unhook(),clearTimeout(this.timer),a.textContent=n,this.timer=window.setTimeout(()=>{r===this.run&&(i.classList.remove(`typing`),i.classList.add(`typed`))},e))},l=()=>{r===this.run&&(a.textContent=n.slice(0,++s),s>=n.length?c(900):this.timer=window.setTimeout(l,80+Math.random()*40))};if(matchMedia(`(prefers-reduced-motion: reduce)`).matches)return c(250);let u=e=>{e.stopPropagation(),e.preventDefault()};this.skip=()=>c(150),this.down=e=>{e.target?.closest?.(`.x`)||(addEventListener(`click`,u,{capture:!0,once:!0}),setTimeout(()=>removeEventListener(`click`,u,!0),700)),c(150)},addEventListener(`pointerdown`,this.down,!0),this.timer=window.setTimeout(l,500)}},_m,vm=new Map,ym=async e=>{try{let t=await c(e);return t.ok?await t.json():null}catch{return null}};async function bm(e){let t=/(-?\d+_-?\d+):(\d+)$/.exec(e);if(!t)return null;let n=await(_m??=ym(`/city/r/meta.json`));if(!n)return null;let r=vm.get(t[1]);r||(vm.size>24&&vm.delete(vm.keys().next().value),vm.set(t[1],r=ym(`/city/r/${t[1]}.json?v=${n.v}`)));let i=await r,a=i?.b[+t[2]]??-1,o=a>=0?i.p[a]:void 0;return o?{rec:o,meta:n}:null}var xm=6371e3,Sm=Math.PI/180,Cm=(e,t)=>{let n=Math.sin((t.lat-e.lat)*Sm/2),r=Math.sin((t.lon-e.lon)*Sm/2);return 2*xm*Math.asin(Math.min(1,Math.sqrt(n*n+Math.cos(e.lat*Sm)*Math.cos(t.lat*Sm)*r*r)))},wm=(e,t)=>(Math.atan2(Math.sin((t.lon-e.lon)*Sm)*Math.cos(t.lat*Sm),Math.cos(e.lat*Sm)*Math.sin(t.lat*Sm)-Math.sin(e.lat*Sm)*Math.cos(t.lat*Sm)*Math.cos((t.lon-e.lon)*Sm))/Sm+360)%360;function Tm(e,t,n,r){let i=Cm(e,r),a=i/xm,o=(wm(e,r)-t)*Sm,s=Math.asin(Math.max(-1,Math.min(1,Math.sin(a)*Math.sin(o)))),c=Math.acos(Math.max(-1,Math.min(1,Math.cos(a)/Math.cos(s))))*(Math.cos(o)<0?-1:1);return{miss:Math.abs(s)*xm,eta:c*xm/Math.max(1,n),dist:i}}function Em(e,t){let n=(t.t-e.t)/1e3;return n<1?null:{heading:(wm(t,e)+180)%360,speed:Cm(e,t)/n}}var Dm=(e,t)=>e.lat>=t[0]&&e.lon>=t[1]&&e.lat<=t[2]&&e.lon<=t[3],Om=2e3,km=15e4,Am=2500,jm=27e5,Mm=240,Nm=2e4,Pm=[`north`,`north-east`,`east`,`south-east`,`south`,`south-west`,`west`,`north-west`],Fm=(e,t)=>Y(e).replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``)),Im=e=>e<50?Y(`in under a minute`):Fm(`in about {n} min`,{n:Math.max(1,Math.round(e/60))}),Lm=class{live;clockLive;open;loud;on;box=X(`div`,{class:`headsup`,role:`status`,"aria-live":`polite`});told=new Map;aim=new Map;last=new Map;constructor(e,t,n,r){this.live=e,this.clockLive=t,this.open=n,this.loud=r,this.on=(()=>{try{return localStorage.getItem(`headsup`)!==`0`}catch{return!0}})(),document.getElementById(`ui`).append(this.box),e.onEntity.push(e=>{(e.kind===`satellite`||e.kind===`aircraft`||e.kind===`helicopter`)&&this.see(e)}),e.onDrop.push(e=>{this.last.delete(e),this.aim.delete(e)})}set(e){this.on=e;try{localStorage.setItem(`headsup`,e?`1`:`0`)}catch{}e||this.box.replaceChildren()}see(e){if(e.lat==null||e.lon==null)return;let t=this.live.now(),r={lat:e.lat,lon:e.lon,t:e.t??t},i=e.kind===`satellite`,a=this.last.get(e.id);if((!a||r.t>a.t)&&this.last.set(e.id,r),!this.on||!this.clockLive()||e.props?.onGround)return;let o=i?a?Em(a,r):null:e.heading!=null&&(e.speed??0)>20?{heading:e.heading,speed:e.speed}:null;if(!o||!i&&(e.alt??9e3)<1500&&Cm(r,n.center)>9e3||!i&&n.headsUp&&!Dm(r,n.headsUp))return;let s=Tm(r,o.heading,o.speed,n.center),c=s.eta-(t-r.t)/1e3,l=this.told.get(e.id),u=!l||t-l.t>jm;!i&&s.dist>=Am&&(s.miss<Om&&c>0?this.aim.has(e.id)||this.aim.set(e.id,r.t):(this.aim.delete(e.id),l&&!l.over&&s.miss>Om*2&&c>0&&(l.card?.remove(),this.told.delete(e.id))),r.t-(this.aim.get(e.id)??r.t)<Nm)||(!i&&s.dist<Am?(u||!l.over)&&this.tell(e,!0,0,o.heading,l?.card??null):u&&s.miss<(i?km:Om)&&c>15&&c<(i?360:Mm)&&this.tell(e,!1,c,o.heading,null))}tell(e,t,r,i,a){let o=e.kind===`satellite`,s=e.props??{},c=Y(Pm[Math.round((i+180)%360/45)%8]),l=e.alt?Math.round(e.alt/1e3):null,u=e.alt?Math.round(e.alt/100)*100:null,d=Fm(t?`{who} is over {place} now`:`{who} will pass over {place}`,{who:e.label??``,place:n.name}),f=s.from||s.to?`${s.from??`?`} → ${s.to??`?`}`:``,p=[t?``:`${Im(r)}, ${Fm(`from the {dir}`,{dir:c})}`,o?l?Fm(`{n} km up`,{n:l}):``:u?Fm(`{n} m up`,{n:u}):``,f,o?Y(s.visible?`You can see it with the naked eye`:`Too bright or dark to be seen`):``].filter(Boolean).join(` · `);a?.remove();let m=X(`div`,{class:`hu`+(o?` sat`:``)},X(`button`,{class:`go`,onclick:()=>{this.open(e.id),m.remove()}},X(`i`,{},o?`🛰`:`✈`),X(`span`,{},X(`b`,{},d),X(`em`,{},p))),X(`button`,{class:`no`,"aria-label":`Close`,onclick:()=>m.remove()},`×`));for(this.box.append(m);this.box.children.length>3;)this.box.firstElementChild.remove();if(setTimeout(()=>m.remove(),t?2e4:3e4),this.told.set(e.id,{t:this.live.now(),over:t,card:m}),this.loud()&&document.hidden&&`Notification`in window&&Notification.permission===`granted`)try{let t=new Notification(d,{body:p,tag:e.id});t.onclick=()=>{focus(),this.open(e.id)}}catch{}}},Rm=class{en;say;changed;on=!1;id=0;first=!0;at=null;v=new V;dot=X(`div`,{class:`here`,hidden:!0,title:`You are here`},X(`i`));ring=new Xi(new G,new Li({color:4164863,transparent:!0,opacity:.8,depthWrite:!1}));constructor(e,t,n){this.en=e,this.say=t,this.changed=n,document.getElementById(`ui`).append(this.dot),this.ring.visible=!1,this.ring.frustumCulled=!1,this.ring.renderOrder=22,e.scene.add(this.ring),e.onFrame.push(()=>this.draw())}toggle(){if(this.on)return this.stop();if(!(`geolocation`in navigator)||!isSecureContext)return this.say(Y(`Your location needs a secure (https) page`));this.on=this.first=!0,this.changed(),this.say(Y(`Looking for your location`)),this.id=navigator.geolocation.watchPosition(e=>this.fix(e.coords),e=>{e.code===1?(this.stop(),this.say(Y(`Location is not allowed for this page`))):this.at||this.say(Y(`Your location was not found`))},{enableHighAccuracy:!0,maximumAge:5e3,timeout:2e4})}stop(){navigator.geolocation?.clearWatch(this.id),this.on=!1,this.at=null,this.dot.hidden=!0,this.ring.visible=!1,this.changed()}fix(e){if(!this.on)return;let t=n.bounds,r=ou(e.longitude),i=su(e.latitude),a=Math.min(3e3,Math.max(3,e.accuracy));if(e.latitude<t.south||e.latitude>t.north||e.longitude<t.west||e.longitude>t.east){let t=Math.round(Cm({lat:e.latitude,lon:e.longitude},n.center)/1e3);return this.stop(),this.say(Y(`You are {n} km away, outside the map`).replace(`{n}`,String(t)))}this.at={x:r,z:i,r:a};let o=[];for(let e=0;e<64;e++){let t=e/64*Math.PI*2,n=r+Math.cos(t)*a,s=i+Math.sin(t)*a;o.push(n,this.en.city.height(n,s)+1,s)}this.ring.geometry.setAttribute(`position`,new W(o,3)),this.ring.visible=!0,this.first&&(this.first=!1,this.say(`${Y(`You are here`)} (±${Math.round(a)} m)`),this.en.rig.flyTo({x:r,z:i,dist:Math.max(350,a*5),tilt:50}))}draw(){if(!this.at)return;let e=this.v.set(this.at.x,this.en.city.height(this.at.x,this.at.z)+1.2,this.at.z).project(this.en.rig.cam),t=e.z>1||Math.abs(e.x)>1.05||Math.abs(e.y)>1.05;this.dot.hidden=t,t||(this.dot.style.transform=`translate(${(e.x+1)/2*innerWidth}px,${(1-e.y)/2*innerHeight}px)`)}};function zm(e,t){let n=[...e.querySelectorAll(`figure`)].filter(e=>e.querySelector(`img`)),r=n.length,i=n.indexOf(t);if(i<0)return;let a=document.activeElement,o=X(`div`,{class:`vstage`}),s=X(`p`,{class:`vcap`}),c=e=>{i=(i+e+r)%r,u()},l=X(`div`,{class:`viewer`,role:`dialog`,"aria-modal":`true`,"aria-label":`Pictures`,tabindex:`-1`},o,s,X(`button`,{class:`vx`,"aria-label":`Close`,onclick:()=>p()},`×`),r>1?X(`button`,{class:`vp`,"aria-label":`Previous picture`,onclick:()=>c(-1)},`‹`):null,r>1?X(`button`,{class:`vn`,"aria-label":`Next picture`,onclick:()=>c(1)},`›`):null),u=()=>{let e=n[i],t=e.querySelector(`.pane`),a=e.querySelector(`img`),c=e.querySelector(`a[href]`),l;t?(l=t.cloneNode(!0),l.querySelectorAll(`img`).forEach(e=>e.removeAttribute(`loading`))):l=X(`img`,{src:a.currentSrc||a.src,alt:a.alt,draggable:`false`}),o.classList.remove(`near`),o.replaceChildren(l);let u=e.querySelector(`figcaption`)?.textContent??``,f=d(e);s.replaceChildren(X(`b`,{},`${i+1} / ${r}`),[f,u].filter(Boolean).map(e=>` · ${e}`).join(``),...c&&c.contains(a)?[` · `,X(`a`,{href:c.href,target:`_blank`,rel:`noopener noreferrer`},`Open on Mapillary`)]:[])},d=t=>{let n=t.parentElement;for(;n&&n!==e;){let e=n.previousElementSibling;if(e?.classList.contains(`part`))return e.textContent??``;n=e??n.parentElement}return``},f=e=>{if(e.key===`Escape`)p();else if(e.key===`ArrowLeft`)c(-1);else if(e.key===`ArrowRight`)c(1);else if(e.key===`Tab`){let t=[...l.querySelectorAll(`button,a`)];t[(t.indexOf(document.activeElement)+(e.shiftKey?-1:1)+t.length)%t.length]?.focus()}else return;e.preventDefault(),e.stopPropagation()},p=()=>{removeEventListener(`keydown`,f,!0),l.remove(),a?.focus?.()},m=0,h=0,g=0,_=0,v=!1,y=!1;o.addEventListener(`pointerdown`,e=>{m=e.clientX,h=e.clientY,g=o.scrollLeft,_=o.scrollTop,v=!1,y=!0}),o.addEventListener(`pointermove`,e=>{y&&(Math.hypot(e.clientX-m,e.clientY-h)>8&&(v=!0),o.classList.contains(`near`)&&e.pointerType===`mouse`&&(o.scrollLeft=g-(e.clientX-m),o.scrollTop=_-(e.clientY-h)))}),addEventListener(`pointerup`,function e(t){if(!l.isConnected)return removeEventListener(`pointerup`,e);if(!y)return;y=!1;let n=t.clientX-m;!o.classList.contains(`near`)&&r>1&&Math.abs(n)>50&&Math.abs(n)>Math.abs(t.clientY-h)&&c(n<0?1:-1)}),o.addEventListener(`click`,e=>{if(v)return;if(e.target===o)return p();let t=o.getBoundingClientRect(),n=o.firstElementChild.getBoundingClientRect(),r=(e.clientX-n.left)/n.width,i=(e.clientY-n.top)/n.height;o.classList.toggle(`near`)&&(o.scrollLeft=r*o.scrollWidth-t.width/2,o.scrollTop=i*o.scrollHeight-t.height/2)}),addEventListener(`keydown`,f,!0),document.body.append(l),u(),l.focus()}function Bm(e,t,n,r=Math.random){let i=Array.from({length:e},(e,t)=>t).filter(e=>!t.includes(e)&&e!==n);return i.length||(i=Array.from({length:e},(e,t)=>t).filter(t=>t!==n||e===1)),i[Math.floor(r()*i.length)]}function Vm(e,t,n){let r=1e9;for(let i of n)for(let n=2;n<i.length;n+=2){let a=i[n]-i[n-2],o=i[n+1]-i[n-1],s=Math.max(0,Math.min(1,((e-i[n-2])*a+(t-i[n-1])*o)/(a*a+o*o||1)));r=Math.min(r,Math.hypot(e-i[n-2]-a*s,t-i[n-1]-o*s))}return r}var Hm=(e,t)=>e<=t[0]?3:e<=t[1]?2:+(e<=t[2]),Um=`games`,Wm=2.6,Gm=420,Km=`M9.500 3h5v2l-1 1.500c3.500 1 5 4 5 7 0 3.500-2 6-4 7.500h-5c-2-1.500-4-4-4-7.500 0-3 1.500-6 5-7L9.500 5zM8 7C5.500 7.200 4 9 4 11.500M16 7c2.500.2 4 2 4 4.500`,qm=e=>e<1e3?`${Math.round(e)} μ.`:`${(e/1e3).toFixed(1).replace(`.`,`,`)} χλμ.`,Jm=class{en;changed;on=!1;chime=()=>{};day=()=>{};G=[];st={done:[],best:0,cur:-1,step:0,score:0};told=null;helped=!1;over=!1;jar=new Bn;v=new V;card=X(`section`,{class:`hunt`,hidden:!0,"aria-live":`polite`});hits=X(`div`,{class:`hunthits`});hit=X(`button`,{class:`huntjar`,hidden:!0,"aria-label":`Open the jar`,onclick:()=>this.found()});constructor(e,t){this.en=e,this.changed=t;try{this.st={...this.st,...JSON.parse(localStorage.getItem(Um)??`{}`)}}catch{}this.hits.append(this.hit),document.getElementById(`ui`).append(this.hits,this.card),this.jar.visible=!1,e.scene.add(this.jar),e.onFrame.push(()=>this.draw()),e.canvas.addEventListener(`click`,t=>{let n=this.task;if(!this.on||this.over||this.told||n?.k!==`where`||e.rig.wasDrag)return;t.stopImmediatePropagation();let r=e.city.ground(e.rig.ray(t.clientX,t.clientY));r&&this.guess(r.x,-r.z)},{capture:!0})}get task(){return this.G[this.st.cur]?.[this.st.step]}async toggle(){if(this.on)return this.stop();if(!this.G.length){try{let e=await c(`/city/hunt.json?v=`+this.en.city.version);e.ok&&(this.G=(await e.json()).games??[])}catch{}if(!this.G.length)return;this.build()}this.on=!0,this.day(!0),this.card.hidden=!1,this.task?this.start():this.fresh(),this.changed()}stop(){this.on=!1,this.day(!1),this.card.hidden=!0,this.hit.hidden=!0,this.jar.visible=!1,document.body.classList.remove(`guessing`),this.en.sDirty=!0,this.changed()}keep(){try{localStorage.setItem(Um,JSON.stringify(this.st))}catch{}}fresh(){this.st.done.length>=this.G.length&&(this.st.done=[]),this.st.cur=Bm(this.G.length,this.st.done,this.st.cur),this.st.step=0,this.st.score=0,this.over=!1,this.keep(),this.start()}start(){this.told=null,this.helped=!1;let e=this.task;if(this.put(e.k===`jar`?e.at:void 0),document.body.classList.toggle(`guessing`,e.k===`where`),e.k===`where`){let e=this.en.rig.goal;(this.en.rig.walk||e.dist<900||Math.hypot(e.x-350,e.z-150)>1800)&&this.en.rig.flyTo({x:350,z:250,dist:2100,tilt:35,az:0})}this.show()}next(){this.st.step++,this.st.step>=this.G[this.st.cur].length?(this.over=!0,this.st.done.includes(this.st.cur)||this.st.done.push(this.st.cur),this.st.best=Math.max(this.st.best,this.st.score),this.put(),document.body.classList.remove(`guessing`),this.keep(),this.show()):(this.keep(),this.start())}tell(e,t){this.told={got:e,line:t},this.chime(e),this.st.score+=e,this.keep(),this.hit.hidden=!0,document.body.classList.remove(`guessing`),this.show()}found(){this.told||this.task?.k!==`jar`||this.tell(this.helped?2:3,Y(`You found it!`))}guess(e,t){let n=this.task,r=n.l?Vm(e,t,n.l):Math.hypot(e-n.at[0],t-n.at[1]),i=Hm(r,n.r);this.put(n.at),this.en.rig.flyTo({x:n.at[0],z:-n.at[1],dist:420,tilt:45}),this.tell(i,`${Y(i===3?`Exactly there!`:i?`Close!`:`Not there.`)} ${qm(r)} ${Y(`away`)}`)}answer(e){let t=this.task;t.at&&this.en.rig.flyTo({x:t.at[0],z:-t.at[1],dist:500,tilt:45}),this.tell(e===t.a?3:0,e===t.a?Y(`Right!`):`${Y(`No. The right answer:`)} ${t.o[t.a]}`)}put(e){this.jar.visible=!!e,e&&this.jar.position.set(e[0],this.en.city.height(e[0],-e[1])-.05,-e[1]),this.en.sDirty=!0}build(){let e=new pa([[0,0],[.34,0],[.5,.25],[.78,.9],[.86,1.35],[.74,1.8],[.42,2.15],[.33,2.3],[.36,2.5],[.46,2.6],[.36,2.58],[.28,2.4]].map(([e,t])=>new B(e,t)),28),t=new ha(.3,.06,8,14),n=new q({uniforms:{...Z},side:2,vertexShader:Hu+`varying vec3 vW; varying vec3 vN; varying float vY; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vY=position.y; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Vu+`varying vec3 vW; varying vec3 vN; varying float vY; void main(){ vec3 N=normalize(vN); if(dot(N,cameraPosition-vW)<0.) N=-N; float band=smoothstep(.03,.0,abs(abs(vY-1.5)-.12)); vec3 a=mix(vec3(.50,.16,.065),vec3(.20,.055,.03),band*.7); a*=.9+.2*h21(floor(vW.xy*30.)); vec3 c=lit(a,N,vW,1.)+vec3(.22,.07,.02)*(.35+.25*sin(uTime*2.5)); gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`});this.jar.add(new K(e,n));for(let e of[-1,1]){let r=new K(t,n);r.position.set(e*.62,1.95,0),this.jar.add(r)}this.jar.traverse(e=>{e.renderOrder=8,e.frustumCulled=!1})}photo(e){let t=X(`figure`,{class:`huntpic`},X(`img`,{src:s(e.p),alt:`Street photograph`,onerror:()=>{t.replaceChildren(X(`p`,{},`The photograph did not come. Skip this one.`))}}),X(`figcaption`,{},i(),X(`a`,{href:`https://www.mapillary.com/app/?pKey=`+e.p,target:`_blank`,rel:`noopener noreferrer`},`${e.y} · ${e.u||`Mapillary`} · Mapillary, CC BY-SA 4.0`)));return t}show(){let e=this.st,t=this.G[e.cur].length,n=this.task,r=t*3,i=[X(`div`,{class:`hh`},du(Km,20),X(`b`,{},n?`${e.step+1} / ${t}`:Y(`Game`)),X(`span`,{},`★ ${e.score}`),X(`button`,{class:`no`,"aria-label":`Close`,onclick:()=>this.stop()},`×`)),X(`div`,{class:`hbar`},X(`i`,{style:`width:${(e.step+ +!!this.told)/t*100}%`}))];if(this.over||!n){this.card.replaceChildren(...i,X(`h3`,{},`${e.score} ${Y(`points out of`)} ${r}`),X(`p`,{},e.score>=r*.8?`You know the village like a local. Well done!`:e.score>=r*.5?`Very good! There is more to discover.`:`A good start. Play again and you will learn it.`),X(`p`,{class:`how`},`${Y(`Games played`)}: ${e.done.length} · ${Y(`Best`)}: ${e.best}`),X(`div`,{class:`ha`},X(`button`,{class:`pri`,onclick:()=>this.fresh()},`Another game`)));return}let a=this.told,o=X(`p`,{class:`kind`},`${e.step+1}. ${Y(n.k===`jar`?`Find the jar`:n.k===`where`?`Where is it?`:`Choose`)}`),s=a?[X(`h3`,{class:a.got?`yes`:`nope`},`${a.line} ${a.got?`+${a.got}`:``}`),n.n&&n.k!==`quiz`?X(`p`,{},X(`b`,{},n.n)):null,X(`p`,{},n.s),X(`div`,{class:`ha`},X(`button`,{class:`pri`,onclick:()=>this.next()},e.step+1<t?`Next`:`See the score`))]:[o,n.p?this.photo(n):null,X(`p`,{class:`hint`},n.q),n.k===`quiz`?X(`div`,{class:`opts`},...n.o.map((e,t)=>X(`button`,{onclick:()=>this.answer(t)},e))):X(`p`,{class:`how`},n.k===`jar`?`Come close to the red jar and tap it.`:`Tap the spot on the map. The names are hidden for now.`),X(`div`,{class:`ha`},n.k===`jar`?X(`button`,{class:`pri`,onclick:()=>this.help(n)},`Take me near`):null,X(`button`,{onclick:()=>this.next()},`Skip`),e.step===0?X(`button`,{onclick:()=>this.fresh()},`Another game`):null)];this.card.replaceChildren(...i,...s.filter(Boolean)),this.card.scrollTop=0}help(e){this.helped=!0;let[t,n]=e.at,r=(Math.abs(t)*7+Math.abs(n)*3)%6.28;this.en.rig.flyTo({x:t+Math.cos(r)*45,z:-n+Math.sin(r)*45,dist:300,tilt:48})}draw(){if(!this.on||!this.jar.visible){this.hit.hidden||(this.hit.hidden=!0);return}let e=this.jar.position,t=this.en.city.height(e.x,e.z)-.05;Math.abs(e.y-t)>.05&&(e.y=t);let n=this.en.rig.cam,r=this.v.set(e.x,t+Wm/2,e.z),i=r.distanceTo(n.position);r.project(n);let a=!!this.told||this.task?.k!==`jar`||i>Gm||r.z>1||Math.abs(r.x)>1||Math.abs(r.y)>1;this.hit.hidden!==a&&(this.hit.hidden=a),a||(this.hit.style.transform=`translate(${(r.x+1)/2*innerWidth}px,${(1-r.y)/2*innerHeight}px)`)}};function Ym(e){let t=e.toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/ς/g,`σ`);for(let[e,n]of[[`ου`,`W`],[`αι`,`e`],[`ει`,`i`],[`οι`,`i`],[`υι`,`i`],[`αυ`,`af`],[`ευ`,`ef`],[`μπ`,`f`],[`ντ`,`d`],[`γκ`,`g`],[`γγ`,`g`],[`θ`,`T`],[`ξ`,`kX`],[`ψ`,`pX`]])t=t.replaceAll(e,n);t=t.replace(/[α-ω]/g,e=>`afgdeziTiklmnXoprstifxpo`.at(`αβγδεζηθικλμνξοπρστυφχψω`.indexOf(e))??e);for(let[e,n]of[[`ou`,`W`],[`ai`,`e`],[`ei`,`i`],[`oi`,`i`],[`au`,`af`],[`eu`,`ef`],[`mp`,`f`],[`nt`,`d`],[`gk`,`g`],[`gg`,`g`],[`th`,`T`],[`8`,`T`],[`ch`,`x`],[`ph`,`f`],[`ks`,`kX`],[`ps`,`pX`]])t=t.replaceAll(e,n);return t.replace(/[bvuhywcj]/g,e=>({b:`f`,v:`f`,u:`i`,h:`x`,y:`i`,w:`o`,c:`k`,j:`z`})[e]).replace(/(.)\1+/g,`$1`).replace(/[^a-zA-Z0-9]+/g,` `).trim()}function Xm(e,t){let n=Ym(e).split(` `),r=[],i=0,a=0;for(;i<n.length;){let e=Math.min(n.length-i,60);for(;e>0;e--){let a=t.get(n.slice(i,i+e).join(` `));if(a){r.push(a);break}}e?i+=e:(a++,i++)}return a*2>n.length?[]:r}var Zm=(e,t)=>t.split(` `).some(t=>(` `+e).includes(` `+Ym(t.replace(/_/g,` `)))),Qm=[[`ψωμι αρτο`,`φουρνος`],[`φαρμακ χαπι`,`φαρμακειο`],[`γιατρο ιατρ κλινικ`,`ιατρειο`],[`δεμα δεματ κουριερ`,`κουριερ`],[`πειναω φαγητ φαω εστιατορ ταβερν`,`εστιατοριο`],[`σουβλακι γυρο πιτα`,`σουβλακια`],[`καφε ποτο`,`καφε`],[`πιτσα`,`πιτσαρια`],[`υπνο κοιμηθ ξενοδοχ διαμον δωματ`,`διαμονη`],[`ψωνι μαρκετ μπακαλ περιπτερ`,`μαρκετ μπακαλικο`],[`δημαρχ κοινοταρχ κοινοτικο συμβουλιο`,`συμβουλιο`],[`γκαραζ συνεργει μηχανικ`,`συνεργειο`],[`κουρε κομμωτ`,`κουρειο κομμωτηριο`],[`ανακυκλ σκουπιδ καδο`,`ανακυκλωση`]];function $m(e,t){let n=Ym(e).split(` `).filter(e=>e.length>3),r=Qm.filter(([t])=>Zm(Ym(e),t)).flatMap(([,e])=>e.split(` `).map(Ym)),i=null,a=0;for(let e of t.places){let o=Ym(e.n).split(` `).filter(e=>e.length>3),s=Ym(e.kind).split(` `).filter(e=>e.length>3),c=(e,t)=>{let n=Math.min(e.length,t.length,6);return n>3&&e.slice(0,n)===t.slice(0,n)},l=n.filter(e=>o.some(t=>c(e,t))).length*3+n.filter(e=>s.some(t=>c(e,t))).length*2+(r.some(e=>[...s,...o].some(t=>c(e,t)))?2:0),u=Math.hypot(e.x-t.me.x,e.z-t.me.z),d=l?l-Math.min(.9,u/4e3):0;d>a&&(a=d,i=e)}return i}function eh(e,t){let n=e.x-t.me.x,r=e.z-t.me.z,i=Math.hypot(n,r),a=((Math.atan2(n,-r)*180/Math.PI-t.me.az)%360+540)%360-180,o=Math.abs(a)<40?`ευθεία μπροστά σου`:Math.abs(a)>140?`πίσω σου`:a>0?`προς τα δεξιά σου`:`προς τα αριστερά σου`;if(i<25)return`${e.n}; Εδώ είσαι, μπροστά του!`;let s=t.street(e.x,e.z),c=i<950?`${Math.max(1,Math.round(i/50))*50} μέτρα`:`${(i/1e3).toFixed(1).replace(`.`,`,`)} χιλιόμετρα`;return`${e.n}; Είναι ${o}, κάπου ${c}${s?`, ${/^Λεωφ/.test(s)?`στη `+s.replace(/^Λεωφόρος/,`Λεωφόρο`):`στην οδό `+s}`:``}.`}function th(e,t){let n=Ym(e),r=t.rnd??Math.random,i=e=>e[Math.floor(r()*e.length)%e.length],a=Math.round(t.temp);if(!n)return{text:`Τι είπες; Δεν άκουσα.`};if(Zm(n,`αντιο τα_λεμε στο_καλο φευγω πρεπει_να_φυγω καληνυχτα μπαι bye`))return{text:i([`Στο καλό!`,`Γεια σου, καλό δρόμο!`,`Άντε, τα λέμε!`]),bye:!0};if(Zm(n,`ευχαριστ`))return{text:i([`Παρακαλώ!`,`Τίποτα, να είσαι καλά!`])};if(Zm(n,`πως_σε_λεν το_ονομα_σου ποιος_εισαι ποια_εισαι`))return{text:`Είμαι φανταστικό πρόσωπο, όνομα δεν έχω. Για τον Κόρνο όμως ρώτα με ό,τι θες!`};if(Zm(n,`τι_ωρα ωρα_ειναι`))return{text:`Είναι ${t.hour%12||12}${t.minute?` και ${t.minute}`:``}.`};if(Zm(n,`καιρο κρυο ζεστη βροχ βρεχει βαθμ ηλιο θερμοκρασ`))return{text:`${t.sky} Έχει ${a} ${Math.abs(a)===1?`βαθμό`:`βαθμούς`}.`};let o=Zm(n,`που_ειν που_εχ που_βρισκ που_να που_μπορ που_πα που_θα πως_πα πως_θα_πα ψαχνω κοντα_εδω θελω_να_φα πειναω δειξε`),s=$m(e,t);if(o&&s)return{text:eh(s,t)};if(o)return{text:`Αυτό δεν το ξέρω πού είναι. Ψάξε το στην Αναζήτηση του χάρτη.`};let c=null,l=0;for(let e of t.topics)for(let t of e.k){let r=Ym(t);r.length>l&&(` `+n).includes(` `+r)&&(c=e,l=r.length)}return c?{text:i(c.a)}:s?{text:s.info?s.info.split(/(?<=[.!;]) /).slice(0,2).join(` `):eh(s,t)}:Zm(n,`τι_κανεις τι_κανετε πως_εισαι πως_εισται πως_πα τι_νεα ολα_καλα`)?{text:i([`Καλά, δόξα τω Θεώ! Εσύ;`,`Μια χαρά! Βγήκα μια βόλτα.`,`Καλά είμαστε. Εσύ από πού είσαι;`])}:Zm(n,`ειμαι_απο απο_`)?{text:`Καλώς ήρθες στον Κόρνο!`}:Zm(n,`καλα μια_χαρα πολυ_καλα ωραι`)?{text:i([`Χαίρομαι! Θες να μάθεις κάτι για το χωριό;`,`Μπράβο! Πάντα έτσι.`])}:Zm(n,`γεια γειασ καλημερ καλησπερ χαιρετ`)?{text:i([`Τι κάνεις; Όλα καλά;`,`Πώς από εδώ; Βόλτα στο χωριό;`])}:/^(ne|oxi|ok|nai|entaxi|edakXi)$/.test(n)?{text:`Ωραία. Αν θες κάτι για το χωριό, ρώτα με.`}:{text:i([`Αυτό δεν το ξέρω. Ρώτα με για τα πιθάρια, το μέλι ή την παλιά εκκλησία.`,`Δεν ξέρω να σου πω. Αν ψάχνεις κάποιο μαγαζί, πες μου ποιο.`])}}var nh=[`birds`,`cricket`,`cicada`],rh=[...nh,`cat1`,`cat2`,`cat3`,`bells`,`rooster`],ih=class{en;near;on=!0;c=null;out;wind;rain;cars;tone;loops={};bufs={};cock=5;rung=-1e9;heard=[];last=null;gone=0;t=0;constructor(e,t){this.en=e,this.near=t;try{this.on=localStorage.getItem(`sound`)!==`off`}catch{}let n=()=>{this.on&&this.begin()};for(let e of[`pointerup`,`keydown`,`touchend`])addEventListener(e,n,{passive:!0});document.addEventListener(`visibilitychange`,()=>{this.c&&(document.hidden?this.c.suspend():this.on&&this.c.resume())}),e.onFrame.push(e=>this.update(e))}toggle(){this.on=!this.on;try{localStorage.setItem(`sound`,this.on?`on`:`off`)}catch{}return this.on?this.begin():this.c?.suspend(),this.on}get playing(){return this.on&&this.c?.state===`running`}begin(){if(this.c)this.c.state===`suspended`&&!document.hidden&&this.c.resume();else try{this.c=new AudioContext,this.build(this.c)}catch{this.c=null}}ambience;quiet=!1;balance(e){let t=this.talking.size>0||`speechSynthesis`in window&&speechSynthesis.speaking;t!==this.quiet&&(this.quiet=t,this.ambience.gain.setTargetAtTime(+!t,e.currentTime,t?.004:.45))}build(e){this.out=e.createGain(),this.ambience=e.createGain(),this.ambience.connect(this.out),this.out.gain.value=.55;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination);let n=e.createBuffer(1,e.sampleRate*4,e.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<r.length;e++)i=i*.97+(Math.random()*2-1)*.03,r[e]=i*6+(Math.random()*2-1)*.12;for(let e=0;e<4e3;e++){let t=e/4e3;r[e]=r[e]*t+r[r.length-4e3+e]*(1-t)}let a=(t,r,i=.7)=>{let a=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain();return a.buffer=n,a.loop=!0,a.loopEnd=4-4e3/e.sampleRate,o.type=t,o.frequency.value=r,o.Q.value=i,s.gain.value=0,a.connect(o).connect(s).connect(this.ambience),a.start(0,Math.random()*3),[s,o]};[this.wind]=a(`lowpass`,420),[this.rain]=a(`highpass`,1800),[this.cars,this.tone]=a(`bandpass`,260,.6),this.learn();for(let t of rh)c(`/sounds/${t}.mp3`,{priority:`low`}).then(async n=>{if(n.ok&&(this.bufs[t]=await e.decodeAudioData(await n.arrayBuffer()),nh.includes(t))){let n=e.createBufferSource(),r=e.createGain();n.buffer=this.bufs[t],n.loop=!0,r.gain.value=0,n.connect(r).connect(this.ambience),n.start(0,Math.random()*n.buffer.duration),this.loops[t]=r}}).catch(()=>{})}play(e,t,n=1,r=0){let i=this.c,a=this.bufs[e];if(!i||!a||!this.playing)return;let o=i.createBufferSource(),s=i.createGain(),c=i.createStereoPanner();o.buffer=a,o.playbackRate.value=n,s.gain.value=t,c.pan.value=r,o.connect(s).connect(c).connect(this.out),o.start(),this.heard.push(e)}clips=new Map;lines=new Map;talking=new Map;turn=new Map;spoken=0;async learn(){try{let e=await c(`/voice/index.json`,{priority:`low`});if(e.ok)for(let[t,n,r]of await e.json())this.clips.set(Ym(t),{id:n,s:r})}catch{}}clip(e){let t=this.lines.get(e);return t||(t=c(`/voice/${e}.mp3`).then(async e=>e.ok&&this.c?await this.c.decodeAudioData(await e.arrayBuffer()):null).catch(()=>null),this.lines.set(e,t)),t}speak(e,t,n,r=1,i=0){if(this.hush(e),!this.playing)return 0;let a=Xm(t,this.clips);if(!a.length)return 0;let o=(this.turn.get(e)??0)+1;return this.turn.set(e,o),Promise.all(a.map(e=>this.clip(e.id))).then(a=>{let s=this.c;if(!s||!this.playing||this.turn.get(e)!==o)return;let c=s.createGain(),l=s.createStereoPanner(),u=[];c.gain.value=n*1.5,l.pan.value=i,c.connect(l).connect(this.out);let d=s.currentTime+.02;for(let e of a)if(e){let t=s.createBufferSource();t.buffer=e,t.playbackRate.value=r,t.connect(c),t.start(d),d+=e.duration/r+.07,u.push(t)}let f=u.at(-1);f&&(this.talking.set(e,u),this.balance(s),f.onended=()=>{this.talking.get(e)===u&&this.talking.delete(e),this.balance(s)},this.heard.push(`voice:`+t),this.spoken++)}),a.reduce((e,t)=>e+t.s/r+.07,.1)}hush(e){for(let[t,n]of this.talking)if(!e||t===e){for(let e of n)try{e.stop()}catch{}this.talking.delete(t)}if(e)this.turn.set(e,(this.turn.get(e)??0)+1);else for(let e of this.turn.keys())this.turn.set(e,this.turn.get(e)+1)}blip(e,t,n,r,i=0,a=`sine`,o=0){let s=this.c;if(!s||!this.playing)return;let c=s.currentTime+i,l=s.createOscillator(),u=s.createGain(),d=s.createStereoPanner();l.type=a,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(t,c+n),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(r,c+Math.min(.02,n/3)),u.gain.exponentialRampToValueAtTime(1e-4,c+n),d.pan.value=o,l.connect(u).connect(d).connect(this.out),l.start(c),l.stop(c+n+.05)}step(){let e=this.c,t=e.createBufferSource(),n=e.createBuffer(1,e.sampleRate*.09,e.sampleRate),r=n.getChannelData(0);for(let t=0;t<r.length;t++)r[t]=(Math.random()*2-1)*Math.exp(-t/(e.sampleRate*.018));let i=e.createBiquadFilter(),a=e.createGain();i.type=`bandpass`,i.frequency.value=500+Math.random()*350,a.gain.value=.3,t.buffer=n,t.connect(i).connect(a).connect(this.out),t.start()}bump(){this.blip(150,60,.16,.3,0,`sine`)}chime(e){e?[523,659,784,1047].slice(0,e+1).forEach((e,t)=>this.blip(e,e,.45,.13,t*.09,`triangle`)):this.blip(240,170,.35,.12,0,`triangle`)}update(e){let t=this.c;if(!t||!this.playing)return;this.balance(t);let r=this.en.rig.walk,i=this.en.rig.goal,a=r?.x??i.x,o=r?.z??i.z,s=r?0:i.dist,c=Math.max(0,1-s/1600),l=this.near.now(),u=l.hour,d=this.near.rain()<.2;if(r?(this.last&&(this.gone+=Math.hypot(a-this.last[0],o-this.last[1]),this.gone>.78&&(this.gone<6&&this.step(),this.gone=0)),this.last=[a,o]):this.last=null,(this.cock-=e)<0&&(this.cock=25+Math.random()*60,u>4.8&&u<8&&c>.3&&this.play(`rooster`,.12*c,.95+Math.random()*.1,Math.random()*1.4-.7)),(this.t-=e)>0)return;this.t=.2;let f=0,p=0;if(s<500)for(let e of this.near.cars()){let t=Math.hypot(e.x-a,e.z-o)+s*.4,n=Math.max(0,1-t/120)**2*Math.min(1,e.v/8+.15);f+=n,p=Math.max(p,n*e.v)}let m=t.currentTime,h=this.en.city.height(a,o)>0?c*c:0;if(u>6&&u<20&&s<500&&m-this.rung>240)for(let[e,t]of n.bells??[])Math.hypot(e-a,-t-o)<90&&(this.rung=m,this.play(`bells`,.3*(1-s/700)));let g=(e,t)=>e.setTargetAtTime(t,m,.35);g(this.wind.gain,Math.min(.09,Math.max(0,l.wind-4)*.012)),g(this.rain.gain,Math.min(.5,this.near.rain()*.12)),g(this.cars.gain,Math.min(.55,f*.45)),g(this.tone.frequency,200+p*22);let _=(e,t)=>{this.loops[e]&&g(this.loops[e].gain,t)};_(`birds`,d&&u>6.3&&u<17.5+(l.month>3&&l.month<10?2:0)?.3*h:0),_(`cicada`,d&&l.month>4&&l.month<9&&l.temp>25&&u>8&&u<20?.16*h:0),_(`cricket`,d&&l.temp>15&&l.month>3&&l.month<11&&(u>19.5||u<5)?.14*h:0)}},ah=n.text??{},oh=(()=>{if(!n.home)return!0;try{return[new URL(n.home).hostname,`localhost`,`127.0.0.1`].includes(location.hostname)}catch{return!1}})(),sh={jar:`M9.500 3h5v2l-1 1.500c3.500 1 5 4 5 7 0 3.500-2 6-4 7.500h-5c-2-1.500-4-4-4-7.500 0-3 1.500-6 5-7L9.500 5zM8 7C5.500 7.200 4 9 4 11.500M16 7c2.500.2 4 2 4 4.500`,here:`M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M12 2v3M12 19v3M2 12h3M19 12h3`,walk:`M14.500 4.200a1.700 1.700 0 1 1-3.400 0a1.700 1.700 0 1 1 3.400 0M12.500 8l-1.500 5.500 3 2.500 1 5M11 13.500l-1 4-2.500 3.500M12.500 8L9 9.500 8 12.500M12.500 8l2 3 3 1`,search:`M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.500 4.500`,layers:`M12 4l8 4.500-8 4.500-8-4.500zM4 13l8 4.500 8-4.500`,places:`M12 21c-4-5-6-8-6-11a6 6 0 1 1 12 0c0 3-2 6-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4`,film:`M4 6h16v12H4zM8 6v12M16 6v12M4 12h16`,pulse:`M3 12h4l3-7 4 14 3-7h4`,x:`M6 6l12 12M18 6L6 18`,play:`M8 5l11 7-11 7z`,pause:`M8 5v14M16 5v14`,follow:`M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 3v4M12 17v4M3 12h4M17 12h4`,feed:`M4 6h16M4 12h16M4 18h10`,moon:`M19 14a8 8 0 1 1-9-9 6.500 6.500 0 0 0 9 9z`,bell:`M6 16V11a6 6 0 1 1 12 0v5l1.500 2h-15zM10 20.500h4`,info:`M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 11v5M12 8v.1`,cog:`M4 7h10M18 7h2M4 17h2M10 17h10M16 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5`},ch={observed:`Observed`,estimated:`Estimated`,scheduled:`Scheduled, not confirmed`,historical:`Historical record`,simulated:`Simulated`},lh={IN_TRANSIT_TO:`Next stop`,STOPPED_AT:`Stopped at`,INCOMING_AT:`Arriving at`},uh={EMPTY:`empty`,MANY_SEATS_AVAILABLE:`many seats`,FEW_SEATS_AVAILABLE:`few seats`,STANDING_ROOM_ONLY:`standing room`,CRUSHED_STANDING_ROOM_ONLY:`packed`,FULL:`full`,NOT_ACCEPTING_PASSENGERS:`not boarding`},dh=e=>[`north`,`northeast`,`east`,`southeast`,`south`,`southwest`,`west`,`northwest`][Math.round((e%360+360)%360/45)%8],fh=(e,t)=>{try{return JSON.parse(localStorage.getItem(`lb.`+e)??`null`)??t}catch{return t}},ph=(e,t)=>{try{localStorage.setItem(`lb.`+e,JSON.stringify(t))}catch{}},mh=class{en;live;fleet;world;clock;hooks;root=document.getElementById(`ui`);sel=null;panel=X(`aside`,{class:`panel`,hidden:!0,"aria-label":`Details`});drawer=X(`section`,{class:`drawer`,hidden:!0});open=``;feedEl=X(`ol`,{class:`feed`});clockEl=X(`span`,{class:`clock`});dateEl=X(`span`,{class:`date`});wxEl=X(`span`,{class:`wx`});status=X(`button`,{class:`status`,title:`Data sources`,onclick:()=>this.toggle(`sources`)});bar=X(`div`,{class:`tbar`});toast=X(`div`,{class:`toast`,role:`status`});poi=[];streets=[];hoods=[];ambient=!1;feedOpen=fh(`feed`,innerWidth>760&&innerHeight>520);panelT=0;lastPanel=``;notify=fh(`notify`,!1);hood=null;constructor(e,t,r,i,a,o){this.en=e,this.live=t,this.fleet=r,this.world=i,this.clock=a,this.hooks=o,this.opts=new gm(e,this.panel);let s=(e,t,n,r,i,a=!1)=>X(`button`,{class:`ib`+(a?` more`:``),id:`b-`+e,title:n,onclick:()=>{let t=this.root.querySelector(`.rail`);t.classList.remove(`all`),t.querySelector(`#b-menu`)?.setAttribute(`aria-expanded`,`false`),(i??(()=>this.toggle(e)))()}},du(t),X(`span`,{},r));this.root.append(X(`header`,{class:`mast`},X(`div`,{class:`id`},n.over?X(`p`,{class:`over`},n.over):null,X(`h1`,{},n.title)),n.by?.name?X(`p`,{class:`by`},`by `,n.by.url?this.a(n.by.name,n.by.url):n.by.name):null,X(`p`,{},this.clockEl,this.dateEl),X(`p`,{},this.wxEl)),X(`nav`,{class:`rail`,"aria-label":`Tools`},s(`search`,sh.search,`Search  /`,`Search`),s(`walk`,sh.walk,`Walk through the village  V`,`Walk`,()=>this.walk()),s(`places`,sh.places,`Places & saved views  P`,`Places`),s(`here`,sh.here,`Where am I`,`Where am I`,()=>this.here.toggle()),X(`button`,{class:`ib`,id:`b-menu`,"aria-label":`Menu`,"aria-expanded":`false`,onclick:e=>{let t=this.root.querySelector(`.rail`).classList.toggle(`all`);e.currentTarget.setAttribute(`aria-expanded`,String(t))}},du(`M4 7h16M4 12h16M4 17h16`),X(`span`,{},`Menu`)),X(`hr`,{}),s(`layers`,sh.layers,`Layers  L`,`Map layers`,void 0,!0),s(`time`,sh.moon,`Time of day & playback  T`,`Time & maps`,void 0,!0),n.hunt?s(`hunt`,sh.jar,`Jar hunt`,`Jar hunt`,()=>void this.hunt.toggle(),!0):null,s(`ambient`,sh.film,`Ambient mode  M`,`Film`,()=>this.setAmbient(!this.ambient),!0),s(`sound`,`M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11`,`Sound`,`Sound`,()=>{let e=this.sound?.toggle();this.root.querySelector(`#b-sound`).classList.toggle(`mute`,!e),this.say(Y(e?`Sound on`:`Sound off`))},!0),X(`hr`,{}),s(`settings`,sh.cog,`Settings`,`Settings`,void 0,!0),s(`about`,sh.info,`About  ?`,`About`,void 0,!0)),X(`section`,{class:`feedbox`,"aria-label":`City activity`},X(`button`,{class:`feedhead`,"aria-expanded":String(this.feedOpen),onclick:e=>{this.feedOpen=!this.feedOpen,ph(`feed`,this.feedOpen),e.currentTarget.setAttribute(`aria-expanded`,String(this.feedOpen)),this.feedEl.hidden=!this.feedOpen}},`City activity`,X(`i`)),this.feedEl),this.drawer,this.panel,this.bar,this.status,this.toast),this.panel.addEventListener(`click`,e=>{let t=e.target.closest(`figure`);!t||e.target.closest(`figcaption`)||!t.querySelector(`img`)||e.ctrlKey||e.metaKey||(e.preventDefault(),zm(this.panel,t))});let c=!1;this.hunt=new Jm(e,()=>document.getElementById(`b-hunt`)?.classList.toggle(`on`,this.hunt.on)),this.hunt.day=t=>{t&&a.lightOffset==null&&e.night>.3?(a.setLight(11),c=!0):!t&&c&&(a.setLight(null),c=!1)},this.headsUp=new Lm(t,()=>this.clock.isLive,e=>this.select({t:`entity`,id:e},!0),()=>this.notify),this.here=new Rm(e,e=>this.say(e),()=>this.root.querySelector(`#b-here`)?.classList.toggle(`on`,this.here.on)),this.feedEl.hidden=!this.feedOpen,t.onObs.push(()=>this.renderFeed()),t.onEvents.push((e,t)=>{this.renderFeed(),!t&&this.notify&&this.pushNotes(e)}),t.onState.push(()=>this.renderStatus()),setInterval(()=>{this.renderStatus(),this.renderFeed(),this.open!==`sources`&&this.open},15e3),setInterval(()=>this.renderMast(),1e3),a.onChange.push(()=>{this.renderMast(),this.renderBar(),this.open===`time`&&this.renderTime()}),t.onEnv.push(()=>this.renderMast()),e.rig.onFollowLost=()=>this.refreshPanel(!0),addEventListener(`keydown`,e=>this.key(e));let l,u=()=>{document.body.classList.remove(`idle`),clearTimeout(l),this.ambient&&(l=setTimeout(()=>document.body.classList.add(`idle`),3500))};addEventListener(`pointermove`,u),addEventListener(`keydown`,u),addEventListener(`pointerdown`,u),document.addEventListener(`fullscreenchange`,()=>{!document.fullscreenElement&&this.ambient&&this.setAmbient(!1)}),e.rig.onUser=()=>{this.ambient&&(this.cineHold=performance.now()+25e3)},this.renderMast(),this.renderBar(),this.renderStatus()}cineHold=0;opts;say(e){this.toast.textContent=e,this.toast.classList.add(`on`),clearTimeout(this.toast.t),this.toast.t=setTimeout(()=>this.toast.classList.remove(`on`),2800)}key(e){if(e.target.closest(`input,textarea`)){e.key===`Escape`&&this.close();return}if(e.metaKey||e.ctrlKey||e.altKey||e.key===`Escape`&&this.opts.back())return;let t=e.key.toLowerCase();t===`/`?(e.preventDefault(),this.toggle(`search`)):t===`?`?this.toggle(`about`):t===`l`?this.toggle(`layers`):t===`p`?this.toggle(`places`):t===`t`?this.toggle(`time`):t===`v`?this.walk():t===`m`?this.setAmbient(!this.ambient):t===`h`?document.body.classList.toggle(`bare`):t===`u`?this.underground(!this.fleet.xray):t===`n`?this.en.rig.flyTo({az:0},.8):t===`escape`&&(this.ambient?this.setAmbient(!1):this.open?this.close():this.select(null))}walk=()=>{};notes=null;subject(e){if(e.t===`event`||e.t===`obs`)return null;let t=this.where(e),n=e.t===`entity`?this.live.entities.get(e.id):null;return!t||e.t===`entity`&&(!n||a.has(n.kind))?null:{about:n?n.label:e.name||this.panel.querySelector(`h2`)?.textContent||``,ref:`id`in e?String(e.id??``):``,x:t[0],z:t[1]}}underground(e){this.fleet.xray=+!!e,this.say(e?`Underground view`:`Surface view`)}renderMast(){let e=this.clock.now();this.clockEl.textContent=mu(e),this.dateEl.textContent=new Date(e).toLocaleDateString(n.text?.ui?document.documentElement.lang:`en-US`,{timeZone:n.tz,weekday:`long`,month:`long`,day:`numeric`});let t=this.clock.weather(),r=this.live.get(`tide`),i=[];t?.tempC!=null&&i.push(hu(t.tempC)),t?.text?i.push(Y(String(t.text))):t?.wx&&i.push(t.wx),t?.windMps>5&&i.push(`${dh(t.windDir??0)} wind ${gu(t.windMps)}`),r?.trend&&this.clock.isLive&&i.push(`tide ${r.trend}`),this.wxEl.textContent=i.join(` · `).replace(/^(\d+°) · (.)/,(e,t,n)=>`${t} · ${n.toUpperCase()}`)}renderStatus(){let e=[...this.live.health.values()].filter(e=>e.state!==`dormant`),t=e.filter(e=>e.state===`error`||e.state===`stale`).length,n=this.status;n.className=`status `+(this.live.connected?t>e.length*.25?`warn`:`ok`:`off`),[...this.fleet.tracks.keys()].filter(e=>{let t=this.live.entities.get(e);return!t||Sd(t)}).length,n.replaceChildren(X(`i`),this.live.connected?Y(`Public copy · live weather`):`Reconnecting…`)}feedItems(){let e=this.clock.now(),t=[],n=this.clock.isLive?[...this.live.obs.values()]:this.clock.pastObs;for(let e of n)(!this.hood||e.lat!=null&&this.inHood(e.lon,e.lat))&&t.push({t:e.t,id:e.id,text:e.text,sub:e.certainty===`observed`?``:e.certainty===`correlation`?`Coincidence in the data`:`Inferred`,w:e.weight,act:()=>this.select({t:`obs`,id:e.id},!0),c:`o-`+e.certainty,icon:e.kind});for(let n of this.live.events.values()){if(n.t>e+6e4||n.severity<1&&!(this.world.isLive(n,e)&&(!n.end||!n.start||n.end-n.start<18e6)&&[`sports`,`concert`,`theater`,`festival`,`fireworks`,`parade`,`market`,`satellite-pass`].includes(n.kind))||n.basis===`historical`||n.start&&n.start>e+108e5||n.end&&n.end<e||e-Math.max(n.t,n.start??0)>1296e5&&n.severity<2)continue;let r=Cd(n);!r||!r.on&&n.severity<2||(!this.hood||n.lat!=null&&this.inHood(n.lon,n.lat))&&t.push({t:Math.min(e,Math.max(n.t,n.start&&n.start<=e?n.start:0)),id:n.id,text:n.title,sub:n.place&&!n.title.includes(n.place)?n.place:``,w:.3+n.severity*.18+(this.world.isLive(n,e)?.1:0),act:()=>this.select({t:`event`,id:n.id},!0),c:`sev`+n.severity,icon:r.icon})}let r=new Set;return t.sort((t,n)=>n.w*2.4-(e-n.t)/72e5-(t.w*2.4-(e-t.t)/72e5)).filter(e=>{let t=e.text.slice(0,46);return!r.has(t)&&(r.add(t),!0)}).slice(0,24).sort((e,t)=>t.t-e.t)}feedKey=``;renderFeed(){if(this.feedEl.hidden)return;let e=this.feedItems(),t=this.clock.now(),n=e.map(e=>e.id+e.text).join(`|`)+this.hood;if(n!==this.feedKey){let r=new Set([...this.feedEl.children].map(e=>e.k));this.feedKey=n,this.feedEl.replaceChildren(...e.map(e=>{let n=X(`li`,{class:e.c+(r.size&&!r.has(e.id)?` new`:``)},X(`button`,{onclick:e.act},X(`time`,{},xu(t-e.t)),X(`span`,{},e.text,e.sub?X(`em`,{},e.sub):null)));return n.k=e.id,n.ts=e.t,n})),e.length||this.feedEl.append(X(`li`,{class:`quiet`},`Nothing notable right now.`))}else for(let e of this.feedEl.children){let n=e.querySelector(`time`);n&&(n.textContent=xu(t-e.ts))}}select(e,t=!1){if(this.sel=e,this.fleet.selected=e?.t===`entity`?e.id:null,this.world.selected=e&&(e.t===`entity`||e.t===`event`)?e.id:null,this.world.invalidate(),this.lastPanel=``,!e){this.panel.hidden=!0,this.en.rig.follow&&(this.en.rig.follow=null);return}let n=this.where(e);if(t&&n){let t=this.en.rig.goal.dist;this.en.rig.flyTo({x:n[0],z:n[1],dist:Math.min(t,e.t===`entity`&&a.has(this.live.entities.get(e.id)?.kind??`other`)?1800:2600)}),e.t===`entity`&&this.fleet.tracks.has(e.id)&&setTimeout(()=>this.follow(),60)}this.refreshPanel(!0)}where(e){if(e.t===`entity`){let t=this.fleet.tracks.get(e.id);if(t)return[t.x,t.z];let n=this.live.entities.get(e.id);return n?[ou(n.lon),su(n.lat)]:null}if(e.t===`event`){let t=this.live.events.get(e.id);if(!t)return null;let n=t.props.venue?this.world.venues.get(String(t.props.venue)):null;return t.lat==null?n?[ou(n.lon),su(n.lat)]:null:[ou(t.lon),su(t.lat)]}if(e.t===`obs`){let t=this.live.obs.get(e.id)??this.clock.pastObs.find(t=>t.id===e.id);return t?.lat==null?null:[ou(t.lon),su(t.lat)]}return[e.x,e.z]}riding=null;rideTimer=null;rideOpened=!1;ride(){if(this.sel?.t!==`entity`)return;let e=this.sel.id,t=this.en.rig,n=this.fleet.tracks.get(e);if(!n)return;let r=n.kind===`aircraft`||n.kind===`helicopter`,i=n.kind===`ferry`||n.kind===`vessel`;t.startFollow(()=>this.fleet.pos(e)),t.goal.dist=r?420:i?260:240,t.goal.tilt=r?18:i?24:38,this.riding=e,this.rideTimer||=(this.en.r.domElement.addEventListener(`pointerdown`,()=>{this.riding=null}),setInterval(()=>{let e=this.riding?this.fleet.tracks.get(this.riding):null;if(!e||!t.follow){this.riding&&(this.riding=null,this.refreshPanel(!0)),this.rideOpened&&(this.rideOpened=!1,this.underground(!1));return}t.goal.az=t.pose.az+((e.hd-t.pose.az)%360+540)%360-180;let n=e.u===1;n&&!this.fleet.xray?(this.underground(!0),this.rideOpened=!0):!n&&this.rideOpened&&(this.rideOpened=!1,this.underground(!1))},120)),this.refreshPanel(!0)}follow(){if(this.sel?.t!==`entity`)return;let e=this.sel.id;this.en.rig.startFollow(()=>this.fleet.pos(e)),this.en.rig.goal.dist>5200&&(this.en.rig.goal.dist=1900),this.refreshPanel(!0)}tick(e){e-this.panelT>900&&(this.panelT=e,this.refreshPanel(!1)),this.ambient&&e>this.cineHold&&e>this.cineNext&&this.cinematic(e)}still(e,t){let n=e.startsWith(`https://camera.invalid/`),r=()=>`/api/img?u=`+encodeURIComponent(e)+`&t=`+(n?Date.now():Math.floor(Date.now()/6e4)),i=X(`img`,{src:r(),alt:t,loading:n?`eager`:`lazy`});if(n){let e=()=>setTimeout(()=>{i.isConnected&&(i.src=r())},4e3);i.onload=e,i.onerror=e}return i}row(e,t){return t==null||t===``?null:X(`div`,{class:`row`},X(`dt`,{},e),X(`dd`,{},t))}refreshPanel(e){let t=this.sel;if(!t)return;let n=[];if(t.t===`entity`){let e=this.live.entities.get(t.id)??this.fleet.tracks.get(t.id)?.e;if(!e){this.panel.replaceChildren(this.xbtn(),X(`p`,{class:`gone`},`No longer reporting.`));return}n=this.entity(e)}else if(t.t===`event`){let e=this.live.events.get(t.id);if(!e){this.select(null);return}n=this.event(e)}else if(t.t===`obs`){let e=this.live.obs.get(t.id)??this.clock.pastObs.find(e=>e.id===t.id);if(!e){this.select(null);return}n=this.obs(e)}else n=this.place(t);let r=this.panel.querySelector(`.async`),i=n.map(e=>e?.textContent??``).join(`¦`)+ +!!this.en.rig.follow;if(!e&&i===this.lastPanel)return;this.lastPanel=i,this.panel.hidden=!1;let a=this.panel.scrollTop;this.panel.replaceChildren(this.xbtn(),this.bigbtn(),...n.filter(Boolean)),r&&!e?this.panel.append(r):(t.t===`entity`||t.t===`event`||t.t===`place`||t.t===`building`)&&this.extra(t),this.panel.scrollTop=e?0:a,this.panel.querySelector(`.fixes`)?.remove();let o=this.notes&&this.subject(t);o&&this.panel.append(...this.notes.foot(o)),t.t===`building`&&this.opts.offer(t.id,()=>this.sel===t)}xbtn(){return X(`button`,{class:`x`,"aria-label":`Close`,onclick:()=>this.select(null)},du(sh.x,14))}prov(e,t,n){let r=this.clock.now()-t,i=this.live.health.get(e);return X(`p`,{class:`prov`+(n===`observed`?``:` soft`)},X(`b`,{},ch[n]??n),r>-6e4&&r<3456e7?` · ${xu(r)} ago`:``,` · ${this.srcName(e)}`,i?.state===`stale`||i?.state===`error`?X(`em`,{},` · source not responding`):``)}names=new Map;srcName(e){return this.names.get(e)??e}setNames(e){for(let t of e)this.names.set(t.id,t.name)}entity(e){let t=e.props,r=e.kind===`aircraft`||e.kind===`helicopter`,i=a.has(e.kind),o=[],s=e.label,c=Sd(e)?.name??e.kind,l=this.fleet.tracks.get(e.id);if(r)c=t.typeName??t.type??(e.kind===`helicopter`?`Helicopter`:`Aircraft`),o.push(t.from||t.to?this.row(`Route`,[t.from,t.to].filter(Boolean).join(` → `)):null,this.row(`Altitude`,t.onGround?`On the ground`:e.alt==null?null:`${Math.round(e.alt/.3048/100)*100} ft${t.vr>1.5?`, climbing`:t.vr<-1.5?`, descending`:``}`),this.row(`Speed`,e.speed?`${Math.round(e.speed/.5144)} kt`:null),this.row(`Heading`,e.heading==null?null:dh(e.heading)),this.row(`Callsign`,t.callsign===s?null:t.callsign));else if(e.kind===`vessel`)c=t.class?`${t.class[0].toUpperCase()}${t.class.slice(1)} vessel`:`Vessel`,o.push(this.row(`Status`,t.status),this.row(`Destination`,t.dest),this.row(`Speed`,e.speed==null?null:`${(e.speed/.5144).toFixed(1)} kt`),this.row(`Length`,t.length?`${Math.round(t.length)} m`:null));else if(i)c={subway:`Subway`,lightrail:`Trolley`,commuter:`Commuter rail`,bus:`Bus`,silverline:`Silver Line`,ferry:`Ferry`,shuttle:`Shuttle`,amtrak:`Amtrak`}[e.kind],s=[`Red`,`Orange`,`Blue`].includes(t.route)?`${t.route} Line`:/^Green/.test(t.route)?`Green Line ${t.route.slice(-1)}`:t.route===`Mattapan`?`Mattapan trolley`:e.label,o.push(this.row(`Toward`,t.to),this.row(lh[t.status]??`Stop`,t.stop),this.row(`Crowding`,uh[t.occupancy]),this.row(`Car`,t.vehicle),this.row(`Train`,t.train),this.row(`Speed`,e.speed?gu(e.speed):null),l?.u===1?this.row(`Position`,`Underground`):null);else if(e.kind===`bikeshare`)c=ah.bikeshare??`Bike share`,o.push(this.row(`Bikes`,`${t.bikes??0}${t.ebikes?`, ${t.ebikes} electric`:``}`),this.row(`Open docks`,t.docks),this.row(`Status`,t.status));else if(e.kind===`station`)c=`Station`,o.push(X(`div`,{class:`lines`},...(t.names??t.lines??[]).map((e,n)=>X(`span`,{style:`--c:${/^#[0-9a-f]{3,8}$/i.test(t.colors?.[n]??``)?t.colors[n]:`#777`}`},e))),this.row(`Accessible`,t.accessible==null?null:t.accessible?`Yes`:`No`));else{for(let e of(t.readings??[]).slice(0,10))o.push(this.row(e.name,`${e.value}${e.unit?` `+e.unit:``}`));for(let[e,n]of Object.entries(t))e!==`info`&&![`readings`,`color`,`image`,`url`,`layer`,`venue`,`colors`,`lines`,`names`,`modes`,`stopId`,`path`,`attribution`,`lat`,`lon`].includes(e)&&(typeof n==`string`||typeof n==`number`)&&o.length<10&&o.push(this.row(e.replace(/([A-Z])/g,` $1`).replace(/^./,e=>e.toUpperCase()),String(n)));e.kind===`venue`&&!n.layers&&(c=`Venue`)}let u=Cu(t.image),d=Cu(t.url);return[X(`p`,{class:`kick`},c),X(`h2`,{},s),u?X(`figure`,{},this.still(u,e.label),t.attribution?X(`figcaption`,{},t.attribution):null):null,t.info?X(`p`,{class:`detail info`},String(t.info)):null,X(`dl`,{},...o.filter(Boolean)),i?X(`div`,{class:`acts`},this.en.rig.follow?X(`button`,{onclick:()=>{this.en.rig.follow=null,this.refreshPanel(!0)}},`Stop following`):X(`button`,{class:`pri`,onclick:()=>this.follow()},`Follow`),X(`button`,{onclick:()=>this.ride(),title:`Follow from just behind, turning as it turns`},this.riding===e.id?`Riding`:`Ride along`),d?X(`a`,{href:d,target:`_blank`,rel:`noopener noreferrer`},`More`):null):X(`div`,{class:`acts`},X(`button`,{onclick:()=>this.fly(e.lon,e.lat)},`Go there`),d?X(`a`,{href:d,target:`_blank`,rel:`noopener noreferrer`},`More`):null),this.prov(e.source,e.t,e.basis),r?X(`p`,{class:`note`},`Altitude is compressed in the scene above 800 ft. Routes are community schedules and can be wrong.`):null]}event(e){let t=e.props,n=this.clock.now(),r=Cu(e.url),i=e.start?(t.allDay?vu(e.start):bu(e.start,n))+(e.end&&e.end>e.start+6e4&&e.end-e.start<3456e6&&!t.allDay?` – ${yu(e.end)===yu(e.start)?mu(e.end):bu(e.end,n)}`:``):null,a=[`venue`,`path`,`polygon`,`state`,`color`,`layer`,`home`,`away`,`score`,`allDay`,`league`,`period`,`url`,`image`,`approx`],o=e.kind===`311`?`311 request`:(e.kind[0].toUpperCase()+e.kind.slice(1)).replace(/-/g,` `);return[X(`p`,{class:`kick`},t.league??o,this.world.isLive(e,n)?X(`b`,{class:`live`},`now`):null),X(`h2`,{},e.title),t.home&&t.away&&t.score?X(`p`,{class:`score`},String(t.score),t.period?X(`em`,{},String(t.period)):null):null,e.detail?X(`p`,{class:`detail`},e.detail):null,X(`dl`,{},...[this.row(`When`,i),this.row(`Where`,e.place),...Object.entries(t).filter(([e,t])=>!a.includes(e)&&(typeof t==`string`||typeof t==`number`)).slice(0,5).map(([e,t])=>this.row(e.replace(/([A-Z])/g,` $1`).replace(/^./,e=>e.toUpperCase()),String(t))),t.approx?this.row(`Location`,`Approximate by design`):null].filter(Boolean)),X(`div`,{class:`acts`},this.where({t:`event`,id:e.id})?X(`button`,{onclick:()=>this.select({t:`event`,id:e.id},!0)},`Go there`):null,r?X(`a`,{href:r,target:`_blank`,rel:`noopener noreferrer`},`Source`):null),this.prov(e.source,e.t,e.basis),e.kind===`crime-report`||e.kind===`fire-report`||e.kind===`crash`?X(`p`,{class:`note`},`A published record of the past, delayed and generalized. It is not an active emergency.`):null]}obs(e){let t={observed:`Observed fact`,correlation:`Correlation: these happened together. One may not have caused the other`,inferred:`Inferred explanation: a plausible guess, not a reported fact`},n=e.evidence.map(e=>this.live.events.get(e)??this.live.entities.get(e)).filter(Boolean);return[X(`p`,{class:`kick`},`City activity`),X(`h2`,{class:`obs`},e.text),X(`p`,{class:`cert `+e.certainty},t[e.certainty]),n.length?X(`div`,{class:`ev`},X(`h3`,{},`Based on`),...n.slice(0,8).map(e=>X(`button`,{onclick:()=>this.select(`title`in e?{t:`event`,id:e.id}:{t:`entity`,id:e.id},!0)},`title`in e?e.title:e.label))):null,X(`p`,{class:`prov`},`${bu(e.t,this.clock.now())} · ${e.sources.map(e=>this.srcName(e)).join(`, `)}`)]}place(e){if(e.t===`place`)return[X(`p`,{class:`kick`},e.kind),X(`h2`,{},e.name),e.img?X(`img`,{class:`stopimg`,src:e.img[0],alt:e.img[1]||``,loading:`lazy`,onerror:e=>e.target.remove()}):null,...e.text?e.text.split(/\n\n+/).map(e=>X(`p`,{class:`stoptext`},e)):[],e.next?X(`p`,{class:`prov soft`},`On to the next stop: `,e.next):null,e.more&&Cu(e.more)?X(`p`,{class:`credits`},X(`a`,{href:e.more,target:`_blank`,rel:`noopener noreferrer`},`More about this place`)):null,e.credit?X(`p`,{class:`prov soft`},`Text${e.img?`, picture`:``} and narration: ${e.credit}${e.img?.[2]?` (picture: ${e.img[2]})`:``}`):null,...e.end?this.tourEnd():[]];let t=e.rec,n=this.hoodAt(e.x,e.z),r=(/^\d/.test(e.name)&&e.name===e.name.toUpperCase()?``:e.name)||t?.l?.[0]||t?.h?.[0]||t?.a||e.name||`Building`,i=e=>Math.round(e).toLocaleString(`en-US`),a=(e,t)=>t&&Cu(t)?X(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`},e):e,o=[e.top>e.base?this.row(`Height`,_u(e.top-e.base)):null,e.base>-2?this.row(`Ground`,`${_u(e.base)} ${ah.aboveSea??`above sea level`}`):null],s=[];if(t){let n=t.h?.[4],c=n&&e.recMeta?.links?.h?e.recMeta.links.h.replace(`{id}`,encodeURIComponent(n)):null,l=t.e,u=t.d,d=e.recMeta?.year?` (${e.recMeta.year})`:``;o.unshift(t.a&&t.a!==r?this.row(`Address`,t.a):null,this.row(`Built`,t.y?`${t.c?`c. `:``}${t.y}${t.m?`, remodelled ${t.m}`:``}`:t.h?.[1]?`${t.h[1]}`:null),this.row(`Use`,t.u?`${t.u}${t.n?`, ${i(t.n)} home${t.n===1?``:`s`}`:``}`:null),this.row(`Type`,t.t),this.row(`Floors`,t.f),this.row(`Floor area`,t.s?`${i(t.s)} sq ft`:null),t.r?this.row(`Rooms`,[t.r[0]?`${t.r[0]} bedroom${t.r[0]===1?``:`s`}`:null,t.r[1]||t.r[2]?`${t.r[1]+t.r[2]/2} bath${t.r[1]+t.r[2]/2===1?``:`s`}`:null].filter(Boolean).join(`, `)):null,this.row(`Walls`,t.w),this.row(`Heating`,t.q),...(t.k??[]).map(([e,t])=>this.row(e,t))),s.push([`Ownership`,[this.row(`Owner`,t.o),t.v?this.row(`Assessed${d}`,`$${i(t.v[0])}${t.v[1]&&t.v[2]?` · land $${i(t.v[1])}, building $${i(t.v[2])}`:``}`):null,t.x?this.row(`Tax${d}`,`$${i(t.x)}`):null]]),s.push([`History`,[t.l?this.row(`Landmark`,X(`span`,{},a(t.l[0],t.l[3]),`${/pending/i.test(t.l[1])?`, pending`:``}${t.l[2]?`, designated ${t.l[2]}`:``}`)):null,t.h&&(t.h[0]||t.h[2]||t.h[3])?this.row(`Inventory`,X(`span`,{},a([t.h[0]&&t.h[0]!==r?t.h[0]:null,t.h[2],t.h[1]&&t.h[1]!==t.y?`built ${t.h[1]}`:null].filter(Boolean).join(` · `)||`Inventory record`,c))):null,t.h?.[3]?this.row(`By`,t.h[3]):null,t.h?.[5]?this.row(`Listed`,t.h[5]):null]]),s.push([l?`Energy and plans`:`Plans`,[l&&(l[3]!=null||l[2]!=null)?this.row(`Energy`,[l[3]==null?null:`${i(l[3])} t CO₂e${l[0]?` in ${l[0]}`:``}`,l[2]==null?null:`${l[2]} kBtu per sq ft`,l[4]?`Energy Star ${l[4]}`:null].filter(Boolean).join(` · `)):null,u?this.row(/complete/i.test(u[1])?`Project`:`Planned`,X(`span`,{},a(u[0],u[2]),[u[1]?`, ${u[1].toLowerCase()}`:``,u[3]?`, ${i(u[3])} homes`:``,u[4]?`, ${i(u[4])} sq ft`:``].join(``))):null]])}let c=t&&e.recMeta?.sources?[...new Set([`y`,`e`,`l`,`d`,`h`].filter(e=>e===`y`||t[e]).map(t=>e.recMeta.sources[t]).filter(Boolean))]:[];return[X(`p`,{class:`kick`},e.kick??n??`Building`),X(`h2`,{},r),X(`dl`,{},...o.filter(Boolean)),...s.filter(([,e])=>e.some(Boolean)).flatMap(([e,t])=>[X(`h3`,{class:`part`},e),X(`dl`,{},...t.filter(Boolean))]),...this.pictures(e),c.length?X(`p`,{class:`prov soft`},`${ah.record??`Record`}: ${c.join(`; `)}.${e.recMeta?.by===`parcel`?` Kept by lot, so every building on the lot shows the same record.`:``}`):null,e.prov?X(`p`,{class:`prov soft`},e.prov):ah.buildingCore&&n?X(`p`,{class:`prov soft`},ah.buildingCore):X(`p`,{class:`prov soft`},ah.buildingRest??`Footprint: OpenStreetMap and Overture. Height: recorded where known, otherwise estimated from the kind of building`)]}pictures(t){let r=[],a=t.rec?.ph??[],o=2**18,c=lu(t.z)*Math.PI/180,l=(cu(t.x)+180)/360*o,u=(1-Math.asinh(Math.tan(c))/Math.PI)/2*o,d=60/(40075016.7*Math.cos(c)/o)/2;!a.length&&n.text?.ui&&t.rec&&t.top>t.base&&r.push(X(`h3`,{class:`part`},`From the street`),X(`p`,{class:`prov soft`},`No photograph available of this building`)),a.length&&r.push(X(`h3`,{class:`part`},`From the street`),X(`div`,{class:`housepics`},...a.map(([e,t,n])=>X(`figure`,{},X(`a`,{href:`https://www.mapillary.com/app/?pKey=`+encodeURIComponent(e),target:`_blank`,rel:`noopener noreferrer`},X(`img`,{src:s(e),alt:`Street photograph ${t}`,loading:`lazy`,onerror:e=>e.target.closest(`figure`)?.remove()})),X(`figcaption`,{},`${t} · ${n||`Mapillary`}`)))),X(`p`,{class:`prov soft`},i(),`Mapillary, CC BY-SA 4.0. Chosen by position and direction, so a neighbour may be in the picture too`));let f=(this.hooks.past?.at(t.x,t.z)??[]).filter(e=>e.photo&&e.z[1]>=18);return f.length&&r.push(X(`h3`,{class:`part`},`From the air, year by year`),X(`div`,{class:`houseair`},...f.map(t=>{let n=X(`div`,{class:`pane`}),r=100/(2*d);for(let i=Math.floor(l-d);i<=Math.floor(l+d);i++)for(let a=Math.floor(u-d);a<=Math.floor(u+d);a++)n.append(X(`img`,{src:e(t,18,i,a),alt:``,loading:`lazy`,style:`left:${(i-l+d)*r}%;top:${(a-u+d)*r}%;width:${r}%;height:${r}%`,onerror:e=>e.target.remove()}));return n.append(X(`i`,{})),X(`figure`,{},n,X(`figcaption`,{},String(t.year)))})),X(`p`,{class:`prov soft`},[...new Set(f.map(e=>e.credit))].join(`, `))),r}async wiki(e,t,n){try{let r=await c(`/city/wiki/${e[0]}.json`);if(!r.ok||!n()||!t.isConnected)return;let i=await r.json(),a=(e,t)=>t&&Cu(t)?X(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`},e):e;t.prepend(X(`div`,{class:`wiki`},X(`h3`,{},i.text?`From Wikipedia`:`On Wikimedia Commons`),i.picture?X(`figure`,{},X(`img`,{src:u(`/city/wiki/${e[0]}.jpg`),alt:i.name??e[1],loading:`lazy`,onerror:e=>e.target.closest(`figure`)?.remove()}),X(`figcaption`,{},a([`Picture`,i.by?`: ${i.by}`:``,i.licence?`, ${i.licence}`:``].join(``),i.page))):null,i.text?X(`p`,{class:`stoptext`},i.text):null,i.url?X(`p`,{class:`credits`},a(`Read “${i.name??e[1]}” on Wikipedia`,i.url),` · text under CC BY-SA 4.0`):null))}catch{}}async extra(e){let t=this.where(e);if(!t||e.t===`obs`)return;let n=X(`div`,{class:`async`});this.panel.append(n),e.t===`building`&&e.id&&!e.rec&&bm(e.id).then(t=>{t&&this.sel===e&&(e.rec=t.rec,e.recMeta=t.meta,this.refreshPanel(!1),t.rec.wk&&this.wiki(t.rec.wk,n,()=>this.sel===e))});let r=e.t===`entity`?this.live.entities.get(e.id):null;if(r?.kind===`station`&&r.props.stopId){let e=async()=>{if(n.isConnected){try{let e=await c(`/api/predictions?stop=`+encodeURIComponent(String(r.props.stopId)));if(e.ok){let t=await e.json();n.replaceChildren(X(`h3`,{},`Departures`),...t.length?t.slice(0,9).map(e=>X(`div`,{class:`dep`},X(`i`,{style:`--c:${/^#[0-9a-f]{3,8}$/i.test(e.color??``)?e.color:`#888`}`}),X(`span`,{},e.headsign??e.route),X(`b`,{class:e.basis===`scheduled`?`sch`:``,title:e.basis===`scheduled`?`Timetable only`:`Predicted`},e.status?X(`em`,{},e.status):null,e.minutes==null?``:e.minutes<=0?`now`:e.minutes<60?`${e.minutes} min`:mu(e.t??Date.now()+e.minutes*6e4)))):[X(`p`,{class:`quiet`},`No departures predicted.`)])}}catch{}setTimeout(e,3e4)}};e();return}if(r&&a.has(r.kind))return;let i=r?.kind===`venue`?String(r.props.venue):null,o=this.clock.now(),s=[...this.live.events.values()].filter(e=>i?e.props.venue===i:!1).sort((e,t)=>(e.start??e.t)-(t.start??t.t)).slice(0,8);if(s.length&&n.append(X(`h3`,{},`On here`),...s.map(e=>X(`button`,{class:`near`,onclick:()=>this.select({t:`event`,id:e.id})},X(`span`,{},e.title),X(`em`,{},e.start?e.props.allDay?vu(e.start):bu(e.start,o):``)))),!i&&this.clock.isLive)try{let r=this.around(t[0],t[1],320),i=`id`in e?e.id:``,s=[...r.entities.filter(e=>!a.has(e.kind)&&e.id!==i&&[`station`,`venue`,`camera`,`gauge`,`bikeshare`,`art`].includes(e.kind)).slice(0,4),...r.events.filter(e=>e.id!==i&&![`311`,`permit`,`construction`,`crash`].includes(e.kind)&&(!e.end||e.end>o)).slice(0,5)];s.length&&n.isConnected&&n.append(X(`h3`,{},`Nearby`),...s.map(e=>X(`button`,{class:`near`,onclick:()=>this.select({t:e.title?`event`:`entity`,id:e.id},!0)},X(`span`,{},e.title??e.label),X(`em`,{},`${e.d} m`))))}catch{}}around(e,t,n){let r=r=>[...r].filter(e=>e.lat!=null&&e.lon!=null).map(n=>({...n,d:Math.round(Math.hypot(ou(n.lon)-e,su(n.lat)-t))})).filter(e=>e.d<=n).sort((e,t)=>e.d-t.d);return{entities:r(this.live.entities.values()),events:r(this.live.events.values())}}fly(e,t,n=1500){this.en.rig.flyTo({x:ou(e),z:su(t),dist:Math.min(this.en.rig.goal.dist,n)})}toggle(e){this.open===e?this.close():(this.close(),this.open=e,this.drawer.hidden=!1,this.drawer.className=`drawer d-`+e,document.getElementById(`b-`+e)?.classList.add(`on`),{search:()=>this.renderSearch(),layers:()=>this.renderLayers(),places:()=>this.renderPlaces(),time:()=>this.renderTime(),sources:()=>void this.renderSources(),settings:()=>this.renderSettings(),about:()=>this.renderAbout(),notes:()=>this.notes?.render(this.drawer)}[e]?.())}close(){this.open=``,this.drawer.hidden=!0,this.drawer.replaceChildren(),document.querySelectorAll(`.ib.on`).forEach(e=>e.classList.remove(`on`)),document.activeElement?.blur?.()}renderLayers(){let e=new Map;for(let t of this.live.entities.values()){let n=Sd(t);n&&e.set(n.id,(e.get(n.id)??0)+1)}for(let t of this.live.events.values()){let n=Cd(t);n&&e.set(n.id,(e.get(n.id)??0)+1)}let t=e=>e.overlay||e.id===`photo`||e.id===`clouds`||e.id===`traffic`||e.id===`people`||e.id===`cats`||e.id===`streetnames`||e.id===`radar`&&!!this.live.get(`radar`),n=vd.filter(n=>e.get(n.id)||t(n)),r=[...new Set(n.map(e=>e.group))];this.drawer.replaceChildren(X(`div`,{class:`dh`},X(`h2`,{},`Layers`),X(`button`,{onclick:()=>{let e=vd.some(e=>e.on);for(let t of vd)t.on=!e;this.layerChange(),this.renderLayers()}},vd.some(e=>e.on)?`None`:`All`)),...r.map(r=>X(`fieldset`,{},X(`legend`,{},r),...n.filter(e=>e.group===r).map(n=>{let r=e.get(n.id)??0;return X(`label`,{class:`ly`+(!r&&!t(n)?` none`:``)},X(`input`,{type:`checkbox`,checked:n.on,onchange:e=>{n.on=e.target.checked,this.layerChange()}}),n.overlay?X(`i`,{class:`sw`,style:`--c:${n.color}`}):du(lm(n.icon),17),X(`span`,{},n.name,n.note?X(`em`,{},n.note):null),X(`b`,{},r?r.toLocaleString():``))}))),X(`fieldset`,{},X(`legend`,{},`View`),this.sw(`Underground`,!!this.fleet.xray,e=>this.underground(e)),this.sw(`Names`,this.labelsOn(),e=>this.setLabels(e)),this.sw(`Trails`,this.fleet.trails,e=>this.fleet.trails=e),this.sw(`Plain model`,!!fh(`plain`,!1),e=>{ph(`plain`,e),this.hooks.plain(e)})))}labelsOn=()=>!0;setLabels=()=>{};layerChange(){Od(),this.world.invalidate(),this.hooks.radar(),this.hooks.overlays?.(),this.renderFeed()}sw(e,t,n){return X(`label`,{class:`ly`},X(`input`,{type:`checkbox`,checked:t,onchange:e=>n(e.target.checked)}),X(`i`),X(`span`,{},e),X(`b`))}renderSearch(){let e=X(`input`,{type:`search`,placeholder:`A place, route, flight, vessel or event`,"aria-label":`Search`,autocomplete:`off`,spellcheck:!1}),t=X(`ul`,{class:`res`}),n=null,r=()=>{let r=e.value.trim().toLowerCase(),i=[];if(r.length<1){t.replaceChildren(X(`li`,{class:`hint`},ah.searchHint??`Try a street, a place, a flight or a route.`)),n=null;return}let o=e=>{let t=e.toLowerCase();return t===r?5:t.startsWith(r)?3:t.includes(` `+r)?2:+!!t.includes(r)};for(let e of this.live.entities.values()){let t=e.props,n=a.has(e.kind),r=n&&e.kind!==`aircraft`&&e.kind!==`vessel`?`${[`Red`,`Orange`,`Blue`].includes(t.route)?t.route+` Line`:/^Green/.test(t.route??``)?`Green Line `+t.route.slice(-1):e.label}${t.to?` to `+t.to:``}`:e.label,s=Math.max(o(r),o(String(t.callsign??``)),o(String(t.typeName??``))*.7,e.kind===`station`?o(e.label)*1.3:0,e.kind===`venue`?o(e.label)*1.5:0);s>0&&i.push({n:r,s:t.typeName??(n?t.stop?`near ${t.stop}`:e.kind:Sd(e)?.name??e.kind),w:s*(n?.95:1),f:()=>this.select({t:`entity`,id:e.id},!0)})}for(let e of this.live.events.values()){let t=Math.max(o(e.title),o(e.place??``)*.6);t>0&&i.push({n:e.title,s:[e.place,e.start?bu(e.start):``].filter(Boolean).join(` · `),w:t*.85,f:()=>this.select({t:`event`,id:e.id},!0)})}for(let e of this.poi){let t=o(e.n);t>0&&i.push({n:e.n,s:e.k,w:t*(1+e.w*.4),f:()=>{this.select({t:`place`,name:e.n,kind:e.k,x:e.x,z:e.z},!0)}})}for(let e of this.streets){let t=o(e[0]);t>0&&i.push({n:e[0],s:this.hoodAt(e[1],e[2])??`Street`,w:t*.8,f:()=>{this.select({t:`place`,name:e[0],kind:`Street`,x:e[1],z:e[2]},!0)}})}for(let e of this.hoods){let t=o(e.n);t>0&&i.push({n:e.n,s:`Neighborhood`,w:t*1.8,f:()=>this.explore(e.n)})}let s=new Map;i.sort((e,t)=>t.w-e.w);let c=i.filter(e=>{let t=e.n+e.s,n=s.get(e.n)??0;return s.set(e.n,n+1),n<2&&!s.has(`#`+t)&&s.set(`#`+t,1)}).slice(0,14);n=c[0]?.f??null,t.replaceChildren(...c.map(e=>X(`li`,{},X(`button`,{onclick:()=>{this.close(),e.f()}},X(`span`,{},e.n),X(`em`,{},e.s))))),c.length||t.append(X(`li`,{class:`hint`},`No match.`))};e.addEventListener(`input`,r),e.addEventListener(`keydown`,e=>{if(e.key===`Enter`&&n){let e=n;this.close(),e()}e.key===`ArrowDown`&&(e.preventDefault(),t.querySelector(`button`)?.focus())}),this.drawer.replaceChildren(e,t),r(),e.focus()}renderPlaces(){this.renderViews(),this.renderTours()}renderTours(){let e=this.hooks.tours;e?.tours.length&&this.drawer.append(X(`div`,{class:`dh`},X(`h2`,{},`Tours`)),...e.tours.map(t=>X(`button`,{class:`near tour`+(e.current===t?` on`:``),onclick:()=>{this.close(),this.tour(t.id,0)}},X(`span`,{},t.title),X(`em`,{},`${t.stops.length} stops${t.stops.some(e=>e.a)?` · narrated`:``}`))),X(`p`,{class:`quiet`},[...new Set(e.tours.map(e=>e.credit))].join(`, `)+`.`))}tour(e,t){let n=this.hooks.tours;if(!n)return;let r=document.getElementById(`tourbar`);if(e==null){n.start(null),r&&document.body.removeChild(r),this.sel?.t===`place`&&this.sel.text&&this.select(null);return}n.current?.id!==e&&n.start(e);let i=n.current;if(!i)return;t=Math.max(0,Math.min(i.stops.length-1,t)),n.at=t;let a=i.stops[t];this.en.rig.flyTo({x:a.x,z:a.z,dist:520,tilt:52}),this.select({t:`place`,name:a.n,kind:`${i.title} · stop ${t+1} of ${i.stops.length}`,x:a.x,z:a.z,text:a.t,next:t+1<i.stops.length?a.d:null,img:a.i?[n.image(i,t),a.i[1],a.i[2]]:null,more:a.u,credit:i.credit,end:t+1>=i.stops.length},!0);let o=r??X(`div`,{id:`tourbar`,role:`region`,"aria-label":`Tour`});r||document.body.append(o);let s=n.audio(i,t),c=s?X(`audio`,{src:s,controls:!0,autoplay:!0,preload:`auto`}):null;c&&c.addEventListener(`ended`,()=>{n.current===i&&n.at===t&&t+1<i.stops.length&&this.tourAuto&&setTimeout(()=>{n.current===i&&n.at===t&&this.tour(e,t+1)},2500)}),o.replaceChildren(X(`div`,{class:`tt`},X(`b`,{},i.title),X(`span`,{},`${t+1} of ${i.stops.length} · ${a.n}`)),X(`button`,{disabled:t===0,onclick:()=>this.tour(e,t-1)},`Back`),c??X(`span`,{class:`quiet`},`No narration for this stop`),X(`button`,{disabled:t+1>=i.stops.length,onclick:()=>this.tour(e,t+1)},`Next`),X(`label`,{class:`auto`,title:`Move on when the narration ends`},X(`input`,{type:`checkbox`,checked:this.tourAuto,onchange:e=>{this.tourAuto=e.target.checked}}),`Auto`),X(`button`,{onclick:()=>this.tour(null,0)},`End`))}tourAuto=!0;tourEnd(){let e=n.by,t=this.signup(`bd-email-tour`);return e?.name&&t?[X(`p`,{class:`credits end`},`That was the last stop. `,n.title,` is by `,e.url?this.a(e.name,e.url):e.name,`.`),t]:[]}renderViews(){let e=fh(`views`,[]),t=e=>this.en.rig.flyTo(e);this.drawer.replaceChildren(X(`div`,{class:`dh`},X(`h2`,{},`Views`)),X(`div`,{class:`chips`},...hh.map(([e,n])=>X(`button`,{onclick:()=>t(n)},e))),X(`div`,{class:`dh`},X(`h2`,{},`Saved`),X(`button`,{onclick:()=>{let t=this.nearName();e.push({n:t,p:{...this.en.rig.goal}}),ph(`views`,e.slice(-24)),this.renderPlaces()}},`Save this view`)),e.length?X(`ul`,{class:`res`},...e.map((n,r)=>X(`li`,{class:`sv`},X(`button`,{onclick:()=>t(n.p)},X(`span`,{},n.n)),X(`button`,{class:`del`,"aria-label":`Remove `+n.n,onclick:()=>{e.splice(r,1),ph(`views`,e),this.renderPlaces()}},du(sh.x,12))))):X(`p`,{class:`quiet`},`None yet.`),X(`div`,{class:`dh`},X(`h2`,{},`Neighborhoods`),this.hood?X(`button`,{onclick:()=>this.explore(null)},`Leave `+this.hood):null),X(`div`,{class:`chips`},...this.hoods.map(e=>e.n).sort().map(e=>X(`button`,{class:this.hood===e?`on`:``,onclick:()=>this.explore(e)},e))))}explore(e){let t=this.hoods.find(t=>t.n===e);this.hood=t?t.n:null,this.hooks.drawHood(t?t.r:null),t&&(this.en.rig.flyTo({x:t.x,z:-t.y,dist:Math.min(14e3,Math.max(2200,Math.sqrt(t.a)*2.6)),tilt:44}),this.say(t.n)),this.renderFeed(),this.open===`places`&&this.renderPlaces(),this.feedKey=``}poly(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++)e[i][1]>n!=e[a][1]>n&&t<(e[a][0]-e[i][0])*(n-e[i][1])/(e[a][1]-e[i][1])+e[i][0]&&(r=!r);return r}hoodAt(e,t){return this.hoods.find(n=>this.poly(n.r,e,-t))?.n??null}inHood(e,t){let n=this.hoods.find(e=>e.n===this.hood);return!!n&&this.poly(n.r,ou(e),-su(t))}nearName(){let e=this.en.rig.goal,t=`View`,n=1e9;for(let r of this.poi)if(r.w){let i=Math.hypot(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r.n)}return this.hoodAt(e.x,e.z)&&n>500?this.hoodAt(e.x,e.z):t}renderTime(){this.renderClock(),this.renderYear(),this.renderPast(),this.renderFuture()}year=null;span=null;playing=null;yearEls=null;yearText(e){return e==null?`Today`:e===1/0?`To come`:String(e)}renderYear(){let e=this.span;if(!e)return;let t=1800,n=e.to,r=this.year==null?n:this.year===1/0?n+1:this.year,i=X(`b`,{},this.yearText(this.year)),a=X(`input`,{type:`range`,min:`1800`,max:String(n+1),step:`1`,value:String(r),"aria-label":`Year`,oninput:e=>this.setYear(+e.target.value,!1),onchange:e=>this.setYear(+e.target.value,!0)});this.yearEls={inp:a,label:i},this.drawer.append(X(`div`,{class:`dh`},X(`h2`,{},`The city in a year`),X(`button`,{onclick:()=>{this.playYears(t),this.renderTime()}},this.playing?`Stop`:`Play from ${t}`)),X(`div`,{class:`yearrow`},a,i),X(`p`,{class:`quiet`},`Buildings appear in the year they were built, on the map of that time. Buildings whose age is not recorded always show. One step past today shows what is approved or rising.`))}setYear(e,t){let n=this.span;if(!n)return;this.year=e>n.to?1/0:e>=n.to?null:e;let r=this.year,i=r!=null&&r!==1/0;if(this.en.city.showYear(i?r:null),this.yearEls?.label.isConnected&&(this.yearEls.label.textContent=this.yearText(r),+this.yearEls.inp.value!==e&&(this.yearEls.inp.value=String(e))),!t)return;let a=this.hooks.past;a&&!i?a.show(null):a&&a.best(this.en.rig.pose.x,this.en.rig.pose.z,r).then(e=>{this.year===r&&(a.show(e?.id??null),this.pastNote())}),this.hooks.future?.show(r===1/0||r==null&&this.wantsFuture()),this.pastNote()}playYears(e){if(this.playing){clearInterval(this.playing),this.playing=null;return}let t=this.span;if(!t)return;let n=e;this.setYear(n,!0),this.playing=setInterval(()=>{n++,n>=t.to?(clearInterval(this.playing),this.playing=null,this.setYear(t.to,!0),this.open===`time`&&this.renderTime()):this.setYear(n,n%5==0)},110)}wantsFuture(){return fh(`future`,!1)===!0}learnYears(){this.en.city.yearSpan().then(e=>{this.span=e})}renderFuture(){let e=this.hooks.future;if(!e?.models.length)return;let t=e.models.filter(e=>e.s).length;this.drawer.append(X(`div`,{class:`dh`},X(`h2`,{},`The city to come`)),this.sw(`Show buildings that are approved or rising`,e.on,t=>{ph(`future`,t),e.show(t)}),X(`p`,{class:`quiet`},`${e.models.length} buildings: ${e.models.length-t} approved in blue, ${t} under construction in amber. They stand among today's buildings, including any they will replace. ${e.credit}.`))}pastNote(){let e=this.hooks.past,t=e?.current,r=this.year,i=document.getElementById(`pastnote`);if(!t&&this.mapOnly&&this.setMapOnly(!1),!t&&r==null){i&&document.body.removeChild(i);return}let a=i??X(`div`,{id:`pastnote`,role:`status`});i||document.body.append(a);let o=r===1/0?` Buildings approved or rising · ${this.hooks.future?.credit??``}`:t?` ${t.photo&&!n.text?.ui?`Air photograph`:t.name.replace(/\s*\([^)]*\)\s*$/,``)}${r!=null&&t.year!==r?` (${t.year})`:``} · ${t.credit}`:` No map of that time for the place in view`,s=()=>{this.playing&&=(clearInterval(this.playing),null),this.year=null,this.en.city.showYear(null),e?.show(null),this.hooks.future?.show(this.wantsFuture()),this.pastNote(),this.open===`time`&&this.renderTime()};a.replaceChildren(X(`b`,{},r==null?String(t.year):this.yearText(r)),X(`span`,{},o),...t?[this.onlyMap()]:[],X(`button`,{title:`Back to today`,"aria-label":`Back to today`,onclick:s},`Today`))}mapOnly=!1;setMapOnly(e){this.mapOnly=e,this.en.alone(e&&this.hooks.past?[this.hooks.past.group]:null);for(let t of document.querySelectorAll(`.maponly-b`))t.classList.toggle(`on`,e),t.setAttribute(`aria-pressed`,String(e)),t.textContent=Y(e?`Show the village on it`:`Only the map`)}onlyMap(){return X(`button`,{class:`maponly-b`+(this.mapOnly?` on`:``),"aria-pressed":String(this.mapOnly),title:`Hide the buildings, trees, cars and labels`,onclick:()=>this.setMapOnly(!this.mapOnly)},this.mapOnly?`Show the village on it`:`Only the map`)}renderPast(){let e=this.hooks.past;if(!e?.maps.length)return;let t=e.at(this.en.rig.pose.x,this.en.rig.pose.z),r=e.current,i=r&&!t.includes(r)?[...t,r]:t,a=X(`select`,{"aria-label":`A map of an earlier year`,onchange:t=>{e.show(t.target.value||null),this.pastNote(),this.renderTime()}},X(`option`,{value:``},`Today`),...i.map(e=>X(`option`,{value:e.id,selected:e===r},(n.text?.ui?e.name:`${e.year} · ${e.photo?`Air photograph`:e.name.replace(/\s*\([^)]*\)\s*$/,``)}`).slice(0,70))));this.drawer.append(X(`div`,{class:`dh`},X(`h2`,{},`The ground in the past`)),X(`div`,{class:`past`},a),this.onlyMap(),X(`p`,{class:`quiet`},r?`${r.name}. ${r.credit}.`:t.length?`${t.length} ${Y(`maps and air photographs cover the place in view, from`)} ${t[0].year}. ${Y(`Move the view for other places.`)}`:`No earlier maps cover the place in view.`))}renderClock(){let e=this.clock,t=e.lightHour();this.drawer.replaceChildren(X(`div`,{class:`dh`},X(`h2`,{},`Light`),X(`button`,{class:e.lightOffset==null?`on`:``,onclick:()=>{e.setLight(null),this.renderTime()}},`Real time`)),X(`input`,{type:`range`,min:0,max:24,step:.05,value:String(t),"aria-label":`Time of day for lighting`,oninput:t=>{e.setLight(+t.target.value),this.drawer.querySelector(`.lt`).textContent=`Preview: lighting only. Vehicles and events stay live.`}}),X(`p`,{class:`quiet lt`},e.lightOffset==null?`${Y(`Following the real sun over`)} ${n.name}.`:`Preview: lighting only. Vehicles and events stay live.`),X(`div`,{class:`dh`},X(`h2`,{},`Season & weather preview`)),X(`div`,{class:`chips`},...[[`Actual`,null],[`Spring`,`spring`],[`Summer`,`summer`],[`Autumn`,`autumn`],[`Snow`,`snow`],[`Rain`,`rain`],[`Fog`,`fog`]].map(([t,n])=>X(`button`,{class:e.preview===n?`on`:``,onclick:()=>{e.preview=n,e.fire(),this.renderTime()}},t))))}renderBar(){let e=this.clock;if(this.bar.hidden=e.isLive&&!e.preview&&e.lightOffset==null,this.bar.hidden)return;if(e.isLive){this.bar.className=`tbar mini`,this.bar.replaceChildren(X(`span`,{},Y(`Previewing`)+` `+[e.preview&&Y(e.preview),e.lightOffset==null?``:Y(`light at`)+` `+mu(e.lightTime())].filter(Boolean).join(`, `)),X(`button`,{onclick:()=>{e.preview=null,e.setLight(null),e.fire()}},`Back to now`));return}if(this.bar.dataset.m!==`pb`||!this.bar.querySelector(`input`)){this.bar.dataset.m=`pb`,this.bar.className=`tbar`;let t=X(`input`,{type:`range`,min:String(e.range.from),max:String(e.range.to),step:`1000`,"aria-label":`Playback position`,oninput:t=>e.seek(+t.target.value)});this.bar.replaceChildren(X(`button`,{class:`pp`,"aria-label":`Play or pause`,onclick:()=>{e.paused=!e.paused,e.fire()}}),t,X(`span`,{class:`pt`}),...[1,10,60].map(t=>X(`button`,{class:`sp`,"data-s":String(t),onclick:()=>{e.speed=t,e.fire()}},t+`×`)),X(`button`,{class:`pri`,onclick:()=>e.goLive()},`Live`))}let t=e=>this.bar.querySelector(e);t(`.pp`).replaceChildren(du(e.paused?sh.play:sh.pause,16)),t(`input`).value=String(e.now()),t(`.pt`).textContent=bu(e.now(),Date.now()),this.bar.querySelectorAll(`.sp`).forEach(t=>t.classList.toggle(`on`,t.dataset.s===String(e.speed)))}srcQ=``;async renderSources(){this.drawer.replaceChildren(X(`div`,{class:`dh`},X(`h2`,{},`Data sources`)));let e;try{e=await(await c(`/api/sources`)).json()}catch{this.drawer.append(X(`p`,{class:`quiet`},`The source registry could not be loaded.`));return}if(this.open!==`sources`)return;for(let t of e)t.health=this.live.health.get(t.id)??null;let t=Date.now(),n=e=>e.health?.state??(e.status===`baked`?`baked`:`none`),r={error:0,stale:1,starting:2,ok:3,dormant:4,baked:5,none:6};e.sort((e,t)=>r[n(e)]-r[n(t)]||e.name.localeCompare(t.name));let i=t=>e.filter(t).length,a=X(`div`,{class:`src`}),o=()=>a.replaceChildren(...e.filter(e=>!this.srcQ||`${e.name} ${e.provider} ${e.category} ${e.status} ${e.class}`.toLowerCase().includes(this.srcQ)).slice(0,400).map(e=>X(`details`,{class:`s-`+n(e)},X(`summary`,{},X(`i`),X(`span`,{},e.name),X(`em`,{},e.health?.lastSuccess?xu(t-e.health.lastSuccess):n(e)===`dormant`?`Χρειάζεται server`:n(e)===`error`?`Μη διαθέσιμη`:n(e)===`dormant`?`Χρειάζεται server`:e.status===`integrated`?`–`:e.status)),X(`dl`,{},...[this.row(`Provider`,e.provider),this.row(`Class`,e.class),this.row(`Status`,e.health?.error?`${n(e)}: ${e.health.error}`:n(e)===`none`?e.status:n(e)),this.row(`Newest data`,e.health?.newestObservation?`${xu(t-e.health.newestObservation)} old`:null),this.row(`Response`,e.health?.latencyMs?`${e.health.latencyMs} ms`:e.observedLatency),this.row(`Reliability`,e.reliability==null?null:`${(e.reliability*100).toFixed(0)}% of polls`),this.row(`Updates`,e.updateFrequency),this.row(`Access`,[e.auth,e.pricing].filter(Boolean).join(`; `)),this.row(`Limits`,e.rateLimit),this.row(`License`,e.license),this.row(`Tested`,e.tested?`${e.tested.at}: ${e.tested.result}`:null),this.row(`Caveats`,e.limitations),this.row(`To activate`,e.activation)].filter(Boolean)),Cu(e.docs)?X(`a`,{href:Cu(e.docs),target:`_blank`,rel:`noopener noreferrer`},`Documentation`):null)));this.drawer.append(X(`p`,{class:`quiet`},`Πηγές με πρόσφατη ενημέρωση: `+i(e=>n(e)===`ok`)+` από `+e.length+`. Τα σημεία ενδιαφέροντος προέρχονται από αποθηκευμένο χάρτη.`),X(`input`,{type:`search`,placeholder:`Filter sources`,"aria-label":`Filter sources`,value:this.srcQ,oninput:e=>{this.srcQ=e.target.value.toLowerCase(),o()}}),a),o()}headsUp;here;hunt;sound=null;hear(e){this.sound=e,this.hunt.chime=t=>e.chime(t),this.root.querySelector(`#b-sound`).classList.toggle(`mute`,!e.on)}bigbtn(){let e=X(`button`,{class:`bigger`,title:`Larger or smaller`,"aria-label":`Larger or smaller`,"aria-pressed":String(this.panel.classList.contains(`big`)),onclick:()=>{e.setAttribute(`aria-pressed`,String(this.panel.classList.toggle(`big`)))}},du(`M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7`,16));return e}renderSettings(){let e=fh(`quality`,`auto`);this.drawer.replaceChildren(X(`div`,{class:`dh`},X(`h2`,{},`Rendering`)),X(`div`,{class:`chips`},...[`auto`,`high`,`medium`,`low`,`mini`].map(t=>X(`button`,{class:e===t?`on`:``,onclick:()=>{ph(`quality`,t),this.en.setQuality(t),this.renderSettings()}},t===`mini`?`Lightest`:t[0].toUpperCase()+t.slice(1)+(t===`auto`?` (${this.en.tier})`:``)))),this.sw(`Miniature focus`,this.en.post.dof>0,e=>{this.en.post.dof=+!!e,ph(`dof`,e)}),this.sw(`Planes and satellites coming here`,this.headsUp.on,e=>this.headsUp.set(e)),X(`p`,{class:`fine`},Y(`This copy has no server, so it tells of satellites only. `),X(`a`,{href:`https://globe.adsb.fi/?lat=${n.center.lat}&lon=${n.center.lon}&zoom=9`,target:`_blank`,rel:`noopener`},`All aircraft, live, on adsb.fi`)),this.sw(`Notifications`,this.notify,async e=>{e&&`Notification`in window&&Notification.permission!==`granted`&&(e=await Notification.requestPermission()===`granted`),this.notify=e,ph(`notify`,e),this.open===`settings`&&this.renderSettings()}),X(`p`,{class:`quiet`},`Notifications cover severe weather, emergency alerts and major disruptions while this tab is open.`),X(`div`,{class:`dh`},X(`h2`,{},`Controls`)),X(`dl`,{class:`keys`},...[[`Drag`,`Pan`],[`Right-drag`,`Rotate and tilt`],[`Scroll, pinch`,`Zoom`],[`W A S D`,`Move`],[`Q E, R F`,`Turn, tilt`],[`N`,`Face north`],[`U`,`Underground`],[`M`,`Ambient mode`],[`H`,`Hide interface`],[`/`,`Search`]].map(([e,t])=>this.row(e,t))))}legend(){return X(`ul`,{class:`legend`},...[[`observed`,`Observed`,`reported by a vehicle, sensor or agency`],[`estimated`,`Estimated`,`worked out from observations`],[`scheduled`,`Scheduled`,`published, not confirmed`],[`historical`,`Historical`,`a record of something over`],[`simulated`,`Simulated`,`street cars, lit windows, some street lamps`]].map(([e,t,n])=>X(`li`,{class:`lg-`+e},X(`i`),X(`b`,{},t),X(`span`,{},n))))}renderAbout(){this.drawer.replaceChildren(X(`div`,{class:`dh`},X(`h2`,{},`About`)),X(`p`,{},`${n.description} ${Y(`This is a public copy: places and photographs are as they were when it was made; weather and sky are live.`)}`),X(`div`,{class:`dh`},X(`h2`,{},`How it knows`)),this.legend(),X(`p`,{class:`quiet`},`${Y(`Click anything to see its source and age.`)} ${ah.form??`City form is from open map data; colors, windows and trees are stylized.`}`),...ah.more?.length?[X(`div`,{class:`dh`},X(`h2`,{},`More to find`)),...ah.more.map(e=>X(`p`,{class:`credits`},e))]:[],X(`div`,{class:`dh`},X(`h2`,{},`Getting around`)),X(`p`,{class:`credits`},matchMedia(`(pointer: coarse)`).matches?`Drag to move, pinch to zoom, twist to turn, drag two fingers up or down to tilt. Tap anything. Double-tap a vehicle to ride along.`:`Drag to move, right-drag to turn and tilt, scroll to zoom. Click anything. Double-click a vehicle to ride along. Press / to search, U for underground, M for ambient mode.`),X(`div`,{class:`dh`},X(`h2`,{},`Sources`)),X(`p`,{class:`credits`},this.a(Y(`Every source, author and licence`),u(`/licences.html`))),X(`p`,{class:`credits`},...(ah.credits??[`Map: © `,[`OpenStreetMap contributors`,`https://www.openstreetmap.org/copyright`],` and Overture Maps Foundation. `]).map(e=>typeof e==`string`?e:this.a(e[0],e[1]))),X(`p`,{class:`credits`},X(`button`,{class:`lk`,onclick:()=>{this.close(),this.toggle(`sources`)}},`All sources and their status`)),X(`div`,{class:`dh`},X(`h2`,{},`Independent experiment`)),X(`p`,{class:`credits`},ah.standing??`An independent experiment. Not affiliated with or endorsed by any data provider. Not for navigation, safety or travel decisions.`),...this.made())}made(){let e=n.by,t=n.credit!==!1,i=[e?.name&&!e.rights?[`By `,e.url?this.a(e.name,e.url):e.name,`. `]:null,t&&n.repo!==r.repo?[`Built on `,this.a(r.title,r.repo),`. `]:null,t?[`Part of `,this.a(...r.world),`. `]:null,n.repo?[`The code is open: `,this.a(`source on GitHub`,n.repo),`. Found something wrong? `,this.a(`Report it`,n.repo+`/issues`),`.`]:null].filter(Boolean);return i.length||e?.rights||e?.orgs?.length?[X(`div`,{class:`dh`},X(`h2`,{},`Who made this`)),i.length?X(`p`,{class:`credits`},...i.flat()):null,e?.orgs?X(`div`,{class:`orgs`},...e.orgs.map(([e,t])=>X(`img`,{src:u(t),alt:e,title:e}))):null,e?.rights?X(`p`,{class:`quiet`},e.rights):null,this.signup(`bd-email`)].filter(Boolean):[]}signup(e){let t=n.newsletter;return!t||!oh?null:X(`form`,{class:`nl`,action:t.action,method:`post`,target:`_blank`},X(`label`,{for:e},t.label),X(`div`,{},X(`input`,{type:`email`,name:`email`,id:e,required:!0,autocomplete:`email`}),t.tag?X(`input`,{type:`hidden`,name:`tag`,value:t.tag}):null,X(`input`,{type:`submit`,value:`Subscribe`})),t.note||t.credit?X(`p`,{class:`quiet`},t.note?t.note+` `:null,t.credit?this.a(t.credit[0],t.credit[1]):null):null)}welcome(){if(fh(`met`,!1)||this.ambient)return;let e=()=>{ph(`met`,!0),t.remove()},t=X(`section`,{class:`card`,"aria-label":`Welcome`},X(`p`,{},matchMedia(`(pointer: coarse)`).matches?`Every train, bus, ferry and plane here is real and moving now. Tap one to ride along.`:`Every train, bus, ferry and plane here is real and moving now. Click one to ride along.`),X(`p`,{class:`quiet`},matchMedia(`(pointer: coarse)`).matches?`Drag to move, pinch to zoom, two fingers to turn and tilt.`:`Drag to move, right-drag to turn and tilt, scroll to zoom.`,` Street cars are simulated.`),X(`p`,{class:`acts`},X(`button`,{class:`pri`,onclick:e},`Explore`),X(`button`,{onclick:()=>{e(),this.toggle(`about`)}},`About`)));this.root.append(t),setTimeout(()=>{t.isConnected&&(t.classList.add(`bye`),setTimeout(e,900))},26e3)}a(e,t){return X(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`},e)}pushNotes(e){if(`Notification`in window&&Notification.permission===`granted`)for(let t of e.filter(e=>e.severity>=3||e.severity===2&&[`weather-alert`,`emergency-alert`,`transit-alert`,`flood`].includes(e.kind)).slice(0,3)){let e=new Notification(t.title,{body:t.detail?.slice(0,160),tag:t.id});e.onclick=()=>{focus(),this.select({t:`event`,id:t.id},!0)}}}cineNext=0;cineLast=``;setAmbient(e){this.ambient=e,document.body.classList.toggle(`ambient`,e),document.body.classList.remove(`idle`),this.close(),e?(this.select(null),document.documentElement.requestFullscreen?.().catch(()=>{}),this.cineNext=0,this.cineHold=0):(this.en.rig.drift=0,this.en.rig.follow=null,document.fullscreenElement&&document.exitFullscreen(),this.capt.classList.remove(`on`))}capt=this.root.appendChild(X(`p`,{class:`caption`}));caption(e){this.capt.classList.remove(`on`),setTimeout(()=>{this.capt.textContent=e,this.ambient&&this.capt.classList.add(`on`)},700)}cinematic(e){let t=Math.random,n=this.en.rig,r=[[`view`,3],[`train`,2],[`plane`,2],[`boat`,2],[`obs`,2],[`venue`,this.world.activeVenues.size?2:0]],i=`view`,a=r.reduce((e,t)=>e+(t[0]===this.cineLast?0:t[1]),0),o=t()*a;for(let[e,t]of r)if(e!==this.cineLast&&(o-=t,o<=0)){i=e;break}this.cineLast=i,n.follow=null,this.cineNext=e+22e3+t()*12e3;let s=e=>e[Math.floor(t()*e.length)],c=(e,r,a)=>{let o=s([...this.fleet.tracks.values()].filter(e));if(!o)return!1;n.flyTo({x:o.x,z:o.z,dist:r,tilt:a,az:o.hd+(t()<.5?35:-35)},5),setTimeout(()=>{this.ambient&&this.cineLast===i&&performance.now()>this.cineHold&&(n.startFollow(()=>this.fleet.pos(o.e.id)),n.drift=1.2)},5100);let c=o.e.props;return this.caption(o.kind===`aircraft`?`${o.e.label}${c.typeName?`, `+c.typeName:``}${c.from&&c.to?`, ${c.from} to ${c.to}`:``}`:`${c.route&&[`Red`,`Orange`,`Blue`].includes(c.route)?c.route+` Line`:o.e.label}${c.to?` to `+c.to:``}`),!0};if(i===`train`&&c(e=>(e.kind===`subway`||e.kind===`lightrail`||e.kind===`commuter`)&&e.u!==1&&Math.hypot(e.x,e.z)<11e3,900+t()*900,28)||i===`plane`&&c(e=>e.kind===`aircraft`&&e.y>8&&e.y<900&&Math.hypot(e.x,e.z)<18e3,1500+t()*1200,22)||i===`boat`&&c(e=>(e.kind===`ferry`||e.kind===`vessel`)&&Math.hypot(e.x,e.z)<16e3,900+t()*700,24))return;if(i===`obs`){let e=s([...this.live.obs.values()].filter(e=>e.lat!=null));if(e){n.flyTo({x:ou(e.lon),z:su(e.lat),dist:2400,tilt:36,az:t()*360},6),this.caption(e.text),n.drift=1;return}}if(i===`venue`){let[e,r]=s([...this.world.activeVenues])??[],i=e?this.world.venues.get(e):null;if(i&&r){n.flyTo({x:ou(i.lon),z:su(i.lat),dist:1500,tilt:32,az:t()*360},6),this.caption(`${r[0].title}, ${i.label}`),n.drift=1.4;return}}let[l,u]=s(hh);n.flyTo({...u,az:u.az+(t()-.5)*30},7),this.caption(l),setTimeout(()=>{this.ambient&&(n.drift=t()<.5?.9:-.9)},7200)}},hh=n.places??[],gh=class{live;fleet;world;onChange=[];isLive=!0;paused=!1;speed=10;pt=0;frames=[];loading=!1;loadedTo=0;idx=0;range={from:0,to:0,frames:0};lightOffset=null;preview=null;pastEnv=new Map;pastObs=[];ctxT=0;fired=0;constructor(e,t,n){this.live=e,this.fleet=t,this.world=n,this.refreshRange()}fire(){this.onChange.forEach(e=>e())}now(){return this.isLive?this.live.now():this.pt}env(e){return this.isLive?this.live.get(e):this.pastEnv.get(e)??void 0}weather(){return this.env(`weather`)}lightTime(){let e=this.now();return this.lightOffset==null?e:e+(this.lightOffset-Su(e))*36e5}lightHour(){return this.lightOffset??Su(this.now())}setLight(e){this.lightOffset=e,this.fire()}async refreshRange(){try{this.range=await(await c(`/api/history/range`)).json()}catch{}}async seek(e){this.isLive&&(this.isLive=!1,this.world.playback=!0,await this.refreshRange()),this.pt=Math.min(Math.max(e,this.range.from),this.range.to-3e4),this.frames=[],this.idx=0,this.loadedTo=this.pt-4e4,this.ctxT=0,this.fleet.clear(),this.fleet.playback=this.speed,await this.more(),this.loadedTo<this.pt+6e4&&await this.more(),this.fire()}goLive(){this.isLive=!0,this.paused=!1,this.world.playback=!1,this.fleet.playback=1,this.frames=[],this.fleet.clear();for(let e of this.live.entities.values())this.fleet.set(e);this.world.invalidate(),this.fire()}async more(){if(this.loading||this.loadedTo>=this.range.to)return;this.loading=!0;let e=Math.floor(this.loadedTo/3e5),t=(e+1)*3e5;try{let n=await c(`/api/history/block?b=${e}`);if(!n.ok)throw Error(String(n.status));let r=await n.json();if(!this.isLive){let e=this.frames.at(-1)?.t??this.pt-4e4;this.frames.push(...r.filter(t=>t.t>e)),this.loadedTo=t}}catch{await new Promise(e=>setTimeout(e,1500))}this.loading=!1}tick(e){if(this.isLive)return;if(this.paused||(this.pt+=e*1e3*this.speed),this.fleet.playback=this.speed,this.pt>this.range.to-2e4){this.goLive();return}for(this.loadedTo-this.pt<Math.max(12e4,this.speed*2e4)&&this.more();this.idx<this.frames.length&&this.frames[this.idx].t<=this.pt+1e3*this.speed*.2;){let e=this.frames[this.idx],t=this.frames[this.idx+1],n=t||e,r=Math.max(120,(t?t.t-e.t:15e3)/this.speed),i=new Set;for(let[e,t,a,o,s,c,l,u,d]of n.rows){i.add(e);let f=this.live.entities.get(e);this.fleet.set({id:e,kind:t,source:e.split(`:`)[0],label:u,lat:a,lon:o,alt:s,heading:c<0?void 0:c,speed:l,t:n.t,basis:`historical`,props:{...f?.props??{},color:d,route:t===`bus`?/Route (\S+)/.exec(u)?.[1]:f?.props.route??this.routeOf(t,u),onGround:s<=8&&t===`aircraft`&&l<60||void 0,vr:0}},r)}for(let e of[...this.fleet.tracks.keys()])i.has(e)||this.fleet.drop(e);this.idx++}this.idx>200&&(this.frames.splice(0,this.idx-2),this.idx=2),Math.abs(this.pt-this.ctxT)>3e5&&(this.ctxT=this.pt,this.context(this.pt));let t=performance.now();t-this.fired>250&&(this.fired=t,this.fire())}routeOf(e,t){return e===`lightrail`?/^[BCDE]$/.test(t)?`Green-`+t:`Mattapan`:t.replace(/ Line$/,``)}async context(e){try{let t=await(await c(`/api/history/context?t=`+Math.round(e))).json();this.pastEnv=new Map(t.env.map(e=>[e.key,e.value])),this.pastObs=t.obs,this.world.invalidate()}catch{}}},_h={mera:`Καλημέρα!`,geia:`Γεια σας!`,spera:`Καλησπέρα!`},vh=[`Ε, πρόσεχε!`,`Σιγά, καλέ!`,`Συγγνώμη!`,`Ωχ!`],yh=e=>e>=5&&e<12?`mera`:e>=12&&e<17?`geia`:`spera`,bh=class{en;sound;people;cats;now;about;said=0;log=[];told=new Map;last=-9;bubbles=[];v=new V;talks=[];deck=[];partner=null;till=0;topics=[];bar;box;chips;plan=[];busy=0;chat=6;voice=null;constructor(e,t,n,r,i,a){this.en=e,this.sound=t,this.people=n,this.cats=r,this.now=i,this.about=a,this.box=X(`input`,{type:`text`,maxlength:`120`,autocomplete:`off`,enterkeyhint:`send`,placeholder:`Write an answer…`,"aria-label":`Write an answer…`}),this.chips=X(`div`,{class:`chips`}),this.bar=X(`form`,{class:`ask`,hidden:!0},this.chips,X(`div`,{class:`row`},this.box,X(`button`,{type:`submit`},`Say it`))),document.getElementById(`ui`).append(this.bar),this.bar.addEventListener(`submit`,e=>{e.preventDefault();let t=this.box.value.trim();this.box.value=``,t&&this.say(t)}),this.box.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Escape`&&this.part()}),this.box.addEventListener(`input`,()=>{this.wait(25)}),c(`/reply.json`,{priority:`low`}).then(async e=>{e.ok&&(this.topics=await e.json())}).catch(()=>{}),e.onFrame.push(()=>this.update()),c(`/talk.json`,{priority:`low`}).then(async e=>{e.ok&&(this.talks=await e.json())}).catch(()=>{});let o=()=>{this.voice=speechSynthesis.getVoices().find(e=>e.lang.toLowerCase().startsWith(`el`)&&e.localService)??null};`speechSynthesis`in window&&(o(),speechSynthesis.addEventListener?.(`voiceschanged`,o))}t(){return performance.now()/1e3}after(e,t){this.plan.push({when:this.t()+e,do:t})}bubble(e,t,n,r){let i=X(`div`,{class:`said`+(t?``:` me`)},e);document.getElementById(`ui`).append(i),this.bubbles.push({el:i,at:t,up:n,end:this.t()+r}),this.said++,this.log.push(e)}spot(e){return()=>{let t=this.people.met.find(t=>t.id===e.id);return t&&(e.x=t.x,e.z=t.z),[e.x,e.z]}}pan(e,t){let n=this.en.rig.cam,r=n.getWorldDirection(this.v),i=Math.hypot(e-n.position.x,t-n.position.z)||1;return Math.max(-.8,Math.min(.8,((e-n.position.x)*-r.z+(t-n.position.z)*r.x)/i))}far(e,t){let n=this.en.rig.cam.position;return Math.hypot(e-n.x,t-n.z)}line(e,t,n){for(let t of this.bubbles)(e?t.at:!t.at)&&(t.end=Math.min(t.end,this.t()+.15));this.bubble(t,e?this.spot(e):null,e?.child?1.45:1.98,n);let r=this.sound.speak(e?`p`+e.id:`me`,t,e?Math.max(.12,1-this.far(e.x,e.z)/14):.8,e?this.pitch(e):.93,e?this.pan(e.x,e.z):0);if(r){let e=this.bubbles.at(-1);e.end=Math.max(e.end,this.t()+r+.5)}if(r||!this.voice||!this.sound.playing)return r;let i=new SpeechSynthesisUtterance(t.replace(/[«»]/g,``));return i.voice=this.voice,i.lang=this.voice.lang,i.pitch=e?e.child?1.6:e.man?.75+Math.abs(e.id)%3*.1:1.15+Math.abs(e.id)%3*.1:1,i.volume=e?Math.max(.15,1-this.far(e.x,e.z)/12):.9,speechSynthesis.speak(i),0}pitch(e){let t=Math.abs(Math.round(e.id*7))%5*.025;return e.child?1.2+t:e.man?.78+t:.95+t}hello(e){let t=yh(this.now().hour);this.line(e,_h[t],2.4),e&&this.told.set(`p`+e.id,this.t()),this.last=this.t()}sky(){let e=this.now(),t=Math.round(e.temp);return e.wx===`rain`||e.wx===`thunder`?`Βρέχει. Καλό για τις ελιές.`:e.wx===`fog`?`Έχει ομίχλη σήμερα.`:t>32?`Κάψα σήμερα!`:t<9?`Κρύο σήμερα, ε;`:e.cloud>.7?`Συννεφιά σήμερα.`:`Ωραίος καιρός σήμερα.`}wait(e){this.partner&&(this.till=this.t()+e,this.people.hold(this.partner.id,e))}listen(e,t){this.partner?.id!==e.id&&(this.box.value=``),this.partner={...e},this.wait(t),this.bar.hidden=!1;let n=[`Τι κάνεις;`,`Πού είναι το καφενείο;`,`Πες μου για το χωριό`,`Πού θα φάω;`,`Τι καιρό έχει;`,`Πες μου για τα πιθάρια`,`Πού είναι το φαρμακείο;`],r=this.said%n.length;this.chips.replaceChildren(...[0,1,2].map(e=>n[(r+e*2)%n.length]).map(e=>X(`button`,{type:`button`,onclick:()=>this.say(e)},e)))}part(){let e=this.partner;this.partner=null,this.bar.hidden=!0,this.box.blur(),e&&(this.people.release(e.id),this.told.set(`p`+e.id,this.t()),this.told.set(`t`+e.id,this.t()))}say(e){let t=this.partner,n=this.en.rig.walk;if(!t||!n)return;this.plan=[],`speechSynthesis`in window&&speechSynthesis.cancel(),this.sound.hush(`p`+t.id),this.line(null,e,4);let r=this.now(),i=th(e,{hour:Math.floor(r.hour),minute:r.minute,temp:r.temp,sky:this.sky(),me:{x:n.x,z:n.z,az:n.az},topics:this.topics,...this.about()}),a=2.5+i.text.length*.092;this.wait(a+16),this.after(.9,()=>this.line(t,i.text,a)),i.bye&&this.after(2.6,()=>this.part())}pick(){if(!this.talks.length)return[];if(!this.deck.length){this.deck=this.talks.map((e,t)=>t);for(let e=this.deck.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[this.deck[e],this.deck[t]]=[this.deck[t],this.deck[e]]}}let e=Math.round(this.now().temp),t=this.sky();return this.talks[this.deck.pop()].map(n=>n.replace(`{temp}`,`${e} ${Math.abs(e)===1?`βαθμό`:`βαθμούς`}`).replace(/^(\d+) βαθμούς\.$/,`$1 βαθμοί.`).replace(`{sky}`,t))}converse(e,t,n){let r=this.pick(),i=n;for(let[n,a]of r.entries()){let r=Math.max(2.1,.9+a.length*.092),o=n%2?t:e;this.after(i,()=>{!this.en.rig.walk||this.far(e.x,e.z)>13||this.line(o,a,r+.4)}),i+=r}this.busy=this.t()+i;for(let n of t?[e,t]:[e])this.people.hold(n.id,i+.5);this.told.set(`t`+e.id,this.t()),t&&this.told.set(`t`+t.id,this.t())}under(e,t){if(!this.en.rig.walk)return null;let n=this.en.rig.cam,r=this.en.canvas.getBoundingClientRect(),i=(i,a,o,s)=>{let c=this.en.city.height(i,a),l=this.v.set(i,c,a).project(n);if(l.z>1)return!1;let u=(l.x+1)/2*r.width,d=(1-l.y)/2*r.height,f=(1-this.v.set(i,c+o,a).project(n).y)/2*r.height,p=Math.abs(d-f);return Math.abs(e-u)<Math.max(14,p*s)&&t>Math.min(d,f)-8&&t<Math.max(d,f)+8},a=this.people.met.filter(e=>i(e.x,e.z,e.child?1.2:1.8,.2)).sort((e,t)=>this.far(e.x,e.z)-this.far(t.x,t.z));return a[0]?a[0]:this.cats.on()?this.cats.list.find(e=>this.far(e.x,e.z)<12&&i(e.x,e.z,.4,.6))??null:null}hover(e,t){return!!this.under(e,t)}click(e,t){let n=this.under(e,t);if(!n)return!1;if(!(`id`in n))return this.mew(n),!0;this.plan=[],`speechSynthesis`in window&&speechSynthesis.cancel();let r={...n},i=this.partner?.id===n.id;return this.listen(r,16),this.hello(null),i||this.after(1.1,()=>this.hello(r)),matchMedia(`(pointer:fine)`).matches&&this.box.focus(),!0}mew(e){this.told.set(`c`+e.seed,this.t());let t=this.en.rig.cam.position;e.look=Math.atan2(t.x-e.x,-(t.z-e.z)),e.pose=0,e.left=5,this.bubble(`Νιάου!`,()=>[e.x,e.z],.62,2.2),this.last=this.t(),this.sound.play(`cat`+(1+Math.floor(e.seed*97)%3),Math.max(.2,.8-this.far(e.x,e.z)*.07),.9+e.seed*13%1*.25,this.pan(e.x,e.z))}update(){let e=this.en.rig.walk,t=this.en.rig.cam,n=this.t(),r=this.en.canvas.getBoundingClientRect();e||(this.busy&&this.sound.hush(),this.plan=[],this.busy=0,this.partner&&this.part());let i=this.partner;if(i&&(this.spot(i)(),this.busy=n+2,(n>this.till||this.far(i.x,i.z)>8)&&this.part()),this.bubbles=this.bubbles.filter(i=>{let a=i.at?.();if(!e||n>i.end)return i.el.remove(),!1;if(i.el.style.opacity=String(Math.min(1,Math.max(0,(i.end-n)*3))),a){let e=this.v.set(a[0],this.en.city.height(a[0],a[1])+i.up,a[1]).project(t),n=i.el.offsetWidth/2+6;e.z>1&&(i.el.style.opacity=`0`),i.el.style.transform=`translate(${Math.max(n,Math.min(innerWidth-n,r.left+(e.x+1)/2*r.width))}px,${Math.max(i.el.offsetHeight+90,r.top+(1-e.y)/2*r.height)}px) translate(-50%,-100%)`}return!0}),!e)return;let a=this.plan.filter(e=>e.when<=n);a.length&&(this.plan=this.plan.filter(e=>e.when>n),a.forEach(e=>e.do()));let o=(e,t)=>n-(this.told.get(e)??-1e9)>t;for(let e of this.people.touched)o(`b`+e.id,5)&&(this.told.set(`b`+e.id,n),this.told.set(`p`+e.id,n),this.sound.bump(),this.people.hold(e.id,2.2),this.line({...e},vh[Math.floor(Math.random()*vh.length)],2),this.last=n);if(n-this.last<1.9)return;let s=this.people.met.map(e=>({p:e,d:this.far(e.x,e.z)})).sort((e,t)=>e.d-t.d),c=n>this.busy?s.find(e=>e.d<4.6&&o(`p`+e.p.id,1200)):null;if(c)this.hello({...c.p}),this.listen(c.p,8);else{if(n>this.busy+this.chat)for(let{p:e,d:t}of s){if(t>8.5)break;if(e.child||!o(`t`+e.id,90))continue;let n=s.find(t=>t.p!==e&&!t.p.child&&Math.hypot(t.p.x-e.x,t.p.z-e.z)<1.9);if(n){this.chat=5+Math.random()*8,this.converse({...e},{...n.p},.2);return}}if(this.cats.on()){for(let e of this.cats.list)if(this.far(e.x,e.z)<5.5&&o(`c`+e.seed,16)){this.mew(e);return}}}}},xh=class{en;el=X(`div`,{class:`labels`,"aria-hidden":`true`});pool=[];list=[];on=!0;tick=0;cur=new Map;widths=new Map;constructor(e){this.en=e}base=[];more=new Map;set(e){this.base=e,this.all()}add(e,t){t.length?this.more.set(e,t):this.more.delete(e),this.all()}all(){this.list=[...this.base,...[...this.more.values()].flat()].sort((e,t)=>e.rank-t.rank)}update(){let e=(this.tick+1)%6==0,t=this.en.canvas.clientWidth,n=this.en.canvas.clientHeight,r=this.en.rig.cam,i=new V,a=this.en.mpp;if(this.el.style.opacity=this.on?`1`:`0`,!this.on)return;let o=++this.tick%6==0,s=new Set,c=[[0,0,330,100],[t-250,0,t,66]];if(!document.body.classList.contains(`ambient`))for(let t of[`.feedbox`,`.panel`,`.drawer`]){let n=document.querySelector(t);if(n&&!n.hidden&&e){let e=n.getBoundingClientRect();c.push([e.left,e.top,e.right,e.bottom])}}let l=e=>(i.set(e.x,Math.max(0,this.en.city.height(e.x,e.z))+(e.pad??0),e.z),i.distanceTo(r.position)>this.en.rig.pose.dist*2.1?null:(i.project(r),i.z>1||Math.abs(i.x)>1.05||Math.abs(i.y)>1.05?null:[(i.x+1)/2*t,(1-i.y)/2*n])),u=e=>{if(e.angle===void 0)return 0;let a=5*Math.cos(e.angle),o=5*Math.sin(e.angle),s=(e,t)=>i.set(e,Math.max(0,this.en.city.height(e,t)),t).project(r),{x:c,y:l}=s(e.x-a,e.z-o);s(e.x+a,e.z+o);let u=Math.atan2((l-i.y)*n,(i.x-c)*t);return u>Math.PI/2?u-Math.PI:u<-Math.PI/2?u+Math.PI:u};if(o){let e=0;for(let t of this.list){if(e>44)break;if(a<t.lo||a>t.hi)continue;let n=l(t);if(!n)continue;let r=t.n+t.cls+t.x+`:`+t.z,i=(this.widths.get(r)??t.n.length*7)/2+12,o=u(t),d=Math.abs(Math.cos(o)),f=Math.abs(Math.sin(o)),p=i*d+11*f,m=i*f+11*d,h=[n[0]-p,n[1]-m,n[0]+p,n[1]+m];if(c.some(e=>h[0]<e[2]&&h[2]>e[0]&&h[1]<e[3]&&h[3]>e[1]))continue;c.push(h),s.add(r),e++;let g=this.cur.get(r);g?g.classList.add(`in`):(g=X(`div`,{class:`lb `+t.cls},t.n),g.p=t,this.cur.set(r,g),this.el.append(g),this.widths.set(r,g.offsetWidth),requestAnimationFrame(()=>g.classList.add(`in`)))}for(let[e,t]of this.cur)s.has(e)||(t.classList.remove(`in`),t.dead||(t.dead=1,setTimeout(()=>{t.dead=0,t.classList.contains(`in`)||(t.remove(),this.cur.delete(e))},450)))}for(let e of this.cur.values()){let t=l(e.p);t?e.style.transform=`translate(${t[0].toFixed(1)}px,${t[1].toFixed(1)}px) translate(-50%,-50%) rotate(${u(e.p)}rad)`:e.classList.remove(`in`)}}},Sh=e=>e===32?42:e===31?38:74,Ch=e=>e===32?.95:e===31?.7:.42,wh=e=>e===32?24:e===31?10:7.5,Th=e=>e===32?2.4:e===31?1.6:2,Eh=(e,t,n)=>Math.min(n,Math.max(t,e)),Dh=class{left;rnd;roads=[];cars=[];lanes=[];full=0;on=[];due=0;constructor(e,t,n=Math.random){this.left=t,this.rnd=n;for(let[t,n,r,i,a]of e){let e=new Float32Array(a.length),o=new Float32Array(a.length/2);for(let t=0;t<o.length;t++)e[t*2]=a[t*2],e[t*2+1]=-a[t*2+1],t&&(o[t]=o[t-1]+Math.hypot(e[t*2]-e[t*2-2],e[t*2+1]-e[t*2-1]));this.roads.push({m:t,n:Math.max(1,n),one:!!r,w:i,lw:(i-Th(t))/Math.max(1,n),c:e,s:o,L:o[o.length-1],ways:[]}),this.on.push([])}this.join(),this.roads.forEach((e,t)=>{for(let n=0;n<(e.n===1&&!e.one?2:e.n);n++)this.full+=e.L/Sh(e.m)*Ch(e.m),this.lanes.push({road:t,lane:n,up:this.full})})}join(){let e=this.roads,t=(t,n)=>{e[t].ways.some(e=>e.to===n.to&&Math.abs(e.s-n.s)<2&&Math.abs(e.s2-n.s2)<2)||e[t].ways.push(n)},n=e.flatMap((e,t)=>[0,1].map(n=>{let r=n?e.s.length-1:0,i=n?r-1:1,a=e.c[r*2],o=e.c[r*2+1],s=a-e.c[i*2],c=o-e.c[i*2+1],l=Math.hypot(s,c)||1;return{i:t,e:n,x:a,z:o,ox:s/l,oz:c/l,s:n?e.L:0,met:!1}}));for(let r of n)for(let n=0;n<e.length;n++){if(n===r.i)continue;let i=e[n],a=1.6,o=-1;for(let e=0;e<i.s.length-1;e++){let t=i.c[e*2],n=i.c[e*2+1],s=i.c[e*2+2]-t,c=i.c[e*2+3]-n,l=Eh(((r.x-t)*s+(r.z-n)*c)/(s*s+c*c||1),0,1),u=Math.hypot(t+s*l-r.x,n+c*l-r.z);u<a&&(a=u,o=i.s[e]+l*(i.s[e+1]-i.s[e]))}o<0||(o<3?o=0:o>i.L-3&&(o=i.L),r.met=!0,t(r.i,{s:r.s,to:n,s2:o}),t(n,{s:o,to:r.i,s2:r.s}))}for(let r of n){if(r.met)continue;let i=null,a=160;for(let t of n){if(t===r||t.met||t.i===r.i||e[t.i].m!==e[r.i].m||e[t.i].one!==e[r.i].one||e[r.i].one&&r.e===t.e)continue;let n=t.x-r.x,o=t.z-r.z,s=Math.hypot(n,o)||1;s<a&&(n*r.ox+o*r.oz)/s>.95&&r.ox*t.ox+r.oz*t.oz<-.9&&(a=s,i=t)}i&&(t(r.i,{s:r.s,to:i.i,s2:i.s,gap:!0}),t(i.i,{s:i.s,to:r.i,s2:r.s,gap:!0}))}for(let t of e)t.ways.sort((e,t)=>e.s-t.s)}spot(e,t,n,r){let i=this.roads[e],a=0,o=i.s.length-2;for(;a<o;){let e=a+o+1>>1;i.s[e]<=t?a=e:o=e-1}let s=i.c[a*2],c=i.c[a*2+1],l=i.c[a*2+2]-s,u=i.c[a*2+3]-c,d=i.s[a+1]-i.s[a]||1,f=(t-i.s[a])/d,p=i.n===1?(i.one?0:n>0===this.left?-1:1)*Eh(i.w*.23,.8,1.6):(r+.5-i.n/2)*i.lw,m=l/d,h=u/d,g=Math.min(6,d/2),_=t-i.s[a]<g&&a>0?a-1:i.s[a+1]-t<g&&a<i.s.length-2?a+1:-1;if(_>=0){let e=_<a?t-i.s[a]:i.s[a+1]-t,n=.5*(1-Math.max(0,e)/g),r=i.s[_+1]-i.s[_]||1,o=(i.c[_*2+2]-i.c[_*2])/r,s=(i.c[_*2+3]-i.c[_*2+1])/r;m+=(o-m)*n,h+=(s-h)*n;let c=Math.hypot(m,h)||1;m/=c,h/=c}return{x:s+l*f-h*p,z:c+u*f+m*p,fx:m*n,fz:h*n}}dirOf(e,t){return e.one?1:e.n===1?t?-1:1:t>=e.n*.5===this.left?-1:1}laneOf(e,t){if(e.n===1)return e.one||t>0?0:1;let n=[];for(let r=0;r<e.n;r++)this.dirOf(e,r)===t&&n.push(r);return n[Math.floor(this.rnd()*n.length)]??0}out(e,t,n){let r=this.roads[t.to],i=this.spot(e,t.s,n,0),a=[];for(let e of[1,-1]){if(r.one&&e<0||(e>0?r.L-t.s2:t.s2)<14)continue;let n=this.spot(t.to,Eh(t.s2+e*3,0,r.L),e,0),o=i.fx*n.fx+i.fz*n.fz;o>-.8&&a.push({dir:e,cos:o})}return a}plan(e,t,n){let r=this.roads[e],i=n>0?r.L:0,a=n>0?r.ways:[...r.ways].reverse(),o=(e,t)=>({s:e.s,to:e.to,s2:e.s2,dir:t.dir,gap:e.gap,slow:e.gap||t.cos>.9?99:t.cos>.5?6:3.6,reach:e.gap?1:6});for(let s of a){if((s.s-t)*n<16||Math.abs(s.s-i)<1||this.rnd()>(r.m===32?.12:.22))continue;let a=this.out(e,s,n);if(a.length)return o(s,a[Math.floor(this.rnd()*a.length)])}let s=a.filter(e=>Math.abs(e.s-i)<1).flatMap(t=>this.out(e,t,n).map(e=>({w:t,q:e,k:(this.roads[t.to].m===r.m?2:1)*(1.2+e.cos)}))),c=this.rnd()*s.reduce((e,t)=>e+t.k,0);for(let e of s)if((c-=e.k)<=0)return o(e.w,e.q);return{s:i,to:e,s2:i,dir:-n,back:!0,slow:2,reach:6}}put(e,t,n){let r=this.roads[e],i=this.dirOf(r,t);if(this.cars.some(r=>r.road===e&&r.lane===t&&Math.abs(r.s-n)<11))return!1;let a=wh(r.m),o=this.rnd(),s={road:e,s:n,dir:i,lane:t,v:a*.8,top:.9+.2*this.rnd(),kind:o<.42?0:o<.68?1:o<.88?2:3,coat:this.rnd(),plan:this.plan(e,n,i),curve:null,wait:0,span:null,...this.spot(e,n,i,t)};return this.cars.push(s),!0}keep(e,t,n){let r=Math.round(this.full*Eh(e,0,1));for(let e=0;e<n&&this.cars.length<r;e++){let e=this.rnd()*this.full,n=this.lanes.find(t=>t.up>=e),r=this.roads[n.road];if(r.L<26)continue;let i=10+this.rnd()*(r.L-20),a=this.spot(n.road,i,1,n.lane);t(a.x,a.z)||this.put(n.road,n.lane,i)}for(let e=0;e<n&&this.cars.length>r;e++){let e=Math.floor(this.rnd()*this.cars.length),n=this.cars[e];t(n.x,n.z)||(this.cars[e]=this.cars[this.cars.length-1],this.cars.pop())}}bend(e,t,n){let r=[e.x,e.z,e.x+e.fx*n,e.z+e.fz*n,t.x-t.fx*n,t.z-t.fz*n,t.x,t.z],i=0,a=e.x,o=e.z;for(let e=1;e<=12;e++){let t=this.along(r,e/12);i+=Math.hypot(t.x-a,t.z-o),a=t.x,o=t.z}return{p:r,len:i||.1,at:0}}along(e,t){let n=1-t,r=n*n*n,i=3*n*n*t,a=3*n*t*t,o=t*t*t,s=3*n*n,c=6*n*t,l=3*t*t,u=s*(e[2]-e[0])+c*(e[4]-e[2])+l*(e[6]-e[4]),d=s*(e[3]-e[1])+c*(e[5]-e[3])+l*(e[7]-e[5]),f=Math.hypot(u,d)||1;return{x:r*e[0]+i*e[2]+a*e[4]+o*e[6],z:r*e[1]+i*e[3]+a*e[5]+o*e[7],fx:u/f,fz:d/f}}others=[];tick=0;step(e,t,n,r=!1){if(!this.roads.length)return;r?this.keep(t,()=>!1,4e3):(this.due-=e)<=0&&(this.due=.5,this.keep(t,n,12));for(let e of this.on)e.length=0;for(let e of this.cars)this.on[e.road].push(e);this.tick++;let i=0;for(let t of this.cars){i++;let r=n(t.x,t.z)?e:(i+this.tick)%4?0:e*4;if(!r)continue;let a=this.roads[t.road],o=t.plan,s=wh(a.m)*t.top,c=t.curve?t.curve.len-t.curve.at:0,l=1e9;for(let e of this.on[t.road])if(e!==t&&e.lane===t.lane&&e.dir===t.dir){let n=(e.s-t.s)*t.dir+c-(e.curve?e.curve.len-e.curve.at:0);n>0&&n<l&&(l=n)}if(this.others.length&&(l=Math.min(l,xp(t.x,t.z,t.fx,t.fz,2.2,this.others)+4.4)),l<60&&(s=Math.min(s,Math.max(0,l-7.5)*.75)),t.curve)s=Math.min(s,o.slow);else{let e=(o.s-t.s)*t.dir-o.reach;if(o.slow<s&&(s=Math.min(s,Math.sqrt(o.slow*o.slow+4*Math.max(0,e)))),!o.back&&e<10){let n=!1;for(let e of this.on[o.to]){if(e===t)continue;let r=(e.s-o.s2)*o.dir;if(e.dir===o.dir?r>-(o.slow<50?11:0)&&r<o.reach+6:o.slow<5&&Math.abs(r)<8){n=!0;break}}n&&t.wait<5?(s=Math.min(s,Math.max(0,e-.5)),t.wait+=r):n||(t.wait=Math.max(0,t.wait-r))}}t.v+=Eh(s-t.v,-7*r,2.4*r);let u=Math.max(0,t.v)*r;if(!t.curve){let e=(o.s-t.s)*t.dir-o.reach;if(u<e){t.s+=u*t.dir,Object.assign(t,this.spot(t.road,t.s,t.dir,t.lane));continue}if(o.back&&a.one&&!n(t.x,t.z)){this.enter(t,n);continue}t.s+=Math.max(0,e)*t.dir,u-=Math.max(0,e);let r=this.spot(t.road,t.s,t.dir,t.lane),i=this.roads[o.to],s=o.back?t.s:Eh(o.s2+o.dir*o.reach,0,i.L),c=o.dir===t.dir?t.lane:a.n-1-t.lane,l=o.slow>50&&i.n===a.n&&a.n>1&&this.dirOf(i,c)===o.dir?c:this.laneOf(i,o.dir),d=this.spot(o.to,s,o.dir,l);o.back&&a.one&&(d.fx=-d.fx,d.fz=-d.fz,d.x+=d.fz*2,d.z-=d.fx*2);let f=Math.hypot(d.x-r.x,d.z-r.z);t.curve=this.bend(r,d,o.back?6:f*.38),o.gap&&(t.span=[r.x,r.z,d.x,d.z,0]),t.road=o.to,t.s=s,t.dir=o.dir,t.lane=l,t.wait=0}let d=t.curve;d.at+=u,d.at>=d.len?(t.s=Eh(t.s+(d.at-d.len)*t.dir,0,this.roads[t.road].L),t.curve=null,t.span=null,t.plan=this.plan(t.road,t.s,t.dir),Object.assign(t,this.spot(t.road,t.s,t.dir,t.lane))):(Object.assign(t,this.along(d.p,this.ease(d))),t.span&&(t.span[4]=d.at/d.len))}}ease(e){let t=0,n=1,r=t=>{let n=0,r=e.p[0],i=e.p[1];for(let a=1;a<=8;a++){let o=this.along(e.p,t*a/8);n+=Math.hypot(o.x-r,o.z-i),r=o.x,i=o.z}return n};for(let i=0;i<9;i++){let i=(t+n)/2;r(i)<e.at?t=i:n=i}return(t+n)/2}enter(e,t){let n=this.roads.map((e,t)=>t).filter(e=>{let n=this.roads[e];return n.one&&n.L>60&&!n.ways.some(e=>e.s<1)&&!t(n.c[0],n.c[1])&&!this.on[e].some(e=>e.s<14)}),r=n[Math.floor(this.rnd()*n.length)];r===void 0?e.v=0:(e.road=r,e.s=1,e.dir=1,e.lane=this.laneOf(this.roads[r],1),e.plan=this.plan(r,1,1),e.v=wh(this.roads[r].m)*.8,this.on[r].push(e),Object.assign(e,this.spot(r,1,1,e.lane)))}},Oh=700,kh=2300,Ah=n.roads?.drive===`left`,jh=0,Mh=1,Nh=2,Ph=3,Fh=4,Ih=5,Lh=[{top:[[-1.97,.62],[-1.95,.88],[-1.86,1],[-1.45,1.4],[-.9,1.49],[0,1.5],[.35,1.44],[1.02,1],[1.5,.9],[1.84,.74],[1.97,.58]],belt:[[-1.97,.86],[-1.3,.97],[1.02,.91],[1.97,.7]],wide:[[-1.97,.7],[-1.8,.82],[-1.2,.86],[1.2,.86],[1.7,.8],[1.97,.62]],foot:.24,screen:[.35,1.02],back:[-1.86,-1.45],posts:[-.2,-1.12],wheel:[1.24,-1.22,.31],lamp:[.68,.84],lean:.17},{top:[[-2.25,.62],[-2.23,.93],[-2.1,.99],[-1.55,1.03],[-.95,1.38],[-.4,1.45],[.1,1.45],[.45,1.38],[1.12,.99],[1.7,.9],[2.1,.76],[2.25,.58]],belt:[[-2.25,.88],[-1.4,.98],[1.12,.92],[2.25,.7]],wide:[[-2.25,.72],[-2.05,.85],[-1.3,.89],[1.3,.89],[1.95,.83],[2.25,.62]],foot:.24,screen:[.45,1.12],back:[-1.55,-.95],posts:[-.12,-1],wheel:[1.38,-1.36,.32],lamp:[.68,.84],lean:.18},{top:[[-2.56,.7],[-2.55,1.04],[-.92,1.06],[-.85,1.3],[-.72,1.72],[.1,1.76],[.42,1.7],[1.02,1.17],[1.7,1.11],[2.35,.99],[2.5,.7]],belt:[[-2.56,1],[-.9,1.1],[1.02,1.09],[2.5,.9]],wide:[[-2.56,.86],[-2.4,.89],[1.6,.91],[2.2,.86],[2.5,.7]],foot:.4,screen:[.42,1.02],back:[-.85,-.72],posts:[-.02],wheel:[1.58,-1.42,.38],lamp:[.86,.86],lean:.15,bed:[-2.46,-.98]},{top:[[-2.4,.7],[-2.38,1.75],[-2.25,1.9],[.5,1.92],[.92,1.8],[1.55,1.18],[2.1,1.02],[2.35,.78],[2.42,.58]],belt:[[-2.4,1.1],[1.55,1.08],[2.42,.8]],wide:[[-2.4,.86],[-2.2,.92],[1.5,.92],[2.1,.84],[2.42,.64]],foot:.28,screen:[.92,1.55],back:[-2.4,-2.38],posts:[.25],wheel:[1.55,-1.38,.34],lamp:[.76,.98],lean:.1,blind:.2},{top:[[-2.2,.72],[-2.18,1.02],[-2.08,1.16],[-1.82,1.58],[-1.3,1.67],[0,1.68],[.32,1.62],[.98,1.15],[1.6,1.07],[2.05,.92],[2.2,.68]],belt:[[-2.2,.98],[-1.4,1.09],[.98,1.04],[2.2,.82]],wide:[[-2.2,.78],[-2,.9],[-1.2,.93],[1.3,.93],[1.9,.87],[2.2,.68]],foot:.32,screen:[.32,.98],back:[-2.08,-1.82],posts:[-.22,-1.18],wheel:[1.34,-1.33,.36],lamp:[.82,1],lean:.16}],Rh=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return e[n-1][1]+(e[n][1]-e[n-1][1])*(t-e[n-1][0])/(e[n][0]-e[n-1][0]);return e[e.length-1][1]};function zh(e){let t=[],n=[],r=e.top[0][0],i=e.top[e.top.length-1][0],a=new Set([r,i,...e.top.map(e=>e[0]),...e.screen,...e.back,...e.bed??[],...e.blind==null?[]:[e.blind]]);for(let e=r+.06;e<i;e+=.14)[...a].some(t=>Math.abs(t-e)<.05)||a.add(e);let o=[...a].sort((e,t)=>e-t),s=o.map(t=>{let n=Rh(e.wide,t),a=Rh(e.top,t),o=Math.min(Rh(e.belt,t),a-.015),s=Math.max(0,a-o),c=n-.03-e.lean*Math.min(1,s/.45),l=[],u=Math.min(.07,s*.5+.015),d=Math.max(0,Math.abs(t-(r+i)/2)-(i-r)/2+.25)*.35;for(let r=0;r<=6;r++){let i=r/6,a=e.foot+d+(o-e.foot-d)*i;l.push([n*(1-.06*(1-i)**3-.035*i**3),a,t])}let f=l[6][0];for(let e=1;e<=4;e++){let n=e/4;l.push([f+(c-f)*(.75*n+.25*n*n),o+(s-u)*n,t])}for(let e=1;e<=5;e++){let n=e/5;l.push([c*(1-n**1.25),a-u*(1-n)**2.4+.02*n*(2-n),t])}return l}),c=(e,t)=>{let n=s[Math.max(0,e-1)][t],r=s[Math.min(o.length-1,e+1)][t],i=s[e][Math.max(0,t-1)],a=s[e][Math.min(15,t+1)],c=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],l=[a[0]-i[0],a[1]-i[1],a[2]-i[2]],u=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],d=Math.hypot(...u)||1,f=u[0]*(t<10?1:.001)+u[1]*(t<6?0:1)<0?-1:1;return t===15&&(u[0]=0),u.map(e=>e/d*f)},l=(e,t,n)=>{for(let r of[1,-1])u[r>0?0:1].push([r*e[0],e[1],-e[2],n,r*t[0],t[1],-t[2]])},u=[[],[]];for(let t=0;t<o.length-1;t++)for(let n=0;n<15;n++){let r=(o[t]+o[t+1])/2,i=e=>r>e[0]&&r<e[1],a=jh;n>=6&&n<10?r>e.back[0]&&r<e.screen[1]&&!(e.blind!=null&&r<e.blind)&&(a=Mh):n>=10&&(i(e.screen)||i(e.back)?a=n>10?Mh:jh:e.bed&&i(e.bed)&&n>10&&(a=Fh));let u=[[t,n],[t+1,n],[t+1,n+1],[t,n],[t+1,n+1],[t,n+1]];for(let[e,t]of u){let r=a===Mh?n<10?(t-6)/4:.5:0;l(s[e][t],c(e,t),a+.1+.8*r)}}for(let[e,t]of[[0,-1],[o.length-1,1]])for(let n=0;n<15;n++){let r=s[e][n],i=s[e][n+1],a=[.15,0,t],o=e=>[0,e[1],e[2]];for(let e of[r,i,o(i),r,o(i),o(r)])l(e,a,.1)}for(let e of u)for(let r of e)t.push(r[0],r[1],r[2],r[3]),n.push(r[4],r[5],r[6]);let[d,f,p]=e.wheel,m=[[.2,p*.9,Nh],[.17,p,Nh],[.05,p,Nh],[.015,p*.93,Nh],[.01,p*.68,Nh],[.035,p*.66,Ph],[.05,p*.2,Ph],[.03,.001,Ph]];for(let r of[d,f])for(let i of[-1,1]){let a=Rh(e.wide,r)-.015;for(let e=0;e<m.length-1;e++)for(let o=0;o<20;o++)for(let[s,c]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let[l,u]=m[e+s],d=(o+c)/20*6.2832,f=m[e],h=m[e+1],g=-(h[1]-f[1]),_=-(h[0]-f[0]),v=Math.hypot(g,_)||1;t.push(i*(a-l),p+Math.sin(d)*u,-(r+Math.cos(d)*u),m[e+1][2]+.1),n.push(i*g/v,Math.sin(d)*-_/-v,Math.cos(d)*_/-v)}for(let e=0;e<10;e++)for(let[o,s]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let c=(e+s)/10*3.1416,l=p*1.17;t.push(i*(a+.01-o*.3),p+Math.sin(c)*l,-(r+Math.cos(c)*l),5.1),n.push(0,-1,0)}}let h=(e,r,i,a,o,s,c)=>{let l=[[e,i,o],[r,i,o],[r,a,o],[e,a,o],[e,i,s],[r,i,s],[r,a,s],[e,a,s]];for(let[e,r]of[[[0,1,2,3],[0,0,1]],[[4,5,6,7],[0,0,-1]],[[0,3,7,4],[-1,0,0]],[[1,2,6,5],[1,0,0]],[[3,2,6,7],[0,1,0]],[[0,1,5,4],[0,-1,0]]])for(let i of[0,1,2,0,2,3]){let a=l[e[i]];t.push(a[0],a[1],-a[2],c+.1),n.push(r[0],r[1],r[2])}},g=e.screen[1]-.22,_=Rh(e.belt,g),v=Rh(e.wide,g);for(let e of[-1,1])h(Math.min(e*(v-.16),e*(v+.17)),Math.max(e*(v-.16),e*(v+.17)),_+.02,_+.15,g-.05,g+.04,jh);return h(-e.wide[2][1]*.8,e.wide[2][1]*.8,e.foot-.06,e.foot+.1,r+.25,i-.25,Ih),{S:t,N:n}}var Bh=Hu+`attribute vec4 shape; attribute vec4 at; attribute vec4 coat; uniform vec4 wheel; varying vec3 vW; varying vec3 vN; varying vec3 vC; varying float vK; varying vec3 vL; varying float vT;
void main(){ float c=cos(at.w),s=sin(at.w); vec3 p=shape.xyz, n=position; vL=p; vT=dot(at.xz,vec2(s,-c))/wheel.z; p.y+=-p.z*coat.w; p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z); vec4 w=vec4(at.xyz+p,1.); vW=w.xyz; vN=n; vC=coat.rgb; vK=shape.w; gl_Position=projectionMatrix*viewMatrix*w; }`,Vh=Vu+`varying vec3 vW; varying vec3 vN; varying vec3 vC; varying float vK; varying vec3 vL; varying float vT; uniform vec4 wheel, ends; uniform vec3 post;
void main(){ int k=int(vK); float up=(fract(vK)-.1)/.8, z=-vL.z, ax=abs(vL.x), y=vL.y, px=length(fwidth(vL)), so=max(px,.004), near=smoothstep(.05,.012,px); vec3 V=normalize(cameraPosition-vW), N=normalize(vN); if(dot(N,V)<0.) N=-N; vec3 alb=vC, e=vec3(0.); float sp=.5, on=max(uLamps,uWet*.35), R=wheel.z;
  if(k==0){ vec2 a=vec2(z-wheel.x,y-R), b=vec2(z-wheel.y,y-R); float d=min(length(a),length(b)); if(d<R*1.16&&ax>.45) discard; if(ax>.5) alb=mix(alb,vec3(.03),smoothstep(R*1.22+so,R*1.22-so,d)*.75);
    float sill=smoothstep(post.z+.17+so,post.z+.17-so,y); alb=mix(alb,vec3(.035),sill*.9);
    if(ax>.6&&y>post.z+.17){ float g=1e3; g=min(g,abs(z-post.x)); if(post.y>-90.) g=min(g,abs(z-post.y+.05)); g=min(g,abs(z-(wheel.x-R*1.5))); alb*=1.-.72*smoothstep(.006+so*.6,.0,g)*near*step(z,wheel.x)*step(wheel.y,z); float hy=ends.w-.13; float hd=min(abs(z-post.x-.17+.34),post.y>-90.?abs(z-post.y-.12):9.); alb=mix(alb,vC*.45,step(hd,.085)*smoothstep(.018,.010,abs(y-hy))*near); alb*=1.-.10*smoothstep(.03,.0,abs(y-hy+.16)); }
    float F=smoothstep(ends.x-.30,ends.x-.28,z), B=smoothstep(ends.y+.17,ends.y+.15,z);
    if(F>.5){ float h=post.z>.35?.095:.07; if(ax>.44&&abs(y-ends.z-(ax-.6)*.10)<h&&z>ends.x-.26){ alb=mix(vec3(.16,.17,.18),vec3(.80,.82,.84),max(smoothstep(.060,.045,length(vec2(ax-.54,y-ends.z+.006))),smoothstep(.055,.04,length(vec2(ax-.67,y-ends.z-.007))))); e=vec3(1.,.93,.78)*on*3.2; sp=.9; }
      else if(z>ends.x-.10){ if(ax<.42&&abs(y-ends.z+.02)<.055){ alb=vec3(.022)+.09*near*smoothstep(.55,.75,fract(y*30.)); sp=.3; } else if(ax<.50&&y<ends.z-.24&&y>post.z+.06){ alb=vec3(.03); sp=.15; } if(ax<.26&&abs(y-ends.z+.17)<.055){ alb=vec3(.74,.74,.70); sp=.2; } } }
    if(B>.5){ float ty=y-ends.w+.03; if(ax>.50&&ty<.0&&ty>-.20){ alb=mix(vec3(.36,.018,.016),vec3(.55,.42,.40),step(-.11,ty)*step(ty,-.07)); e=vec3(1.,.05,.03)*on*1.5; sp=.8; } if(ax<.26&&abs(y-ends.w+.30)<.06){ alb=vec3(.70,.60,.10); sp=.2; } if(y<post.z+.24) alb=mix(alb,vec3(.04),.8); }
    alb*=.97+.05*noise(vL.zy*.5); }
  else if(k==1){ float edge=max(smoothstep(.10,.06,up),smoothstep(.93,.97,up)); bool side=abs(up-.5)>.001||ax>.55&&abs(normalize(vN).z)<.45; alb=vec3(.016,.019,.022); sp=1.; if(side){ float g=min(abs(z-post.x),post.y>-90.?abs(z-post.y):9.); float q=max(edge,smoothstep(.045+so,.045-so,g)); alb=mix(alb,vec3(.02),q); sp=mix(1.,.25,q); } }
  else if(k==2){ alb=vec3(.028); sp=.03; } else if(k==3){ float zc=abs(z-wheel.x)<abs(z-wheel.y)?wheel.x:wheel.y; vec2 q=vec2(z-zc,y-R); float an=atan(q.y,q.x)+vT, r=length(q)/R, spoke=smoothstep(.10,.30,abs(fract(an*.7957747)-.5)); alb=mix(vec3(.05),vec3(.46,.47,.49),max(max(spoke*step(r,.64),step(.58,r)),step(r,.16))); sp=.35; }
  else if(k==4){ alb=vec3(.045)*(1.+.5*near*step(.5,fract(vL.x*9.))); sp=.05; } else { alb=vec3(.018); sp=0.; }
  vec3 c=lit(alb,N,vW,mix(.45,1.,smoothstep(.05,.75,y))); float fr=.045+.75*pow(1.-max(dot(N,V),0.),4.); vec3 Q=reflect(-V,N); vec3 env=mix(uGndCol*.55,sky(vec3(Q.x,max(Q.y,.01),Q.z)),smoothstep(-.08,.10,Q.y)); c=mix(c,env,min(1.,sp*(fr+(k==1?.10:.035)))); if(sp>.1) c+=uSunCol*(pow(max(dot(Q,uSunDir),0.),260.)*1.6+pow(max(dot(Q,uSunDir),0.),24.)*.06)*sp*(1.-uCloud);
  gl_FragColor=vec4(fog(c+e,vW,cameraPosition),1.); }`,Hh=[[.8,.81,.82],[.8,.81,.82],[.74,.74,.72],[.42,.44,.46],[.25,.26,.28],[.045,.048,.055],[.33,.035,.03],[.05,.1,.24],[.16,.25,.33],[.36,.31,.24]],Uh=class{en;parked=[];traffic=null;last=0;age=0;kinds=[];under=bf(200);constructor(e){this.en=e,e.scene.add(this.under.mesh);for(let t of Lh){let{S:n,N:r}=zh(t),i={wheel:{value:new sn(t.wheel[0],t.wheel[1],t.wheel[2],0)},ends:{value:new sn(t.top[t.top.length-1][0],t.top[0][0],t.lamp[0],t.lamp[1]+.1)},post:{value:new V(t.posts[0],t.posts[1]??-99,t.foot)}},a=new q({uniforms:{...Z,...i},vertexShader:Bh,fragmentShader:Vh,side:2}),o=new q({uniforms:{...Z,...i},vertexShader:Bh,fragmentShader:`void main(){}`,side:2,colorWrite:!1}),s=new fo,c=new Si(new Float32Array(Oh*4),4),l=new Si(new Float32Array(Oh*4),4);c.setUsage(nt),l.setUsage(nt);let u=new Float32Array(n);s.setAttribute(`shape`,new Mr(u,4)),s.setAttribute(`position`,new Mr(new Float32Array(r),3)),s.setAttribute(`at`,c),s.setAttribute(`coat`,l),s.instanceCount=0;let d=new K(s,a);d.frustumCulled=!1,d.visible=!1,d.renderOrder=8,d.userData.depth=o,e.scene.add(d),e.casters.push(d),this.kinds.push({mesh:d,at:c,coat:l,n:0})}}async load(){try{let e=await c(`/city/drive.json?v=`+this.en.city.version,{priority:`low`});if(!e.ok)return;c(`/city/parked.json?v=`+this.en.city.version,{priority:`low`}).then(async e=>{e.ok&&(this.parked=await e.json(),this.still=this.parked.map(([,e,t,n])=>({x:e,z:-t,fx:Math.sin(n*Math.PI/180),fz:-Math.cos(n*Math.PI/180),half:2.2})))}).catch(()=>{}),this.traffic=new Dh(await e.json(),Ah)}catch{}}near=[];still=[];set buses(e){this.traffic&&(this.traffic.others=e)}update(){let e=this.en.rig,t=this.traffic,n=!!e.walk,r=!!t&&Z.uTrafficOn.value>.5&&(n||e.pose.dist<2600),i=n?e.cam.position:e.focus;Z.uSolid.value.set(i.x,i.z,r?1e6:0);for(let e of this.kinds)e.n=0,e.mesh.visible=r;if(this.under.clear(),this.under.mesh.visible=!1,!t)return;r||(this.near.length=0);let a=performance.now(),o=Math.min(.1,(a-this.last)/1e3),s=2450;this.last=a,this.age+=o;let c=this.age<60&&!!document.querySelector(`.boot:not(.out)`);if(t.step(o,c?Math.max(Z.uTraffic.value,.05):Z.uTraffic.value,(e,t)=>r&&Math.abs(e-i.x)<s&&Math.abs(t-i.z)<s,c||!t.cars.length),r){this.near.length=0;for(let e of t.cars)Math.abs(e.x-i.x)<900&&Math.abs(e.z-i.z)<900&&this.near.push(Object.assign(e,{half:2.2}));for(let e of t.cars){if(Math.abs(e.x-i.x)>kh||Math.abs(e.z-i.z)>kh)continue;let t=this.kinds[e.kind===0&&e.coat*37%1<.45?4:e.kind];if(t.n>=Oh)continue;let r=this.en.city.height(e.x-e.fx*2,e.z-e.fz*2),a=this.en.city.height(e.x+e.fx*2,e.z+e.fz*2),o=Hh[Math.floor(e.coat*Hh.length)];if(e.span){let[t,n,i,o,s]=e.span,c=Math.hypot(i-t,o-n)||1,l=e=>(e<=0||e>=c?0:Math.max(Math.min(.6,Math.min(e,c-e)*.3),Math.sin(e/c*Math.PI)*Math.min(3.8,Math.max(.8,c*.04))))+.05;r+=l(s*c-2),a+=l(s*c+2)}t.at.setXYZW(t.n,e.x,(r+a)/2+.03,e.z,Math.atan2(e.fx,-e.fz)),t.coat.setXYZW(t.n,o[0],o[1],o[2],(a-r)/4),t.n++,n&&Math.hypot(e.x-i.x,e.z-i.z)<110&&this.under.add(e.x,(r+a)/2+.06,e.z,Math.atan2(e.fx,-e.fz),1.3,2.65,.88,(a-r)/4)}for(let[e,t,r,a,o]of this.parked){if(Math.abs(t-i.x)>kh||Math.abs(-r-i.z)>kh)continue;let s=this.kinds[e],c=a*Math.PI/180,l=Math.sin(c)*1.4,u=-Math.cos(c)*1.4,d=this.en.city.height(t-l,-r-u),f=this.en.city.height(t+l,-r+u),p=parseInt(o,16);s.n>=Oh||(s.at.setXYZW(s.n,t,(d+f)/2+.03,-r,c),s.coat.setXYZW(s.n,((p>>16)/255)**1.6,((p>>8&255)/255)**1.6,((p&255)/255)**1.6,(f-d)/2.8),s.n++,n&&Math.hypot(t-i.x,-r-i.z)<110&&this.under.add(t,(d+f)/2+.06,-r,c,1.3,2.65,.88,(f-d)/2.8))}this.under.done();for(let e of this.kinds){e.mesh.geometry.instanceCount=e.n;for(let t of[e.at,e.coat])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=e.n>0;e.mesh.visible=e.n>0}}}};async function Wh(e){let t;try{let n=await c(`/city/rocks.json?v=`+e.city.version,{priority:`low`});if(!n.ok)return[];t=await n.json()}catch{return[]}let n=Hu+`attribute float rock; attribute float soft; varying vec3 vW; varying vec3 vN; varying float vK; varying float vS; void main(){ vW=position; vN=normal; vK=rock; vS=soft; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,r=Vu+Pd+`varying vec3 vW; varying vec3 vN; varying float vK; varying float vS;
    float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=mix(mix(h21(i.xy+i.z*37.),h21(i.xy+vec2(1.,0.)+i.z*37.),f.x),mix(h21(i.xy+vec2(0.,1.)+i.z*37.),h21(i.xy+1.+i.z*37.),f.x),f.y); i.z+=1.; float b=mix(mix(h21(i.xy+i.z*37.),h21(i.xy+vec2(1.,0.)+i.z*37.),f.x),mix(h21(i.xy+vec2(0.,1.)+i.z*37.),h21(i.xy+1.+i.z*37.),f.x),f.y); return mix(a,b,f.z); }
    float relief(vec3 p){ return n3(p*.35)*1.1+n3(p*vec3(.9,1.5,.9))*.6+n3(p*2.6)*.28+n3(p*6.5)*.11; }
    void main(){ vec3 vPh=uPhotoOn>.5?photoAt(vW.xz):vec3(.3);
      float d=distance(vW,cameraPosition), fine=smoothstep(500.,60.,d); vec3 N=normalize(vN); float steep=smoothstep(.45,1.1,length(N.xz)/max(N.y,.05)), k=clamp(max(vK,steep),0.,1.);
      float e=.18, r0=relief(vW); vec3 g=vec3(relief(vW+vec3(e,0.,0.)),relief(vW+vec3(0.,e,0.)),relief(vW+vec3(0.,0.,e)))-r0; g-=N*dot(g,N); N=normalize(N-g*(2.2*k*mix(.35,1.,fine)));
      float big=n3(vW*.12), hollow=smoothstep(.80,.95,n3(vW*vec3(.30,.42,.30)+7.)+.10*n3(vW*1.7))*steep, crack=smoothstep(.045,.0,abs(n3(vW*vec3(.5,.8,.5)+31.)-.5))*k*fine;
      vec3 stone=mix(vec3(.335,.290,.235),vec3(.445,.405,.345),r0*.5), lichen=vec3(.27,.26,.22); stone=mix(stone,lichen,smoothstep(.55,.8,n3(vW*.7+3.))*.5); stone=mix(stone,vec3(.46,.36,.24),smoothstep(.6,.8,big)*.35);
      float l=dot(vPh,vec3(.3,.59,.11)); vec3 grass=mix(vec3(.40,.315,.18),vec3(.50,.41,.24),n3(vW*.9)); grass=mix(grass,vec3(.155,.165,.085),smoothstep(.66,.76,n3(vW*.28+11.))*.8); vec3 ph=uPhotoOn>.5?mix(vPh,mix(vPh*vec3(1.22,1.10,.92),grass,.28),smoothstep(.45,1.,vS+.35*(n3(vW*.22)-.5))):grass;
      vec3 alb=mix(ph,stone,clamp(k*1.1-.05,0.,1.)); if(uPhotoOn>.5) alb=mix(alb,vPh*1.25,.28*(1.-steep)*smoothstep(.06,.14,l)); alb*=1.-hollow*.5; alb*=1.-crack*.4;
      vec3 c=lit(alb,N,vW,1.-.5*hollow); gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`;for(let i of t){let t=new Float32Array(i.w*i.h*3),a=new Float32Array(i.w*i.h),o=new Float32Array(i.w*i.h),s=[];for(let n=0;n<i.h;n++)for(let r=0;r<i.w;r++){let c=n*i.w+r,l=i.x0+r*i.step,u=-(i.n0-n*i.step),d=Math.min(r,n,i.w-1-r,i.h-1-n)*i.step,f=Math.min(1,d/14),p=f*f*(3-2*f),m=e.city.height(l,u);if(t[c*3]=l,t[c*3+1]=(m-.4)*(1-p)+(i.z[c]/10+.12)*p,t[c*3+2]=u,a[c]=i.k[c]/9*p,o[c]=Math.min(1,d/42),r&&n){let e=c-i.w-1,t=c-i.w,n=c-1;s.push(e,n,t,t,n,c)}}let c=new G;c.setAttribute(`position`,new Mr(t,3)),c.setAttribute(`rock`,new Mr(a,1)),c.setAttribute(`soft`,new Mr(o,1)),c.setIndex(s),c.computeVertexNormals();let l=new q({uniforms:{...Z,...Fd()},vertexShader:n,fragmentShader:r}),u=new K(c,l);u.renderOrder=2,u.matrixAutoUpdate=!1;let d=Math.floor((i.x0+i.w*i.step/2)/1e3),f=Math.floor((i.n0-i.h*i.step/2)/1e3);if(u.onBeforeRender=(t,n,r)=>e.city.photo.bind(l,!1,d,f,r),u.userData.depth=new q({vertexShader:`void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`void main(){}`,side:2,colorWrite:!1}),e.scene.add(u),e.casters.push(u),e.city.raised.push({x0:i.x0,n0:i.n0,step:i.step,w:i.w,h:i.h,y:t}),i.mast){let[t,n,r]=i.mast,a=e.city.height(t,-n),o=new K(new ua(.04,.06,r,6).translate(t,a+r/2,-n),new q({uniforms:{...Z},vertexShader:Hu+`varying vec3 vW; varying vec3 vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:Vu+`varying vec3 vW; varying vec3 vN; void main(){ gl_FragColor=vec4(fog(lit(vec3(.55),normalize(vN),vW,1.),vW,cameraPosition),1.); }`}));o.renderOrder=8,e.scene.add(o)}}return e.sDirty=!0,t}var Gh=Math.PI*2;function Kh(e,t,n,r,i){if(e.pose===1){let a=e.tx-e.x,o=e.tz-e.z,s=Math.hypot(a,o),c=(Math.atan2(a,-o)-e.yaw+Math.PI*3)%Gh-Math.PI;e.yaw+=Math.max(-3.2*t,Math.min(3.2*t,c));let l=e.speed*Math.max(.15,Math.cos(Math.min(1.4,Math.abs(c)))),u=Math.min(s,l*t),d=e.x+a/(s||1)*u,f=e.z+o/(s||1)*u;if(s<.08||r(d,f)){let t=n();e.pose=s>=.08||i(e.x,e.z)?0:t<.4?2:t<.72?3:0,e.left=e.pose===0?1+n()*4:8+n()*40}else e.x=d,e.z=f,e.step+=u*15}else if((e.left-=t)<=0){for(let t=0;t<12;t++){let t=n()*Gh,a=2+n()*11,o=e.hx+Math.cos(t)*a,s=e.hz+Math.sin(t)*a,c=Math.hypot(o-e.x,s-e.z);if(c<1.5||r(o,s)||i(o,s))continue;let l=!0;for(let t=.4;t<c&&l;t+=.4)l=!r(e.x+(o-e.x)*t/c,e.z+(s-e.z)*t/c);if(l){e.tx=o,e.tz=s,e.pose=1,e.speed=n()<.15?1.7:.55+n()*.3;return}}e.left=2+n()*4}}function qh(){let e=[],t=[],n=[],r=(r,i,a,o=10,s=!1)=>{let c=(e,t)=>{let[n,i,a,c,l]=r[e],u=t/o*Gh;return s?[i+Math.cos(u)*c,n,a+Math.sin(u)*l]:[i+Math.cos(u)*c,a+Math.sin(u)*l,n]},l=(e,t)=>{let[,,,n,i]=r[e],a=t/o*Gh,c=r[Math.max(0,e-1)],l=r[Math.min(r.length-1,e+1)],u=-(l[3]+l[4]-c[3]-c[4])/2/(l[0]-c[0]||1);return(s?new V(Math.cos(a)*i,u*(n+i)*.5,Math.sin(a)*n):new V(Math.cos(a)*i,Math.sin(a)*n,u*(n+i)*.5)).normalize()};for(let s=0;s<r.length-1;s++)for(let r=0;r<o;r++)for(let[o,u]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){e.push(...c(s+o,r+u));let d=l(s+o,r+u);t.push(d.x,d.y,d.z),n.push(i,a)}};r([[-.205,0,.225,.005,.005],[-.195,0,.222,.038,.045],[-.15,0,.215,.055,.066],[-.06,0,.21,.06,.066],[.05,0,.212,.064,.066],[.13,0,.22,.062,.068],[.185,0,.222,.045,.052],[.205,0,.225,.004,.004]],0,0,14),r([[-.265,0,.283,.03,.032],[-.215,0,.262,.036,.04],[-.16,0,.23,.045,.05]],0,6,10),r([[-.345,0,.297,.004,.004],[-.338,0,.298,.018,.016],[-.322,0,.302,.027,.025],[-.3,0,.31,.043,.039],[-.268,0,.316,.05,.044],[-.238,0,.312,.04,.038],[-.222,0,.308,.005,.005]],0,6,14),r([[-.349,0,.291,.003,.003],[-.342,0,.291,.017,.012],[-.32,0,.291,.023,.016],[-.3,0,.29,.02,.014]],1,6,10),r([[-.352,0,.301,.002,.002],[-.347,0,.3,.006,.004],[-.338,0,.3,.005,.004]],4,6,6);for(let e of[-1,1])r([[.335,e*.029,-.272,.021,.009],[.36,e*.032,-.272,.014,.007],[.39,e*.035,-.27,.002,.002]],2,6,6,!0),r([[-.33,e*.02,.318,.002,.002],[-.3235,e*.0205,.318,.0085,.0075],[-.31,e*.021,.317,.009,.008]],3,6,8);for(let e of[-1,1])r([[0,e*.033,-.155,.012,.018],[.012,e*.033,-.152,.016,.022],[.03,e*.033,-.145,.013,.014]],1,e<0?1:2,8,!0),r([[.026,e*.033,-.145,.013,.014],[.11,e*.034,-.145,.015,.017],[.2,e*.034,-.14,.024,.034]],0,e<0?1:2,8,!0),r([[0,e*.036,.135,.012,.024],[.012,e*.036,.138,.016,.028],[.03,e*.036,.15,.013,.015]],1,e<0?3:4,8,!0),r([[.026,e*.036,.15,.013,.014],[.075,e*.037,.165,.014,.016],[.13,e*.038,.145,.024,.04],[.2,e*.038,.13,.03,.055]],0,e<0?3:4,8,!0);return r([[.19,0,.235,.017,.017],[.25,0,.235,.016,.016],[.33,0,.235,.015,.015],[.41,0,.235,.014,.014],[.45,0,.235,.011,.011],[.465,0,.235,.002,.002]].flatMap((e,t,n)=>t<n.length-1&&t?[e,e.map((e,r)=>(e+n[t+1][r])/2)]:[e]),0,5,8),{P:e,N:t,K:n}}var Jh=Hu+`attribute vec2 part; attribute vec4 at; attribute vec4 act; varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vP; varying float vS;
void bend(inout vec3 p,inout vec3 n,vec2 o,float a){ float c=cos(a),s=sin(a); vec2 q=p.yz-o; p.yz=o+vec2(q.x*c-q.y*s,q.x*s+q.y*c); n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c); }
void main(){ vec3 p=position,n=normal; vL=p; vP=part; vS=act.w; int l=int(part.y+.5); float k=act.x, g=act.y, walk=1.-min(abs(k-1.),1.), sit=1.-min(abs(k-2.),1.), lie=clamp(k-2.,0.,1.), t=uTime+act.w*70.; sit=max(0.,sit); if(k<2.) lie=0.;
  if(l==5){ float u=(p.z-.19)/.275, a=mix(mix(.55+.12*sin(t*.8),1.0+.1*sin(g*.5),walk),-.25,max(sit,lie)); p.y+=sin(a+u*.5*(1.-max(sit,lie)))*(p.z-.19)*.9; p.z=.19+(p.z-.19)*cos(a); float y=max(sit,lie)*2.3*u+.25*sin(t*1.1+u*3.)*u; p.xz=vec2(p.x*cos(y)+(p.z-.19)*sin(y),.19+(p.z-.19)*cos(y)-p.x*sin(y)); p.y=mix(p.y,p.y-.12*u,max(sit,lie)); }
  if(l>=1&&l<=4){ float q=g+(l==1||l==4?0.:3.14159), a=walk*.42*sin(q); if(p.y<.1) bend(p,n,vec2(.1,l<3?-.145:.16),walk*.55*max(0.,cos(q))*(l<3?-1.:1.)); bend(p,n,vec2(.2,l<3?-.14:.13),a); }
  if(l==6){ float wash=step(.62,fract(act.w*9.+floor(t/9.)*.37))*sit, a=(1.-walk)*.18*sin(t*.31); bend(p,n,vec2(.26,-.2),-.1*walk-wash*(.55+.15*sin(t*7.))); p.xz=vec2(p.x*cos(a)-(p.z+.2)*sin(a),-.2+(p.z+.2)*cos(a)+p.x*sin(a)); }
  if(sit>0.){ float a=-.62*sit; vec2 o=vec2(.2,.15); if(l==0){ bend(p,n,o,a); } else if(l==6||l==1||l==2){ vec2 c=l==6?vec2(.24,-.19):vec2(.2,-.14), d=c-o; vec2 m=o+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a))-c; if(l==6) p.yz+=m; else { p.y*=1.+(m.x-.1*sit)/.2; p.y+=.1*sit; p.z+=m.y; } } else if(l==3||l==4){ p.y=.1*sit+p.y*(1.-.5*sit); p.z-=.04*sit; p.x*=1.+.45*sit; } p.y-=.1*sit; }
  if(lie>0.){ if(l>=1&&l<=4){ p.y*=1.-.62*lie; p.z+=(l<3?-.02:-.05)*lie; } else p.y-=.125*lie+(l==6?.015:0.)*lie; if(l==5) p.y=max(p.y,.02); if(l==0) p.x*=1.+.12*lie; }
  if(l==0) p.xy+=n.xy*.0025*sin(t*2.6); p.y+=.006*walk*abs(sin(g)); p*=act.z; float c=cos(at.w),s=sin(at.w); p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z); vec4 w=vec4(at.xyz+p,1.); vW=w.xyz; vN=n; gl_Position=projectionMatrix*viewMatrix*w; }`,Yh=Vu+`varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vP; varying float vS;
void main(){ int k=int(vP.x+.5), l=int(vP.y+.5), kind=int(floor(vS*6.)); vec3 N=normalize(vN), p=vL; float h=fract(vS*37.7), px=length(fwidth(vL)); if(dot(N,cameraPosition-vW)<0.) N=-N;
  vec3 base=kind==0?vec3(.50,.25,.09):kind==1?vec3(.27,.24,.20):kind==2?vec3(.022,.021,.022):kind==3?vec3(.66,.63,.58):kind==4?vec3(.27,.28,.29):vec3(.62,.59,.54), pale=kind==2?(h<.5?base*1.6:vec3(.66)):kind==1?vec3(.52,.47,.40):vec3(.70,.67,.62), a=base;
  if(kind<2||kind==4&&h<.5){ float w=sin((l==5?p.z*150.:l==0?p.z*92.+noise(p.yz*vec2(.9,.4)+vS*9.)*7.:l==6?p.x*190.:p.y*120.)); a*=mix(1.,.42+.58*smoothstep(-.5,.35,w),l==0?smoothstep(.17,.215,p.y):1.); }
  if(kind==3||kind==5){ float m=noise(vec2(atan(p.x,p.y-.2)*.8,p.z*5.)*.13+vS*50.+float(l)*.6); vec3 q=kind==3?vec3(.05,.048,.048):mix(vec3(.46,.22,.08),vec3(.035),step(.5,noise(p.zy*.8+vS*20.))); a=mix(a,q,smoothstep(.47,.52,m)); }
  if(kind!=2&&l==0) a=mix(a,pale,smoothstep(.185,.16,p.y)*.8); if(k==1) a=pale; if(k==2) a=mix(base*.8,vec3(.45,.26,.22),step(N.y,.2)*.35);
  if(k==3){ a=kind==2||h<.6?vec3(.50,.44,.06):vec3(.20,.36,.10); a*=1.-.97*smoothstep(.0035,.002,abs(abs(p.x)-.0205)); } if(k==4) a=vec3(.36,.15,.13); a*=.86+.26*noise(p.zy*vec2(60.,23.)+p.x*40.);
  gl_FragColor=vec4(fog(lit(a,N,vW,mix(.6,1.,smoothstep(0.,.2,p.y))),vW,cameraPosition),1.); }`,Xh=class{en;shut;road;max;on=()=>!0;list=[];mesh;at;act;last=0;seed=7;rnd=()=>(this.seed=this.seed*48271%0x7fffffff,this.seed/0x7fffffff);constructor(e,t,n,r=46){this.en=e,this.shut=t,this.road=n,this.max=r;let i=qh(),a=new fo;for(let[e,t,n]of[[`position`,i.P,3],[`normal`,i.N,3],[`part`,i.K,2]])a.setAttribute(e,new W(t,n));[this.at,this.act]=[`at`,`act`].map(e=>{let t=new Si(new Float32Array(r*4),4);return t.setUsage(nt),a.setAttribute(e,t),t}),a.instanceCount=0,this.mesh=new K(a,new q({uniforms:{...Z},vertexShader:Jh,fragmentShader:Yh,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.userData.depth=new q({uniforms:{...Z},vertexShader:Jh,fragmentShader:`void main(){}`,side:2,colorWrite:!1}),e.scene.add(this.mesh),e.casters.push(this.mesh)}settle(e,t=0){let n=e.slice(t);for(let e=n.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[n[e],n[t]]=[n[t],n[e]]}for(let[r,i]of[...e.slice(0,t),...n]){if(this.list.length>=this.max)break;let e=r,t=i,n=0;for(;n++<30&&(this.shut(e,t)||this.road(e,t));){let n=this.rnd()*Gh,a=1+this.rnd()*6;e=r+Math.cos(n)*a,t=i+Math.sin(n)*a}if(n>30)continue;let a=this.rnd();this.list.push({hx:e,hz:t,x:e,z:t,tx:e,tz:t,yaw:this.rnd()*Gh,pose:a<.3?0:a<.65?2:3,left:this.rnd()*20,step:0,speed:.7,seed:this.rnd(),blend:0})}}update(){let e=performance.now()/1e3,t=Math.min(.1,e-(this.last||e)),n=this.en.rig,r=n.walk?n.cam.position:n.focus;this.last=e;let i=0;for(let e of this.list){if(Kh(e,t,this.rnd,this.shut,this.road),e.look!=null){if(e.pose)e.look=void 0;else{let n=(e.look-e.yaw+Math.PI*5)%Gh-Math.PI;e.yaw+=Math.max(-4*t,Math.min(4*t,n))}}e.blend+=Math.max(-t*2.4,Math.min(t*2.4,e.pose-e.blend)),Math.abs(e.x-r.x)>700||Math.abs(e.z-r.z)>700||(this.at.setXYZW(i,e.x,this.en.city.height(e.x,e.z)+.03,e.z,e.yaw),this.act.setXYZW(i,e.blend,e.step,1.02+.16*(e.seed*11%1),e.seed),i++)}let a=this.on()&&i>0&&(!!n.walk||n.pose.dist<900);this.mesh.geometry.instanceCount=a?i:0,this.mesh.visible=a,this.at.needsUpdate=this.act.needsUpdate=a}},Zh={p:0,k:0,b:0,w:1,c:2,d:3,g:4,G:5,o:6,a:7,r:8,R:9,A:10,v:11,h:12},Qh=Hu+`attribute vec4 spot; attribute vec4 one; attribute vec3 two; varying vec3 vW; varying vec3 vN; varying vec4 vS; varying vec4 vC; varying vec3 vD;
void main(){ vW=position; vN=normal; vS=spot; vC=one; vD=two; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,$h=Vu+`varying vec3 vW; varying vec3 vN; varying vec4 vS; varying vec4 vC; varying vec3 vD;
vec3 cells(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,id=0.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(float(x),float(y)), c=i+g; float h=h21(c), k=h21(c+17.3); vec2 d=g+vec2(h,k)*.8+.1-f; float q=length(d)-.22*h21(c+5.1); if(q<a){ b=a; a=q; id=h21(c+9.7); } else if(q<b) b=q; } return vec3(a,b-a,id); }
void main(){
  vec2 p=vS.xy, z=vS.zw; int k=int(vC.a+.5); vec3 N=normalize(vN), V=normalize(cameraPosition-vW), col=pow(vC.rgb,vec3(1.12)), c2=pow(vD,vec3(1.12)), alb=col, emit=vec3(0.); float px=max(length(dFdx(vW)),length(dFdy(vW))), spec=0., ao=1., id=h21(floor(vW.xz*3.+.5)+floor(vW.y/3.)), near=smoothstep(.10,.03,px), soft=max(px*.7,.004);
  if(dot(N,V)<0.) N=-N;
  vec3 T=normalize(cross(-N,vec3(0.,1.,0.))+vec3(1e-5,0.,0.)), D=-V; vec2 s=vec2(dot(D,T),D.y)/max(-dot(D,N),.12); 
  float hr=uHour, home=smoothstep(16.,19.5,hr)*(1.-smoothstep(21.8,25.,hr))+(1.-smoothstep(0.,1.2,hr))*.28+smoothstep(5.2,7.,hr)*(1.-smoothstep(7.5,9.5,hr))*.6, awake=step(fract(id*7.7),home*.5)*uLamps;
  if(k==1||k==4){ 
    float back=k==1?.14:.06; vec2 q=p+s*back; float in_=step(0.,q.x)*step(q.x,z.x)*step(0.,q.y)*step(q.y,z.y); float n=max(1.,floor(z.x/(k==1?.8:1.15)+.5)), w=z.x/n, fx=min(mod(q.x,w),w-mod(q.x,w)), fy=min(q.y,z.y-q.y), b=k==1?.055:.05; if(k==4&&z.y>2.6) fy=min(fy,abs(q.y-2.15));
    float fr=1.-smoothstep(b-soft,b+soft,min(fx,fy)); vec3 gl=mix(vec3(.022,.026,.030),vec3(.055,.062,.068),fract(id*3.3)); float dr=.18+.34*fract(id*11.3), cu=step(.42,fract(id*5.1))*(1.-step(dr*z.x,q.x)*step(q.x,z.x-dr*z.x)), fo=.62+.38*sin(q.x*46.+3.*noise(vec2(q.x*.4,id))); if(k==1) gl=mix(gl,vec3(.50,.48,.43)*mix(.8,fo,near),cu*.62); else gl=mix(gl,vec3(.16,.15,.14)*(.6+.8*noise(q*.35+id)),.5);
    alb=mix(gl,col,fr); spec=1.-fr; emit=mix(vec3(1.,.60,.28),vec3(1.,.80,.54),fract(id*13.))*awake*(1.-fr)*.75; vec3 jamb=c2*.72; if(k==4) jamb=col*.6; alb=mix(jamb*(q.y>z.y?.6:1.),alb,in_); if(k==1&&fract(id*17.9)>.66){ float gx=abs(mod(p.x+.06,.12)-.06), gr=max(1.-smoothstep(.007,.007+soft,gx),max(1.-smoothstep(.010,.010+soft,abs(p.y-z.y*.33)),1.-smoothstep(.010,.010+soft,abs(p.y-z.y*.67)))); alb=mix(alb,vec3(.16,.14,.12),gr*smoothstep(.06,.02,px)); spec*=1.-gr*.8; } spec*=in_; emit*=in_; ao=mix(.8,1.,smoothstep(.0,.25,z.y-q.y)); }
  else if(k==2){ float m=z.x>.6?z.x*.5:z.x, x=mod(p.x,m), e=min(min(x,m-x),min(p.y,z.y-p.y)); float sl=abs(fract(p.y/.07)-.5)*2.; alb*=mix(.86,.62+.5*sl,near*step(.06,e)); alb*=1.-.45*smoothstep(.012+soft,.0,min(x,m-x)); }
  else if(k==3){ vec2 q=p+s*.1; float in_=step(0.,q.x)*step(q.x,z.x)*step(q.y,z.y); float m=z.x>1.15?z.x*.5:z.x, x=mod(q.x,m); vec2 a=vec2(min(x,m-x),min(mod(q.y,z.y*.5),z.y*.5-mod(q.y,z.y*.5))); float e=min(a.x,a.y); alb*=1.-.32*smoothstep(.03+soft,.01,abs(e-.12)); alb*=1.-.6*smoothstep(.012+soft,.0,min(x,m-x)); alb*=.92+.14*noise(vec2(q.x*1.4,q.y*.12)+id); alb=mix(alb,vec3(.55,.48,.30),near*smoothstep(.035,.02,length(q-vec2(z.x-.12,1.02)))); alb=mix(c2*.65,alb,in_); }
  else if(k==5) alb*=mix(.92,.74+.34*abs(fract(p.y/.11)-.5)*2.,near);
  else if(k==6||k==7){ 
    if(k==7){ float r=z.x*.5, y0=max(z.y-r,z.y*.45), ry=z.y-y0; vec2 a=vec2((p.x-r)/r,(p.y-y0)/ry); if(p.y>y0&&dot(a,a)>1.) discard; }
    float dp=1.9; vec2 w=vec2(s.x>0.?(z.x-p.x)/s.x:s.x<0.?-p.x/s.x:99.,s.y>0.?(z.y-p.y)/s.y:s.y<0.?-p.y/s.y:99.); float t=min(dp,min(w.x,w.y)); vec2 q=p+s*t; alb=c2*.82; float dk=mix(1.,.45,t/dp);
    if(t>=dp){ dk=.42; float f=abs(q.x-z.x*.36), g=abs(q.x-z.x*.74); if(z.y>1.9&&z.x>1.6&&f<.48&&q.y<2.08) alb=vec3(.24,.15,.09); else if(z.x>2.4&&g<.5&&q.y>.9&&q.y<2.){ alb=vec3(.10,.12,.14); emit=vec3(1.,.66,.36)*awake*.6; } } else if(w.y<w.x) alb=s.y<0.?vec3(.50,.43,.36):c2*.9; else alb=c2*.75;
    alb*=dk; ao=.85; emit+=vec3(1.,.7,.4)*uLamps*.05*c2; }
  else if(k==8){ float g=.12, x=abs(mod(p.x+g*.5,g)-g*.5), bar=1.-smoothstep(.012,.012+soft,x), rail=step(z.y-.05,p.y)+step(abs(p.y-.08),.02)+step(p.x,.03)+step(z.x-.03,p.x); float far=smoothstep(.03,.10,px); float cov=max(min(rail,1.),mix(bar,.26,far)); if(cov<h21(gl_FragCoord.xy)*.9+.05) discard; }
  else if(k==9){ vec3 q=cells(p*vec2(3.2,4.2)+id*40.); vec3 c=col*(.62+.75*q.z)*mix(vec3(1.06,.98,.88),vec3(.94,.98,1.04),fract(q.z*7.)); c=mix(col*1.2,c,smoothstep(.03,.13,q.y)); alb=mix(col*.96,c,smoothstep(.22,.06,px)); }
  else if(k==10){ float row=floor(p.y/.28), bu=p.x/.52+h21(vec2(row,3.))*3., f=smoothstep(.2,.05,px); alb*=mix(1.,.86+.26*h21(vec2(floor(bu),row)),f); alb*=1.-.26*f*max(smoothstep(.07,.015,fract(p.y/.28)),smoothstep(.045,.01,fract(bu))); }
  else if(k==11){ float f=smoothstep(.16,.05,px), cl=p.x/.23, cr=p.y/.34; if(z.y>.5) { alb*=mix(1.,.82+.34*h21(vec2(floor(cl),floor(cr))+id),f); alb*=mix(1.,.62+.50*sin(fract(cl)*3.14159),f); alb*=1.-.35*f*smoothstep(.82,.98,fract(cr)); } else alb*=.8; alb=mix(alb,vec3(dot(alb,vec3(.33))),.22)*.8; }
  else if(k==13){ vec2 c=p-vec2(z.x*.36,z.y*.5); float r=length(c), g=smoothstep(.235,.225,r); if(z.x>.6){ alb=mix(alb,vec3(.10),g*(.55+.4*near*step(.5,fract(r/.022)))); alb=mix(alb,vec3(.5),smoothstep(.045,.04,r)); alb*=1.-.5*near*step(.5,fract(p.y/.03))*step(z.x*.72,p.x)*step(p.x,z.x*.94)*step(.08,p.y); } alb*=.82+.2*noise(p*.5+id); }
  else if(k==14){ float e=min(min(p.x,z.x-p.x),min(p.y,z.y-p.y)); alb*=1.-.45*smoothstep(.03+soft,.02,abs(e-.02)); alb=mix(alb,vec3(.06,.07,.08),step(abs(p.x-z.x*.5),.08)*step(abs(p.y-z.y*.66),.06)); }
  else if(k==12){ float a=noise(p*.34+id*3.), b=noise(p*1.9+id), e=min(min(p.x,z.x-p.x),z.y-p.y); vec3 lf=cells(p*vec2(17.,14.)+noise(p*3.)*.8); float fn=smoothstep(.09,.02,px); if(e<.28*a+.10*b+.07*(lf.z-.3)) discard; alb*=vec3(.25,.25,.21)*(.5+.9*b)*mix(1.,(.55+.95*lf.z)*smoothstep(-.10,.16,lf.y),fn); alb=mix(alb,alb*vec3(1.3,1.15,.8),smoothstep(.5,.8,a)*.6); N=normalize(N+vec3(b-.5,a-.3,fract(b*9.)-.5)*1.1+vec3(lf.z-.5,.5*lf.x,fract(lf.z*13.)-.5)*1.2*fn); ao=.6+.4*smoothstep(.0,1.2,p.y); }
  else { alb*=.95+.08*noise(p*.2+id); alb=mix(alb,alb*.84,smoothstep(.5,.0,p.y)*.3*step(.8,z.y)); }
  if(uPlain>0.) alb=mix(alb,vec3(.72,.70,.65),uPlain*.85);
  vec3 c=lit(alb,N,vW,ao); if(spec>.01){ vec3 R=reflect(-V,N); float f=.07+.75*pow(1.-max(dot(N,V),0.),4.); c=mix(c,sky(vec3(R.x,max(R.y,.02),R.z)),spec*f*.95); }
  gl_FragColor=vec4(fog(c+emit*1.1,vW,cameraPosition),1.); }`;async function eg(e){let t;try{let n=await c(`/city/facades.json?v=`+e.city.version,{priority:`low`});if(!n.ok)return[];t=await n.json()}catch{return[]}let n={P:[],N:[],S:[],A:[],B:[]},r={P:[],N:[],S:[],A:[],B:[]},i=e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255),a=(e,t,n,r,i,a,o,s)=>{let[,c,l,u,d,f]=t,p=-f,m=-d,h=n.map(([e,t,n])=>new V(c+p*e+d*n,u+t,-l+m*e-f*n)),g=h[1].clone().sub(h[0]).cross(h[3].clone().sub(h[0])).normalize(),_=[[0,0],[r,0],[r,i],[0,i]];for(let t of[0,1,2,0,2,3])e.P.push(h[t].x,h[t].y,h[t].z),e.N.push(g.x,g.y,g.z),e.S.push(_[t][0],_[t][1],r,i),e.A.push(o[0],o[1],o[2],a),e.B.push(s[0],s[1],s[2])},o=(e,t,n,i,o,s,c,l,u,d=r)=>{a(d,e,[[t,i,c],[n,i,c],[n,o,c],[t,o,c]],n-t,o-i,l,u,u),a(d,e,[[t,i,s],[t,i,c],[t,o,c],[t,o,s]],c-s,o-i,l,u,u),a(d,e,[[n,i,c],[n,i,s],[n,o,s],[n,o,c]],c-s,o-i,l,u,u),a(d,e,[[t,o,c],[n,o,c],[n,o,s],[t,o,s]],n-t,c-s,0,u,u),a(d,e,[[t,i,s],[n,i,s],[n,i,c],[t,i,c]],n-t,c-s,0,u,u)},s=`RAphoaGgdwscbvkruqm`,l=[];for(let e of[...t].sort((e,t)=>s.indexOf(e[0])-s.indexOf(t[0]))){let[t,,,,,,s,c]=e,l=i(e[8]),u=i(e[9]),d=s/2,f=(t,r,i,o,s,l=u)=>a(n,e,[[t,0,i],[r,0,i],[r,c,i],[t,c,i]],r-t,c,o,s,l);if(t===`p`)o(e,-d,d,0,c,0,.06,0,l,n);else if(t===`R`||t===`A`)o(e,-d,d,0,c,-.05,.09,Zh[t],l,n);else if(t===`u`){o(e,-d,d,0,c,.1,.4,13,l);for(let t of[-d*.6,d*.6])o(e,t-.02,t+.02,-.16,0,0,.36,0,[.5,.5,.48])}else if(t===`q`){o(e,-d,d,0,c,.05,.05+s,0,l);for(let t of[.4,c*.55,c-.3])o(e,-d-.02,d+.02,t,t+.05,0,.07+s,0,l.map(e=>e*.8))}else if(t===`m`)o(e,-d,d,0,c,0,.16,14,l);else if(t===`k`)o(e,-d,d,0,c,.12,.12+Math.min(s,.5),0,l);else if(t===`s`)f(-d,d,.1,1,u,u),f(-d-d*.98,-d-.02,.14,2,l),f(d+.02,d+d*.98,.14,2,l),o(e,-d-.08,d+.08,-.09,0,0,.17,0,u);else if(t===`w`)f(-d,d,.1,1,l),o(e,-d-.08,d+.08,-.08,0,0,.17,0,u);else if(t===`v`){let t=Math.min(1.3,.75+c*.6);a(r,e,[[-d,0,t],[d,0,t],[d,c,.02],[-d,c,.02]],s,Math.max(.6,Math.hypot(t,c)),11,l,l),a(r,e,[[-d,-.09,t],[d,-.09,t],[d,0,t],[-d,0,t]],s,.09,0,l.map(e=>e*.7),l),a(r,e,[[-d,c-.1,.02],[d,c-.1,.02],[d,-.09,t],[-d,-.09,t]],s,t,0,[.42,.34,.27],l);for(let n of[-d,d])a(r,e,n<0?[[n,-.09,0],[n,-.09,t],[n,0,t],[n,c,0]]:[[n,-.09,t],[n,-.09,0],[n,c,0],[n,0,t]],t,.3,0,l.map(e=>e*.8),l)}else if(t===`b`){let t=1.15,n=l[0]+l[1]+l[2]<1.4,i=n?[.8,.78,.73]:l;o(e,-d,d,-.16,0,0,t,0,i),n?(a(r,e,[[-d,0,t],[d,0,t],[d,c,t],[-d,c,t]],s,c,8,l,l),a(r,e,[[-d,0,0],[-d,0,t],[-d,c,t],[-d,c,0]],t,c,8,l,l),a(r,e,[[d,0,t],[d,0,0],[d,c,0],[d,c,t]],t,c,8,l,l)):(o(e,-d,d,0,c,1.0299999999999998,t,0,l),o(e,-d,-d+.12,0,c,0,1.0299999999999998,0,l),o(e,d-.12,d,0,c,0,1.0299999999999998,0,l))}else if(t===`r`)a(r,e,[[-d,0,.3],[d,0,.3],[d,c,.3],[-d,c,.3]],s,c,8,l,l);else if(t===`h`){let t=Math.max(2,Math.ceil(s/.45)),n=Math.max(2,Math.ceil(c/.45)),i=(r,i)=>{let a=Math.min(r/t,1-r/t)*4,o=Math.min(1,(1-i/n)*3),s=Math.sin((e[1]+r)*12.9+(e[2]+i)*78.2)*43758.5;return .16+.62*Math.min(1,a)*Math.sqrt(Math.max(0,o))*(.6+.6*(s-Math.floor(s)))},o=(e,r)=>[-d+s*e/t,c*r/n,i(e,r)];r.S.length;for(let i=0;i<t;i++)for(let u=0;u<n;u++){let d=r.S.length;a(r,e,[o(i,u),o(i+1,u),o(i+1,u+1),o(i,u+1)],s,c,12,l,l),[[i,u],[i+1,u],[i+1,u+1],[i,u],[i+1,u+1],[i,u+1]].forEach(([e,i],a)=>{r.S[d+a*4]=s*e/t,r.S[d+a*4+1]=c*i/n})}}else f(-d,d,t===`o`||t===`a`?.07:t===`c`?.13:.1,Zh[t],l)}for(let n of t)if(typeof n[10]==`string`){let t=n[10].split(`|`),r=1024,a=Math.max(96,Math.round(r*n[7]/n[6])),o=document.createElement(`canvas`);o.width=r,o.height=a;let s=o.getContext(`2d`),c=i(n[8]);s.fillStyle=`#`+n[8],s.fillRect(0,0,r,a),s.fillStyle=c[0]+c[1]+c[2]>1.7?`#4a2c1e`:`#f4efe2`,s.textAlign=`center`,s.textBaseline=`middle`;let u=a*.72/t.length;s.font=`700 ${u}px Arial, sans-serif`,u*=Math.min(1,r*.9/Math.max(...t.map(e=>s.measureText(e).width))),s.font=`700 ${u}px Arial, sans-serif`,t.forEach((e,n)=>s.fillText(e,r/2,a/2+(n-(t.length-1)/2)*u*1.25));let d=new aa(o);d.anisotropy=8,d.generateMipmaps=!0,d.minFilter=y;let f=new K(new ma(n[6],n[7]),new q({uniforms:{...Z,words:{value:d}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:Hu+`varying vec2 vT; varying vec3 vW; varying vec3 vN; void main(){ vT=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Vu+`uniform sampler2D words; varying vec2 vT; varying vec3 vW; varying vec3 vN; void main(){ vec3 a=pow(texture2D(words,vT).rgb,vec3(1.12)); gl_FragColor=vec4(fog(lit(a,normalize(vN),vW,1.)+a*uLamps*.12,vW,cameraPosition),1.); }`}));f.position.set(n[1]+n[4]*.12,n[3]+n[7]/2,-n[2]-n[5]*.12),f.rotation.y=Math.atan2(n[4],-n[5]),f.renderOrder=9,e.scene.add(f),l.push(f)}let u=t=>{let n=new G;for(let[e,r,i]of[[`position`,t.P,3],[`normal`,t.N,3],[`spot`,t.S,4],[`one`,t.A,4],[`two`,t.B,3]])n.setAttribute(e,new W(r,i));let r=new K(n,new q({uniforms:{...Z},vertexShader:Qh,fragmentShader:$h,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return r.frustumCulled=!1,r.renderOrder=8,e.scene.add(r),r},d=u(n),f=u(r);f.userData.depth=new q({vertexShader:`void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`void main(){}`,side:2,colorWrite:!1}),e.casters.push(f),e.sDirty=!0;let p=()=>{let t=e.rig.walk||e.rig.pose.dist<2600;d.visible=f.visible=!!t;for(let e of l)e.visible=!!t};return setInterval(p,400),p(),t}async function tg(e){let t;try{let n=await c(`/city/furniture.json?v=`+e.city.version,{priority:`low`});if(!n.ok)return;t=await n.json()}catch{return}let n=[],r=[],i=[],a=[],o=new fn,s=new V,l=new H,u=(e,t,a)=>{let o=e.index?e.toNonIndexed():e,c=o.getAttribute(`position`),u=o.getAttribute(`normal`);l.getNormalMatrix(t);for(let e=0;e<c.count;e++)s.fromBufferAttribute(c,e).applyMatrix4(t),n.push(s.x,s.y,s.z),s.fromBufferAttribute(u,e).applyMatrix3(l).normalize(),r.push(s.x,s.y,s.z),i.push(a[0],a[1],a[2])},d=([t,n,r],i,a,s)=>{let c=r*Math.PI/180;return o.makeRotationY(Math.PI-c),o.setPosition(t+Math.sin(c)*s+Math.cos(c)*-i,e.city.height(t,-n)+a,-n-Math.cos(c)*s+Math.sin(c)*-i),o},f=[.2,.135,.09],p=[.46,.48,.49],m=[.035,.15,.075],h=[.05,.05,.055],g=8.6,_=new ua(.1,.15,9.2,8),v=new la(1.5,.1,.1),y=new ua(.04,.05,.16,6),b=t.wires??[],x=t.pole??[],S=x.map((e,t)=>{let n=b.find(e=>e[0]===t||e[1]===t);if(!n)return e[2];let r=x[n[0]===t?n[1]:n[0]];return Math.atan2(r[0]-e[0],r[1]-e[1])*180/Math.PI});x.forEach((e,t)=>{let n=[e[0],e[1],S[t]];u(_,d(n,0,g/2-.3,0),f),u(v,d(n,0,8.25,0),f);for(let e of[-.65,-.22,.22,.65])u(y,d(n,e,8.379999999999999,0),[.5,.47,.42])});for(let[t,n]of b){let r=x[t],i=x[n],o=Math.hypot(r[0]-i[0],r[1]-i[1]),s=e.city.height(r[0],-r[1])+g-.14,c=e.city.height(i[0],-i[1])+g-.14,l=S[t]*Math.PI/180,u=S[n]*Math.PI/180,d=Math.cos(l-u)<0?-1:1;for(let e of[-.65,-.22,.22,.65]){let t=[r[0]-Math.cos(l)*e,s,-r[1]-Math.sin(l)*e],n=[i[0]-Math.cos(u)*e*d,c,-i[1]-Math.sin(u)*e*d],f=t;for(let e=1;e<=8;e++){let r=e/8,i=t.map((e,t)=>e+(n[t]-e)*r);i[1]-=o*.018*4*r*(1-r),a.push(...f,...i),f=i}}}let C=new ua(.06,.09,7,8),w=new la(.07,.07,1.5),T=new la(.26,.12,.62);for(let e of t.lamp??[]){let t=[e[0],e[1],e[2]+90];u(C,d(t,0,3.5,0),p),u(w,d(t,0,6.95,.7),p),u(T,d(t,0,6.92,1.6),p)}let E=new la(1.2,.95,.85),D=new ua(.43,.43,1.22,10,1,!1,0,Math.PI).rotateZ(Math.PI/2),O=new ua(.1,.1,.06,8).rotateZ(Math.PI/2);for(let e of t.bin??[]){u(E,d(e,0,.68,0),m),u(D,d(e,0,1.14,0),m);for(let t of[-.5,.5])for(let n of[-.34,.34])u(O,d(e,t,.1,n),h)}for(let e of t.blue??[]){let t=[.03,.12,.42];u(E,d(e,0,.68,0),t),u(D,d(e,0,1.14,0),t);for(let t of[-.5,.5])for(let n of[-.34,.34])u(O,d(e,t,.1,n),h)}for(let e of t.brown??[]){let t=[.13,.06,.025];u(E,d(e,0,.68,0),t),u(D,d(e,0,1.14,0),t);for(let t of[-.5,.5])for(let n of[-.34,.34])u(O,d(e,t,.1,n),h)}let k=new la(1.15,1.75,1),A=new la(.75,.3,.06);for(let e of t.clothes??[])u(k,d(e,0,.9,0),[.5,.52,.5]),u(A,d(e,0,1.4,.5),h);let j=new la(.9,1.25,.4);for(let e of t.box??[])u(j,d(e,0,.6,0),[.5,.52,.5]);let ee=new ua(.24,.2,.75,14),M=new ua(.26,.26,.06,14),te=new ua(.03,.03,1,6);for(let e of t.dust??[])u(ee,d(e,0,.62,0),[.1,.11,.12]),u(M,d(e,0,1.02,0),[.14,.15,.16]),u(te,d(e,0,.3,0),h);for(let e of t.orange??[]){u(ee,d(e,0,.95,0),[.75,.16,.02]),u(M,d(e,0,1.42,0),[.75,.16,.02]),u(te,d(e,0,.5,-.2),h);for(let t of[-.17,.17])u(te,d(e,t,.92,-.05),[.75,.16,.02])}let ne=new la(2.1,.045,.13),re=new la(.07,.45,.45),ie=new la(.07,.95,.07);for(let e of t.bench??[]){for(let t of[-.15,0,.15])u(ne,d(e,0,.47,t),f);for(let t of[.7,.88]){let n=d(e,0,t,-.25).clone();n.multiply(new fn().makeRotationX(Math.PI/2)),u(ne,n,f)}for(let t of[-.9,.9])u(re,d(e,t,.22,0),[.22,.05,.035]),u(ie,d(e,t,.47,-.29),[.22,.05,.035])}let ae=new la(1.3,.95,.05),oe=new la(1.42,1.07,.04),se=new la(.07,2.1,.07);for(let e of t.board??[]){u(oe,d(e,0,1.5,0),[.8,.8,.78]),u(ae,d(e,0,1.5,.01),[.42,.46,.47]);for(let t of[-.7,.7])u(se,d(e,t,1,0),[.8,.8,.78])}let ce=new ua(.035,.035,2.6,6),le=new ua(.31,.31,.03,24).rotateX(Math.PI/2),ue=[];try{let n=await c(`/city/signs.json?v=`+e.city.version,{priority:`low`});if(n.ok){for(let e of[`30`,`50`,`stop`,`noentry`])delete t[e];Object.assign(t,await n.json())}}catch{}let N=e=>new q({uniforms:{...Z,uT:{value:e}},vertexShader:Hu+`varying vec2 vU; varying vec3 vW; varying vec3 vN; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Vu+`uniform sampler2D uT; varying vec2 vU; varying vec3 vW; varying vec3 vN; void main(){ vec4 t=texture2D(uT,vU); if(t.a<.5) discard; gl_FragColor=vec4(fog(lit(t.rgb*.85,normalize(vN),vW,1.),vW,cameraPosition),1.); }`}),de=[];try{let t=await c(`/city/shopsigns.json?v=`+e.city.version,{priority:`low`});t.ok&&(de=await t.json())}catch{}let fe={food:[`#7b2d1c`,`#fff4df`],business:[`#24505a`,`#f4f7f2`],civic:[`#f1eee4`,`#2b3a55`],stay:[`#4a3a6b`,`#f7f2ff`],craft:[`#a5512b`,`#fff4df`]};for(let[e,t,n,r,i,a,o,s]of de){let c=document.createElement(`canvas`),[l,f]=fe[i]??fe.business;c.width=Math.round(a*128),c.height=Math.round(o*128);let p=c.getContext(`2d`);p.fillStyle=l,p.fillRect(0,0,c.width,c.height),p.strokeStyle=f,p.globalAlpha=.6,p.lineWidth=2,p.strokeRect(4,4,c.width-8,c.height-8),p.globalAlpha=1,p.fillStyle=f,p.textAlign=`center`,p.textBaseline=`middle`;let m=Math.min(30,c.height*.72/r.length),h=()=>{p.font=`600 ${m}px "Commissioner Variable", Commissioner, Arial, sans-serif`};h();let g=Math.max(...r.map(e=>p.measureText(e).width));g>c.width-22&&(m*=(c.width-22)/g,h()),r.forEach((e,t)=>p.fillText(e,c.width/2,c.height*((t+.5)/r.length)*.86+c.height*.08));let _=new aa(c);_.colorSpace=Xe,_.anisotropy=8;let v=[e,t,n];u(new la(a+.06,o+.06,.05),d(v,0,s,-.03),[.2,.2,.2]);let y=new K(new ma(a,o),N(_));y.matrixAutoUpdate=!1,y.matrix.copy(d(v,0,s,.005)),y.matrixWorldNeedsUpdate=!0,y.renderOrder=8,ue.push(y)}let pe=[];for(let e of[`30`,`50`,`100`,`stop`,`noentry`,`oneway`,`noleft`,`noright`,`notruck`,`keepright`,`bump`,`people`,`cross`,`deadend`]){let n=t[e]??[];if(!n.length)continue;let r=document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`),a=`#b3161b`,o=`#12479c`;i.scale(2,2),i.textAlign=`center`,i.textBaseline=`middle`,i.lineJoin=`round`;let s=(e,t)=>{i.fillStyle=t,i.beginPath(),i.arc(64,64,e,0,7),i.fill()},c=(e,...t)=>{i.fillStyle=e,i.beginPath();for(let e=0;e<t.length;e+=2)i.lineTo(t[e],t[e+1]);i.closePath(),i.fill()},l=(e,t)=>c(t,...Array.from({length:8},(t,n)=>[64+e*Math.cos((n+.5)*.7854),64+e*Math.sin((n+.5)*.7854)]).flat()),f=()=>{s(63,a),s(48,`#fff`)},m=()=>{i.strokeStyle=a,i.lineWidth=10,i.beginPath(),i.moveTo(29,29),i.lineTo(99,99),i.stroke()},h=()=>{c(a,64,6,126,116,2,116),c(`#fff`,64,30,104,103,24,103)},g=(e,t,...n)=>{i.strokeStyle=e,i.lineWidth=t,i.beginPath();for(let e=0;e<n.length;e+=2)i.lineTo(n[e],n[e+1]);i.stroke()};if(e===`stop`)l(63,`#fff`),l(57,a),i.fillStyle=`#fff`,i.font=`bold 36px Arial`,i.fillText(`STOP`,64,67);else if(e===`noentry`)s(63,a),i.fillStyle=`#fff`,i.fillRect(20,52,88,24);else if(e===`oneway`)i.fillStyle=`#fff`,i.fillRect(2,2,124,124),i.fillStyle=o,i.fillRect(7,7,114,114),c(`#fff`,64,18,98,58,75,58,75,110,53,110,53,58,30,58);else if(e===`deadend`)i.fillStyle=o,i.fillRect(2,2,124,124),i.fillStyle=`#fff`,i.fillRect(55,46,18,66),i.fillStyle=a,i.fillRect(34,26,60,20);else if(e===`keepright`)s(63,`#fff`),s(59,o),i.save(),i.translate(64,64),i.rotate(135*Math.PI/180),i.translate(-64,-64),c(`#fff`,64,18,92,54,73,54,73,106,55,106,55,54,36,54),i.restore();else if(e===`noleft`||e===`noright`)f(),i.save(),e===`noright`&&(i.translate(128,0),i.scale(-1,1)),g(`#111`,11,78,96,78,56,52,56),c(`#111`,30,56,54,38,54,74),i.restore(),m();else if(e===`notruck`){f(),i.fillStyle=`#111`,i.fillRect(28,46,44,30),i.fillRect(74,54,24,22);for(let e of[40,60,86])i.beginPath(),i.arc(e,80,6.5,0,7),i.fill()}else e===`bump`?(h(),i.fillStyle=`#111`,i.beginPath(),i.arc(64,95,20,Math.PI,0),i.fill(),i.fillRect(34,92,60,6)):e===`cross`?(h(),g(`#111`,10,64,50,64,98),g(`#111`,10,44,78,84,78)):e===`people`?(h(),i.fillStyle=`#111`,i.beginPath(),i.arc(65,51,6,0,7),i.fill(),g(`#111`,8,64,58,63,78),g(`#111`,6,63,76,54,97),g(`#111`,6,63,76,74,97),g(`#111`,5,64,62,52,73),g(`#111`,5,64,62,77,71)):(f(),i.fillStyle=`#111`,i.font=`bold ${e.length>2?42:56}px Arial`,i.fillText(e,64,68));let _=new aa(r);_.colorSpace=Xe,_.anisotropy=4;let v=N(_);for(let t of n){let n=pe.some(e=>Math.hypot(e[0]-t[0],e[1]-t[1])<1)?.72:0;pe.push(t),n||u(ce,d(t,0,1.3,0),p),[`stop`,`oneway`,`deadend`,`bump`,`people`,`cross`].includes(e)||u(le,d(t,0,2.35-n,.05),p);let r=new K(new ma(.64,.64),v);r.matrixAutoUpdate=!1,r.matrix.copy(d(t,0,2.35-n,.075)),r.matrixWorldNeedsUpdate=!0,r.renderOrder=8,ue.push(r)}}let me=new G;me.setAttribute(`position`,new W(n,3)),me.setAttribute(`normal`,new W(r,3)),me.setAttribute(`tone`,new W(i,3));let he=new K(me,new q({uniforms:{...Z},side:2,vertexShader:Hu+`attribute vec3 tone; varying vec3 vW; varying vec3 vN; varying vec3 vT; void main(){ vW=position; vN=normal; vT=tone; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:Vu+`varying vec3 vW; varying vec3 vN; varying vec3 vT; void main(){ vec3 a=vT*(.82+.36*noise(vec2(vW.x*9.+vW.z*9.,vW.y*1.7))); gl_FragColor=vec4(fog(lit(a,normalize(vN),vW,1.),vW,cameraPosition),1.); }`}));he.renderOrder=8,he.frustumCulled=!1,he.userData.depth=new q({vertexShader:`void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`void main(){}`,side:2,colorWrite:!1});let ge=new G;ge.setAttribute(`position`,new W(a,3));let _e=new Yi(ge,new q({uniforms:{...Z},transparent:!0,depthWrite:!1,vertexShader:Hu+`varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:Vu+`varying vec3 vW; void main(){ float d=distance(vW,cameraPosition); gl_FragColor=vec4(fog(vec3(.06)+.06*uSkyCol,vW,cameraPosition),clamp(.95-d/260.,0.,.85)); }`}));_e.renderOrder=21,_e.frustumCulled=!1,e.scene.add(he,_e,...ue),e.casters.push(he),e.sDirty=!0}var Q={white:[.72,.71,.68],cream:[.62,.53,.39],peach:[.6,.4,.27],pink:[.56,.4,.33],ochre:[.6,.42,.2],concrete:[.4,.39,.36],brown:[.05,.028,.018],dark:[.045,.04,.038],black:[.02,.02,.022],grey:[.38,.4,.41],green:[.03,.16,.09],teal:[.02,.23,.22],blue:[.03,.14,.3],bluegrey:[.3,.36,.43],rust:[.24,.07,.03],red:[.42,.07,.045],yellow:[.65,.42,.03],wood:[.13,.065,.032],terracotta:[.235,.115,.078],stone:[.5,.41,.28],whitestone:[.62,.59,.52],rubble:[.34,.27,.19],crazystone:[.46,.4,.31],crazyblue:[.27,.3,.34],pebble:[.42,.41,.38],brick:[.38,.22,.14],creamblock:[.6,.53,.4]},ng={concrete:1,stone:4,whitestone:4,rubble:3,crazystone:3,crazyblue:3,pebble:3,brick:5,creamblock:2},rg=Vu+`varying vec3 vW; varying vec3 vN; varying vec4 vT; varying vec2 vU;
vec2 cell(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
float grain(){ return fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); }
void joint(vec2 p, float k, out float edge, out float id){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; vec2 w=vec2(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),o=cell(i+g)*k; float d=length(g+o-f); if(d<a){b=a;a=d;w=i+g;} else b=min(b,d); } edge=b-a; id=cell(w+7.).x; }
void main(){ int m=int(vT.a+.5); vec3 a=vT.rgb, N=normalize(vN); vec2 u=vU; float d=distance(vW,cameraPosition), far=smoothstep(14.,60.,d), ao=1.; if(!gl_FrontFacing&&m!=9&&m!=10) N=-N;
  float big=noise(u*.7+3.), fine=noise(u*9.); bool side=abs(N.y)<.6;
  if(m>=1&&m<=5){ if(side){ ao=.72+.28*smoothstep(0.,.5,u.y); a*=1.-.22*smoothstep(.62,.95,noise(vec2(u.x*2.6,u.y*.35+9.)))*smoothstep(-.1,.8,u.y); a=mix(a*vec3(.74,.68,.6),a,smoothstep(0.,.35,u.y+.2*big)); } a*=.9+.2*big; a*=mix(.94+.12*fine,1.,far); }
  if(m==2&&side){ vec2 q=u/vec2(.4,.2); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float j=max(smoothstep(.47,.5,f.x),smoothstep(.44,.5,f.y)); a*=mix(1.,.72,j*(1.-far))*(.92+.16*cell(floor(q)).x); }
  if(m==5&&side){ vec2 q=u/vec2(.26,.075); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float j=max(smoothstep(.45,.5,f.x),smoothstep(.38,.5,f.y)), r=cell(floor(q)).x; a=mix(a*(.62+.8*r),a*1.05,far); a=mix(a,vec3(.42,.36,.29),j*.75*(1.-far)); }
  if(m==4&&side){ vec2 q=u/vec2(.42,.17); float row=floor(q.y); q.x=q.x*(.7+.7*cell(vec2(row,3.)).x)+cell(vec2(row,1.)).x*5.; vec2 f=abs(fract(q)-.5); float j=max(smoothstep(.45,.5,f.x),smoothstep(.4,.5,f.y)), r=cell(floor(q)).x; a=mix(a*(.68+.62*r),a,far); a=mix(a,a*.55,j*(1.-far)); }
  if(m==3&&side){ float e,r; joint(u/vec2(.34,.27),.82,e,r); a=mix(a*(.55+.85*r)*mix(vec3(1.06,1.,.92),vec3(.93,1.,1.08),cell(vec2(r,2.)).x),a,far*.7); a=mix(vec3(.38,.34,.3),a,mix(smoothstep(.03,.1,e),1.,far)); }
  if(m==6){ float w=sin(fract(u.x/.2)*3.14159); a*=(.5+.6*w)*(.78+.44*cell(vec2(floor(u.x/.2),floor(u.y/.33))).x); a*=mix(1.,smoothstep(0.,.14,fract(u.y/.33)),.45*(1.-far)); }
  if(m==7){ a*=.8+.3*sin(u.x*82.)*(1.-far); a=mix(a,vec3(.2,.08,.035),.5*smoothstep(.6,.85,noise(u*vec2(1.4,.5)))); }
  if(m==8){ if(vT.r<=.1){ if(grain()>.78) discard; a*=.8+.4*big; } else { vec2 q=fract(u*9.*mat2(.707,.707,-.707,.707)); float l=min(min(q.x,1.-q.x),min(q.y,1.-q.y)); if(d<26.?l>mix(.09,.3,smoothstep(5.,26.,d)):grain()>.3) discard; } }
  if(m==9){ vec2 q=u*2.-1.; float t=u.y, w=.95*sqrt(max(t*(1.-t)*2.2,0.))*(1.-.25*t); if(abs(q.x)>w) discard; a*=(.72+.5*t)*(1.-.22*smoothstep(.1,0.,abs(q.x))); }
  if(m==10) a*=.75+.45*u.y;
  if(m==11) a*=.72+.5*mix(noise(vec2(u.x*1.3,u.y*46.)),.5,far);
  if(m==13) a*=.62+.6*smoothstep(.1,.5,abs(fract(u.y*7.+.25*noise(u*5.))-.5));
  vec3 c=lit(a,N,vW,ao); if(m==9||m==10){ float th=max(dot(-N,uSunDir),0.); c+=a*vec3(1.1,1.25,.35)*uSunCol*th*.16; }
  if(m==12){ if(mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<1.) discard; c=mix(c,uSkyCol*.55,.35); }
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`,ig=Hu+`attribute vec4 tone; attribute vec2 at; varying vec3 vW; varying vec3 vN; varying vec4 vT; varying vec2 vU; void main(){ vW=position; vN=normal; vT=vec4(tone.rgb*tone.rgb,tone.a*255.); vU=at; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,ag=new q({side:2,colorWrite:!1,vertexShader:`attribute vec4 tone; attribute vec2 at; varying float vM; varying vec2 vU; void main(){ vM=tone.a*255.; vU=at; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; varying float vM; varying vec2 vU; void main(){ int m=int(vM+.5); if(m==8||m==12) discard; if(m==9){ float t=vU.y; if(abs(vU.x*2.-1.)>.95*sqrt(max(t*(1.-t)*2.2,0.))*(1.-.25*t)) discard; } }`}),og=class{P=[];N=[];T=[];A=[];tri(e,t,n,r,i,a=[0,0],o=[0,0],s=[0,0],c){if(!c){let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=n[0]-e[0],s=n[1]-e[1],l=n[2]-e[2];c=[i*l-a*s,a*o-r*l,r*s-i*o]}let l=Math.hypot(...c)||1;this.P.push(...e,...t,...n),this.A.push(...a,...o,...s);for(let e=0;e<3;e++)this.N.push(c[0]/l*127,c[1]/l*127,c[2]/l*127,0),this.T.push(...r.map(e=>Math.min(255,Math.sqrt(e)*255)),i)}quad(e,t,n,r,i,a=0,o=[[0,0],[1,0],[1,1],[0,1]],s){this.tri(e,t,n,i,a,o[0],o[1],o[2],s),this.tri(e,n,r,i,a,o[0],o[2],o[3],s)}bar(e,t,n,r,i,a=0,o=!0){let s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=Math.hypot(...s)||1e-6,l=s.map(e=>e/c),u=Math.abs(l[1])>.95?[1,0,0]:[l[2],0,-l[0]],d=Math.hypot(...u);u=u.map(e=>e/d);let f=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],p=(e,t,i)=>[e[0]+(u[0]*t*n+f[0]*i*r)/2,e[1]+(u[1]*t*n+f[1]*i*r)/2,e[2]+(u[2]*t*n+f[2]*i*r)/2],m=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let o=0;o<4;o++){let[s,l]=m[o],[d,h]=m[(o+1)%4],g=o%2?r:n,_=(s+d)/2,v=(l+h)/2;this.quad(p(e,s,l),p(e,d,h),p(t,d,h),p(t,s,l),i,a,[[0,0],[0,g],[c,g],[c,0]],[_*u[0]+v*f[0],_*u[1]+v*f[1],_*u[2]+v*f[2]])}if(o)for(let n of[e,t])this.quad(p(n,-1,-1),p(n,1,-1),p(n,1,1),p(n,-1,1),i,a)}turn(e,t,n,r,i,a=0,o=12){for(let s=0;s<o;s++){let c=s/o*6.2832,l=(s+1)/o*6.2832,u=(c+l)/2;for(let d=0;d+1<r.length;d++){let[f,p]=r[d],[m,h]=r[d+1];this.quad([e+Math.cos(c)*f,t+p,n+Math.sin(c)*f],[e+Math.cos(l)*f,t+p,n+Math.sin(l)*f],[e+Math.cos(l)*m,t+h,n+Math.sin(l)*m],[e+Math.cos(c)*m,t+h,n+Math.sin(c)*m],i,a,[[s/o,p],[(s+1)/o,p],[(s+1)/o,h],[s/o,h]],[Math.cos(u)*(h-p),f-m+1e-5,Math.sin(u)*(h-p)])}}}},sg=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},cg=[.036,.062,.018],lg=[.05,.08,.03],ug=[.17,.115,.06],dg=[.11,.08,.055],fg=2.39996;function pg(e,t,n,r,i,a){for(let o=0;o<t;o++){let[t,o]=a(),s=i()*6.28,c=[o[0]*.8+Math.cos(s)*.6,o[1]*.8+.1+i()*.45,o[2]*.8+Math.sin(s)*.6],l=Math.hypot(...c),u=n*(.7+i()*.6),d=c.map(e=>e/l*u),f=i()*6.28,p=[Math.cos(f),i()-.5,Math.sin(f)],m=[p[1]*d[2]-p[2]*d[1],p[2]*d[0]-p[0]*d[2],p[0]*d[1]-p[1]*d[0]],h=(Math.hypot(...m)||1)/(u*.3),g=.65+i()*.7,_=[r[0]*g*(.85+i()*.4),r[1]*g,r[2]*g],v=(e,n)=>[t[0]+d[0]*n+m[0]/h*e,t[1]+d[1]*n+m[1]/h*e,t[2]+d[2]*n+m[2]/h*e];e.quad(v(-1,0),v(1,0),v(1,1),v(-1,1),_,9,void 0,[o[0]*.7,o[1]*.7+.5,o[2]*.7])}}function mg(e,t,n,r,i,a,o,s,c,l){pg(e,o,s,c,l,()=>{let e=l()*6.283,o=l()*1.8-.8,s=Math.sqrt(Math.max(1-o*o,0)),c=.72+l()*.28;return[[t+Math.cos(e)*s*i*c,n+o*a*c,r+Math.sin(e)*s*i*c],[Math.cos(e)*s,o,Math.sin(e)*s]]})}function hg(e,t,n,r,i,a,o,s,c=3){let l=t,u=r,d=a,f=[-Math.sin(n),0,Math.cos(n)],p=i/c,m=(e,t)=>[e[0]+f[0]*t,e[1],e[2]+f[2]*t];for(let t=0;t<c;t++){let r=[l[0]+Math.cos(n)*Math.cos(u)*p,l[1]+Math.sin(u)*p,l[2]+Math.sin(n)*Math.cos(u)*p],i=t===c-1?.004:a*(1-((t+1)/c)**2*.8);e.quad(m(l,-d/2),m(l,d/2),m(r,i/2),m(r,-i/2),o,10,[[0,t/c],[1,t/c],[1,(t+1)/c],[0,(t+1)/c]],[-Math.cos(n)*Math.sin(u)*.6,.8,-Math.sin(n)*Math.sin(u)*.6]),l=r,d=i,u-=s/c}}function gg(e,t,n,r,i,a,o,s,c){let l=i/13,u=t,d=r;for(let t=0;t<13;t++){let r=[u[0]+Math.cos(n)*Math.cos(d)*l,u[1]+Math.sin(d)*l,u[2]+Math.sin(n)*Math.cos(d)*l],i=t/13;if(e.bar(u,r,.035*(1.2-i),.03,[o[0]*1.5,o[1]*1.15,o[2]],10,!1),t>0){let t=a*Math.sin(Math.min(1,i*1.5+.25)*1.5708)*(1.15-i*.7);for(let i of[-1,1])for(let a of[0,.5])hg(e,[u[0]+(r[0]-u[0])*a,u[1]+(r[1]-u[1])*a,u[2]+(r[2]-u[2])*a],n+i*.85,d*.6+.25-c,t,.045,o,.5+c,2)}u=r,d-=s/13}}function _g(e,t,n,r,i,a,o,s,c){let l=Math.max(3,Math.round(i/1.2)),u=(c()-.5)*.06*i,d=(c()-.5)*.06*i,f=(e,s)=>{let c=(a+(o-a)*e)*(e===0?1.25:1),l=s/10*6.2832;return[t+u*e*e+Math.cos(l)*c,n-.2+(i+.2)*e,r+d*e*e+Math.sin(l)*c]};for(let t=0;t<l;t++)for(let n=0;n<10;n++){let r=t/l,a=(t+1)/l,o=(n+.5)/10*6.2832;e.quad(f(r,n),f(r,n+1),f(a,n+1),f(a,n),s,13,[[n/10,r*i],[(n+1)/10,r*i],[(n+1)/10,a*i],[n/10,a*i]],[Math.cos(o),.05,Math.sin(o)])}return[t+u,n+i,r+d]}var vg=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function yg(e,t,n,r,i,a,o){if(t===`fan`){let t=_g(e,n,r,i,Math.max(.5,a-.7),.2,.13,dg,o);if(a>5)for(let n=0;n<40;n++)hg(e,[t[0],t[1]-.1-o()*.9,t[2]],o()*6.28,-1.05-o()*.35,.8+o()*.3,.16,ug,.3,2);for(let n=0;n<38;n++){let r=n*fg,i=1.35-n/38*1.95,a=.75+o()*.25,s=[t[0]+Math.cos(r)*Math.cos(i)*a,t[1]+Math.sin(i)*a,t[2]+Math.sin(r)*Math.cos(i)*a],c=vg(lg,.8+o()*.45);e.bar(t,s,.03,.02,[.16,.2,.06],10,!1);for(let t=-6;t<=6;t++)hg(e,s,r+t/6*1.5,i*.75+.1,.72*(1-Math.abs(t)*.035),.085,c,.55+o()*.5,2)}}else if(t===`date`||t===`queen`){let s=t===`queen`,c=Math.min(1,.55+a/16),l=s?20:46,u=_g(e,n,r,i,Math.max(.6,a-(s?1.3:1.5*c)),s?.16:.26,s?.11:.2,s?[.3,.27,.23]:dg,o);for(let t=0;t<l;t++)gg(e,u,t*fg+o()*.2,1.35-t/l*(s?1.2:1.75),(s?2.7:2.9)*c*(.85+o()*.25),s?.6:.42*c,vg(s?[.045,.085,.025]:[.065,.09,.045],.75+o()*.45),s?1.9:1.15,s?.55:0)}else if(t===`yucca`){let t=a>3.5?6:a>2.2?4:2;for(let s=0;s<t;s++){let c=s/t*6.28+o(),l=a*(.5+.35*o()),u=[n+Math.cos(c)*l*.28,r+l,i+Math.sin(c)*l*.28],d=[n+Math.cos(c)*l*.1,r+l*.5,i+Math.sin(c)*l*.1];e.bar([n,r-.2,i],d,.16,.16,dg,13,!1),e.bar(d,u,.12,.12,dg,13,!1);for(let t=0;t<78;t++){let n=1.45-t/78*2.5;hg(e,[u[0],u[1]+.15,u[2]],t*fg,n,.62+o()*.25,.055,n<-.6?ug:vg([.05,.082,.03],.75+o()*.5),.35,2)}}}else if(t===`agave`)for(let t=0;t<46;t++)hg(e,[n,r,i],t*fg,1.4-t/46*1.05,a*(.75+o()*.3),.14,[.075,.11,.07],.35);else if(t===`strelitzia`)for(let t=0;t<4;t++){let t=n+(o()-.5)*.9,s=i+(o()-.5)*.9,c=a*(.45+o()*.2);e.bar([t,r-.1,s],[t,r+c,s],.13,.13,dg,13);for(let n=0;n<9;n++)hg(e,[t,r+c*.9,s],n*2.4,1.35-n*.12,a*.5,.42,[.045,.095,.025],1.3,4)}else if(t===`cactus`)for(let t=0;t<7;t++){let o=t*2.4,s=t?.35:0,c=a*(1-.08*t);e.turn(n+Math.cos(o)*s,r,i+Math.sin(o)*s,[[.07,0],[.095,c*.4],[.09,c*.92],[.02,c]],[.034,.058,.03],0,7)}else if(t===`conifer`)e.turn(n,r,i,[[.5,.1],[.85,a*.35],[.6,a*.72],[.1,a*.93]],[.008,.015,.006],0,10),pg(e,6e3,.14,[.02,.038,.013],o,()=>{let e=o()**1.2,t=o()*6.28,s=1.12*Math.sqrt(Math.max(0,1-((e-.4)/.62)**2))*(.82+o()*.22);return[[n+Math.cos(t)*s,r+e*a,i+Math.sin(t)*s],[Math.cos(t),.5,Math.sin(t)]]});else if(t===`topiary`){let t=Math.min(.65,a*.36);e.bar([n,r-.1,i],[n,r+a-t,i],.1,.1,dg,13),e.turn(n,r+a-2*t,i,[[0,.15],[t*.8,t*.7],[t*.8,t*1.3],[0,t*1.85]],[.015,.028,.01],0,10),mg(e,n,r+a-t,i,t,t,1500,.1,[.036,.06,.018],o)}else if(t===`flowers`)mg(e,n,r+a*.5,i,.85,a*.52,1500,.13,cg,o),mg(e,n,r+a*.55,i,.92,a*.55,620,.1,[.62,.1,.24],o);else return!1;return!0}function bg(e,t,n,r,i,a,o,s,c){let l=t===`cycad`?1.25:Math.min(1.25,Math.max(.6,a/.85)),u=.2*l,d=.34*l;if(e.turn(n,r,i,[[u*.62,0],[u*.95,d*.85],[u*1.12,d*.85],[u*1.12,d],[u*.9,d]],o,0,14),e.turn(n,r+d-.04,i,[[u*.95,0],[0,.01]],[.05,.03,.02]),t===`cycad`){e.turn(n,r+d,i,[[.12,0],[.13,.22],[.05,.3]],dg,13,8);for(let t=0;t<26;t++)gg(e,[n,r+d+.25,i],t*2.4,.25+t/26*.95,.75+c()*.15,.13,[.026,.05,.016],1.1,.1);return}if(s.includes(`olive`)){e.bar([n,r+d,i],[n,r+.95,i],.04,.04,dg,13),mg(e,n,r+Math.max(a,1.2)-.1,i,.36,.4,420,.09,[.13,.16,.09],c);return}let f=Math.max(.16,a-d),p=s.includes(`red`),m=p||c()<.3;if(c()<.3)for(let t=0;t<34;t++)hg(e,[n,r+d,i],c()*6.28,.5+c()*.9,f*(1+c()*.4),.03,cg,1.4);else mg(e,n,r+d+f*.45,i,Math.max(.16,u*1.15),f*.6,190,.085,cg,c);m&&mg(e,n,r+d+f*.6,i,u*1.2,f*.6,34,.06,p?[.5,.02,.02]:[.55,.06,.16],c)}function xg(e,t,n,r,i,a){let o=Math.hypot(n[0]-t[0],n[2]-t[2]);if(o<.1)return;let s=(e,r)=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e+r,t[2]+(n[2]-t[2])*e],c=Math.max(1,Math.round(o/2));if(i===`mesh`||i===`net`){for(let t=0;t<=c;t++)e.bar(s(t/c,0),s(t/c,r),.05,.05,Q.grey,0,!1);e.quad(s(0,0),s(1,0),s(1,r),s(0,r),a,8,[[0,0],[o,0],[o,r],[0,r]]);return}if(i===`bal`){let t=Math.max(2,Math.round(o/.19)),n=r-.2;e.bar(s(0,.05),s(1,.05),.2,.1,a),e.bar(s(0,r-.05),s(1,r-.05),.2,.1,a);for(let r=0;r<=t;r++){let i=s(r/t,.1);e.turn(i[0],i[1],i[2],[[.035,0],[.065,n*.3],[.03,n*.62],[.045,n]],a,0,6)}return}if(i===`slat`){let t=Math.max(2,Math.round(r/.15));for(let t=0;t<=c;t++)e.bar(s(t/c,0),s(t/c,r),.08,.08,a,11,!1);for(let n=0;n<t;n++)e.bar(s(0,(n+.5)/t*r),s(1,(n+.5)/t*r),.035,r/t*.8,a,11);return}if(i===`rods`){for(let t=0;t<=c;t++)e.bar(s(t/c,0),s(t/c,r),.05,.05,a,0,!1);for(let t of[.34,.66,1])e.bar(s(0,r*t),s(1,r*t),.045,.045,a,0,!1);return}if(i===`tube`){for(let t=0;t<=c;t++)e.bar(s(t/c,0),s(t/c,r),.3,.3,Q.peach,1);for(let t of[.3,.75])e.bar(s(0,r*t),s(1,r*t),.07,.07,a,0,!1);return}let l=Math.max(2,Math.round(o/.125)),u=i===`spear`?.14:0;for(let t=0;t<=c;t++)e.bar(s(t/c,0),s(t/c,r+.04),.05,.05,a,0);e.bar(s(0,r-u),s(1,r-u),.045,.035,a,0,!1),e.bar(s(0,.1),s(1,.1),.04,.03,a,0,!1);for(let t=1;t<l;t++)e.bar(s(t/l,.1),s(t/l,r-.02),.016,.016,a,0,!1),u&&e.bar(s(t/l,r-.04),s(t/l,r+.05),.03,.01,a,0,!1)}async function Sg(e){let t;try{let n=await c(`/city/yards.json?v=`+e.city.version,{priority:`low`});if(!n.ok)return;t=await n.json()}catch{return}let n=new Map,r=(t,n)=>e.city.height(t,-n),i=[],a=(e,t)=>{let r=Math.floor(e/120)+`,`+Math.floor(t/120),i=n.get(r);return i||n.set(r,i=new og),i};function o(e,t,n,i,a,o,s,c,l,u,d,f){let p=r(...t),m=r(...n),h=.1,g=(e,t,n)=>[e[0]+s[1]*n,t,-(e[1]-s[0]*n)];for(let r of[-.1,h])e.quad(g(t,p-.5,r),g(n,m-.5,r),g(n,m+i,r),g(t,p+i,r),u,d,[[a,-.5],[o,-.5],[o,i],[a,i]],[s[1]*Math.sign(r),0,s[0]*Math.sign(r)]);for(let[r,a,o,f]of[[t,p,c,-1],[n,m,l,1]])o&&e.quad(g(r,a-.5,-.1),g(r,a-.5,h),g(r,a+i,h),g(r,a+i,-.1),u,d,[[0,-.5],[.2,-.5],[.2,i],[0,i]],[s[0]*f,0,-s[1]*f]);e.bar([t[0],p+i+.02,-t[1]],[n[0],m+i+.02,-n[1]],f?.3:.25,f?.07:.05,f?Q.terracotta:vg(u,1.06),+(d===3||d===4))}function s(e,t,n,i,a,o){let s=r(...t),c=r(...n),l=.5,u=[.02,.035,.012],d=sg(Math.round(t[0]*91+t[1]*37));for(let r of[-.36,.36])e.quad([t[0]+o[1]*r,s,-(t[1]-o[0]*r)],[n[0]+o[1]*r,c,-(n[1]-o[0]*r)],[n[0]+o[1]*r,c+i-.15,-(n[1]-o[0]*r)],[t[0]+o[1]*r,s+i-.15,-(t[1]-o[0]*r)],u,0);e.bar([t[0],s+i-.2,-t[1]],[n[0],c+i-.2,-n[1]],2*l-.3,.1,u),pg(e,Math.round(a*(2*i+1)*85),.13,cg,d,()=>{let e=d(),r=d()*(2*i+1),a=r<2*i,u=r<i?-.5:a?l:(d()*2-1)*l,f=u*(.86+d()*.18);return[[t[0]+(n[0]-t[0])*e+o[1]*f,s+(c-s)*e+(a?r%i:i)-d()*.08,-(t[1]+(n[1]-t[1])*e-o[0]*f)],a?[o[1]*Math.sign(u),.1,o[0]*Math.sign(u)]:[0,1,0]]})}function l(e,t,n,i,o,s){let c=Math.hypot(t[0]-e[0],t[1]-e[1]);if(c<.8)return;let l=Number(i.find(e=>e.startsWith(`d=`))?.slice(2)??3),u=o.includes(`lean`),d=[(t[0]-e[0])/c,(t[1]-e[1])/c],f=[d[1]*s,-d[0]*s],p=a((e[0]+t[0])/2,(e[1]+t[1])/2),m=Math.max(r(...e),r(...t),r((e[0]+t[0])/2,(e[1]+t[1])/2)),h=sg(Math.round(e[0]*77+e[1]*13)),g=(t,n,r)=>[e[0]+d[0]*t+f[0]*n,m+r,-(e[1]+d[1]*t+f[1]*n)],_=(e,t)=>{let n=g(e,t,0);return r(n[0],-n[2])-m-.2},v=o.find(e=>Q[e])??`brown`,y=o.includes(`sheet`),b=o.includes(`tile`),x=y||o.includes(`flat`),S=o.includes(`vine`),C=S||o.includes(`bare`),w=x?v===`white`?Q.white:v===`dark`?Q.dark:Q.brown:b&&v===`red`?Q.dark:Q[v],T=x?0:11,E=Math.max(1,Math.round(c/2.9)),D=x?.08:.15,O=b||y?Math.min(.9,l*.2):0,k=.35,A=O*k/l;for(let e=0;e<=E;e++){let t=e/E*c;if(p.bar(g(t,0,_(t,0)),g(t,0,n-.1),D,D,w,T,!1),u||p.bar(g(t,l,_(t,l)),g(t,l,n-.1+O),D,D,w,T,!1),p.bar(g(t,-.25,n-.02-A),g(t,l,n-.02+O),D*.7,.14,w,T),!x)for(let r of[-1,1])(e>0||r>0)&&(e<E||r<0)&&p.bar(g(t,0,n-.65),g(t+r*.5,0,n-.15),.07,.07,w,T,!1)}p.bar(g(-.2,0,n-.14),g(c+.2,0,n-.14),D*.8,.16,w,T),p.bar(g(-.2,l,n-.14+O),g(c+.2,l,n-.14+O),D*.8,.16,w,T);let j=(e,t,r,i=1)=>p.quad(g(-.35,-.35,n+e-A),g(c+k,-.35,n+e-A),g(c+k,l,n+e+O),g(-.35,l,n+e+O),t,r,[[0,0],[c+2*k,0],[c+2*k,l+k],[0,l+k]],[-f[0]*O*i/l,i,f[1]*O*i/l]);if(C)for(let e=0;e<=c+.01;e+=.45)p.bar(g(e,-.35,n+.1),g(e,l+.1,n+.1),.05,.1,w,T);else if(b){j(.07,w,11),j(.16,Q.terracotta,6);for(let e=-.24999999999999997;e<c+k;e+=.2)p.bar(g(e,-.35-.05,n+.11-A),g(e,-.24999999999999997,n+.12-A),.15,.1,Q.terracotta)}else if(y)j(.12,v===`white`?Q.grey:v===`dark`?[.12,.12,.12]:Q[v],7);else{let e=v===`dark`?Q.dark:Q.white;j(.07,e,0),j(.16,e,0),p.bar(g(-.35,-.35,n+.1),g(c+k,-.35,n+.1),.05,.22,e)}if(S||i.includes(`+vine`)){pg(p,Math.min(5e3,Math.round(c*l*95)),.17,[.05,.095,.022],h,()=>{let e=h()*c,t=h()*l,r=h()<.2;return[g(e,r?-.35:t,n+t/l*O+(r?.05-h()*.55:.1+h()*.2)),[0,+!r,0]]});for(let e of[.1,c-.1]){let t=g(e,.12,-.1);for(let r=1;r<7;r++){let i=g(e+(h()-.5)*.14,.1+(h()-.5)*.08,n*r/6);p.bar(t,i,.06,.06,dg,13,!1),t=i}}}if(i.includes(`+barevine`))for(let e=0;e<9;e++){let e=g(h()*c,h()*l*.5,n+.2+O*.3);for(let t=0;t<6;t++){let n=(h()-.4)*.8,r=[e[0]+d[0]*n,e[1]+(h()-.45)*.16,e[2]-d[1]*n];p.bar(e,r,.05-t*.006,.05,dg,13,!1),e=r}}}for(let[e,n,i,c,u]of t.line){let t=c.find(e=>e[0]===`+`&&e.includes(`:`))?.slice(1).split(`:`),d=c.filter(e=>e[0]!==`+`&&!e.includes(`=`)),f=d.find(e=>Q[e])??(e===`wall`?`cream`:`black`),p=Q[f],m=0;if(e===`pergola`)l(i[0],i[i.length-1],n,c,d,u);else{for(let c=0;c+1<i.length;c++){let l=i[c],u=i[c+1],h=Math.hypot(u[0]-l[0],u[1]-l[1]);if(h<.05)continue;let g=Math.max(1,Math.ceil(h/1.5)),_=[(u[0]-l[0])/h,(u[1]-l[1])/h];for(let i=0;i<g;i++){let c=[l[0]+(u[0]-l[0])*(i/g),l[1]+(u[1]-l[1])*(i/g)],v=[l[0]+(u[0]-l[0])*((i+1)/g),l[1]+(u[1]-l[1])*((i+1)/g)],y=a(...c),b=m+i/g*h,x=m+(i+1)/g*h,S=(e,t)=>[e[0],r(...e)+t,-e[1]];e===`wall`?(o(y,c,v,n,b,x,_,i===0,i===g-1,p,ng[f]??1,d.includes(`red`)),t&&xg(y,S(c,n+.04),S(v,n+.04),Number(t[2]??.8),t[0],Q[t[1]]??Q.black)):e===`hedge`?s(y,c,v,n,h/g,_):e===`guard`?(y.bar(S(c,.55),S(v,.55),.05,.3,Q.grey,0,!1),y.bar(S(c,.55),S(v,.55),.1,.07,[.27,.29,.3],0,!1),y.bar(S(c,-.2),S(c,.65),.12,.08,Q.grey)):e===`slat`&&f===`rust`?y.quad(S(c,0),S(v,0),S(v,n),S(c,n),p,7,[[b,0],[x,0],[x,n],[b,n]]):xg(y,S(c,0),S(v,0),n,e===`slat`||e===`gate`&&(f===`wood`||f===`brown`)?`slat`:e===`net`?`net`:e===`gate`&&f===`black`?`spear`:`bars`,p)}m+=h}if(e===`gate`)for(let e of[i[0],i[i.length-1]])a(...e).bar([e[0],r(...e)-.3,-e[1]],[e[0],r(...e)+n*.95,-e[1]],.28,.28,f===`white`?p:Q.cream,1)}}function u(e,t,n,r,a,o,s,c=0){let l=document.createElement(`canvas`);l.width=256,l.height=Math.round(256*n/t);let u=l.getContext(`2d`),d=n/t>3?[...e]:e.split(`|`);u.fillStyle=r,u.fillRect(0,0,256,l.height),u.strokeStyle=a,u.lineWidth=5,u.strokeRect(5,5,246,l.height-10),u.fillStyle=a,u.textAlign=`center`,u.textBaseline=`middle`,d.forEach((e,t)=>{let n=Math.min(l.height/(d.length+.6),204.8);do u.font=`bold ${Math.round(n*=.94)}px Arial`;while(u.measureText(e).width>220.16);u.fillText(e,128,l.height*(t+.62)/(d.length+.24))});let f=new aa(l);f.colorSpace=Xe,f.anisotropy=4;let p=new q({side:2,uniforms:{...Z,uT:{value:f}},vertexShader:Hu+`varying vec2 vU; varying vec3 vW; varying vec3 vN; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Vu+`uniform sampler2D uT; varying vec2 vU; varying vec3 vW; varying vec3 vN; void main(){ float s=gl_FrontFacing?1.:-1.; vec3 t=texture2D(uT,vec2(s>0.?vU.x:1.-vU.x,vU.y)).rgb; gl_FragColor=vec4(fog(lit(t*.85,normalize(vN)*s,vW,1.),vW,cameraPosition),1.); }`}),m=new K(new ma(t,n),p);m.rotation.order=`YXZ`,m.rotation.y=Math.PI-s,m.rotation.x=c,m.position.set(...o),m.renderOrder=8,i.push(m)}for(let[e,n,i,o,s,c]of t.spot){let t=e=>c.find(t=>t.startsWith(e+`=`))?.slice(e.length+1),l=a(n,i),d=-i,f=r(n,i)+Number(t(`up`)??0),p=sg(Math.round(n*131+i*17)),m=(s-90)*Math.PI/180,h=Q[c.find(e=>Q[e])??``]??Q.terracotta,g=(e,t,r)=>[n+Math.cos(m)*e-Math.sin(m)*r,f+t,d+Math.sin(m)*e+Math.cos(m)*r],_=(e,t,n,r,i,a=0,o=!0)=>l.bar(g(...e),g(...t),n,r,i,a,o);if(!yg(l,e,n,f,d,o,p)){if(e===`pot`||e===`cycad`)bg(l,e,n,f,d,o,c.includes(`red`)?Q.terracotta:h,c,p);else if(e===`jar`)l.turn(n,f,d,[[.16*o,0],[.34*o,o*.28],[.4*o,o*.55],[.3*o,o*.82],[.17*o,o*.92],[.21*o,o],[.15*o,o]],h,0,18);else if(e===`bollard`)l.turn(n,f,d,[[.075,-.1],[.075,o*.8],[.06,o*.84],[.085,o*.92],[.02,o]],Q.black,0,10),l.turn(n,f,d,[[.08,o*.6],[.08,o*.7]],Q.yellow,0,10);else if(e===`charity`)_([0,-.05,0],[0,o,0],.75,.75,h);else if(e===`wheelie`||e===`dustbin`){let t=e===`wheelie`?.56:.4;_([0,.08,0],[0,o*.92,0],t,t,h),_([-t/2,o*.96,0],[t/2,o*.94,0],t*1.08,.06,h)}else if(e===`cone`)_([0,.02,-.17],[0,.02,.17],.34,.04,Q.red),l.turn(n,f,d,[[.14,.03],[.095,o*.4]],Q.red),l.turn(n,f,d,[[.095,o*.4],[.065,o*.68]],Q.white),l.turn(n,f,d,[[.065,o*.68],[.025,o]],Q.red);else if(e===`globe`)_([0,-.1,0],[0,o-.2,0],.05,.05,Q.black),l.turn(n,f+o-.22,d,[[.05,0],[.12,.06],[.14,.14],[.1,.24],[0,.28]],[.8,.79,.74],0,12);else if(e===`mirror`){_([0,-.1,0],[0,o,0],.06,.06,Q.grey),_([.02,o-.4,0],[.1,o-.4,0],.1,.1,Q.grey);for(let e=0;e<20;e++){let t=e/20*6.2832,n=(e+1)/20*6.2832,r=(e,t,n)=>g(n,o-.4+Math.sin(t)*e,Math.cos(t)*e);l.tri(g(.17,o-.4,0),r(.36,t,.11),r(.36,n,.11),[.3,.38,.46],0),l.quad(r(.36,t,.12),r(.36,n,.12),r(.41,n,.12),r(.41,t,.12),Q.red)}}else if(e===`mailbox`)_([0,-.1,0],[0,o-.3,0],.06,.06,Q.grey),_([0,o-.4,0],[0,o,0],.3,.3,Q.grey);else if(e===`flag`)_([0,-.1,0],[0,o,0],.035,.035,Q.grey),l.quad(g(0,o*.22,.02),g(0,o*.3,.55),g(0,o*.94,.5),g(0,o,.02),[.6,.6,.6]);else if(e===`set`){let e=c.includes(`wood`),t=e?Q.wood:Q.white;if(e){_([0,.73,-.55],[0,.73,.55],.75,.04,t,11);for(let e of[-.3,.3])for(let n of[-.48,.48])_([e,0,n],[e,.72,n],.06,.06,t,11,!1)}else l.turn(n,f,d,[[.2,0],[.04,.06],[.04,.7],[.42,.71],[.42,.74],[0,.75]],t,0,14);for(let e=0;e<4;e++){let r=e*1.5708+.4,i=Math.cos(r),a=Math.sin(r),o=(e,t,r)=>[n+i*(.8+e)-a*r,f+t,d+a*(.8+e)+i*r];l.bar(o(-.2,.44,0),o(.2,.44,0),.42,.03,t),l.bar(o(.2,.46,0),o(.27,.86,0),.4,.03,t);for(let e of[-.17,.17])for(let n of[-.17,.17])l.bar(o(e,0,n),o(e,.44,n),.03,.03,t,0,!1)}}else if(e===`gazebo`){let e=1.7,t=2.2,n=[[-2.2,-2.2],[t,-2.2],[t,t],[-2.2,t]];for(let t of[-1,1])for(let n of[-1,1])_([t*e,-.3,n*e],[t*e,2.3,n*e],.18,.18,Q.brown,11);for(let t of[-1,1])_([t*e,2.25,-1.7],[t*e,2.25,e],.14,.18,Q.brown,11),_([-1.7,2.25,t*e],[e,2.25,t*e],.14,.18,Q.brown,11);for(let e=0;e<4;e++){let[r,i]=n[e],[a,s]=n[(e+1)%4];l.tri(g(a,2.2,s),g(r,2.2,i),g(0,o,0),Q.terracotta,6,[0,0],[2*t,0],[t,t]),l.tri(g(r,2.15,i),g(a,2.15,s),g(0,o-.06,0),Q.brown,11,[0,0],[2*t,0],[t,t])}}else if(e===`shelter`){let e=1.5,t=.7,n=c.includes(`green`)?Q.green:c.includes(`blue`)?[.04,.2,.24]:Q.grey,r=[.6,.63,.62],i=(e,t,n,r,i,a,o,s)=>l.quad(g(e,i,t),g(n,i,r),g(n,a,r),g(e,a,t),o,s,[[0,0],[2,0],[2,1],[0,1]]);for(let r of[-1.5,e])for(let e of[-.7,t])_([e,-.1,r],[e,2.05,r],.06,.06,n);for(let r of[.12,.95,2]){_([-.7,r,-1.5],[-.7,r,e],.05,.06,n);for(let i of[-1.5,e])_([-.7,r,i],[t,r,i],.05,.06,n)}for(let[n,r,a,o]of[[-.7,-1.5,-.7,e],[-.7,-1.5,t,-1.5],[-.7,e,t,e]])i(n,r,a,o,.12,.95,Q.grey,7),i(n,r,a,o,.95,2,[.55,.6,.6],12);let a=e=>{let t=e/7*Math.PI;return[-Math.cos(t)*.95,2.05+Math.sin(t)*.42]};for(let e=0;e<7;e++){let[t,n]=a(e),[i,o]=a(e+1);l.quad(g(t,n,-1.7),g(t,n,1.7),g(i,o,1.7),g(i,o,-1.7),r);for(let e of[-1.7,1.7])l.tri(g(t,n,e),g(i,o,e),g(0,2.05,e),r,0)}_([-.39999999999999997,.45,-1.1],[-.39999999999999997,.45,1.1],.35,.05,n)}else if(e===`aboard`||e===`sign`){let n=t(`t`)??``,r=Math.PI/180*s,[i,a]=c.includes(`black`)?[`#1b1d1c`,`#f2efe4`]:c.includes(`yellow`)?[`#c8201c`,`#ffd83a`]:c.includes(`blue`)?[`#1b6f96`,`#ffffff`]:[`#f1efe8`,`#8e1f1c`];if(e===`aboard`){for(let e of[-.3,.3])_([.2,0,e],[.02,o,e],.04,.04,Q.wood,11),_([-.2,0,e],[0,o,e],.04,.04,Q.wood,11);l.quad(g(-.18,.12,-.28),g(-.18,.12,.28),g(-.02,o,.28),g(-.02,o,-.28),Q.dark),u(n,.58,o-.14,i,a,g(.125,o/2+.05,0),r,-.2)}else if(!n.includes(`|`))_([-.07,0,0],[-.07,o,0],.45,.1,Q.yellow),u(n,.4,o-.25,i,a,g(.06,o/2+.05,0),r);else{for(let e of[-.55,.55])_([0,0,e],[0,o,e],.06,.06,Q.grey);u(n,1.2,1.5,i,a,g(.05,o-.8,0),r)}}}}let d=new q({uniforms:{...Z},side:2,vertexShader:ig,fragmentShader:rg}),f=[];for(let e of n.values()){let t=new G;t.setAttribute(`position`,new Mr(new Float32Array(e.P),3)),t.setAttribute(`normal`,new Mr(new Int8Array(e.N),4,!0)),t.setAttribute(`tone`,new Mr(new Uint8Array(e.T),4,!0)),t.setAttribute(`at`,new Mr(new Float32Array(e.A),2)),t.computeBoundingSphere();let n=new K(t,d);n.renderOrder=8,n.matrixAutoUpdate=!1,n.userData.depth=ag,f.push(n)}if(!f.length)return;e.scene.add(...f,...i),e.casters.push(...f);let p=``;e.onFrame.push(()=>{let t=e.rig.cam.position,n=``;for(let e of f){let r=e.geometry.boundingSphere;e.visible=r.center.distanceTo(t)-r.radius<420,n+=+e.visible}for(let e of i)e.visible=e.position.distanceTo(t)<160;n!==p&&(p=n,e.sDirty=!0)})}var Cg=360,wg=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Tg(e){let t=[],n=[],r=[],i=(e,i,a,o,s,c=9)=>{for(let l=0;l<a.length-1;l++)for(let u=0;u<c;u++)for(let[d,f]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let[p,m,h]=a[l+d],g=(u+f)/c*6.2832,_=a[l+1][0]-a[l][0],v=(a[l][1]-a[l+1][1])/(_||1);t.push(e+Math.cos(g)*m,p,i+Math.sin(g)*h);let y=new V(Math.cos(g)/(m+.02),v*8,Math.sin(g)/(h+.02)).normalize();n.push(y.x,y.y,y.z),r.push(o,s)}};for(let[e,t]of[[-1,1],[1,2]])i(e*.09,-.035,[[0,.045,.115],[.05,.05,.12],[.09,.042,.075],[.1,.01,.01]],4,t,8),i(e*.09,0,[[.07,.048,.052],[.28,.058,.062],[.47,.058,.062],[.49,.06,.064],[.75,.08,.085],[.92,.09,.1]],3,t),i(e*.212,0,[[1.455,.01,.01],[1.43,.05,.055],[1.3,.05,.055],[1.15,.043,.047]],2,t+2,8),i(e*.212,0,[[1.16,.042,.046],[1.05,.037,.04],[.92,.03,.032]],5,t+2,8),i(e*.212,-.005,[[.93,.026,.032],[.86,.022,.042],[.8,.016,.034],[.785,.002,.004]],0,t+2,7);return i(0,0,[[.8,.05,.05],[.87,.15,.108],[1,.158,.112]],3,0,12),i(0,0,[[.96,.164,.118],[1.12,.146,.104],[1.3,.178,.116],[1.41,.188,.11],[1.47,.12,.085],[1.5,.056,.056]],2,0,12),i(0,0,[[1.46,.052,.054],[1.56,.047,.05]],0,0),i(0,-.012,[[1.525,.02,.03],[1.55,.05,.068],[1.6,.067,.085],[1.66,.073,.093],[1.72,.07,.09],[1.78,.03,.04]],0,0,12),i(0,.008,[[1.675,.078,.088],[1.72,.08,.098],[1.765,.062,.078],[1.795,.03,.04],[1.802,.002,.002]],1,0,12),i(0,.045,e?[[1.4,.05,.02],[1.5,.08,.035],[1.62,.084,.06],[1.74,.06,.045]]:[[1.57,.045,.03],[1.62,.068,.05],[1.72,.07,.05]],1,0,10),i(.2,-.2,[[1.02,.008,.008],[2.08,.008,.008]],4,5,4),i(.12,-.12,[[1.83,.56,.56],[1.95,.42,.42],[2.03,.2,.2],[2.06,.002,.002]],6,5,10),{P:t,N:n,K:r}}var Eg=Hu+`attribute vec2 part; attribute vec4 at; attribute vec4 top; attribute vec4 low; attribute vec4 act; varying vec3 vW; varying vec3 vN; varying vec3 vL; varying float vP; varying vec3 vT; varying vec4 vB; varying float vS;
void turn(inout vec3 p,inout vec3 n,float y,float a){ float c=cos(a),s=sin(a); p.y-=y; p.yz=vec2(p.y*c-p.z*s,p.z*c+p.y*s); p.y+=y; n.yz=vec2(n.y*c-n.z*s,n.z*c+n.y*s); }
void main(){ vec3 p=position, n=normal; vL=p; vP=part.x; vT=top.rgb; vB=low; vS=act.w; int l=int(part.y+.5); bool walk=act.x>.5&&act.x<1.5, sit=act.x>1.5; float g=act.y, idle=sin(uTime*.9+act.w*40.);
  if(l==1||l==2){ float q=l==1?g:g+3.14159; float hip=walk?.48*sin(q):sit?1.5:0., knee=walk?.12+.75*max(0.,cos(q)):sit?1.5:0.; if(p.y<.48) turn(p,n,.48,-knee); turn(p,n,.9,hip); }
  else if(l==3||l==4){ float q=l==3?g+3.14159:g; float a=walk?.42*sin(q):sit?.62+.1*idle:.05+(fract(act.w*(l==3?7.:13.))>.6?.55+.25*idle:0.); if(l==4&&top.w>.5) a=.75; if(p.y<1.17) turn(p,n,1.16,walk?.35:sit?.9:a*1.4); turn(p,n,1.42,a); }
  if(l==5&&top.w<.5) p*=0.;
  if(walk) p.y+=.022*abs(cos(g)); else if(sit) p.y-=.40; p.x+=.008*idle*step(.9,p.y); p*=act.z; float c=cos(at.w),s=sin(at.w); p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z); vec4 w=vec4(at.xyz+p,1.); vW=w.xyz; vN=n; gl_Position=projectionMatrix*viewMatrix*w; }`,Dg=Vu+`varying vec3 vW; varying vec3 vN; varying vec3 vL; varying float vP; varying vec3 vT; varying vec4 vB; varying float vS; uniform float uWarm;
void main(){ int k=int(vP+.5); float r=fract(vS*17.3); vec3 skin=mix(vec3(.60,.40,.28),vec3(.42,.26,.17),r*r), hair=r<.18?vec3(.42,.41,.40):r<.5?vec3(.045,.032,.025):r<.85?vec3(.10,.06,.04):vec3(.25,.17,.09); vec3 a=k==0?skin:k==1?hair:k==2?vT:k==3?vB.rgb:k==4?vec3(.05,.045,.04):k==5?(uWarm>.5?skin:vT):mix(vec3(.04),vT.bgr*.6,step(.5,fract(vS*5.)));
  vec3 N=normalize(vN); if(k==6&&dot(N,cameraPosition-vW)<0.) N=-N; float px=length(fwidth(vL));
  if(k==0&&vL.y>1.53&&vL.z<-.05&&px<.02){ float ex=abs(abs(vL.x)-.029); a*=1.-.8*smoothstep(.011,.006,length(vec2(ex,(vL.y-1.668)*1.5))); a*=1.-.5*smoothstep(.005,.002,abs(vL.y-1.688-.1*abs(vL.x)))*step(ex,.016); a=mix(a,vec3(.36,.15,.12),.6*smoothstep(.006,.003,abs(vL.y-1.588))*step(abs(vL.x),.023)); a*=1.-.22*smoothstep(.012,.004,abs(vL.x))*smoothstep(.016,.0,abs(vL.y-1.62)); }
  if(k==2||k==3||k==5) a*=.86+.22*noise(vL.xy*vec2(22.,13.)+vS*50.);
  gl_FragColor=vec4(fog(lit(a,N,vW,mix(.62,1.,smoothstep(0.,1.1,vL.y))),vW,cameraPosition),1.); }`,Og=[[.62,.62,.6],[.07,.08,.1],[.1,.16,.3],[.36,.06,.06],[.2,.27,.19],[.45,.4,.31],[.28,.3,.33],[.13,.3,.36],[.5,.3,.12],[.3,.16,.26]],kg=[[.07,.1,.17],[.045,.047,.055],[.12,.16,.24],[.3,.26,.2],[.17,.17,.17]],Ag=class{en;blocked;paved;met=[];touched=[];held=new Map;me=null;now=()=>({hour:12,day:1,rain:0,temp:20,on:!0});count=0;crowd=null;roads=[];seats=new Map;warm={value:0};sets=[];constructor(e,t,n){this.en=e,this.blocked=t,this.paved=n;let r=new q({uniforms:{...Z,uWarm:this.warm},vertexShader:Eg,fragmentShader:Dg,side:2}),i=new q({uniforms:{...Z},vertexShader:Eg,fragmentShader:`void main(){}`,side:2,colorWrite:!1});for(let t of[!1,!0]){let n=Tg(t),a=new fo;a.setAttribute(`position`,new W(n.P,3)),a.setAttribute(`normal`,new W(n.N,3)),a.setAttribute(`part`,new W(n.K,2));let o=[`at`,`top`,`low`,`act`].map(e=>{let t=new Si(new Float32Array(Cg*4),4);return t.setUsage(nt),a.setAttribute(e,t),t});a.instanceCount=0;let s=new K(a,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=8,s.userData.depth=i,e.scene.add(s),e.casters.push(s),this.sets.push({mesh:s,a:o,n:0})}}async load(){try{let e=`?v=`+this.en.city.version,[t,n,r]=await Promise.all([`crowd`,`drive`,`footways`].map(t=>c(`/city/${t}.json${e}`,{priority:`low`})));if(!t.ok||!n.ok)return!1;let i=await t.json(),a=r.ok?await r.json():[];for(let[e,[t,,,r,i]]of(await n.json()).entries()){if(t===32)continue;let n=i.length/2,o=new Float32Array(i.length),s=new Float32Array(n),c=[1e9,1e9,-1e9,-1e9],l=0,u=0;for(let e=0;e<n;e++){let t=o[e*2]=i[e*2],n=o[e*2+1]=-i[e*2+1];e&&(s[e]=s[e-1]+Math.hypot(t-o[e*2-2],n-o[e*2-1])),c[0]=Math.min(c[0],t),c[1]=Math.min(c[1],n),c[2]=Math.max(c[2],t),c[3]=Math.max(c[3],n)}for(let e=1;e<n;e++)for(let t=.5*Math.min(20,s[e]-s[e-1]);t<s[e]-s[e-1];t+=20){let n=t/(s[e]-s[e-1]),r=o[e*2-2]+(o[e*2]-o[e*2-2])*n,i=o[e*2-1]+(o[e*2+1]-o[e*2-1])*n;u++,[0,1,2,3,4,5,6,7].some(e=>[9,15,21].some(t=>this.blocked(r+Math.cos(e*.785)*t,i+Math.sin(e*.785)*t)))&&l++}u&&l/u>.45&&this.roads.push({w:r,c:o,s,box:c,free:a[e]})}let o=[];return i.spots.forEach((e,t)=>this.seats.set(e,this.places(e,t,o))),this.furnish(o),this.crowd=i,!0}catch{return!1}}places(e,t,n){let r=e.at[0],i=-e.at[1],a=[],o=e.sit?2.5:1.1;for(let n=0;n<900&&a.length<(e.sit?Math.ceil(e.max/2.6):e.max);n++){let s=e.r*Math.sqrt((n+1)/900),c=n*2.39996+t,l=r+Math.cos(c)*s,u=i+Math.sin(c)*s,d=e.sit?1.2:.5;[[0,0],[d,0],[-d,0],[0,d],[0,-d]].some(([e,t])=>this.paved(l+e,u+t))||a.some(([e,t])=>Math.hypot(e-l,t-u)<o)||!e.sit&&n%3&&wg(n,t)<.6||a.push([l,u])}let s=[];return a.forEach(([r,i],o)=>{if(e.sit){n.push(r,i,wg(o,t)*6);for(let e=0;e<4;e++){let n=wg(o,t)*6+e*1.5708;s.push([r+Math.sin(n)*.72,i-Math.cos(n)*.72,n+Math.PI])}}else{let e=a[o^1],n=e&&Math.hypot(e[0]-r,e[1]-i)<4?e:[r+wg(o,t)-.5,i+wg(t,o)-.5];s.push([r,i,Math.atan2(n[0]-r,-(n[1]-i))])}}),s}furnish(e){if(!e.length)return;let t=[],n=(e,n,r,i,a,o,s=0)=>t.push(new la(e,n,r).translate(i,a,o).rotateY(s));n(.72,.035,.72,0,.73,0),n(.06,.72,.06,0,.36,0),n(.4,.03,.4,0,.02,0);for(let e=0;e<4;e++){let t=-e*1.5708;n(.42,.035,.42,0,.44,-.74,t),n(.42,.42,.03,0,.7,-.95,t);for(let e of[-.18,.18])for(let r of[-.93,-.56])n(.035,.44,.035,e,.22,r,t)}let r=[],i=[];for(let e of t){let t=e.toNonIndexed();r.push(...t.getAttribute(`position`).array),i.push(...t.getAttribute(`normal`).array)}let a=e.length/3,o=new Float32Array(a*4);for(let t=0;t<a;t++)o.set([e[t*3],this.en.city.height(e[t*3],e[t*3+1]),e[t*3+1],e[t*3+2]],t*4);let s=new fo;s.setAttribute(`position`,new W(r,3)),s.setAttribute(`normal`,new W(i,3)),s.setAttribute(`at`,new Si(o,4)),s.instanceCount=a;let c=Hu+`attribute vec4 at; varying vec3 vW; varying vec3 vN; void main(){ float c=cos(at.w),s=sin(at.w); vec3 p=position,n=normal; p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z); vec4 w=vec4(at.xyz+p,1.); vW=w.xyz; vN=n; gl_Position=projectionMatrix*viewMatrix*w; }`,l=new K(s,new q({uniforms:{...Z},vertexShader:c,fragmentShader:Vu+`varying vec3 vW; varying vec3 vN; void main(){ vec3 a=vec3(.27,.17,.10)*(.8+.4*noise(vW.xz*vec2(31.,9.))); gl_FragColor=vec4(fog(lit(a,normalize(vN),vW,1.),vW,cameraPosition),1.); }`}));l.frustumCulled=!1,l.renderOrder=8,l.userData.depth=new q({uniforms:{...Z},vertexShader:c,fragmentShader:`void main(){}`,colorWrite:!1}),this.en.scene.add(l),this.en.casters.push(l)}hold(e,t){let n=Z.uTime.value,r=this.held.get(e),i=this.met.find(t=>t.id===e);r?r.until=Math.max(r.until,n+t):i&&this.held.set(e,{x:i.x,z:i.z,until:n+t})}release(e){let t=this.held.get(e);t&&(t.until=Math.min(t.until,Z.uTime.value))}put(e,t,n,r,i,a,o,s){let c=this.sets[wg(o,3)<.5?0:1];if(c.n>=Cg)return;let l=c.n++,u=Og[Math.floor(wg(o,5)*Og.length)],d=kg[Math.floor(wg(o,7)*kg.length)],f=a?.62+.16*wg(o,9):.91+.1*wg(o,9)+(c===this.sets[0]?.04:-.02),p=e,m=t,h=this.held.get(o);if(h){let a=(Z.uTime.value-h.until)/6;a>=1||!this.me?this.held.delete(o):a<0?(e=h.x,t=h.z,r===1&&(r=0,i=0),r!==2&&(n=Math.atan2(this.me.x-e,-(this.me.z-t)))):(e=h.x+(e-h.x)*a,t=h.z+(t-h.z)*a)}if(this.me){let n=e-this.me.x,i=t-this.me.z,s=Math.hypot(n,i),l={id:o,x:e,z:t,man:c===this.sets[0],child:a};s<.75&&r!==2&&(e=l.x=this.me.x+n/(s||1)*.75,t=l.z=this.me.z+(s?i/s:1)*.75,h&&(h.x=e,h.z=t),this.blocked(e,t)&&(e=l.x=p,t=l.z=m),this.touched.push(l)),s<14&&this.met.push(l)}c.a[0].setXYZW(l,e,this.en.city.height(e,t)+.03,t,n),c.a[1].setXYZW(l,u[0],u[1],u[2],+!!s),c.a[2].setXYZW(l,d[0],d[1],d[2],0),c.a[3].setXYZW(l,r,i,f,wg(o,11))}update(){let e=this.en.rig,t=!!e.walk,n=this.crowd,r=this.now(),i=t?e.cam.position:e.focus,a=t?260:420,o=!!n&&r.on&&(t||e.pose.dist<1e3);for(let e of this.sets)e.n=0;if(this.met=[],this.touched=[],this.me=t?i:null,n&&o){let e=r.hour,o=r.day===0||r.day===6?n.walk.weekend:n.walk.week,s=Math.floor(e)%24,c=(o[s]+(o[(s+1)%24]-o[s])*(e-s))*(1-.7*r.rain)*(r.temp<8?.6:r.temp>35?.5:1),l=Z.uTime.value;this.warm.value=+(r.temp>21),this.roads.forEach((e,t)=>{if(e.box[0]>i.x+a||e.box[2]<i.x-a||e.box[1]>i.z+a||e.box[3]<i.z-a)return;let n=e.s[e.s.length-1];for(let o of[-1,1])for(let s of[-1,1]){let u=1.15+.3*wg(t,o*3+s),d=l*u,f=Math.floor(((s>0?0:-n)-d)/46)-1,p=Math.ceil(((s>0?n:0)-d)/46)+1;for(let m=f;m<=p;m++){let f=m*4+o+s*2+t*977;if(wg(f,1)>=c*.55)continue;let p=wg(f,2)<.35?2:1;for(let t=0;t<p;t++){let c=s*((m+.5+(wg(f,4)-.5)*.6)*46+d)-t*.25;if(c<.5||c>n-.5)continue;let p=t=>{t=Math.max(0,Math.min(n,t));let r=0;for(;r<e.s.length-2&&e.s[r+1]<t;)r++;let i=(t-e.s[r])/(e.s[r+1]-e.s[r]||1);return[e.c[r*2]+(e.c[r*2+2]-e.c[r*2])*i,e.c[r*2+1]+(e.c[r*2+3]-e.c[r*2+1])*i]},[h,g]=p(c);if(Math.abs(h-i.x)>a+9||Math.abs(g-i.z)>a+9)continue;let[_,v]=p(c-1.5),[y,b]=p(c+1.5),x=y-_,S=b-v,C=Math.hypot(x,S)||1,w=e.free?.[o<0?0:1],T=c/2,E=Math.floor(T),D=(w?(w[E]+((w[E+1]??w[E])-w[E])*(T-E))/10:e.w/2-.45)-t*.6,O=h-S/C*D*o,k=g+x/C*D*o;Math.abs(O-i.x)>a||Math.abs(k-i.z)>a||this.put(O,k,Math.atan2(x/C*s,-S/C*s),1,l*u*4.3+wg(f,6)*6.28,t===1&&wg(f,8)<.3,f+t*.37,r.rain>.25&&(t===0||wg(f,12)<.5))}}}});for(let[n,o]of this.seats){if(!n.days.includes(String(r.day))||Math.abs(n.at[0]-i.x)>a+40||Math.abs(-n.at[1]-i.z)>a+40)continue;let s=0;for(let[t,r,i]of n.h)e>=t&&e<=r&&(s=Math.max(s,i*Math.min(1,(e-t)/.2+.15,(r-e)/.2+.15)));s*=1-(n.open?.95:n.sit?.55:.4)*r.rain;let c=Math.round(s*n.max),l=o.map((e,t)=>t).sort((e,t)=>wg(e,n.max)-wg(t,n.max));for(let e of l.slice(0,c)){let[a,s,c]=o[e];t&&n.sit&&Math.hypot(a-i.x,s-i.z)<.6||this.put(a,s,c,n.sit?2:0,0,!!n.child,e*13+Math.abs(n.at[0]),!n.sit&&r.rain>.25)}}}this.count=this.sets[0].n+this.sets[1].n;for(let e of this.sets){e.mesh.geometry.instanceCount=e.n;for(let t of e.a)t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=e.n>0;e.mesh.visible=e.n>0}}};async function jg(e){let t;try{let n=await c(`/city/pylons.json?v=`+e.city.version,{priority:`low`});if(!n.ok)return;t=await n.json()}catch{return}let n=[],r=[],i=(e,t,r)=>{let i=t.clone().sub(e).normalize(),a=new V(+(Math.abs(i.y)>.9),Math.abs(i.y)>.9?0:1,0).cross(i).normalize().multiplyScalar(r),o=i.clone().cross(a).normalize().multiplyScalar(r);for(let r of[a,o]){let i=[e.clone().sub(r),t.clone().sub(r),t.clone().add(r),e.clone().add(r)];for(let e of[0,1,2,0,2,3])n.push(i[e].x,i[e].y,i[e].z)}};for(let n of t){let t=[];n.forEach(([r,a,o],s)=>{let c=n[Math.max(0,s-1)],l=n[Math.min(n.length-1,s+1)],u=Math.hypot(l[0]-c[0],l[1]-c[1])||1,d=new V((l[1]-c[1])/u,0,(l[0]-c[0])/u),f=new V(-d.z,0,d.x),p=new V(r,e.city.height(r,-a),-a),m=(e,t,n)=>p.clone().addScaledVector(d,e).addScaledVector(f,t).setY(p.y+n),h=e=>e<o*.62?3.1+(.95-3.1)*(e/(o*.62)):.95-.6*((e/o-.62)/.38);for(let e=0;e<9;e++){let t=e?o*e/9:-1,n=o*(e+1)/9,r=h(Math.max(0,t)),a=h(n),s=[[-1,-1],[1,-1],[1,1],[-1,1]];s.forEach(([e,o],c)=>{let[l,u]=s[(c+1)%4];i(m(e*r,o*r,t),m(e*a,o*a,n),.085),i(m(e*r,o*r,t),m(l*a,u*a,n),.045),i(m(l*r,u*r,t),m(e*a,o*a,n),.045),i(m(e*a,o*a,n),m(l*a,u*a,n),.045)})}let g=[];for(let[e,t]of[[.66,4.2],[.78,5.2],[.9,3.8]])for(let n of[-1,1]){let r=m(n*t,0,o*e+.5),a=h(o*e);for(let t of[-1,1])i(m(n*a,t*a,o*e),r,.06),i(m(n*a,t*a,o*e+1.4),r,.05);let s=r.clone();s.y-=1.7,i(r,s,.09),g.push(s)}g.push(m(0,0,o)),t.push(g)});for(let e=1;e<t.length;e++)for(let n=0;n<7;n++){let i=t[e-1][n],a=t[e][n],o=i.distanceTo(a);if(o>900)continue;let s=Math.min(14,o*o/11e3),c=i;for(let e=1;e<=14;e++){let t=e/14,n=i.clone().lerp(a,t);n.y-=s*4*t*(1-t),r.push(c.x,c.y,c.z,n.x,n.y,n.z),c=n}}}let a=new G;a.setAttribute(`position`,new W(n,3));let o=Hu+`varying vec3 vW; varying vec3 vE; void main(){ vec4 w=vec4(position,1.); vW=w.xyz; vE=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }`,s=new K(a,new q({uniforms:{...Z},side:2,vertexShader:o,fragmentShader:Vu+`varying vec3 vW; varying vec3 vE; void main(){ vec3 N=normalize(cross(dFdx(vE),dFdy(vE))); if(dot(N,vE)>0.) N=-N; gl_FragColor=vec4(fog(lit(vec3(.50,.52,.53),N,vW,1.),vW,cameraPosition),1.); }`}));s.renderOrder=8,s.frustumCulled=!1,s.userData.depth=new q({vertexShader:`void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`void main(){}`,side:2,colorWrite:!1});let l=new G;l.setAttribute(`position`,new W(r,3));let u=new Yi(l,new q({uniforms:{...Z},transparent:!0,depthWrite:!1,vertexShader:o,fragmentShader:Vu+`varying vec3 vW; varying vec3 vE; void main(){ float d=length(vE); gl_FragColor=vec4(fog(vec3(.10,.10,.11)+.10*uSkyCol,vW,cameraPosition),clamp(.9-d/6000.,.10,.8)); }`}));u.renderOrder=21,u.frustumCulled=!1,e.scene.add(s,u),e.casters.push(s),e.sDirty=!0}var Mg=class{en;said;el=X(`div`,{class:`walkbar`,hidden:!0});bits=null;b=new Int32Array(4);dist=700;maps=X(`a`,{target:`_blank`,rel:`noopener noreferrer`},`Google Street View`);mly=X(`a`,{target:`_blank`,rel:`noopener noreferrer`},`Mapillary`);constructor(e,t){this.en=e,this.said=t;let n=e.rig,r=(e,t,r)=>X(`button`,{class:`pad`,"aria-label":r,onpointerdown:t=>{t.currentTarget.setPointerCapture(t.pointerId),n.press(e,!0)},onpointerup:()=>n.press(e,!1),onpointercancel:()=>n.press(e,!1)},t);this.el.append(X(`div`,{class:`pads`},r(`arrowleft`,`↺`,`Turn left`),r(`arrowup`,`↑`,`Forward`),r(`arrowdown`,`↓`,`Back`),r(`arrowright`,`↻`,`Turn right`)),X(`p`,{},`Arrows or WASD to walk, Shift to hurry, drag to look around. Double-click the ground to go there.`),X(`p`,{class:`folk`},`Click someone to say hello. What people say is invented; the facts about the village are real.`),X(`p`,{class:`see`},X(`span`,{},`The real street here:`),this.maps,this.mly,X(`button`,{onclick:()=>this.stop()},`Leave the walk`))),n.blocked=(e,t)=>this.hit(e,t),n.onWalkEnd=()=>this.closed(),addEventListener(`keydown`,e=>{e.key===`Escape`&&n.walk&&(e.stopImmediatePropagation(),this.stop())},!0),this.shot.append(this.img,this.cap),this.img.addEventListener(`click`,()=>{let e=this.seen;if(e){let[t,r]=this.clear(e[1],-e[2]);n.startWalk(t,r,e[3])}}),setInterval(()=>{this.links(),this.photo()},500)}list=[];seen=null;bad=new Set;img=X(`img`,{alt:`Street photograph`,title:`Stand where this was taken`});cap=X(`figcaption`,{});how=X(`b`,{class:`how`});shot=X(`figure`,{class:`streetshot`,hidden:!0});photo(){let e=this.en.rig.walk;if(!e){this.shot.hidden=!0;return}let t=null,n=1e9;for(let r of this.list){let i=Math.hypot(r[1]-e.x,r[2]+e.z);if(i>18||this.bad.has(r[0]))continue;let a=Math.abs(((r[3]-e.az)%360+540)%360-180);if(a>50)continue;let o=i+a*.25-(r===this.seen?4:0);o<n&&(n=o,t=r)}if(!t){if(!this.list.length){this.shot.hidden=!0;return}(this.seen!==null||this.shot.hidden)&&(this.seen=null,this.shot.hidden=!1,this.shot.classList.add(`none`),this.img.removeAttribute(`src`),this.cap.replaceChildren(Y(`No photograph available here`)));return}if(t!==this.seen){this.seen=t;let e=t,n=new Image;n.onload=()=>{this.seen===e&&(this.img.src=n.src,this.shot.hidden=!1,this.shot.classList.remove(`none`),this.cap.replaceChildren(this.how,i(),X(`a`,{href:`https://www.mapillary.com/app/?pKey=`+e[0],target:`_blank`,rel:`noopener noreferrer`},`${e[4]} · ${e[5]||`Mapillary`} · Mapillary, CC BY-SA 4.0`)))},n.onerror=()=>{this.bad.add(e[0]),this.seen===e&&(this.seen=null)},n.src=s(e[0])}let r=Math.hypot(t[1]-e.x,t[2]+e.z),a=Math.atan2(t[1]-e.x,t[2]+e.z)*180/Math.PI-e.az,o=((t[3]-e.az)%360+540)%360-180;this.how.textContent=r<12?``:`${[`↑`,`↗`,`→`,`↘`,`↓`,`↙`,`←`,`↖`][(Math.round(a/45)%8+8)%8]} ${Math.round(r)} m${Math.abs(o)>65?` · `+Y(`looking another way`):``} `}async load(){try{let e=await c(`/city/street.json?v=`+this.en.city.version,{priority:`low`});e.ok&&(this.list=await e.json())}catch{}try{let e=await c(`/city/walk.bin?v=`+this.en.city.version,{priority:`low`});if(!e.ok)return;let t=await e.arrayBuffer();this.b=new Int32Array(t,0,4),this.bits=new Uint8Array(t,16),this.size=Math.ceil(this.b[2]/8)*this.b[3]}catch{}}size=0;paved(e,t){return this.hit(e,t,this.size)}hit(e,t,n=0){let[r,i,a,o]=this.b,s=Math.floor(e-r),c=Math.floor(t-i);return!this.bits||s<0||c<0||s>=a||c>=o?!1:(this.bits[n+c*Math.ceil(a/8)+(s>>3)]&128>>(s&7))>0}clear(e,t){for(let n=0;n<60;n+=1.5)for(let r=0;r<6.28;r+=.4){let i=e+Math.cos(r)*n,a=t+Math.sin(r)*n;if(![[0,0],[3,0],[-3,0],[0,3],[0,-3]].some(([e,t])=>this.hit(i+e,a+t)))return[i,a]}return[e,t]}drag(e){let t=null,n=null,r=!1;e.style.touchAction=`none`,e.title=Y(`Click to walk from here, or drag the walker onto the map`);let i=()=>{n?.remove(),n=null,t=null,document.body.classList.remove(`dropping`)};e.addEventListener(`pointerdown`,n=>{n.button||(t=[n.clientX,n.clientY],r=!1,e.setPointerCapture(n.pointerId))}),e.addEventListener(`pointermove`,i=>{!t||!n&&Math.hypot(i.clientX-t[0],i.clientY-t[1])<9||(n||(r=!0,n=X(`div`,{class:`doll`},e.querySelector(`svg`).cloneNode(!0)),document.body.append(n),document.body.classList.add(`dropping`)),n.style.transform=`translate(${i.clientX}px,${i.clientY}px) translate(-50%,-100%)`)}),e.addEventListener(`pointercancel`,i),e.addEventListener(`pointerup`,e=>{let t=!!n;if(i(),!t||document.elementFromPoint(e.clientX,e.clientY)!==this.en.canvas)return;let r=this.en.city.ground(this.en.rig.ray(e.clientX,e.clientY));r&&this.start(r.x,r.z)}),e.addEventListener(`click`,e=>{r&&=(e.stopImmediatePropagation(),e.preventDefault(),!1)},!0)}toggle(){this.en.rig.walk?this.stop():this.start()}start(e,t,r){let i=this.en.rig.goal,a=n.view.walk;this.dist=i.dist;let o={x:e??i.x,z:t??i.z,az:r??i.az};e==null&&a&&i.dist>900&&(o=a);let[s,c]=this.clear(o.x,o.z);this.en.rig.startWalk(s,c,o.az),this.en.resize(),this.el.hidden=!1,document.body.classList.add(`walking`),this.links(),this.said(!0)}stop(){let e=this.en.rig.walk;e&&(this.en.rig.snap({x:e.x,z:e.z,az:e.az,dist:260,tilt:34}),this.en.rig.flyTo({dist:Math.min(Math.max(this.dist,400),900),tilt:42},1.4))}closed(){this.el.hidden=!0,this.shot.hidden=!0,document.body.classList.remove(`walking`),this.en.resize(),this.said(!1)}links(){let e=this.en.rig.walk;if(!e)return;let t=lu(e.z).toFixed(6),n=cu(e.x).toFixed(6);this.maps.href=`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${t},${n}&heading=${Math.round((e.az%360+540)%360-180)}`,this.mly.href=`https://www.mapillary.com/app/?lat=${t}&lng=${n}&z=18`}},Ng=class{en;fleet;live;pick;el=X(`div`,{class:`labels`});on=new Map;v=new V;constructor(e,t,n,r){this.en=e,this.fleet=t,this.live=n,this.pick=r}update(){let e=this.en.canvas.clientWidth,t=this.en.canvas.clientHeight,n=this.en.rig.cam,r=new Set;if(!document.body.classList.contains(`ambient`))for(let[i,a]of this.fleet.tracks){let o=a.kind===`bus`,s=a.kind===`aircraft`||a.kind===`helicopter`;if(!o&&!s)continue;let c=this.live.entities.get(i);if(!c||!Sd(c)?.on)continue;let l=this.v.set(a.x,a.y+(o?4:12),a.z).project(n);if(this.en.rig.walk&&Math.hypot(a.x-n.position.x,a.z-n.position.z)>(o?250:9e3)||l.z>1||Math.abs(l.x)>1||Math.abs(l.y)>1)continue;r.add(i);let u=this.on.get(i);u||(u=X(`button`,{class:`vb `+(o?`bus`:`plane`),onclick:()=>this.pick(i)}),u.tabIndex=-1,this.on.set(i,u),this.el.append(u)),u.textContent!==c.label&&(u.textContent=c.label),u.style.transform=`translate(${((l.x+1)/2*e).toFixed(1)}px,${((1-l.y)/2*t-12).toFixed(1)}px) translate(-50%,-100%)`}for(let[e,t]of this.on)r.has(e)||(t.remove(),this.on.delete(e))}},Pg=Hu+`attribute vec3 tint; varying vec3 vW; varying vec2 vU; varying vec3 vT; void main(){ vU=uv; vT=tint; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Fg=Vu+`varying vec3 vW; varying vec2 vU; varying vec3 vT; uniform vec2 uSize;
float ln(float d,float aa){ return 1.-smoothstep(.06,.06+aa,abs(d)); }
void main(){
  vec2 p=(vU-.5)*uSize; float px=max(length(dFdx(vW)),length(dFdy(vW))), aa=max(px*1.1,.02), vis=smoothstep(1.6,.35,px); vec2 q=abs(p), h=uSize*.5-vec2(2.5,2.);
  vec3 g=mix(vec3(.150,.235,.075),vec3(.185,.285,.090),step(.5,fract(vU.y*9.))); g*=.86+.28*noise(vW.xz*.012)+.10*(h21(floor(vW.xz*3.))-.5)*vis;
  g=mix(g,vec3(.30,.26,.15),.45*smoothstep(7.,2.,length(vec2(p.x,q.y-h.y+3.)))); // worn goal mouths
  float L=0., in_=step(q.x,h.x+.1)*step(q.y,h.y+.1);
  L=max(L,ln(q.x-h.x,aa)); L=max(L,ln(q.y-h.y,aa)); L=max(L,ln(p.y,aa)); L=max(L,ln(length(p)-9.15,aa)); L=max(L,1.-smoothstep(.2,.2+aa,length(p)));
  float ey=h.y-q.y; L=max(L,max(ln(q.x-20.15,aa)*step(ey,16.5),ln(ey-16.5,aa)*step(q.x,20.15))); L=max(L,max(ln(q.x-9.15,aa)*step(ey,5.5),ln(ey-5.5,aa)*step(q.x,9.15)));
  L=max(L,ln(length(vec2(p.x,ey-11.))-9.15,aa)*step(16.5,ey)); L=max(L,1.-smoothstep(.2,.2+aa,length(vec2(p.x,ey-11.))));
  vec3 c=lit(mix(g,vec3(.88),L*in_*mix(.35,.85,vis)),vec3(0.,1.,0.),vW,1.); gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`,Ig=Vu+`varying vec3 vW; varying vec2 vU; varying vec3 vT; void main(){ vec3 N=normalize(cross(dFdx(vW),dFdy(vW))); gl_FragColor=vec4(fog(lit(vT,N,vW,1.),vW,cameraPosition),1.); }`;function Lg(e){for(let t of n.pitches??[]){let n=t.corners.map(([e,t])=>new B(e,t)),r=(e,t)=>n[0].clone().lerp(n[1],e).lerp(n[3].clone().lerp(n[2],e),t),i=(t,n)=>e.city.height(t,n),a=[],o=[],s=[];for(let e=0;e<=30;e++)for(let t=0;t<=20;t++){let n=r(t/20,e/30);a.push(n.x,i(n.x,n.y)+.12,n.y),o.push(t/20,e/30)}for(let e=0;e<30;e++)for(let t=0;t<20;t++){let n=e*21+t,r=n+20+1;s.push(n,r,n+1,r,r+1,n+1)}let c=new G;c.setAttribute(`position`,new W(a,3)),c.setAttribute(`uv`,new W(o,2)),c.setAttribute(`tint`,new W(new Float32Array(a.length),3)),c.setIndex(s);let l=new K(c,new q({uniforms:{...Z,uSize:{value:new B(n[0].distanceTo(n[1]),n[0].distanceTo(n[3]))}},vertexShader:Pg,fragmentShader:Fg,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-40}));l.renderOrder=5,e.scene.add(l);let u=[],d=[],f=new V(0,1,0),p=(e,t,n,r,i,a,o,s)=>{let c=new la(r,i,a).toNonIndexed();c.applyMatrix4(new fn().makeRotationAxis(f,o).setPosition(e,t,n));let l=new U(s),p=c.getAttribute(`position`);for(let e=0;e<p.count;e++)u.push(p.getX(e),p.getY(e),p.getZ(e)),d.push(l.r,l.g,l.b)},m=n[1].clone().sub(n[0]).normalize(),h=Math.atan2(-m.y,m.x),g=n[0].distanceTo(n[3]);for(let e of[2/g,1-2/g]){let t=r(.5,e),n=i(t.x,t.y);for(let e of[-3.66,3.66])p(t.x+m.x*e,n+1.22,t.y+m.y*e,.14,2.44,.14,h,0xf4f4f0);p(t.x,n+2.44,t.y,7.46,.14,.14,h,0xf4f4f0)}for(let[e,n]of t.masts??[]){let t=i(e,n),a=r(.5,.5),o=Math.atan2(a.x-e,a.y-n);p(e,t+8,n,.34,16,.34,0,0x9aa0a3),p(e,t+16.2,n,3.2,1.2,.35,o,0xd9dcdd)}for(let[e,n,r]of t.dugouts??[]){let t=h+Math.PI/2;p(e,i(e,n)+1.1,n,r,2.2,1.6,t,0xdfe3e4)}let _=new G;_.setAttribute(`position`,new W(u,3)),_.setAttribute(`tint`,new W(d,3)),_.setAttribute(`uv`,new W(new Float32Array(u.length/3*2),2));let v=new K(_,new q({uniforms:{...Z},vertexShader:Pg,fragmentShader:Ig,side:2}));v.renderOrder=7,e.scene.add(v)}}var Rg=n.labels?.squares?new RegExp(n.labels.squares):null,zg=document.querySelector(`.boot`),Bg=zg.querySelector(`.ink`),Vg=0,Hg=(e,t)=>{Vg=Math.max(Vg,Math.min(1,e)),zg.querySelector(`p`).textContent=t??`${Y(`Loading`)}… ${Math.round(Vg*100)}%`,zg.style.setProperty(`--k`,String(Vg)),Bg.style.strokeDashoffset=String(1-Vg)};Hg(.06);function Ug(e,t){let r=n.id===`kornos`;r&&(e=t?`Η συσκευή δυσκολεύεται να εμφανίσει τον χάρτη. Ενεργοποίησε την επιτάχυνση γραφικών ή δοκίμασε να συνεχίσεις.`:`Για να ανοίξει ο χάρτης χρειάζεται υποστήριξη WebGL 2.`);let i=X(`div`,{class:`fall`},r?null:X(`video`,{src:u(`/media/preview.mp4`),poster:u(`/media/poster.jpg`),autoplay:!0,muted:!0,loop:!0,playsInline:!0}),X(`div`,{},X(`h1`,{},n.title),X(`p`,{},e),t?X(`button`,{onclick:()=>{try{sessionStorage.setItem(`lb.force`,`1`),sessionStorage.removeItem(`lb.lost`)}catch{}location.reload()}},r?`Συνέχεια στον χάρτη`:`Try it anyway`):null));throw r||(i.querySelector(`video`).muted=!0),document.body.append(i),zg.remove(),window.lb={fallback:e},Error(e)}var Wg=e=>{try{return sessionStorage.getItem(`lb.`+e)}catch{return null}};+(Wg(`lost`)??0)>=2&&!Wg(`force`)&&Ug(`This device ran out of graphics memory. Here is a short film of the city instead.`,!0);var Gg=(e,t)=>{try{return JSON.parse(localStorage.getItem(`lb.`+e)??`null`)??t}catch{return t}},Kg=document.getElementById(`city`),$;try{$=new ip(Kg,!!Wg(`force`))}catch(e){Ug(e instanceof rp?`This browser is drawing without a graphics card, so the live city would crawl. Here is a short film of it.`:`The live city needs WebGL 2, which this browser does not offer. Here is a short film of it.`,e instanceof rp)}$.setQuality(Wg(`lost`)?`mini`:Gg(`quality`,`auto`)),$.post.dof=+!!Gg(`dof`,!0),Z.uPlain.value=+!!Gg(`plain`,!1);var qg=$f()?n.view.openPhone??n.view.open:n.view.open,Jg={dist:qg.dist*1.22,az:qg.az-16,tilt:qg.tilt+5},Yg=performance.getEntriesByType(`navigation`)[0]?.type===`reload`?null:/^#([-\d.]+),([-\d.]+),([\d.]+),([-\d.]+),([\d.]+)/.exec(location.hash);$.rig.snap(Yg?{x:+Yg[1],z:+Yg[2],dist:+Yg[3],az:+Yg[4],tilt:+Yg[5]}:{...qg,...Jg});try{await $.city.init(()=>Hg(.3))}catch(e){throw Hg(.06,Y(`The map could not be loaded. Trying again shortly.`)),setTimeout(()=>location.reload(),12e3),e}Hg(.5);var Xg=new bp,Zg=new rm($),Qg=new dm($,Xg,Zg),$g=new fp($),e_=new xh($),t_=new gh(Xg,Zg,Qg);Qg.time=()=>t_.now();var n_=new Ng($,Zg,Xg,e=>p_.select({t:`entity`,id:e},!0));document.body.insertBefore(e_.el,document.getElementById(`ui`)),document.body.insertBefore(n_.el,document.getElementById(`ui`)),e_.on=Gg(`labels`,!0),$g.cloudsOn=Ed(`clouds`).on;var r_=()=>{$g.cloudsOn=Ed(`clouds`).on;let e=Ed(`radar`).on,t=Xg.get(`radar`),n=$g.radar,r=t?.url,i=t?.bounds;if(n.visible=!1,!e||!r||!i||r.includes(`{`))return;let[a,o,s,c]=Array.isArray(i)?i:[i.west,i.south,i.east,i.north];new to().load(`/api/img?u=`+encodeURIComponent(r),e=>{n.material.uniforms.t.value?.dispose?.(),n.material.uniforms.t.value=e;let t=ou(a),r=ou(s),i=su(c),l=su(o);n.position.set((t+r)/2,900,(i+l)/2),n.scale.set(r-t,1,l-i),n.visible=Ed(`radar`).on})},i_=new Yi(new G,new Li({color:0xe9c98c,transparent:!0,opacity:.9,depthTest:!1}));i_.renderOrder=46,i_.frustumCulled=!1,i_.visible=!1,$.scene.add(i_);var a_=e=>{if(i_.visible=!!e,!e)return;let t=[];for(let n=0;n+1<e.length;n++){let r=Math.max(1,Math.ceil(Math.hypot(e[n+1][0]-e[n][0],e[n+1][1]-e[n][1])/40));for(let i=0;i<r;i++)for(let a of[i/r,(i+1)/r]){let r=e[n][0]+(e[n+1][0]-e[n][0])*a,i=-(e[n][1]+(e[n+1][1]-e[n][1])*a);t.push(r,$.city.height(r,i)+3,i)}}i_.geometry.dispose(),i_.geometry=new G().setAttribute(`position`,new W(t,3))},o_=new Ku($.scene);o_.load().then(e=>{e&&p_.wantsFuture()&&o_.show(!0)});var s_=new Lu($.scene,(e,t)=>$.city.height(e,t));s_.load();var c_=new Ju($.scene,(e,t)=>$.city.height(e,t),()=>({x:$.rig.pose.x,z:$.rig.pose.z,mpp:$.mpp}));c_.load(),setInterval(()=>{c_.current&&c_.update()},400);var l_=[],u_=()=>e_.add(`streets`,Ed(`streetnames`).on?l_:[]);Dd({id:`streetnames`,name:`Street names`,group:`Streets`,on:!1,icon:`dot`,color:`#e8d9a8`,far:99});var d_=new Ad($.scene,(e,t)=>$.city.height(e,t));d_.said=(e,t)=>e_.add(e,t.map(([e,t,n])=>({n:e,x:t,z:-n,rank:90,cls:`lot`,lo:0,hi:.32}))),d_.load().then(e=>{e&&d_.sync()});var f_=()=>{$.city.photo.on=vd.find(e=>e.id===`photo`)?.on??!0};$.city.photo.load().then(e=>{e&&(Dd({id:`photo`,name:`Photograph of the ground`,group:`Streets`,on:!0,icon:`dot`,color:`#b59a6a`,far:99}),f_())});var p_=new mh($,Xg,Zg,Qg,t_,{radar:r_,drawHood:a_,plain:e=>Z.uPlain.value=+!!e,overlays:()=>{d_.sync(),f_(),u_()},past:c_,future:o_,tours:s_}),m_=new Mg($,e=>{document.getElementById(`b-walk`)?.classList.toggle(`on`,e),d_.walking(e)});document.getElementById(`ui`).append(m_.el,m_.shot);{let e=document.getElementById(`b-walk`);e&&m_.drag(e)}var h_=new Ag($,(e,t)=>m_.hit(e,t),(e,t)=>m_.paved(e,t)),g_=new Xh($,(e,t)=>m_.hit(e,t),(e,t)=>m_.paved(e,t)),__=eg($),v_=m_.load();g_.on=()=>vd.find(e=>e.id===`cats`)?.on??!0,Promise.all([__,v_]).then(([e])=>{let t=e.filter(e=>e[0]===`d`&&Math.hypot(e[1]-330,e[2])<900).map(e=>[e[1]+e[4]*1.4,-e[2]-e[5]*1.4]);t.length&&(g_.settle([[338,-22],[322,6],[352,14],...t],3),Dd({id:`cats`,name:`Γάτες`,group:`Moving`,on:!0,icon:`walk`,color:`#b0713a`,far:99,note:`simulated`}))}),v_.then(()=>h_.load()).then(e=>{e&&Dd({id:`people`,name:`Άνθρωποι`,group:`Moving`,on:!0,icon:`walk`,color:`#8d8a86`,far:99,note:`simulated`})}),h_.now=()=>{let e=t_.weather()??{},t=t_.preview===`rain`?5:t_.preview?0:e.precipMmH??0;return{hour:t_.lightHour(),day:new Date(new Date(t_.now()).toLocaleString(`en-US`,{timeZone:n.tz})).getDay(),rain:Math.min(1,t/1.2+(t>.05?.25:0)),temp:e.tempC??20,on:vd.find(e=>e.id===`people`)?.on??!0}},$.grass.paved=(e,t)=>m_.paved(e,t);var y_=new Uh($);y_.load(),jg($),tg($),Sg($),$.onFrame.push(()=>{y_.buses=Zg.buses(),y_.update(),Zg.street={moving:y_.near,parked:y_.still,left:n.roads?.drive===`left`},h_.update(),g_.update()}),p_.walk=()=>m_.toggle(),p_.learnYears(),p_.hoods=$.city.meta.hoods,p_.labelsOn=()=>e_.on,p_.setLabels=e=>{e_.on=e;try{localStorage.setItem(`lb.labels`,JSON.stringify(e))}catch{}},c(`/api/sources`,{priority:`low`}).then(e=>e.json()).then(e=>p_.setNames(e)).catch(()=>{}),c(`/city/places.json?v=`+$.city.version,{priority:`low`}).then(e=>e.json()).then(e=>{let t=[],r={museum:`Museum`,attraction:`Attraction`,theatre:`Theater`,library:`Library`,university:`University`,college:`College`,hospital:`Hospital`,stadium:`Stadium`,park:`Park`,station:`Station`,lighthouse:`Lighthouse`,peak:`Hill`,bay:`Water`,monument:`Monument`,memorial:`Memorial`,fort:`Fort`,aerodrome:`Airport`,terminal:`Airport terminal`,place_of_worship:`Place of worship`,hotel:`Hotel`,artwork:`Public art`,townhall:`City or town hall`,courthouse:`Courthouse`};p_.poi=e.poi.map(e=>({n:e.n,k:r[e.k.split(`=`)[1]]??e.k.split(`=`)[1].replace(/_/g,` `).replace(/^./,e=>e.toUpperCase()),x:e.x,z:-e.y,w:e.w}));for(let t of e.places)p_.poi.push({n:t.n,k:t.k[0].toUpperCase()+t.k.slice(1),x:t.x,z:-t.y,w:t.k===`city`||t.k===`town`?2:1});p_.streets=e.streets.map(e=>[e[0],e[1],-e[2]]);for(let n of e.places)n.k===`locality`&&t.push({n:n.n,x:n.x,z:-n.y,rank:45,cls:`loc`,lo:.35,hi:9});for(let n of e.poi)n.m&&t.push({n:n.n,x:n.x,z:-n.y,rank:36,cls:`mark`,lo:0,hi:n.m,pad:9});for(let e of $.city.meta.hoods)e.n!==n.name&&t.push({n:e.n,x:e.x,z:-e.y,rank:20-Math.min(9,e.a/12e5),cls:`hood`,lo:.9,hi:13,pad:20});let i=new Set($.city.meta.hoods.map(e=>e.n));for(let r of e.places)r.n===n.name?t.push({n:n.name,x:r.x,z:-r.y,rank:0,cls:`city`,lo:13,hi:400}):r.k===`city`||r.k===`town`?t.push({n:r.n,x:r.x,z:-r.y,rank:r.k===`city`?4:8,cls:r.k===`city`?`city`:`town`,lo:3,hi:r.k===`city`?90:46}):r.k===`island`||r.k===`islet`?t.push({n:r.n,x:r.x,z:-r.y,rank:26,cls:`isl`,lo:.6,hi:11}):!i.has(r.n)&&(r.k!==`square`||Rg?.test(r.n))&&[`suburb`,`neighbourhood`,`village`,`quarter`,`square`].includes(r.k)&&t.push({n:r.n,x:r.x,z:-r.y,rank:r.k===`suburb`?24:34,cls:`sub`,lo:.6,hi:r.k===`suburb`?9:4.2});for(let[e,r,i,a]of n.labels?.water??[])t.push({n:e,x:r,z:i,rank:12,cls:`water`,lo:.8,hi:a});let a=e.poi.filter(e=>e.w&&/museum|attraction|stadium|university|library|monument|lighthouse|theatre|park|fort|ship|castle|terminal|zoo|aquarium|college/.test(e.k)).sort((e,t)=>t.a-e.a),o=new Set,s=0;for(let e of a)if(!(o.has(e.n)||e.n.length>34)&&(o.add(e.n),t.push({n:e.n,x:e.x,z:-e.y,rank:40+s++*.01,cls:`mark`,lo:0,hi:e.a>6e4?4:e.a>6e3?2.2:1.1,pad:14}),s>1400))break;e_.set(t),l_=e.streets.filter(e=>e[0].length<40).flatMap(e=>[[e[1],e[2]],...Array.from({length:(e[3]?.length??0)/2},(t,n)=>[e[3][n*2],e[3][n*2+1]])].map(([t,n],r)=>({n:e[0],x:t,z:-n,angle:{"Λεωφόρος Λάρνακος|4850|1425":2.01041,"Αρχιεπισκόπου Μακαρίου ΙΙΙ|1673|431":.31738,"Γρίβα Διγενή|1932|3210":-3.11098,"Λεωφόρος Λεμεσού|1835|2057":-1.18842,"Παλαιός Δρόμος Λευκωσίας - Λεμεσού|845|-2300":-1.59271,"Αυτοκινητόδρομος Λεμεσού - Λευκωσίας|1706|5139":-1.60802,"Αυτοκινητόδρομος Λευκωσίας - Λεμεσού|307|-4912":1.65582,"Αυτοκινητόδρομος Λεμεσού - Λευκωσίας|305|-4776":-1.48455,"Γρίβα Διγενή|663|3185":-.38122,"Αρχιεπισκόπου Μακαρίου ΙΙΙ|100|320":2.70994,"Λεωφόρος Λάρνακος|2577|437":2.82693,"Λεωφόρος Λάρνακος|4166|309":2.84942,"Αρχιεπισκόπου Μακαρίου ΙΙΙ|-1407|-800":-3.08211,"Αυτοκινητόδρομος Λευκωσίας - Λεμεσού|1718|5144":1.53343,"Μουσών|-239|-446":-.18586,"Ευκαλή|2598|-352":-.92788,"Λεωφόρος Λεμεσού|1639|-479":-1.24522,"Μιχαηλ Κουτσοφτα|382|3188":.90975,"Θεοδώρου Κολοκοτρώνη|2948|2599":.93162,"Σταυροβουνίου|3166|312":-3.08558,"Αυτοκινητόδρομος Λεμεσού - Λευκωσίας|515|-2810":-1.59823,"Αυτοκινητόδρομος Λευκωσίας - Λεμεσού|530|-2811":1.55185,"Αυτοκινητόδρομος Λευκωσίας - Λεμεσού|1695|2422":1.51305,"Αυτοκινητόδρομος Λεμεσού - Λευκωσίας|1679|2415":-1.61894,"Λευκονοίκου|591|-664":-2.0168,"Μόρφου|2004|728":.09125,"Μόρφου|1901|728":-.2606,"Μόρφου|2105|707":.24557,"Καραβά|2005|781":-1.44782,"Αγίου Γεωργίου|768|469":-.67402,"Αγίου Γεωργίου|630|361":-.87463,"Αγίου Γεωργίου|921|553":-.54348,"Πεύκιου Γεωργιάδη|601|579":2.82125,"Κυριάκου Μάτση|354|607":2.81523,"Κυριάκου Μάτση|510|605":-3.09887,"Κυριάκου Μάτση|209|573":-2.93771,"Σταδίου|967|-688":1.90404,"Σταδίου|924|-606":1.0293,"Σταδίου|889|-737":2.6489,"Ευαγγέλου Φλωράκη|331|821":-.02083,"Ευαγγέλου Φλωράκη|262|662":-1.70264,"Ευαγγέλου Φλωράκη|413|701":1.01858,"Γρηγόρη Αυξεντίου|733|-566":-2.35811,"Γρηγόρη Αυξεντίου|998|-1133":-2.72918,"Γρηγόρη Αυξεντίου|897|-1031":-1.77009,"Γρηγόρη Αυξεντίου|850|-872":-1.90996,"Γρηγόρη Αυξεντίου|785|-720":-1.78914,"Γρηγόρη Αυξεντίου|610|-455":-2.25972,"Γρηγόρη Αυξεντίου|558|-301":-1.92098,"Γρηγόρη Αυξεντίου|425|-219":-1.98352,"Γρηγόρη Αυξεντίου|336|-82":-1.87885,"Ευαγόρα Παλληκαρίδη|612|-344":1.93662,"Μεσολογγίου|862|-681":2.64611,"Αμμοχώστου|992|-825":1.34975,"Τιμίου Προδρόμου|358|24":-.04758,"Σωφρονίου Φράγκου|405|85":.68892,"Γεωργίου Σεφέρη|436|124":.55374,"Στυλιανού Λένα|441|153":.69355,"Δημήτρη Λιπέρτη|458|163":.88674,"Πολυτεχνείου|552|211":.72177,"Κώστα Βάρναλη|767|389":-2.08939,"Διγενή Ακρίτα|473|239":-.85417,"Καραολή και Δημητρίου|304|99":-1.18713,"Αγγειοπλαστών|485|324":-.67734,"Αγγειοπλαστών|395|192":2.08231,"Αγγειοπλαστών|583|447":-1.07345,"Αρχιεπισκόπου Κυπριανού|700|-846":-2.03217,"Αποστόλου Ανδρέα|728|-736":-1.74984,"Κώστα Χρίστου|533|-689":-2.0734,"Κώστα Χρίστου|653|-812":2.89926,"Κώστα Χρίστου|576|-548":-.60811,"Κοντέας|347|-697":1.8491,"Κοντέας|341|-598":1.25334,"Κοντέας|438|-721":-.02777,"Αγίων Κωνσταντίνου και Ελένης|-54|-932":1.66506,"Αγίων Κωνσταντίνου και Ελένης|-28|-533":1.15257,"Αγίων Κωνσταντίνου και Ελένης|-40|-690":1.79163,"Αγίων Κωνσταντίνου και Ελένης|-52|-1162":.9591,"Αγίων Κωνσταντίνου και Ελένης|63|-1257":1.10715,"Δημοκρατίας|138|-242":-1.07176,"Δημοκρατίας|-8|-405":-1.2723,"Δημοκρατίας|262|-58":-.89388,"Κόκου Φωτίου|368|117":.91638,"Μάρκου Δράκου|305|21":.92842,"Ανεξαρτησίας|-92|-65":-.054,"Ανεξαρτησίας|-336|-183":-.34877,"Ανεξαρτησίας|-177|-97":-.55994,"Ανεξαρτησίας|-2|-62":-.15217,"Ανεξαρτησίας|178|-36":-.05474,"Φιλοξενίας|-262|-80":-.25732,"Αρτέμιδος|160|-6":-1.7293,"Ειρήνης|218|-13":-2.87008,"Αγίου Σπυρίδωνος|136|-110":1.7352,"Ρήγα Φεραίου|48|-95":-1.28587,"Κυψέλης|-255|-180":-2.11275,"Παναγίας|122|146":-2.82357,"Παναγίας|161|60":-2.07442,"Παναγίας|29|186":-2.64014,"Ελευθερίας|659|-923":-.57049,"Ελευθερίας|585|-987":-.81267,"Ελευθερίας|745|-877":-.47696,"Τεύκρου Ανθία|2112|349":-.04261,"Τεύκρου Ανθία|2016|346":.00437,"Τεύκρου Ανθία|2209|354":-.05148}[[e[0],t,n].join(`|`)],rank:r?72:35,cls:`st`,lo:0,hi:r?.8:1.7}))),u_();let c=new Set(e.poi.map(e=>e.n)),l=``;setInterval(()=>{let e=[];for(let t of Xg.entities.values())t.kind===`venue`&&t.props[`πηγή θέσης`]&&t.label&&!c.has(t.label)&&e.push({n:t.label,x:ou(t.lon),z:su(t.lat),rank:37,cls:`mark`,lo:0,hi:1.1,pad:9});let t=e.map(e=>e.n).join(`|`);t!==l&&(l=t,e_.add(`fresh`,e))},4e3)}).catch(()=>{}),Xg.onEntity.push(e=>{t_.isLive&&Zg.set(e)}),Xg.onDrop.push(e=>{t_.isLive&&Zg.drop(e)}),Xg.onEnv.push(e=>{e===`radar`&&r_()}),Zg.show=e=>{let t=Sd(e.e);return!t||t.on||e.e.id===Zg.selected},Xg.start(),Zg.load().catch(()=>{});var b_=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},x_={snow:0,wet:0,cloud:.3,precip:0,snowf:0,vis:16e3},S_={snow:{wx:`snow`,snowMmH:3,precipMmH:2,cloud:.72,visibilityM:11e3,snowDepthM:.15,tempC:-3,windMps:5},rain:{wx:`rain`,precipMmH:5,rainMmH:5,cloud:1,visibilityM:8e3,tempC:11,windMps:7},fog:{wx:`fog`,visibilityM:700,cloud:1,tempC:8,windMps:1},spring:{cloud:.25},summer:{cloud:.2},autumn:{cloud:.2}},C_=.5,w_=[.1,.06,.05,.05,.08,.2,.46,.78,.84,.66,.58,.6,.64,.64,.7,.8,.9,.92,.76,.58,.46,.38,.28,.18],T_=0;function E_(e){let t={...t_.weather()??{},...t_.preview?S_[t_.preview]:{}},r=t_.env(`forecast`),i=t_.lightTime(),a=1-Math.exp(-e*1.2),o=dp(i),s=(r?.historyDays??[]).slice(-5).reduce((e,t)=>e+(t.snowMm??t.snow??0),0),c=t.snowDepthM??0,l=(t.snowMmH??0)>0||t.wx===`snow`,u=t_.preview&&t_.preview!==`snow`?0:Math.max(b_(0,.07,c),l&&(t.tempC??5)<1?.35:0,c>0?Math.min(.5,s/80):0),d=(t.precipMmH??0)<.2?0:t.precipMmH,f=l?.25:Math.min(1,d>0?.55+d*.15:t.wx===`rain`||t.wx===`thunder`?.5:0);x_.snow+=(u-x_.snow)*a,x_.wet+=(f-x_.wet)*(f>x_.wet?a:a*.15),x_.cloud+=((t.cloud??.3)-x_.cloud)*a,x_.vis+=((t.visibilityM??16e3)-x_.vis)*a;let p=t_.preview===`spring`?{leaf:.7,autumn:0,spring:1,grass:.9}:t_.preview===`summer`?{leaf:1,autumn:0,spring:0,grass:1}:t_.preview===`autumn`?{leaf:.95,autumn:1,spring:0,grass:.8}:t_.preview===`snow`?{leaf:0,autumn:1,spring:0,grass:.2}:o,m=up(i,{...t,cloud:x_.cloud,visibilityM:x_.vis},{...p,snow:x_.snow,wet:x_.wet});$.night=m.night,$.soft=1-b_(-1,9,m.alt),$.exposure=(1.16+.55*(1-b_(2,30,m.alt))+.2*b_(0,-10,m.alt)+.3*b_(-6,1,m.alt)*(1-b_(6,18,m.alt)))*(n.exposure??1),Z.uHour.value=Su(i),$g.rain=l?0:Math.min(1,d>0?.25+d*.11:t.wx===`rain`||t.wx===`thunder`?.22:0),$g.snow=l?Math.min(1,.25+(t.snowMmH??.5)*.2):0;let h=t_.env(`lightning`);$g.lightning=t_.preview?0:t.wx===`thunder`||h?.active?1:0;let g=t_.env(`tide`);Z.uTide.value+=((g?.levelMsl??0)-Z.uTide.value)*a;let _=t_.env(`sea`);_?.waveM!=null&&!t_.preview&&(Z.uWave.value=Math.min(1,Z.uWave.value*.5+_.waveM*.2));let v=Su(t_.now()),y=Math.floor(v),b=w_[y%24]+(w_[(y+1)%24]-w_[y%24])*(v-y),x=new Date(t_.now()).getDay();C_+=(b*(x===0||x===6?.78:1)-C_)*a;let S=0,C=0;for(let e of Xg.entities.values())e.kind===`roadsegment`&&typeof e.props.ratio==`number`&&(S+=e.props.ratio,C++);Z.uTraffic.value=C>5?C_*.5+(1.15-S/C)*.6:C_,Z.uTrafficOn.value=+!!Ed(`traffic`).on,Z.uXray.value+=(Zg.xray-Z.uXray.value)*(1-Math.exp(-e*4)),$g.update(e,t)}$.onFrame.push((e,t)=>{if(t_.tick(e),E_(e),Zg.update(t,e,Xg.skew),n_.update(),Qg.update(e),e_.update(),p_.tick(t),($.city.loadedOnce||t>6500&&$.city.stats().tiles>=45)&&!zg.classList.contains(`out`)?D_(7):zg.classList.contains(`out`)||Hg(.5+.5*Math.min(1,$.city.stats().tiles/70)),t-T_>1500){T_=t;let e=$.rig.goal,n=`#${e.x.toFixed(0)},${e.z.toFixed(0)},${e.dist.toFixed(0)},${((e.az%360+360)%360).toFixed(0)},${e.tilt.toFixed(0)}`;n!==location.hash&&!p_.ambient&&zg.classList.contains(`out`)&&history.replaceState(null,``,n)}});function D_(e){zg.classList.add(`out`),setTimeout(()=>zg.remove(),1400),Yg||$.rig.flyTo(qg,e),setTimeout(()=>p_.welcome(),Yg?2500:5200)}setTimeout(()=>{zg.classList.contains(`out`)||D_(2.5)},15e3);var O_=e=>{let t=Kg.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]},k_=0;Kg.addEventListener(`pointermove`,e=>{if(e.buttons||performance.now()-k_<40)return;k_=performance.now();let[t,n]=O_(e),r=Qg.pick(t,n),i=r?null:Zg.pick(t,n,$.rig.cam,Kg.clientWidth,Kg.clientHeight);Qg.hover=r?.id??null,Zg.hover=i?.e.id??null,Kg.classList.toggle(`hit`,!!(r||i)||j_.hover(t,n)),Kg.title=r?r.ev?.title??r.e?.label??``:i?i.e.label:``}),Kg.addEventListener(`click`,e=>{if($.rig.wasDrag)return;d_.mark(null);let[t,n]=O_(e);if(j_.click(t,n))return;let r=Qg.pick(t,n);if(r){p_.select({t:r.ev?`event`:`entity`,id:r.id});return}let i=Zg.pick(t,n,$.rig.cam,Kg.clientWidth,Kg.clientHeight);if(i){p_.select({t:`entity`,id:i.e.id});return}let a=$.mpp<5?$.rig.ray(e.clientX,e.clientY):null,o=a?$.city.pick(a):null,s=a?o_.pick(a):null;if(s&&(!o||s.dist<=a.origin.distanceTo(o.point)))p_.select({t:`building`,name:s.m.n,x:(s.m.b[0]+s.m.b[2])/2,z:(s.m.b[1]+s.m.b[3])/2,top:s.m.b[5],base:s.m.b[4],kick:s.m.s?`Under construction`:`Approved, not yet built`,prov:o_.credit?`Form: ${o_.credit}`:void 0,rec:{d:s.m.p}});else if(o)p_.select({t:`building`,id:o.id,name:o.name,x:o.x,z:o.z,top:o.top,base:o.base});else{let t=$.city.ground($.rig.ray(e.clientX,e.clientY)),n=t&&$.mpp<1.5?d_.lot(t.x,t.z):null;if(!n)return p_.select(null);let[r,i,a]=n.lot;p_.select({t:`building`,name:`${Y(`Plot`)} ${r}`,x:t.x,z:t.z,top:t.y,base:t.y,kick:Y(`Land Registry`),prov:Y(`Land Registry open data, CC BY 4.0. Not an official copy.`),rec:{k:[[Y(`Area`),`${i.toLocaleString(`el`)} m²`],[Y(`Sheet/plan and number`),a],[Y(`Planning zone`),n.zone]].filter(e=>e[1])}}),d_.mark(n.lot)}}),Kg.addEventListener(`dblclick`,e=>{let t=$.city.ground($.rig.ray(e.clientX,e.clientY)),[n,r]=O_(e),i=Zg.pick(n,r,$.rig.cam,Kg.clientWidth,Kg.clientHeight);$.rig.walk?t&&t.distanceTo($.rig.cam.position)<160&&!m_.hit(t.x,t.z)&&($.rig.walk.to=[t.x,t.z]):i?(p_.select({t:`entity`,id:i.e.id}),p_.follow()):t&&$.rig.flyTo({x:t.x,z:t.z,dist:Math.max(40,$.rig.goal.dist*.5)})}),Kg.addEventListener(`webglcontextlost`,e=>{e.preventDefault();try{sessionStorage.setItem(`lb.lost`,String(+(Wg(`lost`)??0)+1)),sessionStorage.removeItem(`lb.force`)}catch{}setTimeout(()=>location.reload(),1200)}),Lg($),Wh($),p_.notes=new Iu($,p_);var A_=new ih($,{cars:()=>y_.traffic?.cars??[],rain:()=>$g.rain,now:()=>{let e=t_.weather()??{},t=t_.lightTime();return{hour:Su(t),month:new Date(t).getMonth()+1,temp:e.tempC??20,wind:e.windMps??2}}});p_.hear(A_);var j_=new bh($,A_,h_,g_,()=>{let e=t_.weather()??{},t=Su(t_.lightTime());return{hour:t,minute:Math.floor(t%1*60),temp:e.tempC??20,wx:e.wx??``,cloud:e.cloud??.3}},()=>({places:[...Xg.entities.values()].filter(e=>e.kind===`venue`&&e.props[`πηγή θέσης`]).map(e=>({n:e.label??``,kind:String(e.props.είδος??``),info:e.props.info,x:ou(e.lon),z:su(e.lat)})),street:(e,t)=>{let n=null,r=70;for(let i of l_){let a=Math.hypot(i.x-e,i.z-t);a<r&&(r=a,n=i)}return n?.n??null}}));$.start(),window.lb={e:$,U:Z,live:Xg,fleet:Zg,world:Qg,app:p_,clock:t_,labels:e_,weather:$g,walk:m_,people:h_,cars:y_,cats:g_,sound:A_,meet:j_};