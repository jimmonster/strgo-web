/*
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ff=0,Eu=1,Of=2;var da=1,Bf=2,Ai=3,li=0,Rn=1,Te=2,qi=0,Bs=1,fa=2,wu=3,Tu=4,zf=5,ds=100,kf=101,Hf=102,Vf=103,Gf=104,Wf=200,Xf=201,qf=202,Yf=203,Tc=204,Ac=205,Zf=206,Kf=207,Jf=208,$f=209,jf=210,Qf=211,tp=212,ep=213,np=214,sl=0,rl=1,ol=2,zs=3,al=4,cl=5,ll=6,hl=7,ul=0,ip=1,sp=2,Yi=0,rp=1,op=2,ap=3,dl=4,cp=5,lp=6,hp=7;var Au=300,Ks=301,Js=302,fl=303,pl=304,pa=306,Rc=1e3,us=1001,Cc=1002,Pn=1003,up=1004;var ma=1005;var hi=1006,ml=1007;var ys=1008;var fi=1009,Ru=1010,Cu=1011,Jr=1012,gl=1013,xs=1014,pi=1015,$r=1016,_l=1017,yl=1018,jr=1020,Pu=35902,Iu=35899,Du=1021,Lu=1022,$n=1023,Ur=1026,Qr=1027,xl=1028,vl=1029,Uu=1030,bl=1031;var Ml=1033,ga=33776,_a=33777,ya=33778,xa=33779,Sl=35840,El=35841,wl=35842,Tl=35843,Al=36196,Rl=37492,Cl=37496,Pl=37808,Il=37809,Dl=37810,Ll=37811,Ul=37812,Nl=37813,Fl=37814,Ol=37815,Bl=37816,zl=37817,kl=37818,Hl=37819,Vl=37820,Gl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Kl=36285,Jl=36286;var Oo=2300,Pc=2301,wc=2302,uu=2400,du=2401,fu=2402;var dp=3200,fp=3201;var $l=0,pp=1,Zi="",Tn="srgb",ks="srgb-linear",Bo="linear",Ie="srgb";var Os=7680;var pu=519,mp=512,gp=513,_p=514,Nu=515,yp=516,xp=517,vp=518,bp=519,mu=35044,mi=35048;var Fu="300 es",ci=2e3,zo=2001;var bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qd=1234567,Lo=Math.PI/180,Nr=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Ou(i,t){return(i%t+t)%t}function v0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function b0(i,t,e){return i!==t?(e-i)/(t-i):0}function Uo(i,t,e){return(1-e)*i+e*t}function M0(i,t,e,n){return Uo(i,t,1-Math.exp(-e*n))}function S0(i,t=1){return t-Math.abs(Ou(i,t*2)-t)}function E0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function w0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function T0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function A0(i,t){return i+Math.random()*(t-i)}function R0(i){return i*(.5-Math.random())}function C0(i){i!==void 0&&(Qd=i);let t=Qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function P0(i){return i*Lo}function I0(i){return i*Nr}function D0(i){return(i&i-1)===0&&i!==0}function L0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function U0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function N0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ir(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ln={DEG2RAD:Lo,RAD2DEG:Nr,generateUUID:$s,clamp:de,euclideanModulo:Ou,mapLinear:v0,inverseLerp:b0,lerp:Uo,damp:M0,pingpong:S0,smoothstep:E0,smootherstep:w0,randInt:T0,randFloat:A0,randFloatSpread:R0,seededRandom:C0,degToRad:P0,radToDeg:I0,isPowerOfTwo:D0,ceilPowerOfTwo:L0,floorPowerOfTwo:U0,setQuaternionFromProperEuler:N0,normalize:wn,denormalize:Ir},At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*_,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let w=Math.sqrt(S),C=Math.atan2(w,p*E);g=Math.sin(g*C)/w,a=Math.sin(a*C)/w}let M=a*E;if(c=c*g+d*M,l=l*g+f*M,h=h*g+m*M,u=u*g+_*M,g===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bh.copy(this).projectOnVector(t),this.sub(Bh)}reflect(t){return this.sub(Bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bh=new H,tf=new Kn,le=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],E=s[1],S=s[4],M=s[7],w=s[2],C=s[5],v=s[8];return r[0]=o*_+a*E+c*w,r[3]=o*g+a*S+c*C,r[6]=o*p+a*M+c*v,r[1]=l*_+h*E+u*w,r[4]=l*g+h*S+u*C,r[7]=l*p+h*M+u*v,r[2]=d*_+f*E+m*w,r[5]=d*g+f*S+m*C,r[8]=d*p+f*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zh.makeScale(t,e)),this}rotate(t){return this.premultiply(zh.makeRotation(-t)),this}translate(t,e){return this.premultiply(zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zh=new le;function Bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=ko("canvas");return i.style.display="block",i}var ef={};function Fr(i){i in ef||(ef[i]=!0,console.warn(i))}function Sp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nf=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F0(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var be=F0();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,Ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=ko("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},O0=0,Or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kh(s[o].image)):r.push(kh(s[o]))}else r=kh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var B0=0,Hh=new H,In=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,s=us,r=hi,o=ys,a=$n,c=fi,l=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=$s(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rc:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rc:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Au;In.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(f+1)/2,w=(p+1)/2,C=(h+d)/4,v=(u+_)/4,R=(m+g)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=C/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=R/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new In(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ho=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),tc.subVectors(this.max,Eo),xr.subVectors(t.a,Eo),vr.subVectors(t.b,Eo),br.subVectors(t.c,Eo),ss.subVectors(vr,xr),rs.subVectors(br,vr),Ls.subVectors(xr,br);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ls.z,Ls.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ls.z,0,-Ls.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ls.y,Ls.x,0];return!Vh(e,xr,vr,br,tc)||(e=[1,0,0,0,1,0,0,0,1],!Vh(e,xr,vr,br,tc))?!1:(ec.crossVectors(ss,rs),e=[ec.x,ec.y,ec.z],Vh(e,xr,vr,br,tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new H,new H,new H,new H,new H,new H,new H,new H],ri=new H,Qa=new Si,xr=new H,vr=new H,br=new H,ss=new H,rs=new H,Ls=new H,Eo=new H,tc=new H,ec=new H,Us=new H;function Vh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=t.dot(Us),l=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var z0=new Si,wo=new H,Gh=new H,Ei=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):z0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Gh)),this.expandByPoint(wo.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bi=new H,Wh=new H,nc=new H,os=new H,Xh=new H,ic=new H,qh=new H,Gi=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wh.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),os.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nc),a=os.dot(this.direction),c=-os.dot(nc),l=os.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wh).addScaledVector(nc,d),f}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){Xh.subVectors(e,t),ic.subVectors(n,t),qh.crossVectors(Xh,ic);let o=this.direction.dot(qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);let c=a*this.direction.dot(ic.crossVectors(os,ic));if(c<0)return null;let l=a*this.direction.dot(Xh.cross(os));if(l<0||c+l>o)return null;let h=-a*os.dot(qh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k0,t,H0)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),as.crossVectors(n,On),as.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),as.crossVectors(n,On)),as.normalize(),sc.crossVectors(On,as),s[0]=as.x,s[4]=sc.x,s[8]=On.x,s[1]=as.y,s[5]=sc.y,s[9]=On.y,s[2]=as.z,s[6]=sc.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],E=n[3],S=n[7],M=n[11],w=n[15],C=s[0],v=s[4],R=s[8],x=s[12],b=s[1],T=s[5],k=s[9],G=s[13],q=s[2],Z=s[6],K=s[10],ht=s[14],j=s[3],ct=s[7],bt=s[11],It=s[15];return r[0]=o*C+a*b+c*q+l*j,r[4]=o*v+a*T+c*Z+l*ct,r[8]=o*R+a*k+c*K+l*bt,r[12]=o*x+a*G+c*ht+l*It,r[1]=h*C+u*b+d*q+f*j,r[5]=h*v+u*T+d*Z+f*ct,r[9]=h*R+u*k+d*K+f*bt,r[13]=h*x+u*G+d*ht+f*It,r[2]=m*C+_*b+g*q+p*j,r[6]=m*v+_*T+g*Z+p*ct,r[10]=m*R+_*k+g*K+p*bt,r[14]=m*x+_*G+g*ht+p*It,r[3]=E*C+S*b+M*q+w*j,r[7]=E*v+S*T+M*Z+w*ct,r[11]=E*R+S*k+M*K+w*bt,r[15]=E*x+S*G+M*ht+w*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],E=u*g*l-_*d*l+_*c*f-a*g*f-u*c*p+a*d*p,S=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,M=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,w=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,C=e*E+n*S+s*M+r*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/C;return t[0]=E*v,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*v,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*v,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*v,t[4]=S*v,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*v,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*v,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*v,t[8]=M*v,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*v,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*p+e*a*p)*v,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*v,t[12]=w*v,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*v,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*v,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*v,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,E=c*l,S=c*h,M=c*u,w=n.x,C=n.y,v=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+M)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(f-M)*C,s[5]=(1-(d+p))*C,s[6]=(g+E)*C,s[7]=0,s[8]=(m+S)*v,s[9]=(g-E)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),a=Mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let l=1/r,h=1/o,u=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===ci)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===zo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===ci)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===zo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mr=new H,oi=new xe,k0=new H(0,0,0),H0=new H(1,1,1),as=new H,sc=new H,On=new H,rf=new xe,of=new Kn,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},V0=0,af=new H,Sr=new Kn,zi=new xe,rc=new H,To=new H,G0=new H,W0=new Kn,cf=new H(1,0,0),lf=new H(0,1,0),hf=new H(0,0,1),uf={type:"added"},X0={type:"removed"},Er={type:"childadded",child:null},Yh={type:"childremoved",child:null},Je=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Jn,n=new Kn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new le}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rc.copy(t):rc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(To,rc,this.up):zi.lookAt(rc,To,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(zi),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),Er.child=t,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(X0),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,t,G0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,W0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Je.DEFAULT_UP=new H(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new H,ki=new H,Zh=new H,Hi=new H,wr=new H,Tr=new H,df=new H,Kh=new H,Jh=new H,$h=new H,jh=new Pe,Qh=new Pe,tu=new Pe,hs=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),ki.subVectors(n,e),Zh.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(ki),c=ai.dot(Zh),l=ki.dot(ki),h=ki.dot(Zh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return jh.setScalar(0),Qh.setScalar(0),tu.setScalar(0),jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),ki.subVectors(t,e),ai.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ai.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Tr.subVectors(r,n),Kh.subVectors(t,n);let c=wr.dot(Kh),l=Tr.dot(Kh);if(c<=0&&l<=0)return e.copy(n);Jh.subVectors(t,s);let h=wr.dot(Jh),u=Tr.dot(Jh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(wr,o);$h.subVectors(t,r);let f=wr.dot($h),m=Tr.dot($h);if(m>=0&&f<=m)return e.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Tr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return df.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(df,a);let p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(wr,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},oc={h:0,s:0,l:0};function eu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Ou(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eu(o,r,t+1/3),this.g=eu(o,r,t),this.b=eu(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=Ep[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return be.workingToColorSpace(xn.copy(this),t),Math.round(de(xn.r*255,0,255))*65536+Math.round(de(xn.g*255,0,255))*256+Math.round(de(xn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Tn){be.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(oc);let n=Uo(cs.h,oc.h,e),s=Uo(cs.s,oc.s,e),r=Uo(cs.l,oc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new re;re.NAMES=Ep;var q0=0,ui=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Bs,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},dn=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new H,ac=new At,Y0=0,Ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array),s=wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}};var Vo=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Go=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Z0=0,Yn=new xe,nu=new Je,Ar=new H,Bn=new Si,Ao=new Si,ln=new H,ve=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Go:Vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return nu.lookAt(t),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Bn.min,Ao.min),Bn.expandByPoint(ln),ln.addVectors(Bn.max,Ao.max),Bn.expandByPoint(ln)):(Bn.expandByPoint(Ao.min),Bn.expandByPoint(Ao.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(Ar.fromBufferAttribute(t,l),ln.add(Ar)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new H,c[R]=new H;let l=new H,h=new H,u=new H,d=new At,f=new At,m=new At,_=new H,g=new H;function p(R,x,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,x),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),a[R].add(_),a[x].add(_),a[b].add(_),c[R].add(g),c[x].add(g),c[b].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,x=E.length;R<x;++R){let b=E[R],T=b.start,k=b.count;for(let G=T,q=T+k;G<q;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new H,M=new H,w=new H,C=new H;function v(R){w.fromBufferAttribute(s,R),C.copy(w);let x=a[R];S.copy(x),S.sub(w.multiplyScalar(w.dot(x))).normalize(),M.crossVectors(C,x);let T=M.dot(c[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,T)}for(let R=0,x=E.length;R<x;++R){let b=E[R],T=b.start,k=b.count;for(let G=T,q=T+k;G<q;G+=3)v(t.getX(G+0)),v(t.getX(G+1)),v(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Ne(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ff=new xe,Ns=new Gi,cc=new Ei,pf=new H,lc=new H,hc=new H,uc=new H,iu=new H,dc=new H,mf=new H,fc=new H,Me=class extends Je{constructor(t=new ve,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(iu.fromBufferAttribute(u,t),o?dc.addScaledVector(iu,h):dc.addScaledVector(iu.sub(e),h))}e.add(dc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(cc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(cc,pf)===null||Ns.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(ff.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(ff),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],E=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,w=S;M<w;M+=3){let C=a.getX(M),v=a.getX(M+1),R=a.getX(M+2);s=pc(this,p,t,n,l,h,u,C,v,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let E=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=pc(this,o,t,n,l,h,u,E,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],E=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,w=S;M<w;M+=3){let C=M,v=M+1,R=M+2;s=pc(this,p,t,n,l,h,u,C,v,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let E=g,S=g+1,M=g+2;s=pc(this,o,t,n,l,h,u,E,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function K0(i,t,e,n,s,r,o,a){let c;if(t.side===Rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===li,a),c===null)return null;fc.copy(a),fc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fc);return l<e.near||l>e.far?null:{distance:l,point:fc.clone(),object:i}}function pc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,lc),i.getVertexPosition(c,hc),i.getVertexPosition(l,uc);let h=K0(i,t,e,n,lc,hc,uc,mf);if(h){let u=new H;hs.getBarycoord(mf,lc,hc,uc,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,c,l,u,new At)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,c,l,u,new At)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};hs.getNormal(lc,hc,uc,d.normal),h.face=d,h.barycoord=u}return h}var wi=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function m(_,g,p,E,S,M,w,C,v,R,x){let b=M/v,T=w/R,k=M/2,G=w/2,q=C/2,Z=v+1,K=R+1,ht=0,j=0,ct=new H;for(let bt=0;bt<K;bt++){let It=bt*T-G;for(let vt=0;vt<Z;vt++){let Ot=vt*b-k;ct[_]=Ot*E,ct[g]=It*S,ct[p]=q,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[g]=0,ct[p]=C>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(vt/v),u.push(1-bt/R),ht+=1}}for(let bt=0;bt<R;bt++)for(let It=0;It<v;It++){let vt=d+It+Z*bt,Ot=d+It+Z*(bt+1),Gt=d+(It+1)+Z*(bt+1),Wt=d+(It+1)+Z*bt;c.push(vt,Ot,Wt),c.push(Ot,Gt,Wt),j+=6}a.addGroup(f,j,x),f+=j,d+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function J0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var wp={clone:js,merge:vn},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=J0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wo=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new H,gf=new At,_f=new At,sn=class extends Wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,gf,_f),e.subVectors(_f,gf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rr=-90,Cr=1,Uc=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new sn(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let o=new sn(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let a=new sn(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let c=new sn(Rr,Cr,t,e);c.layers=this.layers,this.add(c);let l=new sn(Rr,Cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xo=class extends In{constructor(t=[],e=Ks,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nc=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:qi});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=hi),new Uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},me=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vs=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Fc=class extends In{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Pn,h=Pn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new xe,yf=new xe,mc=[],xf=new Si,tg=new xe,Ro=new Me,Co=new Ei,Wi=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),xf.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),Co.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),yf.multiplyMatrices(n,Pr),Ro.matrixWorld=yf,Ro.raycast(t,mc);for(let o=0,a=mc.length;o<a;o++){let c=mc[o];c.instanceId=r,c.object=this,e.push(c)}mc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fc(new Float32Array(s*this.count),s,this.count,xl,pi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},su=new H,eg=new H,ng=new le,Zn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=su.subVectors(n,e).cross(eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(su),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ng.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Ei,ig=new At(.5,.5),gc=new H,Hr=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],E=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,p-m,w-E).normalize(),s[1].setComponents(l+o,f+h,p+m,w+E).normalize(),s[2].setComponents(l+a,f+u,p+_,w+S).normalize(),s[3].setComponents(l-a,f-u,p-_,w-S).normalize(),n)s[4].setComponents(c,d,g,M).normalize(),s[5].setComponents(l-c,f-d,p-g,w-M).normalize();else if(s[4].setComponents(l-c,f-d,p-g,w-M).normalize(),e===ci)s[5].setComponents(l+c,f+d,p+g,w+M).normalize();else if(e===zo)s[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=ig.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fs=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oc=new H,Bc=new H,vf=new xe,Po=new Gi,_c=new Ei,ru=new H,bf=new H,Vr=class extends Je{constructor(t=new ve,e=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Oc.fromBufferAttribute(e,s-1),Bc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Oc.distanceTo(Bc);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,t.ray.intersectsSphere(_c)===!1)return;vf.copy(s).invert(),Po.copy(t.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=h.getX(_),E=h.getX(_+1),S=yc(this,t,Po,c,p,E,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=yc(this,t,Po,c,_,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=yc(this,t,Po,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=yc(this,t,Po,c,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Oc.fromBufferAttribute(a,s),Bc.fromBufferAttribute(a,r),e.distanceSqToSegment(Oc,Bc,ru,bf)>n)return;ru.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ru);if(!(l<t.near||l>t.far))return{distance:l,point:bf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Mf=new H,Sf=new H,qo=class extends Vr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Mf.fromBufferAttribute(e,s),Sf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mf.distanceTo(Sf);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zc=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ef=new xe,gu=new Gi,xc=new Ei,vc=new H,Yo=class extends Je{constructor(t=new ve,e=new zc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,t.ray.intersectsSphere(xc)===!1)return;Ef.copy(s).invert(),gu.copy(t.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=l.getX(m);vc.fromBufferAttribute(u,g),wf(vc,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)vc.fromBufferAttribute(u,m),wf(vc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wf(i,t,e,n,s,r,o){let a=gu.distanceSqToPoint(i);if(a<e){let c=new H;gu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends In{constructor(t,e,n=xs,s,r,o,a=Pn,c=Pn,l,h=Ur,u=1){if(h!==Ur&&h!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ko=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Gs=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,h=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},un=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=n/2,p=0;E(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(f,2));function E(){let M=new H,w=new H,C=0,v=(e-t)/n;for(let R=0;R<=r;R++){let x=[],b=R/r,T=b*(e-t)+t;for(let k=0;k<=s;k++){let G=k/s,q=G*c+a,Z=Math.sin(q),K=Math.cos(q);w.x=T*Z,w.y=-b*n+g,w.z=T*K,u.push(w.x,w.y,w.z),M.set(Z,v,K).normalize(),d.push(M.x,M.y,M.z),f.push(G,1-b),x.push(m++)}_.push(x)}for(let R=0;R<s;R++)for(let x=0;x<r;x++){let b=_[x][R],T=_[x+1][R],k=_[x+1][R+1],G=_[x][R+1];(t>0||x!==0)&&(h.push(b,T,G),C+=3),(e>0||x!==r-1)&&(h.push(T,k,G),C+=3)}l.addGroup(p,C,0),p+=C}function S(M){let w=m,C=new At,v=new H,R=0,x=M===!0?t:e,b=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let T=m;for(let k=0;k<=s;k++){let q=k/s*c+a,Z=Math.cos(q),K=Math.sin(q);v.x=x*K,v.y=g*b,v.z=x*Z,u.push(v.x,v.y,v.z),d.push(0,b,0),C.x=Z*.5+.5,C.y=K*.5*b+.5,f.push(C.x,C.y),m++}for(let k=0;k<s;k++){let G=w+k,q=T+k;M===!0?h.push(q,q+1,G):h.push(q+1,q,G),R+=3}l.addGroup(p,R,M===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class i extends un{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gr=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let S=new H,M=new H,w=new H;for(let C=0;C<e.length;C+=3)f(e[C+0],S),f(e[C+1],M),f(e[C+2],w),c(S,M,w,E)}function c(E,S,M,w){let C=w+1,v=[];for(let R=0;R<=C;R++){v[R]=[];let x=E.clone().lerp(M,R/C),b=S.clone().lerp(M,R/C),T=C-R;for(let k=0;k<=T;k++)k===0&&R===C?v[R][k]=x:v[R][k]=x.clone().lerp(b,k/T)}for(let R=0;R<C;R++)for(let x=0;x<2*(C-R)-1;x++){let b=Math.floor(x/2);x%2===0?(d(v[R][b+1]),d(v[R+1][b]),d(v[R][b])):(d(v[R][b+1]),d(v[R+1][b+1]),d(v[R+1][b]))}}function l(E){let S=new H;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(E),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let E=new H;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let M=g(E)/2/Math.PI+.5,w=p(E)/Math.PI+.5;o.push(M,1-w)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){let S=o[E+0],M=o[E+2],w=o[E+4],C=Math.max(S,M,w),v=Math.min(S,M,w);C>.9&&v<.1&&(S<.2&&(o[E+0]+=1),M<.2&&(o[E+2]+=1),w<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,S){let M=E*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function m(){let E=new H,S=new H,M=new H,w=new H,C=new At,v=new At,R=new At;for(let x=0,b=0;x<r.length;x+=9,b+=6){E.set(r[x+0],r[x+1],r[x+2]),S.set(r[x+3],r[x+4],r[x+5]),M.set(r[x+6],r[x+7],r[x+8]),C.set(o[b+0],o[b+1]),v.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),w.copy(E).add(S).add(M).divideScalar(3);let T=g(w);_(C,b+0,E,T),_(v,b+2,S,T),_(R,b+4,M,T)}}function _(E,S,M,w){w<0&&E.x===1&&(o[S]=E.x-1),M.x===0&&M.z===0&&(o[S]=w/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Wr=class i extends Gr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new At:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new xe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kc=class extends Xr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bc=new H,ou=new ku,au=new ku,cu=new ku,qr=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(bc.subVectors(s[0],s[1]).add(s[0]),l=bc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ou.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),au.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),cu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),au.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),cu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ou.calc(c),au.calc(c),cu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function sg(i,t){let e=1-i;return e*e*t}function rg(i,t){return 2*(1-i)*i*t}function og(i,t){return i*i*t}function No(i,t,e,n){return sg(i,t)+rg(i,e)+og(i,n)}function ag(i,t){let e=1-i;return e*e*e*t}function cg(i,t){let e=1-i;return 3*e*e*i*t}function lg(i,t){return 3*(1-i)*i*i*t}function hg(i,t){return i*i*i*t}function Fo(i,t,e,n,s){return ag(i,t)+cg(i,e)+lg(i,n)+hg(i,s)}var Jo=class extends zn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hc=class extends zn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y),Fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends zn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends zn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends zn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends zn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y),No(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tf(a,c.x,l.x,h.x,u.x),Tf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},Af=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:qr,CubicBezierCurve:Jo,CubicBezierCurve3:Hc,EllipseCurve:Xr,LineCurve:$o,LineCurve3:Vc,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Gc,SplineCurve:Qo}),Wc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Af[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Af[s.type]().fromJSON(s))}return this}},ta=class extends Wc{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $o(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jo(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Jo(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Xr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yr=class extends ta{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};function ug(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Tp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=gg(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ea(r,o,e,a,c,l,0),o}function Tp(i,t,e,n,s){let r;if(s===Ag(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rf(o/n|0,i[o],i[o+1],r);return r&&Zr(r,r.next)&&(ia(r),r=r.next),r}function Ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,o){if(!i)return;!o&&r&&bg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?fg(i,n,s,r):dg(i)){t.push(c.i,i.i,l.i),ia(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=pg(Ws(i),t),ea(i,t,e,n,s,r,2)):o===2&&mg(i,t,e,n,s,r):ea(Ws(i),t,e,n,s,r,1);break}}}function dg(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Do(s,a,r,c,o,l,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),p=_u(f,m,t,e,n),E=_u(_,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=E;){if(S.x>=f&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Do(a,h,c,u,l,d,S.x,S.y)&&Ye(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Do(a,h,c,u,l,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Do(a,h,c,u,l,d,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=E;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Do(a,h,c,u,l,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zr(n,s)&&Rp(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return Ws(e)}function mg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Eg(o,a)){let c=Cp(o,a);o=Ws(o,o.next),c=Ws(c,c.next),ea(o,t,e,n,s,r,0),ea(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Tp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Sg(l))}s.sort(_g);for(let r=0;r<s.length;r++)e=yg(s[r],e);return e}function _g(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function yg(i,t){let e=xg(i,t);if(!e)return t;let n=Cp(e,i);return Ws(n,n.next),Ws(e,e.next)}function xg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Zr(i,e))return e;do{if(Zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ap(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&vg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function vg(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function bg(i,t,e,n){let s=i;do s.z===0&&(s.z=_u(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _u(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ap(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Do(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ap(i,t,e,n,s,r,o,a)}function Eg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!wg(i,t)&&(na(i,t)&&na(t,i)&&Tg(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||Zr(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zr(i,t){return i.x===t.x&&i.y===t.y}function Rp(i,t,e,n){let s=Sc(Ye(i,t,e)),r=Sc(Ye(i,t,n)),o=Sc(Ye(e,n,i)),a=Sc(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&Mc(i,e,t)||r===0&&Mc(i,n,t)||o===0&&Mc(e,i,n)||a===0&&Mc(e,t,n))}function Mc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sc(i){return i>0?1:i<0?-1:0}function wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function Tg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cp(i,t){let e=yu(i.i,i.x,i.y),n=yu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rf(i,t,e,n){let s=yu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xu=class{static triangulate(t,e,n=2){return ug(t,e,n)}},Lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cf(t),Pf(n,t);let o=t.length;e.forEach(Cf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Pf(n,e[c]);let a=xu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Cf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Dn=class i extends Gr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xs=class i extends Gr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sa=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let E=p*d-o;for(let S=0;S<l;S++){let M=S*u-r;m.push(M,-E,0),_.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let S=E+l*p,M=E+l*(p+1),w=E+1+l*(p+1),C=E+1+l*p;f.push(S,M,C),f.push(M,w,C)}this.setIndex(f),this.setAttribute("position",new ae(m,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qs=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new H,m=new At;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let E=p+g,S=E,M=E+n+1,w=E+n+2,C=E+1;a.push(S,M,C),a.push(M,w,C)}}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ra=class i extends ve{constructor(t=new Yr([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;Lr.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let E=m[g];Lr.isClockWise(E)===!0&&(m[g]=E.reverse())}let _=Lr.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let E=m[g];f=f.concat(E)}for(let g=0,p=f.length;g<p;g++){let E=f[g];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let g=0,p=_.length;g<p;g++){let E=_[g],S=E[0]+u,M=E[1]+u,w=E[2]+u;n.push(S,M,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Rg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ti=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,E=(s+1)*f+m;o.push(_,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kn=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oa=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xc=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qc=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ec(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=t,a=2*e-n;break;case fu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case du:o=t,c=2*n-e;break;case fu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,E=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*_+.5*m,M=f*g-f*_;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+E*o[l+w]+S*o[c+w]+M*o[u+w];return r}},Zc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Kc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ec(e,this.TimeBufferType),this.values=Ec(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ec(t.times,Array),values:Ec(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case Pc:e=this.InterpolantFactoryMethodLinear;break;case wc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Pc;case this.InterpolantFactoryMethodSmooth:return wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Cg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Pc;var ps=class extends Hn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Oo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Jc.prototype.ValueTypeName="color";var $c=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};$c.prototype.ValueTypeName="number";var jc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},aa=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Hn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Oo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Qc.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pp=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zs=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lu=new xe,If=new H,Df=new H,nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;If.setFromMatrixPosition(t.matrixWorld),e.position.copy(If),Df.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Df),e.updateMatrixWorld(),lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lf=new xe,Io=new H,hu=new H,vu=class extends nl{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Io.setFromMatrixPosition(t.matrixWorld),n.position.copy(Io),hu.copy(n.position),hu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hu),n.updateMatrixWorld(),s.makeTranslation(-Io.x,-Io.y,-Io.z),Lf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf,n.coordinateSystem,n.reversedDepth)}},ca=class extends Kr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},la=class extends Wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bu=class extends nl{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var il=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hu="\\[\\]\\.:\\/",Pg=new RegExp("["+Hu+"]","g"),Vu="[^"+Hu+"]",Ig="[^"+Hu.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Lg=/(WCOD+)?/.source.replace("WCOD",Ig),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Fg=new RegExp("^"+Dg+Lg+Ug+Ng+"$"),Og=["material","materials","bones","map"],Mu=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Mu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rM=new Float32Array(1);var Uf=new xe,ha=class{constructor(t,e,n=0,s=1/0){this.ray=new Gi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uf),this}intersectObject(t,e=!0,n=[]){return Su(t,this,n,e),n.sort(Nf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Su(t[s],this,n,e);return n.sort(Nf),n}};function Nf(i,t){return i.distance-t.distance}function Su(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Su(r[o],t,e,!0)}}var An=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ua=class extends bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Gu(i,t,e,n){let s=Bg(n);switch(e){case Du:return i*t;case xl:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case Uu:return i*t*2/s.components*s.byteLength;case bl:return i*t*2/s.components*s.byteLength;case Lu:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case Tl:return Math.max(i,16)*Math.max(t,8)/4;case Sl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bg(i){switch(i){case fi:case Ru:return{byteLength:1,components:1};case Jr:case Cu:case $r:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case xs:case gl:case pi:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xg(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t_=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,e_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r_=`#ifdef USE_IRIDESCENCE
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
#endif`,o_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,m_=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,g_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,__=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",S_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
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
}`,U_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O_=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,B_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,W_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,X_=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Py=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zy=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qy=`uniform sampler2D t2D;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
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
}`,jy=`#if DEPTH_PACKING == 3200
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
}`,Qy=`#define DISTANCE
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
}`,tx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,cx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,dx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,_x=`#define TOON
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
}`,yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Mx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sx=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:Kg,alphatest_fragment:Jg,alphatest_pars_fragment:$g,aomap_fragment:jg,aomap_pars_fragment:Qg,batching_pars_vertex:t_,batching_vertex:e_,begin_vertex:n_,beginnormal_vertex:i_,bsdfs:s_,iridescence_fragment:r_,bumpmap_pars_fragment:o_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:c_,clipping_planes_pars_vertex:l_,clipping_planes_vertex:h_,color_fragment:u_,color_pars_fragment:d_,color_pars_vertex:f_,color_vertex:p_,common:m_,cube_uv_reflection_fragment:g_,defaultnormal_vertex:__,displacementmap_pars_vertex:y_,displacementmap_vertex:x_,emissivemap_fragment:v_,emissivemap_pars_fragment:b_,colorspace_fragment:M_,colorspace_pars_fragment:S_,envmap_fragment:E_,envmap_common_pars_fragment:w_,envmap_pars_fragment:T_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:B_,envmap_vertex:R_,fog_vertex:C_,fog_pars_vertex:P_,fog_fragment:I_,fog_pars_fragment:D_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:U_,lights_lambert_fragment:N_,lights_lambert_pars_fragment:F_,lights_pars_begin:O_,lights_toon_fragment:z_,lights_toon_pars_fragment:k_,lights_phong_fragment:H_,lights_phong_pars_fragment:V_,lights_physical_fragment:G_,lights_physical_pars_fragment:W_,lights_fragment_begin:X_,lights_fragment_maps:q_,lights_fragment_end:Y_,logdepthbuf_fragment:Z_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:$_,map_fragment:j_,map_pars_fragment:Q_,map_particle_fragment:ty,map_particle_pars_fragment:ey,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:oy,morphtarget_pars_vertex:ay,morphtarget_vertex:cy,normal_fragment_begin:ly,normal_fragment_maps:hy,normal_pars_fragment:uy,normal_pars_vertex:dy,normal_vertex:fy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:_y,iridescence_pars_fragment:yy,opaque_fragment:xy,packing:vy,premultiplied_alpha_fragment:by,project_vertex:My,dithering_fragment:Sy,dithering_pars_fragment:Ey,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:Ry,shadowmap_vertex:Cy,shadowmask_pars_fragment:Py,skinbase_vertex:Iy,skinning_pars_vertex:Dy,skinning_vertex:Ly,skinnormal_vertex:Uy,specularmap_fragment:Ny,specularmap_pars_fragment:Fy,tonemapping_fragment:Oy,tonemapping_pars_fragment:By,transmission_fragment:zy,transmission_pars_fragment:ky,uv_pars_fragment:Hy,uv_pars_vertex:Vy,uv_vertex:Gy,worldpos_vertex:Wy,background_vert:Xy,background_frag:qy,backgroundCube_vert:Yy,backgroundCube_frag:Zy,cube_vert:Ky,cube_frag:Jy,depth_vert:$y,depth_frag:jy,distanceRGBA_vert:Qy,distanceRGBA_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:cx,meshmatcap_vert:lx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:_x,meshtoon_frag:yx,points_vert:xx,points_frag:vx,shadow_vert:bx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:Ex},Ut={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ri={basic:{uniforms:vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:vn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:vn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:vn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:vn([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:vn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:vn([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:vn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:vn([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:vn([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:vn([Ut.lights,Ut.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ri.physical={uniforms:vn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var jl={r:0,b:0,g:0},Qs=new Jn,wx=new xe;function Tx(i,t,e,n,s,r,o){let a=new re(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function _(S){let M=!1,w=m(S);w===null?p(a,c):w&&w.isColor&&(p(w,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let w=m(M);w&&(w.isCubeTexture||w.mapping===pa)?(h===void 0&&(h=new Me(new wi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:js(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,v,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(M.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(Qs)),h.material.toneMapped=be.getTransfer(w.colorSpace)!==Ie,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Me(new sa(2,2),new hn({name:"BackgroundMaterial",uniforms:js(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=be.getTransfer(w.colorSpace)!==Ie,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(jl,zu(i)),n.buffers.color.setClear(jl.r,jl.g,jl.b,M,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:_,addToRenderList:g,dispose:E}}function Ax(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,T,k,G,q){let Z=!1,K=u(G,k,T);r!==K&&(r=K,l(r.object)),Z=f(b,G,k,q),Z&&m(b,G,k,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(b,T,k,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,T,k){let G=k.wireframe===!0,q=n[b.id];q===void 0&&(q={},n[b.id]=q);let Z=q[T.id];Z===void 0&&(Z={},q[T.id]=Z);let K=Z[G];return K===void 0&&(K=d(c()),Z[G]=K),K}function d(b){let T=[],k=[],G=[];for(let q=0;q<e;q++)T[q]=0,k[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:k,attributeDivisors:G,object:b,attributes:{},index:null}}function f(b,T,k,G){let q=r.attributes,Z=T.attributes,K=0,ht=k.getAttributes();for(let j in ht)if(ht[j].location>=0){let bt=q[j],It=Z[j];if(It===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(It=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(It=b.instanceColor)),bt===void 0||bt.attribute!==It||It&&bt.data!==It.data)return!0;K++}return r.attributesNum!==K||r.index!==G}function m(b,T,k,G){let q={},Z=T.attributes,K=0,ht=k.getAttributes();for(let j in ht)if(ht[j].location>=0){let bt=Z[j];bt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor));let It={};It.attribute=bt,bt&&bt.data&&(It.data=bt.data),q[j]=It,K++}r.attributes=q,r.attributesNum=K,r.index=G}function _(){let b=r.newAttributes;for(let T=0,k=b.length;T<k;T++)b[T]=0}function g(b){p(b,0)}function p(b,T){let k=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;k[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),q[b]!==T&&(i.vertexAttribDivisor(b,T),q[b]=T)}function E(){let b=r.newAttributes,T=r.enabledAttributes;for(let k=0,G=T.length;k<G;k++)T[k]!==b[k]&&(i.disableVertexAttribArray(k),T[k]=0)}function S(b,T,k,G,q,Z,K){K===!0?i.vertexAttribIPointer(b,T,k,q,Z):i.vertexAttribPointer(b,T,k,G,q,Z)}function M(b,T,k,G){_();let q=G.attributes,Z=k.getAttributes(),K=T.defaultAttributeValues;for(let ht in Z){let j=Z[ht];if(j.location>=0){let ct=q[ht];if(ct===void 0&&(ht==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),ht==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),ct!==void 0){let bt=ct.normalized,It=ct.itemSize,vt=t.get(ct);if(vt===void 0)continue;let Ot=vt.buffer,Gt=vt.type,Wt=vt.bytesPerElement,st=Gt===i.INT||Gt===i.UNSIGNED_INT||ct.gpuType===gl;if(ct.isInterleavedBufferAttribute){let dt=ct.data,Mt=dt.stride,Ct=ct.offset;if(dt.isInstancedInterleavedBuffer){for(let St=0;St<j.locationSize;St++)p(j.location+St,dt.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let St=0;St<j.locationSize;St++)g(j.location+St);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let St=0;St<j.locationSize;St++)S(j.location+St,It/j.locationSize,Gt,bt,Mt*Wt,(Ct+It/j.locationSize*St)*Wt,st)}else{if(ct.isInstancedBufferAttribute){for(let dt=0;dt<j.locationSize;dt++)p(j.location+dt,ct.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let dt=0;dt<j.locationSize;dt++)g(j.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let dt=0;dt<j.locationSize;dt++)S(j.location+dt,It/j.locationSize,Gt,bt,It*Wt,It/j.locationSize*dt*Wt,st)}}else if(K!==void 0){let bt=K[ht];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(j.location,bt);break;case 3:i.vertexAttrib3fv(j.location,bt);break;case 4:i.vertexAttrib4fv(j.location,bt);break;default:i.vertexAttrib1fv(j.location,bt)}}}}E()}function w(){R();for(let b in n){let T=n[b];for(let k in T){let G=T[k];for(let q in G)h(G[q].object),delete G[q];delete T[k]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let k in T){let G=T[k];for(let q in G)h(G[q].object),delete G[q];delete T[k]}delete n[b.id]}function v(b){for(let T in n){let k=n[T];if(k[b.id]===void 0)continue;let G=k[b.id];for(let q in G)h(G[q].object),delete G[q];delete k[b.id]}}function R(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function Rx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==$n&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let R=v===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==fi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==pi&&!R)}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:w,maxSamples:C}}function Px(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,S=E*4,M=p.clippingState||null;c.value=M,M=h(m,d,S,f);for(let w=0;w!==S;++w)M[w]=e[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(E,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Ix(i){let t=new WeakMap;function e(o,a){return a===fl?o.mapping=Ks:a===pl&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fl||a===pl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Nc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var eo=4,Ip=[.125,.215,.35,.446,.526,.582],nr=20,Wu=new la,Dp=new re,Xu=null,qu=0,Yu=0,Zu=!1,er=(1+Math.sqrt(5))/2,to=1/er,Lp=[new H(-er,to,0),new H(er,to,0),new H(-to,0,er),new H(to,0,er),new H(0,er,-to),new H(0,er,to),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Dx=new H,eh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dx}=r;Xu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xu,qu,Yu),this._renderer.xr.enabled=Zu,t.scissorTest=!1,Ql(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:$r,format:$n,colorSpace:ks,depthBuffer:!1},s=Up(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Up(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lx(r)),this._blurMaterial=Ux(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,Wu)}_sceneToCubeUV(t,e,n,s,r){let c=new sn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Dp),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new dn({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new Me(new wi,_),p=!1,E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,p=!0):(_.color.copy(Dp),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):M===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let w=this._cubeSize;Ql(s,M*w,S>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ks||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Np());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ql(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Wu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lp[(s-r-1)%Lp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*nr-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let p=[],E=0;for(let v=0;v<nr;++v){let R=v/_,x=Math.exp(-R*R/2);p.push(x),v===0?E+=x:v<g&&(E+=2*x)}for(let v=0;v<p.length;v++)p[v]=p[v]/E;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;let M=this._sizeLods[s],w=3*M*(s>S-eo?s-S+eo:0),C=4*(this._cubeSize-M);Ql(e,w,C,3*M,2*M),c.setRenderTarget(e),c.render(u,Wu)}};function Lx(i){let t=[],e=[],n=[],s=i,r=i-eo+1+Ip.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-eo?c=Ip[o-i+eo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,E=new Float32Array(_*m*f),S=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let C=0;C<f;C++){let v=C%3*2/3-1,R=C>2?0:-1,x=[v,R,0,v+2/3,R,0,v+2/3,R+1,0,v,R,0,v+2/3,R+1,0,v,R+1,0];E.set(x,_*m*C),S.set(d,g*m*C);let b=[C,C,C,C,C,C];M.set(b,p*m*C)}let w=new ve;w.setAttribute("position",new Ne(E,_)),w.setAttribute("uv",new Ne(S,g)),w.setAttribute("faceIndex",new Ne(M,p)),t.push(w),s>eo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Up(i,t,e){let n=new Mi(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ql(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ux(i,t,e){let n=new Float32Array(nr),s=new H(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Np(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Fp(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function sd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Nx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fl||c===pl,h=c===Ks||c===Js;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new eh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new eh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let E=f.array;_=f.version;for(let S=0,M=E.length;S<M;S+=3){let w=E[S+0],C=E[S+1],v=E[S+2];d.push(w,C,C,v,v,w)}}else if(m!==void 0){let E=m.array;_=m.version;for(let S=0,M=E.length/3-1;S<M;S+=3){let w=S+0,C=S+1,v=S+2;d.push(w,C,C,v,v,w)}}else return;let g=new(Bu(d)?Go:Vo)(d,1);g.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Bx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*_[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kx(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let x=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*w*4*u),v=new Ho(C,M,w,u);v.type=pi,v.needsUpdate=!0;let R=S*4;for(let b=0;b<u;b++){let T=g[b],k=p[b],G=E[b],q=M*w*4*b;for(let Z=0;Z<T.count;Z++){let K=Z*R;f===!0&&(s.fromBufferAttribute(T,Z),C[q+K+0]=s.x,C[q+K+1]=s.y,C[q+K+2]=s.z,C[q+K+3]=0),m===!0&&(s.fromBufferAttribute(k,Z),C[q+K+4]=s.x,C[q+K+5]=s.y,C[q+K+6]=s.z,C[q+K+7]=0),_===!0&&(s.fromBufferAttribute(G,Z),C[q+K+8]=s.x,C[q+K+9]=s.y,C[q+K+10]=s.z,C[q+K+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new At(M,w)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var em=new In,Op=new Zo(1,1),nm=new Ho,im=new Lc,sm=new Xo,Bp=[],zp=[],kp=new Float32Array(16),Hp=new Float32Array(9),Vp=new Float32Array(4);function io(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bp[s];if(r===void 0&&(r=new Float32Array(s),Bp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ih(i,t){let e=zp[t];e===void 0&&(e=new Int32Array(t),zp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Vp.set(n),i.uniformMatrix2fv(this.addr,!1,Vp),on(e,n)}}function Yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Hp.set(n),i.uniformMatrix3fv(this.addr,!1,Hp),on(e,n)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;kp.set(n),i.uniformMatrix4fv(this.addr,!1,kp),on(e,n)}}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function Qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Op.compareFunction=Nu,r=Op):r=em,e.setTexture2D(t||r,s)}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||im,s)}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sm,s)}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nm,s)}function av(i){switch(i){case 5126:return Vx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return Kx;case 35667:case 35671:return Jx;case 35668:case 35672:return $x;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}function cv(i,t){i.uniform1fv(this.addr,t)}function lv(i,t){let e=io(t,this.size,2);i.uniform2fv(this.addr,e)}function hv(i,t){let e=io(t,this.size,3);i.uniform3fv(this.addr,e)}function uv(i,t){let e=io(t,this.size,4);i.uniform4fv(this.addr,e)}function dv(i,t){let e=io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fv(i,t){let e=io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pv(i,t){let e=io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mv(i,t){i.uniform1iv(this.addr,t)}function gv(i,t){i.uniform2iv(this.addr,t)}function _v(i,t){i.uniform3iv(this.addr,t)}function yv(i,t){i.uniform4iv(this.addr,t)}function xv(i,t){i.uniform1uiv(this.addr,t)}function vv(i,t){i.uniform2uiv(this.addr,t)}function bv(i,t){i.uniform3uiv(this.addr,t)}function Mv(i,t){i.uniform4uiv(this.addr,t)}function Sv(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||em,r[o])}function Ev(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||im,r[o])}function wv(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sm,r[o])}function Tv(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nm,r[o])}function Av(i){switch(i){case 5126:return cv;case 35664:return lv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return yv;case 5125:return xv;case 36294:return vv;case 36295:return bv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Tv}}var Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=av(e.type)}},$u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Av(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function Gp(i,t){i.seq.push(t),i.map[t.id]=t}function Rv(i,t,e){let n=i.name,s=n.length;for(Ku.lastIndex=0;;){let r=Ku.exec(n),o=Ku.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gp(e,l===void 0?new Ju(a,i,t):new $u(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ju(a),Gp(e,u)),e=u}}}var no=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Rv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cv=37297,Pv=0;function Iv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xp=new le;function Dv(i){be._getMatrix(Xp,be.workingColorSpace,i);let t=`mat3( ${Xp.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Iv(i.getShaderSource(t),a)}else return r}function Lv(i,t){let e=Dv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Uv(i,t){let e;switch(t){case rp:e="Linear";break;case op:e="Reinhard";break;case ap:e="Cineon";break;case dl:e="ACESFilmic";break;case lp:e="AgX";break;case hp:e="Neutral";break;case cp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var th=new H;function Nv(){be.getLuminanceCoefficients(th);let i=th.x.toFixed(4),t=th.y.toFixed(4),e=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Ov(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function va(i){return i!==""}function Yp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(i){return i.replace(zv,Hv)}var kv=new Map;function Hv(i,t){let e=fe[t];if(e===void 0){let n=kv.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qu(e)}var Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(Vv,Gv)}function Gv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===da?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Xv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ks:case Js:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function Yv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ul:t="ENVMAP_BLENDING_MULTIPLY";break;case ip:t="ENVMAP_BLENDING_MIX";break;case sp:t="ENVMAP_BLENDING_ADD";break}return t}function Zv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Kv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Wv(e),l=Xv(e),h=qv(e),u=Yv(e),d=Zv(e),f=Fv(e),m=Ov(r),_=s.createProgram(),g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(va).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(va).join(`
`),p.length>0&&(p+=`
`)):(g=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Yi?Uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Lv("linearToOutputTexel",e.outputColorSpace),Nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),o=Qu(o),o=Yp(o,e),o=Zp(o,e),a=Qu(a),a=Yp(a,e),a=Zp(a,e),o=Kp(o),a=Kp(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+g+o,M=E+p+a,w=Wp(s,s.VERTEX_SHADER,S),C=Wp(s,s.FRAGMENT_SHADER,M);s.attachShader(_,w),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(T){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(w)||"",q=s.getShaderInfoLog(C)||"",Z=k.trim(),K=G.trim(),ht=q.trim(),j=!0,ct=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,C);else{let bt=qp(s,w,"vertex"),It=qp(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+Z+`
`+bt+`
`+It)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(K===""||ht==="")&&(ct=!1);ct&&(T.diagnostics={runnable:j,programLog:Z,vertexShader:{log:K,prefix:g},fragmentShader:{log:ht,prefix:p}})}s.deleteShader(w),s.deleteShader(C),R=new no(s,_),x=Bv(s,_)}let R;this.getUniforms=function(){return R===void 0&&v(this),R};let x;this.getAttributes=function(){return x===void 0&&v(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Cv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=C,this}var Jv=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ed(t),e.set(t,n)),n}},ed=class{constructor(t){this.id=Jv++,this.code=t,this.usedTimes=0}};function $v(i,t,e,n,s,r,o){let a=new Br,c=new td,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,T,k,G){let q=k.fog,Z=G.geometry,K=x.isMeshStandardMaterial?k.environment:null,ht=(x.isMeshStandardMaterial?e:t).get(x.envMap||K),j=ht&&ht.mapping===pa?ht.image.height:null,ct=m[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let bt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,It=bt!==void 0?bt.length:0,vt=0;Z.morphAttributes.position!==void 0&&(vt=1),Z.morphAttributes.normal!==void 0&&(vt=2),Z.morphAttributes.color!==void 0&&(vt=3);let Ot,Gt,Wt,st;if(ct){let Ht=Ri[ct];Ot=Ht.vertexShader,Gt=Ht.fragmentShader}else Ot=x.vertexShader,Gt=x.fragmentShader,c.update(x),Wt=c.getVertexShaderID(x),st=c.getFragmentShaderID(x);let dt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ct=G.isInstancedMesh===!0,St=G.isBatchedMesh===!0,Jt=!!x.map,ue=!!x.matcap,z=!!ht,ce=!!x.aoMap,Vt=!!x.lightMap,wt=!!x.bumpMap,Dt=!!x.normalMap,se=!!x.displacementMap,Lt=!!x.emissiveMap,Bt=!!x.metalnessMap,ne=!!x.roughnessMap,ie=x.anisotropy>0,I=x.clearcoat>0,y=x.dispersion>0,P=x.iridescence>0,W=x.sheen>0,$=x.transmission>0,tt=ie&&!!x.anisotropyMap,V=I&&!!x.clearcoatMap,nt=I&&!!x.clearcoatNormalMap,ot=I&&!!x.clearcoatRoughnessMap,ut=P&&!!x.iridescenceMap,at=P&&!!x.iridescenceThicknessMap,gt=W&&!!x.sheenColorMap,Nt=W&&!!x.sheenRoughnessMap,B=!!x.specularMap,Q=!!x.specularColorMap,_t=!!x.specularIntensityMap,N=$&&!!x.transmissionMap,it=$&&!!x.thicknessMap,pt=!!x.gradientMap,D=!!x.alphaMap,U=x.alphaTest>0,F=!!x.alphaHash,X=!!x.extensions,lt=Yi;x.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Rt={shaderID:ct,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:Gt,defines:x.defines,customVertexShaderID:Wt,customFragmentShaderID:st,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:St,batchingColor:St&&G._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&G.instanceColor!==null,instancingMorph:Ct&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ks,alphaToCoverage:!!x.alphaToCoverage,map:Jt,matcap:ue,envMap:z,envMapMode:z&&ht.mapping,envMapCubeUVHeight:j,aoMap:ce,lightMap:Vt,bumpMap:wt,normalMap:Dt,displacementMap:d&&se,emissiveMap:Lt,normalMapObjectSpace:Dt&&x.normalMapType===pp,normalMapTangentSpace:Dt&&x.normalMapType===$l,metalnessMap:Bt,roughnessMap:ne,anisotropy:ie,anisotropyMap:tt,clearcoat:I,clearcoatMap:V,clearcoatNormalMap:nt,clearcoatRoughnessMap:ot,dispersion:y,iridescence:P,iridescenceMap:ut,iridescenceThicknessMap:at,sheen:W,sheenColorMap:gt,sheenRoughnessMap:Nt,specularMap:B,specularColorMap:Q,specularIntensityMap:_t,transmission:$,transmissionMap:N,thicknessMap:it,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Bs&&x.alphaToCoverage===!1,alphaMap:D,alphaTest:U,alphaHash:F,combine:x.combine,mapUv:Jt&&_(x.map.channel),aoMapUv:ce&&_(x.aoMap.channel),lightMapUv:Vt&&_(x.lightMap.channel),bumpMapUv:wt&&_(x.bumpMap.channel),normalMapUv:Dt&&_(x.normalMap.channel),displacementMapUv:se&&_(x.displacementMap.channel),emissiveMapUv:Lt&&_(x.emissiveMap.channel),metalnessMapUv:Bt&&_(x.metalnessMap.channel),roughnessMapUv:ne&&_(x.roughnessMap.channel),anisotropyMapUv:tt&&_(x.anisotropyMap.channel),clearcoatMapUv:V&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(x.sheenRoughnessMap.channel),specularMapUv:B&&_(x.specularMap.channel),specularColorMapUv:Q&&_(x.specularColorMap.channel),specularIntensityMapUv:_t&&_(x.specularIntensityMap.channel),transmissionMapUv:N&&_(x.transmissionMap.channel),thicknessMapUv:it&&_(x.thicknessMap.channel),alphaMapUv:D&&_(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Dt||ie),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(Jt||D),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:vt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Jt&&x.map.isVideoTexture===!0&&be.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&be.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:X&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&x.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function p(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)b.push(T),b.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(E(b,x),S(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function E(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function S(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){let b=m[x.type],T;if(b){let k=Ri[b];T=wp.clone(k.uniforms)}else T=x.uniforms;return T}function w(x,b){let T;for(let k=0,G=h.length;k<G;k++){let q=h[k];if(q.cacheKey===b){T=q,++T.usedTimes;break}}return T===void 0&&(T=new Kv(i,b,x,r),h.push(T)),T}function C(x){if(--x.usedTimes===0){let b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function v(x){c.remove(x)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:w,releaseProgram:C,releaseShaderCache:v,programs:h,dispose:R}}function jv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Qv),n.length>1&&n.sort(d||$p),s.length>1&&s.sort(d||$p)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function t1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jp,i.set(n,[o])):s>=r.length?(o=new jp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function e1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new re};break;case"SpotLight":e={position:new H,direction:new H,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function n1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i1=0;function s1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r1(i){let t=new e1,e=n1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new xe,o=new xe;function a(l){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,E=0,S=0,M=0,w=0,C=0,v=0;l.sort(s1);for(let x=0,b=l.length;x<b;x++){let T=l[x],k=T.color,G=T.intensity,q=T.distance,Z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=k.r*G,u+=k.g*G,d+=k.b*G;else if(T.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(T.sh.coefficients[K],G);v++}else if(T.isDirectionalLight){let K=t.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ht=T.shadow,j=e.get(T);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=T.shadow.matrix,E++}n.directional[f]=K,f++}else if(T.isSpotLight){let K=t.get(T);K.position.setFromMatrixPosition(T.matrixWorld),K.color.copy(k).multiplyScalar(G),K.distance=q,K.coneCos=Math.cos(T.angle),K.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),K.decay=T.decay,n.spot[_]=K;let ht=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,ht.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[_]=ht.matrix,T.castShadow){let j=e.get(T);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=Z,M++}_++}else if(T.isRectAreaLight){let K=t.get(T);K.color.copy(k).multiplyScalar(G),K.halfWidth.set(T.width*.5,0,0),K.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=K,g++}else if(T.isPointLight){let K=t.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),K.distance=T.distance,K.decay=T.decay,T.castShadow){let ht=T.shadow,j=e.get(T);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,j.shadowCameraNear=ht.camera.near,j.shadowCameraFar=ht.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=T.shadow.matrix,S++}n.point[m]=K,m++}else if(T.isHemisphereLight){let K=t.get(T);K.skyColor.copy(T.color).multiplyScalar(G),K.groundColor.copy(T.groundColor).multiplyScalar(G),n.hemi[p]=K,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==M||R.numSpotMaps!==w||R.numLightProbes!==v)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=v,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=M,R.numSpotMaps=w,R.numLightProbes=v,n.version=i1++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let S=l[p];if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(S.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Qp(i){let t=new r1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qp(i),t.set(s,[a])):r>=o.length?(a=new Qp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function l1(i,t,e){let n=new Hr,s=new At,r=new At,o=new Pe,a=new Xc({depthPacking:fp}),c=new qc,l={},h=e.maxTextureSize,u={[li]:Rn,[Rn]:li,[Te]:Te},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:a1,fragmentShader:c1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Me(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let p=this.type;this.render=function(C,v,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let x=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),k=i.state;k.setBlending(qi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let G=p!==Ai&&this.type===Ai,q=p===Ai&&this.type!==Ai;for(let Z=0,K=C.length;Z<K;Z++){let ht=C[Z],j=ht.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ct=j.getFrameExtents();if(s.multiply(ct),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,j.mapSize.y=r.y)),j.map===null||G===!0||q===!0){let It=this.type!==Ai?{minFilter:Pn,magFilter:Pn}:{};j.map!==null&&j.map.dispose(),j.map=new Mi(s.x,s.y,It),j.map.texture.name=ht.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let bt=j.getViewportCount();for(let It=0;It<bt;It++){let vt=j.getViewport(It);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),k.viewport(o),j.updateMatrices(ht,It),n=j.getFrustum(),M(v,R,j.camera,ht,this.type)}j.isPointLightShadow!==!0&&this.type===Ai&&E(j,R),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(x,b,T)};function E(C,v){let R=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Mi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(v,null,R,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(v,null,R,f,_,null)}function S(C,v,R,x){let b=null,T=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)b=T;else if(b=R.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=b.uuid,G=v.uuid,q=l[k];q===void 0&&(q={},l[k]=q);let Z=q[G];Z===void 0&&(Z=b.clone(),q[G]=Z,v.addEventListener("dispose",w)),b=Z}if(b.visible=v.visible,b.wireframe=v.wireframe,x===Ai?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:u[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=i.properties.get(b);k.light=R}return b}function M(C,v,R,x,b){if(C.visible===!1)return;if(C.layers.test(v.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Ai)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let G=t.update(C),q=C.material;if(Array.isArray(q)){let Z=G.groups;for(let K=0,ht=Z.length;K<ht;K++){let j=Z[K],ct=q[j.materialIndex];if(ct&&ct.visible){let bt=S(C,ct,x,b);C.onBeforeShadow(i,C,v,R,G,bt,j),i.renderBufferDirect(R,null,G,bt,C,j),C.onAfterShadow(i,C,v,R,G,bt,j)}}}else if(q.visible){let Z=S(C,q,x,b);C.onBeforeShadow(i,C,v,R,G,Z,null),i.renderBufferDirect(R,null,G,Z,C,null),C.onAfterShadow(i,C,v,R,G,Z,null)}}let k=C.children;for(let G=0,q=k.length;G<q;G++)M(k[G],v,R,x,b)}function w(C){C.target.removeEventListener("dispose",w);for(let R in l){let x=l[R],b=C.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}var h1={[sl]:rl,[ol]:ll,[al]:hl,[zs]:cl,[rl]:sl,[ll]:ol,[hl]:al,[cl]:zs};function u1(i,t){function e(){let N=!1,it=new Pe,pt=null,D=new Pe(0,0,0,0);return{setMask:function(U){pt!==U&&!N&&(i.colorMask(U,U,U,U),pt=U)},setLocked:function(U){N=U},setClear:function(U,F,X,lt,Rt){Rt===!0&&(U*=lt,F*=lt,X*=lt),it.set(U,F,X,lt),D.equals(it)===!1&&(i.clearColor(U,F,X,lt),D.copy(it))},reset:function(){N=!1,pt=null,D.set(-1,0,0,0)}}}function n(){let N=!1,it=!1,pt=null,D=null,U=null;return{setReversed:function(F){if(it!==F){let X=t.get("EXT_clip_control");F?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),it=F;let lt=U;U=null,this.setClear(lt)}},getReversed:function(){return it},setTest:function(F){F?dt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(F){pt!==F&&!N&&(i.depthMask(F),pt=F)},setFunc:function(F){if(it&&(F=h1[F]),D!==F){switch(F){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}D=F}},setLocked:function(F){N=F},setClear:function(F){U!==F&&(it&&(F=1-F),i.clearDepth(F),U=F)},reset:function(){N=!1,pt=null,D=null,U=null,it=!1}}}function s(){let N=!1,it=null,pt=null,D=null,U=null,F=null,X=null,lt=null,Rt=null;return{setTest:function(Ht){N||(Ht?dt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Ht){it!==Ht&&!N&&(i.stencilMask(Ht),it=Ht)},setFunc:function(Ht,Le,tn){(pt!==Ht||D!==Le||U!==tn)&&(i.stencilFunc(Ht,Le,tn),pt=Ht,D=Le,U=tn)},setOp:function(Ht,Le,tn){(F!==Ht||X!==Le||lt!==tn)&&(i.stencilOp(Ht,Le,tn),F=Ht,X=Le,lt=tn)},setLocked:function(Ht){N=Ht},setClear:function(Ht){Rt!==Ht&&(i.clearStencil(Ht),Rt=Ht)},reset:function(){N=!1,it=null,pt=null,D=null,U=null,F=null,X=null,lt=null,Rt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,E=null,S=null,M=null,w=null,C=null,v=new re(0,0,0),R=0,x=!1,b=null,T=null,k=null,G=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ht=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=ht>=1):j.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=ht>=2);let ct=null,bt={},It=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Ot=new Pe().fromArray(It),Gt=new Pe().fromArray(vt);function Wt(N,it,pt,D){let U=new Uint8Array(4),F=i.createTexture();i.bindTexture(N,F),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<pt;X++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,D,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(it+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return F}let st={};st[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(zs),wt(!1),Dt(Eu),dt(i.CULL_FACE),ce(qi);function dt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Mt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ct(N,it){return u[N]!==it?(i.bindFramebuffer(N,it),u[N]=it,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function St(N,it){let pt=f,D=!1;if(N){pt=d.get(it),pt===void 0&&(pt=[],d.set(it,pt));let U=N.textures;if(pt.length!==U.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let F=0,X=U.length;F<X;F++)pt[F]=i.COLOR_ATTACHMENT0+F;pt.length=U.length,D=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,D=!0);D&&i.drawBuffers(pt)}function Jt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let ue={[ds]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};ue[Vf]=i.MIN,ue[Gf]=i.MAX;let z={[Wf]:i.ZERO,[Xf]:i.ONE,[qf]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[jf]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(N,it,pt,D,U,F,X,lt,Rt,Ht){if(N===qi){_===!0&&(Mt(i.BLEND),_=!1);return}if(_===!1&&(dt(i.BLEND),_=!0),N!==zf){if(N!==g||Ht!==x){if((p!==ds||M!==ds)&&(i.blendEquation(i.FUNC_ADD),p=ds,M=ds),Ht)switch(N){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,S=null,w=null,C=null,v.set(0,0,0),R=0,g=N,x=Ht}return}U=U||it,F=F||pt,X=X||D,(it!==p||U!==M)&&(i.blendEquationSeparate(ue[it],ue[U]),p=it,M=U),(pt!==E||D!==S||F!==w||X!==C)&&(i.blendFuncSeparate(z[pt],z[D],z[F],z[X]),E=pt,S=D,w=F,C=X),(lt.equals(v)===!1||Rt!==R)&&(i.blendColor(lt.r,lt.g,lt.b,Rt),v.copy(lt),R=Rt),g=N,x=!1}function Vt(N,it){N.side===Te?Mt(i.CULL_FACE):dt(i.CULL_FACE);let pt=N.side===Rn;it&&(pt=!pt),wt(pt),N.blending===Bs&&N.transparent===!1?ce(qi):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let D=N.stencilWrite;a.setTest(D),D&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function Dt(N){N!==Ff?(dt(i.CULL_FACE),N!==T&&(N===Eu?i.cullFace(i.BACK):N===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),T=N}function se(N){N!==k&&(K&&i.lineWidth(N),k=N)}function Lt(N,it,pt){N?(dt(i.POLYGON_OFFSET_FILL),(G!==it||q!==pt)&&(i.polygonOffset(it,pt),G=it,q=pt)):Mt(i.POLYGON_OFFSET_FILL)}function Bt(N){N?dt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function ne(N){N===void 0&&(N=i.TEXTURE0+Z-1),ct!==N&&(i.activeTexture(N),ct=N)}function ie(N,it,pt){pt===void 0&&(ct===null?pt=i.TEXTURE0+Z-1:pt=ct);let D=bt[pt];D===void 0&&(D={type:void 0,texture:void 0},bt[pt]=D),(D.type!==N||D.texture!==it)&&(ct!==pt&&(i.activeTexture(pt),ct=pt),i.bindTexture(N,it||st[N]),D.type=N,D.texture=it)}function I(){let N=bt[ct];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(N){Ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ot.copy(N))}function Nt(N){Gt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Gt.copy(N))}function B(N,it){let pt=l.get(it);pt===void 0&&(pt=new WeakMap,l.set(it,pt));let D=pt.get(N);D===void 0&&(D=i.getUniformBlockIndex(it,N.name),pt.set(N,D))}function Q(N,it){let D=l.get(it).get(N);c.get(it)!==D&&(i.uniformBlockBinding(it,D,N.__bindingPointIndex),c.set(it,D))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,bt={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,E=null,S=null,M=null,w=null,C=null,v=new re(0,0,0),R=0,x=!1,b=null,T=null,k=null,G=null,q=null,Ot.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Mt,bindFramebuffer:Ct,drawBuffers:St,useProgram:Jt,setBlending:ce,setMaterial:Vt,setFlipSided:wt,setCullFace:Dt,setLineWidth:se,setPolygonOffset:Lt,setScissorTest:Bt,activeTexture:ne,bindTexture:ie,unbindTexture:I,compressedTexImage2D:y,compressedTexImage3D:P,texImage2D:ut,texImage3D:at,updateUBOMapping:B,uniformBlockBinding:Q,texStorage2D:nt,texStorage3D:ot,texSubImage2D:W,texSubImage3D:$,compressedTexSubImage2D:tt,compressedTexSubImage3D:V,scissor:gt,viewport:Nt,reset:_t}}function d1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,y){return f?new OffscreenCanvas(I,y):ko("canvas")}function _(I,y,P){let W=1,$=ie(I);if(($.width>P||$.height>P)&&(W=P/Math.max($.width,$.height)),W<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let tt=Math.floor(W*$.width),V=Math.floor(W*$.height);u===void 0&&(u=m(tt,V));let nt=y?m(tt,V):u;return nt.width=tt,nt.height=V,nt.getContext("2d").drawImage(I,0,0,tt,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+tt+"x"+V+")."),nt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,y,P,W,$=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let tt=y;if(y===i.RED&&(P===i.FLOAT&&(tt=i.R32F),P===i.HALF_FLOAT&&(tt=i.R16F),P===i.UNSIGNED_BYTE&&(tt=i.R8)),y===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(tt=i.R8UI),P===i.UNSIGNED_SHORT&&(tt=i.R16UI),P===i.UNSIGNED_INT&&(tt=i.R32UI),P===i.BYTE&&(tt=i.R8I),P===i.SHORT&&(tt=i.R16I),P===i.INT&&(tt=i.R32I)),y===i.RG&&(P===i.FLOAT&&(tt=i.RG32F),P===i.HALF_FLOAT&&(tt=i.RG16F),P===i.UNSIGNED_BYTE&&(tt=i.RG8)),y===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(tt=i.RG8UI),P===i.UNSIGNED_SHORT&&(tt=i.RG16UI),P===i.UNSIGNED_INT&&(tt=i.RG32UI),P===i.BYTE&&(tt=i.RG8I),P===i.SHORT&&(tt=i.RG16I),P===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),P===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),P===i.UNSIGNED_INT&&(tt=i.RGB32UI),P===i.BYTE&&(tt=i.RGB8I),P===i.SHORT&&(tt=i.RGB16I),P===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),P===i.UNSIGNED_INT&&(tt=i.RGBA32UI),P===i.BYTE&&(tt=i.RGBA8I),P===i.SHORT&&(tt=i.RGBA16I),P===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&(P===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),y===i.RGBA){let V=$?Bo:be.getTransfer(W);P===i.FLOAT&&(tt=i.RGBA32F),P===i.HALF_FLOAT&&(tt=i.RGBA16F),P===i.UNSIGNED_BYTE&&(tt=V===Ie?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function M(I,y){let P;return I?y===null||y===xs||y===jr?P=i.DEPTH24_STENCIL8:y===pi?P=i.DEPTH32F_STENCIL8:y===Jr&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xs||y===jr?P=i.DEPTH_COMPONENT24:y===pi?P=i.DEPTH_COMPONENT32F:y===Jr&&(P=i.DEPTH_COMPONENT16),P}function w(I,y){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pn&&I.minFilter!==hi?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function C(I){let y=I.target;y.removeEventListener("dispose",C),R(y),y.isVideoTexture&&h.delete(y)}function v(I){let y=I.target;y.removeEventListener("dispose",v),b(y)}function R(I){let y=n.get(I);if(y.__webglInit===void 0)return;let P=I.source,W=d.get(P);if(W){let $=W[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&x(I),Object.keys(W).length===0&&d.delete(P)}n.remove(I)}function x(I){let y=n.get(I);i.deleteTexture(y.__webglTexture);let P=I.source,W=d.get(P);delete W[y.__cacheKey],o.memory.textures--}function b(I){let y=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let $=0;$<y.__webglFramebuffer[W].length;$++)i.deleteFramebuffer(y.__webglFramebuffer[W][$]);else i.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)i.deleteFramebuffer(y.__webglFramebuffer[W]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let P=I.textures;for(let W=0,$=P.length;W<$;W++){let tt=n.get(P[W]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(P[W])}n.remove(I)}let T=0;function k(){T=0}function G(){let I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function q(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function Z(I,y){let P=n.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&P.__version!==I.version){let W=I.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(P,I,y);return}}else I.isExternalTexture&&(P.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+y)}function K(I,y){let P=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&P.__version!==I.version){st(P,I,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+y)}function ht(I,y){let P=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&P.__version!==I.version){st(P,I,y);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+y)}function j(I,y){let P=n.get(I);if(I.version>0&&P.__version!==I.version){dt(P,I,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+y)}let ct={[Rc]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[Cc]:i.MIRRORED_REPEAT},bt={[Pn]:i.NEAREST,[up]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},It={[mp]:i.NEVER,[bp]:i.ALWAYS,[gp]:i.LESS,[Nu]:i.LEQUAL,[_p]:i.EQUAL,[vp]:i.GEQUAL,[yp]:i.GREATER,[xp]:i.NOTEQUAL};function vt(I,y){if(y.type===pi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===hi||y.magFilter===ml||y.magFilter===ma||y.magFilter===ys||y.minFilter===hi||y.minFilter===ml||y.minFilter===ma||y.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ct[y.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ct[y.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ct[y.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,bt[y.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,bt[y.minFilter]),y.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,It[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Pn||y.minFilter!==ma&&y.minFilter!==ys||y.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ot(I,y){let P=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",C));let W=y.source,$=d.get(W);$===void 0&&($={},d.set(W,$));let tt=q(y);if(tt!==I.__cacheKey){$[tt]===void 0&&($[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),$[tt].usedTimes++;let V=$[I.__cacheKey];V!==void 0&&($[I.__cacheKey].usedTimes--,V.usedTimes===0&&x(y)),I.__cacheKey=tt,I.__webglTexture=$[tt].texture}return P}function Gt(I,y,P){return Math.floor(Math.floor(I/P)/y)}function Wt(I,y,P,W){let tt=I.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,P,W,y.data);else{tt.sort((at,gt)=>at.start-gt.start);let V=0;for(let at=1;at<tt.length;at++){let gt=tt[V],Nt=tt[at],B=gt.start+gt.count,Q=Gt(Nt.start,y.width,4),_t=Gt(gt.start,y.width,4);Nt.start<=B+1&&Q===_t&&Gt(Nt.start+Nt.count-1,y.width,4)===Q?gt.count=Math.max(gt.count,Nt.start+Nt.count-gt.start):(++V,tt[V]=Nt)}tt.length=V+1;let nt=i.getParameter(i.UNPACK_ROW_LENGTH),ot=i.getParameter(i.UNPACK_SKIP_PIXELS),ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let at=0,gt=tt.length;at<gt;at++){let Nt=tt[at],B=Math.floor(Nt.start/4),Q=Math.ceil(Nt.count/4),_t=B%y.width,N=Math.floor(B/y.width),it=Q,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,_t,N,it,pt,P,W,y.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,nt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function st(I,y,P){let W=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=i.TEXTURE_3D);let $=Ot(I,y),tt=y.source;e.bindTexture(W,I.__webglTexture,i.TEXTURE0+P);let V=n.get(tt);if(tt.version!==V.__version||$===!0){e.activeTexture(i.TEXTURE0+P);let nt=be.getPrimaries(be.workingColorSpace),ot=y.colorSpace===Zi?null:be.getPrimaries(y.colorSpace),ut=y.colorSpace===Zi||nt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let at=_(y.image,!1,s.maxTextureSize);at=ne(y,at);let gt=r.convert(y.format,y.colorSpace),Nt=r.convert(y.type),B=S(y.internalFormat,gt,Nt,y.colorSpace,y.isVideoTexture);vt(W,y);let Q,_t=y.mipmaps,N=y.isVideoTexture!==!0,it=V.__version===void 0||$===!0,pt=tt.dataReady,D=w(y,at);if(y.isDepthTexture)B=M(y.format===Qr,y.type),it&&(N?e.texStorage2D(i.TEXTURE_2D,1,B,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,B,at.width,at.height,0,gt,Nt,null));else if(y.isDataTexture)if(_t.length>0){N&&it&&e.texStorage2D(i.TEXTURE_2D,D,B,_t[0].width,_t[0].height);for(let U=0,F=_t.length;U<F;U++)Q=_t[U],N?pt&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,Q.width,Q.height,gt,Nt,Q.data):e.texImage2D(i.TEXTURE_2D,U,B,Q.width,Q.height,0,gt,Nt,Q.data);y.generateMipmaps=!1}else N?(it&&e.texStorage2D(i.TEXTURE_2D,D,B,at.width,at.height),pt&&Wt(y,at,gt,Nt)):e.texImage2D(i.TEXTURE_2D,0,B,at.width,at.height,0,gt,Nt,at.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,D,B,_t[0].width,_t[0].height,at.depth);for(let U=0,F=_t.length;U<F;U++)if(Q=_t[U],y.format!==$n)if(gt!==null)if(N){if(pt)if(y.layerUpdates.size>0){let X=Gu(Q.width,Q.height,y.format,y.type);for(let lt of y.layerUpdates){let Rt=Q.data.subarray(lt*X/Q.data.BYTES_PER_ELEMENT,(lt+1)*X/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,lt,Q.width,Q.height,1,gt,Rt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Q.width,Q.height,at.depth,gt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,B,Q.width,Q.height,at.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Q.width,Q.height,at.depth,gt,Nt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,U,B,Q.width,Q.height,at.depth,0,gt,Nt,Q.data)}else{N&&it&&e.texStorage2D(i.TEXTURE_2D,D,B,_t[0].width,_t[0].height);for(let U=0,F=_t.length;U<F;U++)Q=_t[U],y.format!==$n?gt!==null?N?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,Q.width,Q.height,gt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,U,B,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?pt&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,Q.width,Q.height,gt,Nt,Q.data):e.texImage2D(i.TEXTURE_2D,U,B,Q.width,Q.height,0,gt,Nt,Q.data)}else if(y.isDataArrayTexture)if(N){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,D,B,at.width,at.height,at.depth),pt)if(y.layerUpdates.size>0){let U=Gu(at.width,at.height,y.format,y.type);for(let F of y.layerUpdates){let X=at.data.subarray(F*U/at.data.BYTES_PER_ELEMENT,(F+1)*U/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,F,at.width,at.height,1,gt,Nt,X)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,gt,Nt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,at.width,at.height,at.depth,0,gt,Nt,at.data);else if(y.isData3DTexture)N?(it&&e.texStorage3D(i.TEXTURE_3D,D,B,at.width,at.height,at.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,gt,Nt,at.data)):e.texImage3D(i.TEXTURE_3D,0,B,at.width,at.height,at.depth,0,gt,Nt,at.data);else if(y.isFramebufferTexture){if(it)if(N)e.texStorage2D(i.TEXTURE_2D,D,B,at.width,at.height);else{let U=at.width,F=at.height;for(let X=0;X<D;X++)e.texImage2D(i.TEXTURE_2D,X,B,U,F,0,gt,Nt,null),U>>=1,F>>=1}}else if(_t.length>0){if(N&&it){let U=ie(_t[0]);e.texStorage2D(i.TEXTURE_2D,D,B,U.width,U.height)}for(let U=0,F=_t.length;U<F;U++)Q=_t[U],N?pt&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,gt,Nt,Q):e.texImage2D(i.TEXTURE_2D,U,B,gt,Nt,Q);y.generateMipmaps=!1}else if(N){if(it){let U=ie(at);e.texStorage2D(i.TEXTURE_2D,D,B,U.width,U.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Nt,at)}else e.texImage2D(i.TEXTURE_2D,0,B,gt,Nt,at);g(y)&&p(W),V.__version=tt.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function dt(I,y,P){if(y.image.length!==6)return;let W=Ot(I,y),$=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+P);let tt=n.get($);if($.version!==tt.__version||W===!0){e.activeTexture(i.TEXTURE0+P);let V=be.getPrimaries(be.workingColorSpace),nt=y.colorSpace===Zi?null:be.getPrimaries(y.colorSpace),ot=y.colorSpace===Zi||V===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ut=y.isCompressedTexture||y.image[0].isCompressedTexture,at=y.image[0]&&y.image[0].isDataTexture,gt=[];for(let F=0;F<6;F++)!ut&&!at?gt[F]=_(y.image[F],!0,s.maxCubemapSize):gt[F]=at?y.image[F].image:y.image[F],gt[F]=ne(y,gt[F]);let Nt=gt[0],B=r.convert(y.format,y.colorSpace),Q=r.convert(y.type),_t=S(y.internalFormat,B,Q,y.colorSpace),N=y.isVideoTexture!==!0,it=tt.__version===void 0||W===!0,pt=$.dataReady,D=w(y,Nt);vt(i.TEXTURE_CUBE_MAP,y);let U;if(ut){N&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,D,_t,Nt.width,Nt.height);for(let F=0;F<6;F++){U=gt[F].mipmaps;for(let X=0;X<U.length;X++){let lt=U[X];y.format!==$n?B!==null?N?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,X,0,0,lt.width,lt.height,B,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,X,_t,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,X,0,0,lt.width,lt.height,B,Q,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,X,_t,lt.width,lt.height,0,B,Q,lt.data)}}}else{if(U=y.mipmaps,N&&it){U.length>0&&D++;let F=ie(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,D,_t,F.width,F.height)}for(let F=0;F<6;F++)if(at){N?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,gt[F].width,gt[F].height,B,Q,gt[F].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,_t,gt[F].width,gt[F].height,0,B,Q,gt[F].data);for(let X=0;X<U.length;X++){let Rt=U[X].image[F].image;N?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,X+1,0,0,Rt.width,Rt.height,B,Q,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,X+1,_t,Rt.width,Rt.height,0,B,Q,Rt.data)}}else{N?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,B,Q,gt[F]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,_t,B,Q,gt[F]);for(let X=0;X<U.length;X++){let lt=U[X];N?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,X+1,0,0,B,Q,lt.image[F]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,X+1,_t,B,Q,lt.image[F])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),tt.__version=$.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Mt(I,y,P,W,$,tt){let V=r.convert(P.format,P.colorSpace),nt=r.convert(P.type),ot=S(P.internalFormat,V,nt,P.colorSpace),ut=n.get(y),at=n.get(P);if(at.__renderTarget=y,!ut.__hasExternalTextures){let gt=Math.max(1,y.width>>tt),Nt=Math.max(1,y.height>>tt);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,tt,ot,gt,Nt,y.depth,0,V,nt,null):e.texImage2D($,tt,ot,gt,Nt,0,V,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Lt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,$,at.__webglTexture,0,se(y)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,$,at.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(I,y,P){if(i.bindRenderbuffer(i.RENDERBUFFER,I),y.depthBuffer){let W=y.depthTexture,$=W&&W.isDepthTexture?W.type:null,tt=M(y.stencilBuffer,$),V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=se(y);Lt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,tt,y.width,y.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,tt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,I)}else{let W=y.textures;for(let $=0;$<W.length;$++){let tt=W[$],V=r.convert(tt.format,tt.colorSpace),nt=r.convert(tt.type),ot=S(tt.internalFormat,V,nt,tt.colorSpace),ut=se(y);P&&Lt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,ot,y.width,y.height):Lt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,ot,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ot,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(I,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let $=W.__webglTexture,tt=se(y);if(y.depthTexture.format===Ur)Lt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(y.depthTexture.format===Qr)Lt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Jt(I){let y=n.get(I),P=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let W=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",$)};W.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=W}if(I.depthTexture&&!y.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");let W=I.texture.mipmaps;W&&W.length>0?St(y.__webglFramebuffer[0],I):St(y.__webglFramebuffer,I)}else if(P){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=i.createRenderbuffer(),Ct(y.__webglDepthbuffer[W],I,!1);else{let $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,tt)}}else{let W=I.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ct(y.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,y,P){let W=n.get(I);y!==void 0&&Mt(W.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&Jt(I)}function z(I){let y=I.texture,P=n.get(I),W=n.get(y);I.addEventListener("dispose",v);let $=I.textures,tt=I.isWebGLCubeRenderTarget===!0,V=$.length>1;if(V||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=y.version,o.memory.textures++),tt){P.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(y.mipmaps&&y.mipmaps.length>0){P.__webglFramebuffer[nt]=[];for(let ot=0;ot<y.mipmaps.length;ot++)P.__webglFramebuffer[nt][ot]=i.createFramebuffer()}else P.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){P.__webglFramebuffer=[];for(let nt=0;nt<y.mipmaps.length;nt++)P.__webglFramebuffer[nt]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(V)for(let nt=0,ot=$.length;nt<ot;nt++){let ut=n.get($[nt]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Lt(I)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let nt=0;nt<$.length;nt++){let ot=$[nt];P.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[nt]);let ut=r.convert(ot.format,ot.colorSpace),at=r.convert(ot.type),gt=S(ot.internalFormat,ut,at,ot.colorSpace,I.isXRRenderTarget===!0),Nt=se(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,gt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,P.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(P.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),vt(i.TEXTURE_CUBE_MAP,y);for(let nt=0;nt<6;nt++)if(y.mipmaps&&y.mipmaps.length>0)for(let ot=0;ot<y.mipmaps.length;ot++)Mt(P.__webglFramebuffer[nt][ot],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ot);else Mt(P.__webglFramebuffer[nt],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let nt=0,ot=$.length;nt<ot;nt++){let ut=$[nt],at=n.get(ut),gt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,at.__webglTexture),vt(gt,ut),Mt(P.__webglFramebuffer,I,ut,i.COLOR_ATTACHMENT0+nt,gt,0),g(ut)&&p(gt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,W.__webglTexture),vt(nt,y),y.mipmaps&&y.mipmaps.length>0)for(let ot=0;ot<y.mipmaps.length;ot++)Mt(P.__webglFramebuffer[ot],I,y,i.COLOR_ATTACHMENT0,nt,ot);else Mt(P.__webglFramebuffer,I,y,i.COLOR_ATTACHMENT0,nt,0);g(y)&&p(nt),e.unbindTexture()}I.depthBuffer&&Jt(I)}function ce(I){let y=I.textures;for(let P=0,W=y.length;P<W;P++){let $=y[P];if(g($)){let tt=E(I),V=n.get($).__webglTexture;e.bindTexture(tt,V),p(tt),e.unbindTexture()}}}let Vt=[],wt=[];function Dt(I){if(I.samples>0){if(Lt(I)===!1){let y=I.textures,P=I.width,W=I.height,$=i.COLOR_BUFFER_BIT,tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(I),nt=y.length>1;if(nt)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let ot=I.texture.mipmaps;ot&&ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);let at=n.get(y[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,P,W,0,0,P,W,$,i.NEAREST),c===!0&&(Vt.length=0,wt.length=0,Vt.push(i.COLOR_ATTACHMENT0+ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Vt.push(tt),wt.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);let at=n.get(y[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function se(I){return Math.min(s.maxSamples,I.samples)}function Lt(I){let y=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Bt(I){let y=o.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function ne(I,y){let P=I.colorSpace,W=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||P!==ks&&P!==Zi&&(be.getTransfer(P)===Ie?(W!==$n||$!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),y}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=K,this.setTexture3D=ht,this.setTextureCube=j,this.rebindTextures=ue,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Lt}function f1(i,t){function e(n,s=Zi){let r,o=be.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Lu)return i.RGB;if(n===$n)return i.RGBA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===Qr)return i.DEPTH_STENCIL;if(n===xl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Uu)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===ga||n===_a||n===ya||n===xa)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===El||n===wl||n===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Rl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pl||n===Il||n===Dl||n===Ll||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Kl||n===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new sa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new nd,p={},E=e.getContextAttributes(),S=null,M=null,w=[],C=[],v=new At,R=null,x=new sn;x.viewport=new Pe;let b=new sn;b.viewport=new Pe;let T=[x,b],k=new il,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let dt=w[st];return dt===void 0&&(dt=new zr,w[st]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(st){let dt=w[st];return dt===void 0&&(dt=new zr,w[st]=dt),dt.getGripSpace()},this.getHand=function(st){let dt=w[st];return dt===void 0&&(dt=new zr,w[st]=dt),dt.getHandSpace()};function Z(st){let dt=C.indexOf(st.inputSource);if(dt===-1)return;let Mt=w[dt];Mt!==void 0&&(Mt.update(st.inputSource,st.frame,l||o),Mt.dispatchEvent({type:st.type,data:st.inputSource}))}function K(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ht);for(let st=0;st<w.length;st++){let dt=C[st];dt!==null&&(C[st]=null,w[st].disconnect(dt))}G=null,q=null,g.reset();for(let st in p)delete p[st];t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ht),E.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ct=null,St=null;E.depth&&(St=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=E.stencil?Qr:Ur,Ct=E.stencil?jr:xs);let Jt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Mi(d.textureWidth,d.textureHeight,{format:$n,type:fi,depthTexture:new Zo(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mi(f.framebufferWidth,f.framebufferHeight,{format:$n,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(st){for(let dt=0;dt<st.removed.length;dt++){let Mt=st.removed[dt],Ct=C.indexOf(Mt);Ct>=0&&(C[Ct]=null,w[Ct].disconnect(Mt))}for(let dt=0;dt<st.added.length;dt++){let Mt=st.added[dt],Ct=C.indexOf(Mt);if(Ct===-1){for(let Jt=0;Jt<w.length;Jt++)if(Jt>=C.length){C.push(Mt),Ct=Jt;break}else if(C[Jt]===null){C[Jt]=Mt,Ct=Jt;break}if(Ct===-1)break}let St=w[Ct];St&&St.connect(Mt)}}let j=new H,ct=new H;function bt(st,dt,Mt){j.setFromMatrixPosition(dt.matrixWorld),ct.setFromMatrixPosition(Mt.matrixWorld);let Ct=j.distanceTo(ct),St=dt.projectionMatrix.elements,Jt=Mt.projectionMatrix.elements,ue=St[14]/(St[10]-1),z=St[14]/(St[10]+1),ce=(St[9]+1)/St[5],Vt=(St[9]-1)/St[5],wt=(St[8]-1)/St[0],Dt=(Jt[8]+1)/Jt[0],se=ue*wt,Lt=ue*Dt,Bt=Ct/(-wt+Dt),ne=Bt*-wt;if(dt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(ne),st.translateZ(Bt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),St[10]===-1)st.projectionMatrix.copy(dt.projectionMatrix),st.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let ie=ue+Bt,I=z+Bt,y=se-ne,P=Lt+(Ct-ne),W=ce*z/I*ie,$=Vt*z/I*ie;st.projectionMatrix.makePerspective(y,P,W,$,ie,I),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function It(st,dt){dt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(dt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let dt=st.near,Mt=st.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),k.near=b.near=x.near=dt,k.far=b.far=x.far=Mt,(G!==k.near||q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,q=k.far),k.layers.mask=st.layers.mask|6,x.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;let Ct=st.parent,St=k.cameras;It(k,Ct);for(let Jt=0;Jt<St.length;Jt++)It(St[Jt],Ct);St.length===2?bt(k,x,b):k.projectionMatrix.copy(x.projectionMatrix),vt(st,k,Ct)};function vt(st,dt,Mt){Mt===null?st.matrix.copy(dt.matrixWorld):(st.matrix.copy(Mt.matrixWorld),st.matrix.invert(),st.matrix.multiply(dt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(dt.projectionMatrix),st.projectionMatrixInverse.copy(dt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Nr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(st){c=st,d!==null&&(d.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(st){return p[st]};let Ot=null;function Gt(st,dt){if(h=dt.getViewerPose(l||o),m=dt,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ct=!1;Mt.length!==k.cameras.length&&(k.cameras.length=0,Ct=!0);for(let z=0;z<Mt.length;z++){let ce=Mt[z],Vt=null;if(f!==null)Vt=f.getViewport(ce);else{let Dt=u.getViewSubImage(d,ce);Vt=Dt.viewport,z===0&&(t.setRenderTargetTextures(M,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(M))}let wt=T[z];wt===void 0&&(wt=new sn,wt.layers.enable(z),wt.viewport=new Pe,T[z]=wt),wt.matrix.fromArray(ce.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(ce.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),z===0&&(k.matrix.copy(wt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ct===!0&&k.cameras.push(wt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let z=u.getDepthInformation(Mt[0]);z&&z.isValid&&z.texture&&g.init(z,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let z=0;z<Mt.length;z++){let ce=Mt[z].camera;if(ce){let Vt=p[ce];Vt||(Vt=new Ko,p[ce]=Vt);let wt=u.getCameraImage(ce);Vt.sourceTexture=wt}}}}for(let Mt=0;Mt<w.length;Mt++){let Ct=C[Mt],St=w[Mt];Ct!==null&&St!==void 0&&St.update(Ct,dt,l||o)}Ot&&Ot(st,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Wt=new tm;Wt.setAnimationLoop(Gt),this.setAnimationLoop=function(st){Ot=st},this.dispose=function(){}}},tr=new Jn,g1=new xe;function _1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,zu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),S=E.envMap,M=E.envMapRotation;S&&(g.envMap.value=S,tr.copy(M),tr.x*=-1,tr.y*=-1,tr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),g.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(tr)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let M=S.program;n.uniformBlockBinding(E,M)}function l(E,S){let M=s[E.id];M===void 0&&(m(E),M=h(E),s[E.id]=M,E.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(E,w);let C=t.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){let S=u();E.__bindingPointIndex=S;let M=i.createBuffer(),w=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let S=s[E.id],M=E.uniforms,w=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,v=M.length;C<v;C++){let R=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,b=R.length;x<b;x++){let T=R[x];if(f(T,C,x,w)===!0){let k=T.__offset,G=Array.isArray(T.value)?T.value:[T.value],q=0;for(let Z=0;Z<G.length;Z++){let K=G[Z],ht=_(K);typeof K=="number"||typeof K=="boolean"?(T.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,k+q,T.__data)):K.isMatrix3?(T.__data[0]=K.elements[0],T.__data[1]=K.elements[1],T.__data[2]=K.elements[2],T.__data[3]=0,T.__data[4]=K.elements[3],T.__data[5]=K.elements[4],T.__data[6]=K.elements[5],T.__data[7]=0,T.__data[8]=K.elements[6],T.__data[9]=K.elements[7],T.__data[10]=K.elements[8],T.__data[11]=0):(K.toArray(T.__data,q),q+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,S,M,w){let C=E.value,v=S+"_"+M;if(w[v]===void 0)return typeof C=="number"||typeof C=="boolean"?w[v]=C:w[v]=C.clone(),!0;{let R=w[v];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return w[v]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function m(E){let S=E.uniforms,M=0,w=16;for(let v=0,R=S.length;v<R;v++){let x=Array.isArray(S[v])?S[v]:[S[v]];for(let b=0,T=x.length;b<T;b++){let k=x[b],G=Array.isArray(k.value)?k.value:[k.value];for(let q=0,Z=G.length;q<Z;q++){let K=G[q],ht=_(K),j=M%w,ct=j%ht.boundary,bt=j+ct;M+=ct,bt!==0&&w-bt<ht.storage&&(M+=w-bt),k.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=ht.storage}}}let C=M%w;return C>0&&(M+=w-C),E.__size=M,E.__cache={},this}function _(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function g(E){let S=E.target;S.removeEventListener("dispose",g);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var nh=class{constructor(t={}){let{canvas:e=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1;this._outputColorSpace=Tn;let C=0,v=0,R=null,x=-1,b=null,T=new Pe,k=new Pe,G=null,q=new re(0),Z=0,K=e.width,ht=e.height,j=1,ct=null,bt=null,It=new Pe(0,0,K,ht),vt=new Pe(0,0,K,ht),Ot=!1,Gt=new Hr,Wt=!1,st=!1,dt=new xe,Mt=new H,Ct=new Pe,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function ue(){return R===null?j:1}let z=n;function ce(A,Y){return e.getContext(A,Y)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",U,!1),z===null){let Y="webgl2";if(z=ce(Y,A),z===null)throw ce(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Vt,wt,Dt,se,Lt,Bt,ne,ie,I,y,P,W,$,tt,V,nt,ot,ut,at,gt,Nt,B,Q,_t;function N(){Vt=new Fx(z),Vt.init(),B=new f1(z,Vt),wt=new Cx(z,Vt,t,B),Dt=new u1(z,Vt),wt.reversedDepthBuffer&&d&&Dt.buffers.depth.setReversed(!0),se=new zx(z),Lt=new jv,Bt=new d1(z,Vt,Dt,Lt,wt,B,se),ne=new Ix(M),ie=new Nx(M),I=new Xg(z),Q=new Ax(z,I),y=new Ox(z,I,se,Q),P=new Hx(z,y,I,se),at=new kx(z,wt,Bt),nt=new Px(Lt),W=new $v(M,ne,ie,Vt,wt,Q,nt),$=new _1(M,Lt),tt=new t1,V=new o1(Vt),ut=new Tx(M,ne,ie,Dt,P,f,c),ot=new l1(M,P,wt),_t=new y1(z,se,wt,Dt),gt=new Rx(z,Vt,se),Nt=new Bx(z,Vt,se),se.programs=W.programs,M.capabilities=wt,M.extensions=Vt,M.properties=Lt,M.renderLists=tt,M.shadowMap=ot,M.state=Dt,M.info=se}N();let it=new id(M,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(K,ht,!1))},this.getSize=function(A){return A.set(K,ht)},this.setSize=function(A,Y,et=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,ht=Y,e.width=Math.floor(A*j),e.height=Math.floor(Y*j),et===!0&&(e.style.width=A+"px",e.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(K*j,ht*j).floor()},this.setDrawingBufferSize=function(A,Y,et){K=A,ht=Y,j=et,e.width=Math.floor(A*et),e.height=Math.floor(Y*et),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(It)},this.setViewport=function(A,Y,et,rt){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,Y,et,rt),Dt.viewport(T.copy(It).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(vt)},this.setScissor=function(A,Y,et,rt){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,Y,et,rt),Dt.scissor(k.copy(vt).multiplyScalar(j).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(A){Dt.setScissorTest(Ot=A)},this.setOpaqueSort=function(A){ct=A},this.setTransparentSort=function(A){bt=A},this.getClearColor=function(A){return A.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,et=!0){let rt=0;if(A){let J=!1;if(R!==null){let xt=R.texture.format;J=xt===Ml||xt===bl||xt===vl}if(J){let xt=R.texture.type,Pt=xt===fi||xt===xs||xt===Jr||xt===jr||xt===_l||xt===yl,Ft=ut.getClearColor(),kt=ut.getClearAlpha(),jt=Ft.r,Qt=Ft.g,Yt=Ft.b;Pt?(m[0]=jt,m[1]=Qt,m[2]=Yt,m[3]=kt,z.clearBufferuiv(z.COLOR,0,m)):(_[0]=jt,_[1]=Qt,_[2]=Yt,_[3]=kt,z.clearBufferiv(z.COLOR,0,_))}else rt|=z.COLOR_BUFFER_BIT}Y&&(rt|=z.DEPTH_BUFFER_BIT),et&&(rt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",U,!1),ut.dispose(),tt.dispose(),V.dispose(),Lt.dispose(),ne.dispose(),ie.dispose(),P.dispose(),Q.dispose(),_t.dispose(),W.dispose(),it.dispose(),it.removeEventListener("sessionstart",tn),it.removeEventListener("sessionend",si),gn.stop()};function pt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=se.autoReset,Y=ot.enabled,et=ot.autoUpdate,rt=ot.needsUpdate,J=ot.type;N(),se.autoReset=A,ot.enabled=Y,ot.autoUpdate=et,ot.needsUpdate=rt,ot.type=J}function U(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function F(A){let Y=A.target;Y.removeEventListener("dispose",F),X(Y)}function X(A){lt(A),Lt.remove(A)}function lt(A){let Y=Lt.get(A).programs;Y!==void 0&&(Y.forEach(function(et){W.releaseProgram(et)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,et,rt,J,xt){Y===null&&(Y=St);let Pt=J.isMesh&&J.matrixWorld.determinant()<0,Ft=Ja(A,Y,et,rt,J);Dt.setMaterial(rt,Pt);let kt=et.index,jt=1;if(rt.wireframe===!0){if(kt=y.getWireframeAttribute(et),kt===void 0)return;jt=2}let Qt=et.drawRange,Yt=et.attributes.position,pe=Qt.start*jt,Ee=(Qt.start+Qt.count)*jt;xt!==null&&(pe=Math.max(pe,xt.start*jt),Ee=Math.min(Ee,(xt.start+xt.count)*jt)),kt!==null?(pe=Math.max(pe,0),Ee=Math.min(Ee,kt.count)):Yt!=null&&(pe=Math.max(pe,0),Ee=Math.min(Ee,Yt.count));let Ge=Ee-pe;if(Ge<0||Ge===1/0)return;Q.setup(J,rt,Ft,et,kt);let Be,Ce=gt;if(kt!==null&&(Be=I.get(kt),Ce=Nt,Ce.setIndex(Be)),J.isMesh)rt.wireframe===!0?(Dt.setLineWidth(rt.wireframeLinewidth*ue()),Ce.setMode(z.LINES)):Ce.setMode(z.TRIANGLES);else if(J.isLine){let $t=rt.linewidth;$t===void 0&&($t=1),Dt.setLineWidth($t*ue()),J.isLineSegments?Ce.setMode(z.LINES):J.isLineLoop?Ce.setMode(z.LINE_LOOP):Ce.setMode(z.LINE_STRIP)}else J.isPoints?Ce.setMode(z.POINTS):J.isSprite&&Ce.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let $t=J._multiDrawStarts,Zt=J._multiDrawCounts,O=J._multiDrawCount,ft=kt?I.get(kt).bytesPerElement:1,mt=Lt.get(rt).currentProgram.getUniforms();for(let Tt=0;Tt<O;Tt++)mt.setValue(z,"_gl_DrawID",Tt),Ce.render($t[Tt]/ft,Zt[Tt])}else if(J.isInstancedMesh)Ce.renderInstances(pe,Ge,J.count);else if(et.isInstancedBufferGeometry){let $t=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Zt=Math.min(et.instanceCount,$t);Ce.renderInstances(pe,Ge,Zt)}else Ce.render(pe,Ge)};function Rt(A,Y,et){A.transparent===!0&&A.side===Te&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,_n(A,Y,et),A.side=li,A.needsUpdate=!0,_n(A,Y,et),A.side=Te):_n(A,Y,et)}this.compile=function(A,Y,et=null){et===null&&(et=A),p=V.get(et),p.init(Y),S.push(p),et.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),A!==et&&A.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let rt=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xt=J.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){let Ft=xt[Pt];Rt(Ft,et,J),rt.add(Ft)}else Rt(xt,et,J),rt.add(xt)}),p=S.pop(),rt},this.compileAsync=function(A,Y,et=null){let rt=this.compile(A,Y,et);return new Promise(J=>{function xt(){if(rt.forEach(function(Pt){Lt.get(Pt).currentProgram.isReady()&&rt.delete(Pt)}),rt.size===0){J(A);return}setTimeout(xt,10)}Vt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ht=null;function Le(A){Ht&&Ht(A)}function tn(){gn.stop()}function si(){gn.start()}let gn=new tm;gn.setAnimationLoop(Le),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(A){Ht=A,it.setAnimationLoop(A),A===null?gn.stop():gn.start()},it.addEventListener("sessionstart",tn),it.addEventListener("sessionend",si),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(Y),Y=it.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,Y,R),p=V.get(A,S.length),p.init(Y),S.push(p),dt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Gt.setFromProjectionMatrix(dt,ci,Y.reversedDepth),st=this.localClippingEnabled,Wt=nt.init(this.clippingPlanes,st),g=tt.get(A,E.length),g.init(),E.push(g),it.enabled===!0&&it.isPresenting===!0){let xt=M.xr.getDepthSensingMesh();xt!==null&&gr(xt,Y,-1/0,M.sortObjects)}gr(A,Y,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ct,bt),Jt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Jt&&ut.addToRenderList(g,A),this.info.render.frame++,Wt===!0&&nt.beginShadows();let et=p.state.shadowsArray;ot.render(et,A,Y),Wt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=g.opaque,J=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let xt=Y.cameras;if(J.length>0)for(let Pt=0,Ft=xt.length;Pt<Ft;Pt++){let kt=xt[Pt];Oe(rt,J,A,kt)}Jt&&ut.render(A);for(let Pt=0,Ft=xt.length;Pt<Ft;Pt++){let kt=xt[Pt];Ps(g,A,kt,kt.viewport)}}else J.length>0&&Oe(rt,J,A,Y),Jt&&ut.render(A),Ps(g,A,Y);R!==null&&v===0&&(Bt.updateMultisampleRenderTarget(R),Bt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(M,A,Y),Q.resetDefaultState(),x=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],Wt===!0&&nt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function gr(A,Y,et,rt){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)et=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Gt.intersectsSprite(A)){rt&&Ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(dt);let Pt=P.update(A),Ft=A.material;Ft.visible&&g.push(A,Pt,Ft,et,Ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Gt.intersectsObject(A))){let Pt=P.update(A),Ft=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ct.copy(A.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ct.copy(Pt.boundingSphere.center)),Ct.applyMatrix4(A.matrixWorld).applyMatrix4(dt)),Array.isArray(Ft)){let kt=Pt.groups;for(let jt=0,Qt=kt.length;jt<Qt;jt++){let Yt=kt[jt],pe=Ft[Yt.materialIndex];pe&&pe.visible&&g.push(A,Pt,pe,et,Ct.z,Yt)}}else Ft.visible&&g.push(A,Pt,Ft,et,Ct.z,null)}}let xt=A.children;for(let Pt=0,Ft=xt.length;Pt<Ft;Pt++)gr(xt[Pt],Y,et,rt)}function Ps(A,Y,et,rt){let J=A.opaque,xt=A.transmissive,Pt=A.transparent;p.setupLightsView(et),Wt===!0&&nt.setGlobalState(M.clippingPlanes,et),rt&&Dt.viewport(T.copy(rt)),J.length>0&&Is(J,Y,et),xt.length>0&&Is(xt,Y,et),Pt.length>0&&Is(Pt,Y,et),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Oe(A,Y,et,rt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new Mi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?$r:fi,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let xt=p.state.transmissionRenderTarget[rt.id],Pt=rt.viewport||T;xt.setSize(Pt.z*M.transmissionResolutionScale,Pt.w*M.transmissionResolutionScale);let Ft=M.getRenderTarget(),kt=M.getActiveCubeFace(),jt=M.getActiveMipmapLevel();M.setRenderTarget(xt),M.getClearColor(q),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Jt&&ut.render(et);let Qt=M.toneMapping;M.toneMapping=Yi;let Yt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),Wt===!0&&nt.setGlobalState(M.clippingPlanes,rt),Is(A,et,rt),Bt.updateMultisampleRenderTarget(xt),Bt.updateRenderTargetMipmap(xt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Ee=0,Ge=Y.length;Ee<Ge;Ee++){let Be=Y[Ee],Ce=Be.object,$t=Be.geometry,Zt=Be.material,O=Be.group;if(Zt.side===Te&&Ce.layers.test(rt.layers)){let ft=Zt.side;Zt.side=Rn,Zt.needsUpdate=!0,qn(Ce,et,rt,$t,Zt,O),Zt.side=ft,Zt.needsUpdate=!0,pe=!0}}pe===!0&&(Bt.updateMultisampleRenderTarget(xt),Bt.updateRenderTargetMipmap(xt))}M.setRenderTarget(Ft,kt,jt),M.setClearColor(q,Z),Yt!==void 0&&(rt.viewport=Yt),M.toneMapping=Qt}function Is(A,Y,et){let rt=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,xt=A.length;J<xt;J++){let Pt=A[J],Ft=Pt.object,kt=Pt.geometry,jt=Pt.group,Qt=Pt.material;Qt.allowOverride===!0&&rt!==null&&(Qt=rt),Ft.layers.test(et.layers)&&qn(Ft,Y,et,kt,Qt,jt)}}function qn(A,Y,et,rt,J,xt){A.onBeforeRender(M,Y,et,rt,J,xt),A.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(M,Y,et,rt,A,xt),J.transparent===!0&&J.side===Te&&J.forceSinglePass===!1?(J.side=Rn,J.needsUpdate=!0,M.renderBufferDirect(et,Y,rt,J,A,xt),J.side=li,J.needsUpdate=!0,M.renderBufferDirect(et,Y,rt,J,A,xt),J.side=Te):M.renderBufferDirect(et,Y,rt,J,A,xt),A.onAfterRender(M,Y,et,rt,J,xt)}function _n(A,Y,et){Y.isScene!==!0&&(Y=St);let rt=Lt.get(A),J=p.state.lights,xt=p.state.shadowsArray,Pt=J.state.version,Ft=W.getParameters(A,J.state,xt,Y,et),kt=W.getProgramCacheKey(Ft),jt=rt.programs;rt.environment=A.isMeshStandardMaterial?Y.environment:null,rt.fog=Y.fog,rt.envMap=(A.isMeshStandardMaterial?ie:ne).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",F),jt=new Map,rt.programs=jt);let Qt=jt.get(kt);if(Qt!==void 0){if(rt.currentProgram===Qt&&rt.lightsStateVersion===Pt)return _r(A,Ft),Qt}else Ft.uniforms=W.getUniforms(A),A.onBeforeCompile(Ft,M),Qt=W.acquireProgram(Ft,kt),jt.set(kt,Qt),rt.uniforms=Ft.uniforms;let Yt=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Yt.clippingPlanes=nt.uniform),_r(A,Ft),rt.needsLights=vi(A),rt.lightsStateVersion=Pt,rt.needsLights&&(Yt.ambientLightColor.value=J.state.ambient,Yt.lightProbe.value=J.state.probe,Yt.directionalLights.value=J.state.directional,Yt.directionalLightShadows.value=J.state.directionalShadow,Yt.spotLights.value=J.state.spot,Yt.spotLightShadows.value=J.state.spotShadow,Yt.rectAreaLights.value=J.state.rectArea,Yt.ltc_1.value=J.state.rectAreaLTC1,Yt.ltc_2.value=J.state.rectAreaLTC2,Yt.pointLights.value=J.state.point,Yt.pointLightShadows.value=J.state.pointShadow,Yt.hemisphereLights.value=J.state.hemi,Yt.directionalShadowMap.value=J.state.directionalShadowMap,Yt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Yt.spotShadowMap.value=J.state.spotShadowMap,Yt.spotLightMatrix.value=J.state.spotLightMatrix,Yt.spotLightMap.value=J.state.spotLightMap,Yt.pointShadowMap.value=J.state.pointShadowMap,Yt.pointShadowMatrix.value=J.state.pointShadowMatrix),rt.currentProgram=Qt,rt.uniformsList=null,Qt}function Ka(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=no.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function _r(A,Y){let et=Lt.get(A);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.batchingColor=Y.batchingColor,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function Ja(A,Y,et,rt,J){Y.isScene!==!0&&(Y=St),Bt.resetTextureUnits();let xt=Y.fog,Pt=rt.isMeshStandardMaterial?Y.environment:null,Ft=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ks,kt=(rt.isMeshStandardMaterial?ie:ne).get(rt.envMap||Pt),jt=rt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Qt=!!et.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Yt=!!et.morphAttributes.position,pe=!!et.morphAttributes.normal,Ee=!!et.morphAttributes.color,Ge=Yi;rt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ge=M.toneMapping);let Be=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ce=Be!==void 0?Be.length:0,$t=Lt.get(rt),Zt=p.state.lights;if(Wt===!0&&(st===!0||A!==b)){let Ue=A===b&&rt.id===x;nt.setState(rt,A,Ue)}let O=!1;rt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Zt.state.version||$t.outputColorSpace!==Ft||J.isBatchedMesh&&$t.batching===!1||!J.isBatchedMesh&&$t.batching===!0||J.isBatchedMesh&&$t.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&$t.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&$t.instancing===!1||!J.isInstancedMesh&&$t.instancing===!0||J.isSkinnedMesh&&$t.skinning===!1||!J.isSkinnedMesh&&$t.skinning===!0||J.isInstancedMesh&&$t.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$t.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$t.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$t.instancingMorph===!1&&J.morphTexture!==null||$t.envMap!==kt||rt.fog===!0&&$t.fog!==xt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==nt.numPlanes||$t.numIntersection!==nt.numIntersection)||$t.vertexAlphas!==jt||$t.vertexTangents!==Qt||$t.morphTargets!==Yt||$t.morphNormals!==pe||$t.morphColors!==Ee||$t.toneMapping!==Ge||$t.morphTargetsCount!==Ce)&&(O=!0):(O=!0,$t.__version=rt.version);let ft=$t.currentProgram;O===!0&&(ft=_n(rt,Y,J));let mt=!1,Tt=!1,zt=!1,Kt=ft.getUniforms(),te=$t.uniforms;if(Dt.useProgram(ft.program)&&(mt=!0,Tt=!0,zt=!0),rt.id!==x&&(x=rt.id,Tt=!0),mt||b!==A){Dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Kt.setValue(z,"projectionMatrix",A.projectionMatrix),Kt.setValue(z,"viewMatrix",A.matrixWorldInverse);let en=Kt.map.cameraPosition;en!==void 0&&en.setValue(z,Mt.setFromMatrixPosition(A.matrixWorld)),wt.logarithmicDepthBuffer&&Kt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Kt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Tt=!0,zt=!0)}if(J.isSkinnedMesh){Kt.setOptional(z,J,"bindMatrix"),Kt.setOptional(z,J,"bindMatrixInverse");let Ue=J.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Kt.setValue(z,"boneTexture",Ue.boneTexture,Bt))}J.isBatchedMesh&&(Kt.setOptional(z,J,"batchingTexture"),Kt.setValue(z,"batchingTexture",J._matricesTexture,Bt),Kt.setOptional(z,J,"batchingIdTexture"),Kt.setValue(z,"batchingIdTexture",J._indirectTexture,Bt),Kt.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Kt.setValue(z,"batchingColorTexture",J._colorsTexture,Bt));let _e=et.morphAttributes;if((_e.position!==void 0||_e.normal!==void 0||_e.color!==void 0)&&at.update(J,et,ft),(Tt||$t.receiveShadow!==J.receiveShadow)&&($t.receiveShadow=J.receiveShadow,Kt.setValue(z,"receiveShadow",J.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(te.envMap.value=kt,te.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Y.environment!==null&&(te.envMapIntensity.value=Y.environmentIntensity),Tt&&(Kt.setValue(z,"toneMappingExposure",M.toneMappingExposure),$t.needsLights&&$a(te,zt),xt&&rt.fog===!0&&$.refreshFogUniforms(te,xt),$.refreshMaterialUniforms(te,rt,j,ht,p.state.transmissionRenderTarget[A.id]),no.upload(z,Ka($t),te,Bt)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(no.upload(z,Ka($t),te,Bt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Kt.setValue(z,"center",J.center),Kt.setValue(z,"modelViewMatrix",J.modelViewMatrix),Kt.setValue(z,"normalMatrix",J.normalMatrix),Kt.setValue(z,"modelMatrix",J.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let Ue=rt.uniformsGroups;for(let en=0,Oh=Ue.length;en<Oh;en++){let Ds=Ue[en];_t.update(Ds,ft),_t.bind(Ds,ft)}}return ft}function $a(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function vi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,Y,et){let rt=Lt.get(A);rt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Lt.get(A.texture).__webglTexture=Y,Lt.get(A.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:et,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){let et=Lt.get(A);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0};let Fh=z.createFramebuffer();this.setRenderTarget=function(A,Y=0,et=0){R=A,C=Y,v=et;let rt=!0,J=null,xt=!1,Pt=!1;if(A){let kt=Lt.get(A);if(kt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(z.FRAMEBUFFER,null),rt=!1;else if(kt.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(kt.__hasExternalTextures)Bt.rebindTextures(A,Lt.get(A.texture).__webglTexture,Lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(kt.__boundDepthTexture!==Yt){if(Yt!==null&&Lt.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Pt=!0);let Qt=Lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[Y])?J=Qt[Y][et]:J=Qt[Y],xt=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?J=Lt.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[et]:J=Qt,T.copy(A.viewport),k.copy(A.scissor),G=A.scissorTest}else T.copy(It).multiplyScalar(j).floor(),k.copy(vt).multiplyScalar(j).floor(),G=Ot;if(et!==0&&(J=Fh),Dt.bindFramebuffer(z.FRAMEBUFFER,J)&&rt&&Dt.drawBuffers(A,J),Dt.viewport(T),Dt.scissor(k),Dt.setScissorTest(G),xt){let kt=Lt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,et)}else if(Pt){let kt=Y;for(let jt=0;jt<A.textures.length;jt++){let Qt=Lt.get(A.textures[jt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+jt,Qt.__webglTexture,et,kt)}}else if(A!==null&&et!==0){let kt=Lt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,kt.__webglTexture,et)}x=-1},this.readRenderTargetPixels=function(A,Y,et,rt,J,xt,Pt,Ft=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt){Dt.bindFramebuffer(z.FRAMEBUFFER,kt);try{let jt=A.textures[Ft],Qt=jt.format,Yt=jt.type;if(!wt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-rt&&et>=0&&et<=A.height-J&&(A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ft),z.readPixels(Y,et,rt,J,B.convert(Qt),B.convert(Yt),xt))}finally{let jt=R!==null?Lt.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(z.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(A,Y,et,rt,J,xt,Pt,Ft=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt)if(Y>=0&&Y<=A.width-rt&&et>=0&&et<=A.height-J){Dt.bindFramebuffer(z.FRAMEBUFFER,kt);let jt=A.textures[Ft],Qt=jt.format,Yt=jt.type;if(!wt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pe),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ft),z.readPixels(Y,et,rt,J,B.convert(Qt),B.convert(Yt),0);let Ee=R!==null?Lt.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(z.FRAMEBUFFER,Ee);let Ge=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sp(z,Ge,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.deleteBuffer(pe),z.deleteSync(Ge),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,et=0){let rt=Math.pow(2,-et),J=Math.floor(A.image.width*rt),xt=Math.floor(A.image.height*rt),Pt=Y!==null?Y.x:0,Ft=Y!==null?Y.y:0;Bt.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,Pt,Ft,J,xt),Dt.unbindTexture()};let So=z.createFramebuffer(),ja=z.createFramebuffer();this.copyTextureToTexture=function(A,Y,et=null,rt=null,J=0,xt=null){xt===null&&(J!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=J,J=0):xt=0);let Pt,Ft,kt,jt,Qt,Yt,pe,Ee,Ge,Be=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(et!==null)Pt=et.max.x-et.min.x,Ft=et.max.y-et.min.y,kt=et.isBox3?et.max.z-et.min.z:1,jt=et.min.x,Qt=et.min.y,Yt=et.isBox3?et.min.z:0;else{let _e=Math.pow(2,-J);Pt=Math.floor(Be.width*_e),Ft=Math.floor(Be.height*_e),A.isDataArrayTexture?kt=Be.depth:A.isData3DTexture?kt=Math.floor(Be.depth*_e):kt=1,jt=0,Qt=0,Yt=0}rt!==null?(pe=rt.x,Ee=rt.y,Ge=rt.z):(pe=0,Ee=0,Ge=0);let Ce=B.convert(Y.format),$t=B.convert(Y.type),Zt;Y.isData3DTexture?(Bt.setTexture3D(Y,0),Zt=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Bt.setTexture2DArray(Y,0),Zt=z.TEXTURE_2D_ARRAY):(Bt.setTexture2D(Y,0),Zt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let O=z.getParameter(z.UNPACK_ROW_LENGTH),ft=z.getParameter(z.UNPACK_IMAGE_HEIGHT),mt=z.getParameter(z.UNPACK_SKIP_PIXELS),Tt=z.getParameter(z.UNPACK_SKIP_ROWS),zt=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Be.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Be.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,jt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Yt);let Kt=A.isDataArrayTexture||A.isData3DTexture,te=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){let _e=Lt.get(A),Ue=Lt.get(Y),en=Lt.get(_e.__renderTarget),Oh=Lt.get(Ue.__renderTarget);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,en.__webglFramebuffer),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oh.__webglFramebuffer);for(let Ds=0;Ds<kt;Ds++)Kt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(A).__webglTexture,J,Yt+Ds),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(Y).__webglTexture,xt,Ge+Ds)),z.blitFramebuffer(jt,Qt,Pt,Ft,pe,Ee,Pt,Ft,z.DEPTH_BUFFER_BIT,z.NEAREST);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Lt.has(A)){let _e=Lt.get(A),Ue=Lt.get(Y);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,So),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ja);for(let en=0;en<kt;en++)Kt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.__webglTexture,J,Yt+en):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,J),te?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.__webglTexture,xt,Ge+en):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ue.__webglTexture,xt),J!==0?z.blitFramebuffer(jt,Qt,Pt,Ft,pe,Ee,Pt,Ft,z.COLOR_BUFFER_BIT,z.NEAREST):te?z.copyTexSubImage3D(Zt,xt,pe,Ee,Ge+en,jt,Qt,Pt,Ft):z.copyTexSubImage2D(Zt,xt,pe,Ee,jt,Qt,Pt,Ft);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else te?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Zt,xt,pe,Ee,Ge,Pt,Ft,kt,Ce,$t,Be.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(Zt,xt,pe,Ee,Ge,Pt,Ft,kt,Ce,Be.data):z.texSubImage3D(Zt,xt,pe,Ee,Ge,Pt,Ft,kt,Ce,$t,Be):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,pe,Ee,Pt,Ft,Ce,$t,Be.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,pe,Ee,Be.width,Be.height,Ce,Be.data):z.texSubImage2D(z.TEXTURE_2D,xt,pe,Ee,Pt,Ft,Ce,$t,Be);z.pixelStorei(z.UNPACK_ROW_LENGTH,O),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ft),z.pixelStorei(z.UNPACK_SKIP_PIXELS,mt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Tt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zt),xt===0&&Y.generateMipmaps&&z.generateMipmap(Zt),Dt.unbindTexture()},this.initRenderTarget=function(A){Lt.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),Dt.unbindTexture()},this.resetState=function(){C=0,v=0,R=null,Dt.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var rm={type:"change"},od={type:"start"},am={type:"end"},sh=new Gi,om=new Zn,x1=Math.cos(70*Ln.DEG2RAD),an=new H,Un=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rd=1e-6,rh=class extends ua{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:di.ROTATE,TWO:di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Kn,this._lastTargetPosition=new H,this._quat=new Kn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new An,this._sphericalDelta=new An,this._scale=1,this._panOffset=new H,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new H,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b1.bind(this),this._onPointerDown=v1.bind(this),this._onPointerUp=M1.bind(this),this._onContextMenu=C1.bind(this),this._onMouseWheel=w1.bind(this),this._onKeyDown=T1.bind(this),this._onTouchStart=A1.bind(this),this._onTouchMove=R1.bind(this),this._onMouseDown=S1.bind(this),this._onMouseMove=E1.bind(this),this._interceptControlDown=P1.bind(this),this._interceptControlUp=I1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rm),this.update(),this.state=Fe.NONE}update(t=null){let e=this.object.position;an.copy(e).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),e.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=an.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new H(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(sh.origin.copy(this.object.position),sh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sh.direction))<x1?this.object.lookAt(this.target):(om.setFromNormalAndCoplanarPoint(this.object.up,this.target),sh.intersectPlane(om,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>rd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rd||this._lastTargetPosition.distanceToSquared(this.target)>rd?(this.dispatchEvent(rm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){an.setFromMatrixColumn(e,0),an.multiplyScalar(-t),this._panOffset.add(an)}_panUp(t,e){this.screenSpacePanning===!0?an.setFromMatrixColumn(e,1):(an.setFromMatrixColumn(e,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(t),this._panOffset.add(an)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function v1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function b1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function M1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(am),this.state=Fe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function S1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Fe.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(od)}function E1(i){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function w1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(i.preventDefault(),this.dispatchEvent(od),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(am))}function T1(i){this.enabled!==!1&&this._handleKeyDown(i)}function A1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Fe.TOUCH_ROTATE;break;case di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Fe.TOUCH_DOLLY_PAN;break;case di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(od)}function R1(i){switch(this._trackPointer(i),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Fe.NONE}}function C1(i){this.enabled!==!1&&i.preventDefault()}function P1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function I1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var cm=-4.2299999999999995,D1=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[1,-1],[-1,1]],oh=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function lm(i){let t=Array.from({length:2405},(c,l)=>({x:-5.875+l%65*.235,z:cm+Math.floor(l/65)*.235})),e=new Int8Array(t.length*8);function n(c,l){let h=Math.max(1,Math.ceil(oh(c,l)/.085));for(let u=1;u<=h;u++)if(!i(c.x+(l.x-c.x)*u/h,c.z+(l.z-c.z)*u/h))return!1;return!0}function s(c){let l=Math.round((c.x- -5.875)/.235),h=Math.round((c.z-cm)/.235),u=-1,d=1/0;for(let f=Math.max(0,h-2);f<=Math.min(36,h+2);f++)for(let m=Math.max(0,l-2);m<=Math.min(64,l+2);m++){let _=f*65+m,g=oh(t[_],c);g<d&&n(c,t[_])&&(u=_,d=g)}return u}function r(c,l){let h=c.length;for(c.push(l);h>0;){let u=h-1>>1;if(c[u].f<=l.f)break;c[h]=c[u],h=u}c[h]=l}function o(c){let l=c[0],h=c.pop();if(!c.length)return l;let u=0;for(;u*2+1<c.length;){let d=u*2+1;if(d+1<c.length&&c[d+1].f<c[d].f&&d++,c[d].f>=h.f)break;c[u]=c[d],u=d}return c[u]=h,l}function a(c,l){if(!i(l.x,l.z))return[];if(n(c,l))return[{x:l.x,z:l.z}];let h=s(c),u=s(l);if(h<0||u<0)return[];let d=new Float64Array(t.length).fill(1/0),f=new Int32Array(t.length).fill(-1),m=[];for(d[h]=0,r(m,{i:h,g:0,f:oh(t[h],t[u])});m.length;){let{i:_,g}=o(m);if(g!==d[_])continue;if(_===u){let S=[{x:l.x,z:l.z}];for(let C=_;C>=0;C=f[C])S.push(t[C]);S.reverse();let M=[],w=c;for(let C=0;C<S.length;){let v=S.length-1;for(;v>C&&!n(w,S[v]);)v--;w=S[v],M.push(w),C=v+1}return M}let p=_%65,E=Math.floor(_/65);for(let S=0;S<8;S++){let[M,w]=D1[S],C=p+M,v=E+w;if(C<0||C>=65||v<0||v>=37)continue;let R=v*65+C,x=g+.235*(S<4?1:Math.SQRT2),b=_*8+S;if(!(x>=d[R]||e[b]<0)){if(!e[b]){let T=n(t[_],t[R])?1:-1;if(e[b]=T,e[R*8+(S^1)]=T,T<0)continue}d[R]=x,f[R]=_,r(m,{i:R,g:x,f:x+oh(t[R],t[u])})}}}return[]}return a.invalidate=()=>e.fill(0),a}var Pi=[{id:"cove",name:"\u767D\u5E06\u6E7E",type:"\u8FD1\u5CB8\u8BD5\u822A",description:"\u6CBF\u7740\u767D\u8272\u98CE\u65D7\u719F\u6089\u4E91\u821F\uFF0C\u628A\u6F02\u6D6E\u7684\u90AE\u888B\u634E\u56DE\u5C9B\u4E0A\u3002",place:[21,68],color:"#397f7b",grass:"#83a681",rock:"#827f88",sky:"#acd6d9",horizon:"#f6e4c2",gates:[[0,13],[-4,28],[2,43]],wind:0,base:5,stores:{wood:1},gift:"pennant",puzzle:"mail",port:"\u4E91\u4E0A\u90AE\u4EAD",stamp:"\u767D\u5E06\u90AE\u6233"},{id:"chimes",name:"\u98CE\u94C3\u5CAC",type:"\u56DE\u58F0\u822A\u7EBF",description:"\u6CBF\u6696\u8272\u98CE\u5ECA\u7A7F\u8FC7\u677E\u6797\uFF0C\u6309\u542C\u5230\u7684\u6B21\u5E8F\u6572\u54CD\u5CAC\u89D2\u7684\u4E09\u53EA\u98CE\u94C3\u3002",place:[30,27],color:"#ad643d",grass:"#b9a254",rock:"#a38478",sky:"#efc8a9",horizon:"#ffebbc",gates:[[-3,15],[6,31],[-5,49],[2,64]],wind:1,base:10,stores:{fiber:2},gift:"windChime",puzzle:"bells",port:"\u56DE\u58F0\u5ECA",stamp:"\u5CAC\u89D2\u98CE\u5370"},{id:"prism",name:"\u7409\u7483\u7901",type:"\u6298\u5149\u822A\u7EBF",description:"\u5728\u9752\u84DD\u8272\u6676\u7C07\u95F4\u63A5\u4F4F\u4FA7\u98CE\uFF0C\u628A\u65E7\u4FE1\u6807\u7684\u5149\u6298\u5411\u8FDC\u7AEF\u7684\u63A5\u6536\u5668\u3002",place:[65,55],color:"#177e88",grass:"#7cbcb5",rock:"#697f94",sky:"#9ccad7",horizon:"#def0dd",gates:[[4,14],[-6,30],[5,47],[-3,64],[1,78]],wind:1.65,base:13,stores:{glass:1},gift:"prismLamp",puzzle:"mirrors",port:"\u6298\u5149\u706F\u5BA4",stamp:"\u7409\u7483\u6F6E\u5370"},{id:"stars",name:"\u843D\u661F\u53F0",type:"\u591C\u7A7A\u822A\u7EBF",description:"\u5728\u661F\u5149\u4E0B\u7A7F\u8FC7\u4E94\u9053\u822A\u6807\uFF0C\u5230\u5C71\u9876\u628A\u6563\u843D\u7684\u661F\u5EA7\u4E00\u7B14\u8FDE\u8D77\u6765\u3002",place:[79,21],color:"#6c6094",grass:"#7f83a0",rock:"#666b8c",sky:"#36476d",horizon:"#b7a8be",gates:[[-4,15],[5,33],[-6,52],[5,69],[0,86]],wind:1.35,base:17,stores:{glass:1,stone:2},gift:"starDial",puzzle:"stars",port:"\u661F\u56FE\u6D4B\u7ED8\u53F0",stamp:"\u7EC7\u661F\u56FE\u5370"}],ad=i=>Pi.find(t=>t.id===i),Ma=(i,t)=>i.id==="cove"||t,cd=i=>Pi.slice(1).every(({id:t})=>i.records[t]?.trips>0),Ci=i=>i.gates.at(-1)[1]+11,ld=["\u53F6\u94C3","\u94DC\u94C3","\u74F7\u94C3"],ir=[[0,2,1,0],[1,0,2,1],[2,1,2,0]],Sa=[[15,56],[32,16],[68,24],[86,64],[50,83]],ro=[[0,1],[1,2],[2,3],[3,4],[4,0],[0,2]],hd=[[1,2],[1,0],[3,0],[3,3]],L1=[1,0,0,1],ba=(i,t,e)=>Math.min(e,Math.max(t,i)),so=(i,t)=>Number.isSafeInteger(i)?ba(i,0,t):0;function ah(i){return i.gates.map(([t,e],n)=>{let[s,r]=i.gates[n-1]??[0,0];return{x:(t+s)/2+(n%2?-1:1)*2.8,s:(e+r)/2}})}function ud(i,t=0){return{id:i.id,phase:"sail",x:0,s:0,gate:0,mail:0,pilot:!1,motif:t,notes:0,mirrors:[...L1],stars:[0]}}function dd(i){let t=-1,e=2,n=1,s=0,r=[[-.45,2]];for(let o=0;o<30;o++){if(t+=n,e+=s,t<0||t>=5||e<0||e>=4)return r.push([ba(t,-.45,4.45),ba(e,-.45,3.45)]),{path:r,lit:t===5&&e===3};let a=hd.findIndex(([c,l])=>c===t&&l===e);a>=0&&(r.push([t,e]),[n,s]=i[a]?[s,n]:[-s,-n])}return{path:r,lit:!1}}function ch(i,t){let e=i.at(-1),n=(s,r)=>s===e&&r===t||r===e&&s===t;return ro.some(([s,r])=>n(s,r))&&!i.slice(1).some((s,r)=>n(i[r],s))}function fd(i){if(i.length===ro.length+1)return i;for(let t=0;t<Sa.length;t++){if(!ch(i,t))continue;let e=fd([...i,t]);if(e)return e}return null}function lh(i,t){switch(i.puzzle){case"mail":return!0;case"bells":return t.notes===ir[t.motif].length;case"mirrors":return dd(t.mirrors).lit;case"stars":return t.stars.length===ro.length+1}}var Ea=i=>i.toString(2).replace(/0/g,"").length;function pd(i,t,e){let n=Ea(t.mail);return{coins:i.base+3*n+(n===i.gates.length?5:0),items:{...i.stores,...e?{[i.gift]:1}:{}}}}function hm(i,t){let e={};for(let{id:l,gates:h}of Pi){let u=so(i?.records?.[l]?.trips,1e6);u&&(e[l]={trips:u,best:so(i.records[l].best,h.length)})}let n=i?.trip,s=ad(n?.id);if(!s||!Ma(s,t))return{records:e,trip:null};let r=ud(s,so(n.motif,ir.length-1));r.gate=so(n.gate,s.gates.length);let o=n.phase==="port"&&r.gate===s.gates.length;r.phase=o?"port":"sail";let a=s.gates[r.gate]?.[1]??Ci(s),c=s.gates[r.gate-1]?.[1]??0;if(r.s=o?Ci(s):ba(Number.isFinite(n.s)?n.s:c,c,a),r.x=Number.isFinite(n.x)?ba(n.x,-11,11):0,r.pilot=n.pilot===!0,r.mail=so(n.mail,(1<<s.gates.length)-1),r.notes=so(n.notes,4),Array.isArray(n.mirrors)&&n.mirrors.length===4&&(r.mirrors=n.mirrors.map(l=>l===1?1:0)),Array.isArray(n.stars)&&n.stars[0]===0)for(let l of n.stars.slice(1,ro.length+1)){if(!ch(r.stars,l))break;r.stars.push(l)}return{records:e,trip:r}}var sr=["wood","stone","seed","lantern"],oo=[{id:"harbor",name:"\u4E1C\u5CB8\u4E91\u57E0",owner:"yu",color:"#ad7950",spot:{x:4.72,z:.37},pitch:"\u628A\u4E91\u6865\u642D\u5230\u4E1C\u5CB8\u5916\u7684\u6D6E\u77F3\u4E0A\uFF0C\u5F00\u8F9F\u4E00\u5757\u53EF\u4EE5\u884C\u8D70\u3001\u5E03\u7F6E\u7684\u65B0\u571F\u5730\u3002",stages:[{name:"\u7B2C\u4E00\u5EA7\u6728\u6865",cost:{wood:2,stone:1},perk:"\u63A5\u901A\u98CE\u6765\u576A\u3002\u53EF\u4EE5\u8FC7\u6865\u6563\u6B65\uFF0C\u5728\u8349\u576A\u4E0A\u6446\u88C5\u9970\u3002"},{name:"\u98CE\u6765\u8336\u576A",cost:{wood:3,stone:2,seed:1},perk:"\u6269\u5927\u8349\u576A\uFF0C\u5EFA\u8D77\u8336\u5E2D\u548C\u6BCF\u65E5\u8865\u7ED9\u7BB1\u3002\u53EF\u9080\u8BF7\u4E09\u4F4D\u5C9B\u6C11\u6765\u559D\u8336\u3002"},{name:"\u661F\u706F\u4E91\u6E2F",cost:{wood:4,stone:3,seed:2,lantern:2},perk:"\u518D\u6B21\u6269\u5730\uFF0C\u70B9\u4EAE\u6E2F\u95E8\u3002\u6BCF\u65E5\u8865\u7ED9\u589E\u52A0\u91CE\u82B1\u79CD\u548C\u65E7\u706F\u7B3C\u3002"}]},{id:"fishery",name:"\u542C\u6F6E\u6E14\u68DA",owner:"lan",color:"#407d82",spot:{x:-.62,z:.89},pitch:"\u5728\u9493\u53F0\u4E0A\u642D\u8D77\u6E14\u68DA\uFF0C\u6362\u4E00\u526F\u7F51\u94A9\uFF0C\u80FD\u66F4\u5BB9\u6613\u4ECE\u6C60\u91CC\u635E\u5230\u8425\u9020\u6750\u6599\u3002",stages:[{name:"\u6302\u7F51\u5C0F\u68DA",cost:{wood:2,seed:1},perk:"\u89E3\u9501\u6253\u635E\u94A9\u3002\u542F\u7528\u540E\u6BCF\u6B21\u6536\u7AFF\u6709 72% \u6982\u7387\u635E\u5230\u5EFA\u6750\u3002"},{name:"\u53CC\u5C42\u6536\u7F51\u67B6",cost:{wood:3,stone:2,lantern:1},perk:"\u4F7F\u7528\u6253\u635E\u94A9\u65F6\uFF0C\u6BCF\u6B21\u635E\u5230\u5EFA\u6750\u53EF\u5F97\u4E24\u4EFD\u3002"},{name:"\u706F\u5F15\u5206\u62E3\u53F0",cost:{wood:4,stone:2,lantern:2},perk:"\u53EF\u6307\u5B9A\u504F\u597D\u7684\u5EFA\u6750\u3002\u6253\u635E\u5230\u7269\u8D44\u65F6\uFF0C\u516D\u6210\u673A\u4F1A\u4F18\u5148\u53D6\u6307\u5B9A\u79CD\u7C7B\u3002"}]},{id:"glasshouse",name:"\u56DB\u5B63\u82B1\u623F",owner:"he",color:"#6e834e",spot:{x:3.52,z:1.57},pitch:"\u7ED9\u539F\u6709\u7684\u56DB\u5757\u83DC\u5730\u94FA\u8BBE\u6C34\u69FD\uFF0C\u518D\u642D\u8D77\u80FD\u7167\u987E\u5E7C\u82D7\u7684\u6696\u623F\u3002",stages:[{name:"\u5F15\u6C34\u80B2\u82D7\u5E8A",cost:{wood:1,stone:1,seed:1},perk:"\u5730\u5757\u4E00\u3001\u4E8C\u81EA\u52A8\u6D47\u6C34\uFF0C\u65B0\u64AD\u7684\u79CD\u5B50\u4E5F\u80FD\u5F97\u5230\u704C\u6E89\u3002"},{name:"\u96E8\u6C34\u82B1\u5ECA",cost:{wood:3,stone:2,seed:2},perk:"\u704C\u6E89\u8986\u76D6\u5168\u90E8\u56DB\u5757\u83DC\u5730\u3002\u6BCF\u65E5\u751F\u957F\u4E0D\u518D\u9700\u8981\u624B\u52A8\u6D47\u6C34\u3002"},{name:"\u56DB\u5B63\u6696\u623F",cost:{wood:3,seed:3,lantern:1},perk:"\u56DB\u5757\u5730\u6BCF\u6B21\u6536\u83B7\u5404\u591A\u4E00\u4EFD\u4F5C\u7269\uFF0C\u53EF\u4E0E\u5F53\u5B63\u589E\u4EA7\u53E0\u52A0\u3002"}]}],jn=[{id:"yu",name:"\u963F\u6986",trade:"\u6728\u5320",project:"harbor",color:"#a45f40",light:"#ecd6ae",gifts:["wood","stone"],keepsake:"woodWhale",skill:"\u7ED3\u4F34\u540E\uFF0C\u6BCF\u5929\u80FD\u4ECE\u6728\u6599\u7BB1\u62FF\u4E00\u4EFD\u6240\u7F3A\u7684\u6728\u6216\u77F3\uFF0C\u9001\u8FDB\u4F60\u9009\u7684\u5DE5\u5730\u3002",greeting:["\u6625\u6728\u8FD8\u5E26\u7740\u6C34\u6C7D\uFF0C\u667E\u8FC7\u4E00\u591C\u518D\u6253\u69AB\uFF0C\u521A\u521A\u597D\u3002","\u592A\u9633\u628A\u6865\u677F\u6652\u70ED\u4E86\u3002\u8D64\u811A\u8FC7\u53BB\uFF0C\u53EF\u5F97\u8D70\u5FEB\u70B9\u3002","\u843D\u53F6\u5361\u5728\u677F\u7F1D\u91CC\uFF0C\u6211\u4E00\u8FB9\u6E05\uFF0C\u4E00\u8FB9\u542C\u5B83\u4EEC\u54CD\u3002","\u7B49\u6865\u680F\u7ED3\u4E0A\u4E00\u5708\u971C\uFF0C\u8FDC\u8FDC\u770B\u53BB\uFF0C\u50CF\u6492\u4E86\u7CD6\u3002"],topics:[["\u804A\u804A\u6728\u6865","\u6211\u559C\u6B22\u5148\u642D\u4E00\u5757\u80FD\u8E29\u7A33\u7684\u677F\u3002\u53EA\u8981\u4E24\u4EFD\u6D6E\u6728\u3001\u4E00\u5757\u5706\u77F3\uFF0C\u6211\u4EEC\u5C31\u80FD\u8D70\u5230\u4E1C\u8FB9\u90A3\u5757\u6D6E\u77F3\u4E0A\u3002"],["\u8BF4\u8BF4\u6D6E\u6728","\u6728\u5934\u6F02\u8FC7\u5F88\u8FDC\u624D\u62B5\u8FBE\u8FD9\u91CC\u3002\u4F60\u82E5\u662F\u5F00\u4E86\u6E14\u83B7\u76F4\u9001\uFF0C\u4E0B\u4E00\u6839\u5408\u7528\u7684\u6728\u5934\u5C31\u4F1A\u76F4\u63A5\u9001\u53BB\u5DE5\u5730\u3002"]],memory:"\u5C0F\u65F6\u5019\u6211\u628A\u7A97\u8FB9\u7684\u6728\u5C51\u4E00\u7247\u7247\u524A\u6210\u9CB8\u9C7C\u3002\u7B2C\u4E00\u53EA\u968F\u6C34\u6F02\u8D70\u4E86\uFF0C\u8FD9\u4E00\u53EA\u60F3\u7559\u5728\u4F60\u7684\u5C9B\u4E0A\u3002",wishes:[{id:"wood",n:1,text:"\u60F3\u627E\u4E00\u622A\u7EB9\u8DEF\u987A\u7684\u6D6E\u6728\uFF0C\u8BD5\u505A\u6865\u5934\u7684\u6276\u624B\u3002"},{id:"stone",n:2,text:"\u5E2E\u6211\u6311\u4E24\u5757\u5706\u77F3\u5427\uFF0C\u4E00\u5757\u57AB\u67F1\u811A\uFF0C\u4E00\u5757\u538B\u56FE\u7EB8\u3002"},{id:"fiber",n:1,text:"\u6211\u6B63\u7ED9\u5228\u5200\u7F20\u624B\u67C4\uFF0C\u7F3A\u4E00\u628A\u67D4\u8349\u3002"}],walks:[[1.95,.43],[.44,-1.04],[2.66,-.4],[3.11,.21]],evening:[2.05,1.05]},{id:"lan",name:"\u963F\u6F9C",trade:"\u6E14\u4EBA",project:"fishery",color:"#397d85",light:"#c3e1d5",gifts:["stone","minnow"],keepsake:"carpKite",skill:"\u7ED3\u4F34\u5782\u9493\u65F6\uFF0C\u54AC\u94A9\u7B49\u5F85\u7F29\u77ED\uFF1B\u9493\u5230\u5EFA\u6750\u518D\u591A\u4E00\u4EFD\u3002",greeting:["\u6C34\u6696\u4E86\uFF0C\u6A31\u9CCD\u9C7C\u603B\u6CBF\u7740\u7761\u83B2\u4E0B\u9762\u90A3\u9053\u9634\u5F71\u8D70\u3002","\u590F\u5929\u7684\u9C7C\u6F02\u6700\u4F1A\u9A97\u4EBA\uFF0C\u7B49\u5B83\u771F\u7684\u5F80\u4E0B\u4E00\u6C89\u518D\u6536\u3002","\u6211\u542C\u8FC7\u6C34\u73E0\u843D\u8FDB\u7A7A\u9C7C\u7BD3\uFF0C\u58F0\u97F3\u6BD4\u94DC\u94C3\u8FD8\u8106\u3002","\u5929\u51B7\u4E5F\u6709\u9C7C\u3002\u7529\u7529\u624B\uFF0C\u54B1\u4EEC\u518D\u7B49\u4E00\u7AFF\u3002"],topics:[["\u8BF7\u6559\u9493\u6CD5","\u666E\u901A\u9C7C\u94A9\u9002\u5408\u6536\u96C6\u9C7C\u79CD\u3002\u542C\u6F6E\u6E14\u68DA\u5EFA\u597D\u540E\u6362\u6210\u6253\u635E\u94A9\uFF0C\u6728\u5934\u3001\u77F3\u5934\u3001\u91CE\u82B1\u79CD\u548C\u65E7\u706F\u7B3C\u90FD\u4F1A\u4E0A\u6765\u3002"],["\u95EE\u95EE\u6253\u635E","\u65E7\u706F\u7B3C\u6302\u5728\u6C34\u8349\u4E0A\uFF0C\u5C0F\u9C7C\u4F1A\u8EB2\u5728\u91CC\u9762\u3002\u6211\u603B\u5148\u6643\u4E00\u6643\uFF0C\u8BA9\u5B83\u4EEC\u5148\u6E38\u51FA\u53BB\u3002"]],memory:"\u6211\u66FE\u8FFD\u7740\u4E00\u6761\u4F1A\u201C\u98DE\u201D\u7684\u9C7C\u8DD1\u4E86\u534A\u4E2A\u5C9B\uFF0C\u540E\u6765\u624D\u77E5\u9053\u90A3\u662F\u5916\u5A46\u7F1D\u7684\u98CE\u889C\u3002\u7ED9\u4F60\u4E5F\u505A\u4E86\u4E00\u6761\u3002",wishes:[{id:"stone",n:1,text:"\u9C7C\u7EBF\u7F3A\u4E00\u4E2A\u5760\u5B50\uFF0C\u7ED9\u6211\u4E00\u5757\u987A\u624B\u7684\u5706\u77F3\u597D\u5417\uFF1F"},{id:"minnow",n:1,text:"\u60F3\u770B\u770B\u5C0F\u94F6\u9C7C\u4ECA\u5E74\u7684\u9CDE\u8272\uFF0C\u5E26\u4E00\u6761\u6765\u5427\u3002"},{id:"wood",n:1,text:"\u60F3\u7ED9\u65B0\u624B\u505A\u4E00\u679A\u4E0D\u4F1A\u6C89\u7684\u9C7C\u6F02\uFF0C\u9700\u8981\u4E00\u622A\u6D6E\u6728\u3002"}],walks:[[-.2,1.1],[-.67,.75],[-.2,-.17],[.52,1.14]],evening:[1.9,1.48]},{id:"he",name:"\u9752\u79BE",trade:"\u56ED\u4E01",project:"glasshouse",color:"#6c8346",light:"#dce6b6",gifts:["seed","herb"],keepsake:"flowerPress",skill:"\u7ED3\u4F34\u91C7\u96C6\u65F6\uFF0C\u6BCF\u5904\u91C7\u96C6\u70B9\u4F1A\u591A\u6536\u4E00\u4EFD\u540C\u79CD\u7269\u8D44\u3002",greeting:["\u6211\u5728\u7ED9\u65B0\u53F6\u505A\u6807\u8BB0\u3002\u7B49\u5230\u79CB\u5929\uFF0C\u518D\u770B\u770B\u5B83\u4EEC\u957F\u5230\u4E86\u54EA\u91CC\u3002","\u65E9\u4E0A\u6D47\u900F\u7684\u571F\uFF0C\u634F\u4E00\u634F\uFF0C\u8FD8\u7559\u5F97\u4F4F\u6C34\u5462\u3002","\u5357\u74DC\u6700\u9002\u5408\u6162\u6162\u7B49\u3002\u6210\u719F\u90A3\u5929\uFF0C\u53F6\u5E95\u4F1A\u900F\u51FA\u91D1\u8272\u3002","\u6696\u623F\u91CC\u4E00\u70B9\u5C0F\u5C0F\u7684\u7EFF\uFF0C\u90FD\u8DB3\u591F\u966A\u4EBA\u8FC7\u51AC\u3002"],topics:[["\u804A\u804A\u5E7C\u82D7","\u5148\u5EFA\u5F15\u6C34\u80B2\u82D7\u5E8A\uFF0C\u5934\u4E24\u5757\u5730\u5C31\u80FD\u81EA\u5DF1\u559D\u5230\u6C34\u3002\u82B1\u5ECA\u642D\u8D77\u6765\u4EE5\u540E\uFF0C\u56DB\u5757\u5730\u5C31\u90FD\u80FD\u7167\u987E\u5230\u4E86\u3002"],["\u770B\u770B\u82B1\u518C","\u6211\u628A\u82B1\u74E3\u538B\u5728\u65E7\u822A\u56FE\u91CC\uFF0C\u6BCF\u5F20\u7EB8\u90FD\u8BB0\u7740\u5F53\u65F6\u7684\u5929\u6C14\u3002\u4F60\u559C\u6B22\u54EA\u4E2A\u5B63\u8282\uFF1F"]],memory:"\u8FD9\u662F\u6211\u7B2C\u4E00\u6B21\u79CD\u51FA\u82B1\u6765\u65F6\u7559\u4E0B\u7684\u4E00\u9875\u82B1\u8C31\u3002\u6211\u53C8\u538B\u597D\u4E86\u56DB\u5B63\u7684\u82B1\uFF0C\u60F3\u8BF7\u4F60\u66FF\u6211\u627E\u4E00\u5757\u6674\u6717\u7684\u8349\u5730\u3002",wishes:[{id:"seed",n:1,text:"\u6211\u60F3\u5728\u82B1\u623F\u5916\u7559\u4E00\u5708\u91CE\u82B1\uFF0C\u80FD\u5E26\u4E00\u4EFD\u91CE\u82B1\u79CD\u5417\uFF1F"},{id:"herb",n:1,text:"\u4ECA\u5929\u8BD5\u7740\u6CE1\u82B1\u8336\uFF0C\u5DEE\u4E00\u5C0F\u628A\u9999\u8349\u3002"},{id:"carrot",n:1,text:"\u60F3\u5C1D\u5C1D\u8FD9\u4E00\u5B63\u7684\u7EA2\u841D\u535C\uFF0C\u7559\u4E00\u4EFD\u7ED9\u6211\u597D\u5417\uFF1F"}],walks:[[3.12,2.37],[2.91,1.2],[3.96,.65],[2.92,2.27]],evening:[2.43,1.35]}],bs=i=>oo.find(t=>t.id===i),ao=i=>jn.find(t=>t.id===i),md=i=>i>=6?"\u77E5\u5DF1":i>=2?"\u719F\u4EBA":"\u521D\u8BC6",fn={x:7.1,z:.35,y:.22},De={x:7.23,z:-.08};function gd(i){return[[0,0],[1.12,.94],[1.51,1.16],[1.8,1.46]][i]}function wa(i,t,e,n=0){if(!i)return!1;let[s,r]=gd(i);return((t-fn.x)/(s-n))**2+((e-fn.z)/(r-n))**2<=.98}function hh(i,t,e,n=0){return i>0&&t>=4.52&&t<=fn.x&&Math.abs(e-fn.z)<=.38-n}function _d(i,t,e){return i>4.48-e&&i<6.81+e&&Math.abs(t-fn.z)<.4+e||Math.hypot(i-De.x,t-De.z)<e+.39||Math.hypot(i-7.91,t+.13)<e+.24}var Ta=(i,t)=>i>=2||i===1&&t<2,Ii=(i,t=1e6)=>Number.isSafeInteger(i)?Math.max(0,Math.min(i,t)):0;function um(i){let t={};for(let r of oo){let o=i?.sites?.[r.id],a=Ii(o?.level,r.stages.length),c=r.stages[a]?.cost??{},l={},h={};for(let[u,d]of Object.entries(c)){let f=Ii(o?.stored?.[u],d);f&&(l[u]=f);let m=Ii(o?.aid?.[u],d-f);m&&(h[u]=m)}t[r.id]={level:a,stored:l,aid:h}}let e={};for(let r of jn){let o=i?.people?.[r.id];e[r.id]={bond:Ii(o?.bond,12),talkDay:Ii(o?.talkDay),giftDay:Ii(o?.giftDay),doneDay:Ii(o?.doneDay),wish:Number.isInteger(o?.wish)&&o.wish>=0&&o.wish<r.wishes.length?o.wish:null,keepsake:o?.keepsake===!0}}let n=bs(i?.delivery),s=ao(i?.buddy);return{sites:t,people:e,delivery:n&&t[n.id].level<3?n.id:null,buddy:s&&e[s.id].bond>=2?s.id:null,aidDay:Ii(i?.aidDay),crateDay:Ii(i?.crateDay),teaDay:Ii(i?.teaDay),salvage:t.fishery.level>0&&i?.salvage===!0,preference:t.fishery.level>=3&&sr.includes(i?.preference)?i.preference:null}}function rr(i,t,e){return Math.max(0,(t.cost[e]??0)-(i.stored[e]??0)-(i.aid[e]??0))}function co(i,t){return bs(t)?.stages[i.sites[t]?.level]}function Aa(i,t){return!!t&&Object.keys(t.cost).every(e=>!rr(i,t,e))}function Ra(i,t,e,n,s){let r=co(i,e),o=i.sites[e];if(!r||!r.cost[n])return 0;let a=Math.min(rr(o,r,n),t[n],s);return a<=0?0:(t[n]-=a,o.stored[n]=(o.stored[n]??0)+a,a)}function dm(i,t){let e=co(i,t),n=i.sites[t];return Aa(n,e)?(n.level++,n.stored={},n.aid={},n.level===3&&i.delivery===t&&(i.delivery=null),!0):!1}function Ca(i,t){i.bond=Math.min(12,i.bond+t)}var Pa="floating-island-supplies-v1",Ia=4,ge={wood:{name:"\u6D6E\u6728",prop:"\u6728\u957F\u6905",radius:.38,sell:2},stone:{name:"\u5706\u77F3",prop:"\u82D4\u77F3\u5806",radius:.28,sell:2},seed:{name:"\u91CE\u82B1\u79CD",prop:"\u91CE\u82B1\u82B1\u7C07",radius:.28,sell:3},lantern:{name:"\u65E7\u706F\u7B3C",prop:"\u5EAD\u9662\u5C0F\u706F",radius:.2,sell:7},fiber:{name:"\u67D4\u8349",icon:"seed",sell:2},glass:{name:"\u6F6E\u6C50\u73BB\u7483",icon:"glass",sell:6},herb:{name:"\u9999\u8349",icon:"seed",sell:3},carrotSeed:{name:"\u7EA2\u841D\u535C\u79CD",icon:"seed",sell:2},berrySeed:{name:"\u8393\u679C\u79CD",icon:"seed",sell:3},pumpkinSeed:{name:"\u5357\u74DC\u79CD",icon:"seed",sell:4},carrot:{name:"\u7EA2\u841D\u535C",icon:"carrot",sell:6},berry:{name:"\u8393\u679C",icon:"berry",sell:7},pumpkin:{name:"\u5C0F\u5357\u74DC",icon:"pumpkin",sell:11},planter:{name:"\u6728\u82B1\u7BB1",prop:"\u6728\u82B1\u7BB1",radius:.36,icon:"seed"},windmill:{name:"\u5EAD\u9662\u98CE\u8F66",prop:"\u5EAD\u9662\u98CE\u8F66",radius:.29,icon:"windmill"},arch:{name:"\u82B1\u85E4\u62F1\u95E8",prop:"\u82B1\u85E4\u62F1\u95E8",radius:.48,icon:"seed"},lanternPost:{name:"\u6F6E\u6C50\u8DEF\u706F",prop:"\u6F6E\u6C50\u8DEF\u706F",radius:.29,icon:"lantern"},picnic:{name:"\u91CE\u9910\u6BEF",prop:"\u91CE\u9910\u6BEF",radius:.42,icon:"cloth"},observatory:{name:"\u89C2\u661F\u53F0",prop:"\u89C2\u661F\u53F0",radius:.4,icon:"star"},pennant:{name:"\u767D\u5E06\u98CE\u65D7",prop:"\u767D\u5E06\u98CE\u65D7",radius:.21,icon:"cloth"},windChime:{name:"\u5CAC\u89D2\u98CE\u94C3\u67B6",prop:"\u5CAC\u89D2\u98CE\u94C3\u67B6",radius:.31,icon:"windmill"},prismLamp:{name:"\u7409\u7483\u6676\u706F",prop:"\u7409\u7483\u6676\u706F",radius:.28,icon:"glass"},starDial:{name:"\u661F\u8F68\u4EEA",prop:"\u661F\u8F68\u4EEA",radius:.31,icon:"star"},skyBoat:{name:"\u4E91\u821F\u7EAA\u5FF5\u53F0",prop:"\u4E91\u821F\u7EAA\u5FF5\u53F0",radius:.37,icon:"cloth"},woodWhale:{name:"\u6D6E\u6728\u5C0F\u9CB8",prop:"\u6D6E\u6728\u5C0F\u9CB8",radius:.27,icon:"fish"},carpKite:{name:"\u6E38\u9C7C\u98CE\u889C",prop:"\u6E38\u9C7C\u98CE\u889C",radius:.22,icon:"cloth"},flowerPress:{name:"\u56DB\u5B63\u82B1\u8C31\u67B6",prop:"\u56DB\u5B63\u82B1\u8C31\u67B6",radius:.28,icon:"seed"}},Qn=[{id:"minnow",name:"\u5C0F\u94F6\u9C7C",tint:"#7c9da6",clue:"\u56DB\u5B63\u90FD\u80FD\u5728\u6C60\u5858\u9493\u5230",weight:41,sell:7},{id:"carp",name:"\u4E91\u9CDE\u9CA4",tint:"#de8b49",clue:"\u56DB\u5B63\u90FD\u6709\uFF0C\u6E05\u6668\u66F4\u6D3B\u8DC3",weight:22,sell:9},{id:"petalFish",name:"\u6A31\u9CCD\u9C7C",tint:"#d87e95",clue:"\u6625\u5B63\u51FA\u6CA1",season:0,weight:26,sell:13},{id:"riverPerch",name:"\u84DD\u80CC\u9C88",tint:"#528caf",clue:"\u590F\u5B63\u51FA\u6CA1",season:1,weight:26,sell:13},{id:"amberFish",name:"\u7425\u73C0\u9CAB",tint:"#c88840",clue:"\u79CB\u5B63\u51FA\u6CA1",season:2,weight:26,sell:13},{id:"iceFish",name:"\u971C\u7EB9\u9C7C",tint:"#74b8c8",clue:"\u51AC\u5B63\u51FA\u6CA1",season:3,weight:26,sell:13},{id:"rainCatfish",name:"\u542C\u96E8\u9CB6",tint:"#76957f",clue:"\u96E8\u5929\u624D\u4F1A\u51FA\u73B0",weather:"rain",weight:24,sell:18},{id:"moonEel",name:"\u6708\u7EB9\u9CD7",tint:"#9f83c0",clue:"\u591C\u95F4\u624D\u4F1A\u51FA\u73B0",night:!0,weight:22,sell:22},{id:"starFish",name:"\u661F\u6591\u9C7C",tint:"#e2b35d",clue:"\u7528\u8F7B\u6728\u9C7C\u7AFF\u5728\u591C\u95F4\u5782\u9493",night:!0,upgraded:!0,weight:18,sell:32}],Da=4;for(let i of Qn)ge[i.id]={name:i.name,sell:i.sell,icon:"fish",tint:i.tint};var La=Object.entries(ge).filter(([,i])=>i.prop).map(([i,t])=>({id:i,...t})),gi=[{id:"carrot",seed:"carrotSeed",name:"\u7EA2\u841D\u535C",cost:4,days:1,season:0,yield:2},{id:"berry",seed:"berrySeed",name:"\u8393\u679C",cost:6,days:2,season:1,yield:3},{id:"pumpkin",seed:"pumpkinSeed",name:"\u5C0F\u5357\u74DC",cost:9,days:3,season:2,yield:2}],dh=[{x:3.25,z:1.25},{x:3.91,z:1.23},{x:3.24,z:1.91},{x:3.88,z:1.87}],Ua={workshop:{x:-.16,z:-1.29,width:.35,depth:.23},board:{x:2.7,z:-.88,width:.27,depth:.12},beacon:{x:-3.77,z:2.09,radius:.31}},Ji=[{x:2.73,z:1.78,id:"wood",amount:2},{x:.89,z:2.36,id:"stone",amount:2},{x:-2.87,z:-1.59,id:"wood",amount:2},{x:3.42,z:-1.94,id:"stone",amount:2},{x:.1,z:1.89,id:"herb",amount:2},{x:-4.26,z:.88,id:"seed",amount:1},{x:.86,z:-2.92,id:"fiber",amount:2},{x:-3.33,z:1.99,id:"glass",amount:1}],fm=[{id:"planter",materials:{wood:2,herb:1},text:"\u79CD\u7740\u9999\u8349\u548C\u91CE\u82B1\u7684\u5C0F\u6728\u7BB1\u3002"},{id:"windmill",materials:{wood:3,fiber:1},text:"\u98CE\u4E00\u5439\uFF0C\u53F6\u7247\u5C31\u4F1A\u8F6C\u52A8\u3002"},{id:"arch",materials:{wood:3,seed:1,fiber:1},text:"\u53EF\u4EE5\u7ED9\u5C0F\u5F84\u52A0\u4E00\u9053\u82B1\u85E4\u62F1\u95E8\u3002"},{id:"lanternPost",materials:{wood:2,glass:1,lantern:1},text:"\u65E5\u843D\u540E\u4EAE\u8D77\u6696\u5149\u3002"},{id:"picnic",materials:{fiber:2,herb:1},text:"\u94FA\u5728\u8349\u5730\u4E0A\uFF0C\u7559\u4E00\u4E2A\u91CE\u9910\u89D2\u3002"},{id:"observatory",materials:{stone:3,glass:2},text:"\u4FEE\u597D\u822A\u706F\u540E\u89E3\u9501\uFF0C\u7528\u5B83\u5E03\u7F6E\u89C2\u661F\u89D2\u3002",beacon:!0},{id:"rod",name:"\u8F7B\u6728\u9C7C\u7AFF",materials:{wood:3,fiber:2},text:"\u9C7C\u66F4\u5FEB\u54AC\u94A9\uFF0C\u4E5F\u80FD\u5728\u591C\u91CC\u9493\u5230\u661F\u6591\u9C7C\u3002"},{id:"skyBoat",materials:{wood:3,fiber:1,glass:1},text:"\u628A\u81EA\u5DF1\u7684\u4E91\u821F\u505A\u6210\u6A21\u578B\u3002\u96C6\u9F50\u4E09\u679A\u8FDC\u5C9B\u822A\u5370\u540E\u53EF\u5236\u4F5C\u3002",atlas:!0}],or=[{id:"gather",title:"\u6797\u8FB9\u7684\u7B2C\u4E00\u53EA\u7BEE\u5B50",text:"\u91C7\u96C6\u4E24\u5904\u5C9B\u4E0A\u7684\u6750\u6599\u3002",goals:{gather:2},coins:12,bonus:{fiber:1}},{id:"fish",title:"\u7ED9\u6C60\u5858\u505A\u4E2A\u8BB0\u5F55",text:"\u9493\u5230\u4E00\u6761\u9C7C\u5E76\u767B\u8BB0\u56FE\u9274\u3002",goals:{fish:1},coins:15,bonus:{lantern:1}},{id:"harvest",title:"\u6728\u5C4B\u7684\u5C0F\u83DC\u56ED",text:"\u4ECE\u83DC\u56ED\u6536\u83B7\u4E00\u4EFD\u4F5C\u7269\u3002",goals:{harvest:1},coins:18,bonus:{berrySeed:2}},{id:"craft",title:"\u5C9B\u4E0A\u7684\u4E00\u4EF6\u624B\u4F5C",text:"\u5728\u5DE5\u574A\u505A\u4E00\u4EF6\u88C5\u9970\uFF0C\u5E76\u5728\u5C9B\u4E0A\u5B8C\u6210\u4E00\u6B21\u6446\u653E\u3002",goals:{craft:1,place:1},coins:20,bonus:{glass:1}}],Na={wood:3,stone:3,glass:1},yd={clear:"\u6674",cloud:"\u591A\u4E91",rain:"\u5C0F\u96E8",snow:"\u98D8\u96EA"};function Di(i,t){return t===3?i%3===1?"snow":"cloud":["clear","rain","cloud","clear","rain","clear"][(i-1)%6]}function pm(i){let t=[{title:"\u8865\u7ED9\u6728\u6599",materials:{wood:2,stone:1},coins:13},{title:"\u6728\u5C4B\u7684\u65E9\u9910",materials:{carrot:2},coins:16},{title:"\u4E00\u7BEE\u65B0\u9C9C\u9C7C",materials:{minnow:1},coins:13}];return t[(i-1)%t.length]}function ar(i,t){return Object.entries(t).every(([e,n])=>i[e]>=n)}function cr(i,t,e=1){for(let[n,s]of Object.entries(t))i[n]+=s*e}function mm(i,t=Math.random){let e=t()*100;if(e>=(i.salvage?94:85))return null;let n=i.salvage?72:i.rod?32:45;if(e<n){if(i.salvage&&sr.includes(i.preference)&&t()<.6)return i.preference;let a=e/n;return a<.4?"wood":a<.69?"stone":a<.85?"seed":"lantern"}let s=Qn.filter(a=>(a.season===void 0||a.season===i.season)&&(!a.weather||a.weather===i.weather)&&(!a.night||i.night)&&(!a.upgraded||i.rod)),r=s.map(a=>a.weight*(a.id==="carp"&&i.minute<600?1.35:1)),o=t()*r.reduce((a,c)=>a+c,0);return s.find((a,c)=>(o-=r[c],o<0))?.id??s[0].id}var U1=["gather","fish","harvest","craft","place"];function Ki(i,t,e=0,n=1e6){return Number.isSafeInteger(i)&&i>=e?Math.min(i,n):t}function uh(i){let t=i&&typeof i=="object"?i:{},e=t.island??{},n=Object.fromEntries(Object.keys(ge).map(o=>[o,Ki(t.inventory?.[o],o==="carrotSeed"&&!t.island?3:0)])),s=dh.map((o,a)=>{let c=e.plots?.[a],l=gi.find(({id:h})=>h===c?.crop);return l?{crop:l.id,growth:Ki(c.growth,0,0,l.days),watered:c.watered===!0}:null}),r=Array.isArray(t.layout)?t.layout.filter(o=>La.some(({id:a})=>a===o?.id)&&[o.x,o.z,o.facing].every(Number.isFinite)):[];return{version:Ia,inventory:n,layout:r,island:{day:Ki(e.day,1,1),minute:Ki(e.minute,480,0,1439),season:Ki(e.season,0,0,3),coins:Ki(e.coins,18),rod:e.rod===!0,beacon:e.beacon===!0,plots:s,voyage:hm(e.voyage,e.beacon===!0),village:um(e.village),avatar:e.avatar&&[e.avatar.x,e.avatar.z,e.avatar.facing].every(Number.isFinite)?{x:e.avatar.x,z:e.avatar.z,facing:e.avatar.facing}:null,picked:Ji.map((o,a)=>e.picked?.[a]===!0),orderDay:Ki(e.orderDay,0),caught:Object.fromEntries(Qn.map(({id:o})=>[o,Ki(e.caught?.[o],0)])),pondFish:Array.isArray(e.pondFish)?[...new Set(e.pondFish.filter(o=>Qn.some(a=>a.id===o)))].slice(0,Da):[],progress:Object.fromEntries(U1.map(o=>[o,Ki(e.progress?.[o],o==="place"?r.length:0)])),claimed:or.map(({id:o})=>o).filter(o=>Array.isArray(e.claimed)&&e.claimed.includes(o))}}}function gm(){try{return uh(JSON.parse(localStorage.getItem(Pa)))}catch{return uh()}}function ym(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ve,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=_m(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=_m(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function _m(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ne(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ye=(i,t,e)=>new H(i,t,e),Et=new wi,ee=new Dn(1,0),he=new Dn(1,1),Xt=new un(1,1,1,8),we=new un(.58,1,1,7),N1=ye(0,1,0);function yt(i,t={}){return new kn({color:i,roughness:.88,flatShading:!0,...t})}function L(i,t,e,n,s,r,o,a,c){let l=new Me(t,e);return l.position.set(n,s,r),l.scale.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function Cn(i,t,e,n,s,r){let o=s.clone().sub(n),a=n.clone().lerp(s,.5),c=L(i,t,e,a.x,a.y,a.z,r,o.length(),r);return c.quaternion.setFromUnitVectors(N1,o.normalize()),c}var F1=yt("#ffffff",{vertexColors:!0});function Ae(i,t=[]){let e=new Set(t),n=new Map;i.updateWorldMatrix(!0,!0);let s=i.matrixWorld.clone().invert();function r(o){if(e.has(o)||!o.visible)return;let a=o.material;if(o.isMesh&&a?.isMeshStandardMaterial&&a.visible&&!a.transparent&&!a.map&&!a.vertexColors&&a.emissive.getHex()===0&&a.side===li&&!o.isInstancedMesh){let c=Number(o.castShadow)*2+Number(o.receiveShadow);n.has(c)||n.set(c,[]),n.get(c).push(o)}o.children.forEach(r)}i.children.forEach(r);for(let o of n.values()){if(o.length<2)continue;let a=o.map(l=>{let h=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let f of Object.keys(h.attributes))f!=="position"&&f!=="normal"&&h.deleteAttribute(f);h.attributes.normal||h.computeVertexNormals();let u=new xe().multiplyMatrices(s,l.matrixWorld);if(h.applyMatrix4(u),u.determinant()<0)for(let f of Object.values(h.attributes)){let{array:m,itemSize:_}=f;for(let g=0;g<m.length;g+=3*_)for(let p=0;p<_;p++){let E=g+p,S=E+_;[m[E],m[S]]=[m[S],m[E]]}}let d=new Float32Array(h.attributes.position.count*3);for(let f=0;f<d.length;f+=3)l.material.color.toArray(d,f);return h.setAttribute("color",new Ne(d,3)),h}),c=new Me(ym(a),F1);c.castShadow=o[0].castShadow,c.receiveShadow=o[0].receiveShadow,c.geometry.userData.baked=!0,o.forEach(l=>l.removeFromParent()),a.forEach(l=>l.dispose()),i.add(c)}}function $i(i){i?.traverse(t=>{t.geometry?.userData.baked&&t.geometry.dispose()})}var iw=Math.PI*2,Qi=yt("#875844"),fh=yt("#dfb779"),ti=yt("#fff0c8"),ph=yt("#344b51"),lr=yt("#187f80"),ji=yt("#dc6e51"),Li=yt("#c89046"),xm=yt("#618775"),Mm=yt("#8dd4dc"),Sm=yt("#9b89c6"),vm=yt("#d8e6dc"),O1=yt("#cd9d56"),B1=yt("#b66e49"),z1=yt("#74819b"),k1=new Ti(1,.041,6,44),H1=new Ti(1,.095,6,24),Fa=new Xs,vd=new Xi(1,1,7),Em=new un(1,.28,1,9),bd=new un(.94,1,1,9),mh=new ve;mh.setAttribute("position",new ae([0,0,0,.95,-.17,.06,0,-.38,0,0,-.38,0,.95,-.17,.06,0,0,0],3));mh.computeVertexNormals();var Oa=new ve,V1=[[0,1,0],[-.82,.12,-.06],[.04,.04,.23],[.64,0,-.06]],G1=[0,1,2,0,2,3,2,1,0,3,2,0];Oa.setAttribute("position",new ae(G1.flatMap(i=>V1[i]),3));Oa.computeVertexNormals();function hr(i,t=0,e=0,n=0){let s=new me;return i.add(s),s.position.set(t,e,n),s}function W1(){let i=[],e=[[-1.52,.055,.23],[-.87,.48,.09],[.25,.58,.04],[1.07,.44,.13],[1.29,.3,.18]].map(([r,o,a])=>[[-o,a,r],[-o*.79,-.24,r],[0,-.41,r],[o*.79,-.24,r],[o,a,r]]),n=(r,o,a)=>i.push(...r,...o,...a);for(let r=1;r<e.length;r++){let o=e[r-1],a=e[r];for(let c=0;c<4;c++)n(o[c],o[c+1],a[c]),n(o[c+1],a[c+1],a[c]);n(o[0],a[0],o[4]),n(o[4],a[0],a[4])}for(let[r,o]of[[0,!0],[e.length-1,!1]]){let a=e[r];for(let c=1;c<4;c++)o?n(a[0],a[c+1],a[c]):n(a[0],a[c],a[c+1])}let s=new ve;return s.setAttribute("position",new ae(i,3)),s.computeVertexNormals(),s}var X1=W1();function Sd(i){let t=hr(i);L(t,X1,Qi,0,0,0,1,1,1);for(let s=0;s<9;s++){let r=-1.22+s*.28,o=(.42+.57*Math.sin((s+.18)/9*Math.PI))*.98;L(t,Et,s%3===0?fh:ti,0,.14+Math.abs(r)*.033,r,o,.042,.25)}for(let s of[-1,1]){let r=[ye(0,.32,-1.53),ye(s*.48,.26,-.86),ye(s*.59,.22,.23),ye(s*.43,.31,1.09),ye(s*.32,.32,1.3)];for(let a=1;a<r.length;a++)Cn(t,Xt,Li,r[a-1],r[a],.038);Cn(t,Xt,ph,ye(s*.39,-.05,.08),ye(s*1.21,-.16,.57),.042),L(t,Oa,lr,s*.4,-.09,.03,s*.99,.58,.72).rotation.set(-1.43,s*.39,s*.74),L(t,he,Li,s*.58,-.22,.57,.16,.19,.53)}L(t,Xt,Li,0,.98,-.23,.045,1.86,.045),Cn(t,Xt,Qi,ye(-.84,.63,-.2),ye(.76,.52,-.21),.034);let e=L(t,Oa,lr,0,.57,-.23,1.04,1.2,1);e.rotation.y=-.16;let n=L(t,Oa,ti,0,1.14,-.15,.54,.66,.66);return n.rotation.y=-.16,L(t,mh,ji,0,1.92,-.23,.58,.63,.6),Cn(t,Xt,ph,ye(0,1.79,-.23),ye(0,.3,-1.52),.011),L(t,we,lr,-.13,.39,.76,.14,.35,.13),L(t,he,fh,-.13,.65,.76,.12,.14,.11),L(t,Xt,Li,-.13,.76,.76,.19,.044,.16),L(t,he,ti,-.13,.81,.76,.12,.075,.11),L(t,Et,ji,-.13,.54,.79,.22,.06,.16),L(t,Et,Li,.36,.3,.58,.21,.23,.21),Ae(t),t}function Md(i,t,e,n,s,r=1){let o=hr(i,t,e,n);o.scale.setScalar(r),L(o,Xt,Qi,0,.66,0,.036,1.32,.036),L(o,mh,s,0,1.34,0,.88,1,.95)}function xd(i,t,e,n,s){L(i,Xt,Qi,t,e+s*.23,n,s*.088,s*.48,s*.088),L(i,vd,xm,t,e+s*.82,n,s*.42,s*1.05,s*.42),L(i,vd,xm,t,e+s*1.16,n,s*.33,s*.92,s*.34)}function bm(i,t,e,n,s,r,o){let a=hr(i,t,e,n);a.scale.setScalar(s),L(a,Em,o,0,-.65,0,1.43,1.5,1.1),L(a,bd,fh,0,.03,0,1.46,.17,1.13),L(a,bd,r,0,.14,0,1.49,.15,1.15);for(let c=0;c<4;c++){let l=c*1.69+.21;L(a,ee,o,Math.sin(l)*.96,-.49-c*.09,Math.cos(l)*.78,.38,.64+c*.09,.45)}return a}function q1(i,t){if(t==="cove"){for(let e of[-.47,.47])for(let n of[-.33,.33])L(i,Xt,Qi,e,.67,n,.055,1.02,.055);L(i,Et,lr,0,.46,0,1,.38,.7),L(i,vd,ji,0,1.24,0,.87,.62,.81).rotation.y=.4,L(i,Et,ti,0,.67,.37,.37,.2,.03),Md(i,-.86,.19,.28,ti,.83)}else if(t==="chimes"){for(let e of[-.7,.7])L(i,Et,Qi,e,.99,0,.13,1.59,.14);L(i,Et,ji,0,1.78,0,1.75,.14,.22);for(let e=0;e<3;e++){let n=(e-1)*.39,s=1.04+e*.09;L(i,Xt,ph,n,(s+1.76)/2,0,.012,1.76-s,.012),L(i,we,[lr,Li,ti][e],n,s,0,.15,.28,.15),L(i,ee,Li,n,s-.22,0,.049,.08,.049)}}else if(t==="prism")for(let e=0;e<6;e++){let n=e*2.4,s=e?.7:0,r=e?.55+e*.06:1.7,o=L(i,Fa,[Mm,lr,Sm][e%3],Math.cos(n)*s,.21+r*.57,Math.sin(n)*s,r*.3,r*.78,r*.31);o.rotation.z=Math.cos(n)*.17}else{L(i,Xt,ph,0,.3,0,.78,.23,.78);for(let e of[-.47,.47])L(i,Et,ti,e,.75,0,.14,.77,.13);for(let[e,n]of[[.22,.75],[-.91,.58]])L(i,H1,Li,0,1.31,0,n,n,n).rotation.set(.39,e,.38);L(i,Fa,ti,0,1.3,0,.28,.4,.28)}}function Y1(i,t){return ah(t).map(({x:e,s:n})=>{let s=hr(i,e,1.27,-n);L(s,he,ti,0,.44,0,.41,.47,.4),L(s,we,ji,0,.22,0,.25,.24,.25);for(let r of[-1,1])Cn(s,Xt,Li,ye(r*.19,.19,0),ye(r*.12,-.12,0),.015);return L(s,Et,Qi,0,-.2,0,.4,.26,.33),L(s,Et,ti,0,-.2,.172,.27,.17,.012),L(s,ee,ji,0,-.18,.19,.048,.05,.026),Ae(s),s})}function wm(i){let t=new Vs;t.fog=new Hs(i.horizon,.012);let e=new sn(50,1,.15,210),n=new Zs(i.id==="stars"?"#ecedff":"#fff5df","#91a2a0",2.25),s=new gs("#ffebcf",2.7);s.position.set(-6,10,6),t.add(n,s);let r=yt(i.grass),o=yt(i.rock),a=hr(t),c=Ci(i),l=i.gates.at(-1)[0];for(let w=0;w<13;w++){let C=w%2?1:-1,v=C*(10.3+w*7%9),R=2+w*(c+20)/13,x=bm(a,v,-1.3+w*3%5*.57,-R,1.1+w*7%4*.3,r,o);if(i.id==="prism")for(let T=0;T<3;T++)L(x,Fa,T%2?Sm:Mm,-.52+T*.5,.78+T%2*.2,.15-T%2*.4,.26,.7+T%2*.2,.22).rotation.z=.12-T*.1;else if(i.id==="chimes")for(let T=0;T<2;T++){let k=T*.7-.4;L(x,Xt,Qi,k,.57,0,.07,.79,.07),L(x,he,T?B1:O1,k,.99+T*.09,0,.48,.45,.43)}else if(i.id==="stars"&&w%2===0){for(let T=0;T<3;T++)L(x,we,z1,(T-1)*.46,.48+T*.07,T%2*.22,.15,.73+T*.18,.14);L(x,Fa,ti,0,1.06,.22,.092,.17,.092)}else xd(x,-.28,.2,-.16,.9+w%3*.16),w%3&&xd(x,.55,.18,.04,.57);w%4===0&&Md(x,.45,.19,.35,ji,.85);let b=hr(a,C*(7+w*13%20),-3.5-w%3*1.35,-R+1);for(let T=0;T<4;T++)L(b,he,vm,(T-1.5)*1.52,Math.sin(T)*.45,Math.cos(T)*.43,2.1,.7+T%2*.5,1.52)}for(let w=0;w<16;w++){let C=(w%8-3.5)*13+Math.sin(w*1.8)*4,v=-c-20-Math.floor(w/8)*26-Math.cos(w)*8,R=1.6+w*7%6*.81;L(a,Em,o,C,-4.7+R*.22,v,3.2+w%4,R,4.1+w%3).rotation.y=w*.8,L(a,bd,r,C,-4.63+R*.72,v,3.31+w%4,.36,4.22+w%3).rotation.y=w*.8;for(let x=0;x<3;x++)L(a,he,vm,C-3+x*2.9,-6.1+x%2*.76,v+2.4,3.5,.84+x%2*.52,2.5)}let h=bm(a,l,-.86,-c-3.8,2.85,r,o);q1(h,i.id);for(let w=0;w<7;w++)L(h,Et,w%2?Qi:fh,0,.244,1.05+w*.16,.52,.06,.15);xd(h,-.99,.2,-.4,.66),Md(h,.69,.19,.53,ji,.78),Ae(a);let u=new dn({color:"#fff3a9",toneMapped:!1}),d=new kn({color:"#88bcb2",roughness:.62,metalness:.1}),f=i.gates.map(([w,C],v)=>{let R=hr(t,w,1.47,-C),x=2.24,b=L(R,k1,d,0,0,0,x,x,x);for(let T of[-1,1])L(R,ee,Li,T*x,0,0,.155,.27,.16),L(R,Et,T<0?lr:ji,T*(x-.05),-.48,0,.16,.61,.07).rotation.z=T*.13;return L(R,Fa,ti,0,x+.13,0,.13,.26,.13),Ae(R,[b]),R.userData.index=v,{frame:R,hoop:b}}),m=Y1(t,i),_=Sd(t),g=ye(0,0,0),p=ye(0,0,0),E=-1,S=-1;function M(w,C,v,R,x,b){let T=w.domElement.clientWidth/Math.max(1,w.domElement.clientHeight);e.aspect!==T&&(e.aspect=T,e.updateProjectionMatrix());let k=C.phase==="port",G=T<1;if(_.position.set(C.x,.96+(b?0:Math.sin(R*2.3)*.065),-C.s),_.rotation.set(b?0:Math.sin(R*1.6)*.019,-.045*x,b?0:-x*.037),E!==C.gate&&(f.forEach(({frame:q,hoop:Z},K)=>{q.visible=K>=C.gate,Z.material=K===C.gate?u:d}),E=C.gate),S!==C.mail&&(m.forEach((q,Z)=>{q.visible=!(C.mail&1<<Z)}),S=C.mail),b||m.forEach((q,Z)=>{q.visible&&(q.position.y=1.37+Math.sin(R*1.7+Z)*.14,q.rotation.y=Math.sin(R+Z)*.22)}),k){let q=l+(G?0:-2.25),Z=G?Math.max(1.18,.82/T):1.18;p.set(q+6.7*Z,1.05+3.95*Z,-c-3.2+9.4*Z),g.set(q,G?-.95:1.4,-c-3.2)}else{let q=G?8.6:7.5;p.set(C.x*.94,G?4.35:3.75,-C.s+q),g.set(C.x*.96,1.25,-C.s-5.1)}e.position.copy(p),e.lookAt(g),w.render(t,e)}return{render:M,dispose(){$i(t),[r,o,u,d].forEach(w=>w.dispose()),t.clear()}}}var dr=yt("#96674b"),ts=yt("#ce9d68"),fr=yt("#e4be84"),wd=yt("#694d40"),_i=yt("#f5e6bd"),ei=yt("#568a76"),ho=yt("#437e83"),Ms=yt("#bc624a"),za=yt("#344941"),ka=yt("#c49a58"),Tm=yt("#909b8b"),Z1=yt("#73838a"),_h=yt("#dc9e9d"),aw=yt("#729052"),Ed=yt("#4c3936"),Td=yt("#93ad69"),Ad=yt("#a3bc76"),Am=yt("#817875"),Rm=yt("#ada08a"),K1=yt("#ffd48c",{emissive:"#ffb955",emissiveIntensity:.48}),J1=new kn({color:"#a9ded0",transparent:!0,opacity:.22,depthWrite:!1,side:Te,roughness:.37}),$1=new dn({visible:!1}),Ba=new un(1,1,1,32),j1=new un(1,.45,1,12),cw=new Ti(1,.08,5,20),lw=new Xi(1,1,7),Ha=new ve;Ha.setAttribute("position",new ae([0,0,0,.3,-.05,.024,0,-.18,0,0,-.18,0,.3,-.05,.024,0,0,0],3));Ha.computeVertexNormals();var lo=(i,t=0,e=0,n=0)=>{let s=new me;return s.position.set(t,e,n),i.add(s),s},Nn=(i,t,e,n,s)=>Cn(i,Xt,t,ye(...e),ye(...n),s);function We(i,t,e,n,s,r,o,a){return L(i,Et,t,e,n,s,r,o,a)}function Ui(i,t,e,n,s){L(i,we,dr,t,e+s*.5,n,.055,s,.055),L(i,Xt,fr,t,e+s,n,.067,.045,.067)}function gh(i,t,e,n,s=1){L(i,we,K1,t,e,n,.067*s,.115*s,.067*s),L(i,we,za,t,e+.075*s,n,.077*s,.042*s,.077*s),L(i,Xt,ka,t,e-.063*s,n,.053*s,.026*s,.053*s)}function Cm(i,t,e,n,s=.29){We(i,dr,t,e+s*.39,n,s,s*.78,s*.81);for(let r of[-.35,.35])We(i,fr,t+r*s,e+s*.4,n,s*.1,s*.82,s*.84);We(i,ts,t,e+s*.82,n,s*1.04,s*.1,s*.9)}function ur(i,t,e,n,s,r,o,a,c){let l=new Me(t,$1);return l.position.set(e,n,s),l.scale.set(r,o,a),c&&(l.userData.community=c),i.add(l),l}function Q1(i,t,e,n,s){let{x:r,z:o,y:a}=fn,[c,l]=gd(t);L(i,j1,Am,r,a-.82,o,c*.98,1.54,l*.98),L(i,Ba,Rm,r,a-.13,o,c*.999,.2,l*.999),L(i,Ba,Ad,r,a-.045,o,c,.09,l);for(let v=0;v<7;v++){let R=v*2.4;L(i,ee,v%2?Am:Rm,r+Math.cos(R)*c*.72,a-.53-v%3*.11,o+Math.sin(R)*l*.72,c*.33,.42+v%3*.14,l*.34)}let h=4.52,u=r-.29,d=.83,f=Math.max(.08,e(h,o)+.025),m=v=>f+(a-f)*(v-h)/(u-h),_=u-h,g=16;for(let v=0;v<g;v++){let R=h+_*(v+.5)/g;We(i,[ts,fr,dr,fr][v%4],R,m(R)-.037,o,_/g-.005,.073,d+v%3*.012)}for(let v of[-1,1]){let R=o+v*.406;Nn(i,wd,[h,f-.15,R],[u,a-.15,R],.054);let x;for(let b=0;b<4;b++){let T=h+b*_/3,k=m(T);if(Ui(i,T,k,R,.31),x){let G=[(T+x[0])/2,(x[1]+k+.26)/2-.062,R];Nn(i,_i,x,G,.011),Nn(i,_i,G,[T,k+.26,R],.011)}x=[T,k+.26,R]}}let p=ur(i,Et,(h+u)/2,(f+a)/2-.035,o,_,.07,d);p.rotation.z=Math.atan2(a-f,_),s.push(p),s.push(ur(i,Ba,r,a-.035,o,c,.07,l));for(let v=0;v<8;v++){let R=(v+.27)*.78,x=r+Math.cos(R)*c*.92,b=o+Math.sin(R)*l*.92;x<r-.48&&Math.abs(b-o)<.53||(L(i,ee,Td,x,a+.045,b,.104,.095,.093),v%2&&L(i,he,_h,x+.023,a+.13,b,.054,.05,.052))}let E=7.91,S=-.13;if(t>=2){let v=De.x,R=De.z;L(i,Xt,wd,v,a+.09,R,.072,.18,.072),L(i,Ba,ts,v,a+.2,R,.3,.052,.224),L(i,he,ei,v+.066,a+.29,R,.081,.07,.072),L(i,Xt,ka,v+.066,a+.353,R,.045,.016,.045),Nn(i,ei,[v+.11,a+.29,R],[v+.18,a+.333,R],.024);for(let x=0;x<3;x++){let b=x*2.1;L(i,Xt,_i,v+Math.cos(b)*.19,a+.246,R+Math.sin(b)*.13,.026,.035,.026)}Cm(i,E,a,S,.31),n.push(ur(i,Et,E,a+.18,S,.4,.36,.38,"harbor"))}let M=null;if(t===3){M=lo(i);for(let v of[-.44,.44])for(let R of[-.23,.23])Ui(i,De.x+v,a,De.z+R,1.03);for(let v of[-1,1]){let R=We(M,ei,De.x,a+1.1,De.z+v*.19,1.08,.076,.44);R.rotation.x=v*.24,We(M,_i,De.x,a+1.045,De.z+v*.41,1.1,.062,.038)}We(M,ho,De.x,a+1.18,De.z,1.14,.08,.079),Ae(M);for(let v of[-.42,.42])gh(i,De.x+v,a+.81,De.z+.23);L(i,Ha,Ms,E,a+.91,S,1.18,1.1,1),Ui(i,E,a+.22,S,.68)}let w=6.56,C=o-.42;return Ui(i,w,a,C,.39),We(i,ei,w,a+.35,C,.3,.16,.055),n.push(ur(i,Et,w,a+.32,C,.36,.4,.18,"harbor")),M}function tb(i,t,e){for(let s of[-.93,.02])Ui(i,s,.185,.44,.8);Nn(i,dr,[-1,.99,.44],[.1,.99,.44],.04);for(let s=0;s<6;s++){let r=We(i,s%2?_i:ho,-.92+s*.177,1.027,.51,.181,.033,.38);r.rotation.x=-.18,We(i,s%2?_i:ho,-.92+s*.177,.993,.69,.18,.064,.026)}for(let s=0;s<6;s++)Nn(i,ei,[-.88+s*.11,.9,.445],[-.76+s*.11,.55,.445],.006);for(let s=0;s<4;s++)Nn(i,ei,[-.83,.58+s*.09,.445],[-.3,.58+s*.09,.445],.007);if(t>=2){let s=L(i,Xt,ts,-.01,.54,.47,.098,.27,.098);s.rotation.z=Math.PI/2;for(let r of[-.14,.12])L(i,Xt,za,r,.54,.47,.13,.022,.13).rotation.z=Math.PI/2;Cm(i,-.03,.185,1.01,.24)}t===3&&(gh(i,-.83,.86,.61,1.25),gh(i,-.16,.86,.61,.94),L(i,Ha,Ms,-.9,1.29,.44,.92,.95,1),Ui(i,-.9,.99,.44,.3)),e.push(ur(i,Et,-.39,1,.49,1.02,.22,.38,"fishery"))}function eb(i,t,e,n){let o=e(3.57,1.55)+.075,a=t>=2?.73:.39,c=.55,l=3.57,h=t>=2?1.55:1.24,u=t>=2?c:.26;for(let d of[-1,1])We(i,ei,l,o+.034,h+d*u,a*2+.12,.075,.054);for(let d of[-1,1]){let f=l+d*a;We(i,ts,f,o+.054,h,.055,.072,u*2+.1);for(let m of[-1,1])Ui(i,f,o,h+m*u,t===1?.18:.64)}if(t>=2){for(let d of[-1,1]){let f=h+d*u;Nn(i,_i,[l-a,o+.66,f],[l,o+.95,f],.035),Nn(i,_i,[l,o+.95,f],[l+a,o+.66,f],.035)}Nn(i,ei,[l,o+.95,h-u],[l,o+.95,h+u],.037);for(let d of[-1,1])Nn(i,ei,[l+d*a,o+.64,h-u],[l+d*a,o+.64,h+u],.037);if(t===3){for(let d of[-1,1]){let f=We(i,J1,l+d*a*.5,o+.81,h,Math.hypot(a,.29),.018,u*2);f.rotation.z=-d*Math.atan2(.29,a)}gh(i,l,o+.75,h-u,.81),L(i,he,_h,l+a,o+.69,h+u,.09,.09,.08)}}n.push(ur(i,Et,l+a,o+.23,h-u,.17,.46,.17,"glasshouse"))}function nb(i,t,e){let[n,s]=t.id==="harbor"?[4.78,-.12]:t.id==="fishery"?[-.03,.73]:[3.56,1.62],r=t.id==="fishery"?.186:e(n,s)+.03;for(let o=0;o<3;o++)We(i,o%2?ts:fr,n,r+.036+o*.046,s,.36-o*.035,.044,.17).rotation.y=o*.13;Ui(i,n-.12,r,s-.075,.49),L(i,Ha,Ms,n-.12,r+.52,s-.075,.72,.63,.8)}function Pm(i,t,e){let n=new Map,s=[],r=[];function o(a,c){Ad.color.set(["#a1b96e","#84a957","#bd985c","#d9e8e9"][c]),Td.color.set(["#87a569","#73994d","#b79b54","#bfd3cd"][c]);for(let l of oo){let h=a.sites[l.id],u=Object.values(h.stored).some(Boolean)||Object.values(h.aid).some(Boolean),d=h.level+"/"+u,f=n.get(l.id);if(f?.key===d)continue;f&&($i(f.g),f.g.removeFromParent());let m=lo(i),_={g:m,key:d,floors:[],targets:[]};h.level&&(l.id==="harbor"&&(_.canopy=Q1(m,h.level,t,_.targets,_.floors)),l.id==="fishery"&&tb(m,h.level,_.targets),l.id==="glasshouse"&&eb(m,h.level,t,_.targets)),u&&nb(m,l,t);let g=[];m.traverse(p=>{(p.material===Ad||p.material===Td)&&g.push(p)}),Ae(m,g),m.updateWorldMatrix(!0,!0),n.set(l.id,_),s=[...n.values()].flatMap(p=>p.floors),r=[...n.values()].flatMap(p=>p.targets)}}return{refresh:o,showTeaTable(a){let c=n.get("harbor")?.canopy;c&&c.visible===a&&(c.visible=!a,e())},get floors(){return s},get targets(){return r}}}function Im(i){let t=new me;if(i==="woodWhale"){L(t,Ba,Tm,0,.038,0,.23,.076,.15),L(t,he,ts,0,.16,0,.212,.108,.105),L(t,ee,fr,-.156,.224,0,.092,.04,.092).rotation.z=-.42;for(let e of[-1,1])L(t,he,za,.115,.186,e*.089,.013,.012,.011),L(t,ee,dr,.006,.12,e*.09,.054,.018,.066)}else if(i==="carpKite"){L(t,Xt,Tm,0,.036,0,.137,.072,.137),Ui(t,0,.05,0,.72),L(t,he,ho,.139,.65,0,.157,.064,.052),L(t,ee,Ms,.3,.65,0,.082,.076,.026);for(let e of[-1,1])L(t,he,_i,.068,.67,e*.043,.016,.016,.011);L(t,he,Ms,.102,.53,.018,.11,.046,.042),L(t,ee,ka,.216,.53,.016,.05,.052,.02)}else{for(let n of[-.14,.14])for(let s of[-.1,.1])Ui(t,n,0,s,.25);let e=We(t,_i,0,.32,0,.4,.056,.3);e.rotation.x=-.26;for(let n=0;n<4;n++)L(t,ee,[_h,ka,ei,ho][n],(n%2-.5)*.14,.344+(n<2?.025:0),(Math.floor(n/2)-.5)*.12,.044,.015,.041)}return Ae(t),t}var ib=new dn({color:"#33483b",transparent:!0,opacity:.19,depthWrite:!1,side:Te}),sb=new Gs(1,15);function Dm(i,t){let e=lo(i),n=lo(e),s=[],r=[],o=yt(t.color),a=yt(t.light),c=yt(t.id==="lan"?"#cb9474":"#e4b190"),l=t.id==="yu",h=t.id==="lan";e.scale.setScalar(l?1.11:h?.98:.94);let u=new Me(sb,ib);u.rotation.x=-Math.PI/2,u.scale.set(.2,.14,1),u.position.y=.004,e.add(u),L(n,l?Et:we,o,0,.425,0,l?.278:.176,.31,l?.185:.133),We(n,l?dr:a,0,.414,.099,.174,.22,.018),We(n,a,0,.55,.034,.246,.041,.151),L(n,he,c,0,.663,.012,.114,.129,.109),L(n,he,Ed,0,.727,-.021,.12,.084,.111);for(let f of[-.043,.043])L(n,he,za,f,.675,.113,.011,.013,.009);if(l){L(n,he,Ms,0,.782,-.005,.14,.083,.125),We(n,Ms,0,.759,.098,.262,.032,.119),We(n,Ed,0,.619,.108,.095,.017,.016);for(let f of[-.075,.075])We(n,_i,f,.49,.108,.015,.14,.019).rotation.z=f*1.2}else if(h)L(n,he,ho,0,.78,.004,.132,.11,.119),L(n,Xt,a,0,.744,.013,.129,.042,.12),We(n,Ms,-.067,.51,.109,.042,.096,.018).rotation.z=-.18,L(n,we,ts,0,.42,-.13,.102,.17,.102);else{L(n,Xt,fr,0,.752,.007,.201,.032,.175),L(n,he,ka,0,.786,0,.134,.079,.126),L(n,he,_h,.125,.782,.076,.042,.033,.034);for(let f of[-.096,.096])L(n,he,Ed,f,.605,-.029,.038,.086,.042)}for(let f of[-1,1]){let m=lo(e,f*.069,.292,0);We(m,za,0,-.1,0,.094,.197,.104),We(m,wd,0,-.226,.026,.105,.076,.14),r.push(m);let _=lo(n,f*.156,.527,0);L(_,we,o,0,-.082,0,.052,.164,.051),L(_,he,c,0,-.178,.004,.038,.043,.037),s.push(_),f===1&&l&&(Nn(_,dr,[0,-.17,0],[.039,-.27,.073],.013),We(_,Z1,.042,-.27,.071,.084,.045,.046)),f===-1&&!h&&!l&&(L(_,Xt,ei,0,-.22,.015,.063,.087,.057),Nn(_,ei,[.032,-.207,.02],[.102,-.174,.042],.017)),f===-1&&h&&Nn(_,ts,[0,-.179,.016],[-.064,.067,.29],.012),Ae(m),Ae(_)}Ae(n,s);let d=ur(e,Et,0,.43,0,.38,.86,.31,"person-"+t.id);return e.traverse(f=>{f.isMesh&&(f.castShadow=!1)}),{root:e,upper:n,arms:s,legs:r,hit:d}}var Fn=yt("#77553f"),Ss=yt("#a97e55"),Es=yt("#c09465"),Cd=yt("#8a573e"),Lm=yt("#584136"),Dd=yt("#a9b3ad"),Gn=yt("#6f8380"),uo=yt("#3e504b"),Vn=yt("#b8794a"),fo=yt("#f2e2b6"),Pd=yt("#f7e3d0"),yh=yt("#578452"),Id=yt("#93a852"),Fm=yt("#de7f42"),Om=yt("#bc485b"),rb=yt("#d99847"),xh=yt("#93d8ca",{emissive:"#83d9d1",emissiveIntensity:.17}),vh=yt("#ffd280",{emissive:"#ff9c4d",emissiveIntensity:.38}),Va=["#edb1c4","#f0cc75","#f9ecdb","#c39ad7"].map(i=>yt(i)),ob=yt("#b75044"),ab=yt("#dd8c78"),Um=new Ti(1,.065,6,28),Nm=new Xs,Rd=yt("#41847d"),cb=yt("#9edcd9",{emissive:"#3c9ba9",emissiveIntensity:.4}),lb=dh.map(({x:i,z:t})=>({x:i,z:t,width:.274,depth:.226})),Ld=[...lb,...Object.values(Ua)];function Ud(i,t){return Ld.some(e=>Math.abs(i-e.x)<(e.width??e.radius)+.12&&Math.abs(t-e.z)<(e.depth??e.radius)+.12)||Ji.some(e=>Math.hypot(i-e.x,t-e.z)<.2)}function Ga(i,t,e,n,s,r,o){let a=new me;a.position.set(n,r(n,s)+.01,s),i.add(a);let{width:c,depth:l,y:h}=o,u=new Me(Et,new dn({visible:!1}));return u.position.y=h/2,u.scale.set(c,h,l),u.userData.activity={id:t,index:e},a.add(u),{group:a,detector:u}}function bh(i,t,e,n,s=null){L(i,we,yh,t,.074*n,e,.014*n,.147*n,.014*n);let r=L(i,ee,Id,t-.033*n,.091*n,e,.049*n,.022*n,.034*n);r.rotation.z=.36,L(i,ee,yh,t+.025*n,.12*n,e+.012*n,.042*n,.024*n,.038*n).rotation.z=-.3,s&&L(i,ee,s,t,.163*n,e,.06*n,.042*n,.052*n)}function hb(i){let t=new me;if(i==="carrot")for(let[e,n,s]of[[-.12,-.059,.83],[.03,.06,1.13],[.13,-.066,.87]])bh(t,e,n,s),L(t,we,Fm,e,.021,n,.048,.054,.047).rotation.z=Math.PI,L(t,ee,Id,e+.01,.154*s,n,.036,.044,.029);else if(i==="berry"){L(t,he,yh,0,.099,0,.149,.111,.117);for(let[e,n,s]of[[-.114,.113,.066],[.095,.117,.074],[-.045,.161,-.062],[.069,.157,-.049]])L(t,ee,Om,e,n,s,.044,.052,.042),L(t,ee,Id,e,n+.041,s,.033,.017,.026)}else{for(let[e,n,s]of[[-.081,.023,.105],[.089,-.057,.077]])L(t,he,rb,e,s*.69,n,s,s*.77,s),L(t,we,Fn,e,s*1.57,n,.019,.049,.018).rotation.z=.19;bh(t,.01,.098,.72)}return Ae(t),t}function ub(i,t,e,n){let{group:s,detector:r}=Ga(i,"garden",n,e.x,e.z,t,{width:.59,depth:.49,y:.29});L(s,Et,Fn,0,.008,0,.552,.086,.468);let o=L(s,Et,Cd,0,.045,0,.493,.06,.405);for(let u of[-1,1])L(s,Et,Es,u*.251,.077,0,.044,.068,.422),L(s,Et,Ss,0,.077,u*.216,.551,.071,.041);for(let u of[-.247,.247])for(let d of[-.21,.21])L(s,Et,Fn,u,.086,d,.042,.089,.043);let a=[-.13,0,.13].map(u=>L(s,Et,Lm,u,.076,0,.019,.004,.344)),c=L(s,ee,fo,0,.36,0,.038,.061,.038);c.castShadow=!1,c.visible=!1,Ae(s,[o,c,...a]);let l=null,h=null;return{detector:r,update(u,d){if(o.material=u?.watered||d?Lm:Cd,a.forEach(_=>{_.visible=!u?.watered&&!d}),h!==u?.crop&&($i(l),l?.removeFromParent(),h=u?.crop,l=u?hb(u.crop):null,l&&(l.position.y=.082,s.add(l))),!l){c.visible=!1;return}let f=gi.find(({id:_})=>_===u.crop),m=u.growth/f.days;l.scale.setScalar(.28+.72*m),c.visible=m===1}}}function db(i,t){let e=Ua.workshop,n=Ga(i,"workshop",0,e.x,e.z,t,{width:.76,depth:.53,y:.65}),{group:s}=n;L(s,Et,Ss,0,.355,0,.7,.066,.44),L(s,Et,Es,0,.388,0,.71,.029,.43);for(let r of[-.274,.274])for(let o of[-.153,.153])L(s,Et,Fn,r,.172,o,.065,.344,.061);return L(s,Et,Fn,0,.131,0,.6,.041,.334),L(s,Et,uo,-.19,.421,.039,.13,.048,.095).rotation.y=-.14,L(s,Et,Es,-.05,.42,.06,.19,.026,.032).rotation.y=-.14,L(s,Et,Gn,.203,.439,-.099,.156,.083,.12),L(s,ee,xh,.033,.427,-.05,.061,.05,.045),Ae(s),n}function fb(i,t){let e=Ua.board,n=Ga(i,"board",0,e.x,e.z,t,{width:.6,depth:.28,y:.79}),{group:s}=n;s.rotation.y=.09;for(let r of[-.191,.191])L(s,Et,Fn,r,.281,0,.056,.56,.063);L(s,Et,Ss,0,.518,0,.52,.35,.069),L(s,Et,Es,0,.693,0,.578,.068,.146).rotation.x=-.18,L(s,Et,fo,-.113,.508,.042,.148,.194,.009).rotation.z=-.085,L(s,Et,Pd,.103,.524,.043,.166,.16,.008).rotation.z=.089;for(let r of[-.12,.106])L(s,ee,Vn,r,.591,.049,.018,.016,.014);return Ae(s),n}function pb(i,t){let e=Ua.beacon,n=Ga(i,"beacon",0,e.x,e.z,t,{width:.65,depth:.65,y:1.4}),{group:s}=n;L(s,Xt,Gn,0,.052,0,.305,.11,.305),L(s,we,Dd,0,.468,0,.244,.797,.244),L(s,Xt,Gn,0,.17,0,.238,.056,.238),L(s,Xt,Gn,0,.74,0,.193,.059,.193);let r=L(s,Et,Fn,.101,.236,.172,.102,.237,.031);r.rotation.y=.47,L(s,Xt,Fn,0,.856,0,.236,.066,.236);let o=yt("#899d94"),a=yt("#ffcf7f",{emissive:"#ffbb5d",emissiveIntensity:1.08}),c=L(s,Xt,o,0,1.001,0,.137,.225,.137);for(let m=0;m<6;m++){let _=m*Math.PI/3;L(s,Et,Fn,Math.cos(_)*.145,.995,Math.sin(_)*.145,.024,.234,.023)}L(s,we,Vn,0,1.185,0,.223,.141,.223),L(s,ee,fo,0,1.285,0,.049,.054,.049);let l=new ca("#ffbd67",0,3.1,2);l.position.set(0,1.06,0),s.add(l);let h=new me;h.position.y=1.02,s.add(h);let u=new Xi(1.05,5,32,1,!0),d=new hn({side:Te,transparent:!0,depthWrite:!1,blending:fa,uniforms:{strength:{value:0}},vertexShader:`
      varying vec2 beamUv;
      void main() {
        beamUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float strength;
      varying vec2 beamUv;
      void main() {
        float fade = smoothstep(.0, .70, beamUv.y) * (1. - smoothstep(.82, 1., beamUv.y));
        gl_FragColor = vec4(1., .70, .32, fade * strength);
      }`}),f=new Me(u,d);return f.rotation.z=Math.PI/2,f.position.x=2.49,h.add(f),Ae(s,[c,h]),{detector:n.detector,update(m,_,g){c.material=m?a:o,l.intensity=m?.12+2.2*_:0,h.visible=m&&_>.06,h.rotation.y=g*.31+.68,d.uniforms.strength.value=.19*_}}}function mb(i,t,e,n){let{x:s,z:r,id:o}=e,a=Ga(i,"gather",n,s,r,t,{width:.48,depth:.46,y:.33}),{group:c}=a;if(o==="wood"){for(let[u,d,f]of[[1.3,.053,0],[.93,.081,.042]])L(c,Xt,Ss,f,d,-.025,.045,.28,.045).rotation.set(1.39,0,u);L(c,ee,fo,-.094,.063,.02,.045,.036,.041)}else if(o==="stone")L(c,ee,Dd,-.054,.058,.021,.105,.093,.091),L(c,ee,Gn,.087,.058,-.017,.1,.073,.084).rotation.y=1.2;else if(o==="glass")L(c,ee,xh,-.013,.13,0,.102,.176,.095).rotation.set(.11,.33,-.24),L(c,ee,xh,.096,.049,.028,.063,.093,.057).rotation.z=.45;else for(let u=0;u<3;u++)bh(c,(u-1)*.089,u%2*.07-.03,.9-u*.1,o==="seed"?Va[u]:null);let l=new Me(new qs(.125,.151,28),new dn({color:"#ffebaa",transparent:!0,opacity:.8,depthWrite:!1,side:Te}));l.position.y=.027,l.rotation.x=-Math.PI/2,c.add(l);let h=L(c,ee,vh,.048,.25,.017,.023,.044,.026);return h.castShadow=!1,Ae(c,[h,l]),{detector:a.detector,group:c,update(u){let d=.5+.5*Math.sin(u*2.7+n);h.position.y=.25+d*.045,h.rotation.y=u+n,l.scale.setScalar(1.07+d*.3),l.material.opacity=.45+d*.32}}}function Bm(i,t,e){let n=dh.map((l,h)=>ub(i,t,l,h)),s=Ji.map((l,h)=>mb(i,t,l,h)),r=db(i,t),o=fb(i,t),a=pb(i,t),c=[r.detector,o.detector,a.detector,...n.map(({detector:l})=>l)];return{hitTargets(){return[...c,...s.filter(({group:l})=>l.visible).map(({detector:l})=>l)]},refresh(){let l=Di(e.day,e.season)==="rain";n.forEach((h,u)=>h.update(e.plots[u],l)),s.forEach(({group:h},u)=>{h.visible=!e.picked[u]})},update(l,h){s.forEach(u=>{u.group.visible&&u.update(l)}),a.update(e.beacon,h,l),vh.emissiveIntensity=.34+h*.88}}}function zm(i){if(["woodWhale","carpKite","flowerPress"].includes(i))return Im(i);let t=new me;if(i==="planter"){L(t,Et,Fn,0,.069,0,.624,.139,.342),L(t,Et,Ss,0,.118,0,.661,.067,.363),L(t,Et,Cd,0,.157,0,.562,.019,.264);let e=new me;e.position.y=.168,t.add(e),[[-.204,-.038,1.1],[-.092,.058,.87],[.024,-.069,1.18],[.11,.067,.91],[.221,-.019,1]].forEach(([n,s,r],o)=>bh(e,n,s,r,Va[o%Va.length]))}else if(i==="windmill"){L(t,Xt,Dd,0,.052,0,.215,.105,.215),L(t,we,Ss,0,.268,0,.16,.405,.155),L(t,we,Vn,0,.465,0,.169,.098,.163);let e=new me;e.position.set(0,.462,.125),t.add(e),t.userData.rotor=e,L(e,he,Vn,0,0,.021,.053,.055,.043);for(let n=0;n<4;n++){let s=new me;s.rotation.z=n*Math.PI/2+.12,e.add(s),L(s,Et,Fn,0,.144,.004,.026,.267,.023).castShadow=!1,L(s,Et,fo,.047,.198,.003,.089,.168,.022).castShadow=!1}}else if(i==="arch"){let e=[ye(-.348,.02,0),ye(-.335,.49,0),ye(-.23,.691,0),ye(0,.766,0),ye(.23,.691,0),ye(.335,.49,0),ye(.348,.02,0)];e.slice(1).forEach((n,s)=>Cn(t,Xt,Fn,e[s],n,.027)),e.slice(1,-1).forEach(({x:n,y:s,z:r},o)=>{L(t,ee,yh,n,s,r+.024,.097,.101,.056),L(t,ee,Va[o%Va.length],n+.025,s+.044,r+.068,.052,.041,.034)});for(let n of[-.348,.348])L(t,Xt,Gn,n,.038,0,.075,.075,.075);t.scale.y=1.32}else if(i==="lanternPost")L(t,Xt,Gn,0,.051,0,.136,.102,.136),L(t,we,uo,0,.295,0,.026,.47,.026),L(t,Et,uo,.05,.503,0,.126,.041,.037),L(t,Et,vh,.109,.437,0,.095,.104,.092),L(t,we,Vn,.109,.512,0,.078,.056,.074),L(t,Et,uo,.109,.374,0,.11,.035,.107);else if(i==="picnic"){let e=[Pd,ab,ob];for(let n=0;n<5;n++)for(let s=0;s<4;s++)L(t,Et,e[n%2+s%2],(n-2)*.132,.027,(s-1.5)*.111,.132,.016,.111);L(t,Et,Es,.137,.064,-.112,.138,.076,.113),L(t,Et,Ss,.137,.11,-.111,.17,.032,.133),L(t,ee,Fm,-.121,.071,.089,.052,.045,.046),L(t,ee,Om,-.061,.062,.076,.03,.038,.032)}else if(i==="observatory"){L(t,Xt,Gn,0,.043,0,.349,.085,.344),L(t,Xt,Ss,0,.1,0,.302,.034,.302);for(let n=0;n<3;n++){let s=n*Math.PI*2/3;Cn(t,Xt,Fn,ye(Math.cos(s)*.213,.108,Math.sin(s)*.213),ye(0,.398,0),.023)}let e=new me;e.rotation.set(.48,0,-.72),e.position.set(0,.421,0),t.add(e),L(e,Xt,uo,0,0,0,.093,.282,.093),L(e,Xt,Vn,0,.086,0,.105,.055,.105),L(e,Xt,xh,0,.152,0,.105,.043,.106)}else if(i==="pennant"){L(t,Xt,Gn,0,.044,0,.15,.088,.15),L(t,Xt,Es,0,.42,0,.027,.79,.027);for(let e=0;e<4;e++){let n=L(t,Et,e===0?Rd:fo,.041+e*.059,.7+e*.011,.018*Math.sin(e),.076,.16-e*.029,.012);n.rotation.y=Math.cos(e)*.17}L(t,ee,Vn,0,.835,0,.041,.05,.041)}else if(i==="windChime"){for(let e of[-.25,.25])L(t,Xt,Gn,e,.032,0,.081,.064,.081),L(t,Et,Fn,e,.32,0,.034,.59,.039);L(t,Et,Es,0,.625,0,.61,.05,.075);for(let e=0;e<3;e++){let n=(e-1)*.15,s=.4+e*.031;L(t,Xt,uo,n,(.612+s)/2,0,.006,.612-s,.006),L(t,we,[Rd,Vn,Pd][e],n,s,0,.058,.105,.058),L(t,ee,Vn,n,s-.078,0,.015,.032,.015)}}else if(i==="prismLamp"){L(t,Xt,Gn,0,.044,0,.21,.088,.21),L(t,we,Vn,0,.118,0,.145,.091,.145);for(let[e,n,s]of[[0,0,1],[-.11,.04,.57],[.1,.065,.44]])L(t,Nm,cb,e,.14+.21*s,n,.106*s,.24*s,.104*s).rotation.z=-e}else if(i==="starDial")L(t,Xt,Gn,0,.04,0,.23,.081,.23),L(t,we,Vn,0,.18,0,.071,.27,.071),L(t,Um,Vn,0,.41,0,.225,.225,.225).rotation.set(.3,.26,.46),L(t,Um,Rd,0,.41,0,.182,.182,.182).rotation.set(1.01,-.32,-.73),L(t,Nm,vh,0,.41,0,.068,.088,.068);else if(i==="skyBoat"){L(t,Xt,Gn,0,.04,0,.33,.08,.33),L(t,Xt,Es,0,.105,0,.29,.073,.29),L(t,we,Vn,0,.198,0,.055,.14,.055);let e=Sd(t);e.scale.setScalar(.245),e.position.y=.33,e.rotation.y=-.72}else throw new Error("Unknown decoration "+i);return t.userData.rotor&&Ae(t.userData.rotor),Ae(t,[t.userData.rotor]),t.name=ge[i].prop,t}var gb=4.4,_b=1140,yb="\u5DF2\u9886\u53D6",xb={gather:"\u91C7\u96C6",fish:"\u9493\u5230\u9C7C",harvest:"\u6536\u83B7",craft:"\u5236\u4F5C",place:"\u6446\u653E"},vb=["\u6625","\u590F","\u79CB","\u51AC"],bb={collect:[530,710],plant:[420,540],harvest:[470,620,780],bite:[640,820],fish:[525,660,880],build:[400,590,790],reward:[480,640,800,960]};function cn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function po(i,t,e){let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Nd(i){let t=e=>String(e).padStart(2,"0");return t(Math.floor(i/60))+":"+t(i%60)}function Mh(i){let t=ge[i],e=cn("span","supply-icon "+(t.icon??i));return e.setAttribute("aria-hidden","true"),t.tint&&e.style.setProperty("--item-tint",t.tint),e}function km(i,t){let e=URL.createObjectURL(i),n=cn("a");n.href=e,n.download=t,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),1200)}function Hm({world:i,terrainHeight:t,state:e,inventory:n,stash:s,snapshot:r,renderInventory:o,refreshShadows:a,say:c,approach:l,getPosition:h,onJournalOpen:u,views:d}){let f=Bm(i,t,e),m=document.querySelector(".experience"),_=document.querySelector(".day-label"),g=document.querySelector(".time-label"),p=document.querySelector(".weather-label"),E=document.querySelector(".journal"),S=document.querySelector(".journal-toggle"),M=E.querySelector(".journal-close"),w=E.querySelector(".journal-content"),C=E.querySelector(".wallet"),v=[...E.querySelectorAll("[data-tab]")],R=E.querySelector(".save-file"),x=document.querySelector(".pond-list"),b={night:0,twilight:0,cloud:0,weather:"clear"},T="board",k=0,G=0,q=!1,Z=null,K=!0;function ht(){let D=e.minute,U=e.day,F=Di(U,e.season);b.weather=F,b.night=1-po(305,425,D)+po(1050,1200,D);let X=po(310,365,D)*(1-po(385,457,D)),lt=po(945,1065,D)*(1-po(1115,1225,D));b.twilight=Math.max(X*.67,lt),b.cloud={clear:0,cloud:.34,rain:.67,snow:.4}[F],m.style.setProperty("--night",b.night.toFixed(3)),m.style.setProperty("--twilight",b.twilight.toFixed(3)),m.style.setProperty("--cloud",b.cloud.toFixed(3)),m.classList.toggle("dark-sky",b.night>.48),_.textContent="\u7B2C "+U+" \u65E5",g.textContent=Nd(D),g.dateTime=g.textContent,p.textContent=yd[F],C.textContent=e.coins+" \u8D1D\u5E01"}function j(D,U=0){if(K||!Z||Z.state!=="running")return;let F=Z.currentTime+U,X=Z.createOscillator(),lt=Z.createGain();X.type="sine",X.frequency.setValueAtTime(D,F),lt.gain.setValueAtTime(1e-4,F),lt.gain.exponentialRampToValueAtTime(.075,F+.027),lt.gain.exponentialRampToValueAtTime(1e-4,F+.2),X.connect(lt).connect(Z.destination),X.start(F),X.stop(F+.22)}function ct(D){bb[D].forEach((U,F)=>j(U,F*.079))}async function bt(){if(!K){K=!0,B();return}try{Z??=new AudioContext,await Z.resume(),K=!1,ct("collect"),B()}catch{c("\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u97F3\u6548\u3002")}}function It(){d.stockPond(e.pondFish),x.textContent=e.pondFish.map(D=>ge[D].name).join(" \xB7 ")||"\u53EF\u4EE5\u5728\u5C9B\u5FD7\u7684\u56FE\u9274\u4E2D\u653E\u517B\u6E14\u83B7"}function vt(D,U){f.refresh(),It(),a(),s(),o(),ht(),E.hidden||B(),d.villageChanged?.(),D&&c(D),U&&ct(U)}function Ot(D,U,F={}){let X=cn("button","panel-button"+(F.primary?" primary":""),D);return X.type="button",F.disabled&&(X.disabled=!0),F.key&&(X.dataset.key=F.key),F.pressed!==void 0&&X.setAttribute("aria-pressed",String(F.pressed)),X.addEventListener("click",U),X}function Gt(...D){let U=cn("div","panel-actions");return U.append(...D),U}function Wt(D,U,F=""){let X=cn("article","journal-card"),lt=cn("div","card-row");return lt.append(cn("strong","",D)),F&&lt.append(cn("span","tagline",F)),X.append(lt),U&&X.append(cn("p","",U)),X}function st(D){let U=cn("div","costs");for(let[F,X]of Object.entries(D)){let lt=n[F]<X?"cost short":"cost";U.append(cn("span",lt,ge[F].name+" "+n[F]+"/"+X))}return U}function dt(D){w.append(cn("h3","",D))}function Mt(D){let U=cn("div","card-meter"),F=cn("i");return F.style.width=D+"%",U.setAttribute("aria-hidden","true"),U.append(F),U}let Ct=D=>Object.entries(D.goals).every(([U,F])=>e.progress[U]>=F);function St(D){e.claimed.includes(D.id)||!Ct(D)||(e.claimed.push(D.id),e.coins+=D.coins,cr(n,D.bonus),vt("\u59D4\u6258\u5DF2\u5B8C\u6210\uFF0C\u6536\u4E0B\u4E86 "+D.coins+" \u8D1D\u5E01\u548C\u5956\u52B1\u7269\u8D44\u3002","reward"))}function Jt(){e.beacon||e.claimed.length<or.length||!ar(n,Na)||(cr(n,Na,-1),e.beacon=!0,e.coins+=45,vt("\u822A\u706F\u4EAE\u8D77\u6765\u4E86\uFF01\u4E09\u6761\u8FDC\u5C9B\u822A\u7EBF\u5DF2\u7ECF\u5F00\u653E\uFF0C\u5DE5\u574A\u4E5F\u89E3\u9501\u4E86\u89C2\u661F\u53F0\u3002","reward"))}function ue(D){e.orderDay===e.day||!ar(n,D.materials)||(cr(n,D.materials,-1),e.orderDay=e.day,e.coins+=D.coins,vt("\u8865\u7ED9\u5DF2\u7ECF\u4EA4\u4ED8\uFF0C\u83B7\u5F97 "+D.coins+" \u8D1D\u5E01\u3002","reward"))}function z(){dt("\u822A\u706F\u4FEE\u590D");let D=Wt(e.beacon?"\u822A\u706F\u5DF2\u70B9\u4EAE":"\u7ED9\u6765\u5F80\u7684\u6E21\u8239\u7559\u4E00\u76CF\u706F",e.beacon?"\u591C\u665A\u4E3A\u4E91\u821F\u6307\u5F15\u65B9\u5411\u3002\u6253\u5F00\u822A\u56FE\u53EF\u9A76\u5F80\u98CE\u94C3\u5CAC\u3001\u7409\u7483\u7901\u548C\u843D\u661F\u53F0\u3002":"\u5B8C\u6210\u4E0B\u9762\u56DB\u9879\u59D4\u6258\uFF0C\u518D\u4EA4\u6750\u6599\u4FEE\u590D\u897F\u5CB8\u822A\u706F\uFF0C\u5C31\u80FD\u9A76\u5F80\u4E09\u5EA7\u8FDC\u5C9B\u3002\u767D\u5E06\u6E7E\u73B0\u5728\u5373\u53EF\u8BD5\u822A\u3002",e.claimed.length+"/"+or.length+" \u9879\u59D4\u6258");D.classList.add("feature"),D.append(Mt(e.claimed.length/or.length*100)),e.beacon||D.append(st(Na),Gt(Ot("\u4FEE\u590D\u822A\u706F \xB7 45 \u8D1D\u5E01\u5956\u52B1",Jt,{key:"repair",primary:!0,disabled:e.claimed.length<or.length||!ar(n,Na)}))),D.append(Gt(Ot("\u6253\u5F00\u4E91\u6D77\u822A\u56FE",d.openChart,{key:"chart"}))),w.append(D);for(let lt of or){let Rt=e.claimed.includes(lt.id),Ht=Object.entries(lt.goals).map(([tn,si])=>xb[tn]+" "+Math.min(si,e.progress[tn])+"/"+si).join(" \xB7 "),Le=Wt(lt.title,lt.text,Rt?yb:Ht);Rt||Le.append(Gt(Ot("\u9886 "+lt.coins+" \u8D1D\u5E01\u548C\u7269\u8D44",()=>St(lt),{key:"claim-"+lt.id,disabled:!Ct(lt)}))),w.append(Le)}dt("\u6BCF\u65E5\u8865\u7ED9");let U=pm(e.day),F=e.orderDay===e.day,X=Wt(U.title,F?"\u4ECA\u5929\u7684\u8865\u7ED9\u5DF2\u4EA4\u4ED8\uFF0C\u660E\u5929\u4F1A\u6709\u65B0\u59D4\u6258\u3002":"",U.coins+" \u8D1D\u5E01");F||X.append(st(U.materials),Gt(Ot("\u4EA4\u4ED8\u8865\u7ED9",()=>ue(U),{key:"daily",disabled:!ar(n,U.materials)}))),w.append(X)}function ce(D,U){if(e.plots[D]||!n[U.seed])return;n[U.seed]--;let F=Ta(e.village.sites.glasshouse.level,D);e.plots[D]={crop:U.id,growth:0,watered:F||b.weather==="rain"},vt("\u64AD\u4E0B\u4E86"+U.name+(F?"\uFF0C\u82B1\u623F\u6C34\u69FD\u5DF2\u6D47\u597D\u8FD9\u5757\u5730\u3002":b.weather==="rain"?"\uFF0C\u96E8\u6C34\u5DF2\u7ECF\u6D47\u900F\u83DC\u5730\u3002":"\u3002\u6D47\u6C34\u540E\uFF0C\u5B83\u4F1A\u5728\u6B21\u65E5\u957F\u5927\u3002"),"plant")}function Vt(D){let U=e.plots[D];!U||U.watered||(U.watered=!0,vt("\u6D47\u597D\u6C34\u4E86\uFF0C\u83DC\u5730\u660E\u5929\u4F1A\u957F\u5927\u4E00\u4E9B\u3002","plant"))}function wt(D,U){let F=e.plots[D];if(!F||F.crop!==U.id||F.growth<U.days)return 0;let X=se(U);return n[U.id]+=X,e.progress.harvest++,e.plots[D]=null,X}function Dt(D,U){let F=wt(D,U);F&&vt("\u6536\u83B7\u4E86 "+F+" \u4EFD"+U.name+"\u3002","harvest")}function se(D){return D.yield+ +(D.season===e.season)+ +(e.village.sites.glasshouse.level===3)}function Lt(D){let U=0;for(let[F,X]of e.plots.entries()){if(!X)continue;let lt=gi.find(({id:Rt})=>Rt===X.crop);D==="harvest"?U+=wt(F,lt):X.growth<lt.days&&!X.watered&&(X.watered=!0,U++)}U&&vt(D==="harvest"?"\u4E00\u5171\u6536\u83B7\u4E86 "+U+" \u4EFD\u4F5C\u7269\u3002":"\u7ED9 "+U+" \u5757\u83DC\u5730\u6D47\u597D\u4E86\u6C34\u3002",D==="harvest"?"harvest":"plant")}function Bt(D,U=!1){let F=b.weather==="rain";e.day++,e.minute=D;let X=Di(e.day,e.season)==="rain";e.picked.fill(!1);for(let[lt,Rt]of e.plots.entries()){if(!Rt)continue;let Ht=gi.find(({id:Le})=>Le===Rt.crop);(Rt.watered||F)&&(Rt.growth=Math.min(Rt.growth+1,Ht.days)),Rt.watered=X||Ta(e.village.sites.glasshouse.level,lt)}vt(U?"\u65B0\u7684\u4E00\u5929\u5F00\u59CB\u4E86\u3002\u6750\u6599\u5DF2\u5237\u65B0\uFF0C\u6628\u5929\u6D47\u8FC7\u6C34\u7684\u4F5C\u7269\u957F\u5927\u4E86\u3002":"\u65B0\u7684\u4E00\u5929\u5F00\u59CB\u4E86\u3002",U?"collect":null)}function ne(){l({x:1.48,z:-.395},()=>{G=0,Bt(445,!0)},"\u6B63\u5728\u56DE\u6728\u5C4B\u4F11\u606F\u3002")?_t():c("\u56DE\u6728\u5C4B\u7684\u8DEF\u88AB\u6321\u4F4F\u4E86\u3002\u53EF\u4EE5\u6536\u56DE\u6321\u8DEF\u7684\u88C5\u9970\u3002")}function ie(){dt("\u6728\u5C4B\u83DC\u56ED"),w.append(cn("p","","\u6D47\u6C34\u540E\uFF0C\u4F5C\u7269\u4F1A\u5728\u6B21\u65E5\u751F\u957F\u3002\u4E0B\u96E8\u4F1A\u81EA\u52A8\u6D47\u6C34\uFF0C\u5F53\u5B63\u6536\u83B7\u591A\u4E00\u4EFD\u3002"));let D=cn("div","crop-tabs");e.plots.forEach((X,lt)=>{let Rt=gi.find(({id:Ht})=>Ht===X?.crop);D.append(Ot("\u5730\u5757 "+(lt+1),()=>{k=lt,B()},{key:"plot-"+lt,pressed:lt===k})),D.lastElementChild.title=Rt?.name??"\u7A7A\u5730\u5757"}),w.append(D);let U=e.plots[k];if(U){let X=gi.find(({id:tn})=>tn===U.crop),lt=U.growth>=X.days,Rt=lt?"\u53EF\u4EE5\u6536\u83B7":U.watered?"\u4ECA\u5929\u5DF2\u6D47\u6C34":"\u9700\u8981\u6D47\u6C34",Ht=lt?"\u6536\u83B7 "+se(X)+" \u4EFD\uFF0C\u53EF\u5728\u5C0F\u94FA\u51FA\u552E\u6216\u4EA4\u4ED8\u59D4\u6258\u3002":"\u751F\u957F\u8FDB\u5EA6 "+U.growth+"/"+X.days,Le=Wt(X.name,Ht,Rt);Le.append(Mt(U.growth/X.days*100),Gt(lt?Ot("\u6536\u83B7"+X.name,()=>Dt(k,X),{key:"harvest",primary:!0}):Ot(U.watered?"\u4ECA\u5929\u5DF2\u6D47\u6C34":"\u6D47\u6C34",()=>Vt(k),{key:"water",disabled:U.watered,primary:!0}))),w.append(Le)}else for(let X of gi){let lt=Wt(X.name,X.days+" \u4E2A\u6D47\u6C34\u65E5\u540E\u6210\u719F\uFF0C\u9002\u5408"+vb[X.season]+"\u5B63\u6536\u83B7\u3002","\u79CD\u5B50 \xD7"+n[X.seed]);lt.append(Gt(Ot("\u64AD\u79CD"+X.name,()=>ce(k,X),{key:"plant-"+X.id,disabled:n[X.seed]===0}))),w.append(lt)}let F=e.plots.filter(Boolean).map(X=>({p:X,days:gi.find(lt=>lt.id===X.crop).days}));w.append(Gt(Ot("\u6D47\u704C\u5168\u90E8",()=>Lt("water"),{key:"water-all",disabled:!F.some(({p:X,days:lt})=>!X.watered&&X.growth<lt)}),Ot("\u6536\u83B7\u5168\u90E8\u6210\u719F\u4F5C\u7269",()=>Lt("harvest"),{key:"harvest-all",disabled:!F.some(({p:X,days:lt})=>X.growth>=lt)}),Ot("\u56DE\u6728\u5C4B\u4F11\u606F\u5230\u6B21\u65E5",ne,{key:"garden-rest"})))}function I(D){D.beacon&&!e.beacon||D.atlas&&!cd(e.voyage)||D.id==="rod"&&e.rod||!ar(n,D.materials)||(cr(n,D.materials,-1),D.id==="rod"?(e.rod=!0,vt("\u8F7B\u6728\u9C7C\u7AFF\u5DF2\u7ECF\u6362\u4E0A\uFF0C\u591C\u91CC\u53EF\u4EE5\u8BD5\u9493\u661F\u6591\u9C7C\u3002","build")):(n[D.id]++,e.progress.craft++,vt("\u505A\u597D\u4E86"+ge[D.id].name+"\uFF0C\u53BB\u80CC\u5305\u5C31\u80FD\u6446\u653E\u3002","build")))}function y(){dt("\u624B\u4F5C\u5DE5\u574A");for(let D of fm){let U=D.name??ge[D.id].name,F=D.beacon&&!e.beacon||D.atlas&&!cd(e.voyage),X=D.id==="rod"&&e.rod,lt=Wt(U,D.text,F?D.atlas?"\u6536\u96C6\u4E09\u679A\u8FDC\u5C9B\u822A\u5370":"\u4FEE\u590D\u822A\u706F\u540E\u89E3\u9501":X?"\u5DF2\u88C5\u5907":"");!F&&!X&&lt.append(st(D.materials),Gt(Ot("\u5236\u4F5C"+U,()=>I(D),{key:"craft-"+D.id,disabled:!ar(n,D.materials)}))),w.append(lt)}}function P(D){e.coins<D.cost||(e.coins-=D.cost,n[D.seed]++,vt("\u4E70\u5230\u4E86\u4E00\u888B"+ge[D.seed].name+"\u3002","collect"))}function W(D,U=1){let F=ge[D];!F.sell||U<1||n[D]<U||(n[D]-=U,e.coins+=F.sell*U,vt("\u5356\u51FA"+F.name+" \xD7"+U+"\uFF0C\u83B7\u5F97 "+F.sell*U+" \u8D1D\u5E01\u3002","collect"))}function $(){dt("\u4E70\u79CD\u5B50");for(let U of gi){let F=Wt(ge[U.seed].name,"","\u5DF2\u6709 "+n[U.seed]+" \u888B");F.append(Gt(Ot("\u8D2D\u4E70 \xB7 "+U.cost+" \u8D1D\u5E01",()=>P(U),{key:"buy-"+U.seed,disabled:e.coins<U.cost}))),w.append(F)}dt("\u51FA\u552E\u7269\u8D44");let D=Object.entries(ge).filter(([U,F])=>F.sell&&n[U]>0);D.length||w.append(cn("p","","\u80CC\u5305\u91CC\u6682\u65F6\u6CA1\u6709\u53EF\u4EE5\u51FA\u552E\u7684\u7269\u8D44\u3002")),D.forEach(([U,F])=>{let X=Wt(F.name,"","\u6301\u6709 "+n[U]),lt=Gt(Ot("\u51FA\u552E \xB7 "+F.sell+" \u8D1D\u5E01",()=>W(U),{key:"sell-"+U}));n[U]>1&&lt.append(Ot("\u552E\u51FA\u5168\u90E8 \xB7 "+F.sell*n[U]+" \u8D1D\u5E01",()=>W(U,n[U]),{key:"sell-all-"+U})),X.append(lt),w.append(X)})}function tt(D){!n[D]||e.pondFish.includes(D)||e.pondFish.length>=Da||(n[D]--,e.pondFish.push(D),vt(ge[D].name+"\u6E38\u8FDB\u4E86\u6C60\u5858\u3002","collect"))}function V(D){let U=e.pondFish.indexOf(D);U<0||(e.pondFish.splice(U,1),n[D]++,vt(ge[D].name+"\u5DF2\u56DE\u5230\u80CC\u5305\u3002","collect"))}function nt(){let D=Qn.filter(({id:F})=>e.caught[F]>0).length;dt("\u6C60\u5858\u56FE\u9274 \xB7 "+D+"/"+Qn.length);let U=Wt("\u89C2\u8D4F\u9C7C\u6C60","\u4ECE\u80CC\u5305\u9009\u9C7C\u653E\u517B\uFF0C\u6BCF\u79CD\u53EF\u517B\u4E00\u6761\u3002\u4E5F\u53EF\u4EE5\u968F\u65F6\u635E\u56DE\u80CC\u5305\u3002",e.pondFish.length+"/"+Da+" \u6761");e.pondFish.length&&U.append(cn("p","",e.pondFish.map(F=>ge[F].name).join("\u3001"))),U.append(Gt(Ot("\u5230\u6C60\u8FB9\u89C2\u9C7C",()=>{d.pond(),_t(),c("\u6C60\u8FB9\u89C2\u9C7C\u4E2D\u3002\u70B9\u300C\u590D\u4F4D\u89C6\u89D2\u300D\u53EF\u770B\u5168\u5C9B\u3002")},{key:"watch-pond"}))),w.append(U);for(let F of Qn){let X=e.caught[F.id],lt=Wt(X?F.name:"\u5F85\u53D1\u73B0",F.clue,X?"\u9493\u5230 "+X+" \u6761":"");if(X){let Rt=lt.querySelector("strong"),Ht=cn("span","inline-item");Rt.before(Ht),Ht.append(Mh(F.id),Rt)}e.pondFish.includes(F.id)?lt.append(Gt(Ot("\u635E\u56DE\u80CC\u5305",()=>V(F.id),{key:"retrieve-"+F.id}))):n[F.id]>0&&lt.append(Gt(Ot("\u653E\u517B\u4E00\u6761",()=>tt(F.id),{key:"keep-"+F.id,disabled:e.pondFish.length>=Da}))),w.append(lt)}}function ot(D){e.minute=D,G=0,vt("\u73B0\u5728\u662F "+Nd(D)+"\u3002")}function ut(){km(new Blob([JSON.stringify(r(),null,2)],{type:"application/json"}),"\u6D6E\u5C9B\u56DB\u5B63-\u7B2C"+e.day+"\u65E5.json"),c("\u5DF2\u5BFC\u51FA\u5F53\u524D\u5C9B\u5C7F\u5B58\u6863\u3002")}R.addEventListener("change",async()=>{let D=R.files[0];if(R.value="",!!D)try{let U=JSON.parse(await D.text());if(!U?.inventory||typeof U.inventory!="object"||Array.isArray(U.inventory)||!Array.isArray(U.layout)||U.version!==void 0&&![1,2,3,Ia].includes(U.version))throw new Error("Save format");if(!confirm("\u5BFC\u5165\u5B58\u6863\u4F1A\u66FF\u6362\u5F53\u524D\u5C9B\u5C7F\u7684\u8FDB\u5EA6\u548C\u5E03\u7F6E\u3002\u786E\u5B9A\u5BFC\u5165\uFF1F"))return;localStorage.setItem(Pa,JSON.stringify(uh(U))),q=!0,location.reload()}catch{c("\u65E0\u6CD5\u5BFC\u5165\u8FD9\u4EFD\u5B58\u6863\uFF0C\u8BF7\u9009\u62E9\u4ECE\u300C\u6D6E\u5C9B\u56DB\u5B63\u300D\u5BFC\u51FA\u7684 JSON \u6587\u4EF6\u3002")}});async function at(){try{let D=await d.capture();km(D,"\u6D6E\u5C9B\u56DB\u5B63-\u7B2C"+e.day+"\u65E5.png"),c("\u5DF2\u62CD\u4E0B\u5F53\u524D\u89C6\u89D2\u3002")}catch{c("\u8FD9\u6B21\u62CD\u7167\u6CA1\u6709\u6210\u529F\u3002")}}function gt(){dt("\u65F6\u6BB5\u4E0E\u4F11\u606F");let D=Wt("\u7B2C "+e.day+" \u65E5 \xB7 "+Nd(e.minute),"\u65F6\u6BB5\u4F1A\u6539\u53D8\u5149\u7EBF\u548C\u591C\u95F4\u6E14\u83B7\u3002\u8FDB\u5165\u6B21\u65E5\u540E\uFF0C\u91C7\u96C6\u70B9\u4F1A\u5237\u65B0\uFF0C\u6D47\u8FC7\u6C34\u7684\u4F5C\u7269\u4E5F\u4F1A\u957F\u5927\u3002",yd[b.weather]);D.append(Gt(Ot("\u6E05\u6668",()=>ot(475),{key:"morning"}),Ot("\u9EC4\u660F",()=>ot(1065),{key:"sunset"}),Ot("\u591C\u665A",()=>ot(1260),{key:"night"}),Ot("\u56DE\u6728\u5C4B\u4F11\u606F\u5230\u6B21\u65E5",ne,{key:"tool-rest"}))),w.append(D),dt("\u89C6\u89D2\u4E0E\u58F0\u97F3");let U=Wt(d.following()?"\u8DDF\u968F\u89D2\u8272":"\u81EA\u7531\u89C6\u89D2","\u62CD\u7167\u4F1A\u4FDD\u5B58\u7EAF\u5C9B\u5C7F\u753B\u9762\u3002");U.append(Gt(Ot(d.following()?"\u53D6\u6D88\u8DDF\u968F":"\u8DDF\u968F\u89D2\u8272",()=>{d.toggle(),B()},{key:"follow"}),Ot("\u4FEF\u77B0\u6D6E\u5C9B",()=>{d.overhead(),_t()},{key:"overhead"}),Ot("\u62CD\u7167",at,{key:"photo"}),Ot(K?"\u5F00\u542F\u97F3\u6548":"\u5173\u95ED\u97F3\u6548",bt,{key:"audio"}))),w.append(U);let F=d.economy(),X=Wt("\u753B\u9762\u8BBE\u7F6E","\u7701\u7535\u6A21\u5F0F\u5C06\u5E27\u7387\u9650\u5236\u4E3A 30 \u5E27\uFF0C\u5E76\u964D\u4F4E\u9AD8\u5206\u5C4F\u548C\u9634\u5F71\u7684\u7ED8\u5236\u5206\u8FA8\u7387\u3002");X.append(Gt(Ot("\u6807\u51C6\u753B\u8D28",()=>{d.setEconomy(!1),B()},{key:"quality-full",pressed:!F}),Ot("\u7701\u7535\u6A21\u5F0F",()=>{d.setEconomy(!0),B()},{key:"quality-low",pressed:F}))),w.append(X),dt("\u5B58\u6863");let lt=Wt("\u6D4F\u89C8\u5668\u5185\u81EA\u52A8\u4FDD\u5B58","\u5BFC\u51FA\u4E00\u4EFD JSON \u53EF\u4EE5\u5907\u4EFD\u8FDB\u5EA6\uFF0C\u6216\u5E26\u5230\u53E6\u4E00\u6D4F\u89C8\u5668\u7EE7\u7EED\u73A9\u3002");lt.append(Gt(Ot("\u5BFC\u51FA\u5B58\u6863",ut,{key:"export"}),Ot("\u5BFC\u5165\u5B58\u6863",()=>R.click(),{key:"import"}))),w.append(lt)}let Nt={board:z,garden:ie,workshop:y,shop:$,collection:nt,tools:gt};function B(D=!1){let U=w.scrollTop,F=w.contains(document.activeElement)?document.activeElement.dataset.key:null;if(w.replaceChildren(),Nt[T](),v.forEach(X=>{X.setAttribute("aria-pressed",String(X.dataset.tab===T))}),w.scrollTop=D?0:U,F&&!D){let X=w.querySelector('[data-key="'+F+'"]');X&&!X.disabled&&X.focus({preventScroll:!0})}}function Q(D=T){u(),T=D,E.hidden=!1,S.setAttribute("aria-expanded","true"),B(!0),M.focus({preventScroll:!0})}function _t(D=!1){E.hidden=!0,S.setAttribute("aria-expanded","false"),D&&S.focus({preventScroll:!0})}function N(){E.hidden?Q():_t(!0)}function it(D){let U=Ji[D];if(e.picked[D])return!1;let F=ge[U.id];return l(U,()=>{if(e.picked[D])return;e.picked[D]=!0;let X=+(e.village.buddy==="he");n[U.id]+=U.amount+X,e.progress.gather++,vt("\u91C7\u5230\u4E86"+F.name+" \xD7"+(U.amount+X)+(X?"\uFF0C\u9752\u79BE\u5E2E\u4F60\u591A\u6536\u4E86\u4E00\u4EFD\u3002":"\u3002"),"collect")},"\u6B63\u5728\u8D70\u5411"+F.name+"\u3002")}function pt(){d.beforeGather();let D=h(),U=Ji.map((F,X)=>({index:X,distance:Math.hypot(F.x-D.x,F.z-D.z)})).filter(({index:F})=>!e.picked[F]).sort((F,X)=>F.distance-X.distance);U.length?U.some(({index:F})=>it(F))||c("\u9644\u8FD1\u7684\u91C7\u96C6\u8DEF\u7EBF\u88AB\u6321\u4F4F\u4E86\u3002"):c("\u4ECA\u5929\u7684\u6750\u6599\u90FD\u91C7\u5B8C\u4E86\u3002\u4F11\u606F\u4E00\u665A\u540E\u4F1A\u6709\u65B0\u7684\u3002")}return S.addEventListener("click",N),M.addEventListener("click",()=>_t(!0)),v.forEach(D=>D.addEventListener("click",()=>{T=D.dataset.tab,B(!0)})),document.querySelector(".gather-action").addEventListener("click",pt),ht(),f.refresh(),It(),{atmosphere:b,tone:j,toggleSound:bt,soundOn:()=>!K,commit:vt,receiveCargo:D=>vt(D,"reward"),isImporting:()=>q,season:()=>e.season,get upgradedRod(){return e.rod},setSeason(D){if(D!==e.season){if(e.season=D,Di(e.day,D)==="rain")for(let U of e.plots)U&&(U.watered=!0);vt()}},castContext(){let D=e.village,U=D.sites.fishery.level;return{season:e.season,weather:b.weather,salvage:U>0&&D.salvage,fishery:U,preference:U===3?D.preference:null,fisher:D.buddy==="lan",minute:e.minute,night:e.minute>=_b||e.minute<360,rod:e.rod}},onCatch(D,U,F){if(!D){c("\u8FD9\u6B21\u7A7A\u7AFF\u3002\u518D\u629B\u4E00\u6B21\u8BD5\u8BD5\u3002");return}let X=sr.includes(D),lt=1+(X?Number(F.salvage&&F.fishery>=2)+Number(F.fisher):0);n[D]+=lt;let Rt=e.village.delivery,Ht=X&&Rt?Ra(e.village,n,Rt,D,lt):0,Le=Qn.find(gn=>gn.id===D),tn=Le&&!e.caught[D];Le&&(e.caught[D]++,e.progress.fish++),U&&e.coins++;let si=Ht?"\uFF0C"+Ht+" \u4EFD\u76F4\u9001"+bs(Rt).name+(Ht<lt?"\uFF0C\u5176\u4F59\u653E\u5165\u80CC\u5305":""):tn?"\uFF0C\u5DF2\u767B\u8BB0\u56FE\u9274":"\uFF0C\u5DF2\u653E\u5165\u80CC\u5305";vt("\u9493\u5230\u4E86"+ge[D].name+(lt>1?" \xD7"+lt:"")+si+(U?"\u3002\u53CA\u65F6\u6536\u7AFF\u591A\u5F97 1 \u8D1D\u5E01\u3002":"\u3002"),"fish")},onPlace(){e.progress.place++,vt(null,"build")},hitTargets:f.hitTargets,useSite({id:D,index:U}){D==="gather"?it(U)||c("\u6682\u65F6\u8D70\u4E0D\u5230\u90A3\u91CC\u3002"):D==="garden"?(k=U,Q("garden")):D==="beacon"&&e.beacon?d.openChart():Q(D==="beacon"?"board":D)},gatherNearest:pt,toggle:N,close:_t,sound:ct,isOpen:()=>!E.hidden,update(D,U){if(G+=D*gb,G>=1){let F=Math.floor(G);G-=F;let X=e.minute+F;X>=1440?Bt(X-1440):(e.minute=X,ht(),X%12===0&&s())}f.update(U,b.night)}}}function Sh(i,t,e){let n=i.getBoundingClientRect();if(!n.width||!n.height)return null;let s=Math.min(window.devicePixelRatio||1,2),r=Math.max(1,Math.round(n.width*s)),o=Math.max(1,Math.round(n.height*s));(i.width!==r||i.height!==o)&&(i.width=r,i.height=o);let a=i.getContext("2d");return a.setTransform(i.width/t,0,0,i.height/e,0,0),a.clearRect(0,0,t,e),a}function Wn(i,t,e,n=1){i.strokeStyle=e,i.lineWidth=n,i.lineJoin="round",i.lineCap="round",i.beginPath(),t.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.stroke()}function Ni(i,t,e,n){i.beginPath(),t.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.closePath(),i.fillStyle=e,i.fill(),n&&(i.strokeStyle=n,i.lineWidth=1.1,i.stroke())}function Vm(i,t,e){let r=Sh(i,800,465);if(!r)return;let o=r.createLinearGradient(0,0,800,465);o.addColorStop(0,"#c9ddce"),o.addColorStop(.52,"#e0e8d6"),o.addColorStop(1,"#bfd6ca"),r.fillStyle=o,r.fillRect(0,0,800,465);for(let h=26;h<800;h+=50)Wn(r,[[h,0],[h,465]],"#627e721e");for(let h=23;h<465;h+=50)Wn(r,[[0,h],[800,h]],"#627e721e");for(let h=0;h<74;h++){let u=(h*191+43)%800,d=(h*237+65)%465;Wn(r,[[u,d],[u+4,d+1],[u+8,d-1],[u+12,d]],"#568e8a42",1)}let a=(h,u,d,f,m,_)=>{let g=[];for(let p=0;p<54;p++){let E=p*2*Math.PI/54,S=1+.13*Math.sin(3*E+m)+.09*Math.cos(5*E-m)+.045*Math.sin(11*E+m);g.push([h+Math.cos(E)*d*S*_,u+Math.sin(E)*f*S*_])}return g};[[71,41,67,28,4],[724,379,71,28,15],[70,431,32,13,8],[425,66,19,12,8],[384,365,43,21,2],[160,305,51,25,7],[236,117,72,28,5],[522,243,59,28,13],[635,89,62,22,1],[557,273,19,10,9],[217,154,21,8,1],[104,290,18,7,8],[688,118,17,9,1]].forEach(([h,u,d,f,m])=>{if([1.63,1.4,1.18].forEach(_=>{let g=a(h,u,d,f,m,_);Wn(r,[...g,g[0]],"#6a989053",1)}),Ni(r,a(h,u,d,f,m,1),"#f5ecd1","#869c82"),Ni(r,a(h-2,u-1,d,f,m,.82),"#c6cd9d"),Ni(r,a(h+1,u-2,d,f,m,.6),"#adb991"),d>35){for(let _=0;_<3;_++){let g=h-d*.49+_*10,p=u-f*.5+Math.sin(_+m)*4;Ni(r,[[g-6,p+4],[g,p-8+_%2*3],[g+7,p+4]],"#b3b597","#82957b")}for(let _=0;_<5;_++){let g=h+d*.4+_%3*4,p=u-f*.1+Math.floor(_/3)*5;Ni(r,[[g-2.3,p+2],[g,p-4],[g+2.6,p+2]],"#77967b")}}});let l=[384,365];for(let h of Pi){let[u,d]=[h.place[0]*8,h.place[1]*4.65];r.beginPath(),r.moveTo(...l),r.quadraticCurveTo((u+l[0])/2+(h.id==="cove"?-12:30),(l[1]+d)/2+18,u,d),r.strokeStyle=h.id===t?h.color:e[h.id]?"#668c72":"#77938b",r.lineWidth=h.id===t?3:1.45,r.setLineDash([3,6]),r.stroke(),r.setLineDash([])}Ni(r,[[l[0]-8,l[1]+2],[l[0],l[1]-9],[l[0]+9,l[1]+2]],"#b76f50","#805f4d"),r.font="bold 14px system-ui",r.fillStyle="#355851",r.fillText("\u6D6E\u5C9B",l[0]-13,l[1]+20),r.save(),r.translate(67,101),r.strokeStyle="#66887f",r.lineWidth=1.2,r.beginPath(),r.arc(0,0,16,0,Math.PI*2),r.stroke();for(let h=0;h<8;h++){let u=h%2?14:25;Ni(r,[[0,-u],[3.4,0],[0,0]],"#60877a"),Ni(r,[[0,-u],[-3.4,0],[0,0]],"#eddfb9"),r.rotate(Math.PI/4)}r.fillStyle="#496e64",r.font="bold 11px Georgia",r.fillText("N",-4,-28),r.restore(),r.strokeStyle="#728f78",r.lineWidth=1,r.strokeRect(4,4,792,457);for(let h=10;h<800;h+=16)Wn(r,[[h,4],[h,h%32===10?9:7]],"#7d9580")}function Gm(i,t,e,n){let o=Sh(i,320,110);if(!o)return;let a=d=>12+d/Ci(t)*296,c=d=>110*.52+d*3.3;for(let d=0;d<3;d++)Wn(o,[[6,16+d*36],[314,16+d*36]],"#8faaa44d");let l=[[0,0],...t.gates,[t.gates.at(-1)[0],Ci(t)]].map(([d,f])=>[a(f),c(d)]);o.setLineDash([4,6]),Wn(o,l,"#70998e",1.8),o.setLineDash([]),t.gates.forEach(([d,f],m)=>{o.beginPath(),o.arc(a(f),c(d),m===e.gate?5:3.5,0,7),o.fillStyle=m<e.gate?"#749b75":m===e.gate?"#b87736":"#a0aba0",o.fill()}),n.forEach((d,f)=>{e.mail&1<<f||Ni(o,[[a(d.s),c(d.x)-3],[a(d.s)+3,c(d.x)],[a(d.s),c(d.x)+3],[a(d.s)-3,c(d.x)]],"#cd9258")});let h=a(e.s),u=c(e.x);Ni(o,[[h+7,u],[h-5,u-4.5],[h-3,u],[h-5,u+4.5]],"#215d5b","#f9f0d6")}var Wm=(i,t)=>[(i+.5)/5*100,(t+.5)/4*100];function Xm(i,t){let s=Sh(i,400,240);if(!s)return;for(let o=1;o<5;o++)Wn(s,[[o*400/5,0],[o*400/5,240]],"#849b8c67");for(let o=1;o<4;o++)Wn(s,[[0,o*240/4],[400,o*240/4]],"#849b8c67");let r=t.path.map(([o,a])=>[(o+.5)*400/5,(a+.5)*240/4]);Wn(s,r,"#d7a23f55",12),Wn(s,r,"#e29b28",4),s.fillStyle="#c17d2b",s.fillRect(0,2.5*240/4-13,9,26),s.fillStyle=t.lit?"#d18f20":"#497779",s.fillRect(390,3.5*240/4-14,10,28)}function qm(i,t){let e=Sh(i,400,240);if(!e)return;let n=Sa.map(([s,r])=>[s*4,r*2.4]);e.fillStyle="#30485d",e.fillRect(0,0,400,240);for(let s=0;s<39;s++)e.fillStyle=s%4?"#bfcfcd":"#ffe6af",e.fillRect(s*109%400,s*67%240,1.9,1.9);e.setLineDash([5,5]),ro.forEach(([s,r])=>Wn(e,[n[s],n[r]],"#adc7c4",2)),e.setLineDash([]),Wn(e,t.map(s=>n[s]),"#f0c675",4)}function Se(i,t,e){let n=document.createElement(i);return t!==void 0&&(n.textContent=t),e&&(n.className=e),n}function pr(i,t,e){let n=Se("button",i,t);return n.type="button",n.addEventListener("click",e),n}var Ym=i=>Object.entries(i).map(([t,e])=>ge[t].name+" \xD7"+e).join("\u3001"),Eh=(i,t,e)=>Math.min(e,Math.max(t,i));function Zm({state:i,inventory:t,stash:e,enter:n,leave:s,receive:r,tone:o,toggleSound:a,soundOn:c,reducedMotion:l}){let h=i.voyage,u=document.querySelector(".experience"),d=u.querySelector("#voyage"),f=B=>d.querySelector(B),m=u.querySelector(".chart-toggle"),_=u.querySelector("#scene"),g=f(".atlas"),p=f(".sailing"),E=f(".port-panel"),S=f(".port-body"),M=f(".map-pins"),w=f(".chart-paper"),C=f(".route-info"),v=f(".atlas-log"),R=f(".course-paper"),x=f(".mail-tally"),b=f(".course-meta"),T=f(".helm-guide"),k=f(".pilot"),G=f(".boost"),q=f(".moor"),Z=new Set,K=new Map,ht="home",j=h.trip?.id??"cove",ct=null,bt=[],It=null,vt=null,Ot=0,Gt=0,Wt=0,st=0,dt=0,Mt=0,Ct=0,St="",Jt=!1,ue=0,z="";function ce(B){ht=B;let Q=B==="home";d.hidden=Q,g.hidden=B!=="chart",p.hidden=B!=="sail",u.classList.toggle("voyage-open",!Q),u.classList.toggle("sailing-sky",B==="sail"),_.inert=B==="chart",_.setAttribute("aria-label",B==="sail"?"\u4E91\u821F\u822A\u884C\u573A\u666F":"\u53EF\u65CB\u8F6C\u7684\u4E09\u7EF4\u6D6E\u5C9B"),_.setAttribute("aria-describedby",B==="sail"?"voyage-keys":"scene-keys"),m.setAttribute("aria-expanded",String(!Q)),m.querySelector("span").textContent=h.trip?"\u7EED\u822A\u56FE":"\u822A\u56FE",Z.clear(),K.clear(),Ct++,Q&&s()}function Vt(){if(ht==="chart"&&Vm(w,j,h.records),ht==="sail"&&ct&&h.trip?.phase==="port"){let B=S.querySelector("canvas");B&&ct.puzzle==="stars"&&qm(B,h.trip.stars),B&&ct.puzzle==="mirrors"&&Xm(B,dd(h.trip.mirrors))}}let wt=new ResizeObserver(Vt);wt.observe(w),wt.observe(E);let Dt=Pi.map(B=>{let Q=pr("","map-pin",()=>{j=B.id,se()});return Q.style.left=B.place[0]+"%",Q.style.top=B.place[1]+"%",Q.style.setProperty("--pin",B.color),Q.dataset.route=B.id,Q.append(Se("i"),Se("strong",B.name)),M.append(Q),Q});function se(){let B=ad(j),Q=h.records[B.id],_t=h.trip,N=_t?.id===B.id,it=Ma(B,i.beacon);d.style.setProperty("--route",B.color),Dt.forEach((X,lt)=>{let Rt=Pi[lt];X.setAttribute("aria-pressed",String(Rt===B)),X.setAttribute("aria-label",Rt.name+(Ma(Rt,i.beacon)?"":"\uFF0C\u4FEE\u590D\u822A\u706F\u540E\u5F00\u653E"))}),C.replaceChildren(Se("span",B.type,"route-kind"),Se("h3",B.name),Se("p",B.description));let pt=Se("div",void 0,"route-facts");pt.append(Se("span",B.gates.length+" \u9053\u822A\u6807"),Se("span",B.gates.length+" \u4E2A\u4E91\u90AE\u888B"),Se("span",Q?"\u5DF2\u5F80\u8FD4 "+Q.trips+" \u6B21":it?"\u822A\u7EBF\u5DF2\u5F00\u653E":"\u7B49\u5F85\u822A\u706F")),C.append(pt,Se("p",Q?"\u5DF2\u83B7\u300C"+B.stamp+"\u300D \xB7 \u6700\u4F73\u90AE\u888B "+Q.best+"/"+B.gates.length:"\u9996\u6B21\u8FD4\u822A\u53EF\u5E26\u56DE\u300C"+ge[B.gift].name+"\u300D\u548C\u300C"+B.stamp+"\u300D\u3002","route-detail"));let D=N?"\u7EE7\u7EED"+(_t.phase==="port"?"\u63A2\u7D22":"\u822A\u884C"):it?"\u542F\u822A":"\u4FEE\u590D\u822A\u706F\u540E\u5F00\u653E";_t&&!N&&it&&(D="\u6709\u5176\u4ED6\u822A\u7A0B\u5F85\u7EED");let U=pr(D,"sail-primary",()=>ie(B));U.disabled=!it||!!(_t&&!N),U.dataset.sail="start",C.append(U),_t&&!N?C.append(pr("\u67E5\u770B\u6682\u6CCA\u7684\u822A\u7A0B","sail-secondary",()=>{j=_t.id,se()})):N&&C.append(pr("\u653E\u5F03\u672C\u6B21\u822A\u7A0B","sail-secondary",()=>{confirm("\u653E\u5F03\u672C\u6B21\u822A\u7A0B\uFF1F\u9014\u4E2D\u6536\u96C6\u7684\u90AE\u888B\u5C06\u4E00\u540C\u653E\u5F03\u3002")&&(h.trip=null,e(),Lt(),ce("chart"),se())})),it&&(!_t||N)&&C.append(Se("p",matchMedia("(pointer: coarse)").matches?"\u70B9\u6309\u5DE6\u53F3\u8235\u5FAE\u8C03\uFF0C\u957F\u6309\u8FDE\u7EED\u638C\u8235\u3002\u4E5F\u53EF\u5F00\u542F\u9886\u822A\u8F85\u52A9\u3002":"A / D \u638C\u8235\uFF0CW \u52A0\u901F\uFF0CG \u5207\u6362\u9886\u822A\u8F85\u52A9\u3002","sail-instructions")),v.replaceChildren(Se("strong","\u822A\u5370\u7C3F \xB7 "+Object.keys(h.records).length+"/"+Pi.length));let F=Se("div",void 0,"stamp-list");Pi.forEach(X=>F.append(Se("span",X.stamp,h.records[X.id]?"earned":""))),v.append(F),Vt()}function Lt(){It?.dispose(),It=null,vt=null}function Bt(){ht==="home"&&n(),ht==="sail"&&e(),j=h.trip?.id??j,ce("chart"),se(),f(".atlas-close").focus({preventScroll:!0})}function ne(){ht==="sail"&&e(),ce("home"),Lt(),m.focus({preventScroll:!0})}function ie(B){!Ma(B,i.beacon)||h.trip&&h.trip.id!==B.id||(h.trip||(h.trip=ud(B,Math.floor(Math.random()*ir.length))),ct=B,bt=ah(ct),vt!==B.id&&(Lt(),It=wm(B),vt=B.id),u.style.setProperty("--voyage-sky",B.sky),u.style.setProperty("--voyage-horizon",B.horizon),u.dataset.voyageRoute=B.id,d.style.setProperty("--route",B.color),f(".route-type").textContent=B.type,f(".route-name").textContent=B.name,ce("sail"),Ot=0,dt=0,Mt=0,st=0,Wt=0,ue=0,St="",Jt=!1,e(),I(),h.trip.phase==="sail"?_.focus({preventScroll:!0}):S.querySelector("button")?.focus({preventScroll:!0}))}function I(){let B=h.trip.phase==="port";E.hidden=!B,f(".sail-hud").hidden=B,B?(at(),ct.puzzle==="bells"&&!lh(ct,h.trip)&&!h.trip.notes&&nt()):W()}function y(){let B=h.trip;if(ht!=="sail"||B?.phase!=="port"||!lh(ct,B))return;let Q=h.records[ct.id],_t=pd(ct,B,!Q);h.records[ct.id]={trips:(Q?.trips??0)+1,best:Math.max(Q?.best??0,Ea(B.mail))},i.coins+=_t.coins,cr(t,_t.items),h.trip=null;let N="\u4ECE"+ct.name+"\u5E26\u56DE "+_t.coins+" \u8D1D\u5E01\u3001"+Ym(_t.items)+"\u3002";r(N),ne()}function P(B){z=B,ue=Gt+1.75}function W(){let B=h.trip;if(!B||B.phase!=="sail")return;let Q=ct.gates[B.gate],_t=Q?Q[0]-B.x:0,N=Q?Math.abs(_t)<1.6?"\u4FDD\u6301\u822A\u5411\uFF0C\u7A7F\u8FC7\u91D1\u8272\u5149\u73AF":_t<0?"\u5411\u5DE6\u638C\u8235\uFF0C\u5BF9\u51C6\u91D1\u8272\u5149\u73AF":"\u5411\u53F3\u638C\u8235\uFF0C\u5BF9\u51C6\u91D1\u8272\u5149\u73AF":"\u6CBF\u5F15\u6865\u62B5\u8FBE\u6CCA\u4F4D",it=Gt<ue?z:B.pilot?"\u9886\u822A\u4E2D \xB7 \u53EF\u4EE5\u968F\u65F6\u624B\u52A8\u638C\u8235":N;T.textContent!==it&&(T.textContent=it);let pt="\u90AE\u888B "+Ea(B.mail)+"/"+bt.length;x.textContent!==pt&&(x.textContent=pt);let D="\u822A\u6807 "+B.gate+"/"+ct.gates.length+" \xB7 \u8DDD\u6E2F "+Math.max(0,Math.ceil(Ci(ct)-B.s))+" \u4E91\u91CC";b.textContent!==D&&(b.textContent=D),k.setAttribute("aria-pressed",String(B.pilot)),k.textContent=B.pilot?"\u5173\u95ED\u9886\u822A":"\u9886\u822A\u8F85\u52A9",G.disabled=Mt>0,G.textContent=dt>0?"\u987A\u98CE\u4E2D":Mt>0?"\u84C4\u98CE "+Math.ceil(Mt):"\u626C\u5E06\u52A0\u901F",Gm(R,ct,B,bt)}function $(){ht!=="sail"||h.trip.phase!=="sail"||Mt>0||(dt=2.5,Mt=6,P("\u987A\u98CE\u626C\u5E06\uFF0C\u822A\u901F\u63D0\u9AD8"),W())}function tt(){ht!=="sail"||h.trip.phase!=="sail"||(h.trip.pilot=!h.trip.pilot,ue=0,e(),W())}function V(B){let Q=h.trip,_t=ct.gates[Q.gate],N=Ci(ct),it=Number(Z.has("ArrowRight")||Z.has("KeyD"))-Number(Z.has("ArrowLeft")||Z.has("KeyA")),pt=0;for(let Rt of K.values())pt+=Rt.direction;let D=Math.sign(it+pt),U=Math.sin(Q.s*.105+ct.gates.length)*ct.wind,F=dt>0||Z.has("KeyW")||Z.has("ArrowUp")?10:5.5;(Z.has("ArrowDown")||Z.has("KeyS"))&&(F=2.35);let X=D*8+U;if(Q.pilot&&!D){let Rt=bt[Q.gate],Ht=Rt&&!(Q.mail&1<<Q.gate)&&Q.s<Rt.s+.5?Rt:null,Le=Ht?.x??_t?.[0]??ct.gates.at(-1)[0];X=Eh((Le-Q.x)*3.15,-8.6,8.6),Ht&&Rt.s-Q.s<2.2&&Math.abs(Q.x-Le)>1.1&&(F=Math.min(F,1.45))}Ot+=(X-Ot)*(1-Math.exp(-B*9)),Q.x=Eh(Q.x+Ot*B,-11,11),Q.s=Math.min(Q.s+B*F,_t?.[1]??N);let lt=!1;bt.forEach((Rt,Ht)=>{!(Q.mail&1<<Ht)&&Math.hypot(Rt.x-Q.x,Rt.s-Q.s)<1.78&&(Q.mail|=1<<Ht,lt=!0,P("\u63A5\u5230\u4E91\u90AE\u888B \xB7 \u8FD4\u822A\u53EF\u9886\u8D1D\u5E01"),o(720))}),_t&&Q.s>=_t[1]&&Math.abs(Q.x-_t[0])<1.79?(Q.gate++,lt=!0,o(560),P("\u7A7F\u8FC7\u7B2C "+Q.gate+" \u9053\u822A\u6807")):!_t&&Q.s>=N&&(Q.phase="port",lt=!0,Z.clear(),K.clear(),I(),o(800),S.querySelector("button")?.focus({preventScroll:!0})),dt=Math.max(0,dt-B),Mt=Math.max(0,Mt-B),Wt+=B,st+=B,(lt||Wt>=1.25)&&(Wt=0,e()),(lt||st>=.1)&&(st=0,W())}function nt(){if(ht!=="sail"||ct.puzzle!=="bells")return;let B=++Ct;ir[h.trip.motif].forEach((Q,_t)=>{setTimeout(()=>{if(B!==Ct)return;let N=[...S.querySelectorAll("[data-bell]")];N.forEach(it=>it.classList.remove("ringing")),N[Q]?.classList.add("ringing"),o([430,574,722][Q]),setTimeout(()=>{B===Ct&&N[Q]?.classList.remove("ringing")},350)},180+_t*530)})}function ot(B){e(),at(),B&&(S.querySelector('[data-focus="'+B+'"]')??S.querySelector("[data-sail=return]"))?.focus({preventScroll:!0})}function ut(B,Q,_t,N){let it=pr(B,Q,N);return it.dataset.focus=_t,it}function at(){let B=h.trip;if(!B||B.phase!=="port")return;let Q=lh(ct,B);S.replaceChildren(Se("span",ct.name+" \xB7 \u9760\u6E2F","port-kind"));let _t=Se("h3",ct.port);if(_t.id="port-title",S.append(_t),Q){S.append(Se("p",ct.puzzle==="mail"?"\u90AE\u4EAD\u6536\u5230\u4E86\u4F60\u7684\u822A\u7A0B\u8BB0\u5F55\uFF0C\u53EF\u4EE5\u88C5\u8D27\u8FD4\u822A\u4E86\u3002":"\u5C9B\u4E0A\u7684\u4FE1\u6807\u91CD\u65B0\u6709\u4E86\u56DE\u5E94\uFF0C\u53EF\u4EE5\u628A\u53D1\u73B0\u5E26\u56DE\u5BB6\u4E86\u3002"));let it=pd(ct,B,!h.records[ct.id]);S.append(Se("div",it.coins+" \u8D1D\u5E01\u3000\xB7\u3000"+Ym(it.items),"reward-line"),Se("p","\u672C\u6B21\u90AE\u888B "+Ea(B.mail)+"/"+bt.length+(h.records[ct.id]?"":"\u3000\xB7\u3000\u65B0\u822A\u5370\u300C"+ct.stamp+"\u300D")));let pt=pr("\u88C5\u8D27\u8FD4\u822A","sail-primary",y);pt.dataset.sail="return",S.append(pt);return}if(ct.puzzle==="bells"){S.append(Se("p","\u770B\u98CE\u94C3\u4F9D\u6B21\u4EAE\u8D77\uFF0C\u518D\u6309\u76F8\u540C\u987A\u5E8F\u6572\u54CD\u3002\u5DF2\u6572 "+B.notes+"/4\u3002"));let it=Se("div",void 0,"bell-row");ld.forEach((D,U)=>{let F=ut(D,"bell-key","bell"+U,()=>{Ct++,o([430,574,722][U]),ir[B.motif][B.notes]===U?(B.notes++,St="\u94C3\u97F3\u76F8\u548C\u3002"):(B.notes=0,St="\u4E0A\u4E00\u4E32\u94C3\u97F3\u6563\u5F00\u4E86\uFF0C\u53EF\u4EE5\u91CD\u542C\u3002"),ot("bell"+U)});F.dataset.bell=U,it.append(F)}),S.append(it);let pt=Se("div",void 0,"port-bottom");pt.append(pr("\u91CD\u542C\u98CE\u94C3","sail-secondary",nt),ut(c()?"\u5173\u95ED\u94C3\u58F0":"\u5F00\u542F\u94C3\u58F0","sail-secondary","bell-sound",async()=>{await a(),!(ht!=="sail"||h.trip?.phase!=="port")&&(at(),S.querySelector('[data-focus="bell-sound"]')?.focus(),c()&&nt())}),ut(Jt?"\u6536\u8D77\u4E50\u8C31":"\u67E5\u770B\u4E50\u8C31","sail-secondary","score",()=>{Jt=!Jt,at(),S.querySelector('[data-focus="score"]')?.focus()})),S.append(pt),Jt&&S.append(Se("p",ir[B.motif].map(D=>ld[D]).join(" \u2192 ")))}else if(ct.puzzle==="mirrors"){S.append(Se("p","\u70B9\u955C\u7247\u6539\u53D8\u53CD\u5149\u65B9\u5411\uFF0C\u8BA9\u5DE6\u4FA7\u7684\u91D1\u8272\u5149\u675F\u8FDB\u5165\u53F3\u4E0B\u65B9\u7684\u63A5\u6536\u5668\u3002"));let it=Se("div",void 0,"puzzle-board"),pt=Se("canvas");pt.setAttribute("aria-hidden","true"),it.append(pt),hd.forEach(([D,U],F)=>{let X=ut(B.mirrors[F]?"\u2572":"\u2571","mirror","mirror"+F,()=>{B.mirrors[F]=1-B.mirrors[F],St="",o(540+F*44),ot("mirror"+F)}),[lt,Rt]=Wm(D,U);X.style.left=lt+"%",X.style.top=Rt+"%",X.dataset.mirror=F,X.setAttribute("aria-label","\u7B2C"+(F+1)+"\u9762\u955C\u7247\uFF0C"+(B.mirrors[F]?"\u53CD\u659C":"\u6B63\u659C")+"\uFF0C\u70B9\u51FB\u8F6C\u5411"),it.append(X)}),S.append(it),S.append(ut("\u67E5\u770B\u5149\u8DEF\u63D0\u793A","sail-secondary","prismhelp",()=>{St="\u5149\u675F\u5E94\u5148\u5411\u4E0A\uFF0C\u518D\u5411\u53F3\u3001\u5411\u4E0B\uFF0C\u6700\u540E\u5411\u53F3\u79BB\u5F00\u3002",ot("prismhelp")}))}else{S.append(Se("p","\u4ECE\u4EAE\u661F\u51FA\u53D1\uFF0C\u4E00\u7B14\u8D70\u5B8C\u516D\u6761\u865A\u7EBF\u3002\u661F\u661F\u53EF\u4EE5\u91CD\u8BBF\uFF0C\u6BCF\u6761\u8FDE\u7EBF\u53EA\u8D70\u4E00\u6B21\u3002\u5DF2\u8FDE "+(B.stars.length-1)+"/6\u3002"));let it=Se("div",void 0,"puzzle-board"),pt=Se("canvas");pt.setAttribute("aria-hidden","true"),it.append(pt),Sa.forEach(([F,X],lt)=>{let Rt=B.stars.at(-1)===lt,Ht=ut(String(lt+1),Rt?"current-star":"","star"+lt,()=>{ch(B.stars,lt)?(B.stars.push(lt),St="",o(460+48*lt)):St="\u8BF7\u9009\u62E9\u7531\u4E00\u6761\u672A\u8D70\u865A\u7EBF\u76F8\u8FDE\u7684\u661F\u661F\u3002",ot("star"+lt)});Ht.style.left=F+"%",Ht.style.top=X+"%",Ht.dataset.star=lt,Ht.setAttribute("aria-label","\u661F "+(lt+1)+(Rt?"\uFF0C\u5F53\u524D\u4F4D\u7F6E":"")),it.append(Ht)}),S.append(it);let D=Se("div",void 0,"port-bottom"),U=ut("\u9000\u56DE\u4E00\u6B65","sail-secondary","undo",()=>{B.stars.length>1&&B.stars.pop(),St="",ot("undo")});U.disabled=B.stars.length<2,D.append(U,ut("\u627E\u4E0B\u4E00\u9897\u661F","sail-secondary","hint",()=>{let F=fd(B.stars);St=F?"\u4E0B\u4E00\u6B65\u53EF\u4EE5\u8FDE\u5230\u661F "+(F[B.stars.length]+1)+"\u3002":"\u8FD9\u6761\u7EBF\u8DEF\u8D70\u8FDB\u4E86\u5C3D\u5934\uFF0C\u5148\u9000\u56DE\u4E00\u6B65\u3002",ot("hint")})),S.append(D)}let N=Se("div",St,"puzzle-note");N.setAttribute("role","status"),S.append(N),Vt()}m.addEventListener("click",Bt),f(".atlas-close").addEventListener("click",ne),q.addEventListener("click",Bt),G.addEventListener("click",$),k.addEventListener("click",tt),d.querySelectorAll(".steer").forEach(B=>{let Q=Number(B.dataset.steer);B.addEventListener("pointerdown",_t=>{_t.button===0&&(B.setPointerCapture(_t.pointerId),K.set(_t.pointerId,{direction:Q,startX:h.trip.x,time:performance.now()}),_t.preventDefault())}),B.addEventListener("pointerup",_t=>{let N=K.get(_t.pointerId);if(K.delete(_t.pointerId),N&&h.trip?.phase==="sail"&&performance.now()-N.time<190){let it=(h.trip.x-N.startX)*Q;h.trip.x=Eh(h.trip.x+Math.max(0,.85-it)*Q,-11,11),W()}}),["pointercancel","lostpointercapture"].forEach(_t=>B.addEventListener(_t,N=>K.delete(N.pointerId))),B.addEventListener("click",_t=>{_t.detail===0&&ht==="sail"&&h.trip.phase==="sail"&&(h.trip.x=Eh(h.trip.x+Q*1.4,-11,11),W())})});let gt=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyW","KeyA","KeyS","KeyD"];window.addEventListener("keydown",B=>{if(!(B.ctrlKey||B.metaKey||B.altKey)){if(B.code==="KeyM"&&!B.repeat){B.preventDefault(),ht==="chart"?ne():Bt();return}if(ht!=="home"){if(B.code==="Escape"&&!B.repeat){B.preventDefault(),ht==="chart"?ne():Bt();return}ht!=="sail"||h.trip?.phase!=="sail"||(gt.includes(B.code)&&(B.preventDefault(),Z.add(B.code)),B.code==="KeyG"&&!B.repeat&&(B.preventDefault(),tt()),B.code==="Space"&&!B.repeat&&B.target.tagName!=="BUTTON"&&(B.preventDefault(),$()))}}}),window.addEventListener("keyup",B=>Z.delete(B.code));function Nt(){Z.clear(),K.clear(),e()}return window.addEventListener("blur",()=>{Z.clear(),K.clear()}),window.addEventListener("pagehide",Nt),document.addEventListener("visibilitychange",()=>{document.hidden&&Nt()}),m.querySelector("span").textContent=h.trip?"\u7EED\u822A\u56FE":"\u822A\u56FE",{chart:Bt,active:()=>ht!=="home",frame(B,Q){return ht==="home"?!1:(ht==="sail"&&It&&h.trip&&(Gt+=Q,h.trip.phase==="sail"&&V(Q),It.render(B,h.trip,Q,Gt,Ot,l.matches)),!0)}}}var Fd=new Map;function Km(i,t,e,n){if(!Fd.has(i)){let r=document.createElement("canvas");r.width=t*2,r.height=e*2;let o=r.getContext("2d");o.scale(2,2),o.lineCap="round",o.lineJoin="round",n(o),Fd.set(i,r.toDataURL())}let s=document.createElement("img");return s.src=Fd.get(i),s.alt="",s.width=t,s.height=e,s}function bn(i,t,e,n){i.beginPath(),t.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.closePath(),i.fillStyle=e,i.fill(),n&&(i.strokeStyle=n,i.lineWidth=1.4,i.stroke())}function Ze(i,t,e,n,s,r,o=0){i.beginPath(),i.ellipse(t,e,n,s,o,0,Math.PI*2),i.fillStyle=r,i.fill()}function Qe(i,t,e,n=1.5){i.beginPath(),t.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.strokeStyle=e,i.lineWidth=n,i.stroke()}function wh(i){let t=Km(i.id,96,96,e=>{let n="#594d41",s=i.id==="lan"?"#c99777":"#e5b492";e.fillStyle=i.light,e.fillRect(0,0,96,96);for(let r=0;r<5;r++)Qe(e,[[r*29-32,96],[r*29+36,0]],"#ffffff35",5);if(Ze(e,47,98,35,31,i.color),bn(e,[[28,75],[43,69],[50,80],[36,86]],"#f6e3bf"),Ze(e,46,50,23,28,"#5d483d"),Ze(e,49,53,21,25,s),Ze(e,68,54,4,6,s),Ze(e,30,53,4,6,s),i.id==="yu")Ze(e,46,36,26,15,"#a45d45",-.1),bn(e,[[20,38],[58,32],[80,36],[75,41],[24,44]],"#874d3c",n),bn(e,[[38,63],[44,60],[49,61],[54,60],[59,64],[51,65],[47,64]],"#604c42"),bn(e,[[29,75],[37,73],[40,86],[57,85],[62,75],[67,77],[63,96],[34,96]],"#846041"),Qe(e,[[57,87],[57,93],[46,93]],"#dcb883");else if(i.id==="lan"){Ze(e,45,32,24,19,"#487d80",-.12),bn(e,[[21,36],[65,31],[71,39],[24,45]],"#d4d9b6",n);for(let r=0;r<6;r++)Qe(e,[[25+r*7,37],[28+r*7,42]],"#879f93",1);bn(e,[[28,75],[46,70],[62,77],[43,84],[34,93],[34,84]],"#bd664f")}else{Ze(e,28,69,6,12,"#675042",.14),Ze(e,67,68,6,11,"#675042",-.12),Ze(e,47,31,22,16,"#cbaa6e"),Ze(e,48,37,36,7,"#dfc080",-.08),Qe(e,[[28,33],[47,34],[65,29]],"#738451",3);for(let r=0;r<5;r++){let o=r*Math.PI*2/5;Ze(e,66+Math.cos(o)*3.4,31+Math.sin(o)*3.4,3.2,3.4,"#d78583")}Ze(e,66,31,2,2,"#eed493"),bn(e,[[34,74],[40,73],[42,81],[55,81],[60,73],[65,74],[63,94],[35,96]],"#a3a477")}for(let r of[41,57])Ze(e,r,54,1.7,2.2,n),Qe(e,[[r-2,50],[r+2,49]],n,1);Qe(e,[[49,55],[47,60],[50,60]],"#b08365",1),Qe(e,[[47,67],[51,68],[55,66]],n,1.2),Ze(e,36,60,3.8,1.9,"#cf9380"),Ze(e,62,59,3.4,1.7,"#cf9380")});return t.className="v-portrait",t}function Od(i,t){let e=Km(i+"-"+t,260,102,n=>{let s="#426b62",r="#b79667",o="#eee1bd",a=i==="harbor"?"#e4e6cd":i==="fishery"?"#d5e7de":"#e1e9cf";n.fillStyle=a,n.fillRect(0,0,260,102);for(let c=-120;c<360;c+=16)Qe(n,[[c,0],[c+150,102]],"#6a8e781c",1),Qe(n,[[c,102],[c+150,0]],"#6a8e781c",1);if(i==="harbor"){bn(n,[[111,52],[149,30],[225,38],[235,57],[193,74],[138,68]],"#afbc8d",s),bn(n,[[111,52],[138,68],[193,74],[235,57],[218,76],[184,91],[144,79]],"#9caa92",s),bn(n,[[25,73],[112,46],[130,53],[43,83]],r,s);for(let c=0;c<9;c++)Qe(n,[[30+c*9,72-c*2.8],[43+c*9,80-c*2.8]],"#ede0ba",2);for(let c=0;c<4;c++){let l=34+c*24,h=69-c*7.5;Qe(n,[[l,h],[l,h-11]],s,2)}if(Qe(n,[[34,58],[58,51],[82,44],[106,35]],s,1),t>=2&&(Ze(n,173,49,15,6,r),Qe(n,[[173,51],[173,59]],s,2),Ze(n,173,44,3,4,s)),t>=3){for(let c of[155,190])Qe(n,[[c,53],[c,26]],s,3);bn(n,[[145,29],[165,15],[181,11],[203,24],[184,30],[161,34]],"#799c8a",s)}}else if(i==="fishery"){for(let c=0;c<5;c++)Qe(n,[[29+c*8,86-c*5],[87+c*8,90-c*5],[171+c*9,74-c*4],[222,75-c*5]],"#84aea263",1.3);bn(n,[[51,67],[130,47],[207,56],[131,83]],r,s);for(let[c,l]of[[65,65],[136,76],[190,57]])Qe(n,[[c,l],[c,l-31]],s,3);bn(n,[[55,32],[117,18],[198,26],[142,47]],o,s);for(let c=0;c<4;c++)bn(n,[[60+c*20,32+c*2.8],[75+c*20,35+c*2.8],[134+c*16,20+c*1.5],[121+c*16,19+c*1.5]],"#679b93");for(let c=0;c<6;c++)Qe(n,[[74+c*8,42],[84+c*8,64]],s,1);t>=2&&(Ze(n,164,54,8,8,s),Ze(n,167,53,6,7,r)),t>=3&&(Qe(n,[[138,47],[138,54]],s),Ze(n,138,59,5,6,"#d3a353"))}else{bn(n,[[41,61],[124,39],[207,55],[125,83]],r,s);for(let c=0;c<3;c++)for(let l=0;l<4;l++){let h=68+l*21+c*11,u=62+l*3-c*5;Ze(n,h,u,5,2.5,"#789664",-.6),Ze(n,h+6,u-3,4,2,"#98ae70",.4)}if(t>=2){for(let[c,l]of[[43,60],[124,80],[200,56],[119,39]])Qe(n,[[c,l],[c,l-25]],s,2);Qe(n,[[43,35],[78,15],[124,55],[200,31],[156,5],[119,14],[78,15]],s,2),Qe(n,[[78,15],[156,5]],s,2),t>=3&&bn(n,[[78,15],[156,5],[200,31],[124,55]],"#b3d7c99e",s)}}});return e.className="v-blueprint",e}var oe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n};function Xe(i,t,e,{primary:n=!1,disabled:s=!1,pressed:r}={}){let o=oe("button","v-btn"+(n?" v-primary":""),i);return o.type="button",o.dataset.v=t,o.disabled=!!s,r!==void 0&&o.setAttribute("aria-pressed",String(r)),o.addEventListener("click",e),o}function Mn(...i){let t=oe("div","v-actions");return t.append(...i),t}function yi(){return oe("article","v-card")}function es(i,t,e){let n=oe("div","v-heading");n.append(oe("h3","",t)),e&&n.append(oe("span","v-tag",e)),i.append(n)}var Th=(i,t)=>ge[i].name+" \xD7"+t;function Jm({state:i,inventory:t,walkers:e,sites:n,approach:s,prepare:r,facePlayer:o,gesturePlayer:a,refresh:c,say:l,views:h,conflicts:u,finishStructure:d,freeForPin:f}){let m=i.village,_=document.querySelector(".village-book"),g=_.querySelector(".v-book-body"),p=_.querySelector(".v-notice"),E=document.querySelector(".village-toggle"),S=_.querySelector(".v-close"),M=[..._.querySelectorAll("[data-vtab]")],w=document.querySelector(".experience"),C=document.querySelector(".delivery-note"),v=C.querySelector(".delivery-title"),R=C.querySelector(".delivery-tally"),x=C.querySelector(".delivery-needs"),b=document.querySelector(".resident-pin"),T=new H,k="people",G=null,q=null,Z=null,K="",ht="",j=0,ct=!1,bt=-1,It=-1,vt=null,Ot=0,Gt=0,Wt=()=>Object.values(m.sites).reduce((y,P)=>y+P.level,0);function st(y,P="collect"){ht=y,c(y,P)}function dt(){Z=null,q=null,e.hold(null),e.setTea(!1),n.showTeaTable(!1)}function Mt(y=!1){(!_.hidden||Z)&&dt(),_.hidden=!0,E.setAttribute("aria-expanded","false"),w.classList.remove("village-reading"),h.endVisit(),y&&E.focus({preventScroll:!0})}function Ct(y=!0){_.hidden=!1,E.setAttribute("aria-expanded","true"),w.classList.add("village-reading"),ie(y),y&&S.focus({preventScroll:!0})}function St(y="people",P=null){r(),Mt(),k=y,G=P,ht="",Ct()}function Jt(){Z&&(Z=null,e.hold(null),e.setTea(!1))}function ue(y,P,W,$=null){r(),Mt();let tt=!1;if(!s(y,()=>{tt=!0,Z=null,W()},P)){l("\u8FD9\u6761\u8DEF\u6682\u65F6\u8D70\u4E0D\u901A\u3002\u53EF\u4EE5\u6536\u56DE\u6321\u8DEF\u7684\u88C5\u9970\uFF0C\u518D\u6765\u8BD5\u8BD5\u3002");return}tt||(Z=$??"site",$&&ao($)&&e.hold($))}function z(y){let P=m.people[y.id],W=Di(i.day,i.season);return i.minute>=1180||i.minute<370?["\u706F\u4E0B\u5228\u6728\uFF0C\u6728\u7EB9\u770B\u5F97\u6700\u6E05\u695A\u3002\u4F60\u4E5F\u8FD8\u9192\u7740\u5440\u3002","\u6708\u7EB9\u9CD7\u51FA\u95E8\u4E86\u3002\u8FD9\u65F6\u5019\u53BB\u6C60\u8FB9\uFF0C\u6211\u966A\u4F60\u542C\u9C7C\u6F02\u3002","\u82B1\u623F\u5B89\u9759\u4E0B\u6765\uFF0C\u624D\u95FB\u5F97\u5230\u6CE5\u571F\u548C\u8336\u53F6\u7684\u9999\u5473\u3002"][jn.indexOf(y)]:W==="rain"?["\u521A\u597D\u907F\u4E00\u9635\u96E8\u3002\u6765\uFF0C\u770B\u770B\u6211\u753B\u7684\u65B0\u6865\u3002","\u542C\uFF0C\u96E8\u58F0\u91CC\u5076\u5C14\u4F1A\u5939\u7740\u542C\u96E8\u9CB6\u7684\u5C3E\u5DF4\u58F0\u3002","\u96E8\u5DF2\u7ECF\u628A\u83DC\u5730\u6D47\u900F\u5566\uFF0C\u6211\u4EEC\u6B47\u4E00\u4F1A\u513F\u3002"][jn.indexOf(y)]:P.bond>=6&&m.sites[y.project].level===3?"\u4E00\u8D77\u505A\u597D\u7684"+bs(y.project).name+"\uFF0C\u73B0\u5728\u5DF2\u7ECF\u6210\u4E86\u6211\u6700\u7231\u53BB\u7684\u5730\u65B9\u3002\u4ECA\u5929\u60F3\u804A\u70B9\u4EC0\u4E48\uFF1F":y.greeting[i.season]}function ce(y){let P=ao(y);if(!P)return;let W=e.position(y);ue({x:W.x,z:W.z},"\u6B63\u5728\u53BB\u627E"+P.name+"\u3002",()=>{k="talk",q=y,G=null,e.hold(y),e.wave(y),o(W),a(),h.visit(W,"person"),K=z(P),ht="";let $=m.people[y];$.talkDay!==i.day&&($.talkDay=i.day,Ca($,1),ht="\u4ECA\u5929\u7B2C\u4E00\u6B21\u4EA4\u8C08\uFF0C\u60C5\u8C0A +1\u3002",c(null,"collect")),Ct()},y)}function Vt(y){let P=m.sites[y.id].level,W=y.id==="harbor"&&P?{x:fn.x-.4,z:fn.z+.45}:y.spot;ue(W,y.id==="harbor"&&P?"\u6B63\u5728\u6CBF\u4E91\u6865\u8D70\u5411\u98CE\u6765\u576A\u3002":"\u6B63\u5728\u524D\u5F80"+y.name+"\u3002",()=>{k="build",G=y.id,ht=P?"\u5DF2\u5230\u73B0\u573A\u3002":"\u8FD9\u91CC\u662F\u9884\u5B9A\u5DE5\u5730\u3002",h.visit(y.id==="harbor"&&P?fn:y.spot,"site"),Ct()})}function wt(){let y=oe("div","v-lede");y.append(oe("h3","","\u4F4F\u5728\u5C9B\u4E0A\u7684\u4EBA"),oe("span","",m.buddy?"\u540C\u884C\u4E2D \xB7 "+ao(m.buddy).name:"\u4E09\u4F4D\u90BB\u5C45")),g.append(y);for(let P of jn){let W=m.people[P.id],$=yi(),tt=oe("div","v-person");$.style.setProperty("--person",P.color);let V=oe("div","v-person-text");V.append(oe("span","v-overline",P.trade),oe("strong","",P.name),oe("span","v-bond",md(W.bond)+" \xB7 \u60C5\u8C0A "+W.bond+"/12"));let nt=oe("span","v-routine",e.activity(P.id));nt.dataset.routine=P.id,tt.append(wh(P),V,nt),$.append(tt,oe("p","",P.skill)),$.append(Mn(Xe("\u53BB\u627E"+P.name,"meet-"+P.id,()=>ce(P.id),{primary:!0}),Xe("\u67E5\u770B\u56FE\u7EB8","design-"+P.id,()=>St("build",P.project)))),g.append($)}}function Dt(){let y=ao(q),P=m.people[q],W=y.id,$=yi();$.classList.add("v-dialogue"),$.style.setProperty("--person",y.color);let tt=oe("div","v-person"),V=oe("div","v-person-text");V.append(oe("span","v-overline",y.trade+" \xB7 "+md(P.bond)),oe("strong","",y.name),oe("span","v-bond","\u60C5\u8C0A "+P.bond+"/12")),tt.append(wh(y),V),$.append(tt,oe("blockquote","v-quote",K)),$.append(Mn(...y.topics.map(([Q,_t],N)=>Xe(Q,"topic-"+N,()=>{K=_t,ht="",e.wave(W),ie()})),Xe("\u6325\u6325\u624B","wave",()=>{a(),e.wave(W),K=["\u963F\u6986\u4E3E\u8D77\u624B\u91CC\u7684\u5C0F\u6728\u69CC\uFF0C\u5411\u4F60\u6325\u4E86\u6325\u3002","\u963F\u6F9C\u62AC\u624B\u78B0\u4E86\u78B0\u5E3D\u6A90\uFF0C\u7B11\u7740\u5411\u4F60\u62DB\u624B\u3002","\u9752\u79BE\u653E\u4E0B\u6C34\u58F6\uFF0C\u4E5F\u671D\u4F60\u6325\u8D77\u624B\u6765\u3002"][jn.indexOf(y)],ht="",ie()}))),g.append($);let nt=yi();es(nt,"\u4E00\u8D77\u5728\u5C9B\u4E0A\u8D70\u8D70",m.buddy===W?"\u6B63\u5728\u540C\u884C":P.bond<2?"\u60C5\u8C0A 2 \u89E3\u9501":"\u53EF\u4EE5\u7ED3\u4F34"),nt.append(oe("p","",y.skill),Mn(Xe(m.buddy===W?"\u7ED3\u675F\u540C\u884C":"\u9080\u8BF7\u540C\u884C","buddy",()=>{P.bond<2||(m.buddy=m.buddy===W?null:W,e.wave(W),K=m.buddy?"\u8D70\u5427\uFF0C\u6211\u966A\u4F60\u3002":"\u597D\uFF0C\u6211\u5148\u56DE\u53BB\u5FD9\uFF0C\u968F\u65F6\u518D\u6765\u627E\u6211\u3002",st(m.buddy?y.name+"\u6210\u4E3A\u4E86\u540C\u884C\u4F19\u4F34\u3002":"\u5DF2\u7ED3\u675F\u540C\u884C\u3002"))},{primary:!0,disabled:P.bond<2}))),g.append(nt);let ot=yi();es(ot,"\u968F\u624B\u5E26\u7684\u5C0F\u793C\u7269",P.giftDay===i.day?"\u4ECA\u5929\u5DF2\u9001":"\u6BCF\u65E5\u4E00\u6B21 \xB7 \u60C5\u8C0A +2"),ot.append(Mn(...y.gifts.map(Q=>Xe("\u8D60"+Th(Q,1),"gift-"+Q,()=>{P.giftDay===i.day||t[Q]<1||(t[Q]--,P.giftDay=i.day,Ca(P,2),e.wave(W),K="\u8C22\u8C22\u4F60\u5E26\u6765\u7684"+ge[Q].name+"\uFF01\u6211\u4F1A\u597D\u597D\u7528\u5B83\u3002",st("\u9001\u51FA"+ge[Q].name+"\uFF0C\u60C5\u8C0A +2\u3002","reward"))},{disabled:P.giftDay===i.day||!t[Q]})))),g.append(ot);let ut=yi(),at=P.wish??(i.day-1)%y.wishes.length,gt=y.wishes[at],Nt=P.doneDay===i.day&&P.wish===null;es(ut,"\u90BB\u91CC\u7684\u5C0F\u59D4\u6258",Nt?"\u4ECA\u5929\u5DF2\u5B8C\u6210":P.wish===null?"\u53EF\u4EE5\u63A5\u53D6":"\u5DF2\u7ECF\u7B54\u5E94"),ut.append(oe("p","",Nt?"\u660E\u5929\u518D\u6765\uFF0C\u4F1A\u6709\u65B0\u7684\u5C0F\u4E8B\u60F3\u8BF7\u4F60\u5E2E\u5FD9\u3002":gt.text)),Nt||(ut.append(oe("span","v-subtle",Th(gt.id,gt.n)+" \xB7 \u6301\u6709 "+t[gt.id]+" \xB7 \u62A5\u916C 6 \u8D1D\u5E01\u3001\u60C5\u8C0A +2")),P.wish===null?ut.append(Mn(Xe("\u7B54\u5E94\u5E2E\u5FD9","accept",()=>{P.wish!==null||P.doneDay===i.day||(P.wish=at,st("\u5DF2\u8BB0\u4E0B\u59D4\u6258\uFF0C\u51D1\u9F50\u540E\u56DE\u6765\u4EA4\u4ED8\u3002"))}))):ut.append(Mn(Xe("\u4EA4\u4ED8\u7269\u8D44","deliver-wish",()=>{P.wish!==at||t[gt.id]<gt.n||(t[gt.id]-=gt.n,P.wish=null,P.doneDay=i.day,i.coins+=6,Ca(P,2),e.wave(W),K="\u8FD9\u6B63\u662F\u6211\u9700\u8981\u7684\u3002\u4E0B\u6B21\u6709\u4E8B\uFF0C\u4E5F\u6765\u627E\u6211\u3002",st("\u59D4\u6258\u5B8C\u6210\uFF0C\u83B7\u5F97 6 \u8D1D\u5E01\uFF0C\u60C5\u8C0A +2\u3002","reward"))},{disabled:t[gt.id]<gt.n})))),g.append(ut);let B=yi();es(B,"\u7559\u7ED9\u670B\u53CB\u7684\u7EAA\u5FF5",P.keepsake?"\u5DF2\u6536\u4E0B":P.bond>=6?"\u77E5\u5DF1\u7684\u793C\u7269":"\u60C5\u8C0A 6 \u89E3\u9501"),B.append(oe("p","",ge[y.keepsake].name+"\u53EF\u4EE5\u6446\u5728\u6D6E\u5C9B\u4E0A\u3002")),B.append(Mn(Xe(P.keepsake?"\u518D\u542C\u8FD9\u6BB5\u5F80\u4E8B":"\u542C\u5F80\u4E8B\uFF0C\u6536\u7EAA\u5FF5","keepsake",()=>{P.bond<6||(K=y.memory,e.wave(W),P.keepsake?(ht="",ie()):(P.keepsake=!0,t[y.keepsake]++,st("\u6536\u4E0B\u4E86"+ge[y.keepsake].name+"\u3002","reward")),g.scrollTop=0)},{disabled:P.bond<6}))),g.append(B)}function se(){let y=oe("div","v-lede");y.append(oe("h3","","\u516C\u5171\u5DE5\u7A0B"),oe("span","","\u5DF2\u5EFA\u6210 "+Wt()+"/9 \u9636")),g.append(y);for(let P of oo){let W=m.sites[P.id],$=yi();$.classList.add("v-project"),$.append(Od(P.id,Math.min(3,W.level+1))),es($,P.name,W.level+" / 3 \u9636"),$.append(oe("p","",P.pitch),Mn(Xe("\u67E5\u770B\u5DE5\u7A0B","project-"+P.id,()=>St("build",P.id),{primary:!0}))),g.append($)}}function Lt(){let y=bs(G),P=m.sites[G],W=co(m,G),$=G,tt=Xe("\u2039 \u5168\u90E8\u5DE5\u7A0B","all-projects",()=>St("build"));tt.classList.add("v-back"),g.append(tt);let V=yi();V.classList.add("v-project"),V.append(Od($,Math.min(3,P.level+1))),es(V,y.name,P.level+" / 3 \u9636");let nt=oe("ol","v-stages");for(let[ot,ut]of y.stages.entries()){let at=oe("li",ot<P.level?"built":ot===P.level?"next":"",ut.name);at.title=ut.perk,nt.append(at)}if(V.append(nt,Mn(Xe($==="harbor"&&P.level?"\u6B65\u884C\u4E0A\u65B0\u57E0":"\u53BB\u770B\u73B0\u573A","visit-site",()=>Vt(y)))),g.append(V),W){let ot=yi();es(ot,"\u8425\u9020 \xB7 "+W.name,Aa(P,W)?"\u6750\u6599\u9F50\u5907":"\u7B2C "+(P.level+1)+" \u9636"),ot.append(oe("p","",W.perk));let ut=oe("div","v-ledger"),at=!1;for(let[N,it]of Object.entries(W.cost)){let pt=rr(P,W,N),D=t[N],U=oe("div","v-ledger-row");at||=!!(pt&&D),U.append(oe("strong","",ge[N].name),oe("span","",it-pt+"/"+it+"\u3000\u80CC\u5305 "+D),Xe("\u5B58 1","put-"+N,()=>{Ra(m,t,$,N,1)&&st("\u5B58\u5165\u4E00\u4EFD"+ge[N].name+"\u3002")},{disabled:!D||!pt})),ut.append(U)}ot.append(ut);let gt=Xe("\u5B58\u5165\u53EF\u7528\u6750\u6599","put-all",()=>{let N=Object.keys(W.cost).reduce((it,pt)=>it+Ra(m,t,$,pt,1/0),0);N&&st("\u628A "+N+" \u4EFD\u6750\u6599\u9001\u5230\u4E86\u5DE5\u5730\u3002")},{disabled:!at}),Nt=m.delivery===$,B=Xe(Nt?"\u5173\u95ED\u6E14\u83B7\u76F4\u9001":"\u6E14\u83B7\u76F4\u9001\u6B64\u5904","track",()=>{m.delivery=Nt?null:$,st(Nt?"\u5DF2\u5173\u95ED\u76F4\u9001\u3002":"\u9493\u5230\u8FD9\u9879\u5DE5\u7A0B\u7F3A\u5C11\u7684\u6750\u6599\u65F6\uFF0C\u4F1A\u81EA\u52A8\u5B58\u5165\u5DE5\u5730\u3002")},{pressed:Nt});if(ot.append(Mn(gt,B)),Object.values(P.stored).reduce((N,it)=>N+it,0)&&ot.append(Mn(Xe("\u53D6\u56DE\u81EA\u5B58\u6750\u6599","refund",()=>{let N=0;for(let[it,pt]of Object.entries(P.stored))t[it]+=pt,N+=pt;P.stored={},N&&st("\u5DF2\u5C06\u81EA\u5B58\u7684 "+N+" \u4EFD\u6750\u6599\u653E\u56DE\u80CC\u5305\u3002")}))),m.buddy==="yu"){let N=["wood","stone"].find(it=>rr(P,W,it)>0);ot.append(Mn(Xe(m.aidDay===i.day?"\u963F\u6986\u4ECA\u5929\u5DF2\u51FA\u529B":"\u8BF7\u963F\u6986\u652F\u63F4\u4E00\u4EFD\u6728\u77F3","aid",()=>{m.buddy!=="yu"||m.aidDay===i.day||!N||rr(P,W,N)<1||(m.aidDay=i.day,P.aid[N]=(P.aid[N]??0)+1,e.wave("yu"),st("\u963F\u6986\u4E3A\u672C\u9636\u5DE5\u7A0B\u6DFB\u4E86\u4E00\u4EFD"+ge[N].name+"\u3002","build"))},{disabled:m.aidDay===i.day||!N})))}let _t=u($,P.level+1).length;_t&&ot.append(oe("p","v-subtle","\u5B8C\u5DE5\u65F6\uFF0C\u6865\u53E3\u7684 "+_t+" \u4EF6\u88C5\u9970\u4F1A\u5B8C\u6574\u6536\u56DE\u80CC\u5305\u3002")),ot.append(Mn(Xe("\u5B8C\u6210\u8425\u9020","finish",()=>{if(!Aa(P,W)||co(m,$)!==W)return;let N=u($,P.level+1);dm(m,$)&&(d($,N),e.wave(y.owner),st(y.name+"\u5EFA\u6210\u300C"+W.name+"\u300D\u3002"+(N.length?"\u6865\u53E3\u88C5\u9970\u5DF2\u653E\u56DE\u80CC\u5305\u3002":""),"build"))},{primary:!0,disabled:!Aa(P,W)}))),g.append(ot)}if(P.level){let ot=yi();if(es(ot,"\u8BBE\u65BD\u7528\u9014",y.stages[P.level-1].name),ot.append(oe("p","",y.stages[P.level-1].perk)),$==="fishery"&&(ot.append(Mn(...[[!1,"\u666E\u901A\u9C7C\u94A9"],[!0,"\u6253\u635E\u94A9"]].map(([ut,at])=>Xe(at,ut?"salvage":"normal-hook",()=>{m.salvage=ut,st("\u4E0B\u6B21\u629B\u7AFF\u4F7F\u7528"+at+"\u3002")},{pressed:m.salvage===ut})))),P.level===3&&ot.append(oe("p","","\u6253\u635E\u504F\u597D"),Mn(...[null,...sr].map(ut=>Xe(ut?ge[ut].name:"\u968F\u7F18","prefer-"+(ut??"any"),()=>{m.preference=ut,st(ut?"\u5DF2\u4F18\u5148\u6253\u635E"+ge[ut].name+"\u3002":"\u6062\u590D\u968F\u7F18\u6253\u635E\u3002")},{pressed:m.preference===ut}))))),$==="harbor"&&P.level>=2){let ut=P.level===3?{wood:1,stone:1,seed:1,lantern:1}:{wood:1,stone:1};ot.append(oe("p","v-subtle","\u4ECA\u65E5\u8865\u7ED9 \xB7 "+Object.entries(ut).map(([at,gt])=>Th(at,gt)).join("\u3001"))),ot.append(Mn(Xe(m.crateDay===i.day?"\u4ECA\u65E5\u5DF2\u9886\u8865\u7ED9":"\u9886\u53D6\u4ECA\u65E5\u8865\u7ED9","crate",()=>{if(m.crateDay!==i.day){m.crateDay=i.day;for(let[at,gt]of Object.entries(ut))t[at]+=gt;st("\u4E91\u57E0\u7684\u8865\u7ED9\u5DF2\u653E\u8FDB\u80CC\u5305\u3002","reward")}},{disabled:m.crateDay===i.day}),Xe(m.teaDay===i.day?"\u4ECA\u5929\u5DF2\u529E\u8336\u4F1A":"\u9080\u8BF7\u5C9B\u6C11\u559D\u8336","tea",Bt,{disabled:m.teaDay===i.day})))}g.append(ot)}}function Bt(){m.sites.harbor.level<2||m.teaDay===i.day||ue({x:De.x+.06,z:De.z+.51},"\u6B63\u5728\u8D70\u5411\u4E91\u57E0\u8336\u5E2D\u3002",()=>{k="tea",G="harbor",ct=!1,j=0,bt=-1,Ot=0,e.setTea(!0),n.showTeaTable(!0),h.visit({...De,y:fn.y},"tea"),o(De),ht="",Ct()},"tea")}function ne(){let y=yi();if(es(y,"\u98CE\u6765\u576A\u8336\u4F1A",ct?"\u8336\u5DF2\u659F\u597D":e.atTea()+"/3 \u4EBA\u5DF2\u5230"),ct){let P=jn[j];y.append(wh(P),oe("blockquote","v-quote",P.name+"\u8BF4\uFF1A\u201C"+["\u8FD8\u8BB0\u5F97\u8FD9\u513F\u53EA\u6709\u534A\u622A\u6865\u677F\u7684\u65F6\u5019\u5417\uFF1F\u73B0\u5728\u8FDE\u8336\u76CF\u90FD\u80FD\u7A33\u7A33\u5F53\u5F53\u6446\u4E09\u53EA\u3002","\u4E0B\u6B21\u51FA\u822A\uFF0C\u6211\u8981\u628A\u6211\u4EEC\u8FD9\u5EA7\u8336\u4EAD\u6807\u5728\u822A\u56FE\u4E0A\u3002","\u7B49\u4E0B\u4E00\u5B63\u7684\u82B1\u5F00\u4E86\uFF0C\u6211\u518D\u8C03\u4E00\u79CD\u8336\u3002\u5230\u65F6\u4E00\u4E2A\u4E5F\u4E0D\u8BB8\u5C11\u3002"][j]+"\u201D")),y.append(Xe(j<2?"\u542C\u542C\u4E0B\u4E00\u4F4D":"\u4E00\u8D77\u6563\u5E2D","tea-next",()=>{j<2?(j++,e.wave(jn[j].id),ie()):(Mt(!0),l("\u8336\u4F1A\u6563\u4E86\uFF0C\u5927\u5BB6\u6CBF\u7740\u4E91\u6865\u6162\u6162\u8D70\u56DE\u5C9B\u4E0A\u3002"))},{primary:!0}))}else{y.append(oe("p","","\u4E09\u4F4D\u5C9B\u6C11\u6B63\u5728\u8D70\u6765\u3002\u5230\u9F50\u540E\u7528\u4E00\u4EFD\u9999\u8349\u6216\u8393\u679C\u6C8F\u8336\uFF0C\u6BCF\u4F4D\u5C9B\u6C11\u7684\u60C5\u8C0A\u90FD\u4F1A\u589E\u52A0\u4E00\u70B9\u3002"));for(let P of["herb","berry"])y.append(Xe("\u7528"+ge[P].name+"\u6C8F\u8336","brew-"+P,()=>{e.atTea()<3||t[P]<1||m.teaDay===i.day||(t[P]--,m.teaDay=i.day,ct=!0,j=0,jn.forEach(W=>Ca(m.people[W.id],1)),e.wave("yu"),st("\u8336\u4F1A\u5F00\u5E2D\uFF0C\u4E09\u4EBA\u7684\u60C5\u8C0A\u5404 +1\u3002","reward"))},{disabled:e.atTea()<3||!t[P]}));Ot>12&&e.atTea()<3&&y.append(oe("p","v-subtle","\u6709\u5C9B\u6C11\u8FD8\u5728\u8DEF\u4E0A\u3002\u5982\u679C\u88AB\u88C5\u9970\u6321\u4F4F\uFF0C\u53EF\u4EE5\u79BB\u5E2D\u6574\u7406\u540E\u518D\u6765\u3002"))}g.append(y)}function ie(y=!1){if(_.hidden)return;let P=g.scrollTop,W=g.contains(document.activeElement)?document.activeElement.dataset.v:null;g.replaceChildren(),M.forEach($=>$.setAttribute("aria-pressed",String($.dataset.vtab===(k==="talk"?"people":k==="tea"?"build":k)))),_.querySelector(".v-book-total").textContent="\u8425\u9020 "+Wt()+"/9",k==="people"?wt():k==="talk"?Dt():k==="tea"?ne():G?Lt():se(),p.textContent=ht,p.hidden=!ht,g.scrollTop=y?0:P,W&&!y&&g.querySelector('[data-v="'+W+'"]:not(:disabled)')?.focus({preventScroll:!0})}function I(){let y=m.delivery,P=y&&co(m,y);if(C.hidden=!P,!P)return;let W=m.sites[y],$=[],tt=0,V=0;for(let[nt,ot]of Object.entries(P.cost)){let ut=rr(W,P,nt);tt+=ot,V+=ot-ut,ut&&$.push(Th(nt,ut))}v.textContent="\u76F4\u9001 \xB7 "+bs(y).name,R.textContent=V+"/"+tt,x.textContent=$.length?"\u8FD8\u5DEE"+$.join("\u3001"):"\u6750\u6599\u9F50\u4E86\uFF0C\u53BB\u5B8C\u5DE5 \u203A",C.style.setProperty("--filled",100*V/tt+"%")}return C.addEventListener("click",()=>{m.delivery&&St("build",m.delivery)}),E.addEventListener("click",()=>{_.hidden?St():Mt(!0)}),S.addEventListener("click",()=>Mt(!0)),M.forEach(y=>y.addEventListener("click",()=>St(y.dataset.vtab))),b.addEventListener("click",()=>{vt&&ce(vt)}),{open:St,close:Mt,meet:ce,cancelTravel:Jt,visit:Vt,sites:n,walkers:e,isOpen:()=>!_.hidden,nearestTalk(){let{actor:y}=e.nearest();y&&ce(y.person.id)},use(y){y.startsWith("person-")?ce(y.slice(7)):St("build",y)},sync(){n.refresh(m,i.season),I(),ie()},update(y){if(e.update(y),!_.hidden&&k==="people"&&(Gt-=y,Gt<=0&&(Gt=1,g.querySelectorAll("[data-routine]").forEach(P=>{let W=e.activity(P.dataset.routine);P.textContent!==W&&(P.textContent=W)}))),!_.hidden&&k==="tea"&&!ct){Ot+=y;let P=e.atTea(),W=P+(Ot>12?10:0);bt!==W&&(bt=W,ie())}},labels(y,P,W){if(!f()||!_.hidden){b.hidden=!0,vt=null;return}if(W-It<90)return;It=W;let{actor:$,distance:tt}=e.nearest();if(!$||tt>1.62){b.hidden=!0,vt=null;return}if(vt=$.person.id,T.copy($.root.position),T.y+=$.root.scale.y*.99,T.project(y),Math.abs(T.x)>.95||Math.abs(T.y)>.88||T.z>1){b.hidden=!0;return}b.hidden=!1;let V=$.person.name+" \xB7 \u4EA4\u8C08";b.textContent!==V&&(b.textContent=V),b.style.left=(T.x+1)*P.clientWidth/2+"px",b.style.top=(1-T.y)*P.clientHeight/2+"px"}}}var Fi=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),mo=i=>({x:i[0],z:i[1]}),Mb=(i,t,e)=>{let n=t-i.rotation.y;i.rotation.y+=Math.atan2(Math.sin(n),Math.cos(n))*Math.min(1,e*10)},Sb=[Math.PI,.36,Math.PI*1.51],Eb=[[-.05,-.65],[.46,-.42],[2.58,-.57]],wb={yu:"\u5728\u4FEE\u6574\u6728\u6599",lan:"\u5728\u7167\u770B\u9C7C\u7EBF",he:"\u5728\u7167\u6599\u82B1\u8349"},Tb={yu:"\u6B63\u5728\u5DE1\u89C6\u6728\u6599",lan:"\u6B63\u5728\u5DE1\u770B\u6C60\u5CB8",he:"\u6B63\u5728\u5DE1\u89C6\u83DC\u5730"};function go(i,t){if(t(i.x,i.z))return{x:i.x,z:i.z};for(let e of[.23,.43,.67,.94,1.3,1.8])for(let n=0;n<12;n++){let s=n*Math.PI/6,r=i.x+Math.cos(s)*e,o=i.z+Math.sin(s)*e;if(t(r,o))return{x:r,z:o}}return null}function $m({world:i,state:t,navigate:e,canWalk:n,groundY:s,getPlayer:r,reducedMotion:o}){let a=new Map;jn.forEach((v,R)=>{let x=Dm(i,v),b=go(mo(v.walks[0]),n)??r();x.root.position.set(b.x,s(b.x,b.z)+.014,b.z),x.root.rotation.y=.31+R*.4;let T={...x,person:v,index:R,path:[],step:0,nextStop:1,wait:3+R*2,order:"",gesture:0,lastTarget:null};a.set(v.id,T)});let c=null,l=!1,h=0,u=7,d=null;function f(v){v.path=[],v.order="",v.wait=.1,v.lastTarget=null}function m(v,R,x){let b=go(x,n);v.order=R,v.lastTarget=b,v.path=b&&Fi(v.root.position,b)>.12?e(v.root.position,b):[]}function _(v,R,x){let b=v.root.position;Fi(b,R)>.035&&Mb(v.root,Math.atan2(R.x-b.x,R.z-b.z),x)}function g(v){if(c!==v&&(c&&a.has(c)&&f(a.get(c)),c=v,v)){let R=a.get(v);f(R),R.order="talk"}}function p(){let v=r(),R=null,x=1/0;for(let b of a.values()){let T=Fi(b.root.position,v);T<x&&(x=T,R=b)}return{actor:R,distance:x}}function E(){for(let v of a.values()){let R=v.order==="return";f(v);let x=v.root.position;if(!n(x.x,x.z)){let b=go(x,n);b&&x.set(b.x,s(b.x,b.z)+.014,b.z)}R&&m(v,"return",mo(v.person.walks[0]))}}function S(v,R,x){let b=v.root.position,T=r();if(v.wait-=R,c===v.person.id){v.path=[],_(v,T,R);return}if(l){let k=Sb[v.index];(v.order!=="tea"||!v.path.length&&Fi(b,De)>=.88&&v.wait<=0)&&(m(v,"tea",{x:De.x+Math.cos(k)*.5,z:De.z+Math.sin(k)*.48}),v.wait=3),v.path.length||_(v,De,R);return}if(t.village.buddy===v.person.id){let k=Fi(b,T);if(k<.71){v.path=[],v.order="buddy",_(v,T,R);return}if(v.wait<=0&&(v.order!=="buddy"||!v.path.length||!v.lastTarget||Fi(v.lastTarget,T)>1)){let G=(b.x-T.x)/Math.max(k,.1),q=(b.z-T.z)/Math.max(k,.1);m(v,"buddy",{x:T.x+G*.48,z:T.z+q*.48}),v.wait=.72}return}if(x){v.order!==x&&m(v,x,mo(x==="sunset"?v.person.evening:Eb[v.index]));return}(v.order==="buddy"||o.matches&&["home","shelter","sunset"].includes(v.order))&&m(v,"return",mo(v.person.walks[0])),!(v.order==="return"&&v.path.length)&&(v.order!=="rounds"&&v.order!==""&&f(v),v.order="rounds",!(o.matches||v.path.length||v.wait>0)&&(m(v,"rounds",mo(v.person.walks[v.nextStop++%v.person.walks.length])),v.wait=5+v.index*1.7))}function M(v,R){let x=v.root.position,b=v.path[0],T=0;if(b){let q=Fi(x,b);if(T=Math.min(q,R*(v.order==="buddy"?2.42:v.order==="tea"?1.45:.79)),q>.001){let Z=x.x+(b.x-x.x)*T/q,K=x.z+(b.z-x.z)*T/q;n(Z,K)?(_(v,b,R),x.x=Z,x.z=K):(f(v),T=0)}q<=T+.003&&v.path.shift()}v.step+=T*18;let k=T>0&&!o.matches?Math.sin(v.step):0,G=v.gesture>0;if(v.gesture=Math.max(0,v.gesture-R),x.y=s(x.x,x.z)+.014+Math.abs(k)*.012,v.legs[0].rotation.x=.44*k,v.legs[1].rotation.x=-.44*k,v.arms[0].rotation.x=-.34*k,v.arms[1].rotation.x=G?-.94:.34*k,v.arms[1].rotation.z=G?-.9+(o.matches?0:Math.sin(h*15)*.21):0,v.arms[0].rotation.z=0,v.upper.rotation.x=0,v.order==="rounds"&&!T&&!G&&!o.matches){let q=Math.max(0,Math.sin(h*.94+v.index*2));v.person.id==="yu"?(v.arms[1].rotation.x=-(.46+Math.sin(h*6.4)*.38)*q,v.upper.rotation.x=.065*q):v.person.id==="lan"?v.arms[0].rotation.x=-(.24+Math.sin(h*2.3)*.2)*q:(v.arms[0].rotation.x=-.6*q,v.arms[0].rotation.z=.49*q,v.upper.rotation.x=.12*q)}}function w(v){let R=a.get(v),x=!!R.path.length;return c===v?"\u5728\u7B49\u4F60\u4EA4\u8C08":l?x?"\u6B63\u8D76\u6765\u8D74\u8336\u4F1A":"\u5728\u8336\u5E2D\u65C1":t.village.buddy===v?"\u4E0E\u4F60\u540C\u884C":R.order==="shelter"?x?"\u6B63\u5728\u627E\u5730\u65B9\u907F\u96E8":"\u5728\u5C4B\u6A90\u4E0B\u542C\u96E8":R.order==="sunset"?x?"\u6B63\u8D76\u53BB\u770B\u665A\u971E":"\u5728\u4E00\u8D77\u770B\u665A\u971E":R.order==="home"?x?"\u6B63\u8D70\u56DE\u5C0F\u5C4B":"\u5728\u5C4B\u8FB9\u6B47\u606F":R.order==="return"?"\u6B63\u8D70\u56DE\u5DE5\u4F5C\u5904":x?Tb[v]:wb[v]}function C(v){h+=v,u-=v;let R=t.minute<380||t.minute>=1180?"home":Di(t.day,t.season)==="rain"?"shelter":t.minute>=990?"sunset":"";for(let x of a.values())S(x,v,R),M(x,v);if(u<=0){u=6,d=null;let x=[...a.values()].filter(b=>!l&&!b.path.length&&b.person.id!==c&&b.person.id!==t.village.buddy);for(let b=0;b<x.length;b++)for(let T=b+1;T<x.length;T++)Fi(x[b].root.position,x[T].root.position)<.98&&(d=[x[b],x[T]]);d&&!o.matches&&(d[Math.floor(h/6)%2].gesture=1.5)}d&&!l&&!c&&d.every(x=>!x.path.length&&x.person.id!==t.village.buddy)&&(_(d[0],d[1].root.position,v),_(d[1],d[0].root.position,v))}return{actors:a,nearest:p,hold:g,refreshNavigation:E,update:C,activity:w,targets:[...a.values()].map(v=>v.hit),position:v=>a.get(v).root.position,wave(v){a.get(v).gesture=1.58},setTea(v){if(l!==v){l=v;for(let R of a.values())f(R),!v&&R.person.id!==t.village.buddy&&m(R,"return",mo(R.person.walks[0]))}},atTea(){let v=0;for(let R of a.values())R.order==="tea"&&!R.path.length&&R.lastTarget&&Fi(R.root.position,R.lastTarget)<.14&&Fi(R.root.position,De)<.88&&v++;return v},occupies(v,R,x){for(let b of a.values())if(Math.hypot(b.root.position.x-v,b.root.position.z-R)<x+.15)return!0;return!1}}}var ns={x:-.445,z:.77,width:.6,depth:.34,y:.185},Ah={x:-.72,z:.77},Bd={x:2.2,z:1.55},Rh=.13,ni=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Ab=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),zd=new Map([["KeyW",[0,1]],["ArrowUp",[0,1]],["KeyS",[0,-1]],["ArrowDown",[0,-1]],["KeyA",[-1,0]],["ArrowLeft",[-1,0]],["KeyD",[1,0]],["ArrowRight",[1,0]]]);function Ph(i,t,e=0){return Math.abs(i-ns.x)<=ns.width-e&&Math.abs(t-ns.z)<=ns.depth-e}function Xa(i,t){return Ph(i,t,-.14)}function Ch(i,t,e,n){if(n.fromX!==void 0){let s=n.x-n.fromX,r=n.z-n.fromZ,o=Ln.clamp(((i-n.fromX)*s+(t-n.fromZ)*r)/(s*s+r*r),0,1);return Math.hypot(i-n.fromX-o*s,t-n.fromZ-o*r)<e+n.radius}return n.radius!==void 0?Math.hypot(i-n.x,t-n.z)<e+n.radius:Math.abs(i-n.x)<n.width+e&&Math.abs(t-n.z)<n.depth+e}var Sn=[yt("#876346"),yt("#a57751"),yt("#bd9367"),yt("#94704d")],jm=yt("#286d6a"),Rb=yt("#448987"),Cb=yt("#483233"),Pb=yt("#354552"),Qm=yt("#dca782"),Ib=yt("#debe84"),Db=yt("#b69965"),kd=yt("#bd644c"),Gd=yt("#d7aa62"),Wa=yt("#403633"),Lb=yt("#ffd485",{emissive:"#f6a84a",emissiveIntensity:.53}),Hd=yt("#789754"),t0=["#778681","#99a39a","#858d87"].map(i=>yt(i)),Vd=["#f1a2b8","#f3b947","#f1ead1","#a595d0"].map(i=>yt(i));function n0(i,t,e){let n=new me;i.add(n);let s=t.clone().lerp(e,.19),r=t.clone().lerp(e,.58);Cn(n,Xt,Sn[0],t,s,.027),Cn(n,we,Sn[2],s,r,.019),Cn(n,we,Sn[3],r,e,.013),L(n,Xt,Wa,s.x+.031,s.y,s.z,.046,.032,.046).rotation.z=Math.PI/2,L(n,ee,Gd,s.x+.053,s.y,s.z,.027,.027,.02);let o=new Je;return o.position.copy(e),n.add(o),Ae(n),{rod:n,tip:o}}function Ub(i){let t=new me;i.add(t);let e=[];for(let s=0;s<8;s++){let r=L(t,Et,Sn[s%Sn.length],ns.x+(s-3.5)*.146,ns.y-.033,ns.z,.139,.066,.7);e.push(r)}for(let s of[-.985,-.175])for(let r of[.45,1.085])L(t,Et,Sn[0],s,-.057,r,.077,.47,.074),L(t,Et,Sn[2],s,ns.y+.014,r,.082,.038,.08);L(t,Et,Sn[0],-.08,.234,1.02,.24,.13,.19),L(t,Et,Sn[2],-.08,.303,1.02,.259,.042,.2);let{rod:n}=n0(t,ye(-.18,.213,.43),ye(-.52,1.01,.51));return Ae(t,[n,...e]),{rod:n,planks:e}}function Nb(i){let t=new me,e=new me;t.add(e),i.add(t),L(e,Et,jm,0,.454,0,.27,.274,.188),L(e,Et,Rb,0,.543,0,.27,.103,.19),L(e,he,Qm,0,.67,.019,.113,.127,.104),L(e,Xt,Db,0,.747,.016,.187,.033,.164),L(e,Xt,kd,0,.777,.016,.117,.036,.112),L(e,he,Ib,0,.814,.019,.116,.064,.111),L(e,Et,kd,0,.576,.056,.18,.049,.125),L(e,Et,kd,.068,.515,.1,.043,.12,.025).rotation.z=.15;for(let o of[-.041,.041])L(e,ee,Wa,o,.684,.117,.011,.011,.008);L(e,Et,Sn[1],0,.453,-.112,.202,.203,.103),L(e,Et,Sn[2],0,.539,-.123,.217,.061,.105),L(e,Et,Gd,0,.459,-.168,.044,.048,.014);let n=[],s=[];for(let o of[-1,1]){let a=new me;a.position.set(o*.075,.328,0),t.add(a),L(a,Et,Pb,0,-.113,0,.102,.227,.118),L(a,Et,Cb,0,-.258,.026,.102,.08,.154),n.push(a);let c=new me;c.position.set(o*.162,.548,0),e.add(c),L(c,Et,jm,0,-.074,0,.073,.148,.081),L(c,he,Qm,0,-.169,.01,.039,.043,.038),s.push(c)}let r=n0(s[1],ye(.013,-.164,.011),ye(.017,-.74,.64));for(let o of[...n,...s])Ae(o,[r.rod]);return Ae(e,s),{root:t,upper:e,legs:n,arms:s,held:r}}function e0(i,t){if(!["wood","stone","seed","lantern"].includes(i.id)){let n=zm(i.id);return n.rotation.y=t,n}let e=new me;if(e.rotation.y=t,i.id==="wood"){for(let n of[-.05,.034])L(e,Et,Sn[2],0,.17,n,.64,.045,.071);for(let n of[-.245,.245])L(e,Et,Sn[0],n,.083,-.017,.06,.166,.149),L(e,Et,Sn[3],n,.216,-.095,.048,.247,.045).rotation.x=-.12;L(e,Et,Sn[1],0,.307,-.116,.64,.067,.035)}else if(i.id==="stone")L(e,ee,Hd,-.13,.037,-.031,.13,.058,.105),[[0,.068,0,.23,.114],[-.022,.173,-.019,.146,.084],[.01,.265,-.019,.094,.079]].forEach(([n,s,r,o,a],c)=>{L(e,ee,t0[c],n,s,r,o,a,o*.83).rotation.y=c*1.15});else if(i.id==="seed")[[-.13,.06,.17],[.06,.092,.21],[.137,-.06,.13],[-.02,-.14,.231],[-.11,-.06,.106]].forEach(([n,s,r],o)=>{L(e,we,Hd,n,r*.43,s,.012,r*.9,.012),L(e,ee,Hd,n+.024,r*.45,s,.048,.022,.03).rotation.z=.45,L(e,ee,Vd[o%Vd.length],n,r,s,.066,.045,.062),L(e,ee,Vd[1],n,r+.025,s,.023,.019,.023)});else{L(e,Et,t0[1],0,.038,0,.22,.076,.19),L(e,Et,Wa,0,.121,0,.16,.088,.143),L(e,Et,Lb,0,.237,0,.125,.148,.121);for(let n of[-.064,.064])for(let s of[-.062,.062])L(e,Et,Wa,n,.233,s,.017,.156,.017);L(e,we,Wa,0,.34,0,.127,.065,.124).rotation.y=.35,L(e,Et,Gd,0,.385,0,.055,.033,.027)}return Ae(e),e}function i0({world:i,terrain:t,terrainHeight:e,solidGround:n,obstacles:s,pond:r,camera:o,canvas:a,reducedMotion:c,refreshShadows:l,views:h}){let u=Nb(i),d=Ub(i),f=u.root.position,m=[],_=gm(),g,p,E,S=Pm(i,e,l),M=()=>_.island.village.sites.harbor.level,w=document.querySelector(".district-label"),C=document.querySelector(".experience"),v=_.inventory,R=[...s,...Ld],x=lm(Rt),b=new Set,T=new Set,k=new H,G=new H,q=new ha,Z=new At,K=document.querySelector(".game-action"),ht=K.querySelector("span"),j=document.querySelector(".game-status"),ct=document.querySelector(".bag"),bt=document.querySelector(".bag-toggle"),It=bt.querySelector(".count"),vt=ct.querySelector(".bag-close"),Ot=ct.querySelector(".supplies"),Gt=ct.querySelector(".bag-note"),Wt=ct.querySelector(".bag-items"),st=ct.querySelector(".undo"),dt=ct.querySelector(".reclaim"),Mt=document.querySelector(".placement-tools"),Ct=Mt.querySelector(".confirm-site"),St=new qs(.82,1,30),Jt=new dn({color:"#e9f8cb",side:Te,transparent:!0,opacity:.92,depthWrite:!1}),ue=new Me(St,Jt);ue.rotation.x=-Math.PI/2,ue.scale.setScalar(.18),ue.visible=!1,i.add(ue);let z=new dn({color:"#9ef2ba",transparent:!0,opacity:.55,depthWrite:!1}),ce=Jt.clone(),Vt=new Me(St,ce);Vt.rotation.x=-Math.PI/2,Vt.visible=!1,i.add(Vt);let wt=null,Dt=null,se=[],Lt=0,Bt=null,ne=!1,ie=0,I=null,y=[],P=null,W=0,$=-.02,tt=0,V="idle",nt=0,ot=0,ut=0,at=null,gt=new me,Nt=yt("#c9674c",{emissive:"#713431",emissiveIntensity:.16}),B=L(gt,he,Nt,0,.017,0,.065,.065,.065),Q=L(gt,he,yt("#f9ebd0"),0,-.017,0,.07,.039,.07),_t=L(gt,Xt,Sn[0],0,.083,0,.013,.081,.013);[B,Q,_t].forEach(O=>{O.castShadow=!1}),gt.visible=!1,i.add(gt);let N=new dn({color:"#e3faf0",side:Te,transparent:!0,depthWrite:!1}),it=new Me(St,N);it.rotation.x=-Math.PI/2;let pt=ye(r.x+.59,r.y+.043,r.z+.12);it.position.set(pt.x,r.y+.016,pt.z),it.visible=!1,i.add(it);let D=new Ne(new Float32Array(9),3).setUsage(mi),U=new ve;U.setAttribute("position",D);let F=new Vr(U,new fs({color:"#f7eee0",transparent:!0,opacity:.87}));F.frustumCulled=!1,F.visible=!1,i.add(F);let X=new H;function lt(O,ft,mt){if(mt.id==="picnic")return!1;if(mt.id==="arch"){let Tt=.348*Math.cos(mt.facing),zt=-.348*Math.sin(mt.facing);return[-1,1].some(Kt=>Math.hypot(O-mt.x-Kt*Tt,ft-mt.z-Kt*zt)<Rh+.075)}return Ch(O,ft,Rh,mt)}function Rt(O,ft){return M()>=2&&(Math.hypot(O-De.x,ft-De.z)<.29||Math.hypot(O-7.91,ft+.13)<.23)?!1:(Ph(O,ft,.027)||n(O,ft,Rh)||hh(M(),O,ft,.07)||wa(M(),O,ft,.1))&&!R.some(mt=>Ch(O,ft,Rh,mt))&&!m.some(mt=>lt(O,ft,mt))}function Ht(O,ft){if(wa(M(),O,ft))return fn.y;if(hh(M(),O,ft)){let Tt=Math.max(.08,e(4.52,fn.z)+.025);return Ln.lerp(Tt,fn.y,Ln.clamp((O-4.52)/(fn.x-.29-4.52),0,1))}let mt=e(O,ft);return Ph(O,ft)?Math.max(ns.y,mt):mt}function Le(O,ft,mt,Tt=!0){let zt=O.radius,Kt=wa(M(),ft,mt,zt+.04);return Xa(ft,mt)||!Kt&&!n(ft,mt,zt+.025)||M()&&_d(ft,mt,zt)||R.some(te=>Ch(ft,mt,zt+.055,te))||m.some(te=>Ch(ft,mt,zt+.055,te))||Ji.some(te=>Math.hypot(te.x-ft,te.z-mt)<zt+.14)||Tt&&(ni(f,{x:ft,z:mt})<zt+.25||E?.occupies(ft,mt,zt))?!1:Kt||[[zt,0],[-zt,0],[0,zt],[0,-zt]].every(([te,_e])=>n(ft+te,mt+_e,.04)&&!Xa(ft+te,mt+_e))}function tn(O,ft,mt,Tt){let zt=e0(O,Tt);zt.position.set(ft,Ht(ft,mt)+.019,mt),i.add(zt),m.push({id:O.id,x:ft,z:mt,facing:Tt,radius:O.radius,object:zt}),x.invalidate(),E?.refreshNavigation(),l()}let si=0;for(let O of _.layout){let ft=La.find(({id:mt})=>mt===O.id);Le(ft,O.x,O.z,!1)?tn(ft,O.x,O.z,O.facing):(v[O.id]++,si++)}let gn=[_.island.avatar,Bd,{x:1.04,z:.53},{x:2.8,z:1.51},Ah].find(O=>O&&Rt(O.x,O.z))??go(Bd,Rt)??Bd;gn===_.island.avatar&&($=gn.facing),f.set(gn.x,Ht(gn.x,gn.z)+.023,gn.z),u.root.rotation.y=$,u.held.rod.visible=!1;function gr(){return{version:Ia,inventory:v,island:{..._.island,avatar:{x:f.x,z:f.z,facing:$}},layout:m.map(({id:O,x:ft,z:mt,facing:Tt})=>({id:O,x:ft,z:mt,facing:Tt}))}}function Ps(){if(!Zt.isImporting())try{localStorage.setItem(Pa,JSON.stringify(gr()))}catch{}}function Oe(O){j.textContent!==O&&(j.textContent=O)}function Is(){return Ph(f.x,f.z)&&ni(f,Ah)<.36}function qn(){let O=Is()?"\u629B\u7AFF":"\u53BB\u5782\u9493";wt?O="\u53D6\u6D88\u6446\u653E":ne?O="\u53D6\u6D88\u6536\u56DE":V==="approach"?O="\u505C\u6B62\u524D\u5F80":V==="waiting"?O="\u6536\u56DE\u9C7C\u7AFF":V==="bite"&&(O="\u6536\u7AFF\uFF01"),ht.textContent!==O&&(ht.textContent=O);let ft=String(V==="bite");K.dataset.bite!==ft&&(K.dataset.bite=ft)}function _n(O,ft=!1){ct.hidden=!O,bt.setAttribute("aria-expanded",String(O)),O?(b.clear(),p?.close(),Zt.close(),vt.focus()):ft&&bt.focus()}let Ka=La.map(O=>{let ft=document.createElement("button");ft.className="supply",ft.type="button";let mt=document.createElement("span"),Tt=document.createElement("span");Tt.className="supply-name",Tt.textContent=O.name;let zt=document.createElement("span");zt.className="supply-prop",zt.textContent=O.prop,mt.append(Tt,zt);let Kt=document.createElement("span");return Kt.className="supply-count",ft.append(Mh(O.id),mt,Kt),ft.addEventListener("click",()=>Fh(O)),Ot.append(ft),{item:O,button:ft,count:Kt}});function _r(){let O=Object.values(v).reduce((mt,Tt)=>mt+Tt,0);It.textContent=String(O),It.setAttribute("aria-label",O+" \u4EF6\u7269\u8D44");let ft=La.some(({id:mt})=>v[mt]>0);Gt.textContent=ft?"\u9009\u4E00\u4EF6\u88C5\u9970\uFF0C\u518D\u70B9\u5C9B\u4E0A\u7684\u7A7A\u5730\u6446\u653E\u3002":"\u91C7\u96C6\u3001\u5782\u9493\u6216\u53BB\u5DE5\u574A\u5236\u4F5C\uFF0C\u90FD\u80FD\u83B7\u5F97\u53EF\u6446\u653E\u7684\u7269\u8D44\u3002",Ka.forEach(({item:mt,button:Tt,count:zt})=>{zt.textContent="\xD7"+v[mt.id],Tt.disabled=v[mt.id]===0,Tt.hidden=Tt.disabled}),Wt.replaceChildren();for(let[mt,Tt]of Object.entries(ge)){if(Tt.prop||!v[mt])continue;let zt=document.createElement("span");zt.className="bag-item",zt.append(Mh(mt),Tt.name+" \xD7"+v[mt]),Wt.append(zt)}st.disabled=m.length===0,dt.disabled=m.length===0}bt.addEventListener("click",()=>_n(ct.hidden)),vt.addEventListener("click",()=>_n(!1,!0));function Ja(O){m.splice(m.indexOf(O),1),O.object.removeFromParent(),$i(O.object),v[O.id]++,x.invalidate()}function $a(O,ft){O&&(Ja(O),E?.refreshNavigation(),Ps(),_r(),Oe(ft),l())}st.addEventListener("click",()=>$a(m.at(-1),"\u5DF2\u64A4\u56DE\u6446\u653E\uFF0C\u7269\u8D44\u56DE\u5230\u80CC\u5305\u3002"));function vi(){!wt&&!ne||(wt=null,Dt=null,se=[],Lt=0,Ct.hidden=!0,ne=!1,Bt?.removeFromParent(),$i(Bt),Bt=null,Vt.visible=!1,Mt.hidden=!0,a.classList.remove("placing"),qn())}function Fh(O){h.exitPond(),et(),Ft(),b.clear(),ue.visible=!1,vi(),wt=O,ie=0,Bt=e0(O,0),Bt.traverse(ft=>{ft.isMesh&&(ft.material=z,ft.castShadow=!1,ft.receiveShadow=!1)}),Bt.visible=!1,i.add(Bt),_n(!1),a.classList.add("placing"),Mt.hidden=!1,Oe("\u70B9\u5C9B\u4E0A\u7684\u7A7A\u5730\u6446\u653E"+O.prop+"\u3002"),qn()}function So(O,ft){return Math.atan2(o.position.x-O,o.position.z-ft)+ie}function ja(){Bt&&(ie=(ie+Math.PI/4)%(Math.PI*2),Bt.rotation.y=So(Bt.position.x,Bt.position.z))}Mt.querySelector(".rotate-prop").addEventListener("click",ja),Mt.querySelector(".find-site").addEventListener("click",()=>{if(wt){if(!se.length){let O=[];for(let mt=-3.5;mt<3.7;mt+=.23)for(let Tt=-5.1;Tt<(M()?9:5.2);Tt+=.23)Le(wt,Tt,mt)&&O.push({x:Tt,z:mt,y:Ht(Tt,mt)});O.sort((mt,Tt)=>ni(mt,f)-ni(Tt,f));let ft=Math.max(.72,wt.radius*2.3);for(let mt of O)se.every(Tt=>ni(mt,Tt)>=ft)&&se.push(mt)}if(!se.length){Oe("\u5C9B\u4E0A\u6682\u65F6\u6CA1\u6709\u8DB3\u591F\u7684\u7A7A\u5730\uFF0C\u53EF\u4EE5\u5148\u6536\u56DE\u4E00\u4EF6\u88C5\u9970\u3002");return}Dt=se[Lt++%se.length],A(Dt),Ct.hidden=!1,Oe("\u5DF2\u6807\u51FA\u4E00\u5757\u7A7A\u5730\u3002\u53EF\u4EE5\u65CB\u8F6C\u3001\u6362\u4E00\u5757\uFF0C\u6216\u786E\u8BA4\u6446\u653E\u3002")}}),Ct.addEventListener("click",()=>{wt&&Dt&&Y(Dt)}),dt.addEventListener("click",()=>{h.exitPond(),et(),Ft(),vi(),ne=!0,_n(!1),a.classList.add("placing"),Oe("\u70B9\u9009\u5C9B\u4E0A\u60F3\u6536\u56DE\u7684\u88C5\u9970\u3002"),qn()});function A(O){if(Bt.visible=!!O,Vt.visible=!!O,!O)return;let mt=Le(wt,O.x,O.z)?"#a6e4ae":"#d97d67";z.color.set(mt),ce.color.set(mt),Bt.position.set(O.x,Ht(O.x,O.z)+.019,O.z),Bt.rotation.y=So(O.x,O.z),Vt.position.set(O.x,O.y+.041,O.z),Vt.scale.setScalar(wt.radius)}function Y(O){if(!O||!Le(wt,O.x,O.z)){Oe("\u8FD9\u91CC\u6446\u4E0D\u4E0B\u3002\u518D\u9009\u4E00\u5757\u7A7A\u5730\u3002");return}let ft=wt;tn(ft,O.x,O.z,So(O.x,O.z)),v[ft.id]--,vi(),Zt.onPlace(),Oe("\u6446\u597D\u4E86"+ft.prop+"\u3002")}function et(){V==="approach"&&Ft(),V="idle",ue.visible=!1,d.rod.visible=!0,u.held.rod.visible=!1,gt.visible=!1,F.visible=!1,it.visible=!1,qn(),l()}function rt(O){V="waiting",nt=O,at=Zt.castContext(),ot=O+((Zt.upgradedRod?1160:1850)+Math.random()*(Zt.upgradedRod?1100:1750))*(at.fisher?.73:1),$=Math.atan2(pt.x-f.x,pt.z-f.z),Ft(),d.rod.visible=!1,u.held.rod.visible=!0,gt.visible=!0,F.visible=!0,Oe("\u7B49\u9C7C\u6F02\u52A8\u4E86\uFF0C\u518D\u6536\u7AFF\u3002"),qn(),l()}function J(){let O=mm(at),ft=performance.now()-ut<=1500;et(),Zt.onCatch(O,ft,at)}function xt(){if(p?.close(),h.exitPond(),wt||ne)Ee();else if(V==="bite")J();else if(V==="waiting")et(),Oe("\u9C7C\u6F02\u8FD8\u6CA1\u52A8\u3002\u53EF\u4EE5\u91CD\u65B0\u629B\u7AFF\u3002");else if(V==="approach")et(),Oe("\u5DF2\u505C\u4E0B\u3002");else if(Is())rt(performance.now());else{if(Ft(),y=x(f,Ah),!y.length){Oe("\u53BB\u6728\u53F0\u7684\u8DEF\u88AB\u6321\u4F4F\u4E86\u3002");return}V="approach",Pt(Ah),Oe("\u6B63\u5728\u8D70\u5411\u6C60\u5858\u8FB9\u7684\u6728\u53F0\u3002"),qn()}}K.addEventListener("click",xt);function Pt(O){ue.visible=!0,ue.position.set(O.x,Ht(O.x,O.z)+.066,O.z)}function Ft(){y=[],P=null,ue.visible=!1,p?.cancelTravel()}function kt(O,ft,mt){let Tt=ni(f,O)<.4,zt=[];if(!Tt){let Kt=[O];for(let te of[.27,.43,.57])for(let _e=0;_e<10;_e++){let Ue=_e*Math.PI/5;Kt.push({x:O.x+Math.cos(Ue)*te,z:O.z+Math.sin(Ue)*te})}Kt.sort((te,_e)=>ni(f,te)+ni(O,te)*.5-ni(f,_e)-ni(O,_e)*.5);for(let te of Kt)if(zt=x(f,te),zt.length)break;if(!zt.length)return!1}return et(),vi(),Ft(),b.clear(),Tt?ft():(y=zt,P=ft,Pt(zt.at(-1)),Oe(mt)),!0}function jt(O){let ft=a.getBoundingClientRect();Z.set((O.clientX-ft.left)/ft.width*2-1,-(O.clientY-ft.top)/ft.height*2+1),q.setFromCamera(Z,o)}function Qt(){return q.intersectObjects([t,...d.planks,...S.floors],!1)[0]}function Yt(O){let ft=q.intersectObjects(m.map(mt=>mt.object),!0)[0];if(ft&&(!O||ft.distance<O.distance+.03)){let mt=ft.object;for(;mt.parent&&mt.parent!==i;)mt=mt.parent;return m.find(Tt=>Tt.object===mt)}if(O)return m.find(mt=>ni(O.point,mt)<mt.radius)}a.addEventListener("pointerdown",O=>{g?.active()||(T.add(O.pointerId),I=T.size===1&&O.button===0?{id:O.pointerId,x:O.clientX,y:O.clientY}:null)}),a.addEventListener("pointermove",O=>{g?.active()||(I&&Math.hypot(O.clientX-I.x,O.clientY-I.y)>6&&(I=null),wt&&!Dt&&T.size===0&&O.pointerType!=="touch"&&(jt(O),A(Qt()?.point)))}),a.addEventListener("pointerup",O=>{T.delete(O.pointerId);let ft=I?.id===O.pointerId&&Math.hypot(O.clientX-I.x,O.clientY-I.y)<=6;if(I=null,!ft)return;jt(O);let mt=Qt(),Tt=mt?.point;if(wt){Y(Tt);return}if(ne){let te=Yt(mt);if(!te){Oe("\u70B9\u9009\u4E00\u4EF6\u5DF2\u7ECF\u6446\u597D\u7684\u88C5\u9970\u3002");return}vi(),$a(te,"\u5DF2\u6536\u56DE"+ge[te.id].prop+"\u3002");return}let zt=q.intersectObjects([...Zt.hitTargets(),...S.targets,...E.targets],!1)[0];if(zt&&(!mt||zt.distance<=mt.distance+.03)){ct.hidden||_n(!1),zt.object.userData.community?p.use(zt.object.userData.community):(p.close(),Zt.useSite(zt.object.userData.activity));return}if(p.isOpen()&&p.close(),Zt.isOpen()&&Zt.close(),ct.hidden||_n(!1),!Tt||!Rt(Tt.x,Tt.z))return;let Kt=x(f,Tt);if(!Kt.length){Oe("\u90A3\u8FB9\u8D70\u4E0D\u8FC7\u53BB\u3002");return}V!=="idle"&&(et(),Oe("\u5DF2\u6536\u56DE\u9C7C\u7AFF\u3002")),Ft(),y=Kt,Pt(Tt)});function pe(O){T.delete(O.pointerId),I?.id===O.pointerId&&(I=null)}a.addEventListener("pointercancel",pe),a.addEventListener("lostpointercapture",pe),a.addEventListener("pointerleave",()=>{wt&&!Dt&&A()}),window.addEventListener("blur",()=>{b.clear()}),window.addEventListener("keydown",O=>{if(!g?.active()&&!(O.ctrlKey||O.metaKey||O.altKey)){if(O.code==="Escape"){p.isOpen()?p.close(!0):Zt.isOpen()?Zt.close(!0):ct.hidden?wt||ne||V!=="idle"?Ee():y.length&&(Ft(),Oe("\u5DF2\u505C\u4E0B\u3002")):_n(!1,!0);return}if(O.code==="KeyV"&&!O.repeat){O.preventDefault(),p.isOpen()?p.close(!0):p.open();return}if(O.code==="KeyT"&&!O.repeat){O.preventDefault(),p.nearestTalk();return}if(O.code==="KeyJ"&&!O.repeat){Zt.toggle();return}if(O.code==="KeyB"&&!O.repeat){_n(ct.hidden);return}if(!(!ct.hidden||Zt.isOpen()||p.isOpen())){if(O.code==="KeyR"&&wt&&!O.repeat){O.preventDefault(),ja();return}O.code==="KeyF"&&!O.repeat&&(O.preventDefault(),xt()),O.code==="KeyE"&&!O.repeat&&(O.preventDefault(),Zt.gatherNearest()),zd.has(O.code)&&!wt&&!ne&&(O.preventDefault(),b.add(O.code))}}}),window.addEventListener("keyup",O=>b.delete(O.code));function Ee(){if(wt||ne){let O=wt?"\u5DF2\u53D6\u6D88\u6446\u653E\u3002":"\u5DF2\u53D6\u6D88\u6536\u56DE\u3002";vi(),Oe(O)}else et(),Oe("\u5DF2\u7ED3\u675F\u5782\u9493\u3002")}function Ge(O){let ft=0,mt=0;for(let Ue of b)ft+=zd.get(Ue)[0],mt+=zd.get(Ue)[1];if(!ft&&!mt)return 0;V!=="idle"&&(et(),Oe("\u5DF2\u7ED3\u675F\u5782\u9493\u3002")),Ft(),o.getWorldDirection(G),G.y=0,G.normalize(),k.set(-G.z*ft+G.x*mt,0,G.x*ft+G.z*mt).normalize(),$=Math.atan2(k.x,k.z);let Tt=O*2.22,zt=f.x+k.x*Tt,Kt=f.z+k.z*Tt,te=f.x,_e=f.z;return Rt(zt,Kt)?(f.x=zt,f.z=Kt):Rt(zt,f.z)?f.x=zt:Rt(f.x,Kt)&&(f.z=Kt),Math.hypot(f.x-te,f.z-_e)}function Be(O,ft){if(!y.length)return 0;let mt=y[0],Tt=ni(f,mt),zt=Math.min(Tt,O*2.16);if(Tt>1e-4&&($=Math.atan2(mt.x-f.x,mt.z-f.z),f.x+=(mt.x-f.x)*zt/Tt,f.z+=(mt.z-f.z)*zt/Tt),Tt<=zt+1e-4&&(y.shift(),!y.length)){let Kt=P;P=null,ue.visible=!1,V==="approach"?rt(ft):Kt?.()}return zt}function Ce(O,ft){tt=Math.max(0,tt-O);let mt=V==="waiting"||V==="bite";W+=ft*19;let Tt=ft>1e-4&&!c.matches?Math.sin(W):0,zt=c.matches?1:1-Math.exp(-O*16),Kt=Ab(u.root.rotation.y,$);u.root.rotation.y+=Kt*zt,f.y=Ht(f.x,f.z)+.023+Math.abs(Tt)*.02;let te=ft>1e-4||Math.abs(Kt)>.007;u.legs.forEach((_e,Ue)=>{let en=Tt*(Ue===0?.49:-.49);te||=Math.abs(_e.rotation.x-en)>.008,_e.rotation.x=Ln.lerp(_e.rotation.x,en,zt)}),u.arms.forEach((_e,Ue)=>{let en=mt?Ue?-1.22:-.28:tt>0&&Ue===1?-1.05:Tt*(Ue===0?-.4:.4);_e.rotation.z=tt>0&&Ue===1?-.88+(c.matches?0:Math.sin(tt*15)*.19):0,te||=Math.abs(_e.rotation.x-en)>.008,_e.rotation.x=Ln.lerp(_e.rotation.x,en,zt)}),te&&l()}function $t(O){if(V!=="waiting"&&V!=="bite")return;V==="waiting"&&O>=ot&&(V="bite",ut=O,Oe("\u9C7C\u6F02\u52A8\u4E86\uFF01\u73B0\u5728\u6536\u7AFF\u3002"),qn(),Zt.sound("bite"));let ft=c.matches,mt=(O-nt)/1e3,Tt=ft?1:Math.min(mt/.51,1),zt=V==="bite",Kt=ft?.6:.5+.5*Math.sin(O*(zt?.016:.004));u.held.tip.getWorldPosition(X),gt.position.copy(X).lerp(pt,Tt),gt.position.y+=Math.sin(Tt*Math.PI)*.28,Tt>=1&&(gt.position.y+=zt?.027-Kt*.078:Kt*.012);let te=gt.position;D.setXYZ(0,X.x,X.y,X.z),D.setXYZ(1,(X.x+te.x)/2,(X.y+te.y)/2-.075*Tt,(X.z+te.z)/2),D.setXYZ(2,te.x,te.y+.038,te.z),D.needsUpdate=!0;let _e=ft?.63:mt*(zt?1.6:.6)%1;it.visible=Tt>=1,it.scale.setScalar(.08+_e*(zt?.24:.115)),N.opacity=(1-_e)*(zt?.9:.48)}let Zt=Hm({world:i,terrainHeight:e,state:_.island,inventory:v,stash:Ps,snapshot:gr,renderInventory:_r,refreshShadows:l,say:Oe,approach:kt,getPosition:()=>f,onJournalOpen:()=>{p?.close(),V==="approach"&&et(),Ft(),b.clear(),ct.hidden||_n(!1)},views:{...h,openChart:()=>g.chart(),beforeGather:()=>{p?.close(),h.exitPond()},villageChanged:()=>p?.sync()}});return E=$m({world:i,state:_.island,navigate:x,canWalk:Rt,groundY:Ht,getPlayer:()=>f,reducedMotion:c}),p=Jm({state:_.island,inventory:v,walkers:E,sites:S,approach:kt,say:Oe,views:h,refresh:Zt.commit,prepare(){Zt.close(),_n(!1),h.exitPond(),et(),vi(),Ft(),b.clear()},facePlayer(O){$=Math.atan2(O.x-f.x,O.z-f.z)},gesturePlayer(){tt=1.45},freeForPin:()=>!g?.active()&&ct.hidden&&!Zt.isOpen()&&!wt&&!ne&&V==="idle"&&!C.classList.contains("pond-view"),conflicts:(O,ft)=>O==="harbor"&&ft===1?m.filter(mt=>_d(mt.x,mt.z,mt.radius)):[],finishStructure(O,ft){if(ft.forEach(Ja),x.invalidate(),O==="glasshouse"&&_.island.plots.forEach((mt,Tt)=>{mt&&Ta(_.island.village.sites.glasshouse.level,Tt)&&(mt.watered=!0)}),O==="harbor"&&h.expanded(M()),E.refreshNavigation(),!Rt(f.x,f.z)){let mt=go(f,Rt);mt&&f.set(mt.x,Ht(mt.x,mt.z)+.023,mt.z)}}}),p.sync(),h.expanded(M()),g=Zm({state:_.island,inventory:v,stash:Ps,reducedMotion:c,tone:Zt.tone,toggleSound:Zt.toggleSound,soundOn:Zt.soundOn,enter(){p.close(),Zt.close(),_n(!1),vi(),et(),Ft(),b.clear(),T.clear(),I=null,h.voyaging(!0)},leave(){h.voyaging(!1),l()},receive:O=>{h.exitPond(),Zt.receiveCargo(O)}}),si&&(Oe(si+" \u4EF6\u65E7\u88C5\u9970\u4E0E\u65B0\u8BBE\u65BD\u91CD\u53E0\uFF0C\u5DF2\u653E\u56DE\u80CC\u5305\u3002"),Ps()),_r(),qn(),{voyage:g,labels:O=>p.labels(o,a,O),atmosphere:Zt.atmosphere,season:Zt.season,setSeason:Zt.setSeason,playerPosition:()=>f,update(O,ft,mt){if(Zt.isImporting())return;let Tt=b.size?Ge(O):Be(O,ft);Ce(O,Tt),$t(ft),V==="idle"&&!wt&&!ne&&qn(),Zt.update(O,mt),p.update(O);let zt=wa(M(),f.x,f.z)?"\u98CE\u6765\u576A":hh(M(),f.x,f.z)?"\u4E1C\u5CB8\u4E91\u6865":"";if(w.textContent!==zt&&(w.textContent=zt,w.hidden=!zt),!c.matches)for(let Kt of m){let te=Kt.object.userData.rotor;te&&(te.rotation.z-=O*(Zt.atmosphere.weather==="rain"?2.3:1.12))}}}}var s0=yt("#f4e8c6"),Fb=yt("#233f48"),r0=yt("#ebc26e"),Wd=new ve;Wd.setAttribute("position",new ae([0,0,0,-.11,.012,.062,-.12,.006,-.062,0,0,0,-.12,.006,-.062,-.11,.012,.062],3));Wd.computeVertexNormals();function Ob(i){let t=new me,e=new me,n=Qn.indexOf(i),s=new re(i.tint),r=yt(s),o=yt(s.clone().multiplyScalar(.53)),a=yt(s.clone().lerp(r0.color,.32)),c=i.id==="moonEel",l=c?.245:.157+n%3*.015,h=c?.041:.066;L(t,he,r,0,0,0,l,.046,h),L(t,he,r,l*.7,.009,0,l*.45,.044,h*.87);for(let u of[-1,1]){let d=L(t,ee,a,-.02,.001,u*h*.92,.063,.012,.033);d.rotation.y=u*.61,L(t,he,s0,l*.8,.037,u*h*.54,.017,.009,.014),L(t,he,Fb,l*.86,.044,u*h*.54,.009,.006,.009)}for(let u=0;u<3;u++){let d=(u-1)*l*.45,f=L(t,ee,n===8?r0:n===1||n===2?s0:o,d,.041-Math.abs(d)*.083,0,n===8?.015:.025,.012,n===8?.017:h*(.58-u*.07));f.rotation.y=-.37+u*.2}return t.add(e),e.position.x=-l*.8,L(e,Wd,a,-.028,0,0,c?1.1:.94,1,1),L(e,ee,r,-.029,.004,0,.059,.025,.03),Ae(t,[e]),Ae(e),t.traverse(u=>{u.isMesh&&(u.castShadow=u.receiveShadow=!1)}),{model:t,tail:e,index:n}}function o0(i,t,e,n){let s=new Me(e,new kn({color:"#438d85",roughness:.98,side:Te}));s.position.y=-.205,s.visible=!1,i.add(s);let r=new Map,o=[],a="";function c(h){let u=h.join("/");if(u!==a){a=u;for(let{model:d}of o)d.visible=!1;o=h.map(d=>{if(!r.has(d)){let m=Ob(Qn.find(_=>_.id===d));r.set(d,m),i.add(m.model)}let f=r.get(d);return f.model.visible=!0,f}),s.visible=o.length>0,n.transparent=s.visible,n.depthWrite=!s.visible,s.visible||(n.uniforms.layerOpacity.value=1),n.needsUpdate=!0}}function l(h,u){o.length&&(n.uniforms.layerOpacity.value=.4+.23*u,o.forEach(({model:d,tail:f,index:m},_)=>{let g=h*(.28+m*.015)+1.65*_+.42*m,p=.83+_%2*.18,E=.39+_*.07,S=Math.cos(g)*p+.1*Math.cos(g*2.15),M=Math.sin(g)*E+.083*Math.sin(g*2.2);d.position.set(t.x+S,t.y-.074+.008*Math.sin(g*2.1+_),t.z+M),d.rotation.y=-Math.atan2(E*Math.cos(g)+.1826*Math.cos(g*2.2),-p*Math.sin(g)-.215*Math.sin(g*2.15)),f.rotation.y=Math.sin(h*(5.8+m*.18)+_)*.43}))}return{setStock:c,update:l}}var Xn=Math.PI*2,Dh=Ln.clamp,mn=Ln.lerp,As=Ln.smoothstep,He=(i,t,e)=>new H(i,t,e),pn=i=>new re(i),$e=[{title:"\u6625\u65E5",caption:"\u98CE\u4E00\u5439\uFF0C\u6A31\u82B1\u4FBF\u843D\u5728\u6C60\u5858\u91CC\u3002",accent:"#823c56",wash:"#f5e8ec",sky:"#e0eee5",sun:"#fff1db",light:2.4,fill:"#e9f5ed",water:"#46aeae",waterLight:"#b6eee1",air:"#faabc6",grass:["#789c54","#a7b962","#83ad65","#6d9857"],trees:["#e8a0b0","#f6b2bf","#e787a8","#ffd1d4"],pine:["#507d52","#65935c","#80a066"],ground:"#cfb490",petal:"#feabc8"},{title:"\u76DB\u590F",caption:"\u6811\u836B\u6E10\u6D53\uFF0C\u6C34\u9762\u6CDB\u8D77\u7EC6\u788E\u7684\u6CE2\u5149\u3002",accent:"#48642c",wash:"#e9efd9",sky:"#d7eee3",sun:"#fff4d1",light:2.75,fill:"#e6f3fb",water:"#269b9c",waterLight:"#a7ebe3",air:"#f7e6a0",grass:["#608e36","#82a448","#73a74d","#518343"],trees:["#518744","#6b9c38","#3e733a","#8eac44"],pine:["#2e6846","#437b49","#598c4a"],ground:"#c3ad76",petal:"#f1dd75"},{title:"\u6DF1\u79CB",caption:"\u67AB\u53F6\u67D3\u7EA2\u5C71\u5761\uFF0C\u4E00\u8DEF\u843D\u5230\u5C4B\u524D\u3002",accent:"#8c4a2e",wash:"#faead7",sky:"#f3ddc7",sun:"#ffe0b3",light:2.65,fill:"#f7e4d9",water:"#6ba7a1",waterLight:"#e2e4bf",air:"#e38749",grass:["#a88c4d","#bd9b5a","#b0a058","#a58142"],trees:["#b55538","#de7d34","#c96235","#eba940"],pine:["#657a47","#7e8a46","#9d9951"],ground:"#d0a16e",petal:"#d8793a"},{title:"\u5BD2\u51AC",caption:"\u96EA\u76D6\u4F4F\u4E86\u5C4B\u9876\uFF0C\u7A97\u91CC\u4ECD\u4EAE\u7740\u706F\u3002",accent:"#416783",wash:"#e7eff8",sky:"#d5e3f3",sun:"#f1f5ff",light:2.25,fill:"#e1efff",water:"#79b5cb",waterLight:"#d9f6fe",air:"#ffffff",grass:["#dee9f2","#f1f5fa","#d7e4ec","#c6d6e2"],trees:["#bdcbd5","#e2ebf5","#c7d5df","#eaf3fa"],pine:["#547b81","#688e92","#82a3a8"],ground:"#b6c4cf",petal:"#eef7ff"}],Xd=861514;function Cs(){return Xd=Math.imul(Xd,1664525)+1013904223>>>0,Xd/4294967296}var qt=(i,t)=>mn(i,t,Cs()),Jd=i=>i[Math.floor(Cs()*i.length)],xi=document.querySelector("#scene"),ws=matchMedia("(prefers-reduced-motion: reduce)"),ii=new Vs,Ke=new me;ii.add(Ke);var Ts=[],je=[1,0,0,0];function mr(i,t){let e=t.map(pn);Ts.push(()=>{i.setRGB(0,0,0),e.forEach((n,s)=>{i.r+=n.r*je[s],i.g+=n.g*je[s],i.b+=n.b*je[s]})})}function ke(i,t={}){return new kn({color:i,roughness:.91,flatShading:!0,...t})}function is(i,t={}){let e=ke(i[0],t);return mr(e.color,i),e}function Ve(i,t,e=Ke,n=!0){let s=new Me(i,t);return s.castShadow=n,s.receiveShadow=!0,e.add(s),s}var Bb=new wi(1,1,1);function Re(i,t,e,n,s,r,o,a,c=!0){let l=Ve(Bb,t,i,c);return l.position.set(e,n,s),l.scale.set(r,o,a),l}var vo=64,Za=i=>{let t=1+.043*Math.sin(3*i+.62)+.026*Math.sin(5*i-.91)+.018*Math.cos(9*i)+.014*Math.sin(13*i);return[5.45*Math.cos(i)*t,3.94*Math.sin(i)*t]},qe={x:-2.03,z:.53,rx:1.7,rz:1.27,y:-.07},Rs=i=>-1.39+.21*Math.sin((i-2.12)*2.18),Lh=i=>qe.y-.054*Math.max(i-1.33,0),bo=Array.from({length:61},(i,t)=>3.55+t*.0125).find(i=>{let t=Math.atan2(i/3.94,Rs(i)/5.45);return i>=Za(t)[1]}),Uh=(i,t)=>{let e=(i-qe.x)/qe.rx,n=(t-qe.z)/qe.rz,s=Math.atan2(n,e);return Math.hypot(e,n)/(1+.07*Math.sin(3*s+.7)+.044*Math.cos(5*s))};function En(i,t){let e=.11+.1*Math.sin(i*.87+t*.53)+.073*Math.cos(t*1.62-i*.48)+.26*Math.exp(-((i-2)**2/4.7+(t+1.72)**2/2.65)),n=mn(qe.y-.37,e,As(Uh(i,t),.72,1.13)),s=As(Math.abs(i-Rs(t)),.24,.58),r=mn(Lh(t)-.25,n,s);return mn(n,Math.min(n,r),As(t,1.29,1.83))}function zb(i,t,e){let n=Math.atan2(t/3.94,i/5.45),[s,r]=Za(n);if(Math.hypot(i,t)>Math.hypot(s,r)-e)return!1;let o=En(i,t);return Uh(i,t)<1.14&&o<qe.y+.027+e*.18?!1:!(t>1.25&&Math.abs(i-Rs(t))<.37+e*.46&&o<Lh(t)+.035+e*.15)}var Nh=[{x:1.43,z:-1.46,width:.93,depth:.8}],f0=Array.from({length:vo},(i,t)=>t*Xn/vo),qd=f0.map(i=>{let[t,e]=Za(i);return He(t,En(t,e),e)});function a0(i,t){let e=new Float32Array(i.length*9),n=new Float32Array(e.length),s=t.map(l=>l.map(pn)),r=i.map((l,h)=>{let[u,d,f,m,_]=l;return[u,d,f].forEach((g,p)=>g.toArray(e,h*9+p*3)),[m,_]}),o=new ve;o.setAttribute("position",new Ne(e,3));let a=new Ne(n,3);o.setAttribute("color",a),o.computeVertexNormals();function c(){r.forEach(([l,h],u)=>{let d=0,f=0,m=0;s.forEach((_,g)=>{let p=_[l],E=s.length===1?h:je[g]*h;d+=p.r*E,f+=p.g*E,m+=p.b*E});for(let _=u*9;_<u*9+9;_+=3)n[_]=d,n[_+1]=f,n[_+2]=m}),a.needsUpdate=!0}return c(),s.length>1&&Ts.push(c),o}function kb(){let t=Array.from({length:19},(_,g)=>{let p=(g+1)/19;return g===18?qd:f0.map(E=>{let[S,M]=Za(E+qt(-.026,.026)),w=p+qt(-.016,.016),C=S*w,v=M*w;return He(C,En(C,v),v)})}),e=(_,g,p)=>{let E=(_.x+g.x+p.x)/3,S=(_.z+g.z+p.z)/3,M=Math.sin(1.5*E+S)*Math.cos(1.43*S-E*.77)+qt(-.38,.38),w=M<-.55?3:M<-.06?0:M<.45?2:1;return[_,g,p,Uh(E,S)<.91?4:w,qt(.92,1.08)]},n=He(0,En(0,0),0),s=[];for(let _=0;_<vo;_++){let g=(_+1)%vo;s.push(e(n,t[0][g],t[0][_]));for(let p=1;p<t.length;p++)s.push(e(t[p-1][_],t[p][g],t[p][_])),s.push(e(t[p-1][_],t[p-1][g],t[p][g]))}let r=ke("#ffffff",{vertexColors:!0}),o=Ve(a0(s,$e.map(_=>[..._.grass,"#688374"])),r),c=[qd,...[[1.007,-.15,0,0,.027],[.976,-.55,.04,-.02,.12],[.905,-1.11,.03,.05,.17],[.811,-1.88,-.08,.13,.25],[.653,-2.68,-.22,.23,.22],[.458,-3.38,-.31,.18,.24],[.251,-4.06,-.47,.28,.21],[.076,-4.48,-.6,.21,.15]].map(([_,g,p,E,S],M)=>qd.map((w,C)=>{let v=1+(M<2?.025:.07)*(Math.sin(C*2.7+M)+qt(-.55,.55)),R=M===0?w.y+g:g+qt(-S,S)+.12*Math.cos(C*.32+M*.4);return He(w.x*_*v+p,R,w.z*_*v+E)}))],l=[],h=["#785f4b","#94745b","#795b51","#604942","#a38064","#61504c","#51443f","#443b3c"];for(let _=0;_<c.length-1;_++)for(let g=0;g<vo;g++){let p=(g+1)%vo,[E,S,M,w]=[c[_][g],c[_][p],c[_+1][g],c[_+1][p]],C=_===0?8+g%4:Dh(_+(Cs()<.28?Jd([-1,1]):0),0,7),v=qt(.77,1.19);(g+_)%2?l.push([E,S,M,C,v],[M,S,w,C,v*qt(.91,1.09)]):l.push([E,S,w,C,v],[E,w,M,C,v*qt(.91,1.09)])}let u=He(-.63,-4.62,.23),d=c.at(-1);d.forEach((_,g)=>l.push([_,d[(g+1)%d.length],u,7,.92])),Ve(a0(l,$e.map(_=>[...h,..._.grass])),ke("#ffffff",{vertexColors:!0,side:Te}));let f=new Wr(1),m=["#90705c","#755f54","#8b6b59","#a7866a"].map(_=>ke(_));return[[-4.59,-.85,1.34,.63,.74,.43],[-4.18,-1.27,2.02,.66,.83,.43],[3.9,-1.07,1.54,.79,1.04,.47],[3.03,-1.88,2.11,.54,.75,.4],[1.95,-2.3,2.43,.66,.77,.45],[-2.49,-2.83,1.5,.59,.76,.54],[-3.42,-3.82,1.27,.36,.51,.3],[2.79,-3.78,-.18,.29,.39,.3],[-1.62,-4.67,-.22,.19,.25,.17]].forEach(([_,g,p,E,S,M],w)=>{let C=Ve(f,m[w%m.length]);C.position.set(_,g,p),C.scale.set(E,S,M),C.rotation.set(qt(-.7,.6),qt(-.5,.7),qt(-.4,.7))}),o}function Ya(i,t,e=1){let n=[],s=[],r=[];for(let a=0;a<=t;a++)for(let c=0;c<=e;c++){let l=c/e,h=a/t;if(n.push(...i(l,h)),s.push(l,h),a<t&&c<e){let u=a*(e+1)+c,d=u+e+1;r.push(u,u+1,d,d,u+1,d+1)}}let o=new ve;return o.setAttribute("position",new ae(n,3)),o.setAttribute("uv",new ae(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var Hb=[[3.08,2.9],[2.49,2.36],[1.91,1.82],[.94,1.1],[.76,.46],[1.15,-.09],[1.41,-.63]],qa=new qr(Hb.map(([i,t])=>He(i,0,t))),Vb=qa.getPoints(28);function Gb(){let i=is($e.map(s=>s.ground),{side:Te}),t=Ya((s,r)=>{let o=qa.getPoint(r),a=qa.getTangent(r),c=(.39+Math.sin(r*15+s)*.045)*mn(.7,1.1,Math.sin(r*Math.PI)),l=o.x+(s-.5)*c*a.z,h=o.z-(s-.5)*c*a.x;return[l,En(l,h)+.039+.008*Math.sin(s*Math.PI),h]},54,2);Ve(t,i,Ke,!1);let e=[ke("#c5ba98"),ke("#a3997a"),ke("#ded1a9")],n=new Dn(1,0);for(let s=0;s<22;s++){let r=qt(.015,.98),o=qa.getPoint(r),a=qa.getTangent(r),c=(Cs()<.5?-1:1)*qt(.19,.265),l=o.x+c*a.z,h=o.z-c*a.x,u=Ve(n,Jd(e),Ke,!1),d=qt(.03,.081);u.position.set(l,En(l,h)+.03,h),u.scale.set(d,d*.43,d*qt(.8,1.4)),u.rotation.y=qt(0,Xn)}}var yo={value:0},p0={value:pn($e[0].water)},m0={value:pn($e[0].waterLight)},$d={value:0},g0={value:1};mr(p0.value,$e.map(i=>i.water));mr(m0.value,$e.map(i=>i.waterLight));Ts.push(()=>{$d.value=je[3]});var Yd=`
  varying vec2 st;
  varying vec3 worldPoint;
  void main() {
    st = uv;
    worldPoint = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(worldPoint, 1.0);
  }`,c0=`
  uniform float time;
  uniform float layerOpacity;
  uniform float streamCut;
  uniform float ice;
  uniform float brightness;
  uniform vec3 tint;
  uniform vec3 lightTint;
  varying vec2 st;
  varying vec3 worldPoint;
  void main() {
    vec2 p = worldPoint.xz;
    float radius = length((p - vec2(-2.03, .53)) / vec2(1.70, 1.27));
    if (streamCut > .5 && radius < .92) discard;
    float phase = time * (1.0 - 0.89 * ice);
    float waves = sin(p.y * 16.5 + p.x * 2.1 - phase * 1.2 + 0.85 * sin(p.x * 4.7 + phase * .6));
    float broken = sin(p.x * 7.4 - p.y * 4.5 + phase * .7);
    float streaks = smoothstep(.82, 1., waves) * smoothstep(.21, .91, broken);
    float low = .18 * sin(p.y * 4.2 + p.x * 2.3 + phase * .3);
    vec3 base = mix(tint * .74, lightTint, .28 + low);
    vec3 iceHue = mix(tint, lightTint, .47 + .13 * sin(p.x * 2.8 + p.y * 3.5));
    vec3 c = mix(base + lightTint * streaks * .36, iceHue + lightTint * streaks * .08, ice * .77);
    gl_FragColor = vec4(c * brightness, mix(layerOpacity, 1., smoothstep(.66, .90, radius)));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Wb=`
  uniform float time;
  uniform float ice;
  uniform float brightness;
  uniform vec3 tint;
  uniform vec3 lightTint;
  varying vec2 st;
  void main() {
    float phase = time * (1.0 - ice * .92);
    float columns = .5 + .5 * sin(st.x * 52. + sin(st.y * 17. - phase * 2.) * .56);
    float speed = st.y * 46. - phase * 6.5 + sin(st.x * 24.) * 1.45;
    float foam = smoothstep(.43, 1., sin(speed) * .5 + .5) * columns;
    float body = smoothstep(0., .14, st.x) * smoothstep(0., .17, 1. - st.x);
    vec3 c = mix(tint * .9, lightTint + .09, .50 + foam * .43 + ice * .18);
    float broken = 1. - smoothstep(.73 + .14 * columns + ice * .08, 1.03, st.y);
    gl_FragColor = vec4(c * brightness, body * broken * (.83 + .17 * foam));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Xb(){let i={time:yo,tint:p0,lightTint:m0,ice:$d,brightness:g0,layerOpacity:{value:1},streamCut:{value:1}},t=new hn({uniforms:i,vertexShader:Yd,fragmentShader:c0,side:Te}),e=Ya((_,g)=>{let p=_*Xn,E=g*1.129,S=1+.07*Math.sin(3*p+.7)+.044*Math.cos(5*p);return[qe.x+Math.cos(p)*qe.rx*E*S,qe.y,qe.z+Math.sin(p)*qe.rz*E*S]},12,64),n=new hn({uniforms:{...i,layerOpacity:{value:1},streamCut:{value:0}},vertexShader:Yd,fragmentShader:c0,side:Te});Ve(e,n,Ke,!1);let s=o0(Ke,qe,e,n),r=_=>.53+.078*Math.sin(_*8.1),o=Ya((_,g)=>{let p=mn(1.22,bo,g);return[Rs(p)+(_-.5)*r(g),Lh(p)+.008,p]},33,8);Ve(o,t,Ke,!1);let a=new hn({uniforms:i,vertexShader:Yd,fragmentShader:Wb,side:Te,transparent:!0,depthWrite:!1}),c=Ya((_,g)=>{let p=mn(r(1),.77,g)*(1-.64*As(g,.78,1)),E=Rs(bo)+.25*g+(_-.5)*p,S=Lh(bo)+.008-3.8*g**1.21,M=bo+.35*Math.sin(g*1.62)+.38*(1-Math.exp(-g*16))+.09*Math.sin(_*Math.PI)*As(g,0,.13);return[E,S,M]},40,16);Ve(c,a,Ke,!1).renderOrder=2;let l=ke("#a59f83"),h=ke("#c0b7a2"),u=new Wr(1);for(let _=0;_<27;_++){let g=_/27*Xn+qt(-.075,.075),p=1+.07*Math.sin(3*g+.7)+.044*Math.cos(5*g),E=qe.x+Math.cos(g)*qe.rx*p*qt(.95,1.08),S=qe.z+Math.sin(g)*qe.rz*p*qt(.94,1.08);if(S>1.14&&Math.abs(E-Rs(S))<.38||Xa(E,S))continue;let M=qt(.07,.185),w=Ve(u,Cs()<.38?h:l);w.position.set(E,Math.max(qe.y-.034,En(E,S)),S),w.scale.set(M*qt(1,1.46),M*qt(.46,.75),M),w.rotation.set(0,g,qt(-.3,.3))}let d=is(["#73994c","#4d9039","#a39855","#b5ccd0"],{side:Te}),f=new Gs(1,12,.29,Xn-.59),m=is(["#f3a8bf","#f0c883","#d29a67","#ccdfed"]);return[[-2.91,.52,.15],[-2.68,.74,.12],[-2.99,.81,.1],[-1.36,-.02,.11],[-1.2,.15,.085]].forEach(([_,g,p],E)=>{let S=Ve(f,d,Ke,!1);if(S.position.set(_,qe.y+.012,g),S.rotateX(-Math.PI/2),S.rotateZ(E*1.37),S.scale.set(p,p*.89,1),E%2===0){let M=Ve(new Dn(.049,0),m,Ke,!1);M.position.set(_-.025,qe.y+.041,g),M.scale.set(1.5,.9,1.5)}}),s}var Mo=[],jd=[],_0=ke("#eef6fd"),qb=ke("#7d543e"),l0=ke("#8e614a"),Yb=new un(.63,1,1,7),y0=He(0,1,0);function xo(i,t,e,n,s=qb){let r=e.clone().sub(t),o=Ve(Yb,s,i);return o.position.copy(t).lerp(e,.5),o.scale.set(n,r.length(),n),o.quaternion.setFromUnitVectors(y0,r.normalize()),o}function Zb(){let i=new me;i.position.set(1.43,En(1.43,-1.46)-.06,-1.46),i.rotation.y=-.067,Ke.add(i);let t=ke("#edd2a8"),e=ke("#70483a"),n=ke("#ab7450"),s=ke("#b1a28a"),r=ke("#958376"),o=ke("#85533c"),a=ke("#f6bb63",{emissive:"#f28e35",emissiveIntensity:.24}),c=ke("#ffdfac"),l=["#a14f3c","#9a4938","#ad5840","#914a3f","#b56148"].map(x=>ke(x));Re(i,r,0,.08,0,1.91,.2,1.56),Re(i,s,0,.21,0,1.85,.1,1.52),Re(i,t,0,.77,0,1.73,1.1,1.46);let h=1.04,u=1.32,d=.76,f=Math.atan2(d,h),m=Math.hypot(d,h),_=new Yr;_.moveTo(-.87,u-.04),_.lineTo(.87,u-.04),_.lineTo(0,u+d-.043),_.closePath();let g=new ra(_);Ve(g,t,i).position.z=.735;let p=Ve(g,t,i);p.position.z=-.735,p.rotation.y=Math.PI;for(let x of[-1,1]){let b=Re(i,e,x*h*.5,u+d*.5,0,m,.09,1.83);b.rotation.z=-x*f;for(let G=0;G<6;G++){let q=(G+.5)/6;for(let Z=0;Z<8;Z++){let K=Re(i,Jd(l),x*h*q,u+d*(1-q)+.035,(Z-3.5)*.226,m/6+.013,.043,.218+qt(-.004,.003));K.rotation.z=-x*f}}for(let G of[-.916,.916]){let q=Re(i,n,x*h*.5,u+d*.5-.009,G,m+.05,.091,.051);q.rotation.z=-x*f}let T=Ya((G,q)=>{let Z=q*(.92+.073*Math.sin(G*17.5+x)+.052*Math.sin(G*40+1));return[x*h*Z,u+d*(1-Z)+.108+.016*Math.sin(G*19+q*5),(G-.5)*1.83]},10,27),k=Ve(T,ke("#f2f8ff",{side:Te}),i,!1);Mo.push({object:k,surface:!0});for(let G of[-.724,.724])Re(i,n,x*.838,.752,G,.078,1.02,.076)}let E=Re(i,l[2],0,u+d+.048,0,.118,.083,1.87);E.rotation.z=.02,Re(i,r,.5,1.91,-.41,.285,.67,.285);for(let x=0;x<3;x++)Re(i,s,.5,1.71+x*.151,-.41,.293,.018,.294);Re(i,e,.5,2.25,-.41,.357,.112,.348),Re(i,r,.5,2.306,-.41,.218,.007,.207,!1);function S(x,b,T,k){let G=new me;G.position.set(x,b,T),G.rotation.y=k,i.add(G),Re(G,e,0,0,0,.36,.469,.059),Re(G,a,0,0,.034,.271,.368,.018,!1),Re(G,c,0,0,.045,.033,.381,.019,!1),Re(G,c,0,.014,.045,.283,.03,.019,!1),Re(G,n,0,-.24,.031,.419,.062,.125);for(let q of[-1,1]){Re(G,n,q*.22,.01,.011,.099,.415,.042);for(let Z=0;Z<3;Z++)Re(G,e,q*.22,.13-.13*Z,.034,.075,.013,.008,!1)}}S(-.49,.82,.736,0),S(.52,.82,.736,0),S(.867,.84,-.165,Math.PI/2),Re(i,e,.02,.578,.757,.389,.68,.063),Re(i,o,.02,.565,.792,.309,.61,.024,!1),Re(i,n,.02,.866,.813,.4,.055,.065);for(let x=0;x<3;x++)Re(i,e,-.06+.08*x,.554,.806,.008,.57,.006,!1);Ve(new Dn(.023),a,i,!1).position.set(.132,.552,.826),Re(i,s,.02,.176,.88,.47,.13,.27),Re(i,r,.02,.117,1,.55,.09,.17);let w=new un(1,1,.027,12);[[.136,e,.751],[.102,a,.774]].forEach(([x,b,T])=>{let k=Ve(w,b,i,!1);k.scale.set(x,1,x),k.position.set(0,1.61,T),k.rotation.x=Math.PI/2}),Re(i,c,0,1.61,.793,.032,.183,.019,!1),Re(i,c,0,1.61,.793,.18,.027,.019,!1);let C=new un(.095,.06,.145,7),v=ke("#ae664a"),R=is($e.map(x=>x.petal));for(let x of[-.71,.66]){Ve(C,v,i).position.set(x,.2,.87);let b=Ve(new Dn(.1,0),R,i);b.position.set(x,.321,.87),b.scale.set(1.2,.75,1.2)}return i.updateMatrixWorld(!0),{chimney:i.localToWorld(He(.5,2.32,-.41)),windows:a}}var Kd=new Dn(1,1),h0=Array.from({length:4},(i,t)=>is($e.map(e=>e.trees[t]))),Kb=Array.from({length:3},(i,t)=>is($e.map(e=>e.pine[t]))),u0=new un(.1,1,1,7,1);function Ih(i,t,e,n){Nh.push({x:i,z:t,radius:.19*e});let s=new me;s.position.set(i,En(i,t)-.013,t),s.scale.setScalar(e),s.rotation.y=n,Ke.add(s);let r=He(0,-.04,0),o=He(-.1,.93,.017),a=He(.045,1.49,-.03);xo(s,r,o,.144),xo(s,o,a,.102);for(let c=0;c<6;c++){let l=c*2.395,h=c===5?.2:qt(.5,.8),u=He(Math.cos(l)*h,c===5?2.44:qt(1.55,2.2),Math.sin(l)*h),d=He(u.x*.54,u.y-.4,u.z*.43);xo(s,c%2?o:a,d,qt(.055,.078)),xo(s,d,u,.056,l0);for(let m=0;m<2;m++){let _=l+(m===0?.85:-.85),g=He(u.x+Math.cos(_)*.29,u.y+qt(.15,.37),u.z+Math.sin(_)*.29);xo(s,d.clone().lerp(u,.56),g,.025,l0)}let f=Ve(Kd,_0,s,!1);f.position.copy(d).lerp(u,.63),f.position.y+=.047,f.scale.set(.095,.035,.1),Mo.push({object:f});for(let m=0;m<2;m++){let _=Ve(Kd,h0[(c+m+Math.round(n*10))%h0.length],s);_.position.copy(u),_.position.x+=m*Math.cos(l+1)*.36,_.position.z+=m*Math.sin(l+1)*.36,_.position.y+=.065+.2*m;let g=m===0?qt(.53,.73):qt(.34,.49);_.scale.set(g,g*qt(.65,.85),g*qt(.91,1.13)),_.rotation.set(qt(-.4,.47),qt(0,Xn),qt(-.4,.4)),jd.push({object:_,size:_.scale.clone()})}}}function _o(i,t,e){Nh.push({x:i,z:t,radius:.43*e});let n=new me;n.position.set(i,En(i,t)-.008,t),n.scale.setScalar(e),n.rotation.y=qt(0,Xn),Ke.add(n),xo(n,He(0,-.03,0),He(.02,1.44,-.015),.085);for(let s=0;s<3;s++){let r=.6-s*.151,o=.42+s*.42,a=Ve(u0,Kb[s],n);a.position.set(.015*s,o+.46,0),a.scale.set(r,.92,r),a.rotation.y=s*.28;let c=Ve(u0,_0,n,!1);c.position.set(.015*s,o+.62,0),c.scale.set(r*.76,.624,r*.76),c.rotation.y=s*.28,Mo.push({object:c})}}function Jb(){Ih(-3.56,-.91,1.19,1.2),Ih(3.76,-.28,.92,1.1),Ih(.35,-2.83,.84,2.1),Ih(1.69,2.61,.49,.5),_o(-4.48,.04,.75),_o(-2.52,-2.19,.95),_o(-1.8,-2.79,.72),_o(2.74,-2.47,1.04),_o(4.2,-1.43,.63),_o(2.63,.65,.59);let i=ke("#a57b53"),t=ke("#ba9367"),e=[[2.66,2.77],[2.14,3],[1.6,3.21],[1.1,3.43],[.6,3.63]];e.forEach(([d,f],m)=>{let _=En(d,f),g=Re(Ke,i,d,_+.183,f,.079,.393,.072);if(g.rotation.z=qt(-.092,.086),Re(Ke,t,d,_+.383,f,.087,.042,.085),m===0)return;let[p,E]=e[m-1];Nh.push({x:d,z:f,fromX:p,fromZ:E,radius:.032});for(let S of[.14,.27]){let M=He(p,En(p,E)+S,E),w=He(d,_+S,f),C=Re(Ke,t,0,0,0,.051,M.distanceTo(w),.042);C.position.copy(M).lerp(w,.5),C.quaternion.setFromUnitVectors(y0,w.sub(M).normalize())}});let n=is(["#82a260","#6f9748","#b19a60","#d6e3ef"]);[[-3.29,-.22],[-3.92,.08],[-3.88,1.18],[-.47,2.05],[3.75,.74],[1.18,.48],[3.17,-1.22],[2.48,-2.46],[.35,-2.13],[-.29,-2.31]].forEach(([d,f])=>{if(!Ud(d,f))for(let m=0;m<4;m++){let _=d+qt(-.22,.22),g=f+qt(-.21,.21),p=Ve(Kd,n),E=qt(.12,.24);p.position.set(_,En(_,g)+E*.48,g),p.scale.set(E,E*qt(.65,.9),E),p.rotation.y=qt(0,Xn)}});let s=new Je,r=new ve;r.setAttribute("position",new ae([-.036,0,0,.028,0,0,-.104,.19,.037,-.029,0,.041,.032,0,.036,.08,.24,-.028,-.02,0,-.053,.012,0,-.046,.005,.33,-.065],3)),r.computeVertexNormals();let o=is(["#6b8d51","#538732","#917042","#c9d8e4"],{side:Te}),a=new Wi(r,o,350),c=new Dn(.043,0),l=["#f8ccd5","#fee2a5","#fff3df"].map((d,f)=>new Wi(c,is([d,["#f5dc7b","#f4c477","#f6f2e0"][f],"#ca9357","#e2ecf3"]),80)),h=[0,0,0],u=0;for(let d=0;d<540&&u<350;d++){let f=qt(0,Xn),m=Math.sqrt(qt(.07,.93)),[_,g]=Za(f),p=_*m,E=g*m;if(Uh(p,E)<1.06||Xa(p,E)||Ud(p,E)||E>1.23&&Math.abs(p-Rs(E))<.49||Math.abs(p-1.43)<1.1&&E>-2.4&&E<-.5||Vb.some(C=>(C.x-p)**2+(C.z-E)**2<.25**2))continue;let S=qt(.34,.98),M=En(p,E);s.position.set(p,M,E),s.rotation.set(0,qt(0,Xn),0),s.scale.setScalar(S),s.updateMatrix(),a.setMatrixAt(u++,s.matrix),a.setColorAt(u-1,pn("#ffffff").multiplyScalar(qt(.66,1.27)));let w=Math.floor(Cs()*3);Cs()>.76&&h[w]<80&&(s.position.set(p+.006,M+.317*S,E-.062*S),s.scale.set(S*1.82,S*.67,S*1.82),s.updateMatrix(),l[w].setMatrixAt(h[w]++,s.matrix))}a.count=u,a.receiveShadow=!0,Ke.add(a,...l),l.forEach((d,f)=>{d.count=h[f]}),Ts.push(()=>l.forEach(d=>{d.visible=je[3]<.54}))}function $b(){let i=new Set([...jd,...Mo].map(({object:e})=>e)),t=new Map;Ke.updateMatrixWorld(!0),Ke.traverse(e=>{if(!e.isMesh||e.isInstancedMesh||e.material.isShaderMaterial||i.has(e))return;let n=[e.geometry.id,e.material.id,e.castShadow,e.receiveShadow].join("/");t.has(n)||t.set(n,[]),t.get(n).push(e)});for(let e of t.values()){if(e.length<3)continue;let[n]=e,s=new Wi(n.geometry,n.material,e.length);e.forEach((r,o)=>{s.setMatrixAt(o,r.matrixWorld),r.removeFromParent()}),s.castShadow=n.castShadow,s.receiveShadow=n.receiveShadow,Ke.add(s)}}function d0(i){let t=new Map;Ke.updateMatrixWorld(!0);for(let{object:r}of i){let o=[r.geometry.id,r.material.id,r.castShadow,r.receiveShadow].join("/");t.has(o)||t.set(o,{sample:r,matrices:[]}),t.get(o).matrices.push(r.matrixWorld.clone()),r.removeFromParent()}let e=[...t.values()].map(({sample:r,matrices:o})=>{let a=new Wi(r.geometry,r.material,o.length);return a.castShadow=r.castShadow,a.receiveShadow=r.receiveShadow,a.frustumCulled=!1,a.instanceMatrix.setUsage(mi),Ke.add(a),{mesh:a,matrices:o}}),n=new xe,s=new xe;return(r,o)=>{n.makeScale(o,o,o);for(let{mesh:a,matrices:c}of e)a.visible=r,r&&(c.forEach((l,h)=>a.setMatrixAt(h,s.multiplyMatrices(l,n))),a.instanceMatrix.needsUpdate=!0)}}var jb=`
  attribute float particleSize;
  attribute float fade;
  attribute float turn;
  uniform float pixelScale;
  varying float alpha;
  varying float spin;
  void main() {
    vec4 eye = modelViewMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * eye;
    gl_PointSize = clamp(particleSize * pixelScale / -eye.z, 1., 92.);
    alpha = fade;
    spin = turn;
  }`,Qb=`
  uniform vec3 particleTint;
  uniform float soft;
  uniform float winter;
  varying float alpha;
  varying float spin;
  void main() {
    vec2 p = gl_PointCoord * 2. - 1.;
    vec2 u = vec2(cos(spin), sin(spin));
    p = vec2(dot(p, u), dot(p, vec2(-u.y, u.x)));
    float petal = length(p * vec2(1., 1.65 - .58 * winter - .58 * soft));
    float depth = 1. - smoothstep(.54 - .48 * soft, .97, petal);
    gl_FragColor = vec4(particleTint, depth * alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,x0=[];function Zd(i,t,e,n){let s=Array.from({length:i},()=>({phase:Cs(),rotation:qt(0,Xn),x:qt(-1,1),z:qt(-1,1),width:qt(.65,1.28),speed:qt(.75,1.3)})),r=new ve,o={position:new Ne(new Float32Array(i*3),3).setUsage(mi),particleSize:new Ne(new Float32Array(i),1).setUsage(mi),fade:new Ne(new Float32Array(i),1).setUsage(mi),turn:new Ne(new Float32Array(i),1).setUsage(mi)};Object.entries(o).forEach(([h,u])=>r.setAttribute(h,u));let a=new hn({uniforms:{particleTint:{value:t},pixelScale:{value:1},soft:{value:e},winter:$d},vertexShader:jb,fragmentShader:Qb,transparent:!0,depthWrite:!1}),c=new Yo(r,a);c.frustumCulled=!1,c.renderOrder=3,ii.add(c),x0.push(a.uniforms.pixelScale);let l={x:0,y:0,z:0,size:0,alpha:0,spin:0};return h=>{s.forEach((u,d)=>{n(l,u,h),o.position.setXYZ(d,l.x,l.y,l.z),o.particleSize.setX(d,l.size),o.fade.setX(d,l.alpha),o.turn.setX(d,l.spin)}),Object.values(o).forEach(u=>{u.needsUpdate=!0})}}function tM(i){let t=pn("#faabc6");mr(t,$e.map(u=>u.air));let e=Zd(132,t,0,(u,d,f)=>{let m=je[1],_=mn(11.5,8.1,je[2]),g=(d.phase+f*d.speed/_)%1;u.x=d.x*6.9+(g-.5)*mn(2.1,.76,je[3])+Math.sin(f*.82+d.rotation)*.18,u.z=d.z*5.1+Math.cos(f*.58+d.rotation)*.3,u.y=mn(4.5-g*8.3,.68+Math.sin(f*.87+d.rotation)*.56+d.phase*1.28,m),u.size=d.width*(.071-m*.023+je[2]*.031+je[3]*.014),u.alpha=Math.sin(g*Math.PI)*mn(.74,.15+.65*Math.sin(f*1.35+d.rotation)**2,m),u.spin=d.rotation+f*.62}),n=Zd(36,pn("#ecffff"),.76,(u,d,f)=>{let m=(d.phase+f*d.speed*.47*(1-.69*je[3]))%1;u.x=Rs(bo)+.24+d.x*(.14+m*.55),u.z=bo+.68+d.z*(.08+m*.23),u.y=-3.22-m*1.33+d.z*.14,u.alpha=Math.sin(m*Math.PI)*.46*(1-.82*je[3]),u.size=(.065+m*.26)*d.width,u.spin=d.rotation}),s=Zd(31,pn("#f4f7f3"),.88,(u,d,f)=>{let m=(d.phase+f*d.speed*.19)%1;u.x=i.x+m*.86+d.x*(.036+m*.24),u.y=i.y+m*1.38,u.z=i.z+d.z*(.045+m*.15),u.size=(.13+m*.4)*d.width,u.alpha=Math.sin(m*Math.PI)*.3,u.spin=d.rotation}),r=new Dn(1,2),o=["#eff5ed","#f5f9ee","#edeee9"].map(pn),a=[[-8.4,-1.82,-1.7,1.03],[-7.7,1,-5.15,.62],[5.4,.94,-6.75,.95],[7.85,-2.55,-.8,1.18],[-1.55,-5.38,.35,.82],[2.93,-5.04,-1.25,.58]],c=[[-.77,-.13,0,.7,.23,.42],[-.26,-.015,0,.71,.38,.58],[.26,.105,-.08,.67,.49,.56],[.78,-.14,-.05,.64,.24,.44],[0,-.23,.13,1.14,.17,.49]],l=new Wi(r,new oa,a.length*c.length);l.instanceMatrix.setUsage(mi),l.frustumCulled=!1,ii.add(l);let h=a.map(([u,d,f,m],_)=>({parts:c.map(([p,E,S,M,w,C],v)=>{let R=_*c.length+v;return l.setColorAt(R,o[v%3]),{index:R,dx:p*m,dy:E*m,z:f+S*m,matrix:new xe().makeScale(M*m,w*m,C*m)}}),x:u,y:d}));return u=>{e(u),n(u),s(u),h.forEach(({parts:d,x:f,y:m},_)=>{let g=f+Math.sin(u*.09+_*1.8)*.42,p=m+Math.sin(u*.16+_*1.8)*.09;for(let E of d)l.setMatrixAt(E.index,E.matrix.setPosition(g+E.dx,p+E.dy,E.z))}),l.instanceMatrix.needsUpdate=!0}}function eM(){let t=Array.from({length:162},()=>({x:qt(-7,7),z:qt(-5,6),speed:qt(4.8,8.2),phase:qt(0,11.4),size:qt(.12,.29)})),e=new ve,n=new Ne(new Float32Array(972),3).setUsage(mi);e.setAttribute("position",n);let s=new qo(e,new fs({color:"#d6eff9",transparent:!0,opacity:.54,depthWrite:!1}));return s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,ii.add(s),(r,o)=>{s.visible=r==="rain",s.visible&&(t.forEach(({x:a,z:c,speed:l,phase:h,size:u},d)=>{let f=6.2-(h+o*l)%11.4,m=f*-.18;n.setXYZ(d*2,a+m,f,c+m*.26),n.setXYZ(d*2+1,a+m-u*.22,f+u,c+m*.26-u*.054)}),n.needsUpdate=!0)}}var nM=[["#fbf8e6","#b7d7d3"],["#f8f9dc","#a2cbd9"],["#fff1d9","#dfb399"],["#f0f5fe","#b4cce3"]];function iM(i,t,e,n,s){let r=(o,a,c)=>{let l=i.createLinearGradient(0,0,t,e*.8);l.addColorStop(0,o),l.addColorStop(1,a),i.globalAlpha=c,i.fillStyle=l,i.fillRect(0,0,t,e)};if(r(...nM[n],1),s.cloud>0&&r("#e0e9ec","#88a6bb",s.cloud),s.twilight>0&&r("#f3d2b5","#8394ae",s.twilight),s.night>0){r("#11253b","#36556f",s.night),i.globalAlpha=s.night*(1-s.cloud*.75),i.fillStyle="#e5f1fa";for(let a=1;a<87;a++){let c=a*137.31%121/121*t,l=a*82.127%109/109*e*.79,h=(a%5===0?1.55:.87)*t/1250;i.beginPath(),i.arc(c,l,h,0,Xn),i.fill()}let o=Math.min(t,e)*.048;i.fillStyle="#f5ebcf",i.shadowColor="#c4e4f790",i.shadowBlur=o*.85,i.beginPath(),i.arc(t*.86,e*.17,o,0,Xn),i.fill(),i.shadowBlur=0}i.globalAlpha=1}function sM(){let i=new nh({canvas:xi,antialias:!0,alpha:!0,powerPreference:"high-performance"});i.setClearColor(16777215,0),i.outputColorSpace=Tn,i.toneMapping=dl,i.toneMappingExposure=1.1,i.shadowMap.enabled=!0,i.shadowMap.type=da,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let t=new gs("#fff1db",2.4);t.position.set(-5.5,10.3,5.9),t.castShadow=!0;let e="floating-island-render-economy",n=!1;try{n=localStorage.getItem(e)==="true"}catch{}t.shadow.mapSize.setScalar(n?1024:2048),Object.assign(t.shadow.camera,{left:-7.7,right:7.7,top:7.7,bottom:-7.7,near:.5,far:26}),t.shadow.bias=-33e-5,t.shadow.normalBias=.035,t.shadow.radius=3,ii.add(t);let s=new Zs("#e9f5ed","#82796c",2.02);ii.add(s);let r=new gs("#d4ecfe",.38);r.position.set(4.5,3,-6),ii.add(r);let o=pn($e[0].sun),a=pn($e[0].fill),c=pn($e[0].sky),l=pn("#ffd9a7"),h=pn("#aec8ff"),u=pn("#accffe"),d=pn("#263c56"),f=pn("#b3cad9");mr(o,$e.map(V=>V.sun)),mr(a,$e.map(V=>V.fill)),mr(c,$e.map(V=>V.sky)),ii.fog=new Hs($e[0].sky,.014);let m=$e[0].light,_=kb();Gb();let g=Xb(),p=Zb();Jb(),$b();let E=tM(p.chimney),S=eM(),M=d0(jd),w=d0(Mo.filter(({surface:V})=>!V)),C=Mo.filter(({surface:V})=>V);Ts.push(()=>{m=$e.reduce((nt,ot,ut)=>nt+ot.light*je[ut],0);let V=je[3];M(V<.985,Math.max(.015,1-As(V,0,1))),w(V>.06,.2+.8*V),C.forEach(({object:nt})=>{nt.visible=V>.37}),i.shadowMap.needsUpdate=!0}),Ts.forEach(V=>V());let v=new sn(34,1,.12,95),R=He(0,-.61,0),x=R.clone(),b=He(10.2,8.6,15.7).normalize(),T=new rh(v,xi);T.target.copy(x),T.enableDamping=!ws.matches,T.dampingFactor=.092,T.enablePan=!1,T.rotateSpeed=.7,T.zoomSpeed=.8,T.minDistance=8.2,T.minPolarAngle=.3,T.maxPolarAngle=1.58,T.touches.ONE=di.ROTATE,T.touches.TWO=di.DOLLY_PAN;let k=new An,G=new An,q=He(0,0,0),Z=He(0,0,0),K=!1,ht=!1,j=null,ct=0,bt=document.querySelector(".experience");function It(V){ht=V,bt.classList.toggle("pond-view",V)}let vt=null;function Ot(V,nt){let ot=V/nt,ut=V<=800&&ot<1.4,at=V<=650;v.setViewOffset(V,nt,j?at?0:V*.17:ut?0:-V*.096,j?at?nt*.24:0:ot<1.03?-nt*(K?.1:.04):ut?-nt*.02:nt*.012,V,nt),v.updateProjectionMatrix()}function Gt(V=!1){let nt=k.radius,ot=xi.clientWidth,ut=xi.clientHeight,at=ot/ut,gt=ot<=800&&at<1.4,B=(at<1.03?Math.max(19.5,19.5/at):gt?20:Math.max(19.5,24/at))*(ct?1.17:1);k.setFromVector3(b.clone().multiplyScalar(B)),T.maxDistance=Math.max(32,B*1.55),T.minDistance=j?2.4:ht?3.3:K?Math.max(3.3,1.9/at):8.2,i.setPixelRatio(Math.min(devicePixelRatio||1,n?1:1.7)),i.setSize(ot,ut,!1),v.aspect=at,Ot(ot,ut);let Q=i.getPixelRatio()*ut/(2*Math.tan(Ln.degToRad(v.fov/2)));x0.forEach(_t=>{_t.value=Q}),V?v.position.setFromSpherical(k).add(x):(v.position.sub(x).multiplyScalar(B/nt).add(x),vt=null),T.update()}Gt(!0),window.addEventListener("resize",()=>Gt());function Wt(V){if(n!==V){n=V;try{localStorage.setItem(e,String(V))}catch{}t.shadow.mapSize.setScalar(V?1024:2048),t.shadow.map?.dispose(),t.shadow.map=null,i.shadowMap.needsUpdate=!0,Gt()}}function st(V){if(ct===V)return;let nt=!!V!=!!ct;ct=V,nt&&(R.x=V?1.08:0,Gt(),!K&&!ht&&!j&&Jt())}function dt(V,nt){j||(j={target:x.clone(),view:new An().setFromVector3(v.position.clone().sub(x)),following:K}),bt.classList.add("visiting-village"),K=!1,It(!1);let ot=nt==="person",ut=He(V.x,Number.isFinite(V.y)?V.y:En(V.x,V.z),V.z);ut.y+=ot?.43:.3;let at=Ct.playerPosition(),gt=ot?Math.atan2(at.x-V.x,at.z-V.z)+.64:k.theta+.22,Nt=ot?Math.max(3.65,2.45/v.aspect):Math.max(nt==="tea"?5.4:7.8,4.5/v.aspect);St(ut,new An(Nt,ot?1.02:.9,gt))}function Mt(){if(!j)return;let V=j;j=null,bt.classList.remove("visiting-village"),K=V.following,St(V.target,V.view)}let Ct=i0({world:Ke,terrain:_,terrainHeight:En,solidGround:zb,obstacles:Nh,pond:qe,camera:v,canvas:xi,reducedMotion:ws,refreshShadows:()=>{i.shadowMap.needsUpdate=!0},views:{following:()=>K,toggle:ue,overhead:z,capture:Vt,visit:dt,endVisit:Mt,expanded:st,economy:()=>n,setEconomy:Wt,stockPond:g.setStock,pond:ce,exitPond:()=>{ht&&Jt()},voyaging:V=>{T.enabled=!V,vt=null}}});function St(V,nt){if(T.minDistance=j?2.4:ht?3.3:K?Math.max(3.3,1.9/v.aspect):8.2,Ot(xi.clientWidth,xi.clientHeight),ws.matches){vt=null,x.copy(V),T.target.copy(x),v.position.setFromSpherical(nt).add(x),T.update();return}vt={start:performance.now(),fromTarget:x.clone(),toTarget:V.clone(),end:nt.clone(),from:new An().setFromVector3(v.position.clone().sub(x))}}function Jt(){j=null,bt.classList.remove("visiting-village"),K=!1,It(!1),St(R,k)}function ue(){if(K){Jt();return}K=!0,It(!1);let V=Ct.playerPosition().clone();V.y+=.43;let nt=Math.max(7.1,5.15/v.aspect);St(V,new An(nt,1.08,k.theta))}function z(){K=!1,It(!1),St(He(0,-.29,0),new An(k.radius*.93,.38,.08))}function ce(){K=!1,It(!0),St(He(qe.x,qe.y,qe.z),new An(Math.max(5,4.15/v.aspect),.46,.29))}function Vt(){let V=document.createElement("canvas");V.width=xi.width,V.height=xi.height;let nt=V.getContext("2d");return iM(nt,V.width,V.height,Ct.season(),Ct.atmosphere),i.render(ii,v),nt.drawImage(xi,0,0),new Promise((ot,ut)=>{V.toBlob(at=>at?ot(at):ut(new Error("Photo export failed")),"image/png")})}document.querySelector(".camera-reset").addEventListener("click",Jt),document.querySelector(".pond-return").addEventListener("click",Jt),T.addEventListener("start",()=>{vt=null}),xi.addEventListener("keydown",V=>{if(!(Ct.voyage.active()||!["+","=","-","Home"].includes(V.key))){if(V.preventDefault(),V.key==="Home"){Jt();return}vt=null,G.setFromVector3(v.position.clone().sub(x)),(V.key==="+"||V.key==="=")&&(G.radius*=.9),V.key==="-"&&(G.radius*=1.11),G.phi=Dh(G.phi,T.minPolarAngle,T.maxPolarAngle),G.radius=Dh(G.radius,T.minDistance,T.maxDistance),v.position.setFromSpherical(G).add(x),T.update()}});let wt=[...document.querySelectorAll(".season")],Dt=[...document.querySelectorAll(".sky-layer")],se=document.querySelector(".season-copy"),Lt=document.querySelector(".autoplay"),Bt=-1,ne=null,ie=null;function I(V,nt=!1){if(V===Bt)return;Bt=V,Ct.setSeason(V);let ot=$e[V];document.documentElement.style.setProperty("--ink",["#20352f","#263a2b","#48362c","#233950"][V]),document.documentElement.style.setProperty("--soft-ink",["#49615a","#4c634e","#6d5145","#4c6278"][V]),document.documentElement.style.setProperty("--accent",ot.accent),document.documentElement.style.setProperty("--wash",ot.wash),document.querySelector('meta[name="theme-color"]').content=ot.sky,wt.forEach((Nt,B)=>{Nt.setAttribute("aria-pressed",String(B===V))}),Dt.forEach((Nt,B)=>{Nt.classList.toggle("visible",B===V)});let ut=document.createElement("div");ut.className="intro-copy";let at=document.createElement("h1"),gt=document.createElement("p");at.textContent=ot.title,gt.textContent=ot.caption,ut.append(at,gt),se.replaceChildren(ut),nt||ws.matches?(je.forEach((Nt,B)=>{je[B]=+(B===V)}),Ts.forEach(Nt=>Nt()),ie=null):ie={start:performance.now(),from:[...je],to:V}}function y(){clearInterval(ne),ne=setInterval(()=>{!document.hidden&&!Ct.voyage.active()&&I((Bt+1)%$e.length)},6500)}wt.forEach((V,nt)=>{V.addEventListener("click",()=>{I(nt),ne!==null&&y()})}),Lt.addEventListener("click",()=>{let V=ne===null;V?y():(clearInterval(ne),ne=null),Lt.setAttribute("aria-pressed",String(V)),Lt.title=V?"\u6682\u505C\u8F6E\u64AD":"\u81EA\u52A8\u8F6E\u64AD\u56DB\u5B63"}),ws.addEventListener("change",()=>{T.enableDamping=!ws.matches}),I(Ct.season(),!0);function P(){let{night:V,twilight:nt,cloud:ot}=Ct.atmosphere;t.color.copy(o).lerp(l,nt*.76).lerp(h,V),t.intensity=m*mn(1,.18,V)*(1-ot*.58)*(1-nt*.25),s.color.copy(a).lerp(u,V*.88+ot*.12*(1-V)),s.intensity=mn(2.02,.72,V)*(1-ot*.13),r.intensity=mn(.38,.72,V),ii.fog.color.copy(c).lerp(f,ot*.76).lerp(d,V),ii.fog.density=.014+ot*.007,g0.value=(1-V*.76)*(1-ot*.31),p.windows.emissiveIntensity=.24+je[3]*.62+je[2]*.15+V*1.12}let W=performance.now(),$=0;function tt(V){if($=requestAnimationFrame(tt),n&&V-W<1e3/30-.75)return;let nt=Dh((V-W)/1e3,0,.085);if(W=V,!Ct.voyage.frame(i,nt)){if(ws.matches||(yo.value+=nt),ie){let ot=As(V-ie.start,0,1120);ie.from.forEach((ut,at)=>{je[at]=mn(ut,+(at===ie.to),ot)}),Ts.forEach(ut=>ut()),ot>=1&&(ie=null)}if(Ct.update(nt,V,yo.value),vt){let ot=As(V-vt.start,0,650),ut=vt.end.theta-vt.from.theta;x.copy(vt.fromTarget).lerp(vt.toTarget,ot),T.target.copy(x),G.set(mn(vt.from.radius,vt.end.radius,ot),mn(vt.from.phi,vt.end.phi,ot),vt.from.theta+Math.atan2(Math.sin(ut),Math.cos(ut))*ot),v.position.setFromSpherical(G).add(x),ot>=1&&(vt=null)}else K&&(Z.copy(Ct.playerPosition()),Z.y+=.43,q.copy(Z).sub(x).multiplyScalar(ws.matches?1:1-Math.exp(-nt*8)),x.add(q),T.target.copy(x),v.position.add(q));T.update(nt),Ct.labels(V),E(yo.value),g.update(yo.value,je[3]),S(Ct.atmosphere.weather,yo.value),P(),i.render(ii,v)}}$=requestAnimationFrame(tt),document.addEventListener("visibilitychange",()=>{cancelAnimationFrame($),document.hidden||(W=performance.now(),$=requestAnimationFrame(tt))})}try{sM()}catch(i){console.error(i);let t=document.querySelector(".error");t.textContent="\u6D4F\u89C8\u5668\u65E0\u6CD5\u542F\u52A8 3D \u573A\u666F\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\u3002",t.hidden=!1}})();
