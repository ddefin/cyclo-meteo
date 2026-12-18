var Iu=0,nl=1,Pu=2;var Gr=1,Qu=2,Is=3,Rn=0,Ut=1,$t=2,Fi=0,Ps=1,il=2,sl=3,rl=4,Nu=5;var ki=100,Ou=101,Uu=102,Fu=103,ku=104,zu=200,Gu=201,Hu=202,Vu=203,al=204,ol=205,Ku=206,Wu=207,Yu=208,qu=209,Ju=210,Xu=211,ju=212,Zu=213,$u=214,Na=0,Oa=1,Ua=2,As=3,Fa=4,ka=5,za=6,Ga=7,cl=0,eA=1,tA=2,In=0,ll=1,hl=2,ul=3,Hr=4,Al=5,dl=6,fl=7,kc="attached",nA="detached",pl=300,zi=301,Qs=302,uo=303,Ao=304,ui=1e3,dn=1001,ds=1002,wt=1003,fo=1004;var Gi=1005;var St=1006,Ns=1007;var gn=1008;var en=1009,gl=1010,ml=1011,Os=1012,po=1013,_n=1014,hn=1015,vn=1016,go=1017,mo=1018,Hi=1020,wl=35902,Ml=35899,Dl=1021,El=1022,mn=1023,Wn=1026,ti=1027,wo=1028,Mo=1029,gi=1030,Do=1031;var Eo=1033,Vr=33776,Kr=33777,Wr=33778,Yr=33779,xo=35840,bo=35841,_o=35842,vo=35843,Co=36196,yo=37492,So=37496,Bo=37488,To=37489,qr=37490,Lo=37491,Ro=37808,Io=37809,Po=37810,Qo=37811,No=37812,Oo=37813,Uo=37814,Fo=37815,ko=37816,zo=37817,Go=37818,Ho=37819,Vo=37820,Ko=37821,Wo=36492,Yo=36494,qo=36495,Jo=36283,Xo=36284,Jr=36285,jo=36286;var Ci=2300,yi=2301,Pa=2302,zc=2303,Gc=2400,Hc=2401,Vc=2402,iA=2500;var xl=0,Xr=1,Us=2,sA=3200;var Zo=0,rA=1,ni="",pt="srgb",qt="srgb-linear",ar="linear",Ze="srgb";var Qa=7680;var aA=519,oA=512,cA=513,lA=514,bl=515,hA=516,uA=517,_l=518,vl=519,Cl=35044;var yl="300 es",fn=2e3,fs=2001;function gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function md(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function AA(){let i=ps("canvas");return i.style.display="block",i}var Fh={},gs=null;function or(...i){let e="THREE."+i.shift();gs?gs("log",e,...i):console.log(e,...i)}function dA(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ye(...i){i=dA(i);let e="THREE."+i.shift();if(gs)gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=dA(i);let e="THREE."+i.shift();if(gs)gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vi(...i){let e=i.join(" ");e in Fh||(Fh[e]=!0,ye(...i))}function fA(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pA={[Na]:Na,[Ua]:za,[Fa]:Fa,[As]:ka,[Oa]:Oa,[za]:Ua,[Ga]:Ga,[ka]:As},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kh=1234567,nr=Math.PI/180,Si=180/Math.PI;function Cn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Sl(i,e){return(i%e+e)%e}function wd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Md(i,e,t){return i!==e?(t-i)/(e-i):0}function ir(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return ir(i,e,1-Math.exp(-t*n))}function Ed(i,e=1){return e-Math.abs(Sl(i,e*2)-e)}function xd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _d(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vd(i,e){return i+Math.random()*(e-i)}function Cd(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(kh=i);let e=kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(i){return i*nr}function Bd(i){return i*Si}function Td(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ld(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),A=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*A,o*l);break;case"YZY":i.set(c*A,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*A,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $o(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tl(i,e){if(e.constructor===Float32Array)return i;let t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ll(i,e){if(e.constructor===Float32Array)return i;let t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vt={DEG2RAD:nr,RAD2DEG:Si,generateUUID:Cn,clamp:He,euclideanModulo:Sl,mapLinear:wd,inverseLerp:Md,lerp:ir,damp:Dd,pingpong:Ed,smoothstep:xd,smootherstep:bd,randInt:_d,randFloat:vd,randFloatSpread:Cd,seededRandom:yd,degToRad:Sd,radToDeg:Bd,isPowerOfTwo:Td,ceilPowerOfTwo:Ld,floorPowerOfTwo:Bl,setQuaternionFromProperEuler:Rd,normalize:Ll,denormalize:Tl},Ol=class Ol{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;var ge=Ol,an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],A=r[a+0],d=r[a+1],g=r[a+2],E=r[a+3];if(u!==E||c!==A||l!==d||h!==g){let p=c*A+l*d+h*g+u*E;p<0&&(A=-A,d=-d,g=-g,E=-E,p=-p);let f=1-o;if(p<.9995){let D=Math.acos(p),b=Math.sin(D);f=Math.sin(f*D)/b,o=Math.sin(o*D)/b,c=c*f+A*o,l=l*f+d*o,h=h*f+g*o,u=u*f+E*o}else{c=c*f+A*o,l=l*f+d*o,h=h*f+g*o,u=u*f+E*o;let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],A=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*A,e[t+1]=c*g+h*A+l*u-o*d,e[t+2]=l*g+h*d+o*A-c*u,e[t+3]=h*g-o*u-c*A-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),A=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=A*h*u+l*d*g,this._y=l*d*u-A*h*g,this._z=l*h*g+A*d*u,this._w=l*h*u-A*d*g;break;case"YXZ":this._x=A*h*u+l*d*g,this._y=l*d*u-A*h*g,this._z=l*h*g-A*d*u,this._w=l*h*u+A*d*g;break;case"ZXY":this._x=A*h*u-l*d*g,this._y=l*d*u+A*h*g,this._z=l*h*g+A*d*u,this._w=l*h*u-A*d*g;break;case"ZYX":this._x=A*h*u-l*d*g,this._y=l*d*u+A*h*g,this._z=l*h*g-A*d*u,this._w=l*h*u+A*d*g;break;case"YZX":this._x=A*h*u+l*d*g,this._y=l*d*u+A*h*g,this._z=l*h*g-A*d*u,this._w=l*h*u-A*d*g;break;case"XZY":this._x=A*h*u-l*d*g,this._y=l*d*u-A*h*g,this._z=l*h*g+A*d*u,this._w=l*h*u+A*d*g;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],A=n+o+u;if(A>0){let d=.5/Math.sqrt(A+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ul=class Ul{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ul.prototype.isVector3=!0;var R=Ul,Ac=new R,zh=new an,Fl=class Fl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],A=n[2],d=n[5],g=n[8],E=s[0],p=s[3],f=s[6],D=s[1],b=s[4],w=s[7],v=s[2],C=s[5],m=s[8];return r[0]=a*E+o*D+c*v,r[3]=a*p+o*b+c*C,r[6]=a*f+o*w+c*m,r[1]=l*E+h*D+u*v,r[4]=l*p+h*b+u*C,r[7]=l*f+h*w+u*m,r[2]=A*E+d*D+g*v,r[5]=A*p+d*b+g*C,r[8]=A*f+d*w+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,A=o*c-h*r,d=l*r-a*c,g=t*u+n*A+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return e[0]=u*E,e[1]=(s*l-h*n)*E,e[2]=(o*n-s*a)*E,e[3]=A*E,e[4]=(h*t-s*c)*E,e[5]=(s*r-o*t)*E,e[6]=d*E,e[7]=(n*c-l*t)*E,e[8]=(a*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fl.prototype.isMatrix3=!0;var Oe=Fl,dc=new Oe,Gh=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let i={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qt]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:Ze,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}var Ge=Id();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wi,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wi===void 0&&(Wi=ps("canvas")),Wi.width=e.width,Wi.height=e.height;let s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pd=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var Qd=0,pc=new R,Bt=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=dn,s=dn,r=St,a=gn,o=mn,c=en,l=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Cn(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case ds:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case ds:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=pl;Bt.DEFAULT_ANISOTROPY=1;var kl=class kl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],A=c[1],d=c[5],g=c[9],E=c[2],p=c[6],f=c[10];if(Math.abs(h-A)<.01&&Math.abs(u-E)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+A)<.1&&Math.abs(u+E)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,w=(d+1)/2,v=(f+1)/2,C=(h+A)/4,m=(u+E)/4,_=(g+p)/4;return b>w&&b>v?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=m/n):w>v?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=C/s,r=_/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=m/r,s=_/r),this.set(n,s,r,t),this}let D=Math.sqrt((p-g)*(p-g)+(u-E)*(u-E)+(A-h)*(A-h));return Math.abs(D)<.001&&(D=1),this.x=(p-g)/D,this.y=(u-E)/D,this.z=(A-h)/D,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;var tt=kl,Va=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ho=class ho{constructor(e,t,n,s,r,a,o,c,l,h,u,A,d,g,E,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,A,d,g,E,p)}set(e,t,n,s,r,a,o,c,l,h,u,A,d,g,E,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=A,f[3]=d,f[7]=g,f[11]=E,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ho().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let A=a*h,d=a*u,g=o*h,E=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=A-E*l,t[9]=-o*c,t[2]=E-A*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let A=c*h,d=c*u,g=l*h,E=l*u;t[0]=A+E*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=E+A*o,t[10]=a*c}else if(e.order==="ZXY"){let A=c*h,d=c*u,g=l*h,E=l*u;t[0]=A-E*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=E-A*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let A=a*h,d=a*u,g=o*h,E=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=A*l+E,t[1]=c*u,t[5]=E*l+A,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let A=a*c,d=a*l,g=o*c,E=o*l;t[0]=c*h,t[4]=E-A*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=A-E*u}else if(e.order==="XZY"){let A=a*c,d=a*l,g=o*c,E=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=A*u+E,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=E*u+A}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Od)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),sa.crossVectors(nn,ri),s[0]=ri.x,s[4]=sa.x,s[8]=nn.x,s[1]=ri.y,s[5]=sa.y,s[9]=nn.y,s[2]=ri.z,s[6]=sa.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],A=n[9],d=n[13],g=n[2],E=n[6],p=n[10],f=n[14],D=n[3],b=n[7],w=n[11],v=n[15],C=s[0],m=s[4],_=s[8],Q=s[12],B=s[1],I=s[5],O=s[9],W=s[13],T=s[2],q=s[6],X=s[10],Y=s[14],ae=s[3],J=s[7],ee=s[11],ne=s[15];return r[0]=a*C+o*B+c*T+l*ae,r[4]=a*m+o*I+c*q+l*J,r[8]=a*_+o*O+c*X+l*ee,r[12]=a*Q+o*W+c*Y+l*ne,r[1]=h*C+u*B+A*T+d*ae,r[5]=h*m+u*I+A*q+d*J,r[9]=h*_+u*O+A*X+d*ee,r[13]=h*Q+u*W+A*Y+d*ne,r[2]=g*C+E*B+p*T+f*ae,r[6]=g*m+E*I+p*q+f*J,r[10]=g*_+E*O+p*X+f*ee,r[14]=g*Q+E*W+p*Y+f*ne,r[3]=D*C+b*B+w*T+v*ae,r[7]=D*m+b*I+w*q+v*J,r[11]=D*_+b*O+w*X+v*ee,r[15]=D*Q+b*W+w*Y+v*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],A=e[10],d=e[14],g=e[3],E=e[7],p=e[11],f=e[15],D=c*d-l*A,b=o*d-l*u,w=o*A-c*u,v=a*d-l*h,C=a*A-c*h,m=a*u-o*h;return t*(E*D-p*b+f*w)-n*(g*D-p*v+f*C)+s*(g*b-E*v+f*m)-r*(g*w-E*C+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],A=e[10],d=e[11],g=e[12],E=e[13],p=e[14],f=e[15],D=t*o-n*a,b=t*c-s*a,w=t*l-r*a,v=n*c-s*o,C=n*l-r*o,m=s*l-r*c,_=h*E-u*g,Q=h*p-A*g,B=h*f-d*g,I=u*p-A*E,O=u*f-d*E,W=A*f-d*p,T=D*W-b*O+w*I+v*B-C*Q+m*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/T;return e[0]=(o*W-c*O+l*I)*q,e[1]=(s*O-n*W-r*I)*q,e[2]=(E*m-p*C+f*v)*q,e[3]=(A*C-u*m-d*v)*q,e[4]=(c*B-a*W-l*Q)*q,e[5]=(t*W-s*B+r*Q)*q,e[6]=(p*w-g*m-f*b)*q,e[7]=(h*m-A*w+d*b)*q,e[8]=(a*O-o*B+l*_)*q,e[9]=(n*B-t*O-r*_)*q,e[10]=(g*C-E*w+f*D)*q,e[11]=(u*w-h*C-d*D)*q,e[12]=(o*Q-a*I-c*_)*q,e[13]=(t*I-n*Q+s*_)*q,e[14]=(E*b-g*v-p*D)*q,e[15]=(h*v-u*b+A*D)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,A=r*l,d=r*h,g=r*u,E=a*h,p=a*u,f=o*u,D=c*l,b=c*h,w=c*u,v=n.x,C=n.y,m=n.z;return s[0]=(1-(E+f))*v,s[1]=(d+w)*v,s[2]=(g-b)*v,s[3]=0,s[4]=(d-w)*C,s[5]=(1-(A+f))*C,s[6]=(p+D)*C,s[7]=0,s[8]=(g+b)*m,s[9]=(p-D)*m,s[10]=(1-(A+E))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),c=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let l=1/a,h=1/o,u=1/c;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,t.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=fn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),A=(t+e)/(t-e),d=(n+s)/(n-s),g,E;if(c)g=r/(a-r),E=a*r/(a-r);else if(o===fn)g=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===fs)g=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=A,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=E,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),A=-(t+e)/(t-e),d=-(n+s)/(n-s),g,E;if(c)g=1/(a-r),E=a/(a-r);else if(o===fn)g=-2/(a-r),E=-(a+r)/(a-r);else if(o===fs)g=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=A,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=E,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ho.prototype.isMatrix4=!0;var Ue=ho,Yi=new R,Dn=new Ue,Nd=new R(0,0,0),Od=new R(1,1,1),ri=new R,sa=new R,nn=new R,Vh=new Ue,Kh=new an,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],A=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(A,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(A,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(A,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ud=0,Wh=new R,qi=new an,Un=new Ue,ra=new R,Hs=new R,Fd=new R,kd=new an,Yh=new R(1,0,0),qh=new R(0,1,0),Jh=new R(0,0,1),Xh={type:"added"},zd={type:"removed"},Ji={type:"childadded",child:null},gc={type:"childremoved",child:null},ht=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Yn,n=new an,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Oe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Hs,ra,this.up):Un.lookAt(ra,Hs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Un),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zd),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),A=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),A.length>0&&(n.skeletons=A),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ht.DEFAULT_UP=new R(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let E of e.hand.values()){let p=t.getJointPose(E,n),f=this._getHandJoint(l,E);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],A=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&A>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&A<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},aa={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ge.workingColorSpace){if(e=Sl(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mc(a,r,e+1/3),this.g=mc(a,r,e),this.b=mc(a,r,e-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=gA[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Ge.workingToColorSpace(Ht.copy(this),e),Math.round(He(Ht.r*255,0,255))*65536+Math.round(He(Ht.g*255,0,255))*256+Math.round(He(Ht.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ge.workingColorSpace){return Ge.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=pt){Ge.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(aa);let n=ir(ai.h,aa.h,t),s=ir(ai.s,aa.s,t),r=ir(ai.l,aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ee;Ee.NAMES=gA;var hr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ur=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new R,Fn=new R,wc=new R,kn=new R,Xi=new R,ji=new R,jh=new R,Mc=new R,Dc=new R,Ec=new R,xc=new tt,bc=new tt,_c=new tt,Vn=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),Fn.subVectors(n,t),wc.subVectors(e,t);let a=En.dot(En),o=En.dot(Fn),c=En.dot(wc),l=Fn.dot(Fn),h=Fn.dot(wc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let A=1/u,d=(l*c-o*h)*A,g=(a*h-o*c)*A;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(a,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return xc.setScalar(0),bc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),Fn.subVectors(e,t),En.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),En.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xi.subVectors(s,n),ji.subVectors(r,n),Mc.subVectors(e,n);let c=Xi.dot(Mc),l=ji.dot(Mc);if(c<=0&&l<=0)return t.copy(n);Dc.subVectors(e,s);let h=Xi.dot(Dc),u=ji.dot(Dc);if(h>=0&&u<=h)return t.copy(s);let A=c*u-h*l;if(A<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Xi,a);Ec.subVectors(e,r);let d=Xi.dot(Ec),g=ji.dot(Ec);if(g>=0&&d<=g)return t.copy(r);let E=d*l-c*g;if(E<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ji,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return jh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(jh,o);let f=1/(p+E+A);return a=E*f,o=A*f,t.copy(n).addScaledVector(Xi,a).addScaledVector(ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),ca.subVectors(this.max,Vs),Zi.subVectors(e.a,Vs),$i.subVectors(e.b,Vs),es.subVectors(e.c,Vs),oi.subVectors($i,Zi),ci.subVectors(es,$i),Ei.subVectors(Zi,es);let t=[0,-oi.z,oi.y,0,-ci.z,ci.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,ci.z,0,-ci.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-ci.y,ci.x,0,-Ei.y,Ei.x,0];return!vc(t,Zi,$i,es,ca)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,Zi,$i,es,ca))?!1:(la.crossVectors(oi,ci),t=[la.x,la.y,la.z],vc(t,Zi,$i,es,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new R,new R,new R,new R,new R,new R,new R,new R],xn=new R,oa=new cn,Zi=new R,$i=new R,es=new R,oi=new R,ci=new R,Ei=new R,Vs=new R,ca=new R,la=new R,xi=new R;function vc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);let o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bt=new R,ha=new ge,Hd=0,_t=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?$o(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ll(e,this.array)}};var Ar=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vd=new cn,Ks=new R,Cc=new R,jt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Cc)),this.expandByPoint(Ks.copy(e.center).sub(Cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kd=0,An=new Ue,yc=new ht,ts=new R,sn=new cn,Ws=new cn,Pt=new R,Mt=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?dr:Ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(sn.min,Ws.min),sn.expandByPoint(Pt),Pt.addVectors(sn.max,Ws.max),sn.expandByPoint(Pt)):(sn.expandByPoint(Ws.min),sn.expandByPoint(Ws.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pt.fromBufferAttribute(o,l),c&&(ts.fromBufferAttribute(e,l),Pt.add(ts)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)o[Q]=new R,c[Q]=new R;let h=new R,u=new R,A=new R,d=new ge,g=new ge,E=new ge,p=new R,f=new R;function D(Q,B,I){l[Q]=l[B]=l[I]=1,h.fromBufferAttribute(n,Q),u.fromBufferAttribute(n,B),A.fromBufferAttribute(n,I),d.fromBufferAttribute(r,Q),g.fromBufferAttribute(r,B),E.fromBufferAttribute(r,I),u.sub(h),A.sub(h),g.sub(d),E.sub(d);let O=1/(g.x*E.y-E.x*g.y);isFinite(O)&&(p.copy(u).multiplyScalar(E.y).addScaledVector(A,-g.y).multiplyScalar(O),f.copy(A).multiplyScalar(g.x).addScaledVector(u,-E.x).multiplyScalar(O),o[Q].add(p),o[B].add(p),o[I].add(p),c[Q].add(f),c[B].add(f),c[I].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let Q=0,B=b.length;Q<B;++Q){let I=b[Q],O=I.start,W=I.count;for(let T=O,q=O+W;T<q;T+=3)D(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let w=new R,v=new R,C=new R,m=new R;function _(Q){C.fromBufferAttribute(s,Q),m.copy(C);let B=o[Q];w.copy(B),w.sub(C.multiplyScalar(C.dot(B))).normalize(),v.crossVectors(m,B);let O=v.dot(c[Q])<0?-1:1;a.setXYZW(Q,w.x,w.y,w.z,O)}for(let Q=0,B=n.count;Q<B;++Q)l[Q]&&_(Q);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let A=0,d=n.count;A<d;A++)n.setXYZ(A,0,0,0);let s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let A=0,d=e.count;A<d;A+=3){let g=e.getX(A+0),E=e.getX(A+1),p=e.getX(A+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,E),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let A=0,d=t.count;A<d;A+=3)s.fromBufferAttribute(t,A+0),r.fromBufferAttribute(t,A+1),a.fromBufferAttribute(t,A+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(A+0,h.x,h.y,h.z),n.setXYZ(A+1,h.x,h.y,h.z),n.setXYZ(A+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,A=new l.constructor(c.length*h),d=0,g=0;for(let E=0,p=c.length;E<p;E++){o.isInterleavedBufferAttribute?d=c[E]*o.data.stride+o.offset:d=c[E]*h;for(let f=0;f<h;f++)A[g++]=l[d++]}return new _t(A,h,u)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let A=l[h],d=e(A,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,A=l.length;u<A;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let A=0,d=u.length;A<d;A++)h.push(u[A].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yt=new R,Ai=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$o(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ll(e,this.data.array)}},Sc=new R,Wd=new R,Yd=new Oe,bn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sc.subVectors(n,t).cross(Wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yd.getNormalMatrix(e),s=this.coplanarPoint(Sc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qd=0,Jt=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=Ps,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ol,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ti=class extends Jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ns,Ys=new R,is=new R,ss=new R,rs=new ge,qs=new ge,mA=new Ue,ua=new R,Js=new R,Aa=new R,$h=new ge,Bc=new ge,eu=new ge,Ms=class extends ht{constructor(e=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bi(t,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new Ai(n,3,0,!1)),ns.setAttribute("uv",new Ai(n,2,3,!1))}this.geometry=ns,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),mA.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;da(ua.set(-.5,-.5,0),ss,a,is,s,r),da(Js.set(.5,-.5,0),ss,a,is,s,r),da(Aa.set(.5,.5,0),ss,a,is,s,r),$h.set(0,0),Bc.set(1,0),eu.set(1,1);let o=e.ray.intersectTriangle(ua,Js,Aa,!1,Ys);if(o===null&&(da(Js.set(-.5,.5,0),ss,a,is,s,r),Bc.set(0,1),o=e.ray.intersectTriangle(ua,Aa,Js,!1,Ys),o===null))return;let c=e.ray.origin.distanceTo(Ys);c<e.near||c>e.far||t.push({distance:c,point:Ys.clone(),uv:Vn.getInterpolation(Ys,ua,Js,Aa,$h,Bc,eu,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function da(i,e,t,n,s,r){rs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(qs.x=r*rs.x-s*rs.y,qs.y=s*rs.x+r*rs.y):qs.copy(rs),i.copy(e),i.x+=qs.x,i.y+=qs.y,i.applyMatrix4(mA)}var Gn=new R,Tc=new R,fa=new R,pa=new R,Li=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tc.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=pa.dot(this.direction),c=-pa.dot(fa),l=pa.lengthSq(),h=Math.abs(1-a*a),u,A,d,g;if(h>0)if(u=a*c-o,A=a*o-c,g=r*h,u>=0)if(A>=-g)if(A<=g){let E=1/h;u*=E,A*=E,d=u*(u+a*A+2*o)+A*(a*u+A+2*c)+l}else A=r,u=Math.max(0,-(a*A+o)),d=-u*u+A*(A+2*c)+l;else A=-r,u=Math.max(0,-(a*A+o)),d=-u*u+A*(A+2*c)+l;else A<=-g?(u=Math.max(0,-(-a*r+o)),A=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+A*(A+2*c)+l):A<=g?(u=0,A=Math.min(Math.max(-r,-c),r),d=A*(A+2*c)+l):(u=Math.max(0,-(a*r+o)),A=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+A*(A+2*c)+l);else A=a>0?-r:r,u=Math.max(0,-(a*A+o)),d=-u*u+A*(A+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(fa,A),d}intersectSphere(e,t){if(e.radius<0)return null;Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,A=this.origin;return l>=0?(n=(e.min.x-A.x)*l,s=(e.max.x-A.x)*l):(n=(e.max.x-A.x)*l,s=(e.min.x-A.x)*l),h>=0?(r=(e.min.y-A.y)*h,a=(e.max.y-A.y)*h):(r=(e.max.y-A.y)*h,a=(e.min.y-A.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-A.z)*u,c=(e.max.z-A.z)*u):(o=(e.max.z-A.z)*u,c=(e.min.z-A.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,A=e.y-a.y,d=e.z-a.z,g=t.x-a.x,E=t.y-a.y,p=t.z-a.z,f=n.x-a.x,D=n.y-a.y,b=n.z-a.z,w=Math.abs(c),v=Math.abs(l),C=Math.abs(h),m,_,Q,B,I,O,W,T,q,X,Y,ae;if(w>=v&&w>=C?(Q=c,O=u,q=g,ae=f,c>=0?(m=l,_=h,B=A,I=d,W=E,T=p,X=D,Y=b):(m=h,_=l,B=d,I=A,W=p,T=E,X=b,Y=D)):v>=C?(Q=l,O=A,q=E,ae=D,l>=0?(m=h,_=c,B=d,I=u,W=p,T=g,X=b,Y=f):(m=c,_=h,B=u,I=d,W=g,T=p,X=f,Y=b)):(Q=h,O=d,q=p,ae=b,h>=0?(m=c,_=l,B=u,I=A,W=g,T=E,X=f,Y=D):(m=l,_=c,B=A,I=u,W=E,T=g,X=D,Y=f)),Q===0)return null;let J=m/Q,ee=_/Q,ne=1/Q,be=B-J*O,Ie=I-ee*O,j=W-J*q,de=T-ee*q,Me=X-J*ae,Be=Y-ee*ae,fe=Me*de-Be*j,Ne=be*Be-Ie*Me,At=j*Ie-de*be;if(s){if(fe<0||Ne<0||At<0)return null}else if((fe<0||Ne<0||At<0)&&(fe>0||Ne>0||At>0))return null;let Te=fe+Ne+At;if(Te===0)return null;let Ke=ne*(fe*O+Ne*q+At*ae);return(Te>0?Ke<0:Ke>0)?null:this.at(Ke/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends Jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tu=new Ue,bi=new Li,ga=new jt,nu=new R,ma=new R,wa=new R,Ma=new R,Lc=new R,Da=new R,iu=new R,Ea=new R,Dt=class extends ht{constructor(e=new Mt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Lc.fromBufferAttribute(u,e),a?Da.addScaledVector(Lc,h):Da.addScaledVector(Lc.sub(t),h))}t.add(Da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(ga.containsPoint(bi.origin)===!1&&(bi.intersectSphere(ga,nu)===null||bi.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(tu.copy(r).invert(),bi.copy(e.ray).applyMatrix4(tu),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,A=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,E=A.length;g<E;g++){let p=A[g],f=a[p.materialIndex],D=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=D,v=b;w<v;w+=3){let C=o.getX(w),m=o.getX(w+1),_=o.getX(w+2);s=xa(this,f,e,n,l,h,u,C,m,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),E=Math.min(o.count,d.start+d.count);for(let p=g,f=E;p<f;p+=3){let D=o.getX(p),b=o.getX(p+1),w=o.getX(p+2);s=xa(this,a,e,n,l,h,u,D,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,E=A.length;g<E;g++){let p=A[g],f=a[p.materialIndex],D=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let w=D,v=b;w<v;w+=3){let C=w,m=w+1,_=w+2;s=xa(this,f,e,n,l,h,u,C,m,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),E=Math.min(c.count,d.start+d.count);for(let p=g,f=E;p<f;p+=3){let D=p,b=p+1,w=p+2;s=xa(this,a,e,n,l,h,u,D,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Jd(i,e,t,n,s,r,a,o){let c;if(e.side===Ut?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Rn,o),c===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ea);return l<t.near||l>t.far?null:{distance:l,point:Ea.clone(),object:i}}function xa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ma),i.getVertexPosition(c,wa),i.getVertexPosition(l,Ma);let h=Jd(i,e,t,n,ma,wa,Ma,iu);if(h){let u=new R;Vn.getBarycoord(iu,ma,wa,Ma,u),s&&(h.uv=Vn.getInterpolatedAttribute(s,o,c,l,u,new ge)),r&&(h.uv1=Vn.getInterpolatedAttribute(r,o,c,l,u,new ge)),a&&(h.normal=Vn.getInterpolatedAttribute(a,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let A={a:o,b:c,c:l,normal:new R,materialIndex:0};Vn.getNormal(ma,wa,Ma,A.normal),h.face=A,h.barycoord=u}return h}var Xs=new tt,su=new tt,ru=new tt,Xd=new tt,au=new Ue,ba=new R,Rc=new jt,ou=new Ue,Ic=new Li,fr=class extends Dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kc,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ba),this.boundingBox.expandByPoint(ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ba),this.boundingSphere.expandByPoint(ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rc.copy(this.boundingSphere),Rc.applyMatrix4(s),e.ray.intersectsSphere(Rc)!==!1&&(ou.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(ou),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nA?this.bindMatrixInverse.copy(this.bindMatrix).invert():ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;su.fromBufferAttribute(s.attributes.skinIndex,e),ru.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xs.copy(t),t.set(0,0,0,0)):(Xs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ru.getComponent(r);if(a!==0){let o=su.getComponent(r);au.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xd.copy(Xs).applyMatrix4(au),a)}}return t.isVector4&&(t.w=Xs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ds=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Es=class extends Bt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=wt,h=wt,u,A){super(null,a,o,c,l,h,s,r,u,A),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cu=new Ue,jd=new Ue,pr=class i{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jd;cu.multiplyMatrices(o,t[r]),cu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Es(t,e,e,mn,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ye("Skeleton: No bone found with UUID:",r),a=new Ds),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},qn=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},as=new Ue,lu=new Ue,_a=[],hu=new cn,Zd=new Ue,js=new Dt,Zs=new jt,Ri=class extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),hu.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Zs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),lu.multiplyMatrices(n,as),js.matrixWorld=lu,js.raycast(e,_a);for(let a=0,o=_a.length;a<o;a++){let c=_a[a];c.instanceId=r,c.object=this,t.push(c)}_a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,wo,hn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_i=new jt,$d=new ge(.5,.5),va=new R,di=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],A=r[6],d=r[7],g=r[8],E=r[9],p=r[10],f=r[11],D=r[12],b=r[13],w=r[14],v=r[15];if(s[0].setComponents(l-a,d-h,f-g,v-D).normalize(),s[1].setComponents(l+a,d+h,f+g,v+D).normalize(),s[2].setComponents(l+o,d+u,f+E,v+b).normalize(),s[3].setComponents(l-o,d-u,f-E,v-b).normalize(),n)s[4].setComponents(c,A,p,w).normalize(),s[5].setComponents(l-c,d-A,f-p,v-w).normalize();else if(s[4].setComponents(l-c,d-A,f-p,v-w).normalize(),t===fn)s[5].setComponents(l+c,d+A,f+p,v+w).normalize();else if(t===fs)s[5].setComponents(c,A,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);let t=$d.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new Ue,Wa=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new di),n[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fi=class extends Jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new R,qa=new R,Au=new Ue,$s=new Li,Ca=new jt,Pc=new R,du=new R,Ii=class extends ht{constructor(e=new Mt,t=new fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(qa);e.setAttribute("lineDistance",new ot(n,1))}else ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Au.copy(s).invert(),$s.copy(e.ray).applyMatrix4(Au);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,A=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let E=d,p=g-1;E<p;E+=l){let f=h.getX(E),D=h.getX(E+1),b=ya(this,e,$s,c,f,D,E);b&&t.push(b)}if(this.isLineLoop){let E=h.getX(g-1),p=h.getX(d),f=ya(this,e,$s,c,E,p,g-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),g=Math.min(A.count,a.start+a.count);for(let E=d,p=g-1;E<p;E+=l){let f=ya(this,e,$s,c,E,E+1,E);f&&t.push(f)}if(this.isLineLoop){let E=ya(this,e,$s,c,g-1,d,g-1);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ya(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),qa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ya,qa,Pc,du)>n)return;Pc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pc);if(!(l<e.near||l>e.far))return{distance:l,point:du.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var fu=new R,pu=new R,Pi=class extends Ii{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)fu.fromBufferAttribute(t,s),pu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fu.distanceTo(pu);e.setAttribute("lineDistance",new ot(n,1))}else ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},gr=class extends Ii{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xs=class extends Jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gu=new Ue,Kc=new Li,Sa=new jt,Ba=new R,mr=class extends ht{constructor(e=new Mt,t=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;gu.copy(s).invert(),Kc.copy(e.ray).applyMatrix4(gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let A=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=A,E=d;g<E;g++){let p=l.getX(g);Ba.fromBufferAttribute(u,p),mu(Ba,p,c,s,e,t,this)}}else{let A=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=A,E=d;g<E;g++)Ba.fromBufferAttribute(u,g),mu(Ba,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(i,e,t,n,s,r,a){let o=Kc.distanceSqToPoint(i);if(o<t){let c=new R;Kc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wr=class extends Bt{constructor(e=[],t=zi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends Bt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends Bt{constructor(e,t,n=_n,s,r,a,o=wt,c=wt,l,h=Wn,u=1){if(h!==Wn&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let A={width:e,height:t,depth:u};super(A,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mr=class extends Jn{constructor(e,t=_n,n=zi,s,r,a=wt,o=wt,c,l=Wn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dr=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_s=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],A=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(E,p,f,D,b,w,v,C,m,_,Q){let B=w/m,I=v/_,O=w/2,W=v/2,T=C/2,q=m+1,X=_+1,Y=0,ae=0,J=new R;for(let ee=0;ee<X;ee++){let ne=ee*I-W;for(let be=0;be<q;be++){let Ie=be*B-O;J[E]=Ie*D,J[p]=ne*b,J[f]=T,l.push(J.x,J.y,J.z),J[E]=0,J[p]=0,J[f]=C>0?1:-1,h.push(J.x,J.y,J.z),u.push(be/m),u.push(1-ee/_),Y+=1}}for(let ee=0;ee<_;ee++)for(let ne=0;ne<m;ne++){let be=A+ne+q*ee,Ie=A+ne+q*(ee+1),j=A+(ne+1)+q*(ee+1),de=A+(ne+1)+q*ee;c.push(be,Ie,de),c.push(Ie,j,de),ae+=6}o.addGroup(d,ae,Q),d+=ae,A+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Er=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],A=[],d=[],g=0,E=[],p=n/2,f=0;D(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(A,3)),this.setAttribute("uv",new ot(d,2));function D(){let w=new R,v=new R,C=0,m=(t-e)/n;for(let _=0;_<=r;_++){let Q=[],B=_/r,I=B*(t-e)+e;for(let O=0;O<=s;O++){let W=O/s,T=W*c+o,q=Math.sin(T),X=Math.cos(T);v.x=I*q,v.y=-B*n+p,v.z=I*X,u.push(v.x,v.y,v.z),w.set(q,m,X).normalize(),A.push(w.x,w.y,w.z),d.push(W,1-B),Q.push(g++)}E.push(Q)}for(let _=0;_<s;_++)for(let Q=0;Q<r;Q++){let B=E[Q][_],I=E[Q+1][_],O=E[Q+1][_+1],W=E[Q][_+1];(e>0||Q!==0)&&(h.push(B,I,W),C+=3),(t>0||Q!==r-1)&&(h.push(I,O,W),C+=3)}l.addGroup(f,C,0),f+=C}function b(w){let v=g,C=new ge,m=new R,_=0,Q=w===!0?e:t,B=w===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*B,0),A.push(0,B,0),d.push(.5,.5),g++;let I=g;for(let O=0;O<=s;O++){let T=O/s*c+o,q=Math.cos(T),X=Math.sin(T);m.x=Q*X,m.y=p*B,m.z=Q*q,u.push(m.x,m.y,m.z),A.push(0,B,0),C.x=q*.5+.5,C.y=X*.5*B+.5,d.push(C.x,C.y),g++}for(let O=0;O<s;O++){let W=v+O,T=I+O;w===!0?h.push(T,T+1,W):h.push(T+1,T,W),_+=3}l.addGroup(f,_,w===!0?1:2),f+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],A=n[s+1]-h,d=(a-h)/A;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ge:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,c=new Ue;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),A=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),A<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(He(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vs=class extends ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),A=c-this.aX,d=l-this.aY;c=A*h-d*u+this.aX,l=A*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends vs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let A=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;A*=h,d*=h,s(a,o,A,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var wu=new R,Mu=new R,Qc=new Rl,Nc=new Rl,Oc=new Rl,Cs=class extends ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),l=Mu);let u=s[o%r],A=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),E=Math.pow(u.distanceToSquared(A),d),p=Math.pow(A.distanceToSquared(h),d);E<1e-4&&(E=1),g<1e-4&&(g=E),p<1e-4&&(p=E),Qc.initNonuniformCatmullRom(l.x,u.x,A.x,h.x,g,E,p),Nc.initNonuniformCatmullRom(l.y,u.y,A.y,h.y,g,E,p),Oc.initNonuniformCatmullRom(l.z,u.z,A.z,h.z,g,E,p)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(l.x,u.x,A.x,h.x,this.tension),Nc.initCatmullRom(l.y,u.y,A.y,h.y,this.tension),Oc.initCatmullRom(l.z,u.z,A.z,h.z,this.tension));return n.set(Qc.calc(c),Nc.calc(c),Oc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Du(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function ef(i,e){let t=1-i;return t*t*e}function tf(i,e){return 2*(1-i)*i*e}function nf(i,e){return i*i*e}function sr(i,e,t,n){return ef(i,e)+tf(i,t)+nf(i,n)}function sf(i,e){let t=1-i;return t*t*t*e}function rf(i,e){let t=1-i;return 3*t*t*i*e}function af(i,e){return 3*(1-i)*i*i*e}function of(i,e){return i*i*i*e}function rr(i,e,t,n,s){return sf(i,e)+rf(i,t)+af(i,n)+of(i,s)}var xr=class extends ln{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(e,s.x,r.x,a.x,o.x),rr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends ln{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(e,s.x,r.x,a.x,o.x),rr(e,s.y,r.y,a.y,o.y),rr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},br=class extends ln{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends ln{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends ln{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(e,s.x,r.x,a.x),sr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends ln{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(e,s.x,r.x,a.x),sr(e,s.y,r.y,a.y),sr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Du(o,c.x,l.x,h.x,u.x),Du(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Wc=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Cs,CubicBezierCurve:xr,CubicBezierCurve3:Xa,EllipseCurve:vs,LineCurve:br,LineCurve3:ja,QuadraticBezierCurve:_r,QuadraticBezierCurve3:vr,SplineCurve:Cr}),Za=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yr=class extends Za{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new br(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _r(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xr(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new vs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ys=class extends yr{constructor(e){super(e),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new yr().fromJSON(s))}return this}};function cf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wA(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=df(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let A=t;A<s;A+=t){let d=i[A],g=i[A+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Sr(r,a,t,o,c,l,0),a}function wA(i,e,t,n,s){let r;if(s===_f(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Eu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Eu(a/n|0,i[a],i[a+1],r);return r&&Ss(r,r.next)&&(Tr(r),r=r.next),r}function Qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ss(t,t.next)||gt(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&wf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?hf(i,n,s,r):lf(i)){e.push(c.i,i.i,l.i),Tr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=uf(Qi(i),e),Sr(i,e,t,n,s,r,2)):a===2&&Af(i,e,t,n,s,r):Sr(Qi(i),e,t,n,s,r,1);break}}}function lf(i){let e=i.prev,t=i,n=i.next;if(gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),A=Math.max(s,r,a),d=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=A&&g.y>=u&&g.y<=d&&er(s,o,r,c,a,l,g.x,g.y)&&gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(gt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,A=a.y,d=Math.min(o,c,l),g=Math.min(h,u,A),E=Math.max(o,c,l),p=Math.max(h,u,A),f=Yc(d,g,e,t,n),D=Yc(E,p,e,t,n),b=i.prevZ,w=i.nextZ;for(;b&&b.z>=f&&w&&w.z<=D;){if(b.x>=d&&b.x<=E&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&er(o,h,c,u,l,A,b.x,b.y)&&gt(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=d&&w.x<=E&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&er(o,h,c,u,l,A,w.x,w.y)&&gt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=f;){if(b.x>=d&&b.x<=E&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&er(o,h,c,u,l,A,b.x,b.y)&&gt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=D;){if(w.x>=d&&w.x<=E&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&er(o,h,c,u,l,A,w.x,w.y)&&gt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function uf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ss(n,s)&&DA(n,t,t.next,s)&&Br(n,s)&&Br(s,n)&&(e.push(n.i,t.i,s.i),Tr(t),Tr(t.next),t=i=s),t=t.next}while(t!==i);return Qi(t)}function Af(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ef(a,o)){let c=EA(a,o);a=Qi(a,a.next),c=Qi(c,c.next),Sr(a,e,t,n,s,r,0),Sr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function df(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=wA(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Df(l))}s.sort(ff);for(let r=0;r<s.length;r++)t=pf(s[r],t);return t}function ff(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function pf(i,e){let t=gf(i,e);if(!t)return e;let n=EA(t,i);return Qi(n,n.next),Qi(t,t.next)}function gf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ss(i,t))return t;do{if(Ss(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&MA(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Br(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&mf(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function mf(i,e){return gt(i.prev,i,e.prev)<0&&gt(e.next,i,i.next)<0}function wf(i,e,t,n){let s=i;do s.z===0&&(s.z=Yc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mf(s)}function Mf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Yc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Df(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function MA(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&MA(i,e,t,n,s,r,a,o)}function Ef(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xf(i,e)&&(Br(i,e)&&Br(e,i)&&bf(i,e)&&(gt(i.prev,i,e.prev)||gt(i,e.prev,e))||Ss(i,e)&&gt(i.prev,i,i.next)>0&&gt(e.prev,e,e.next)>0)}function gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ss(i,e){return i.x===e.x&&i.y===e.y}function DA(i,e,t,n){let s=La(gt(i,e,t)),r=La(gt(i,e,n)),a=La(gt(t,n,i)),o=La(gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ta(i,t,e)||r===0&&Ta(i,n,e)||a===0&&Ta(t,i,n)||o===0&&Ta(t,e,n))}function Ta(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function La(i){return i>0?1:i<0?-1:0}function xf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&DA(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return gt(i.prev,i,i.next)<0?gt(i,e,i.next)>=0&&gt(i,i.prev,e)>=0:gt(i,e,i.prev)<0||gt(i,i.next,e)<0}function bf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function EA(i,e){let t=qc(i.i,i.x,i.y),n=qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eu(i,e,t,n){let s=qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _f(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jc=class{static triangulate(e,t,n=2){return cf(e,t,n)}},us=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xu(e),bu(n,e);let a=e.length;t.forEach(xu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,bu(n,t[c]);let o=Jc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function xu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Lr=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,A=t/c,d=[],g=[],E=[],p=[];for(let f=0;f<h;f++){let D=f*A-a;for(let b=0;b<l;b++){let w=b*u-r;g.push(w,-D,0),E.push(0,0,1),p.push(b/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let D=0;D<o;D++){let b=D+l*f,w=D+l*(f+1),v=D+1+l*(f+1),C=D+1+l*f;d.push(b,w,C),d.push(w,v,C)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(E,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rr=class i extends Mt{constructor(e=new ys([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(a,2));function l(h){let u=s.length/3,A=h.extractPoints(t),d=A.shape,g=A.holes;us.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,f=g.length;p<f;p++){let D=g[p];us.isClockWise(D)===!0&&(g[p]=D.reverse())}let E=us.triangulateShape(d,g);for(let p=0,f=g.length;p<f;p++){let D=g[p];d=d.concat(D)}for(let p=0,f=d.length;p<f;p++){let D=d[p];s.push(D.x,D.y,0),r.push(0,0,1),a.push(D.x,D.y)}for(let p=0,f=E.length;p<f;p++){let D=E[p],b=D[0]+u,w=D[1]+u,v=D[2]+u;n.push(b,w,v),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function vf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ni=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new R,A=new R,d=[],g=[],E=[],p=[];for(let f=0;f<=n;f++){let D=[],b=f/n,w=a+b*o,v=e*Math.cos(w),C=Math.sqrt(e*e-v*v),m=0;f===0&&a===0?m=.5/t:f===n&&c===Math.PI&&(m=-.5/t);for(let _=0;_<=t;_++){let Q=_/t,B=s+Q*r;u.x=-C*Math.cos(B),u.y=v,u.z=C*Math.sin(B),g.push(u.x,u.y,u.z),A.copy(u).normalize(),E.push(A.x,A.y,A.z),p.push(Q+m,1-b),D.push(l++)}h.push(D)}for(let f=0;f<n;f++)for(let D=0;D<t;D++){let b=h[f][D+1],w=h[f][D],v=h[f+1][D],C=h[f+1][D+1];(f!==0||a>0)&&d.push(b,w,C),(f!==n-1||c<Math.PI)&&d.push(w,v,C)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(E,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ir=class i extends Mt{constructor(e=new vr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new ge,h=new R,u=[],A=[],d=[],g=[];E(),this.setIndex(g),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(A,3)),this.setAttribute("uv",new ot(d,2));function E(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),D(),f()}function p(b){h=e.getPointAt(b/t,h);let w=a.normals[b],v=a.binormals[b];for(let C=0;C<=s;C++){let m=C/s*Math.PI*2,_=Math.sin(m),Q=-Math.cos(m);c.x=Q*w.x+_*v.x,c.y=Q*w.y+_*v.y,c.z=Q*w.z+_*v.z,c.normalize(),A.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let b=1;b<=t;b++)for(let w=1;w<=s;w++){let v=(s+1)*(b-1)+(w-1),C=(s+1)*b+(w-1),m=(s+1)*b+w,_=(s+1)*(b-1)+w;g.push(v,C,_),g.push(C,m,_)}}function D(){for(let b=0;b<=t;b++)for(let w=0;w<=s;w++)l.x=b/t,l.y=w/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_u(s))s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Vi(i[t]);for(let s in n)e[s]=n[s]}return e}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Il(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var xA={clone:Vi,merge:Kt},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=Cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$a=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oi=class extends Jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xt=class extends Oi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var eo=class extends Jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends Jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Bf(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Tf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Tn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},no=class extends Tn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,o=2*t-n;break;case Vc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hc:a=e,c=2*n-t;break;case Vc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,A=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),E=g*g,p=E*g,f=-A*p+2*A*E-A*g,D=(1+A)*p+(-1.5-2*A)*E+(-.5+A)*g+1,b=(-1-d)*p+(1.5+d)*E+.5*g,w=d*p-d*E;for(let v=0;v!==o;++v)r[v]=f*a[h+v]+D*a[l+v]+b*a[c+v]+w*a[u+v];return r}},io=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let A=0;A!==o;++A)r[A]=a[l+A]*u+a[c+A]*h;return r}},so=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ro=class extends Tn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),E=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*E+a[c+p]*g;return r}let A=o*2,d=e-1;for(let g=0;g!==o;++g){let E=a[l+g],p=a[c+g],f=d*A+g*2,D=u[f],b=u[f+1],w=e*A+g*2,v=h[w],C=h[w+1],m=Rf(n,t,D,v,s);r[g]=bA(m,E,b,C,p)}return r}};function bA(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Lf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bA(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Lf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hi(t,this.TimeBufferType),this.values=hi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hi(e.times,Array),values:hi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),tr(e.settings)&&(n.settings={inTangents:hi(e.settings.inTangents,Array),outTangents:hi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ci:t=this.InterpolantFactoryMethodDiscrete;break;case yi:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break;case zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ci;case this.InterpolantFactoryMethodLinear:return yi;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;tr(this.settings)&&(Cu(this.settings.inTangents,e),Cu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;tr(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&md(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,A=u-n,d=u+n;for(let g=0;g!==n;++g){let E=t[u+g];if(E!==t[A+g]||E!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,A=a*n;for(let d=0;d!==n;++d)t[A+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,tr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zt.prototype.ValueTypeName="";Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=yi;var Xn=class extends Zt{constructor(e,t,n){super(e,t,n)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Ci;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};Pr.prototype.ValueTypeName="color";var jn=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};jn.prototype.ValueTypeName="number";var ao=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},Zn=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Zn.prototype.ValueTypeName="quaternion";Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends Zt{constructor(e,t,n){super(e,t,n)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Ci;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};pi.prototype.ValueTypeName="vector";var Qr=class{constructor(e="",t=-1,n=[],s=iA){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Pf(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Zt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Bf(c);c=vu(c,1,h),l=vu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new jn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],A=s[u];A||(s[u]=A=[]),A.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function If(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return jn;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return Pr;case"quaternion":return Zn;case"bool":case"boolean":return Xn;case"string":return $n}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Pf(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=If(i.type);if(i.times===void 0){let n=[],s=[];Tf(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),tr(i.settings)&&(t.settings={inTangents:hi(i.settings.inTangents,Float32Array),outTangents:hi(i.settings.outTangents,Float32Array)}),t}var Sn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Su(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Su(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Su(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var oo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,A=l.length;u<A;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_A=new oo,Ln=class{constructor(e){this.manager=e!==void 0?e:_A,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hn={},Xc=class extends Error{constructor(e,t){super(e),this.response=t}},Bs=class extends Ln{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Sn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hn[e]!==void 0){Hn[e].push({onLoad:t,onProgress:n,onError:s});return}Hn[e]=[],Hn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Hn[e],u=l.body.getReader(),A=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=A?parseInt(A):0,g=d!==0,E=0,p=new ReadableStream({start(f){D();function D(){u.read().then(({done:b,value:w})=>{if(b)f.close();else{E+=w.byteLength;let v=new ProgressEvent("progress",{lengthComputable:g,loaded:E,total:d});for(let C=0,m=h.length;C<m;C++){let _=h[C];_.onProgress&&_.onProgress(v)}f.enqueue(w),D()}},b=>{f.error(b)})}}});return new Response(p)}else throw new Xc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),A=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(A);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Sn.add(`file:${e}`,l);let h=Hn[e];delete Hn[e];for(let u=0,A=h.length;u<A;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Hn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Hn[e];for(let u=0,A=h.length;u<A;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var os=new WeakMap,co=class extends Ln{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=os.get(a);u===void 0&&(u=[],os.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ps("img");function c(){h(),t&&t(this);let u=os.get(this)||[];for(let A=0;A<u.length;A++){let d=u[A];d.onLoad&&d.onLoad(this)}os.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Sn.remove(`image:${e}`);let A=os.get(this)||[];for(let d=0;d<A.length;d++){let g=A[d];g.onError&&g.onError(u)}os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Nr=class extends Ln{constructor(e){super(e)}load(e,t,n,s){let r=new Bt,a=new co(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ts=class extends ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Uc=new Ue,Bu=new R,Tu=new R,Ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===fs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ra=new R,Ia=new an,yn=new R,Or=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ra,Ia,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ia,yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ra,Ia,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ia,yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new R,Lu=new ge,Ru=new ge,yt=class extends Or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Si*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Si*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Ru),t.subVectors(Ru,Lu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends Ls{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Si*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ur=class extends Ts{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zc=class extends Ls{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0}},Fr=class extends Ts{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ui=class extends Or{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends Ls{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ei=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fc=new WeakMap,zr=class extends Ln{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Fc.has(a)===!0?(s&&s(Fc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Sn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Fc.set(c,l),Sn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Sn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cs=-90,ls=1,Rs=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yt(cs,ls,e,t);s.layers=this.layers,this.add(s);let r=new yt(cs,ls,e,t);r.layers=this.layers,this.add(r);let a=new yt(cs,ls,e,t);a.layers=this.layers,this.add(a);let o=new yt(cs,ls,e,t);o.layers=this.layers,this.add(o);let c=new yt(cs,ls,e,t);c.layers=this.layers,this.add(c);let l=new yt(cs,ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),A=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,A,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pl="\\[\\]\\.:\\/",Qf=new RegExp("["+Pl+"]","g"),Ql="[^"+Pl+"]",Nf="[^"+Pl.replace("\\.","")+"]",Of=/((?:WC+[\/:])*)/.source.replace("WC",Ql),Uf=/(WCOD+)?/.source.replace("WCOD",Nf),Ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),zf=new RegExp("^"+Of+Uf+Ff+kf+"$"),Gf=["material","materials","bones","map"],el=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qf,"")}static parseTrackName(e){let t=zf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=el;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vw=new Float32Array(1);var zl=class zl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};zl.prototype.isMatrix2=!0;var tl=zl;function Nl(i,e,t,n){let s=Hf(n);switch(t){case Dl:return i*e;case wo:return i*e/s.components*s.byteLength;case Mo:return i*e/s.components*s.byteLength;case gi:return i*e*2/s.components*s.byteLength;case Do:return i*e*2/s.components*s.byteLength;case El:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case Eo:return i*e*4/s.components*s.byteLength;case Vr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:case vo:return Math.max(i,16)*Math.max(e,8)/4;case xo:case _o:return Math.max(i,8)*Math.max(e,8)/2;case Co:case yo:case Bo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case qr:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wo:case Yo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hf(i){switch(i){case en:case gl:return{byteLength:1,components:1};case Os:case ml:case vn:return{byteLength:2,components:1};case go:case mo:return{byteLength:2,components:4};case _n:case po:case hn:return{byteLength:4,components:1};case wl:case Ml:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function WA(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,A=i.createBuffer();i.bindBuffer(c,A),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:A,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let A=0;for(let d=1;d<u.length;d++){let g=u[A],E=u[d];E.start<=g.start+g.count+1?g.count=Math.max(g.count,E.start+E.count-g.start):(++A,u[A]=E)}u.length=A+1;for(let d=0,g=u.length;d<g;d++){let E=u[d];i.bufferSubData(l,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Op=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Hp=`uniform sampler2D dfgLUT;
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
}`,Vp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform float backgroundBlurriness;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,fm=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,mm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,xm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Wf,alphahash_pars_fragment:Yf,alphamap_fragment:qf,alphamap_pars_fragment:Jf,alphatest_fragment:Xf,alphatest_pars_fragment:jf,aomap_fragment:Zf,aomap_pars_fragment:$f,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:op,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:lp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:Ap,color_pars_vertex:dp,color_vertex:fp,common:pp,defaultnormal_vertex:gp,displacementmap_pars_vertex:mp,displacementmap_vertex:wp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Dp,colorspace_fragment:Ep,colorspace_pars_fragment:xp,envmap_fragment:bp,envmap_common_pars_fragment:_p,envmap_pars_fragment:vp,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:Op,envmap_vertex:yp,fog_vertex:Sp,fog_pars_vertex:Bp,fog_fragment:Tp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Qp,lights_pars_begin:Np,lights_toon_fragment:Up,lights_toon_pars_fragment:Fp,lights_phong_fragment:kp,lights_phong_pars_fragment:zp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Vp,lights_fragment_maps:Kp,lights_fragment_end:Wp,lightprobes_pars_fragment:Yp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:jp,map_fragment:Zp,map_pars_fragment:$p,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:ag,morphtarget_pars_vertex:og,morphtarget_vertex:cg,normal_fragment_begin:lg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:Ag,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:wg,opaque_fragment:Mg,packing:Dg,premultiplied_alpha_fragment:Eg,project_vertex:xg,dithering_fragment:bg,dithering_pars_fragment:_g,roughnessmap_fragment:vg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:Sg,shadowmap_vertex:Bg,shadowmask_pars_fragment:Tg,skinbase_vertex:Lg,skinning_pars_vertex:Rg,skinning_vertex:Ig,skinnormal_vertex:Pg,specularmap_fragment:Qg,specularmap_pars_fragment:Ng,tonemapping_fragment:Og,tonemapping_pars_fragment:Ug,transmission_fragment:Fg,transmission_pars_fragment:kg,uv_pars_fragment:zg,uv_pars_vertex:Gg,uv_vertex:Hg,worldpos_vertex:Vg,background_vert:Kg,background_frag:Wg,backgroundCube_vert:Yg,backgroundCube_frag:qg,cube_vert:Jg,cube_frag:Xg,depth_vert:jg,depth_frag:Zg,distance_vert:$g,distance_frag:em,equirect_vert:tm,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:am,meshlambert_vert:om,meshlambert_frag:cm,meshmatcap_vert:lm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:Am,meshphong_vert:dm,meshphong_frag:fm,meshphysical_vert:pm,meshphysical_frag:gm,meshtoon_vert:mm,meshtoon_frag:wm,points_vert:Mm,points_frag:Dm,shadow_vert:Em,shadow_frag:xm,sprite_vert:bm,sprite_frag:_m},me={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Qn={basic:{uniforms:Kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Kt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Kt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Kt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Kt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Kt([me.points,me.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Kt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Kt([me.common,me.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Kt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Kt([me.sprite,me.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Kt([me.common,me.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Kt([me.lights,me.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Qn.physical={uniforms:Kt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var ec={r:0,b:0,g:0},vm=new Ue,YA=new Oe;YA.set(-1,0,0,0,1,0,0,0,1);function Cm(i,e,t,n,s,r){let a=new Ee(0),o=s===!0?0:1,c,l,h=null,u=0,A=null;function d(D){let b=D.isScene===!0?D.background:null;if(b&&b.isTexture){let w=D.backgroundBlurriness>0;b=e.get(b,w)}return b}function g(D){let b=!1,w=d(D);w===null?p(a,o):w&&w.isColor&&(p(w,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(D,b){let w=d(b);w&&w.isCubeTexture?(l===void 0&&(l=new Dt(new _s(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Vi(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,C,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(b.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(YA),l.material.toneMapped=Ge.getTransfer(w.colorSpace)!==Ze,(h!==w||u!==w.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,A=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Dt(new Lr(2,2),new pn({name:"BackgroundMaterial",uniforms:Vi(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(w.colorSpace)!==Ze,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||A!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,A=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null))}function p(D,b){D.getRGB(ec,Il(i)),t.buffers.color.setClear(ec.r,ec.g,ec.b,b,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(D,b=1){a.set(D),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,p(a,o)},render:g,addToRenderList:E,dispose:f}}function ym(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=A(null),r=s,a=!1;function o(I,O,W,T,q){let X=!1,Y=u(I,T,W,O);r!==Y&&(r=Y,l(r.object)),X=d(I,T,W,q),X&&g(I,T,W,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,w(I,O,W,T),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,O,W,T){let q=T.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let Y=I.isInstancedMesh===!0?I.id:0,ae=X[Y];ae===void 0&&(ae={},X[Y]=ae);let J=ae[W.id];J===void 0&&(J={},ae[W.id]=J);let ee=J[q];return ee===void 0&&(ee=A(c()),J[q]=ee),ee}function A(I){let O=[],W=[],T=[];for(let q=0;q<t;q++)O[q]=0,W[q]=0,T[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:T,object:I,attributes:{},index:null}}function d(I,O,W,T){let q=r.attributes,X=O.attributes,Y=0,ae=W.getAttributes();for(let J in ae)if(ae[J].location>=0){let ne=q[J],be=X[J];if(be===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(be=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(be=I.instanceColor)),ne===void 0||ne.attribute!==be||be&&ne.data!==be.data)return!0;Y++}return r.attributesNum!==Y||r.index!==T}function g(I,O,W,T){let q={},X=O.attributes,Y=0,ae=W.getAttributes();for(let J in ae)if(ae[J].location>=0){let ne=X[J];ne===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));let be={};be.attribute=ne,ne&&ne.data&&(be.data=ne.data),q[J]=be,Y++}r.attributes=q,r.attributesNum=Y,r.index=T}function E(){let I=r.newAttributes;for(let O=0,W=I.length;O<W;O++)I[O]=0}function p(I){f(I,0)}function f(I,O){let W=r.newAttributes,T=r.enabledAttributes,q=r.attributeDivisors;W[I]=1,T[I]===0&&(i.enableVertexAttribArray(I),T[I]=1),q[I]!==O&&(i.vertexAttribDivisor(I,O),q[I]=O)}function D(){let I=r.newAttributes,O=r.enabledAttributes;for(let W=0,T=O.length;W<T;W++)O[W]!==I[W]&&(i.disableVertexAttribArray(W),O[W]=0)}function b(I,O,W,T,q,X,Y){Y===!0?i.vertexAttribIPointer(I,O,W,q,X):i.vertexAttribPointer(I,O,W,T,q,X)}function w(I,O,W,T){E();let q=T.attributes,X=W.getAttributes(),Y=O.defaultAttributeValues;for(let ae in X){let J=X[ae];if(J.location>=0){let ee=q[ae];if(ee===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let ne=ee.normalized,be=ee.itemSize,Ie=e.get(ee);if(Ie===void 0)continue;let j=Ie.buffer,de=Ie.type,Me=Ie.bytesPerElement,Be=de===i.INT||de===i.UNSIGNED_INT||ee.gpuType===po;if(ee.isInterleavedBufferAttribute){let fe=ee.data,Ne=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,At=ee.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Te=0;Te<J.locationSize;Te++)f(J.location+Te,fe.meshPerAttribute);I.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Te=0;Te<J.locationSize;Te++)p(J.location+Te);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Te=0;Te<J.locationSize;Te++)b(J.location+Te,be/J.locationSize,de,ne,Ne*Me,(At+be/J.locationSize*Te)*Me,Be)}else{if(ee.isInstancedBufferAttribute){for(let fe=0;fe<J.locationSize;fe++)f(J.location+fe,ee.meshPerAttribute);I.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let fe=0;fe<J.locationSize;fe++)p(J.location+fe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let fe=0;fe<J.locationSize;fe++)b(J.location+fe,be/J.locationSize,de,ne,be*Me,be/J.locationSize*fe*Me,Be)}}else if(Y!==void 0){let ne=Y[ae];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(J.location,ne);break;case 3:i.vertexAttrib3fv(J.location,ne);break;case 4:i.vertexAttrib4fv(J.location,ne);break;default:i.vertexAttrib1fv(J.location,ne)}}}}D()}function v(){Q();for(let I in n){let O=n[I];for(let W in O){let T=O[W];for(let q in T){let X=T[q];for(let Y in X)h(X[Y].object),delete X[Y];delete T[q]}}delete n[I]}}function C(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let W in O){let T=O[W];for(let q in T){let X=T[q];for(let Y in X)h(X[Y].object),delete X[Y];delete T[q]}}delete n[I.id]}function m(I){for(let O in n){let W=n[O];for(let T in W){let q=W[T];if(q[I.id]===void 0)continue;let X=q[I.id];for(let Y in X)h(X[Y].object),delete X[Y];delete q[I.id]}}}function _(I){for(let O in n){let W=n[O],T=I.isInstancedMesh===!0?I.id:0,q=W[T];if(q!==void 0){for(let X in q){let Y=q[X];for(let ae in Y)h(Y[ae].object),delete Y[ae];delete q[X]}delete W[T],Object.keys(W).length===0&&delete n[O]}}}function Q(){B(),a=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Q,resetDefaultState:B,dispose:v,releaseStatesOfGeometry:C,releaseStatesOfObject:_,releaseStatesOfProgram:m,initAttributes:E,enableAttribute:p,disableUnusedAttributes:D}}function Sm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let A=0;for(let d=0;d<h;d++)A+=l[d];t.update(A,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==mn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let _=m===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==en&&m!==hn&&!_&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ye("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),A=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:A,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:E,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:D,maxVaryings:b,maxFragmentUniforms:w,maxSamples:v,samples:C}}function Tm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bn,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,A){let d=u.length!==0||A||n!==0||s;return s=A,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,A){t=h(u,A,0)},this.setState=function(u,A,d){let g=u.clippingPlanes,E=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let D=r?0:n,b=D*4,w=f.clippingState||null;c.value=w,w=h(g,A,b,d);for(let v=0;v!==b;++v)w[v]=t[v];f.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=D}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,A,d,g){let E=u!==null?u.length:0,p=null;if(E!==0){if(p=c.value,g!==!0||p===null){let f=d+E*4,D=A.matrixWorldInverse;o.getNormalMatrix(D),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,w=d;b!==E;++b,w+=4)a.copy(u[b]).applyMatrix4(D,o),a.normal.toArray(p,w),p[w+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,p}}var $r=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Fi});r.uniforms.tEquirect.value=t;let a=new Dt(s,r),o=t.minFilter;return t.minFilter===gn&&(t.minFilter=St),new Rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vA=256,Lm=3,Rm=20,qA=256,JA=16,Im=3,Pm=new R,Qm=new Ee,nc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new Dt(new _s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,A=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,E=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(e.background=c.getClearColor(Qm));let p=new Rs(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=A,c.autoClearDepth=d,c.autoClearStencil=g,e.background=E,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=SA(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vA,Bl(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===Qs?this._setSize(e.image.length===0?vA:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=CA(e,!1,!1),n=Math.log2(e)-Lm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=CA(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zi||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=SA()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yA()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=Om());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/JA);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Im)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(qA*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Um());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function CA(i,e,t){return new $r(i,{minFilter:gn,generateMipmaps:e,type:vn,colorSpace:qt,depthBuffer:t})}function ea(i,e,t){return new pn({name:i,uniforms:e,vertexShader:ze.cube_vert,fragmentShader:t,side:Ut,blending:Fi,depthTest:!1,depthWrite:!1})}function Nm(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qA}u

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
	`)}function Om(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:JA}},`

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
	`)}function Um(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rm}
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
	`)}function yA(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function SA(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(A,d=!1){return A==null?null:d?a(A):r(A)}function r(A){if(A&&A.isTexture){let d=A.mapping;if(d===uo||d===Ao)if(e.has(A)){let g=e.get(A).texture;return o(g,A.mapping)}else{let g=A.image;if(g&&g.height>0){let E=new $r(g.height);return E.fromEquirectangularTexture(i,A),e.set(A,E),A.addEventListener("dispose",l),o(E.texture,A.mapping)}else return null}}return A}function a(A){if(A&&A.isTexture&&A.isPMREMTexture!==!0){let d=A.mapping,g=d===uo||d===Ao,E=d===zi||d===Qs;if(g||E){let p=t.get(A),f=p!==void 0?p.texture.pmremVersion:0;if(A.isRenderTargetTexture&&A.pmremVersion!==f)return n===null&&(n=new nc(i)),p=g?n.fromEquirectangular(A,p):n.fromCubemap(A,p),p.texture.pmremVersion=A.pmremVersion,t.set(A,p),p.texture;if(p!==void 0)return p.texture;{let D=A.image;return g&&D&&D.height>0||E&&D&&c(D)?(n===null&&(n=new nc(i)),p=g?n.fromEquirectangular(A):n.fromCubemap(A),p.texture.pmremVersion=A.pmremVersion,t.set(A,p),A.addEventListener("dispose",h),p.texture):null}}}return A}function o(A,d){return d===uo?A.mapping=zi:d===Ao&&(A.mapping=Qs),A}function c(A){let d=0,g=6;for(let E=0;E<g;E++)A[E]!==void 0&&d++;return d===g}function l(A){let d=A.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(A){let d=A.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function km(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function zm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let E=r.get(g);E&&(e.remove(E),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,E){return s[E.id]!==void 0||(E.addEventListener("dispose",o),s[E.id]=new WeakRef(E),a.register(E,E.id,E),t.memory.geometries++),E}function h(g){let E=g.attributes;for(let p in E)e.update(E[p],i.ARRAY_BUFFER)}function u(g){let E=g.index,p=g.attributes.position,f=0;if(p===void 0)return;let D=E!==null?E.array.length:p.array.length/3-1,b=p.count>=65535?dr:Ar,w=new b(Math.ceil(D/3)*6,1),v=w.array;if(E!==null){let m=E.array;f=E.version;for(let _=0,Q=0;_<D;_+=3){let B=m[_+0],I=m[_+1],O=m[_+2];v[Q++]=B,v[Q++]=I,v[Q++]=I,v[Q++]=O,v[Q++]=O,v[Q++]=B}}else{f=p.version;for(let m=0,_=0;m<D;m+=3){let Q=m+0,B=m+1,I=m+2;v[_++]=Q,v[_++]=B,v[_++]=B,v[_++]=I,v[_++]=I,v[_++]=Q}}w.version=f;let C=r.get(g);C&&e.remove(C),r.set(g,w)}function A(g){let E=r.get(g);if(E){let p=g.index;p!==null&&E.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let E=s[g].deref();E!==void 0&&c(E)}}return{get:l,update:h,getWireframeAttribute:A,dispose:d}}function Gm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,A){i.drawElements(n,A,r,u*a),t.update(A,n,1)}function l(u,A,d){d!==0&&(i.drawElementsInstanced(n,A,r,u*a,d),t.update(A,n,d))}function h(u,A,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,r,u,0,d);let E=0;for(let p=0;p<d;p++)E+=A[p];t.update(E,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Hm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,e,t){let n=new WeakMap,s=new tt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,A=n.get(o);if(A===void 0||A.count!==u){let Q=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",Q)};A!==void 0&&A.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],D=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),E===!0&&(b=3);let w=o.attributes.position.count*b,v=1;w>e.maxTextureSize&&(v=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let C=new Float32Array(w*v*4*u),m=new cr(C,w,v,u);m.type=hn,m.needsUpdate=!0;let _=b*4;for(let B=0;B<u;B++){let I=p[B],O=f[B],W=D[B],T=w*v*4*B;for(let q=0;q<I.count;q++){let X=q*_;d===!0&&(s.fromBufferAttribute(I,q),C[T+X+0]=s.x,C[T+X+1]=s.y,C[T+X+2]=s.z,C[T+X+3]=0),g===!0&&(s.fromBufferAttribute(O,q),C[T+X+4]=s.x,C[T+X+5]=s.y,C[T+X+6]=s.z,C[T+X+7]=0),E===!0&&(s.fromBufferAttribute(W,q),C[T+X+8]=s.x,C[T+X+9]=s.y,C[T+X+10]=s.z,C[T+X+11]=W.itemSize===4?s.w:1)}}A={count:u,texture:m,size:new ge(w,v)},n.set(o,A),o.addEventListener("dispose",Q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let E=0;E<l.length;E++)d+=l[E];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",A.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",A.size)}return{update:r}}function Km(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,A=e.get(l,u);if(r.get(A)!==h&&(e.update(A),r.set(A,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return A}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Wm={[ll]:"LINEAR_TONE_MAPPING",[hl]:"REINHARD_TONE_MAPPING",[ul]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[dl]:"AGX_TONE_MAPPING",[fl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function Ym(i,e,t,n,s,r){let a=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Mt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let u=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),A=new Dt(h,u),d=new Ui(-1,1,1,-1,0,1),g=null,E=null,p=!1,f,D=null,b=[],w=!1;this.setSize=function(v,C){a.setSize(v,C),o!==null&&o.setSize(v,C),c!==null&&c.setSize(v,C);for(let m=0;m<b.length;m++){let _=b[m];_.setSize&&_.setSize(v,C)}},this.setEffects=function(v){b=v,w=b.length>0&&b[0].isRenderPass===!0;let C=a.width,m=a.height;b.length>0&&o===null&&(o=new on(C,m,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new on(C,m,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&b.some(Q=>Q.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&l===null&&(l=new Jn(C,m),r===!0&&(l.format=ti,l.type=Hi)),a.dispose(),a.depthTexture=_?l:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let Q=0;Q<b.length;Q++){let B=b[Q];B.setSize&&B.setSize(C,m),_&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(v,C){if(p||v.toneMapping===In&&b.length===0)return!1;if(D=C,C!==null){let m=C.width,_=C.height;(a.width!==m||a.height!==_)&&this.setSize(m,_)}return w===!1&&v.setRenderTarget(a),f=v.toneMapping,v.toneMapping=In,!0},this.hasRenderPass=function(){return w},this.end=function(v,C){v.toneMapping=f,p=!0;let m=a,_=o;for(let Q=0;Q<b.length;Q++){let B=b[Q];B.enabled!==!1&&(B.render(v,_,m,C),B.needsSwap!==!1&&(m=_,_=_===o?c:o))}if(g!==v.outputColorSpace||E!==v.toneMapping){g=v.outputColorSpace,E=v.toneMapping,u.defines={},Ge.getTransfer(g)===Ze&&(u.defines.SRGB_TRANSFER="");let Q=Wm[E];Q&&(u.defines[Q]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,v.setRenderTarget(D),v.render(A,d),D=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var XA=new Bt,jA=new Jn(1,1),ZA=new Mr(1),$A=new cr,ed=new Ka,td=new wr,BA=[],TA=[],LA=new Float32Array(16),RA=new Float32Array(9),IA=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=BA[s];if(r===void 0&&(r=new Float32Array(s),BA[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sc(i,e){let t=TA[e];t===void 0&&(t=new Int32Array(e),TA[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Tt(t,n))return;IA.set(n),i.uniformMatrix2fv(this.addr,!1,IA),Lt(t,n)}}function $m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Tt(t,n))return;RA.set(n),i.uniformMatrix3fv(this.addr,!1,RA),Lt(t,n)}}function e0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Tt(t,n))return;LA.set(n),i.uniformMatrix4fv(this.addr,!1,LA),Lt(t,n)}}function t0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function r0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function rc(i){return i.version===0&&(i.compareFunction=vl,i.needsUpdate=!0),i}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(jA):r=XA,t.setTexture2D(e||r,s)}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function u0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc(ZA):r=td,t.setTextureCube(e||r,s)}function A0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$A,s)}function d0(i){switch(i){case 5126:return qm;case 35664:return Jm;case 35665:return Xm;case 35666:return jm;case 35674:return Zm;case 35675:return $m;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return a0;case 36295:return o0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return A0}}function f0(i,e){i.uniform1fv(this.addr,e)}function p0(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function g0(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function m0(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function w0(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M0(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function D0(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E0(i,e){i.uniform1iv(this.addr,e)}function x0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function _0(i,e){i.uniform4iv(this.addr,e)}function v0(i,e){i.uniform1uiv(this.addr,e)}function C0(i,e){i.uniform2uiv(this.addr,e)}function y0(i,e){i.uniform3uiv(this.addr,e)}function S0(i,e){i.uniform4uiv(this.addr,e)}function B0(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rc(jA):a=XA;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function T0(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ed,r[a])}function L0(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rc(ZA):a=td;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R0(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$A,r[a])}function I0(i){switch(i){case 5126:return f0;case 35664:return p0;case 35665:return g0;case 35666:return m0;case 35674:return w0;case 35675:return M0;case 35676:return D0;case 5124:case 35670:return E0;case 35667:case 35671:return x0;case 35668:case 35672:return b0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return C0;case 36295:return y0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return R0}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I0(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function PA(i,e){i.seq.push(e),i.map[e.id]=e}function P0(i,e,t){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),a=Gl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){PA(t,l===void 0?new Vl(o,i,e):new Kl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Wl(o),PA(t,u)),t=u}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);P0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function QA(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q0=37297,N0=0;function O0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var NA=new Oe;function U0(i){Ge._getMatrix(NA,Ge.workingColorSpace,i);let e=`mat3( ${NA.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function OA(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+O0(i.getShaderSource(e),o)}else return r}function F0(i,e){let t=U0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k0={[ll]:"Linear",[hl]:"Reinhard",[ul]:"Cineon",[Hr]:"ACESFilmic",[dl]:"AgX",[fl]:"Neutral",[Al]:"Custom"};function z0(i,e){let t=k0[e];return t===void 0?(ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new R;function G0(){Ge.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function V0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zr(i){return i!==""}function UA(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function FA(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(W0,Y0)}function Y0(i,e){let t=ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yl(t)}var q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kA(i){return i.replace(q0,J0)}function J0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zA(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var X0={[Gr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function j0(i){return X0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z0={[Qs]:"ENVMAP_MODE_REFRACTION"};function $0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ew={[cl]:"ENVMAP_BLENDING_MULTIPLY",[eA]:"ENVMAP_BLENDING_MIX",[tA]:"ENVMAP_BLENDING_ADD"};function tw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ew[i.combine]||"ENVMAP_BLENDING_NONE"}function nw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=j0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$0(t),u=tw(t),A=H0(t),d=V0(r),g=s.createProgram(),E,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Zr).join(`
`),E.length>0&&(E+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(E=[zA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[zA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?ze.tonemapping_pars_fragment:"",t.toneMapping!==In?z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,F0("linearToOutputTexel",t.outputColorSpace),G0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),a=Yl(a),a=UA(a,t),a=FA(a,t),o=Yl(o),o=UA(o,t),o=FA(o,t),a=kA(a),o=kA(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,E=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,p=["#define varying in",t.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let D=f+E+a,b=f+p+o,w=QA(s,s.VERTEX_SHADER,D),v=QA(s,s.FRAGMENT_SHADER,b);s.attachShader(g,w),s.attachShader(g,v),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(B){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(w)||"",W=s.getShaderInfoLog(v)||"",T=I.trim(),q=O.trim(),X=W.trim(),Y=!0,ae=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,v);else{let J=OA(s,w,"vertex"),ee=OA(s,v,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+T+`
`+J+`
`+ee)}else T!==""?ye("WebGLProgram: Program Info Log:",T):(q===""||X==="")&&(ae=!1);ae&&(B.diagnostics={runnable:Y,programLog:T,vertexShader:{log:q,prefix:E},fragmentShader:{log:X,prefix:p}})}s.deleteShader(w),s.deleteShader(v),m=new Fs(s,g),_=K0(s,g)}let m;this.getUniforms=function(){return m===void 0&&C(this),m};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(g,Q0)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=v,this}var iw=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jl(e),t.set(e,n)),n}},Jl=class{constructor(e){this.id=iw++,this.code=e,this.usedTimes=0}};function sw(i){return i===gi||i===qr||i===Jr}function rw(i,e,t,n,s,r){let a=new lr,o=new ql,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function g(m,_,Q,B,I,O){let W=B.fog,T=I.geometry,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?B.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Y=e.get(m.envMap||q,X),ae=A[m.type],J=n.precision;m.precision!==null&&(J=n.getMaxPrecision(m.precision),J!==m.precision&&ye("WebGLProgram.getParameters:",m.precision,"not supported, using",J,"instead."));let ee=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ne=ee!==void 0?ee.length:0,be=0;T.morphAttributes.position!==void 0&&(be=1),T.morphAttributes.normal!==void 0&&(be=2),T.morphAttributes.color!==void 0&&(be=3);let Ie,j,de,Me;if(ae){let pe=Qn[ae];Ie=pe.vertexShader,j=pe.fragmentShader}else{Ie=m.vertexShader,j=m.fragmentShader;let pe=o.getVertexShaderStage(m),et=o.getFragmentShaderStage(m);o.update(m,pe,et),de=pe.id,Me=et.id}let Be=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ne=I.isInstancedMesh===!0,At=I.isBatchedMesh===!0,Te=!!m.map,Ke=!!m.matcap,Xe=!!Y,ke=Xe&&Y.isPMREMTexture===!0,Et=!!m.aoMap,qe=!!m.lightMap,ct=!!m.bumpMap&&m.wireframe===!1,$e=!!m.normalMap,tn=!!m.displacementMap,dt=!!m.emissiveMap,vt=!!m.metalnessMap,Ct=!!m.roughnessMap,Qt=m.anisotropy>0,P=m.clearcoat>0,Ft=m.diffuseRoughness>0,nt=m.dispersion>0,it=m.retroreflectivity>0,he=m.iridescence>0,st=m.sheen>0,Se=m.transmission>0,Pe=Qt&&!!m.anisotropyMap,y=P&&!!m.clearcoatMap,M=P&&!!m.clearcoatNormalMap,U=P&&!!m.clearcoatRoughnessMap,re=Ft&&!!m.diffuseRoughnessMap,Z=he&&!!m.iridescenceMap,le=he&&!!m.iridescenceThicknessMap,K=st&&!!m.sheenColorMap,N=st&&!!m.sheenRoughnessMap,k=!!m.specularMap,te=!!m.specularColorMap,S=!!m.specularIntensityMap,G=Se&&!!m.transmissionMap,H=Se&&!!m.thicknessMap,ce=!!m.gradientMap,ie=!!m.alphaMap,se=m.alphaTest>0,oe=!!m.alphaHash,Le=!!m.extensions,$=In;m.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&($=i.toneMapping);let De=ke?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Re={shaderID:ae,shaderType:m.type,shaderName:m.name,vertexShader:Ie,fragmentShader:j,defines:m.defines,customVertexShaderID:de,customFragmentShaderID:Me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:J,batching:At,batchingColor:At&&I._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&I.instanceColor!==null,instancingMorph:Ne&&I.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Te,matcap:Ke,envMap:Xe,envMapMode:Xe&&Y.mapping,envMapPMREM:ke,envMapMaxLod:ke?De.length-1:null,envMapSize:ke?De[0].width:null,aoMap:Et,lightMap:qe,bumpMap:ct,normalMap:$e,displacementMap:tn,emissiveMap:dt,normalMapObjectSpace:$e&&m.normalMapType===rA,normalMapTangentSpace:$e&&m.normalMapType===Zo,packedNormalMap:$e&&m.normalMapType===Zo&&sw(m.normalMap.format),metalnessMap:vt,roughnessMap:Ct,anisotropy:Qt,anisotropyMap:Pe,clearcoat:P,clearcoatMap:y,clearcoatNormalMap:M,clearcoatRoughnessMap:U,diffuseRoughness:Ft,diffuseRoughnessMap:re,dispersion:nt,retroreflection:it,iridescence:he,iridescenceMap:Z,iridescenceThicknessMap:le,sheen:st,sheenColorMap:K,sheenRoughnessMap:N,specularMap:k,specularColorMap:te,specularIntensityMap:S,transmission:Se,transmissionMap:G,thicknessMap:H,gradientMap:ce,opaque:m.transparent===!1&&m.blending===Ps&&m.alphaToCoverage===!1,alphaMap:ie,alphaTest:se,alphaHash:oe,combine:m.combine,mapUv:Te&&d(m.map.channel),aoMapUv:Et&&d(m.aoMap.channel),lightMapUv:qe&&d(m.lightMap.channel),bumpMapUv:ct&&d(m.bumpMap.channel),normalMapUv:$e&&d(m.normalMap.channel),displacementMapUv:tn&&d(m.displacementMap.channel),emissiveMapUv:dt&&d(m.emissiveMap.channel),metalnessMapUv:vt&&d(m.metalnessMap.channel),roughnessMapUv:Ct&&d(m.roughnessMap.channel),anisotropyMapUv:Pe&&d(m.anisotropyMap.channel),clearcoatMapUv:y&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:K&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:N&&d(m.sheenRoughnessMap.channel),specularMapUv:k&&d(m.specularMap.channel),specularColorMapUv:te&&d(m.specularColorMap.channel),specularIntensityMapUv:S&&d(m.specularIntensityMap.channel),transmissionMapUv:G&&d(m.transmissionMap.channel),thicknessMapUv:H&&d(m.thicknessMap.channel),alphaMapUv:ie&&d(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&($e||Qt),vertexNormals:!!T.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!T.attributes.uv&&(Te||ie),fog:!!W,useFog:m.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||T.attributes.normal===void 0&&$e===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:be,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:O.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:Te&&m.map.isVideoTexture===!0&&Ge.getTransfer(m.map.colorSpace)===Ze,decodeVideoTextureEmissive:dt&&m.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(m.emissiveMap.colorSpace)===Ze,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===$t,flipSided:m.side===Ut,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Le&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&m.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function E(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let Q in m.defines)_.push(Q),_.push(m.defines[Q]);return m.isRawShaderMaterial===!1&&(p(_,m),f(_,m),_.push(i.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()}function p(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapPMREM),m.push(_.envMapMaxLod),m.push(_.envMapSize),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.diffuseRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.numSunLights),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numSunLightShadows),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbes),m.push(_.numLightProbeGrids),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)}function f(m,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function D(m){let _=A[m.type],Q;if(_){let B=Qn[_];Q=xA.clone(B.uniforms)}else Q=m.uniforms;return Q}function b(m,_){let Q=h.get(_);return Q!==void 0?++Q.usedTimes:(Q=new nw(i,_,m,s),l.push(Q),h.set(_,Q)),Q}function w(m){if(--m.usedTimes===0){let _=l.indexOf(m);l[_]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function v(m){o.remove(m)}function C(){o.dispose()}return{getParameters:g,getProgramCacheKey:E,getUniforms:D,acquireProgram:b,releaseProgram:w,releaseShaderCache:v,programs:l,dispose:C}}function aw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ow(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function GA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function HA(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(A){let d=0;return A.isInstancedMesh&&(d+=2),A.isSkinnedMesh&&(d+=1),d}function o(A,d,g,E,p,f){let D=i[e];return D===void 0?(D={id:A.id,object:A,geometry:d,material:g,materialVariant:a(A),groupOrder:E,renderOrder:A.renderOrder,z:p,group:f},i[e]=D):(D.id=A.id,D.object=A,D.geometry=d,D.material=g,D.materialVariant=a(A),D.groupOrder=E,D.renderOrder=A.renderOrder,D.z=p,D.group=f),e++,D}function c(A,d,g,E,p,f,D){D.reversedDepth===!0&&(p=-p);let b=o(A,d,g,E,p,f);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(A,d,g,E,p,f){let D=o(A,d,g,E,p,f);g.transmission>0?n.unshift(D):g.transparent===!0?s.unshift(D):t.unshift(D)}function h(A,d){t.length>1&&t.sort(A||ow),n.length>1&&n.sort(d||GA),s.length>1&&s.sort(d||GA)}function u(){for(let A=e,d=i.length;A<d;A++){let g=i[A];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function cw(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new HA,i.set(n,[a])):s>=r.length?(a=new HA,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ee};break;case"SpotLight":t={position:new R,direction:new R,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function hw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uw=0;function Aw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dw(i){let e=new lw,t=hw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new Ue,a=new Ue;function o(l){let h=0,u=0,A=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,g=0,E=0,p=0,f=0,D=0,b=0,w=0,v=0,C=0,m=0,_=0,Q=0,B=0;l.sort(Aw);for(let O=0,W=l.length;O<W;O++){let T=l[O],q=T.color,X=T.intensity,Y=T.distance,ae=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===gi?ae=T.shadow.map.texture:ae=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=q.r*X,u+=q.g*X,A+=q.b*X;else if(T.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(T.sh.coefficients[J],X);B++}else if(T.isSunLight){let J=e.get(T);if(J.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ee=T.shadow,ne=t.get(T);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[g]=ne,n.sunShadowMap[g]=ae;let be=ee.getViewportCount();for(let Ie=0;Ie<be;Ie++)n.sunShadowMatrix[E+Ie]=ee.getMatrix(Ie),n.sunShadowCascade[E+Ie]=ee._cascadeData[Ie];E+=be,g++}n.sun[d]=J,d++}else if(T.isDirectionalLight){let J=e.get(T);if(J.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ee=T.shadow,ne=t.get(T);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=ae,n.directionalShadowMatrix[p]=T.shadow.matrix,v++}n.directional[p]=J,p++}else if(T.isSpotLight){let J=e.get(T);J.position.setFromMatrixPosition(T.matrixWorld),J.color.copy(q).multiplyScalar(X),J.distance=Y,J.coneCos=Math.cos(T.angle),J.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),J.decay=T.decay,n.spot[D]=J;let ee=T.shadow;if(T.map&&(n.spotLightMap[_]=T.map,_++,ee.updateMatrices(T),T.castShadow&&Q++),n.spotLightMatrix[D]=ee.matrix,T.castShadow){let ne=t.get(T);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,n.spotShadow[D]=ne,n.spotShadowMap[D]=ae,m++}D++}else if(T.isRectAreaLight){let J=e.get(T);J.color.copy(q).multiplyScalar(X),J.halfWidth.set(T.width*.5,0,0),J.halfHeight.set(0,T.height*.5,0),n.rectArea[b]=J,b++}else if(T.isPointLight){let J=e.get(T);if(J.color.copy(T.color).multiplyScalar(T.intensity),J.distance=T.distance,J.decay=T.decay,T.castShadow){let ee=T.shadow,ne=t.get(T);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,ne.shadowCameraNear=ee.camera.near,ne.shadowCameraFar=ee.camera.far,n.pointShadow[f]=ne,n.pointShadowMap[f]=ae,n.pointShadowMatrix[f]=T.shadow.matrix,C++}n.point[f]=J,f++}else if(T.isHemisphereLight){let J=e.get(T);J.skyColor.copy(T.color).multiplyScalar(X),J.groundColor.copy(T.groundColor).multiplyScalar(X),n.hemi[w]=J,w++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=A;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==f||I.spotLength!==D||I.rectAreaLength!==b||I.hemiLength!==w||I.numSunShadows!==g||I.numDirectionalShadows!==v||I.numPointShadows!==C||I.numSpotShadows!==m||I.numSpotMaps!==_||I.numLightProbes!==B)&&(n.sun.length=d,n.directional.length=p,n.spot.length=D,n.rectArea.length=b,n.point.length=f,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+_-Q,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=B,I.sunLength=d,I.directionalLength=p,I.pointLength=f,I.spotLength=D,I.rectAreaLength=b,I.hemiLength=w,I.numSunShadows=g,I.numDirectionalShadows=v,I.numPointShadows=C,I.numSpotShadows=m,I.numSpotMaps=_,I.numLightProbes=B,n.version=uw++)}function c(l,h){let u=0,A=0,d=0,g=0,E=0,p=0,f=h.matrixWorldInverse;for(let D=0,b=l.length;D<b;D++){let w=l[D];if(w.isSunLight){let v=n.sun[u];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(f),u++}else if(w.isDirectionalLight){let v=n.directional[A];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),A++}else if(w.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),g++}else if(w.isRectAreaLight){let v=n.rectArea[E];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),E++}else if(w.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(f),d++}else if(w.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(f),p++}}}return{setup:o,setupView:c,state:n}}function VA(i){let e=new dw(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,A)=>u.priority-A.priority||u.id-A.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function fw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new VA(i),e.set(s,[o])):r>=a.length?(o=new VA(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gw=`uniform sampler2D shadow_pass;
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
}`,mw=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],ww=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],KA=new Ue,jr=new R,Hl=new R;function Mw(i,e,t){let n=new di,s=new ge,r=new ge,a=new tt,o=new eo,c=new to,l={},h=t.maxTextureSize,u={[Rn]:Ut,[Ut]:Rn,[$t]:$t},A=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:pw,fragmentShader:gw}),d=A.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Dt(g,A),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let f=this.type;this.render=function(C,m,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===Qu&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let Q=i.getRenderTarget(),B=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Fi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=f!==this.type;W&&m.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(q=>q.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,q=C.length;T<q;T++){let X=C[T],Y=X.shadow;if(Y===void 0){ye("WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ae=Y.getFrameExtents();s.multiply(ae),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,Y.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=J,Y.map===null||W===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Is){if(X.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new on(s.x,s.y,{format:gi,type:vn,minFilter:St,magFilter:St,generateMipmaps:!1}),Y.map.texture.name=X.name+".shadowMap",Y.map.depthTexture=new Jn(s.x,s.y,hn),Y.map.depthTexture.name=X.name+".shadowMapDepth",Y.map.depthTexture.format=Wn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=wt,Y.map.depthTexture.magFilter=wt}else X.isPointLight?(Y.map=new $r(s.x),Y.map.depthTexture=new Mr(s.x,_n)):(Y.map=new on(s.x,s.y),Y.map.depthTexture=new Jn(s.x,s.y,_n)),Y.map.depthTexture.name=X.name+".shadowMap",Y.map.depthTexture.format=Wn,this.type===Gr?(Y.map.depthTexture.compareFunction=J?_l:bl,Y.map.depthTexture.minFilter=St,Y.map.depthTexture.magFilter=St):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=wt,Y.map.depthTexture.magFilter=wt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ee=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();X.isPointLight!==!0&&Y.updateMatrices(X,_);let ne=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:_.layers;for(let be=0;be<ee;be++){let Ie=Y.getCamera(be);if(X.isPointLight){let j=Y.camera,de=Y.matrix,Me=X.distance||j.far;Me!==j.far&&(j.far=Me,j.updateProjectionMatrix()),jr.setFromMatrixPosition(X.matrixWorld),j.position.copy(jr),Hl.copy(j.position),Hl.add(mw[be]),j.up.copy(ww[be]),j.lookAt(Hl),j.updateMatrixWorld(),de.makeTranslation(-jr.x,-jr.y,-jr.z),KA.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(KA,j.coordinateSystem,j.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,be),i.clear();else{be===0&&(i.setRenderTarget(Y.map),i.clear());let j=Y.getViewport(be);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(a)}n=Y.getFrustum(be),w(m,_,Ie,X,ne,this.type)}Y.isPointLightShadow!==!0&&this.type===Is&&D(Y,_),Y.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(Q,B,I)};function D(C,m){let _=e.update(E);A.defines.VSM_SAMPLES!==C.blurSamples&&(A.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,A.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new on(s.x,s.y,{format:gi,type:vn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),A.uniforms.shadow_pass.value=C.map.depthTexture,A.uniforms.resolution.value.set(C.map.width,C.map.height),A.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(m,null,_,A,E,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(m,null,_,d,E,null)}function b(C,m,_,Q){let B=null,I=_.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)B=I;else if(B=_.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=B.uuid,W=m.uuid,T=l[O];T===void 0&&(T={},l[O]=T);let q=T[W];q===void 0&&(q=B.clone(),T[W]=q,m.addEventListener("dispose",v)),B=q}if(B.visible=m.visible,B.wireframe=m.wireframe,Q===Is?B.side=m.shadowSide!==null?m.shadowSide:m.side:B.side=m.shadowSide!==null?m.shadowSide:u[m.side],B.alphaMap=m.alphaMap,B.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,B.map=m.map,B.clipShadows=m.clipShadows,B.clippingPlanes=m.clippingPlanes,B.clipIntersection=m.clipIntersection,B.displacementMap=m.displacementMap,B.displacementScale=m.displacementScale,B.displacementBias=m.displacementBias,B.wireframeLinewidth=m.wireframeLinewidth,B.linewidth=m.linewidth,_.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let O=i.properties.get(B);O.light=_}return B}function w(C,m,_,Q,B,I){if(C.visible===!1)return;if(C.layers.test(B)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&I===Is)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,C.matrixWorld);let T=e.update(C),q=C.material;if(Array.isArray(q)){let X=T.groups;for(let Y=0,ae=X.length;Y<ae;Y++){let J=X[Y],ee=q[J.materialIndex];if(ee&&ee.visible){let ne=b(C,ee,Q,I);C.onBeforeShadow(i,C,m,_,T,ne,J),i.renderBufferDirect(_,null,T,ne,C,J),C.onAfterShadow(i,C,m,_,T,ne,J)}}}else if(q.visible){let X=b(C,q,Q,I);C.onBeforeShadow(i,C,m,_,T,X,null),i.renderBufferDirect(_,null,T,X,C,null),C.onAfterShadow(i,C,m,_,T,X,null)}}let W=C.children;for(let T=0,q=W.length;T<q;T++)w(W[T],m,_,Q,B,I)}function v(C){C.target.removeEventListener("dispose",v);for(let _ in l){let Q=l[_],B=C.target.uuid;B in Q&&(Q[B].dispose(),delete Q[B])}}}function Dw(i,e){function t(){let S=!1,G=new tt,H=null,ce=new tt(0,0,0,0);return{setMask:function(ie){H!==ie&&!S&&(i.colorMask(ie,ie,ie,ie),H=ie)},setLocked:function(ie){S=ie},setClear:function(ie,se,oe,Le,$){$===!0&&(ie*=Le,se*=Le,oe*=Le),G.set(ie,se,oe,Le),ce.equals(G)===!1&&(i.clearColor(ie,se,oe,Le),ce.copy(G))},reset:function(){S=!1,H=null,ce.set(-1,0,0,0)}}}function n(){let S=!1,G=!1,H=null,ce=null,ie=null;return{setReversed:function(se){if(G!==se){let oe=e.get("EXT_clip_control");se?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),G=se;let Le=ie;ie=null,this.setClear(Le)}},getReversed:function(){return G},setTest:function(se){se?fe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(se){H!==se&&!S&&(i.depthMask(se),H=se)},setFunc:function(se){if(G&&(se=pA[se]),ce!==se){switch(se){case Na:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=se}},setLocked:function(se){S=se},setClear:function(se){ie!==se&&(ie=se,G&&(se=1-se),i.clearDepth(se))},reset:function(){S=!1,H=null,ce=null,ie=null,G=!1}}}function s(){let S=!1,G=null,H=null,ce=null,ie=null,se=null,oe=null,Le=null,$=null;return{setTest:function(De){S||(De?fe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(De){G!==De&&!S&&(i.stencilMask(De),G=De)},setFunc:function(De,Re,pe){(H!==De||ce!==Re||ie!==pe)&&(i.stencilFunc(De,Re,pe),H=De,ce=Re,ie=pe)},setOp:function(De,Re,pe){(se!==De||oe!==Re||Le!==pe)&&(i.stencilOp(De,Re,pe),se=De,oe=Re,Le=pe)},setLocked:function(De){S=De},setClear:function(De){$!==De&&(i.clearStencil(De),$=De)},reset:function(){S=!1,G=null,H=null,ce=null,ie=null,se=null,oe=null,Le=null,$=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},A={},d=new WeakMap,g=[],E=null,p=!1,f=null,D=null,b=null,w=null,v=null,C=null,m=null,_=new Ee(0,0,0),Q=0,B=!1,I=null,O=null,W=null,T=null,q=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ae=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=ae>=1):J.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=ae>=2);let ee=null,ne={},be=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),j=new tt().fromArray(be),de=new tt().fromArray(Ie);function Me(S,G,H,ce){let ie=new Uint8Array(4),se=i.createTexture();i.bindTexture(S,se),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<H;oe++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(G+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return se}let Be={};Be[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(As),ct(!1),$e(nl),fe(i.CULL_FACE),Et(Fi);function fe(S){h[S]!==!0&&(i.enable(S),h[S]=!0)}function Ne(S){h[S]!==!1&&(i.disable(S),h[S]=!1)}function At(S,G){return A[S]!==G?(i.bindFramebuffer(S,G),A[S]=G,S===i.DRAW_FRAMEBUFFER&&(A[i.FRAMEBUFFER]=G),S===i.FRAMEBUFFER&&(A[i.DRAW_FRAMEBUFFER]=G),!0):!1}function Te(S,G){let H=g,ce=!1;if(S){H=d.get(G),H===void 0&&(H=[],d.set(G,H));let ie=S.textures;if(H.length!==ie.length||H[0]!==i.COLOR_ATTACHMENT0){for(let se=0,oe=ie.length;se<oe;se++)H[se]=i.COLOR_ATTACHMENT0+se;H.length=ie.length,ce=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,ce=!0);ce&&i.drawBuffers(H)}function Ke(S){return E!==S?(i.useProgram(S),E=S,!0):!1}let Xe={[ki]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};Xe[Fu]=i.MIN,Xe[ku]=i.MAX;let ke={[zu]:i.ZERO,[Gu]:i.ONE,[Hu]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(S,G,H,ce,ie,se,oe,Le,$,De){if(S===Fi){p===!0&&(Ne(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),S!==Nu){if(S!==f||De!==B){if((D!==ki||v!==ki)&&(i.blendEquation(i.FUNC_ADD),D=ki,v=ki),De)switch(S){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",S);break}else switch(S){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",S);break}b=null,w=null,C=null,m=null,_.set(0,0,0),Q=0,f=S,B=De}return}ie=ie||G,se=se||H,oe=oe||ce,(G!==D||ie!==v)&&(i.blendEquationSeparate(Xe[G],Xe[ie]),D=G,v=ie),(H!==b||ce!==w||se!==C||oe!==m)&&(i.blendFuncSeparate(ke[H],ke[ce],ke[se],ke[oe]),b=H,w=ce,C=se,m=oe),(Le.equals(_)===!1||$!==Q)&&(i.blendColor(Le.r,Le.g,Le.b,$),_.copy(Le),Q=$),f=S,B=!1}function qe(S,G){S.side===$t?Ne(i.CULL_FACE):fe(i.CULL_FACE);let H=S.side===Ut;G&&(H=!H),ct(H),S.blending===Ps&&S.transparent===!1?Et(Fi):Et(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),a.setFunc(S.depthFunc),a.setTest(S.depthTest),a.setMask(S.depthWrite),r.setMask(S.colorWrite);let ce=S.stencilWrite;o.setTest(ce),ce&&(o.setMask(S.stencilWriteMask),o.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),o.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),dt(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(S){I!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),I=S)}function $e(S){S!==Iu?(fe(i.CULL_FACE),S!==O&&(S===nl?i.cullFace(i.BACK):S===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),O=S}function tn(S){S!==W&&(Y&&i.lineWidth(S),W=S)}function dt(S,G,H){S?(fe(i.POLYGON_OFFSET_FILL),(T!==G||q!==H)&&(T=G,q=H,a.getReversed()&&(G=-G,H=-H),i.polygonOffset(G,H))):Ne(i.POLYGON_OFFSET_FILL)}function vt(S){S?fe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Ct(S){S===void 0&&(S=i.TEXTURE0+X-1),ee!==S&&(i.activeTexture(S),ee=S)}function Qt(S,G,H){H===void 0&&(ee===null?H=i.TEXTURE0+X-1:H=ee);let ce=ne[H];ce===void 0&&(ce={type:void 0,texture:void 0},ne[H]=ce),(ce.type!==S||ce.texture!==G)&&(ee!==H&&(i.activeTexture(H),ee=H),i.bindTexture(S,G||Be[S]),ce.type=S,ce.texture=G)}function P(){let S=ne[ee];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(S){Qe("WebGLState:",S)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(S){Qe("WebGLState:",S)}}function it(){try{i.texSubImage2D(...arguments)}catch(S){Qe("WebGLState:",S)}}function he(){try{i.texSubImage3D(...arguments)}catch(S){Qe("WebGLState:",S)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(S){Qe("WebGLState:",S)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(S){Qe("WebGLState:",S)}}function Pe(){try{i.texStorage2D(...arguments)}catch(S){Qe("WebGLState:",S)}}function y(){try{i.texStorage3D(...arguments)}catch(S){Qe("WebGLState:",S)}}function M(){try{i.texImage2D(...arguments)}catch(S){Qe("WebGLState:",S)}}function U(){try{i.texImage3D(...arguments)}catch(S){Qe("WebGLState:",S)}}function re(S){return u[S]!==void 0?u[S]:i.getParameter(S)}function Z(S,G){u[S]!==G&&(i.pixelStorei(S,G),u[S]=G)}function le(S){j.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),j.copy(S))}function K(S){de.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),de.copy(S))}function N(S,G){let H=l.get(G);H===void 0&&(H=new WeakMap,l.set(G,H));let ce=H.get(S);ce===void 0&&(ce=i.getUniformBlockIndex(G,S.name),i.uniformBlockBinding(G,ce,ce),H.set(S,ce))}function k(S,G,H){let ie=l.get(G).get(S);c[ie]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,H),c[ie]=H)}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ne={},A={},c={},d=new WeakMap,g=[],E=null,p=!1,f=null,D=null,b=null,w=null,v=null,C=null,m=null,_=new Ee(0,0,0),Q=0,B=!1,I=null,O=null,W=null,T=null,q=null,j.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ne,bindFramebuffer:At,drawBuffers:Te,useProgram:Ke,setBlending:Et,setMaterial:qe,setFlipSided:ct,setCullFace:$e,setLineWidth:tn,setPolygonOffset:dt,setScissorTest:vt,activeTexture:Ct,bindTexture:Qt,unbindTexture:P,compressedTexImage2D:Ft,compressedTexImage3D:nt,texImage2D:M,texImage3D:U,pixelStorei:Z,getParameter:re,updateUBOMapping:N,uniformBlockBinding:k,texStorage2D:Pe,texStorage3D:y,texSubImage2D:it,texSubImage3D:he,compressedTexSubImage2D:st,compressedTexSubImage3D:Se,scissor:le,viewport:K,reset:te}}function Ew(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap,u=new Set,A,d=new WeakMap,g=new Set,E=new FinalizationRegistry(y=>g.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(y,M){return p?new OffscreenCanvas(y,M):ps("canvas")}function D(y,M,U){let re=1,Z=Pe(y);if((Z.width>U||Z.height>U)&&(re=U/Math.max(Z.width,Z.height)),re<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let le=Math.floor(re*Z.width),K=Math.floor(re*Z.height);A===void 0&&(A=f(le,K));let N=M?f(le,K):A;return N.width=le,N.height=K,N.getContext("2d").drawImage(y,0,0,le,K),ye("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+le+"x"+K+")."),N}else return"data"in y&&ye("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),y;return y}function b(y){return y.generateMipmaps}function w(y){i.generateMipmap(y)}function v(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(y,M,U,re,Z,le=!1){if(y!==null){if(i[y]!==void 0)return i[y];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let K;re&&(K=e.get("EXT_texture_norm16"),K||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=M;if(M===i.RED&&(U===i.FLOAT&&(N=i.R32F),U===i.HALF_FLOAT&&(N=i.R16F),U===i.UNSIGNED_BYTE&&(N=i.R8),U===i.UNSIGNED_SHORT&&K&&(N=K.R16_EXT),U===i.SHORT&&K&&(N=K.R16_SNORM_EXT)),M===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(N=i.R8UI),U===i.UNSIGNED_SHORT&&(N=i.R16UI),U===i.UNSIGNED_INT&&(N=i.R32UI),U===i.BYTE&&(N=i.R8I),U===i.SHORT&&(N=i.R16I),U===i.INT&&(N=i.R32I)),M===i.RG&&(U===i.FLOAT&&(N=i.RG32F),U===i.HALF_FLOAT&&(N=i.RG16F),U===i.UNSIGNED_BYTE&&(N=i.RG8),U===i.UNSIGNED_SHORT&&K&&(N=K.RG16_EXT),U===i.SHORT&&K&&(N=K.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(N=i.RG8UI),U===i.UNSIGNED_SHORT&&(N=i.RG16UI),U===i.UNSIGNED_INT&&(N=i.RG32UI),U===i.BYTE&&(N=i.RG8I),U===i.SHORT&&(N=i.RG16I),U===i.INT&&(N=i.RG32I)),M===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(N=i.RGB8UI),U===i.UNSIGNED_SHORT&&(N=i.RGB16UI),U===i.UNSIGNED_INT&&(N=i.RGB32UI),U===i.BYTE&&(N=i.RGB8I),U===i.SHORT&&(N=i.RGB16I),U===i.INT&&(N=i.RGB32I)),M===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),U===i.UNSIGNED_INT&&(N=i.RGBA32UI),U===i.BYTE&&(N=i.RGBA8I),U===i.SHORT&&(N=i.RGBA16I),U===i.INT&&(N=i.RGBA32I)),M===i.RGB&&(U===i.UNSIGNED_SHORT&&K&&(N=K.RGB16_EXT),U===i.SHORT&&K&&(N=K.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),M===i.RGBA){let k=le?ar:Ge.getTransfer(Z);U===i.FLOAT&&(N=i.RGBA32F),U===i.HALF_FLOAT&&(N=i.RGBA16F),U===i.UNSIGNED_BYTE&&(N=k===Ze?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&K&&(N=K.RGBA16_EXT),U===i.SHORT&&K&&(N=K.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function m(y,M){let U;return y?M===null||M===_n||M===Hi?U=i.DEPTH24_STENCIL8:M===hn?U=i.DEPTH32F_STENCIL8:M===Os&&(U=i.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_n||M===Hi?U=i.DEPTH_COMPONENT24:M===hn?U=i.DEPTH_COMPONENT32F:M===Os&&(U=i.DEPTH_COMPONENT16),U}function _(y,M){return b(y)===!0||y.isFramebufferTexture&&y.minFilter!==wt&&y.minFilter!==St?Math.log2(Math.max(M.width,M.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?M.mipmaps.length:1}function Q(y){let M=new WeakRef(y);n.get(y).__ref=M,g.add(M),E.register(y,M,M)}function B(y){let M=n.get(y).__ref;M!==void 0&&(g.delete(M),E.unregister(M))}function I(y){W(y.target)}function O(y){T(y.target)}function W(y){y.removeEventListener("dispose",I),B(y),X(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&u.delete(y)}function T(y){y.removeEventListener("dispose",O),B(y),ae(y)}function q(){for(let y of g){let M=y.deref();M!==void 0&&(M.isRenderTarget===!0?T(M):W(M))}g.clear(),u.clear()}function X(y){let M=n.get(y);if(M.__webglInit===void 0)return;let U=y.source,re=d.get(U);if(re){let Z=re[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&Y(y),Object.keys(re).length===0&&d.delete(U)}n.remove(y)}function Y(y){let M=n.get(y);i.deleteTexture(M.__webglTexture);let U=y.source,re=d.get(U);delete re[M.__cacheKey],a.memory.textures--}function ae(y){let M=n.get(y);M.__depthDisposeCallback&&M.__depthDisposeCallback();let U=y.depthTexture;if(U&&U.renderTarget===y&&W(U),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let le=0;le<M.__webglFramebuffer[Z].length;le++)i.deleteFramebuffer(M.__webglFramebuffer[Z][le]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=y.textures;for(let Z=0,le=re.length;Z<le;Z++){let K=n.get(re[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(re[Z])}n.remove(y)}let J=0;function ee(){J=0}function ne(){return J}function be(y){J=y}function Ie(){let y=J;return y>=s.maxTextures&&ye("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,y}function j(y){let M=[];return M.push(y.wrapS),M.push(y.wrapT),M.push(y.wrapR||0),M.push(y.magFilter),M.push(y.minFilter),M.push(y.anisotropy),M.push(y.internalFormat),M.push(y.format),M.push(y.type),M.push(y.generateMipmaps),M.push(y.mipmapsAutoUpdate),M.push(y.premultiplyAlpha),M.push(y.flipY),M.push(y.unpackAlignment),M.push(y.colorSpace),M.join()}function de(y,M){let U=n.get(y);if(y.isVideoTexture&&st(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&U.__version!==y.version){let re=y.image;if(re===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(U,y,M);return}}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+M)}function Me(y,M){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){qe(U,y,M);return}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+M)}function Be(y,M){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){qe(U,y,M);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+M)}function fe(y,M){let U=n.get(y);if(y.version>0&&U.__version!==y.version){ct(U,y,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+M)}let Ne={[ui]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[ds]:i.MIRRORED_REPEAT},At={[wt]:i.NEAREST,[fo]:i.NEAREST_MIPMAP_NEAREST,[Gi]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Ns]:i.LINEAR_MIPMAP_NEAREST,[gn]:i.LINEAR_MIPMAP_LINEAR},Te={[oA]:i.NEVER,[vl]:i.ALWAYS,[cA]:i.LESS,[bl]:i.LEQUAL,[lA]:i.EQUAL,[_l]:i.GEQUAL,[hA]:i.GREATER,[uA]:i.NOTEQUAL};function Ke(y,M){if(M.type===hn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===St||M.magFilter===Ns||M.magFilter===Gi||M.magFilter===gn||M.minFilter===St||M.minFilter===Ns||M.minFilter===Gi||M.minFilter===gn)&&ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Ne[M.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Ne[M.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Ne[M.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,At[M.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,At[M.minFilter]),M.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wt||M.minFilter!==Gi&&M.minFilter!==gn||M.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(y,M){let U=!1;y.__webglInit===void 0&&(y.__webglInit=!0,M.addEventListener("dispose",I),Q(M));let re=M.source,Z=d.get(re);Z===void 0&&(Z={},d.set(re,Z));let le=j(M);if(le!==y.__cacheKey){Z[le]===void 0&&(Z[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Z[le].usedTimes++;let K=Z[y.__cacheKey];K!==void 0&&(Z[y.__cacheKey].usedTimes--,K.usedTimes===0&&Y(M)),y.__cacheKey=le,y.__webglTexture=Z[le].texture}return U}function ke(y,M,U){return Math.floor(Math.floor(y/U)/M)}function Et(y,M,U,re){let le=y.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,U,re,M.data);else{le.sort((S,G)=>S.start-G.start);let K=0;for(let S=1;S<le.length;S++){let G=le[K],H=le[S],ce=G.start+G.count,ie=ke(H.start,M.width,4),se=ke(G.start,M.width,4);H.start<=ce+1&&ie===se&&ke(H.start+H.count-1,M.width,4)===ie?G.count=Math.max(G.count,H.start+H.count-G.start):(++K,le[K]=H)}le.length=K+1;let N=t.getParameter(i.UNPACK_ROW_LENGTH),k=t.getParameter(i.UNPACK_SKIP_PIXELS),te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let S=0,G=le.length;S<G;S++){let H=le[S],ce=Math.floor(H.start/4),ie=Math.ceil(H.count/4),se=ce%M.width,oe=Math.floor(ce/M.width),Le=ie,$=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,se,oe,Le,$,U,re,M.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,N),t.pixelStorei(i.UNPACK_SKIP_PIXELS,k),t.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function qe(y,M,U){let re=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=i.TEXTURE_3D);let Z=Xe(y,M),le=M.source;t.bindTexture(re,y.__webglTexture,i.TEXTURE0+U);let K=n.get(le);if(le.version!==K.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let $=Ge.getPrimaries(Ge.workingColorSpace),De=M.colorSpace===ni?null:Ge.getPrimaries(M.colorSpace),Re=M.colorSpace===ni||$===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let k=D(M.image,!1,s.maxTextureSize);k=Se(M,k);let te=r.convert(M.format,M.colorSpace),S=r.convert(M.type),G=C(M.internalFormat,te,S,M.normalized,M.colorSpace,M.isVideoTexture);Ke(re,M);let H,ce=M.mipmaps,ie=M.isVideoTexture!==!0,se=K.__version===void 0||Z===!0,oe=le.dataReady,Le=_(M,k);if(M.isDepthTexture)G=m(M.format===ti,M.type),se&&(ie?t.texStorage2D(i.TEXTURE_2D,1,G,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,G,k.width,k.height,0,te,S,null));else if(M.isDataTexture)if(ce.length>0){ie&&se&&t.texStorage2D(i.TEXTURE_2D,Le,G,ce[0].width,ce[0].height);for(let $=0,De=ce.length;$<De;$++)H=ce[$],ie?oe&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,H.width,H.height,te,S,H.data):t.texImage2D(i.TEXTURE_2D,$,G,H.width,H.height,0,te,S,H.data);M.generateMipmaps=!1}else ie?(se&&t.texStorage2D(i.TEXTURE_2D,Le,G,k.width,k.height),oe&&Et(M,k,te,S)):t.texImage2D(i.TEXTURE_2D,0,G,k.width,k.height,0,te,S,k.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ie&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,G,ce[0].width,ce[0].height,k.depth);for(let $=0,De=ce.length;$<De;$++)if(H=ce[$],M.format!==mn)if(te!==null)if(ie){if(oe)if(M.layerUpdates.size>0){let Re=Nl(H.width,H.height,M.format,M.type);for(let pe of M.layerUpdates){let et=H.data.subarray(pe*Re/H.data.BYTES_PER_ELEMENT,(pe+1)*Re/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,pe,H.width,H.height,1,te,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,H.width,H.height,k.depth,te,H.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,G,H.width,H.height,k.depth,0,H.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,H.width,H.height,k.depth,te,S,H.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,G,H.width,H.height,k.depth,0,te,S,H.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ie&&se&&t.texStorage2D(i.TEXTURE_2D,Le,G,ce[0].width,ce[0].height);for(let $=0,De=ce.length;$<De;$++)H=ce[$],M.format!==mn?te!==null?ie?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,H.width,H.height,te,H.data):t.compressedTexImage2D(i.TEXTURE_2D,$,G,H.width,H.height,0,H.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?oe&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,H.width,H.height,te,S,H.data):t.texImage2D(i.TEXTURE_2D,$,G,H.width,H.height,0,te,S,H.data)}else if(M.isDataArrayTexture)if(ie){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,G,k.width,k.height,k.depth),oe)if(M.layerUpdates.size>0){let $=Nl(k.width,k.height,M.format,M.type);for(let De of M.layerUpdates){let Re=k.data.subarray(De*$/k.data.BYTES_PER_ELEMENT,(De+1)*$/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,k.width,k.height,1,te,S,Re)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,te,S,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,k.width,k.height,k.depth,0,te,S,k.data);else if(M.isData3DTexture)ie?(se&&t.texStorage3D(i.TEXTURE_3D,Le,G,k.width,k.height,k.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,te,S,k.data)):t.texImage3D(i.TEXTURE_3D,0,G,k.width,k.height,k.depth,0,te,S,k.data);else if(M.isFramebufferTexture){if(se)if(ie)t.texStorage2D(i.TEXTURE_2D,Le,G,k.width,k.height);else{let $=k.width,De=k.height;for(let Re=0;Re<Le;Re++)t.texImage2D(i.TEXTURE_2D,Re,G,$,De,0,te,S,null),$>>=1,De>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),k.parentNode!==$){$.appendChild(k),u.add(M),$.onpaint=De=>{let Re=De.changedElements;for(let pe of u)Re.includes(pe.image)&&(pe.needsUpdate=!0)},$.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,k);else{let Re=i.RGBA,pe=i.RGBA,et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Re,pe,et,k)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ie&&se){let $=Pe(ce[0]);t.texStorage2D(i.TEXTURE_2D,Le,G,$.width,$.height)}for(let $=0,De=ce.length;$<De;$++)H=ce[$],ie?oe&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,te,S,H):t.texImage2D(i.TEXTURE_2D,$,G,te,S,H);M.generateMipmaps=!1}else if(ie){if(se){let $=Pe(k);t.texStorage2D(i.TEXTURE_2D,Le,G,$.width,$.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,S,k)}else t.texImage2D(i.TEXTURE_2D,0,G,te,S,k);b(M)&&M.mipmapsAutoUpdate===!0&&w(re),K.__version=le.version,M.onUpdate&&M.onUpdate(M)}y.__version=M.version}function ct(y,M,U){if(M.image.length!==6)return;let re=Xe(y,M),Z=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+U);let le=n.get(Z);if(Z.version!==le.__version||re===!0){t.activeTexture(i.TEXTURE0+U);let K=Ge.getPrimaries(Ge.workingColorSpace),N=M.colorSpace===ni?null:Ge.getPrimaries(M.colorSpace),k=M.colorSpace===ni||K===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let te=M.isCompressedTexture||M.image[0].isCompressedTexture,S=M.image[0]&&M.image[0].isDataTexture,G=[];for(let pe=0;pe<6;pe++)!te&&!S?G[pe]=D(M.image[pe],!0,s.maxCubemapSize):G[pe]=S?M.image[pe].image:M.image[pe],G[pe]=Se(M,G[pe]);let H=G[0],ce=r.convert(M.format,M.colorSpace),ie=r.convert(M.type),se=C(M.internalFormat,ce,ie,M.normalized,M.colorSpace),oe=M.isVideoTexture!==!0,Le=le.__version===void 0||re===!0,$=Z.dataReady,De=_(M,H);Ke(i.TEXTURE_CUBE_MAP,M);let Re;if(M.isDepthTexture){if(se=m(M.format===ti,M.type),Le)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,H.width,H.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,se,H.width,H.height,0,ce,ie,null)}else if(te){oe&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,se,H.width,H.height);for(let pe=0;pe<6;pe++){Re=G[pe].mipmaps;for(let et=0;et<Re.length;et++){let Rt=Re[et];M.format!==mn?ce!==null?oe?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,et,0,0,Rt.width,Rt.height,ce,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,et,se,Rt.width,Rt.height,0,Rt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,et,0,0,Rt.width,Rt.height,ce,ie,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,et,se,Rt.width,Rt.height,0,ce,ie,Rt.data)}}}else{if(Re=M.mipmaps,oe&&Le){Re.length>0&&De++;let pe=Pe(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,se,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(S){oe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,G[pe].width,G[pe].height,ce,ie,G[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,se,G[pe].width,G[pe].height,0,ce,ie,G[pe].data);for(let et=0;et<Re.length;et++){let ii=Re[et].image[pe].image;oe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,et+1,0,0,ii.width,ii.height,ce,ie,ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,et+1,se,ii.width,ii.height,0,ce,ie,ii.data)}}else{oe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ce,ie,G[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,se,ce,ie,G[pe]);for(let et=0;et<Re.length;et++){let Rt=Re[et];oe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,et+1,0,0,ce,ie,Rt.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,et+1,se,ce,ie,Rt.image[pe])}}}b(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),le.__version=Z.version,M.onUpdate&&M.onUpdate(M)}y.__version=M.version}function $e(y,M,U,re,Z,le){let K=r.convert(U.format,U.colorSpace),N=r.convert(U.type),k=C(U.internalFormat,K,N,U.normalized,U.colorSpace),te=n.get(M),S=n.get(U);if(S.__renderTarget=M,!te.__hasExternalTextures){let G=Math.max(1,M.width>>le),H=Math.max(1,M.height>>le);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,le,k,G,H,M.depth,0,K,N,null):t.texImage2D(Z,le,k,G,H,0,K,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),he(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Z,S.__webglTexture,0,it(M)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,Z,S.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(y,M,U){if(i.bindRenderbuffer(i.RENDERBUFFER,y),M.depthBuffer){let re=M.depthTexture,Z=re&&re.isDepthTexture?re.type:null,le=m(M.stencilBuffer,Z),K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(M),le,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,y)}else{let re=M.textures;for(let Z=0;Z<re.length;Z++){let le=re[Z],K=r.convert(le.format,le.colorSpace),N=r.convert(le.type),k=C(le.internalFormat,K,N,le.normalized,le.colorSpace);he(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(M),k,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(M),k,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,k,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(y,M,U){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(M.depthTexture);Z.__renderTarget=M;let le=re?M.depthTexture.image[0]:M.depthTexture.image;(!Z.__webglTexture||le.width!==M.width||le.height!==M.height)&&(le.width=M.width,le.height=M.height,M.depthTexture.needsUpdate=!0),re?fe(M.depthTexture,0):de(M.depthTexture,0);let K=Z.__webglTexture,N=it(M),k=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,te=M.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Wn)he(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,k,K,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,te,k,K,0);else if(M.depthTexture.format===ti)he(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,k,K,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,te,k,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(y){let M=n.get(y),U=y.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==y.depthTexture){let re=y.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",Z)};re.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=re}if(y.depthTexture&&!M.__autoAllocateDepthBuffer)if(U)for(let re=0;re<6;re++)dt(M.__webglFramebuffer[re],y,re);else y.texture.mipmaps.length>0?dt(M.__webglFramebuffer[0],y,0):dt(M.__webglFramebuffer,y,0);else if(U){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=i.createRenderbuffer(),tn(M.__webglDepthbuffer[re],y,!1);else{let Z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,le)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),tn(M.__webglDepthbuffer,y,!1);else{let Z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(y,M,U){let re=n.get(y);M!==void 0&&$e(re.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&vt(y)}function Qt(y){let M=y.texture,U=n.get(y),re=n.get(M);y.addEventListener("dispose",O),Q(y);let Z=y.textures,le=y.isWebGLCubeRenderTarget===!0,K=Z.length>1;if(K||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=M.version,a.memory.textures++),le){U.__webglFramebuffer=[];for(let N=0;N<6;N++)if(M.mipmaps.length>0){U.__webglFramebuffer[N]=[];for(let k=0;k<M.mipmaps.length;k++)U.__webglFramebuffer[N][k]=i.createFramebuffer()}else U.__webglFramebuffer[N]=i.createFramebuffer()}else{if(M.mipmaps.length>0){U.__webglFramebuffer=[];for(let N=0;N<M.mipmaps.length;N++)U.__webglFramebuffer[N]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(K)for(let N=0,k=Z.length;N<k;N++){let te=n.get(Z[N]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&he(y)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let N=0;N<Z.length;N++){let k=Z[N];U.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[N]);let te=r.convert(k.format,k.colorSpace),S=r.convert(k.type),G=C(k.internalFormat,te,S,k.normalized,k.colorSpace,y.isXRRenderTarget===!0),H=it(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,G,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,U.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(U.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,M);for(let N=0;N<6;N++)if(M.mipmaps.length>0)for(let k=0;k<M.mipmaps.length;k++)$e(U.__webglFramebuffer[N][k],y,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,k);else $e(U.__webglFramebuffer[N],y,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);b(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(K){for(let N=0,k=Z.length;N<k;N++){let te=Z[N],S=n.get(te),G=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(G=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,S.__webglTexture),Ke(G,te),$e(U.__webglFramebuffer,y,te,i.COLOR_ATTACHMENT0+N,G,0),b(te)&&w(G)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(N=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,re.__webglTexture),Ke(N,M),M.mipmaps.length>0)for(let k=0;k<M.mipmaps.length;k++)$e(U.__webglFramebuffer[k],y,M,i.COLOR_ATTACHMENT0,N,k);else $e(U.__webglFramebuffer,y,M,i.COLOR_ATTACHMENT0,N,0);b(M)?w(N):M.mipmaps.length>0&&i.texParameteri(N,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&vt(y)}function P(y){let M=y.textures;for(let U=0,re=M.length;U<re;U++){let Z=M[U];if(b(Z)&&Z.mipmapsAutoUpdate===!0){let le=v(y),K=n.get(Z).__webglTexture;t.bindTexture(le,K),w(le),t.unbindTexture()}}}let Ft=[];function nt(y){if(y.samples>0){if(he(y)===!1){let M=y.textures,U=y.width,re=y.height,Z=i.COLOR_BUFFER_BIT,le=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(y),N=M.length>1;if(N)for(let te=0;te<M.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let te=0;te<M.length;te++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[te]);let S=n.get(M[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,S,0)}i.blitFramebuffer(0,0,U,re,0,0,U,re,Z,i.NEAREST),c===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+te),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Ft.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let te=0;te<M.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,K.__webglColorRenderbuffer[te]);let S=n.get(M[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,S,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&c){let M=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function it(y){return Math.min(s.maxSamples,y.samples)}function he(y){let M=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function st(y){let M=a.render.frame;h.get(y)!==M&&(h.set(y,M),y.update())}function Se(y,M){let U=y.colorSpace,re=y.format,Z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||U!==qt&&U!==ni&&(Ge.getTransfer(U)===Ze?(re!==mn||Z!==en)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",U)),M}function Pe(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=Ie,this.resetTextureUnits=ee,this.getTextureUnits=ne,this.setTextureUnits=be,this.setTexture2D=de,this.setTexture2DArray=Me,this.setTexture3D=Be,this.setTextureCube=fe,this.rebindTextures=Ct,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=he,this.dispose=q}function xw(i,e){function t(n,s=ni){let r,a=Ge.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===ml)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===El)return i.RGB;if(n===mn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Mo)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Do)return i.RG_INTEGER;if(n===Eo)return i.RGBA_INTEGER;if(n===Vr||n===Kr||n===Wr||n===Yr)if(a===Ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===bo||n===_o||n===vo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===yo||n===So||n===Bo||n===To||n===qr||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===yo)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===To)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ro||n===Io||n===Po||n===Qo||n===No||n===Oo||n===Uo||n===Fo||n===ko||n===zo||n===Go||n===Ho||n===Vo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Yo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===Xo||n===Jr||n===jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_w=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:bw,fragmentShader:_w,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,A=null,d=null,g=null,E=typeof XRWebGLBinding<"u",p=new Xl,f={},D=t.getContextAttributes(),b=null,w=null,v=[],C=[],m=new ge,_=null,Q=null,B=new yt;B.viewport=new tt;let I=new yt;I.viewport=new tt;let O=[B,I],W=new lo,T=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let de=v[j];return de===void 0&&(de=new ws,v[j]=de),de.getTargetRaySpace()},this.getControllerGrip=function(j){let de=v[j];return de===void 0&&(de=new ws,v[j]=de),de.getGripSpace()},this.getHand=function(j){let de=v[j];return de===void 0&&(de=new ws,v[j]=de),de.getHandSpace()};function X(j){let de=C.indexOf(j.inputSource);if(de===-1)return;let Me=v[de];Me!==void 0&&(Me.update(j.inputSource,j.frame,l||a),Me.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ae);for(let j=0;j<v.length;j++){let de=C[j];de!==null&&(C[j]=null,v[j].disconnect(de))}T=null,q=null,p.reset();for(let j in f)delete f[j];if(e.setRenderTarget(b),d=null,A=null,u=null,s=null,w=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(m.width,m.height,!1),Q!==null){let j=Q.camera;j.fov=Q.fov,j.zoom=Q.zoom,j.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return A!==null?A:d},this.getBinding=function(){return u===null&&E&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ae),D.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(m),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Be=null,fe=null;D.depth&&(fe=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=D.stencil?ti:Wn,Be=D.stencil?Hi:_n);let Ne={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),A=u.createProjectionLayer(Ne),s.updateRenderState({layers:[A]}),e.setPixelRatio(1),e.setSize(A.textureWidth,A.textureHeight,!1),w=new on(A.textureWidth,A.textureHeight,{format:mn,type:en,depthTexture:new Jn(A.textureWidth,A.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}else{let Me={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new on(d.framebufferWidth,d.framebufferHeight,{format:mn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ae(j){for(let de=0;de<j.removed.length;de++){let Me=j.removed[de],Be=C.indexOf(Me);Be>=0&&(C[Be]=null,v[Be].disconnect(Me))}for(let de=0;de<j.added.length;de++){let Me=j.added[de],Be=C.indexOf(Me);if(Be===-1){for(let Ne=0;Ne<v.length;Ne++)if(Ne>=C.length){C.push(Me),Be=Ne;break}else if(C[Ne]===null){C[Ne]=Me,Be=Ne;break}if(Be===-1)break}let fe=v[Be];fe&&fe.connect(Me)}}function J(j,de){de===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(de.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let de=j.near,Me=j.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),W.near=I.near=B.near=de,W.far=I.far=B.far=Me,(T!==W.near||q!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),T=W.near,q=W.far),W.layers.mask=j.layers.mask|6,B.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;let Be=j.parent,fe=W.cameras;J(W,Be);for(let Ne=0;Ne<fe.length;Ne++)J(fe[Ne],Be);W.projectionMatrix.copy(B.projectionMatrix),W.projectionMatrixInverse.copy(B.projectionMatrixInverse),Q===null&&j.isPerspectiveCamera&&(Q={camera:j,fov:j.fov,zoom:j.zoom}),ee(j,W,Be)};function ee(j,de,Me){Me===null?j.matrix.copy(de.matrixWorld):(j.matrix.copy(Me.matrixWorld),j.matrix.invert(),j.matrix.multiply(de.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Si*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(A===null&&d===null))return c},this.setFoveation=function(j){c=j,A!==null&&(A.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(j){return f[j]};let ne=null;function be(j,de){if(h=de.getViewerPose(l||a),g=de,h!==null){let Me=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Be=!1;Me.length!==W.cameras.length&&(W.cameras.length=0,Be=!0);for(let Te=0;Te<Me.length;Te++){let Ke=Me[Te],Xe=null;if(d!==null)Xe=d.getViewport(Ke);else{let Et=u.getViewSubImage(A,Ke);Xe=Et.viewport,Te===0&&(e.setRenderTargetTextures(w,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(w))}let ke=O[Te];ke===void 0&&(ke=new yt,ke.layers.enable(Te),ke.viewport=new tt,O[Te]=ke),ke.matrix.fromArray(Ke.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ke.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Te===0&&(W.matrix.copy(ke.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Be===!0&&W.cameras.push(ke)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){u=n.getBinding();let Te=u.getDepthInformation(Me[0]);Te&&Te.isValid&&Te.texture&&p.init(Te,s.renderState)}if(fe&&fe.includes("camera-access")&&E){e.state.unbindTexture(),u=n.getBinding();for(let Te=0;Te<Me.length;Te++){let Ke=Me[Te].camera;if(Ke){let Xe=f[Ke];Xe||(Xe=new Dr,f[Ke]=Xe);let ke=u.getCameraImage(Ke);Xe.sourceTexture=ke}}}}for(let Me=0;Me<v.length;Me++){let Be=C[Me],fe=v[Me];Be!==null&&fe!==void 0&&fe.update(Be,de,l||a)}ne&&ne(j,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let Ie=new WA;Ie.setAnimationLoop(be),this.setAnimationLoop=function(j){ne=j},this.dispose=function(){}}},vw=new Ue,nd=new Oe;nd.set(-1,0,0,0,1,0,0,0,1);function Cw(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Il(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,D,b,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),A(p,f),f.isMeshPhysicalMaterial&&d(p,f,w)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),E(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,D,b):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ut&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ut&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let D=e.get(f),b=D.envMap,w=D.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(vw.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(nd),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,D,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*D,p.scale.value=b*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function A(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,D){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ut&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=D.texture,p.transmissionSamplerSize.value.set(D.width,D.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function E(p,f){let D=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(D.matrixWorld),p.nearDistance.value=D.shadow.camera.near,p.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yw(i,e,t,n){let s={},r={};function a(D,b){let w=b.program;n.uniformBlockBinding(D,w,s[D.id])}function o(D,b){let w=s[D.id];w===void 0&&(g(D),w=c(D),s[D.id]=w,D.addEventListener("dispose",p));let v=b.program;n.updateUBOMapping(D,v);let C=e.render.frame;r[D.id]!==C&&(l(D),r[D.id]=C)}function c(D){let b=i.createBuffer(),w=D.__size,v=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,w,v),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(D){let b=s[D.id],w=D.uniforms,v=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,m=w.length;C<m;C++){let _=w[C];if(Array.isArray(_))for(let Q=0,B=_.length;Q<B;Q++)h(_[Q],C,Q,v);else h(_,C,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(D,b,w,v){if(A(D,b,w,v)===!0){let C=D.__offset,m=D.value;if(Array.isArray(m)){let _=0;for(let Q=0;Q<m.length;Q++){let B=m[Q],I=E(B,!0);u(B,D.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,D.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,D.__data)}}function u(D,b,w){typeof D=="number"||typeof D=="boolean"?b[w]=D:D.isMatrix3?(b[w]=D.elements[0],b[w+1]=D.elements[1],b[w+2]=D.elements[2],b[w+3]=0,b[w+4]=D.elements[3],b[w+5]=D.elements[4],b[w+6]=D.elements[5],b[w+7]=0,b[w+8]=D.elements[6],b[w+9]=D.elements[7],b[w+10]=D.elements[8],b[w+11]=0):ArrayBuffer.isView(D)?b.set(D.subarray(0,b.length-w),w):D.toArray(b,w)}function A(D,b,w,v){let C=D.value,m=b+"_"+w;if(Array.isArray(C)){v[m]===void 0&&(v[m]=[]);let _=v[m],Q=!1;for(let B=0;B<C.length;B++)d(C[B],_,B)===!0&&(Q=!0);return Q}return d(C,v,m)}function d(D,b,w){if(b[w]===void 0)return typeof D=="number"||typeof D=="boolean"?b[w]=D:ArrayBuffer.isView(D)?b[w]=D.slice():b[w]=D.clone(),!0;{let v=b[w];if(typeof D=="number"||typeof D=="boolean"){if(v!==D)return b[w]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(v.equals(D)===!1)return v.copy(D),!0}}return!1}function g(D){let b=D.uniforms,w=0,v=16;for(let m=0,_=b.length;m<_;m++){let Q=Array.isArray(b[m])?b[m]:[b[m]];for(let B=0,I=Q.length;B<I;B++){let O=Q[B],W=Array.isArray(O.value)?O.value:[O.value],T=Array.isArray(b[m])||Array.isArray(O.value),q=w;for(let Y=0,ae=W.length;Y<ae;Y++){let J=W[Y],ee=E(J,T),ne=w%v,be=ne%ee.boundary,Ie=ne+be;w+=be,Ie!==0&&v-Ie<ee.storage&&(w+=v-Ie),Y===0&&(q=w),w+=ee.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((w-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let C=w%v;return C>0&&(w+=v-C),D.__size=w,D.__cache={},this}function E(D,b){let w={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(w.boundary=4,w.storage=4):D.isVector2?(w.boundary=8,w.storage=8):D.isVector3||D.isColor?(w.boundary=16,w.storage=12):D.isVector4?(w.boundary=16,w.storage=16):D.isMatrix3?(w.boundary=16,w.storage=48):D.isMatrix4?(w.boundary=16,w.storage=64):D.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(w.boundary=16,w.storage=D.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",D),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(D){let b=D.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let D in s)i.deleteBuffer(s[D]);s={},r={}}return{bind:a,update:o,dispose:f}}var Sw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function Bw(){return Pn===null&&(Pn=new Es(Sw,16,16,gi,vn),Pn.name="DFG_LUT",Pn.minFilter=St,Pn.magFilter=St,Pn.wrapS=dn,Pn.wrapT=dn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var ic=class{constructor(e={}){let{canvas:t=AA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:A=!1,outputBufferType:d=en}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let E=d,p=new Set([Eo,Do,Mo]),f=new Set([en,_n,Os,Hi,go,mo]),D=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},v=null,C=null,m=[],_=[],Q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,I=!1,O=null,W=null,T=null,q=null;this._outputColorSpace=pt;let X=0,Y=0,ae=null,J=-1,ee=null,ne=new tt,be=new tt,Ie=null,j=new Ee(0),de=0,Me=t.width,Be=t.height,fe=1,Ne=null,At=null,Te=new tt(0,0,Me,Be),Ke=new tt(0,0,Me,Be),Xe=!1,ke=new di,Et=new Wa,qe=!1,ct=!1,$e=new Ue,tn=new R,dt=new tt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Qt(){return ae===null?fe:1}let P=n;function Ft(x,L){return t.getContext(x,L)}let nt,it,he,st,Se,Pe,y,M,U,re,Z,le,K,N,k,te,S,G,H,ce,ie,se,oe;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){let L="webgl2";if(P=Ft(L,x),P===null)throw Ft(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(x){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Qe("WebGLRenderer: "+x.message),x}function Le(){nt=new km(P),nt.init(),ie=new xw(P,nt),it=new Bm(P,nt,e,ie),he=new Dw(P,nt),it.reversedDepthBuffer&&A&&he.buffers.depth.setReversed(!0),W=P.createFramebuffer(),T=P.createFramebuffer(),q=P.createFramebuffer(),st=new Hm(P),Se=new aw,Pe=new Ew(P,nt,he,Se,it,ie,st),y=new Fm(B),M=new Kf(P),se=new ym(P,M),U=new zm(P,M,st,se),re=new Km(P,U,M,se,st),G=new Vm(P,it,Pe),k=new Tm(Se),Z=new rw(B,y,nt,it,se,k),le=new Cw(B,Se),K=new cw,N=new fw(nt),S=new Cm(B,y,he,re,g,c),te=new Mw(B,re,it),oe=new yw(P,st,it,he),H=new Sm(P,nt,st),ce=new Gm(P,nt,st),st.programs=Z.programs,B.capabilities=it,B.extensions=nt,B.properties=Se,B.renderLists=K,B.shadowMap=te,B.state=he,B.info=st}E!==en&&(Q=new Ym(E,t.width,t.height,o,s,r));let $=new jl(B,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=nt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=nt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(x){x!==void 0&&(fe=x,this.setSize(Me,Be,!1))},this.getSize=function(x){return x.set(Me,Be)},this.setSize=function(x,L,V=!0){if($.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=x,Be=L,t.width=Math.floor(x*fe),t.height=Math.floor(L*fe),V===!0&&(t.style.width=x+"px",t.style.height=L+"px"),Q!==null&&Q.setSize(t.width,t.height),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(Me*fe,Be*fe).floor()},this.setDrawingBufferSize=function(x,L,V){Me=x,Be=L,fe=V,t.width=Math.floor(x*V),t.height=Math.floor(L*V),this.setViewport(0,0,x,L)},this.setEffects=function(x){if(E===en){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let L=0;L<x.length;L++)if(x[L].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ne)},this.getViewport=function(x){return x.copy(Te)},this.setViewport=function(x,L,V,F){x.isVector4?Te.set(x.x,x.y,x.z,x.w):Te.set(x,L,V,F),he.viewport(ne.copy(Te).multiplyScalar(Qt()).round())},this.getScissor=function(x){return x.copy(Ke)},this.setScissor=function(x,L,V,F){x.isVector4?Ke.set(x.x,x.y,x.z,x.w):Ke.set(x,L,V,F),he.scissor(be.copy(Ke).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(x){he.setScissorTest(Xe=x)},this.setOpaqueSort=function(x){Ne=x},this.setTransparentSort=function(x){At=x},this.getClearColor=function(x){return x.copy(S.getClearColor())},this.setClearColor=function(){S.setClearColor(...arguments)},this.getClearAlpha=function(){return S.getClearAlpha()},this.setClearAlpha=function(){S.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,V=!0){let F=0;if(x){let z=!1;if(ae!==null){let Ae=ae.texture.format;z=p.has(Ae)}if(z){let Ae=ae.texture.type,xe=f.has(Ae),ue=S.getClearColor(),we=S.getClearAlpha(),Ce=ue.r,Fe=ue.g,We=ue.b;xe?(D[0]=Ce,D[1]=Fe,D[2]=We,D[3]=we,P.clearBufferuiv(P.COLOR,0,D)):(b[0]=Ce,b[1]=Fe,b[2]=We,b[3]=we,P.clearBufferiv(P.COLOR,0,b))}else F|=P.COLOR_BUFFER_BIT}L&&(F|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),O=x},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),S.dispose(),K.dispose(),N.dispose(),Pe.dispose(),Se.dispose(),y.dispose(),re.dispose(),U.dispose(),se.dispose(),oe.dispose(),Z.dispose(),$.dispose(),$.removeEventListener("sessionstart",Bh),$.removeEventListener("sessionend",Th),wi.stop()};function De(x){x.preventDefault(),or("WebGLRenderer: Context Lost."),I=!0}function Re(){or("WebGLRenderer: Context Restored."),I=!1;let x=st.autoReset,L=te.enabled,V=te.autoUpdate,F=te.needsUpdate,z=te.type;Le(),st.autoReset=x,te.enabled=L,te.autoUpdate=V,te.needsUpdate=F,te.type=z}function pe(x){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function et(x){let L=x.target;L.removeEventListener("dispose",et),Rt(L)}function Rt(x){ii(x),Se.remove(x)}function ii(x){let L=Se.get(x).programs;L!==void 0&&(L.forEach(function(V){Z.releaseProgram(V)}),x.isShaderMaterial&&Z.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,V,F,z,Ae){L===null&&(L=vt);let xe=z.isMesh&&z.matrixWorld.determinantAffine()<0,ue=dd(x,L,V,F,z);he.setMaterial(F,xe);let we=V.index,Ce=1;if(F.wireframe===!0){if(we=U.getWireframeAttribute(V),we===void 0)return;Ce=2}let Fe=V.drawRange,We=V.attributes.position,_e=Fe.start*Ce,Ye=(Fe.start+Fe.count)*Ce;Ae!==null&&(_e=Math.max(_e,Ae.start*Ce),Ye=Math.min(Ye,(Ae.start+Ae.count)*Ce)),we!==null?(_e=Math.max(_e,0),Ye=Math.min(Ye,we.count)):We!=null&&(_e=Math.max(_e,0),Ye=Math.min(Ye,We.count));let xt=Ye-_e;if(xt<0||xt===1/0)return;se.setup(z,F,ue,V,we);let lt,rt=H;if(we!==null&&(lt=M.get(we),rt=ce,rt.setIndex(lt)),z.isMesh)F.wireframe===!0?(he.setLineWidth(F.wireframeLinewidth*Qt()),rt.setMode(P.LINES)):rt.setMode(P.TRIANGLES);else if(z.isLine){let kt=F.linewidth;kt===void 0&&(kt=1),he.setLineWidth(kt*Qt()),z.isLineSegments?rt.setMode(P.LINES):z.isLineLoop?rt.setMode(P.LINE_LOOP):rt.setMode(P.LINE_STRIP)}else z.isPoints?rt.setMode(P.POINTS):z.isSprite&&rt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let kt=z._multiDrawStarts,ve=z._multiDrawCounts,Wt=z._multiDrawCount,je=we?M.get(we).bytesPerElement:1,Mi=Se.get(F).currentProgram.getUniforms();for(let zt=0;zt<Wt;zt++)Mi.setValue(P,"_gl_DrawID",zt),rt.render(kt[zt]/je,ve[zt])}else if(z.isInstancedMesh)rt.renderInstances(_e,xt,z.count);else if(V.isInstancedBufferGeometry){let kt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ve=Math.min(V.instanceCount,kt);rt.renderInstances(_e,xt,ve)}else rt.render(_e,xt)};function Sh(x,L,V,F){O!==null&&x.isNodeMaterial&&O.setObject(F,x),qe===!0&&k.setState(x,V,!1),x.transparent===!0&&x.side===$t&&x.forceSinglePass===!1?(x.side=Ut,x.needsUpdate=!0,Gs(x,L,F),x.side=Rn,x.needsUpdate=!0,Gs(x,L,F),x.side=$t):Gs(x,L,F)}this.compile=function(x,L,V=null){V===null&&(V=x),O!==null&&O.renderStart(x,L,V),C=N.get(V),C.init(L),_.push(C),V.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(C.pushLight(z),z.castShadow&&C.pushShadow(z))}),x!==V&&x.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(C.pushLight(z),z.castShadow&&C.pushShadow(z))}),C.setupLights(),O!==null&&O.updateLights(C.state.lightsArray),ct=this.localClippingEnabled,qe=k.init(this.clippingPlanes,ct),qe===!0&&k.setGlobalState(this.clippingPlanes,L),O!==null&&te.render(C.state.shadowsArray,V,L);let F=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let Ae=z.material;if(Ae)if(Array.isArray(Ae))for(let xe=0;xe<Ae.length;xe++){let ue=Ae[xe];Sh(ue,V,L,z),F.add(ue)}else Sh(Ae,V,L,z),F.add(Ae)}),C=_.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(x,L,V=null){let F=this.compile(x,L,V);return new Promise(z=>{function Ae(){if(F.forEach(function(xe){let we=Se.get(xe).currentProgram;(we===void 0||we.isReady())&&F.delete(xe)}),F.size===0){z(x);return}setTimeout(Ae,10)}nt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let hc=null;function ud(x){hc&&hc(x)}function Bh(){wi.stop()}function Th(){wi.start()}let wi=new WA;wi.setAnimationLoop(ud),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(x){hc=x,$.setAnimationLoop(x),x===null?wi.stop():wi.start()},$.addEventListener("sessionstart",Bh),$.addEventListener("sessionend",Th),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(x,L);let V=$.enabled===!0&&$.isPresenting===!0,F=Q!==null&&(ae===null||V)&&Q.begin(B,ae);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(L),L=$.getCamera()),x.isScene===!0&&x.onBeforeRender(B,x,L,ae),C=N.get(x,_.length),C.init(L),C.state.textureUnits=Pe.getTextureUnits(),_.push(C),$e.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Et.setFromArrayCamera(L):ke.setFromProjectionMatrix($e,fn,L.reversedDepth),ct=this.localClippingEnabled,qe=k.init(this.clippingPlanes,ct),v=K.get(x,m.length),v.init(),m.push(v),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){let xe=B.xr.getDepthSensingMesh();xe!==null&&uc(xe,L,-1/0,B.sortObjects)}uc(x,L,0,B.sortObjects),v.finish(),O!==null&&O.updateLights(C.state.lightsArray),B.sortObjects===!0&&v.sort(Ne,At),Ct=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ct&&S.addToRenderList(v,x),this.info.autoReset===!0&&this.info.reset(),qe===!0&&k.beginShadows();let z=C.state.shadowsArray;if(te.render(z,x,L),qe===!0&&k.endShadows(),(F&&Q.hasRenderPass())===!1){let xe=v.opaque,ue=v.transmissive;if(C.setupLights(),L.isArrayCamera){let we=L.cameras;if(ue.length>0)for(let Ce=0,Fe=we.length;Ce<Fe;Ce++){let We=we[Ce];Rh(xe,ue,x,We)}Ct&&S.render(x);for(let Ce=0,Fe=we.length;Ce<Fe;Ce++){let We=we[Ce];Lh(v,x,We,We.viewport)}}else ue.length>0&&Rh(xe,ue,x,L),Ct&&S.render(x),Lh(v,x,L)}ae!==null&&Y===0&&(Pe.updateMultisampleRenderTarget(ae),Pe.updateRenderTargetMipmap(ae)),F&&Q.end(B),x.isScene===!0&&x.onAfterRender(B,x,L),se.resetDefaultState(),J=-1,ee=null,_.pop(),_.length>0?(C=_[_.length-1],Pe.setTextureUnits(C.state.textureUnits),qe===!0&&k.setGlobalState(B.clippingPlanes,C.state.camera)):C=null,m.pop(),m.length>0?v=m[m.length-1]:v=null,O!==null&&O.renderEnd()};function uc(x,L,V,F){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)C.pushLight(x),x.castShadow&&C.pushShadow(x);else if(x.isSprite){let xe=L.isArrayCamera?Et:ke;if(!x.frustumCulled||x.intersectsFrustum(xe)){F&&dt.setFromMatrixPosition(x.matrixWorld).applyMatrix4($e);let ue=re.update(x),we=x.material;we.visible&&v.push(x,ue,we,V,dt.z,null,L)}}else if(x.isMesh||x.isLine||x.isPoints){let xe=L.isArrayCamera?Et:ke;if(!x.frustumCulled||x.intersectsFrustum(xe)){let ue=re.update(x),we=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),dt.copy(x.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),dt.copy(ue.boundingSphere.center)),dt.applyMatrix4(x.matrixWorld).applyMatrix4($e)),Array.isArray(we)){let Ce=ue.groups;for(let Fe=0,We=Ce.length;Fe<We;Fe++){let _e=Ce[Fe],Ye=we[_e.materialIndex];Ye&&Ye.visible&&v.push(x,ue,Ye,V,dt.z,_e,L)}}else we.visible&&v.push(x,ue,we,V,dt.z,null,L)}}}let Ae=x.children;for(let xe=0,ue=Ae.length;xe<ue;xe++)uc(Ae[xe],L,V,F)}function Lh(x,L,V,F){let{opaque:z,transmissive:Ae,transparent:xe}=x;C.setupLightsView(V),qe===!0&&k.setGlobalState(B.clippingPlanes,V),F&&he.viewport(ne.copy(F)),z.length>0&&na(z,L,V),Ae.length>0&&na(Ae,L,V),xe.length>0&&na(xe,L,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Rh(x,L,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[F.id]===void 0){let _e=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[F.id]=new on(1,1,{generateMipmaps:!0,type:_e?vn:en,minFilter:gn,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let Ae=C.state.transmissionRenderTarget[F.id],xe=F.viewport||ne;Ae.setSize(xe.z*B.transmissionResolutionScale,xe.w*B.transmissionResolutionScale);let ue=B.getRenderTarget(),we=B.getActiveCubeFace(),Ce=B.getActiveMipmapLevel();B.setRenderTarget(Ae),B.getClearColor(j),de=B.getClearAlpha(),de<1&&B.setClearColor(16777215,.5),B.clear(),Ct&&S.render(V);let Fe=B.toneMapping;B.toneMapping=In;let We=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),C.setupLightsView(F),qe===!0&&k.setGlobalState(B.clippingPlanes,F),na(x,V,F),Pe.updateMultisampleRenderTarget(Ae),Pe.updateRenderTargetMipmap(Ae),nt.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Ye=0,xt=L.length;Ye<xt;Ye++){let lt=L[Ye],{object:rt,geometry:kt,material:ve,group:Wt}=lt;if(ve.side===$t&&rt.layers.test(F.layers)){let je=ve.side;ve.side=Ut,ve.needsUpdate=!0,Ih(rt,V,F,kt,ve,Wt),ve.side=je,ve.needsUpdate=!0,_e=!0}}_e===!0&&(Pe.updateMultisampleRenderTarget(Ae),Pe.updateRenderTargetMipmap(Ae))}B.setRenderTarget(ue,we,Ce),B.setClearColor(j,de),We!==void 0&&(F.viewport=We),B.toneMapping=Fe}function na(x,L,V){let F=L.isScene===!0?L.overrideMaterial:null;for(let z=0,Ae=x.length;z<Ae;z++){let xe=x[z],{object:ue,geometry:we,group:Ce}=xe,Fe=xe.material;Fe.allowOverride===!0&&F!==null&&(Fe=F),ue.layers.test(V.layers)&&Ih(ue,L,V,we,Fe,Ce)}}function Ih(x,L,V,F,z,Ae){O!==null&&z.isNodeMaterial&&O.setObject(x,z),x.onBeforeRender(B,L,V,F,z,Ae),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(B,L,V,F,x,Ae),z.transparent===!0&&z.side===$t&&z.forceSinglePass===!1?(z.side=Ut,z.needsUpdate=!0,B.renderBufferDirect(V,L,F,z,x,Ae),z.side=Rn,z.needsUpdate=!0,B.renderBufferDirect(V,L,F,z,x,Ae),z.side=$t):B.renderBufferDirect(V,L,F,z,x,Ae),x.onAfterRender(B,L,V,F,z,Ae)}function Ph(x){let L=0;for(let V of x)V.texture!==null&&L++;return L}function Gs(x,L,V){L.isScene!==!0&&(L=vt);let F=Se.get(x),z=C.state.lights,Ae=C.state.shadowsArray,xe=z.state.version,ue=Z.getParameters(x,z.state,Ae,L,V,C.state.lightProbeGridArray),we=Z.getProgramCacheKey(ue),Ce=F.programs;F.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let Fe=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;F.envMap=y.get(x.envMap||F.environment,Fe),F.envMapRotation=F.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Ce===void 0&&(x.addEventListener("dispose",et),Ce=new Map,F.programs=Ce,F.programVariants=new Map);let We=Ce.get(we);if(We!==void 0){if(F.currentProgram===We&&F.lightsStateVersion===xe)return Nh(x,ue),We}else ue.uniforms=Z.getUniforms(x),O!==null&&x.isNodeMaterial&&O.build(x,V,ue),x.onBeforeCompile(ue,B),We=Z.acquireProgram(ue,we),Ce.set(we,We),F.uniforms=ue.uniforms;let _e=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(_e.clippingPlanes=k.uniform),Nh(x,ue),F.needsLights=pd(x),F.lightsStateVersion=xe,F.needsLights&&(_e.ambientLightColor.value=z.state.ambient,_e.lightProbe.value=z.state.probe,_e.sunLights.value=z.state.sun,_e.sunLightShadows.value=z.state.sunShadow,_e.directionalLights.value=z.state.directional,_e.directionalLightShadows.value=z.state.directionalShadow,_e.spotLights.value=z.state.spot,_e.spotLightShadows.value=z.state.spotShadow,_e.rectAreaLights.value=z.state.rectArea,_e.ltc_1.value=z.state.rectAreaLTC1,_e.ltc_2.value=z.state.rectAreaLTC2,_e.pointLights.value=z.state.point,_e.pointLightShadows.value=z.state.pointShadow,_e.hemisphereLights.value=z.state.hemi,_e.sunShadowMatrix.value=z.state.sunShadowMatrix,_e.sunShadowCascade.value=z.state.sunShadowCascade,_e.directionalShadowMatrix.value=z.state.directionalShadowMatrix,_e.spotLightMatrix.value=z.state.spotLightMatrix,_e.spotLightMap.value=z.state.spotLightMap,_e.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=Ph(C.state.lightProbeGridArray),F.currentProgram=We,F.uniformsList=null,We}function Ad(x,L,V,F,z){let Ae=Se.get(x),xe=Ae.currentProgram.id+","+F+","+z,ue=Ae.programVariants.get(xe);return ue===void 0?(ue=Gs(x,L,V),Ae.programVariants.set(xe,ue)):(Ae.currentProgram=ue,Ae.uniformsList=null,Ae.outputColorSpace=F,Ae.toneMapping=z),ue}function Qh(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=Fs.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function Nh(x,L){let V=Se.get(x);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function dd(x,L,V,F,z){L.isScene!==!0&&(L=vt),Pe.resetTextureUnits();let Ae=L.fog,xe=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,ue=ae===null?B.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ge.workingColorSpace,we=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ce=y.get(F.envMap||xe,we),Fe=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,We=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),_e=!!V.morphAttributes.position,Ye=!!V.morphAttributes.normal,xt=!!V.morphAttributes.color,lt=In;F.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(lt=B.toneMapping);let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,kt=rt!==void 0?rt.length:0,ve=Se.get(F),Wt=C.state.lights;if(qe===!0&&(ct===!0||x!==ee)){let ft=x===ee&&F.id===J;k.setState(F,x,ft)}let je=!1,Mi=!1;F.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==Wt.state.version||z.isBatchedMesh&&ve.batching===!1||!z.isBatchedMesh&&ve.batching===!0||z.isBatchedMesh&&ve.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&ve.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&ve.instancing===!1||!z.isInstancedMesh&&ve.instancing===!0||z.isSkinnedMesh&&ve.skinning===!1||!z.isSkinnedMesh&&ve.skinning===!0||z.isInstancedMesh&&ve.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ve.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ve.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ve.instancingMorph===!1&&z.morphTexture!==null||ve.envMap!==Ce||F.fog===!0&&ve.fog!==Ae||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==k.numPlanes||ve.numIntersection!==k.numIntersection)||ve.vertexAlphas!==Fe||ve.vertexTangents!==We||ve.morphTargets!==_e||ve.morphNormals!==Ye||ve.morphColors!==xt||ve.morphTargetsCount!==kt||ve.numLightProbeGrids!==Ph(C.state.lightProbeGridArray)?je=!0:(ve.outputColorSpace!==ue||ve.toneMapping!==lt)&&(Mi=!0):(je=!0,ve.__version=F.version);let zt=ve.currentProgram;(je===!0||Mi===!0)&&(zt=Mi===!0?Ad(F,L,z,ue,lt):Gs(F,L,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,zt,ve));let ia=!1,si=!1,Di=!1,Je=zt.getUniforms(),Nt=ve.uniforms;if(he.useProgram(zt.program)&&(ia=!0,si=!0,Di=!0),F.id!==J&&(J=F.id,si=!0),ia||ee!==x){he.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Je.setValue(P,"projectionMatrix",x.projectionMatrix),Je.setValue(P,"viewMatrix",x.matrixWorldInverse);let It=Je.map.cameraPosition;It!==void 0&&It.setValue(P,tn.setFromMatrixPosition(x.matrixWorld)),it.logarithmicDepthBuffer&&Je.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Je.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),ee!==x&&(ee=x,si=!0,Di=!0)}if(ve.needsLights&&(Wt.state.sunShadowMap.length>0&&Je.setValue(P,"sunShadowMap",Wt.state.sunShadowMap,Pe),Wt.state.directionalShadowMap.length>0&&Je.setValue(P,"directionalShadowMap",Wt.state.directionalShadowMap,Pe),Wt.state.spotShadowMap.length>0&&Je.setValue(P,"spotShadowMap",Wt.state.spotShadowMap,Pe),Wt.state.pointShadowMap.length>0&&Je.setValue(P,"pointShadowMap",Wt.state.pointShadowMap,Pe)),z.isSkinnedMesh){Je.setOptional(P,z,"bindMatrix"),Je.setOptional(P,z,"bindMatrixInverse");let ft=z.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),Je.setValue(P,"boneTexture",ft.boneTexture,Pe))}z.isBatchedMesh&&(Je.setOptional(P,z,"batchingTexture"),Je.setValue(P,"batchingTexture",z._matricesTexture,Pe),Je.setOptional(P,z,"batchingIdTexture"),Je.setValue(P,"batchingIdTexture",z._indirectTexture,Pe),Je.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Je.setValue(P,"batchingColorTexture",z._colorsTexture,Pe));let Mn=V.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&G.update(z,V,zt),(si||ve.receiveShadow!==z.receiveShadow)&&(ve.receiveShadow=z.receiveShadow,Je.setValue(P,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(Nt.envMapIntensity.value=L.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Bw()),si){if(Je.setValue(P,"toneMappingExposure",B.toneMappingExposure),ve.needsLights&&fd(Nt,Di),Ae&&F.fog===!0&&le.refreshFogUniforms(Nt,Ae),le.refreshMaterialUniforms(Nt,F,fe,Be,C.state.transmissionRenderTarget[x.id]),ve.needsLights&&ve.numLightProbeGrids>0){let ft=w,It=0;for(let On of C.state.lightProbeGridArray)On.texture!==null&&(ft.textures[It]=On.texture,ft.min[It]=On.boundingBox.min,ft.max[It]=On.boundingBox.max,ft.resolution[It]=On.resolution,It++);for(let On in ft)ft[On].length=It;Nt.probesSH.value=ft.textures,Nt.probesMin.value=ft.min,Nt.probesMax.value=ft.max,Nt.probesResolution.value=ft.resolution}Fs.upload(P,Qh(ve),Nt,Pe)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Fs.upload(P,Qh(ve),Nt,Pe),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Je.setValue(P,"center",z.center),Je.setValue(P,"modelViewMatrix",z.modelViewMatrix),Je.setValue(P,"normalMatrix",z.normalMatrix),Je.setValue(P,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let ft=F.uniformsGroups;for(let It=0,On=ft.length;It<On;It++){let Uh=ft[It];oe.update(Uh,zt),oe.bind(Uh,zt)}}return zt}function fd(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.sunLights.needsUpdate=L,x.sunLightShadows.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function pd(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(x,L,V){let F=Se.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Se.get(x.texture).__webglTexture=L,Se.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){let V=Se.get(x);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,V=0){ae=x,X=L,Y=V;let F=null,z=!1,Ae=!1;if(x){let ue=Se.get(x);if(ue.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(P.FRAMEBUFFER,ue.__webglFramebuffer),ne.copy(x.viewport),be.copy(x.scissor),Ie=x.scissorTest,he.viewport(ne),he.scissor(be),he.setScissorTest(Ie),J=-1;return}else if(ue.__webglFramebuffer===void 0)Pe.setupRenderTarget(x);else if(ue.__hasExternalTextures)Pe.rebindTextures(x,Se.get(x.texture).__webglTexture,Se.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Fe=x.depthTexture;if(ue.__boundDepthTexture!==Fe){if(Fe!==null&&Se.has(Fe)&&(x.width!==Fe.image.width||x.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(x)}}let we=x.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Ae=!0);let Ce=Se.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ce[L])?F=Ce[L][V]:F=Ce[L],z=!0):x.samples>0&&Pe.useMultisampledRTT(x)===!1?F=Se.get(x).__webglMultisampledFramebuffer:Array.isArray(Ce)?F=Ce[V]:F=Ce,ne.copy(x.viewport),be.copy(x.scissor),Ie=x.scissorTest}else ne.copy(Te).multiplyScalar(fe).floor(),be.copy(Ke).multiplyScalar(fe).floor(),Ie=Xe;if(V!==0&&(F=W),he.bindFramebuffer(P.FRAMEBUFFER,F)&&he.drawBuffers(x,F),he.viewport(ne),he.scissor(be),he.setScissorTest(Ie),z){let ue=Se.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,V)}else if(Ae){let ue=L;for(let we=0;we<x.textures.length;we++){let Ce=Se.get(x.textures[we]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+we,Ce.__webglTexture,V,ue)}}else if(x!==null&&V!==0){let ue=Se.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ue.__webglTexture,V)}J=-1};function Oh(x){let L=Se.get(x);return(L.__readFormat!==x.format||L.__readType!==x.type)&&(L.__readFormat=x.format,L.__readType=x.type,L.__formatReadable=it.textureFormatReadable(x.format),L.__typeReadable=it.textureTypeReadable(x.type)),L}this.readRenderTargetPixels=function(x,L,V,F,z,Ae,xe,ue=0){if(!(x&&x.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe],Array.isArray(we)&&(we=we[0])),we){he.bindFramebuffer(P.FRAMEBUFFER,we);try{let Ce=x.textures[ue],Fe=Ce.format,We=Ce.type;x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ue);let _e=Oh(Ce);if(_e.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-F&&V>=0&&V<=x.height-z&&P.readPixels(L,V,F,z,ie.convert(Fe),ie.convert(We),Ae)}finally{let Ce=ae!==null?Se.get(ae).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(x,L,V,F,z,Ae,xe,ue=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe],Array.isArray(we)&&(we=we[0])),we)if(L>=0&&L<=x.width-F&&V>=0&&V<=x.height-z){he.bindFramebuffer(P.FRAMEBUFFER,we);let Ce=x.textures[ue],Fe=Ce.format,We=Ce.type;x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ue);let _e=Oh(Ce);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.bufferData(P.PIXEL_PACK_BUFFER,Ae.byteLength,P.STREAM_READ),P.readPixels(L,V,F,z,ie.convert(Fe),ie.convert(We),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let xt=ae!==null?Se.get(ae).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,xt);let lt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await fA(P,lt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ae),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ye),P.deleteSync(lt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,V=0){let F=Math.pow(2,-V),z=Math.floor(x.image.width*F),Ae=Math.floor(x.image.height*F),xe=L!==null?L.x:0,ue=L!==null?L.y:0;Pe.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,xe,ue,z,Ae),he.unbindTexture()},this.copyTextureToTexture=function(x,L,V=null,F=null,z=0,Ae=0){let xe,ue,we,Ce,Fe,We,_e,Ye,xt,lt=x.isCompressedTexture?x.mipmaps[Ae]:x.image;if(V!==null)xe=V.max.x-V.min.x,ue=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,Ce=V.min.x,Fe=V.min.y,We=V.isBox3?V.min.z:0;else{let Je=Math.pow(2,-z);xe=Math.floor(lt.width*Je),ue=Math.floor(lt.height*Je),x.isDataArrayTexture?we=lt.depth:x.isData3DTexture?we=Math.floor(lt.depth*Je):we=1,Ce=0,Fe=0,We=0}F!==null?(_e=F.x,Ye=F.y,xt=F.z):(_e=0,Ye=0,xt=0);let rt=ie.convert(L.format),kt=ie.convert(L.type),ve;L.isData3DTexture?(Pe.setTexture3D(L,0),ve=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Pe.setTexture2DArray(L,0),ve=P.TEXTURE_2D_ARRAY):(Pe.setTexture2D(L,0),ve=P.TEXTURE_2D),he.activeTexture(P.TEXTURE0),he.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),he.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),he.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let Wt=he.getParameter(P.UNPACK_ROW_LENGTH),je=he.getParameter(P.UNPACK_IMAGE_HEIGHT),Mi=he.getParameter(P.UNPACK_SKIP_PIXELS),zt=he.getParameter(P.UNPACK_SKIP_ROWS),ia=he.getParameter(P.UNPACK_SKIP_IMAGES);he.pixelStorei(P.UNPACK_ROW_LENGTH,lt.width),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt.height),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Ce),he.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(P.UNPACK_SKIP_IMAGES,We);let si=x.isDataArrayTexture||x.isData3DTexture,Di=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){let Je=Se.get(x),Nt=Se.get(L),Mn=Se.get(Je.__renderTarget),ft=Se.get(Nt.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,Mn.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let It=0;It<we;It++)si&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(x).__webglTexture,z,We+It),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(L).__webglTexture,Ae,xt+It)),P.blitFramebuffer(Ce,Fe,Ce+xe,Fe+ue,_e,Ye,_e+xe,Ye+ue,P.DEPTH_BUFFER_BIT,P.NEAREST);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||Se.has(x)){let Je=Se.get(x),Nt=Se.get(L);he.bindFramebuffer(P.READ_FRAMEBUFFER,T),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,q);for(let Mn=0;Mn<we;Mn++)si?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Je.__webglTexture,z,We+Mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Je.__webglTexture,z),Di?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.__webglTexture,Ae,xt+Mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nt.__webglTexture,Ae),z!==0?P.blitFramebuffer(Ce,Fe,Ce+xe,Fe+ue,_e,Ye,_e+xe,Ye+ue,P.COLOR_BUFFER_BIT,P.NEAREST):Di?P.copyTexSubImage3D(ve,Ae,_e,Ye,xt+Mn,Ce,Fe,xe,ue):P.copyTexSubImage2D(ve,Ae,_e,Ye,Ce,Fe,xe,ue);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Di?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(ve,Ae,_e,Ye,xt,xe,ue,we,rt,kt,lt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(ve,Ae,_e,Ye,xt,xe,ue,we,rt,lt.data):P.texSubImage3D(ve,Ae,_e,Ye,xt,xe,ue,we,rt,kt,lt):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ae,_e,Ye,xe,ue,rt,kt,lt.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ae,_e,Ye,lt.width,lt.height,rt,lt.data):P.texSubImage2D(P.TEXTURE_2D,Ae,_e,Ye,xe,ue,rt,kt,lt);he.pixelStorei(P.UNPACK_ROW_LENGTH,Wt),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,je),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Mi),he.pixelStorei(P.UNPACK_SKIP_ROWS,zt),he.pixelStorei(P.UNPACK_SKIP_IMAGES,ia),Ae===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&P.generateMipmap(ve),he.unbindTexture()},this.initRenderTarget=function(x){Se.get(x).__webglFramebuffer===void 0&&Pe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Pe.setTextureCube(x,0):x.isData3DTexture?Pe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Pe.setTexture2DArray(x,0):Pe.setTexture2D(x,0),he.unbindTexture()},this.resetState=function(){X=0,Y=0,ae=null,he.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};function Zl(i,e){if(e===xl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Us||e===Xr){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Us)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function id(i){let e=new Map,t=new Map,n=i.clone();return sd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function sd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)sd(i.children[n],e.children[n],t)}var ac=class extends Ln{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new oc(t,Ve.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new oc(t,Ve.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ei.extractUrlBase(e);a=ei.resolveURL(l,this.path)}else a=ei.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Bs(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ld){try{a[Ve.KHR_BINARY_GLTF]=new Dh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new yh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],A=r.extensionsRequired||[];switch(u){case Ve.KHR_MATERIALS_UNLIT:a[u]=new ih;break;case Ve.KHR_DRACO_MESH_COMPRESSION:a[u]=new Eh(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:a[u]=new xh;break;case Ve.KHR_MESH_QUANTIZATION:a[u]=new bh;break;default:A.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Tw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function mt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nh=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ee(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],qt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new kr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fr(h),l.distance=u;break;case"spot":l=new Ur(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Nn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ih=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let s=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(s)}},sh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(r,r)}return Promise.all(s)}},ah=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(r[0],r[1],r[2],qt),Promise.all(s)}},Ah=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(r[0],r[1],r[2],qt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,pt)),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},mh=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},wh=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},oc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,A=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,A,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,A,s.mode,s.filter),d})})}else return null}},Mh=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==wn.TRIANGLES&&l.mode!==wn.TRIANGLE_STRIP&&l.mode!==wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],A=l[0].count,d=[];for(let g of u){let E=new Ue,p=new R,f=new an,D=new R(1,1,1),b=new Ri(g.geometry,g.material,A);for(let v=0;v<A;v++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,v),c.SCALE&&D.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,E.compose(p,f,D));let w=null;for(let v in c)if(v==="_COLOR_0"){let C=c[v];b.instanceColor=new qn(C.array,C.itemSize,C.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(w===null){let m=b.geometry;w=new Mt,w.name=m.name;for(let _ in m.attributes)w.setAttribute(_,m.attributes[_]);for(let _ in m.morphAttributes)w.morphAttributes[_]=m.morphAttributes[_];m.index!==null&&w.setIndex(m.index),w.morphTargetsRelative=m.morphTargetsRelative;for(let _ of m.groups)w.addGroup(_.start,_.count,_.materialIndex);m.boundingBox!==null&&(w.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(w.boundingSphere=m.boundingSphere.clone()),w.drawRange.start=m.drawRange.start,w.drawRange.count=m.drawRange.count,w.userData=Object.assign({},m.userData),b.geometry=w}let C=c[v];w.setAttribute(v,new qn(C.array,C.itemSize,C.normalized))}ht.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ld="glTF",ta=12,rd={JSON:1313821514,BIN:5130562},Dh=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ld)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ta,r=new DataView(e,ta),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===rd.JSON){let l=new Uint8Array(e,ta+a,o);this.content=n.decode(l)}else if(c===rd.BIN){let l=ta+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Eh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=vh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=vh[h]||h.toLowerCase();if(a[h]!==void 0){let A=n.accessors[e.attributes[h]],d=zs[A.componentType];l[u]=d.name,c[u]=A.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,A){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let E=d.attributes[g],p=c[g];p!==void 0&&(E.normalized=p)}u(d)},o,l,qt,A)})})}},xh=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bh=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},cc=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,A=u*u,d=A*u,g=e*l,E=g-l,p=-2*d+3*A,f=d-A,D=1-p,b=f-A+u;for(let w=0;w!==o;w++){let v=a[E+w+o],C=a[E+w+c]*h,m=a[g+w+o],_=a[g+w]*h;r[w]=D*v+b*C+p*m+f*_}return r}},Lw=new an,_h=class extends cc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Lw.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ad={9728:wt,9729:St,9984:fo,9985:Ns,9986:Gi,9987:gn},od={33071:dn,33648:ds,10497:ui},$l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rw={CUBICSPLINE:void 0,LINEAR:yi,STEP:Ci},eh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Iw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Oi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),i.DefaultMaterial}function Ki(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Nn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pw(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let A=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(A)}if(s){let A=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(A)}if(r){let A=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(A)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],A=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=A),i.morphTargetsRelative=!0,i})}function Qw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nw(i){let e,t=i.extensions&&i.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+th(t.attributes):e=i.indices+":"+th(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+th(i.targets[n]);return e}function th(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ch(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ow(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Uw=new Ue,yh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Nr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new zr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ki(r,o,s),Nn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ei.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=$l[s.type],o=zs[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new _t(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=$l[s.type],l=zs[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,A=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,E,p;if(d&&d!==u){let f=Math.floor(A/d),D="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,b=t.cache.get(D);b||(E=new l(o,f*d,s.count*d/h),b=new Bi(E,d/h),t.cache.add(D,b)),p=new Ai(b,c,A%d/h,g)}else o===null?E=new l(s.count*c):E=new l(o,A,s.count*c),p=new _t(E,c,g);if(s.sparse!==void 0){let f=$l.SCALAR,D=zs[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,v=new D(a[1],b,s.sparse.count*f),C=new l(a[2],w,s.sparse.count*c);o!==null&&(p=new _t(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let m=0,_=v.length;m<_;m++){let Q=v[m];if(p.setX(Q,C[m*c]),c>=2&&p.setY(Q,C[m*c+1]),c>=3&&p.setZ(Q,C[m*c+2]),c>=4&&p.setW(Q,C[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let A=(r.samplers||{})[a.sampler]||{};return h.magFilter=ad[A.magFilter]||St,h.minFilter=ad[A.minFilter]||gn,h.wrapS=od[A.wrapS]||ui,h.wrapT=od[A.wrapT]||ui,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wt&&h.minFilter!==St,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(A=>A.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(A){return new Promise(function(d,g){t.parse(A,d,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(A){l=!0;let d=new Blob([A],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(A){return new Promise(function(d,g){let E=d;t.isImageBitmapLoader===!0&&(E=function(p){let f=new Bt(p);f.needsUpdate=!0,d(f)}),t.load(ei.resolveURL(A,r.path),E,void 0,g)})})}let u=h.then(function(A){return l===!0&&o.revokeObjectURL(c),Nn(A,a),A.userData.mimeType=a.mimeType||Ow(a.uri),A}).catch(function(A){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),A});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new xs,Jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new fi,Jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Oi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ve.KHR_MATERIALS_UNLIT]){let u=s[Ve.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let A=u.baseColorFactor;o.color.setRGB(A[0],A[1],A[2],qt),o.opacity=A[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(A){return A.getMaterialType&&A.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(A){return A.extendMaterialParams&&A.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=$t);let h=r.alphaMode||eh.OPAQUE;if(h===eh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===eh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ot){let u=r.emissiveFactor;o.emissive=new Ee().setRGB(u[0],u[1],u[2],qt)}return r.emissiveTexture!==void 0&&a!==Ot&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,pt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Nn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ki(s,u,r),u})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return cd(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Nw(l),u=s[h];if(u)a.push(u.promise);else{let A;l.extensions&&l.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?A=r(l):A=cd(new Mt,l,t),l.mode===wn.TRIANGLE_STRIP?A=A.then(d=>Zl(d,Xr)):l.mode===wn.TRIANGLE_FAN&&(A=A.then(d=>Zl(d,Us))),s[h]={primitive:l,promise:A},a.push(A)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Iw(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let E=h[d],p=a[d],f,D=l[d];if(p.mode===wn.TRIANGLES||p.mode===wn.TRIANGLE_STRIP||p.mode===wn.TRIANGLE_FAN||p.mode===void 0){let b=r.isSkinnedMesh===!0,w=E.hasAttribute("skinIndex")&&E.hasAttribute("skinWeight");b&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=b&&w?new fr(E,D):new Dt(E,D),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(p.mode===wn.LINES)f=new Pi(E,D);else if(p.mode===wn.LINE_STRIP)f=new Ii(E,D);else if(p.mode===wn.LINE_LOOP)f=new gr(E,D);else if(p.mode===wn.POINTS)f=new mr(E,D);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(f.geometry.morphAttributes).length>0&&Qw(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Nn(f,r),p.extensions&&Ki(s,f,p),t.assignFinalMaterial(f),u.push(f)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ki(s,u[0],r),u[0];let A=new rn;r.extensions&&Ki(s,A,r),t.associations.set(A,{meshes:e});for(let d=0,g=u.length;d<g;d++)A.add(u[d]);return A})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yt(Vt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ui(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Nn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let A=new Ue;r!==null&&A.fromArray(r.array,l*16),c.push(A)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new pr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,A=s.channels.length;u<A;u++){let d=s.channels[u],g=s.samplers[d.sampler],E=d.target,p=E.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,D=s.parameters!==void 0?s.parameters[g.output]:g.output;E.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",D)),l.push(g),h.push(E))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let A=u[0],d=u[1],g=u[2],E=u[3],p=u[4],f=[];for(let b=0,w=A.length;b<w;b++){let v=A[b],C=d[b],m=g[b],_=E[b],Q=p[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let B=n._createAnimationTracks(v,C,m,_,Q);if(B)for(let I=0;I<B.length;I++)f.push(B[I])}let D=new Qr(r,void 0,f);return Nn(D,s),D})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],A=l[2];A!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(A,Uw)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,g=u[0];h.pivot=new R().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ds:l.length>1?h=new rn:l.length===1?h=l[0]:h=new ht,h!==l[0])for(let u=0,A=l.length;u<A;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Nn(h,r),r.extensions&&Ki(n,h,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new rn;n.name&&(r.name=s.createUniqueName(n.name)),Nn(r,n),n.extensions&&Ki(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let A=c[h];A.parent!==null?r.add(id(A)):r.add(A)}let l=h=>{let u=new Map;for(let[A,d]of s.associations)(A instanceof Jt||A instanceof Bt)&&u.set(A,d);return h.traverse(A=>{let d=s.associations.get(A);d!=null&&u.set(A,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}mi[r.path]===mi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(mi[r.path]){case mi.weights:h=jn;break;case mi.rotation:h=Zn;break;case mi.translation:case mi.scale:h=pi;break;default:switch(n.itemSize){case 1:h=jn;break;case 2:case 3:default:h=pi;break}break}let u=s.interpolation!==void 0?Rw[s.interpolation]:yi,A=this._getArrayFromAccessor(n);for(let d=0,g=c.length;d<g;d++){let E=new h(c[d]+"."+mi[r.path],t.array,A,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),a.push(E)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ch(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Zn?_h:cc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fw(i,e,t){let n=e.attributes,s=new cn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){let h=Ch(zs[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let A=t.json.accessors[u.POSITION],d=A.min,g=A.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),A.normalized){let E=Ch(zs[A.componentType]);c.multiplyScalar(E)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new jt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function cd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=vh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ge.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`),Nn(i,e),Fw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Pw(i,e.targets,t):i})}var hd=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var D=new Uint8Array(f.length),b=0;b<f.length;++b){var w=f.charCodeAt(b);D[b]=w>96?w-97:w>64?w-39:w+4}for(var v=0,b=0;b<f.length;++b)D[v++]=D[b]<60?n[D[b]]:(D[b]-60)*64+D[++b];return D.buffer.slice(0,v)}function c(f,D,b,w,v,C,m){var _=f.exports.sbrk,Q=w+3&-4,B=_(Q*v),I=_(C.length),O=new Uint8Array(f.exports.memory.buffer);O.set(C,I);var W=D(B,w,v,I,C.length);if(W==0&&m&&m(B,Q,v),b.set(O.subarray(B,B+w*v)),_(B-_(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],A=0;function d(f){var D={object:new Worker(f),pending:0,requests:{}};return D.object.onmessage=function(b){var w=b.data;D.pending-=w.count,D.requests[w.id][w.action](w.value),delete D.requests[w.id]},D}function g(f){for(var D="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),b=new Blob([D],{type:"text/javascript"}),w=URL.createObjectURL(b),v=u.length;v<f;++v)u[v]=d(w);for(var v=f;v<u.length;++v)u[v].object.postMessage({});u.length=f,URL.revokeObjectURL(w)}function E(f,D,b,w,v){for(var C=u[0],m=1;m<u.length;++m)u[m].pending<C.pending&&(C=u[m]);return new Promise(function(_,Q){var B=new Uint8Array(b),I=++A;C.pending+=f,C.requests[I]={resolve:_,reject:Q},C.object.postMessage({id:I,count:f,size:D,source:B,mode:w,filter:v},[B.buffer])})}function p(f){var D=f.data;self.ready.then(function(b){if(!D.id)return self.close();try{var w=new Uint8Array(D.count*D.size);c(b,b.exports[D.mode],w,D.count,D.size,D.source,b.exports[D.filter]),self.postMessage({id:D.id,count:D.count,action:"resolve",value:w},[w.buffer])}catch(v){self.postMessage({id:D.id,count:D.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,D,b,w,v){c(r,r.exports.meshopt_decodeVertexBuffer,f,D,b,w,r.exports[l[v]])},decodeIndexBuffer:function(f,D,b,w){c(r,r.exports.meshopt_decodeIndexBuffer,f,D,b,w)},decodeIndexSequence:function(f,D,b,w){c(r,r.exports.meshopt_decodeIndexSequence,f,D,b,w)},decodeGltfBuffer:function(f,D,b,w,v,C){c(r,r.exports[h[v]],f,D,b,w,r.exports[l[C]])},decodeGltfBufferAsync:function(f,D,b,w,v){return u.length>0?E(f,D,b,h[w],l[v]):a.then(function(){var C=new Uint8Array(f*D);return c(r,r.exports[h[w]],C,f,D,b,r.exports[l[v]]),C})}}})();var ut={lo0:2.7,lo1:3.15,la0:48.735,la1:48.915,nx:225,ny:141,min:38.9,scale:.1,b64:"7QIvAuQBtQGgAWkBWAEVARwABwADAAMABAAEAAsAHQAwAFQAVwBiAD4AmwDFAIsAlgCfALgAxwDOANoA2QDFAOIA6QDpAOIA2ACNAEIAIwAZABgAFAAxAGMAxwAHARoBSwFxAbQBlwFGABgALgA4AEoAXABcAFgAWwBcAGMAcgByAGUAcwBeAG4AbABoAGEAMAA2AD4APAA1AE4AoQB3AfUB6AKFA78DwwPHA9MD3QPgA+AD2QPIA7wDqgOKA2IDEwPPAtkCIgNhA5MDsQPKA+ED9wMBBAoEHAQmBB0EIQQsBDoEOAQzBB8EFAQpBCUEJQQ4BEoEQwRiBHIEbwSeBMcExgTQBN8EBwUUBREFBwX8BOkEswSOBIMEoQTFBAEFGQUPBfsE4wTgBA4FJgUqBTMFOQU8BT4FSgURBewE5gTtBDYFNQUeBQsFBgUVBfkE0QTEBMoEsgSeBLoEvgS3BLMEnASXBHkEfgSbBJ0EawTiA7cDlAPtA0MEYwRkBI4EmAR5BGIEaQRkBHQEXgSJBI0EVgQ2BDQESARaBHcEmQTQBNcEswSsBLgExwTJBLMEeARUBDIEKgQUBA0E+QPQA3UDSgPSAkUC1AHFAawBZgEzASgATQAEAAMAAwAEAAMANQBCAFMAaABMADQAZwCjAHAAfwCaAMEAwgDOAOEA3ADRANwA7AD3AOsAyABOACIAHAAZABwALwBLALMA+wAfAUoBcAGeAcIBuAEKATYAFgArADYAQQBOAEoATgBRAGcAZABfAGcAZQBfAGIAZgBdADQAHgAdADsAPQBIAFsAzgCBATUCywKDA+UDzgPgA9kD5APdA9oD3gPIA7cDpQN9A1EDEAPhAu4CNwOGA6QDzAPWA+oD/QMNBBgEJgQoBCEEIQQxBD4EQQQ+BDIEKgQ2BDsESAROBG8EZwR3BJwEkgSqBN8E6gTxBPsEEwUbBRIF8wTgBMgEyATNBJYEsQT9BBIFGAUWBQQF+QQBBQMFIAUpBSwFJwUlBSQFMgUzBTEF9wQTBUgFPwVDBTwFKwUTBeME3gToBOIE0QS4BMgE3ATLBLgE1ATDBJoEqQS0BLgEnQROBBwE+QMUBE8EewSUBKYEqgSUBI8EpASrBLMEpQSLBHMETwRbBEoEXARmBIMElwTTBLMEsgSfBJ8EqgTHBOEElQRaBDgEJwQmBB0EEAS+A2ADiQNhAw0DfgLzAeEBzwEvASMARQAHAAQAAwADABgAMAArAE4ANgAxADoAQwBoAFIAYgCMALMAwADSANMA2wDYAOYA9QABAfwAyAA2ABoAFwAdACoATgB9AOsAEwE9AX0BwQHrAQ4CFAKQAVIANwAXADUANQA9AEMARABUAFcAXQBWAFgAXwBYAFIAVwBIADMAHgAiADcARQBBAFwAEQGtAaoCYwOUA8sD2QPlA+oD4APSA9ID2gPIA7MDowOCA0wDHwMFAwQDHANlA5EDqQPMA+YD+AMCBBUEHgQWBBIEFwQrBDoERARIBEQEQgRJBGAEagRuBIoEkQSEBLkErgS6BNME/QQIBRcFIAUYBQQF+ATjBOoE8wTgBNME4gTqBAAFGgUcBQcFBAUZBR8FLAUuBSgFGwX8BPkEDgUWBTcFRgUXBS4FIAUuBUEFSQUkBQ8F+wT7BPEE1gTUBOgE7wThBN0E7ATPBMEEyATCBMQEwgSJBIEEXARLBHsElwSyBLsEuQS0BLEEvwSxBJ8EgARqBFwEdAR3BG0EkQSuBJYEwQTVBMIEzAS0BI0EngS8BM8EcwRaBE4ETQRFBE4EJgS9AzMDfwN2A2QDOwMoA+QBdgF9ACEATAADAAMAAwATAAgAKgAKAC0AEAAlAAgAEwAzAE4AZgCAAKAAsgDJANAA1ADrAPcABAEGAf4AuAAuABoAIwAsADsAawDCAAcBKwFaAaUB+QFPApACoALiAQMBcQA1ADIAMwA0ABYAGQAWAC8APQBMAFoAWgBSAEwAXQBWAB8AJwBGAD8ATAA2AIEALgE2AgQDjwO1A8gD1QPTA9UDywO4A7QD0wPQA8QDswOTA1MDOgM2A00DSgNGA2ADfwOtA8sD4wP5AwsECwQJBAYEDQQaBCkEPgRQBFwEVgRcBHYEiASOBKIEtQSsBLkEyATDBNsE/AQZBRoFIAUcBRYFDAX7BP8E9gTfBOoE+AT7BP8EIAUjBRMFEwUmBSgFKgUgBREFGwULBfAEEAUmBTUFGgXeBAUFCAURBSwFTgVFBS8FEgUIBfME4AT0BAUFBQXwBOYE9gTfBOoE0QTOBNUE2QSoBMgElQRtBJoEvATGBM4E0ATOBNcErwSSBJAEkwR7BGMEkQSOBI0EsgTcBOcE4gTUBNUEzASwBI8EkgSiBMIEjwSUBHUEhgSLBGkEEASxAxcDUgNqA2oDYwOwAqcBQgEiABsAUAAGAAMAAwAYAAkAGwAjABoACwAIAAsADAAOADYAPwBwAIEAhwCfAM4A8gDPABEBGgEjAQQBmAAfACAAIgA5AFgApgD4ABABOgFuAaoBEAJjAp8CrwJKAqABNQGlADEANQAvADIANgA5ADoANQAXADkARgBzAEYARQBBADsANAA7ADwANgA+AKkAfgF2AmEDkQOdA74DxgPJA7IDnwN2A3gDugPKA8YDyQOqA3oDaANoA4EDaQNUA3QDjwObA7QD1QPsA/gD9QP+AwUEEwQpBDYERARQBGUEbAR1BIQEnASsBLoE1AS+BNME2gTjBAAFFAUZBRgFFgUXBRQFDwUHBQIF8QTgBAIFBwUMBQsFJQUtBSgFJgUoBSUFIgUcBe8E6AT1BPkEIQUgBSwFKwX+BOQE+QQFBSQFQwU2BTgFFgX8BPgEAwUSBRgFEgX+BPgEGAUVBQwF9gToBPEE9QTdBKUEfwSTBLkEuQS9BMMEzQTfBN0EtASjBK0EjgR9BGwElAS0BLYE1gTgBMcExQS/BKsEsASyBJAEgASPBLIEmQSIBHoEaARlBEsEEwSJA+QCugLjAl0DYgN0ApcBVAEfAAUAAwAHAAsADABCACIACQAHABgACAALADsACQASAAoABgAQAFMAUwB3AKwA7gAaAdkANQE2AS0BegAaACsANQBMAG8AogDuABgBQQFwAa8B/AFXAo0ClwJ/AkEC9AGyATcBMwA1ADAAMAAyADIAMwA1ABUANQAiACEAIAAgADoAOgA6AEAARwBLANMAsQFcAvwCawOTA5cDpAOsA44DJAP3AmwDugPJA+AD0AO1A5wDlwOQA5ADUAPkAk4DNQN8A8AD5wPkA+ED6gMABBAEIwQ6BEgEUARdBG0EewSNBJ8ErwTVBOgE4gTiBN0E5gTjBP4EEwUXBREFBAUMBRAFCwUFBfsE9QTnBAUFEgUXBRsFLQU0BTEFKQUkBR4FIgUdBQUF9wTfBAUFGAUKBR8FHAX7BNYE6wQABTYFKwUSBSEFHAULBQoFAQUCBQQFDQUWBRQFIwUgBQsF9gQBBQcF7gTYBNMExgS8BK0EswSzBLQExATiBOcE3QTRBNMEtQSJBG4EhgStBNMEygS7BKIEowSwBJAEiwSmBIgEdgSfBLgEpQSPBHgEXQQ9BCkE+gNVA6gClgKxAiQDRwOEAqcBPQElAAwABAAEAAgABwAEAB0ADAAHAAgAGgAhAAgABgAGABUAEwAjACMANAAyADsAaADUACcB9ABaAVIBaAAgAC4AQwBPAIAA3AD+ACABSgF+AbsBAwJVAnUCbAI+AjYCAAKvAX0BVQA3ADUANQAzADQAKgAyADkANgAyACEAIAAhACIAIAAbAEoAVACOAEYBmgHuAYICPANqAzADfgOQA24DzAKvAlwDxwPdA9cD1QPKA70DtQOoA5EDDAN+Ao0CnQI5A7gD5gPfA70D3AMJBBUEGgQuBEwEVgRsBHwEggSXBLYE0ATNBNUE3ATtBO8E9wT5BAoFEAUQBQoF+gQDBf8E/QQABQUFAAX1BPMEDwUeBSYFMgUyBSoFGQUDBQMFDwUdBQ0FAAXpBOEEAAUKBQ8FDwX8BNgE6wQMBS8F/ATwBP4EDgUTBf4E8gTkBOUE7QQJBQsFHAUcBQMF1QTeBP8E9ATZBM4EzwTBBLgEtAStBKQEqwTDBNMEyATaBOQE2gSZBHIEpgTRBL8EoASUBI8EigSoBJMEdASUBHUEYgR4BIcEiAR8BIcEcwROBBAErAMMA2ICTwJtAsAC/gINAn4BAAE9ABAABAAFAAUACAAOACAACgAIAAgABQA4AAYABQAGAAYAFwAVABIADQAQAA0ADQAaAEsAGwEEAXQBbQAgADUATgBeAJsA9gAVASsBTAF+AbUB/QFCAlIC2wGiAY4BeAFEARMBSQA5ADcANABBADUAMAAyADkANAA0ADUAIQAhACIAIAAdADkAUAB0AOoAHQEJAbQBjQKxAooCIQN7A0EDrgLmApAD1wPwA+0DuwOeA5ADiQN5A0wD0QKBAnsClgLcAn8DwQPEA4IDyQPpAwAE/wMcBD8EVAR2BIQEkQSaBKcEoASaBKcEswTQBOME6QT4BP0E+AToBAAF8ATrBOsE5wT2BAkFCgUFBfgEDgUmBTMFMwUrBRsFAAXrBOQE9gQCBQAF8wTmBM4E/QQIBfkEBQXxBNUEAAUuBfYE7ATQBNcE7gQSBRAFAwX1BOwE1wToBPsEEQUJBfIEzQTKBOoE8wTqBOAE2ATNBMIEuwS6BLIEngSyBLoEswTCBNUE0ASrBIEEvQTCBKYEkASkBIoEdgSABIIEawRwBGYETQRYBFsEWwRMBFYEXwRLBAQEiwPsAjoCHwJZAsYCHwMAAkYB4ACmABoAAwAKAB8ALwB9AAcABQA1AAoACAAFAAYABQAeABAAGgAWABoAGwAaABwAFwAYABsAFwA6ARQBnwAoADsARgBsAKEA/AAfATQBVQGHAbQB+AEDAoMBwACUAKcAvwDUAKMASgBRADsAOQA1ADMAMgA1ADkAMAA1ADQAIAAhACEAcwA+AEQAnACwAKEAyQAWASIBTQF8AdgBBAJpArICVQLgAqcD6APZA9MDdAP1AgEDOAMRA/4CuwKAAmsCdwLFAjwDnwNmAykDfwPHA9sD2gMLBDAESgRYBGkEcARxBDcEHAQKBAEEKASBBIQEpgS4BLoEzwSzBM8E7QTXBNYE5AT3BA0FFQUVBQ4FEwUlBTQFKwULBREFCQX9BOYE3ATsBOoE4QTZBNoEBAX1BOEE8ATYBPQEGgUnBS0FFwXvBNIEzATwBAYFCQX+BO8E1wTMBN4EBwUABc0EwAS4BMQE3QTsBOcE3wTLBL4EtAS1BLQEowScBKsErgS8BMQE3ATcBKoEwQSsBLIE1gTDBJwEfgRqBF0EUQROBFAEPwQ7BDwEPwQuBDMENwQgBOQDQQO4AiMCPAKAAkEDPwN0At0BTgE+AUQAHgACADsAQABLAAcABQAzAAEABAAMAAAABAACAA4ABAARAAsAIAA1AC8AKgAUAAMAFwAgAIYBGgE+ADgATABnAJ0A7QAVATEBVQGDAcUB2QEnAVEAQAA9AD8AUwBnAHAAVQA3ADsANgAzADYANAA5ACsAOgAzADUAIQAiAH4AGQA3ANgAOgFIARkBTQGOAcQBoQGvAcsB+AEfAhICeAJPA8AD0wOyA5EDAgO9ApIC0gK+ArkCnAJ7AlcCfAKmAgoDKQMTA+ICFAMrAx0DiQPnAwsEHwQhBDgE/wPVA6gDfgN0A30DtAPUA/EDOgSFBIQElASIBKsE2QTVBL8E5AQDBRQFGgUiBSIFKQU0BTkFNAUVBfYEBQUNBfUE2gTRBMQEzgS3BOQEAAXnBNME0gTfBBIFEgUNBScFFAX2BNkExQTMBMkE5QT8BPAE4gTQBMkE/wT5BNEEsASpBJsEugTEBNwE4wTYBMgEtgSlBJ4ElQSXBK8EwgTSBNUE7AQCBe4EywS9BM8E3gTPBK0EggRnBH4EbARoBFMESwQ9BDYERwRJBDAEIAQMBMcDQAPMAgkCVwLZAmkDYQMmA4sCwwGRAXYBlQBvACEAHwAcABsAAwAAACMAKQBHAEAAWwA0AEoAgQCJAGcAbwBdAFIASAAwABwAGAAXAPoAbAGpAKgAtABgAKQA9QATAS0BUwF5AakBfwFRADgAOQA2AHIAQwBGAFkAWgBDADgAOAA3ADkANAA6ADUANAA2ACAANgA5ADsAPQB9AJMBswHBAa4B4AEfAlACZQJkAnUCoALPAvYCUwOaA7kDsgMXA+ECvQK0An0CkAKTAosCZAJIAk4CjQKyAtYCzwK5AqcCrQKYAq0C/wKuA9oD2QPGA40DUwNKA1oDgAOiA6UDjAOeA6YDvwPyAyEEXwRTBHIEngSlBLEE6QT4BP4ECAUbBSMFLAU8BToFLQURBfkE3gTrBPsE7gTVBMYErgTJBO8E8ATcBMgExgTpBA0FBgX3BBsFAwX5BPEE0wS+BLUEyATvBPEE6QTaBL4E8gTrBNgEzAS7BKQEmgSrBNQE6gTmBNkExAStBJkEiASXBKwEwATaBO8E+AT+BOwE4ATIBL8EyQTEBKkEigSYBKEEnQSOBH4EbQREBDsEVQRPBDcENAQsBAcEmgMGA7oCngJLA14DWAMvA+0CXAIPAu0BXwGIAeEAogCLAGUAYgCVAKEA3QD/ABYBLgE8AVEBQwESAcsAlwByAGEAUgBBADEAHQAIAFIAmAGQAC8APABKAHoAmAD3AAwBOwFbAX4B5QA4ADgAQQBKAE0AOAA8AEAARQBPAEAAOgBEAEYAQQA7ABwAPgA9ADsAPwA2ADkAeACjAd4BCQIiAigCRQJ2ApoCzwLqAgEDFwM5A2kDiQOUA6wDmQMQA7MCjQJnApMCjwKTAp4CpwJhAjsCnwLAAqACaQJVAmkCbQKDAr0CHgNyA54DoQN6AxwDRQNkA5AD1QP+A/8D3gPmA98DBQQrBAcEGAQ1BEwEXASGBLsE5ATaBNoE8AT/BBAFHwU3BTAFGwUOBQIF7QTSBN4E8QTjBMcEpgTEBNsE3QTNBLwE3wQFBQsF9wTwBAEF4ATXBOkE6wTPBLgEvATYBOsE3gTFBL8E8wT1BOYE2ATIBLwEpgSXBLME4ATkBNoEzQS3BK8EjgSPBLAEwwTZBOYE3wTfBNsEyATLBLoEqAS/BLkErAS4BLMEbwRhBFkEYQRNBFQEXwRYBEAEUgRWBCoEAQSsA08DwgIrA0ADMwMOA+8CvAKMApgCLAKhAoMC7AGfAWUBgAF9AXgBigHfAfEBJAIDAucBowF1AUUBBgHGAHQAXQBSADoAdgAIACMAowFTATsAOwBMAGAAewCfALkA4wCoAJgAXgA4AEQAQwBGAEQAPABBAEcARAA8ADoAOwA9ADwAPwBLAEEAQQAVADoAFwBGABcB3wHPAQwCUwJ3AoMClQK+AuoCEgMuAzMDTwNeA3IDfAONA5ADlwNdA8sC2ALOAgcD6ALYAuoCrQKPAhYCeQKIAlsCKQIxAk0CaAJ+AsQCugL0AjgDAwMDAw8DeAO5A9oDCgRFBE4EKwRCBDEENwRrBG8EVgR0BH4EewSMBMMEzATBBMIEzATqBPMEEgUbBR8FCgXzBP0E+wThBMcE2wTgBMgEpASiBL4EwASyBMwE8wT4BAMF6ATqBPEE2wTKBNcE6QTdBLsEpQS5BN4E0AS0BM0E8gTzBNUEwwTPBMIErwSWBJMEtQTQBMwEuwS2BKcEiwSIBLIEwwTkBNAEswS3BM4EvwS7BLkEoQSbBLQEsQSpBJsEVQRTBIEEbwRkBGQEdgR3BFIEaQRnBFgEMwQqBP4DJQLYAgID6gLGAq0CmwKjAtMCugKwAtUCygJZAosCgAJtAhQCnQLHAhQD+wLAAmkCJwL2AdMBiAHwALMAbACJAEIAHAACABoArgG+AfcAMAA8AE8AWABYAGUAawB0AE4AQABEAFsAWQBMAEwAWABZAEgAOQBGADkAPQA6ADoAQwBeAGUAdACeAAABhQHgAdsBsQHQATgClQLAAswC3AL6AiIDMgM/A0EDSwNaA2IDXgNoA4sDlgOfA3YDcQNqA3IDWANGAwsDjwJSAggCFQISAiACOgJ9ApgCogKaAqACrgK9As0C/AIQA08DzwMHBDUEPwR1BGIEawR5BGIEZwR1BKwEjASyBKcElgSSBKMErQS4BLkEwQTTBOsEAQX6BAkFBwXpBOUE6wTfBMUEyQTOBMkEvgSEBJ4EmwS2BNwE7QTlBPgE2QTgBNgE2QTEBM0E6QTeBLUEkASyBN4EyQSrBM0E1QTkBNUEuASqBMMEtgSiBHYEkwS6BMYErQSZBJMEggSmBNIE6AT1BNQEowSgBLUEpwSvBLQEqgSQBJkErgSoBKcEtQSEBJkEdQSCBHQElQSYBGsEkQSYBJcEUgR4BDsEFAKYAnECegJrAnECpAK8AsUC0QLNAtIC4ALiAtUC7gITAzIDVANRA0YDLgMEA9YCrgKAAi4CwgFLAeQAjgBWAEMAIwAHAB0AzAFOAq0BuwAxADkAQABKAEQASgBPAFgARABfAFQAWABkAIYAfgCkAFwAUABQAD4AOwA2ADkAOgBLADcAcgDYAEABhQGeAYIBhQHQAUYCvwL5AhUDGwMmAykDMAMjAyEDLAM1Ay8DKANOA3cDmQOiA6YDqQOqA50DSQNfAwYDgQINAuABIAI9AocCmwLOAv4CBgP6Av4C8QLrAvsCPwN6A5gDBQQ/BHQEewSeBHsElQSZBIsEqASpBMkErQTDBLkEvASoBK0EtQTBBNEE2ATpBPAE6wTgBOoE/QTeBNEE1ATRBLsEugS6BLwErgSbBI4ErATEBNYE0gTWBOQEygTXBMEEygS6BL4E0ATVBLwElwSzBM8EvwSjBMUEwgTMBM0EugSbBJwEtQSgBIIEfwShBL4EsAScBIYEkwS0BNYE6AS9BMAEpASOBJMEhQSgBKcEmgSKBKYEpwSoBJ8EqwSrBJcEjgSSBJEEpgSjBI4EnASUBI0EkQSPBIQEqgHeAdABCQJKAowC1gLlAtwC3wLjAuYC7wL/AgcDEAMqA0kDTgNJAzQDGAP2AuEC2QKtAlIC5AFeAe4AfQBQADcAFgAJAB0A1AGgAlQCnQHZADgANABBAEcASwBlAFAATwBZAFYAawCgAOMAxAAVAf4A+QBtAEAAPgA7ADwAPQAkADgAOAB1AN0ADgEuAUABtgEVAosC5QIeAy0DJgMOAwIDBQP2AuoC/ALyAuYC3QInA2kDgAOSA5wDowOiA40DcwNRAwwDngIRAuIBXgKbAtgCBAMxA1UDbANkA18DWAMlAzIDegPLA/ADFgRYBJAErgSvBKQErgSmBKMEvATPBNQE0wTOBMkEyQTABMIEzwTaBOQE7gT0BOoEzATBBMsE2wTQBLkExwTFBK4ErASuBKcEqASZBJcEvQS/BL8EtwTVBNgEvwTWBLgEugStBKoEwATGBKwEigSoBL8ErgScBMoEuwSxBLgEuQSdBHYEmQSiBJAEcwR/BKgErgSfBIcEfgScBMoEzgSbBIAEmgSNBHwEdgSZBKEEjARxBKwEpASaBJgElQSgBKgEsgSuBKIElwShBKIElASDBIMEgASMBJAEVAGMAc4BEAJYAq4C9gIFA/oC6gLrAvACAAMXAzcDNgM6AzoDOAMfAwcD9QLeAs0CvwKZAkoC5gFgAZsAggBUADIAGQAIACgA2wG7ArECPgKzAU0BogBmAFYAYgB7AJMArgCtANkADwFOAVABHwF2AXQBiwFgAaQAUAA+AEcAPwBAADoAOwA7AJ4A4QAqAV0B1AFHAsYCAgMeAxsD+ALGArkCvwKsApsCmgKTAoUCjALyAjoDZgOEA5ADigODA2cDPwMlA/kCkQIDAt4BXAK/AgIDXgOAA5sDvwO0A7IDpAOPA6MD2AMRBD0EXQRvBIoEqAS5BLgEuQS4BLYEwQTPBNME0gTQBNIE2gTYBNgE4ATmBOoE8AT3BPEE5QTMBLcEvATBBKcEtAS6BKkEjQSrBJMEkgSIBJQEtgSuBK4ErAS+BMoEsAS4BKsEoQSoBJUEpASuBJQEeASaBK4EnASqBL8EtgShBKoEoASpBIoEcwR4BJIEcwRmBIwEqwShBJMEcwSbBL8EuAR2BFoEZAR1BHAEbwR2BJEEgAR1BKgElARzBHMEiwSRBJ0EpASlBKEEhwSEBJUEjQR3BHkEcAR3BIcEUAHCAQECLgJoAroC8gL+AgADDgMIAxMDGwM1AzoDPgM1Ay0DHgMQAwQD8gLcAr0CmQJ2AjsC9QGDASQBkwBPACoAFgAVADkA9AHDAuICxwJXAgUCvwF6AXEBTQG2AGcBXQFPAXcBpQHIAbQBbAGxAcgB2wHHAUsBjgBJAEAAVwBCAD4APwA6ADoAxQBsAcIBBgKBAuICBgMIA+QCrgJgAlkCXAJDAjkCOQImAjwCggLYAhgDWQN2A3gDWQMzAwwD2AK+AtICWgLIAf4BbwLiAlADjQO9A9wD8AP7A/QD8AP1AwgEGwREBHEEgQSKBJUEqgS4BL4EugS8BLoEuATGBMgExwTGBNYE3QTaBNYE1wTdBN0E4ATzBO4E3wTTBMEEswSoBJ8EmwSVBIgEgwSKBIEEcgRtBHcEmgSjBJ8EmwSnBLgEowSQBJkEhQSjBJkEigSVBH4EcwSXBKYEjwSuBKwEoASkBKUEgASdBJ8EhgRkBIMEhARmBIgEowSfBJQEeQSaBKgEqgS6BJMEdgRPBFQEZwRbBHYEgwRnBJAEnARpBF8EegSABHQEjASWBJEEgwRuBIQEfARsBGwEaQRvBIMEVwHUASYCZgKLAqgCywLgAvkCDwMIA/cCAQMVAx0DIgMQAw4DBgPsAvsC9gLiArkCgQI2AukBvwFgAf0AiABFACEADgAZANUAFALJAgcD+QLbAnECQQIfAuMBZgFIAbwBvwHFAdkB/QEQAuwBzQH6AQUCEwIAArQBUgGJAEoAPQA+AEMAPwA/AD4APACzAH8B9AGAAuUC5AKoAnYCSQIGAtoB8AHcAd8B1wH4AS0CmwLtAiUDSgNUA0YDDwPUAq4CjwKzAq8CLQKkAUYCsAIGA3QDtQPiA/cDAAQVBCYENgQ2BEMEWARlBIkEiASaBKQEsQS5BMIEwQS5BLAEqQSwBLoEsQS/BMkE2QTYBMkEwwTIBMkE1QTiBOcE1ATVBM4EwQS+BLkEsgStBKMEjASLBIcEfgR2BGIEYwR7BIIEfQSKBJkEiQR8BIgEcQSQBJAEcwR8BG8EdwSVBJkEiASnBJgEjAStBKkEewSHBJwEkAR6BFsEeARdBHoElQSaBIgEdASIBJ0ElQSyBKUEhAReBEIEWwRTBHEEcQRiBJEEkgSDBE0ESgRgBG4EdgR6BIMEdgRdBGwEbgRiBFkEYAR9BH4EgAHrAUQCiAKrArwCzQLeAucC0QK8ArUCxALKAsQC2gLKArQCvwKtArMCpgKIAmQCKwLpAYIBVwHbAK0AcgAyABYAGAAgAKABSwLeAhkDNQMiA/oCugJjAu8BbAHFAQwCJgI0AjgCVQJTAhgCIAIsAloCZAJGAigCzQH0AGAAVQBDAD4APQBOACMAQAA/AGUATAHuAU8CXgIjAu4BvwGeAXYBnwGMAZcBpwH2AUcCmgLyAhkDOAMpA/8CsAKBAnoCbgKbAn0C5wG8AWECywI4A34DugPQA8wD1AP2AxwENgRJBFgEYQRqBHQEfQSNBJgEngSmBLgEvQS3BLcErASjBKEEmwSpBLgE0wTUBMsEtQSwBLkEzgTLBNoEzQTGBNAEzgTLBMYEwQS3BKUEpASgBJQEmwSTBHkEXQRZBGcEZwRoBGkEZwRrBHcEXwRyBIUEbARtBGoEewSPBIoEfgSZBIoEnASfBJ0EfARcBIQEigR/BGcEaQRcBGQEeASSBHsEaAR+BJoEigSiBJ4EegRVBEcEQgRCBF0EYQRWBIUEfgR3BGcEOgQ7BFoEXgRgBG0EagRRBFMEZgRbBFEEZQR1BHQEnwECAloCmQK8ArkCuAKgAngCWQJYAk8CRgJJAiwCUAI4AlMCSAIxAjoCNgIVAvEBzAGJAVMBAgGuAH4AIQAhAAUAGQDsAP8BnwLxAhoDNQMzAwkDugJSAu0BzAEQAlIChwKbAqsCrQKNAlMCaQKQArICwAK6AnYC4wFEAZgAZwBkAE0AUgBIADsAQwBIAEIAUwDxAK8B6AGjAWwBQgFZAT8BbAFHAV4BuwEDAlgCtALuAhEDEwPxAqICWgJIAlcCUQJkAhACpAEVAowC3QIuA3ADkwOSA48DmwPPA/kDHgRABE4ESgRPBF8EawR8BH4EjQStBL4EugSuBK0ErQStBJkEjQSeBLYEywTJBMEEtwSgBKwEugS7BM0EzASsBMUEywTHBMQEwwS8BLQEsQSpBKEEkAR9BHAEbgRoBGMEWgRbBE8ESwRNBGUESQRcBGkEVwRkBGIEcgR7BHEEagSGBIQErgSWBG0EbwRNBHgEfgRuBGIEVQRfBFAEbASMBHUEYwRuBH8EggSjBJYEcQRjBFgETQQzBEIEUgRPBIAEagRIBFwEPgQqBEYEPwRdBGcEZQROBEoEWgRZBEwEYQRnBG4EwAEqAnUCrAK1AoMCZAIkAvgBygHBAa4BrAGtAbQBygGwAbABxgHBAasBoQF9AVwBQgEXAd8AkgBwADwAHgADABkAeQB2ATMCxgIKAy0DNAMgA+oCiQIjAtwBDgJrArACzwLmAuwC9QLLAqQCxwLjAgID/gLtApQCAQJ7AdwAiABuAHEAcABuAGkAVgBKAEIAQgBCAGgAEQEdAQQB/AAaASUBKwEpAXcBygEUAmECowLsAu4C5AKxAnUCLgItAjcCMgIZAuABzAFCApAC1gIVAzoDUAM2AzIDVgNyA90DFAQvBCQEFAQ0BEwETQRGBG0EiASaBLkEtwSoBJwEnQSjBJ4EjQSIBJ4EwAS4BKQEoQSWBJkEqwTBBMcExASnBLMEwQTDBLcEuwS9BL0EtASrBJ8ElgSPBI0EigSABHUEbwRpBGwEYQRKBD8EPwQ8BD0EPgReBFgEWwRoBGAEawRmBHMEowSSBF4EWQSMBG0EcgRaBEgEZAReBEMEWwSBBHgEXwRWBHAEjQSoBKMEjgSHBHoEbARTBDAENwRiBIkEdQRFBEMERwQkBDAETQRhBGAEZQRYBEQENwROBEIETQRYBGUE3QEtAkYCYAJIAhECzAGOAVkBRwFGATUBOQEwATYBTwEzAUQBKgEoARQBIgHsANoAtACIAIgAPAApADYAAQAYACIALgHqAXsC2wIIAy4DKwMSA8UCYgIRAvIBWQKxAuECAQMVAykDJgMMA/YC+gIYA08DGQP5AqUCJALLAVMBxgCJAIMAgAB5AHUAWgBgAEgARABHAEMAMQA8AIoAzwDaAP0A6AA6AYgByAENAkACgwK6AqkCjgJrAkICBwIZAg4CGwLdAZoB/AFZAowCwwLjAgEDCgPuAvYCGgODA+QDCAT8A8wD0gMOBAwE/gMhBFIEdQSLBLQEtwSrBJkEhwSGBJcEiwRfBH8EsgScBIcEiASHBKEEuATEBMAEvASkBJQEtwS6BLAEqgSyBLcEtAStBKUEpAShBKoEogSRBIoEgQR1BHEEcQRiBGEEYQRXBE8EOQRLBEwESgRbBEQESwRMBJIEmQSOBIYEaARDBEgEWwRRBDcEWARaBEIETAR3BG8EWARLBHkEoASjBKQEmgR8BGAEVARXBD4EOwR6BHwEYgRJBC0ERgQrBCwEUQRdBFcEVwRcBE4EMAQ0BEUEVQRfBF8E2AHYAccBngGeAWQBIQHoANsA3AC/ALAArgClALcAuQCsAMYAvwCdAJQAhAB3AFgARgAoACAAFAAZABgAHAAaAMIAvAFYAqwC/gIeAy4DDAP/AukCSwIcAgwCmALqAhgDKwNDA1gDTQMeAxMDKAM1AzIDPwMDA7wCeQIfAo0BAQGkAKYAmwCYAIQAYgB1AI4AZgBLAEcAVQBOAEcAhQCiANgA6AAvAWgBkgHpASYCXQJ7Am4CQwIiAgsC2gH2AcIBCQKIAU4BDQJZAowCnAK1AtwCzQLOAvUCLQORA9oD4AO0A3QDogOrA6sDyQP5AycEZgSQBKwErQSnBKAEjAR1BHwEfgRFBGIEmwSBBGgEaQSSBLcEvgTBBLsErQSrBJIErASzBLEEqQSdBKoEtQS2BK4EpgS0BLAErQSpBKEEjwR8BHAEaQReBGoEZARiBFIEOgQ1BDcETgRTBD0EZgSPBIsEiwSHBIIEdARfBEIEMQRNBDAERgRPBD0EQgRvBF0ESgRTBHsEkgSTBKMEnASABF0EQwRDBDQESQRtBGgEUwQ8BCwERgQoBCoETARbBFgEPwRHBEIEPAQ/BEsEXQRcBFkEOgElATwBJQH4ALUAhQBxAGkAYgBSAEcAQwA9AD0ANwA/AEwAWQAtABQAEgAQABcAAwAGACAAAwAZAA0AXwDKAKcBMwKaAuECGAMfAyUDAwPkAs8CSgI+AkQCsQIFAzYDSgNiA24DSgMqAyYDSAN8A0EDNwMjA/MCoQJAArYBLAHkAMYAvACrAHgAdgB/AJEAkwBrAFkAVABOAFcAUgBpAIgAvAADAUMBiAHYAQ4CLgI6AjoCEALoAckBjwGnAbcBdAGDAbwBJgJiAnoCdwKpAp0CqALeAhcDUgOeA70DmQNWAz0DVgNJA30DswPnAygEWQSIBKEEpwSQBJ4EiARkBEgERAQbBEMEawRPBEQEbASKBLMEvgS/BLkEqAStBJAElQSmBLAEpQSaBLEEtQSsBKcEnwSjBKYEpASrBKwEnQSIBHMEewRiBFwEXwRWBFgESQQ6BDMENQQ4BDYERwR4BHMEegR0BIMEfgRlBFAEMgRFBD8EJAQmBCYEPwRcBEQEOgRUBGwEegSRBKIEkwR1BE4ENgQoBCEESgRbBFQETgQ7BCYELgQ3BBEEOQREBD0ENAQnBDAEUQRMBEoETgRcBFMEbwBpAGQAPgA+ACoAJAAjACkAKgASAA0AAAAAABIAEwAUAAEAAwAEAAIAAwAHAAYAGgAcAB0ALwAvAIsAIwF6AfoBgwLSAgUDIQMbAw0DAwPdAscCegKBAnkCpwLmAjEDUgNlA1oDRwNBAxsDXgNSA0wDQQMuAw0DygJfAtgBWAHyAMwArQCNAIYApgCIAJIAnwCUAG4AYgBYAFYASQBcAGoAqwAEAUkBfgGxAeUB/wEKAhYC9gGqAU4BGAEdAXgBVQGAAeIBHgJFAkQCbgJ5AnwCxAL2AhQDMgNLA2MDOQMWAxsDKgNKA30DrAP5Ay4EXQSBBJwEjwR8BH4EfwRaBCQE8wPuAyIEMgQZBEIEhQSpBLkEuwSvBKwEnwSiBJgEcwSYBKUEoASRBLgEtQSnBJIEhASLBJMEkgSmBKsEoQSPBHsEagRfBFsEVwRNBFUEUwRWBEcENgQ1BDAEQARPBFQEXgR1BIwEfwRlBFUEPwQoBEUEQQQ1BB0ENgREBDIEMQRLBGsEigSgBJUEjASABGoETgQ+BB4EOARNBE8ESAQ+BCcEDgQyBCUEEwQfBCEEKgRABFYEXARcBFIETQRRBEoEHABcACUAJAAYAAkADQACAAcAGQAYABQAHQAdABwAFgAaABsAFwAWABoAGAAWACwAUQCiANoAAQFRAasB8wEUAmACyAITAywDIgMaAwgD8gLYAsICuwLDAsQCsQL9Ai4DWgNoA2QDWgNeA14DYQNZA1IDRwM5AyMD4gJuAu4BaQENAdsAtwCZALsAywCoAI0AowCcAIkAagBoAFwASQBOAFcAfQD9ADoBVgFiAawBvgHOAdIBqQFIAfQAKAFaAW0BpQFzAX4BtwHLAR8CTQJNApACyQLRAtsCAQP9Av8C8gIaAzoDQQNGA4QD3AMiBFQEcQSLBI0EcwRoBE8EZwRYBBwE4APQA+QD9AMaBFQElQSsBLgEugS1BJYEkASZBJIEcASOBJEEhwSrBLQErwSmBJAEfQR+BIAEiASZBKEEoQSXBIUEcQRwBGsEXwReBE4ESwRCBEUEPgRTBFQEIAQ0BE8EbgSABI8EfwRgBFkERAQtBD8EQgQ8BDIEGgQwBCQEPARcBIAElwSNBG4EZgR0BGkEVARKBCcEOgRKBEwERgQ4BB8EDQQVBCEEDAQuBEYEUwRcBF4EYgRfBFgETARBBDQEAQABAAgADQAgACEAHAAXABcAGQAmADYAUQBMAGUAXgBJADUAPAAzAD0AYAB9AMoAIAFFAZ4B8wH1AWUCrALbAvUCFAMiAzYDLgMiAxIDAAPuAtQCuQL9Av0C1AIKAzcDXQNsA2gDZgNlA2YDYwNWA0gDPAMzAw0DvgJkAvsBmgEoAdkAtgC0AN4A2QCuAJYAogCcAJgAdQBqAFgASQBUAFMAaACsAPEAzQDRABMBFwFHAQgB5gD/AHIBwgGeAb8BBALsAcQBuAHAAdEB9QFFAoUCqQKfAsACvgK1AsICDQM4A1wDcQNjA6EDFARJBGgEhQSIBHsEXgQwBAwEPAQwBAQEwQOuA9AD/gM1BIAEnASiBLAEtASyBKIEhwSMBI8EcQR6BHcEhQSiBK0ErgShBJMEfQRyBGwEdwSIBJEElQSXBJQEhwR5BHEEagRfBFsESgRBBD8EUwRkBEwEKwQdBEkEXQR3BIoEbARPBFMEOwQqBDoEPQQ1BCQEDgQSBBoERARXBHQEgwRwBE8EQgRWBFUESARDBCMEKARKBFIESgQ8BCQEFAQIBB0ECQQtBEMETAROBF4EYwRiBFwEVARMBDoEGgAgACUALQArAEIAegC4AN8A6wD0APYA6gDXAN0A5wCUAKIAFQEeARgBJAFLAYsB0AEJAkICjQKzAt4C/QIoAyoDOQM7A0MDOgMlAxoDDQMIA+0CwwIQAxUDEAMWAzwDZANzA3UDbgNoA2YDYQNUAz0DIAMCA8cCkAJXAg4CnAEaAQYB4gDvAOwA2gC0AK0ArwC6AK0AggBwAGIASwBKAE8AYwB+AJUAcACcAJQArgDdAPsAPwG0AfwBGQL8Af0BMgJIAjgCDwIdAgoC9AFAAnQCiwKEAp0CkQKgAtkC/wIUA1MDjAOkA+MDLARUBHIEfgR6BG4ESQQjBNwD7QPnA9UDogOdA+kDKwRpBI0EgASaBKgErQSoBKEEhQRzBI4EdwRbBFsEfgSXBKgEqQScBJIEhQR5BGQEaQSBBIIEhASLBJYEkQSDBHwEcgRoBFsERgRCBFQEXQRiBE4ENAQVBCsETAR1BIUEWQRABDsEOAQbBCAELgQiBBAECwQWBCgEMgRDBFoEcwRrBFIEOAQvBCwEIwQ2BCAELwREBF0ETwQzBCAEHwQKBBgEBQQcBDEENQREBFAEWwRcBFsEXAReBE4EPABWAFMAdgB1ALsA0AAJATABTgE7AS4BJgENAQUBAgHnANEAEwF0AacBwQHkASwCZwLIAt8C+AIIAyQDMwMsAycDNwMxAz0DOQMmAx8DBAMBA9AC6gIiAywDKQMlAz4DYwN6A38DcgNsA2MDUgM+AyAD9gK6AmACPQIUAuYBbwE0AZABQAENAd4AyQDfAM8AygDSANIApgCRAH4AYABJAE4AUgBhAGAAvAA6AVMBYgF0AZ0BwQEUAjkCPwIyAg0CNgJiAmkCPgJUAmgCPgIiAkECWwJrAmkChAKyAsIC6QIkA18DpwPjAx0EQgRfBHMEdARmBGIEPQT+A8oDrQOnA6ADfAOiA/gDHAQ8BGEEeQSMBJ4EogSUBJcEfQRtBI0EfARtBFMEdgSXBJ0EoQSVBIkEhgSBBHgEWgR0BHQEdAR7BIQEkgSJBH4EbwRoBFwEVgRPBGAEZgRfBEgENAQZBA0EKQRbBHYEYARIBDEEKgQlBAYEEgQNBAcEIAQ8BD0ENgQ+BFIEZwRfBE4ESwRABCkEGQQVBCUERARUBF0ETwQ4BAsECAQJBBAEAwQXBCEEIwQ9BDsESQRaBFoEVwRTBEMEVwBxAKMAxQDbAPkAEAFLAXABmQF/AV4BQgEzATcBVQE1ARIBFgGRAfMBMgJ9Ap0CuALMAgwDHAMmAyADFAMAAwgDEgMcAy8DNQMzAysDHwMLAw0DLAMnAzkDQwNHA08DXAN+A30DbwNkA04DLQMRA+0CuQJyAiQC/QG/AZMBRAGsAeIBsAFLASQB6QD6ANwA5gDeAPIA/gDZAOoA8QBbAE0ATgBfAFsAxABOAZkBwAHSAQoCKgI5AkoCUwJIAjUCMgJjAn0CbgKGApICZwJUAkwCVAJeAnMClAK3AuMCJQNsA7ED5AMbBD8EVwRkBGYEYwRcBEoELwQABLoDhgNuA3IDcAOWA8YDCgQzBGIEdgSGBJkElgSIBIYEcARoBIcEfgRoBFcEdQSMBIkEmgSTBIEEdgR0BGoEUwRyBHAEZwRpBH0EjQSIBH4EcQRsBGsEaQRjBGkEagRiBFIERwQ7BCAEHAQoBE0EVQQ1BC4EFwQmBBIE/gMABBMEMAQ5BEEERwRKBFYEZQRfBFcEVgRMBD0EMAQVBBQEQARVBF8EUgREBCoEDAQFBAcE/wMLBBcEHwQqBC0ERARSBFAERgREBDgEqQDXAOoADgEZATIBXQGNAagB0QHJAbIBewGCAYIBigF2AWQBOAGRAQkCWAKWAt0C8wICAxEDDQMAA+AC3QLjAv0CAwMNAyoDMQMmAygDVwMlAxkDMwNAA0cDTgOAA3oDbgOAA34DawNPAxADCAO9ArECeQJCAtoB/QG7AWoBhwH4ARQCAgLiAaUBhQFHAQsBCgECASsBXAFgAXkBhQEfAU8APQBOAFsAgAApAWoB3wEMAjcCTwJYAk4CZgJhAkcCPAJfAnEClAKtArYCngKCAl0CegJxAp0CyQL0AigDXwOrA98DBgQlBEIEUwRWBFQEUQRUBFIEOQQUBMsDeQNPA1cDbAOeA/cDNQRYBHoEigSRBJYEjQR0BGIEVwRzBHYEdARiBFIEbQR5BH8EjwSXBIQEcARcBFsETQRoBGcEVwRTBG8EeQR5BIAEfgR9BHoEeAR0BHQEcARhBEwESARFBD4EGQQHBBYEMAQaBCwECwQdBBAE+AMQBBgEHAQuBD8ESgRWBGEEaARfBEoESQRBBEEENwQjBAkEKQRMBFgEUgQ+BB4ECgT5A/0D+wP6Aw4EGgQXBCIELAQ4BDAELQQzBCcE5wAVASoBTAFiAXsBpQHDAeoB/gH7AdsByQHDAcgByQG4AZQBYwFuAfQBUgJ9Aq4C4ALiAuMC1QK2ArkCwQL4AhYDEwP6AvgCHAMlAzQDPANOAzQDOwNIA0wDjgN8A3MDgwOJA3sDaANDAzIDAQO9Au4ChwJhAmQCRALkAaYB5AEgAkgCTgJhAjMCBgLsAb4BpgGTAa0B3AHbAfoB5AGNAagAUgBSAGEA1QDUAD0BvQESAjcCXgJwAmYCbQJ0AlICSgJQAmYCnALIAt4CyQKgAoECjgKXAr0CBgNHA3MDoQPXAwQEHQQxBDgEOwQ+BDwENwREBE0EKQT3A64DZwNIA1QDoAPtAx0EWQSDBI4ElgSOBIwEiAR6BGQETARRBFYEXARWBEYEUwRqBIEEjgSUBI0EewRoBF8ERARfBGYEWARJBGMEcQRqBIAEfgR2BHMEeQR2BHMEbwRYBDsELQQwBDoEMQQPBPoD9wMIBBgEBgQSBP4D8wMWBCgELARBBE0EUwRfBGcEZgRdBFIERgQqBCsEMgQkBA8EHwQ+BE4ESAQ2BBYE+gPxA/QD8AP2AxMEFQQGBBcEFwQgBBoEIQQmBB4EJgFWAYgBlgGsAccB4gEDAiwCMwIuAiwCEQIaAhECAALsAb4BmgFeAboB2AE3AmoCmgKbApoChAKLAs4CCwMUAycDGwMPAzUDRAMkAzYDQQMsA2gDYANTA18DggN3A4IDmwNoA4YDbQNWA0MDKgMAA9UCsQKiAokCSQLuAdwBSgKAAqUCqwKvAroCoAKBAkwCMAIvAjACSAJLAjYCFALxAX4BPwDFAFkAagCCAAMBpQEZAkcCcgKCAnwCewKKAmwCWwJqAogCyAIBAwwD8gLEArwCxgLYAu4CQQOLA7YD2QPvAw0EGgQfBB0EHwQcBBkEIwQ3BCEE+wPAA2ADRQNDA4MD4AMpBFwEfQSIBJEEkgSLBHwEeQR3BGIETAQ9BDoERAQ6BD0EYASABIAEiASTBJEEhgR6BGUERQRKBGAEWAROBEsEYARbBHkEdgRrBGUEZwRnBHYEeARmBEgEMQQcBBgEFgQgBBAE7wPvA/MD9QP2A/QD9wMcBCkEPARHBFUEXQRkBGcEXQRJBEIEQgQ1BBsEKQQoBBIEDgQ0BEcEQwQlBA8E/APzA+wD6gP0AwwEBwT8AwQEBwQHBAUECwQUBBMEhAGrAdAB2wHtAQYCFwJEAmICdgJhAkcCVgJXAloCRAIYAuIBrgGIAYQB1AG5AfMBIwI9Ak4CYgKcAuECBwMuAyoDJAP4AjcDPwM/AzwDPwNFAx8DcAN5A30DgwOFA/IDpQN+A4wDeQNqA0ADMwMVA/sCyAK0AncCIQLFAQ4ChQLVAvICEgMmAy8DGwPtArMCtgKyAqwCkwKNAnQCVQI6AnYBtwBbAFUAXABxAK8AjAEdAlMCdQKSAo8ClAKiAqcCkgK7AvACNAM+AzQDGwMRAwMDBQMpAzcDdwO1A9sD7wP1A/4DCQQOBAQEDgTzA+gD+gP4A9IDsQN4AzQDSANpA9gDJARiBG4EcgSABIMEjASDBHMEYQRuBGoEXQRGBCkEKAQoBEgEcwR8BHcEhQSSBI0EfgR7BGoETQQ8BFQEWgRWBEsESARTBG0EbARlBFsEXQRXBG8EfwRlBEoENAQpBCIEFgQJBAQE9wPyA+8D6QPoA+oD+wMKBBkEMARBBFAEWARjBGMEWwRMBD8EKwQoBBQEDgQdBA8EBQQzBDkEOAQiBAwEBgQCBPID6gPpA/ED7QPtAwEE9wP3AwAEAAQDBAcEyQHsAQoCFgIrAjsCTgJtApQClgKJAoYCigKSApUCfAJGAgkC1AG/AakB2wEBAhkCHwIsAkIChAK+AgIDEQMsAysDIQMpAysDPgM3A14DTQM3A2ADeAOEA3sDfAOUA6YDpgOfA5UDhQNuA2cDTAMtAxID6QKlAlkCKgJfAkcCqQIUAz4DVgNyA3YDdQNSAzwDNANPA00DGAPSAqgCjwLHAd0BDwFdAEgAWgBgAIMAFQEAAk8CgQKJApACoAK1As4C8QIkA1ADXwNcA1sDUANWA1gDXANzA38DoAPBA9UD1wPhA+wD+QP9A+sD7APBA5sDpgOVA4kDXwMpA0oDqQPfAxUEWwRrBGQEZARtBHkEhAR/BHEEXwRUBGoEXwRIBC4EIQQ8BGUEcwR0BGoEgASIBIAEcQR0BG8EUQQ/BEIEVgRYBEwEPwRQBGMEYQRcBF4ETwRDBGMEaAReBFAERAQ1BCwEJQQeBBsEFQQGBA4EEwQKBOYD6wMLBBQEJAQqBEMEVQRdBFwEVgRMBEAEOQQvBCQEFQQGBP0DDQQtBC8EMQQvBCUEGwQOBAEE8wPtA+gD6APlA/sD8wMEBAsEBQQBBAEEGwJBAkwCVAJoAnUCiwKfAq4CrwKxArsCrgKwArMCpQJ6AkUCCALmAdUB3QFBAl0CYQJmAnICmQLSAgQDHQM1AysDKQMwAy0DMQN+AzIDQwNaA3IDdgNdA10DagObA6YDqQOQA50DjwOGA38DagM4AyQD8AKiAlICfgK3AnYC0gI4A20DdgOQA50DpAOqA6IDowOyA5gDMgPGAp4CeAL8AckB4AFEAVoAXQBTAGEAsgCQAR4CSAJiAmsCjAK4AuUCGQNBA1IDYANiA1wDVwNgA3cDjAOXA6kDugPIA8gDwgPIA9sD4wPgA9QDugOVA1cDGgMmAy0D/AIwA6ADAgQ7BGIEaARpBFMEWgRdBGwEewR3BGgEUgRJBFAEWARCBCIEIwRJBFgEbARnBGMEewRyBHEEZwRqBHIEXQRDBCwERQRZBEwEPARCBF8EVARQBFYETQQ/BF4EVwRGBD4EQgRCBDQELgQrBCUEGwQNBBEEGAQVBAME5QP/Aw4EGgQfBDcEPARMBFYEVgRKBD4EPAQxBCkEIAQSBP8DAgQfBCIEJwQmBCEEHAQNBA4EDAQCBP8D+QPlA+0D8wMJBA0EBgQBBAsEdAKFAncCaQKDApkCqwK8AsICwAK/As0CywLCAsQCuQKkAoICQAIeAg4CCQJqApkCogKqAr4CwAL3AhUDKgM2Ay4DKgMvAykDRwNCA0ADVQNUAyYDcgOUA10DXQNdA6wDpwOoA6ADlgOSA4YDbwNPAyUD7AKfAnMCwALoArIC9AJPA3QDmgOlA78DygPIA80DzgPAA4oDIQPQApwCkgKJAlQCJgKjAdgAZABhAF0AXwDoAIsB2wE3AmAChgK0AtAC6AL9Av8CHgMTAw4DAwMTA0oDXANjA3kDmgO+A6wDngOYA6oDsQO2A6IDjANoAyQDxQK8AtIC/QJxA9kDOwRnBGgEVARHBEAEUgRnBG8EdgRyBGMESwQ4BDYEPwQvBBoEHQQ3BFQEXQRXBFsEbQRgBF8EWwRbBGwEYQRJBDoENARQBE0EOARABFoEVgRIBEUESwQ6BFIEVgQ4BB8ELAQ7BCoEGwQnBB4EGQQSBBUEFgQHBAsE5AP1AxgEDQQPBBwEJwQ7BFAETgQ+BC0EJQQZBCUEIAQWBAME9AMMBBsEIAQaBBEEDAQJBAUEAgQBBAQE+APrA/IDAgQIBAEE/gP/AwcEYgJrAngChAKYAqMCqgK6AsECwgLCAsQCzQLRAtMCzgLEAp0CfwJjAk8COgKjAsoC2wLhAuYC9QL8Ah8DOQM+AzsDPAMyAyoDWQNPA1YDVgNhAx0DgAORA2UDjAOgA58DpwOgA58DlgOXA44DhwNnAzgD/gKrAsUCAQMTA/ACIANqA5MDtQPBA9cD6APdA+EDygOfA1sD/wLfAvQCxAKTAoUCXwL7ATEBmAB1AFoAXwBbAJsAgwEzAl4CewKSApUCnQKiAr4CzAKsArYCqALFAvMC/AIOAzUDdwOdA3wDQANIA1gDZQNzA28DVgMeA/ACmQKIArQCKgOlA/sDTwRrBFIEPAQyBCoETwRrBHAEcQRvBGUEXgQ/BCYEMQQkBBIECAQ1BEsEVARIBEwEWQReBE4EUgRPBGIEXwRRBDsEJgQmBDcEJwRCBFcEUQRCBDgEQgQ4BEkEVQRDBCYEDgQcBBEEDQQgBCEEGwQTBCEEFwQDBPUD4wPlA/cDAQQWBCEEMAQ/BEkESwRABDcEMAQiBCkEJAQXBAcE9QMYBBoEGgQYBA8EBgQEBAEE/gP7A/cD+AP4A/8DAgQDBP8D/AP6A/8DGgI9AkgCYQJ+Ao4CmQKnArUCtgLEAsYCyQLSAtoC1QLIAq4CqAKYAnACdgK+AuEC+gIMAxADGQMgAzYDTQNKA0UDQANAA1YDYgNaA1UDVQNQA2kDhAORA5kDmQOaA5sDoAOpA58DnAOTA4gDgANnAzoD7wLQAh4DUwNOAzUDWgOFA6wDvwPWA+UD7QP4A+cDxgOUA2sDNANCA1YDOAP5Ar8CkAIgAnQB0gCNAGAAXQBjAGAAogDXATUCQwJEAlwCaAJpAoACcQJlAmACYAKDAqACqgLHAv0CTgNrAzYD5ALWAt8C4wIOAw0D+QLOAp0CbAKMAuUCWAPKAxcEUARJBDcEKAQYBDAERQRaBG0EbARkBGQEWgRGBCMELgQwBBcE/QMbBEwEUwRJBD0ERwRWBEsERARJBF0EWARPBEUEOAQpBB0EFQQtBEYEUARBBCsELgQwBD0ETQRBBCwEHAQLBPYD9gMXBBcEHwQXBCEEGQQJBPoD4APhA/oDHwQuBDYENwQ6BD8ESQRABDUELQQjBA8EIgQRBAEE7gMJBBQEEwQVBAoEBwT/A/sD+QP5A/4D6gMGBAgEBwQDBAEE/APzA+4DkwHcAf4BFgI+AlcCbwKGApMCpwLCAssCzALOAtYC4wLHAsMCwAK+AqoCuQLEAu8CDwMlAy0DLAMzAzoDSANPA1YDTwNXA2cDcgNsA2oDlAODA4EDhwOVA5QDkwObA5cDlgOgA5cDlwOWA40DbwNVAw4D+QIuA2gDjQOTA3wDegOOA7ADygPdA/ADAgQABOwD0wPMA7IDqAOjA6cDnwNKA/ECkgITApMBVAHxAIQAZABiAF8AYgB8ABMBUQGHAfUBHAIbAiIC7AHaAdgB1gEwAkICRAKFAsEC5wIdA9sCnwJyAmoChQKnAqACjQJyAlgCbgLKAh8DhAPdAyIEPQQxBB4EEAQgBEcEUQReBGgEYgRSBF0ETQQxBBUEDgQwBB8E9gMRBDoESwQ+BDUESARSBEwEPQQ/BFYETwRFBEUEPQQ1BDIEIQQQBDkESgQ/BDAEJgQiBC8ERAQ4BC0EIQQVBP8D8AP/AwQEDQQYBBcEFwQTBAkE4APiA/0DEQQcBCsELgQvBDYEPgQ8BCsEIQQaBAcEGQQUBAME7wP6AxEEEAQPBBIEBwQBBPYD8QPxA+YD6QMGBAQEBwQIBP4D+gMABP0DBwFMAWcBlQHOAfwBNQJDAmECdQKaAr4CxALEAswC4ALsAtkC3wLUArMC2gLpAgcD8AIhAzcDQANiA0cDVANbA1cDXwNoA3IDegN8A38DiAOKA4QDhQOKA5YDmgOhA4oDiwOaA5cDkQOSA40DdQNWA1EDPANzA5cDrAOlA5cDkwOZA60DxQPeA/IDAQQBBPcD9wO3A98D5QPZA9QDrQNYA+4CmAJ1AiACCwKWAfwAjABvAGgAXwBiAFQAeQChAAEBSAErARkBBAHyAPgAFAF4AZ8BsAEjAnUCqgLBAosCRgIYAjICKwIvAj8CLQL7AQgCegL7AkkDmAPWAx8EEAQeBA8EBgQqBEcESwRYBGAEVgRHBEcEWgRLBDAE+gMIBBYE1wP5AyAEKAQsBD8EUQRMBEEEMwQ/BFMETQRKBD8EMwQnBCMEGQQLBCoEQgQ6BDQEIQQRBCgEPAQzBCYEGAQKBPwD8wPtA/ID9wMPBAsEEAQQBAQE5wPbA+IDAAQCBBQEIAQjBCwEOQQ4BCQEEQQLBAUEEgQQBP4D7QP+AwcEBAQIBA4EEgQEBP0D+gP4A+4D5wMDBPwDCgQKBAMEBgQJBBcEDwEOARYBIwEqAYQBywGgAdMBCgJJAnoCoQKtArwC1ALsAuwC8QLxAuwC8AIDAxIDGQMgAy8DQwNTA1gDXgNoA1QDawNzA3cDgAOEA4cDigNtA4ADgAN/A4IDfQOEA30DoAOeA6wDmQOVA4YDagNvA3kDggOcA7oDtAOwA7ADpwOqA7gDzgPpA/sDAQQBBAEE7AP7A/kD9APqA9sDtgNvAwoDyQKqAmYCfgIhAqsBEQGZAHEAcwBrAGMAXwBmAGwAewCYAJIAmACTAJ0ArwDRAO4AMQF+AeIBRAJvAkgC+gG9AcUBxQGeAbQBkgFdAQcCrAISA1cDkQOzA+cD6wMPBO0D9QMwBDcEPARRBFYEPwRGBCwENQRLBCoE9QPOA/EDwAPmAwEEJgRABE4ETwRLBDsEKgRBBE8ERgRFBEQEOgQzBDAEIgQQBAUEIgQnBCUEFQQfBCYEMwQzBCkEHAQYBBUEDAT7A+oD4wP2AwMEAAQIBAsE/APbA90D7AP7AwcEFQQmBDQEOgQ2BCYEEQQBBP0DEAQQBP8D5QP7A/wD+wP+AwcEEQQIBAQE/wMBBPQD4wPwA/YDAQQIBAUEAwT+A/UDTQFIAUQBTwFPAUIBUgFnAXsBjAHYASUCaQJ7AqsC2ALtAvQC/gIAA/wC/QIUAyADLAMzAzUDSgNeA2QDYAN2A3IDcgN7A3wDgQN7A4QDcANvA3cDSQN2A3oDhwOMA20DlwOqA64DlwOKA4wDXAOGA5sDmwN4A7IDvwO3A7kDvgO9A5cD1APzAwEE+gP7AwAE/gMPBPgD8wP7A94DwgOOA0YDBQPKAqoCwQJ4Ai4CmgEiAagAggBrAGsAZgBpAGUAYgB5AHgAgAB+AHwAfQCPAJYAoQC/ANwANgGIAbkBmwEhAe4AygCyAMwA/gCyATACxQIKAzYDawOUA6sD2QPvA7YD4wMWBB8ELwRSBE8EKgQkBCQEBgQhBPsDxwOtA60DuQMUBDcEPARFBEcEQgQ6BC4EIAQ8BEEEPwRCBEUEPgQ7BDMEKwQfBAkEAAQJBAkEKAQuBDYEMwQvBCEEFQQQBA8EBQT+A/gD7wPmA+wD9wMLBAQE7QPZA9sD8QMDBAsEGwQ4BDoEOwQuBB0EFgQTBPUDBgQLBAIE7gPjA/ID8QP1AwgEEAQOBAkECgQBBPYD4AP0AwEECQQQBA0EDQQBBOoDhwGRAZABiQGPAXUBgAGeAcEBtwGmAbkBCQI8An4CvQLYAvAC/AIHAwsDEwMeAykDOwNCA08DVgNaA2gDbANsA3oDfAN+A38DegN8A3oDSgM7A3oDfwN7A4ADhwOPA5oDoAOmA6UDogORA4sDkQOXA6sDqgOlA5YDqAPDA8UDzQPIA8wD0wP0A/QD8gP3AwAE9gPyA/ID7wPyA+ADwwOdA2gDJgPVAusCBgPDAnoCBQJ9AdkAvQB4AG4AbQBqAGMAYwBdAGMAaAByAHQAdAB3AHoAagCEAH4AfACDAIsAmQCWAJ8AHAFVAXkBXAFJATUCrALuAigDRgNnA5IDsgO6A3wDyAPlA/8DJgRCBEwELQQEBPID4gP0A+oDtgOeA7UDAAQ7BDoENgQ5BDgENAQnBCEEGQQ6BDYEMQQwBDcEMwQwBDMELAQfBA0E+wMBBCYENgQ1BDoEOAQsBCQEHAQUBBEEEgQIBAME+wPtA+ED8AMGBPUD4APPA+4DFgQbBCEEJAQsBDcEOAQvBB0EEAQGBPcD+gP7A/gD8QPTA+ID5QPzAw4EEwQPBAgEAQT2A+MD3gP4AwcEEAQTBA4EGQT0A8gD0AHfAdABzQHNAbsB3gHuARICEQLwAdYByAHkATUCgwK6At8C9QILAx8DIwMtAzgDPANMA1UDXgNdA20DcQN3A4ADgAN9A3YDdAN5AzADgwMjA38DhgN/A4ADhgOFA5UDmAOfA6QDsgOkA5wDqgOkA7EDtQOsA7ADsQPIA84D0wPVA9kD2gPiA+cD7wP4A/YD8gPvA+MD4QPLA8MDqQObA10DNQMWA0IDMAPgAoMCFgJnAT8BggEPAasAhwB5AG8AaABnAHYAXwBpAGIAcABrAHQAdABzAG8AbQBuAHMAZgB7AHsAxAEQAiACBgKeAdkBYAKhArQC2gIpA2gDjAN2AzcDnQPRAwIELgRHBEIEJgQFBNADrAO8A7cDhwOQA8YDAgQ1BC4EKgQrBCQEIgQUBA4EFwQzBC8EIAQbBCUEHwQkBCQEIQQQBAAE9QMNBCsENAQwBDQENgQwBCUEGwQQBA0EAAT3A/UD9QPxA98D5QP4A+sD1gPLA+gDDQQOBBAEHwQuBDUEMwQuBCIEFQQEBPcD6APkA90D1APQA9QD3APwAwMEBgQMBAoE/QP4A94D2wP/A/4DCQQOBBcEBATtA8oDGwIoAhwCGQIRAhACLgI6Ak8CXgI6AigCIQIDAv8BPAKMAsUC9wIYAyIDMAM6AzgDSQNOA1MDXwNmA2gDcQN0A3oDeQN6A4YDcAN0A4EDNwMiA3wDgQOJA4sDiwOMA40DnQO2A64DsAPLA8IDwwOmA6MDwgO5A8IDsQPAA9AD2wPaA+AD3gPmA+4D9wPyA/AD9gPuA+QDzwO/A7wD1wORA2UDQgM7Ay0DBAOqAl0C4wGQAe4B4gHuAWoBJwHSAL0ApQChAKUAfwBoAF0AagBrAHEAbABwAG8AbgB9AHkAfQBmAH4AFgFBAoQCcAIfAvMBEQJHAkoCkwLwAiwDNwMfAxgDgwPTAxEENgQ/BCgE/gPsA94DmgODA3wDdwOgA9ADAAQqBCUEIwQiBBcEFQQKBA0EJgQsBCoEGQQSBBEEEAQgBAwEDgQEBPADCQQiBC4EMgQrBDAEMgQuBCQEHwQbBA8E/wP1A+oD5QPeA9kD2wPtA+IDxgPDA+cDBAT7AwkELQQ+BDkELwQgBBwEFwQRBAsE+wP9AwEE7APTA8wD1gPjA/sDAAQIBAcEBQT8A9kD0wP3A/kDCQQJBAkE8wPYA3kDVQJyAmUCXQJbAk4CawJ4ApECnAKIAmoCbQJVAjoCFwJqArQC7QIUAygDLwMwAzoDTwNSA1IDTgNeA2UDaANsA2EDbANtA24DWQN0AzsDQAN+A3wDggONA50DkgOXA5gDngPNA4wDqQOeA7ADywO5A8IDxgPDA8cDxQPIA8QDzwPfA+ID5QPkA+4D+gPzA+8D8QPrA+ID0QO9A7YDqQOVA2sDNgPgAsYCpQJ3AhcC9QFHAncCdgJYAicC1wG/AWYBbQFyAREBiAGWATwBzAB8AJQAaQB2AHYAhwCgALMArACMAG8AlAAoAtUC1AKbAncCeAKGApUCcgKTAsICygLSAikDlgPfAxIEGgQHBOsDxAOTA7ADiQNfA1wDegO7A+UDGQQgBB8EGgQaBA0EBAT+AxYEJwQmBCMEEwQBBAIEBwQQBAUE/QPsAwkEIgQuBC8EJQQlBDgEPQQ0BCcEIQQTBAoE/QPuA+cD4wPgA9gD1gPWA80DuQO8A+0D8QPyAxQENwRGBD0EMAQbBBEEFwQOBAoECQQJBAkE/APaA8MD0gPwA/kD+wP/AwAE/wPzA+MDxgPXA+oDAwT9A/gD0wOmA2IDgwKRAoUClAKNAosChgKfArkCzgK+ArUCtAKhAmICKAIvApEC2QL/AhUDLQMpAzUDQAM+A0cDQANiA04DWwNZA08DTgNXA1oDWwNfA0EDSANjA3IDdAOJA5YDmgOaA50DoQOjA8UD0gOrA8oDyAPAA8ID1QPSA8oDwwPKA9gD1gPgA+UD5QPkAwQE+gPnA/MD8wPyA+ID1APHA7sDrgOYA3QDTwMYA94CwgKYAjwCYgKgAsoCxQK7AowCSwIqAvIBGwIEApYBBQI6AjECGQLbAa4BdgE6ARoB7gDbANsA3QCcAG8AfgDSAfYCKQMBA+cC3gLdAtsCrgKMApcCpQK/AikDpAPIA9UD0wOxA5YDfwNeA2wDVANOA1kDtAPuAx4EJAQgBBwEEwQQBAQE/gP5AyEEIAQfBB0ECgT4A+kD/wP1A+wD8AMDBB4ELAQqBCMEGwQnBEIEPAQuBBwEEgQHBP8D8QP2A/kD8QPqA+UD5APRA7sDsgPAA+cD5APtAx8EPQRHBEQELwQcBBAECAT/A/kDAQQDBPsD7gPbA8IDxQPjA+UD8gP6A/kD+wP5A90DuAPHA9wD9wPZA9ADrANOA3oDnQKkAqMCtwK0AqcCqQLLAtYC8gI0AxoDAwPdAqMCXwI9Am4CkQK8Av0CGwMcAywDMQMwAyoDNQM5AzEDPQNRA00DQgM/A00DSgNXA1sDcQNNA2sDegOJA5MDkAOaA58DpQOpA7QDugPLA7IDxwO9A8ADzAPRA9kD0gPVA9ID5gPhA+ID3gPaA+UD+APeA/ID7gPzA+UD2QPLA7oDrgOoA5kDegNcAzEDFAPXAnsCkALZAh4DKwMdAyAD3AKEAnYCiQJ2AhkCXgKlArkCoAKhAncCRgITAg0CrQFQARkB+wCUAHgAfACmAeICXQNYA1QDOgM5A0IDIgMAA74CqgKpAv4CaQOTA5MDgwNgAzIDNgMvAzcDQANPA3QDwQMMBCkEIgQfBB8EGQQRBBMEDQTuAxEEDgQMBBIE/gPuA9sD8APjA/wDEgQYBCYEJgQkBBwEEAQpBD8EQQQyBCcEJwQfBAkE/AMCBAYE+QP1A/cD8gPuA80DsgO2A+QD4QPpAw4EGQQzBD8ENQQmBBIEDAQNBAIE8gPdA9oD0wPLA8gDwgPUA98D5gPtA/MD9gP0A+QDyAOaA7IDxQPBA68DYAM3A78DvwLAArwC2ALXAskCygLaAvMCDwMfAyIDLQMvA/ECtwKHAnwCbQKrAvICBQMNAxQDFwMcAzADJgMvAzYDSgNPAyADQQNFA1UDRQMwA1YDWgMzAzMDPAN4A34DgQOIA5YDlwOvA7QDtwPCA8ADuwPDA8YD0wPcA90DzwPVA9wD2gPfA9wD2gPUA90D3gPYA90D4wPrA+ED1QPLA7gDrAOqA64DnAOGA20DLAPSAo0ClgLvAk0DeQN+A4QDRAMNA8MCtwKxAo0CpQLLAtMC1QLcAsICpgKXAnQCDAKhAWUBGwGKAHcAdgCqAdsCdAOAA5UDigOMA6sDeQMqA/AC6wLaAssC/wIVAxsDIQMhAygDOwNUA08DdANqA6oD1QMBBCkEIQQhBCEEHAQXBBMECgTyA+4D8APrA+sD5QPeA9ID2APwAxwEGgQcBCEEEgQdBBIEFAQ4BDsEPgQ/BDkELAQYBA0EHQQYBAkECwT+AwgE/wP+A+ADvAOhA7cDzwPbA/YDCgQoBD0ENAQmBBcEFAQZBBAEAQT0A94DzAO7A74D1APtA+4D9AP1A/ID7QPrA/YD4AOxA3gDfgOLA30DTgNOA8UD1gLbAt4C8QL0AusC5QIEAwYDHQM5A04DNAM+AyQD+gLWArECngJ+AqcC4gLsAugC/gIKAx8DOQNOA1gDRgNKA0wDSwNVA2ADXQNkA3EDUgN0A1oDcQN9A24DdAN6A4EDhgOcA6cDqwOxA8cDsgO/A8gD1gPZA80DzAPKA9AD0APZA90D1QPYA+oDzAPJA84D0gPeA9wDzQPIA7wDrAOmA6cDlgODA2cDLwPaApcCjALUAisDewOoA6cDiANyAykD6ALMAs8C1ALyAgsDJAMSA/8C1QK2AnwCBAKrAWcB5AB6AHsAeQCdAccCggOdA70DzAPYA+EDjgNEAxoDKwMkAwED9AIIAyUDSQNcA20DuwPCA6UDxgOoA7UD9gMbBCYEIAQVBBoEHAQVBAMEAgT8A/AD8AP2A+sD7wPrA9kD0wMGBA0ECgQQBBEEAgQCBP8DKwQzBDEELwQ9BDwEKwQfBDAESAQrBBoECgQCBA0ECgT9A+cDywOgA6ADzAPqA/oDCwQgBDUEJAQeBBoEEgQQBBAEBgT3A+QD2APFA7kD2wPyA/ID+wP8A/QD7QPlA+4D9wPSA60DjwNQAzIDKQM7A8QD1wLkAu0C9wIBA/sC+gIKAyADRAM5AzcDLwMnAyMDEgMIA+MC1wLCArsCtgLIAvkCOgMKA0gDJgNUA1gDWwNWA1cDVwNVA18DbAN0A4QDewODA3kDhgN/A4ADewN/A4IDkwOMA5oDpwOoA6cD0QOuA8UDxwPHA8cDvAPGA8oD0APZA9wD0gPPA8kDxAPBA8ADygPUA8wDvgO+A7QDqAOfA58DiwN2A0YDBAPBAqMCrAK4AucCVAOYA6oDqwOWA3oDOAMFAxgDPgNfA4kDhgNNAwsD2wK5AnIC+wFeAdgAfQBwAH0AfwDdAdoClgOTA9EDEgQbBPoDrANzA2cDbgN6A2QDSANuA4oDugPNA9kDCgT7A/MDAwTvA/sDCwQoBCYEJQQaBBQEHAQaBBMEGwQUBBAEFQQOBAkEBgTyA9gDzAP2A/oD/wMEBP4D7gPpAxMEMwQpBBsEKgQ2BDoELAQrBEMEUARCBCAEFAQVBAwE/AP0A+8D3AOxA4UDpwPNA+oD6gP2AyUEDwQXBBsEDgQGBBEECgT6A+sD1wPMA8cD2QPzA/UD+gP8A/gD9QPoA9sD3QPdA9YDvwOIAzEDDAN8A7YD2gLpAvQC/gIQAxsDIgMvAzQDPANAAzYDMAMmAyIDEQMLAwIDDAMEA/IC3ALUAg4DMgMYAzADQQNcA2wDaANeA10DYQNbA2MDeQOFA5gDowOHA4IDjwOKA4IDhwOPA4YDmwOOA5oDpAOjA6YDtAPRA8UDzAPJA7oDuAPCA8YDygPOA9MDHQTlA8wDyQPCA7sDvQPLA8IDtwOsA6cDngOcA6EDkwN3AzsD/gLDAs8C7QIKA/MCKwNsA54DuQOyA4wDWwNlA4cDqwO1A7MDZwP1AscCVQJ0AaEAigB9AHsAewB6AIYA6AApAvoCrAO9A7IDOwQfBNQDrwOvA58DmwO2A7YDmgOuA+EDDgQbBAgEKgQhBCMEKwQuBCwELQQoBCcEKQQcBBAEHwQkBCgEKQQmBCgELgQiBB0ECwT9A+sDzgPMA+AD+gP3A+YD3wP7AyUEKwQdBBQEHAQ6BDoENgQzBDkEQARHBDUEKwQiBBMEAQTyA98D4APDA5MDcwOnA8oD2QPUA/YD/wMIBBQECwT+A/YD9APwA/AD5APKA5oDwQPtA+cD9QMCBAcEAATwA9sDygPAA8gDxwOWAz0D+wJ9A7cD3gLtAgcD/QIHAykDMgM7A0ADOwM7AzUDMAMyAycDJQMWAyEDLAMwAyADHwP1Ah8DPANCA0ADUANoA3ADbQNkA2QDagNpA2wDdQOJA6IDXgOQA40DlAORA40DlQOfA50DnwOZA5kDmQOkA7gDuAO5A94DvgPIA7wDugOzA74DugPGA9oDEgTQA8gDxAO9A7oDtgPGA8MDuQOuA6oDoQOWA5kDjANjAyoDCwP6AicDIANHAzsDJANbA54DtAO3A6IDpQOjA6cDuAO5A3YD6AIzAm8BjQCDAIUAggB/AHwAgQCBAJ4AdQFmAgkDpAPdA/oDMAT5A9YDzwPQA9cD4APvA+kDxAPyAyUEOQQsBCQENQQ8BDoEOQQ7BDYELwQmBBkEIQQSBBIEIgQrBC8ENgQuBCwELgQpBBsEDQQCBO0D3QOwA8QD5APmA88D3AMRBCUEIwQOBAsEEAQxBEAEOQQwBCYEKAQ0BDAELgQiBAoE9gPpA9wD0QO+A6ADSAN0A50DswOzA8gD7AP8AxEEBAT+A/cD6gPeA90D0wO9A4oDowPOA+MD9wMDBAYE/QPyA9wDygO2A7EDsAOGAwQD8AJ6A6sD5gL1AgQDCwMYAyoDMwMzAzQDNAM2AzcDNAM5AzsDMQMvAzMDRANDAzMDKwP8Ag8DNANTA0wDVANtA3IDdQNwA3UDegN8A3gDeQOIA2MDOwOaA5oDmgOYA5IDngOhA6UDnAOPA5kDnAOmA6wDuAPBA9IDvQO8A7gDrQOoA7UDxgPNA9ID/gPMA8IDtAO0A68DsQO+A7wDtQOwA6gDnQOPA30DYQNCAzQDMQNlA14DWANpA0wDQQOUA7ADtwO7A7EDowOPA3IDdwNsA/gCPAJNAZYAfgCPAJIAkQCMAIUAnQDiAF0BIALLAkgDqAPzAx0ELgQqBOcD3wPkA+4DIgQhBPUD9AM3BEAEMwQrBCkELwQuBCwEIwQzBC0EIQQbBAsECAQCBBMEHgQkBC4EMwQnBBwEFAQLBAUEAQT+A/ADyQPdA7sDrQOyA6cD2AP+AxoEFQQDBPwDBgQdBDYEOAQvBB4ECgQXBBsEGQQYBAEE6wPcA9UD1APaA8QDewM2A1wDeQN/A5IDugPpAwME9QPtA+kD5wPhA8QDqwOUA2oDkwPGA+YD+gP8A/4D/AP3A+oD1gO3A50DdANIA/oC+QJgA6cD0gLtAu4CBgMcAyoDLgMwAy4DKwM2AzMDMQNBAzgDPAM8A1ADUwNMA0YDKAMoAyADKgNRA1gDWwNqA3ADdQN6A4MDiAOHA38DhgOWA4MDbAOqA6gDpwOnA6ADogOoA6QDpAOeA6IDogOnA64DswO+A7wDywPqA7MDpwOwA7YDxQPNA8oDxgPHA78DtAOxA7QDzgOsA7IDsQOnA6gDogOWA40DhQNuA2wDdAOFA3oDfQNyA08DYwOWA6cDuAO2A58DawM4AwMDGQPxAoICnQHAAIIAfwC0ALQAyADuACIBRAGXAR0CngILA38D2QMEBE0EZAQRBPAD/gP3AxAEEAQGBBAEOARQBD0ELgQlBBwEFAQLBBUEDwQeBBsEDwQGBAAEAAQQBBoEGgQaBCgEKAQfBA0EBAT7A/QD7QPnA+ID9gPwA94DvAOWA38DpwPAA+oDAgTzA/cDDQQaBCUENAQsBCQEFAQABAoEEQQGBPYD6gPcA90D6QP1A9kDpwN2AyUDKwMpA2QDmgPAA/MD4gPVA80DxQPIA78DggNYAzQDhgPDA+oD8APyA/kDAQT/A+4D1wO1A3gDOQP8As0CBANzA6oD2ALaAvcCDAMcAyADKQMiAyIDKAMvAygDMwM3AzkDPgNKA1gDWANdA0EDPgNCAzYDKwNVA2IDXgNcA2gDcwN+A4cDjQOHA4UDkwOfA2wDsAOsA7EDrgOsA6kDqgOrA6YDogOgA6IDpAOnA6wDsQO4A7MDpwOyA7EDqgP0A78DxwPKA8QDuwO/A78DuAOxA7wD3wOhA6gDvAO2A6oDpQOeA5sDkwONA5ADkQORA4sDfwNtA2gDcgOOA6gDtQOjA3UDLQPcArQCxwKiAv0BKQGMAIEAhgDVANoAGQFpAY4B1QEuApMC5wJaA8cD2AMiBGYEWARaBEIEDQQLBBYEOQQhBE4EWwRJBDcEKwQkBBoEDwT6A/kDAQQHBAsEAwTyA/0DFAQSBBIEEgQaBCYEJgQiBBQECQT7A/cD7wP4A/sD+gPtA+QDzgPDA5QDZQOOA7cDwQPUA/ADHQQmBC8ELQQmBB8EEgQKBPgDAwQMBPkD9QP1A/YDBgQWBNIDxgOnA4cDUAMsAw4DZwOQA8sD3QPFA8cDqQOaA5EDaQMbAxgDigOxA80D6wP6A/oDAQT6A+QDygORA08D9QLAAg0DXwOLA68D0gLsAvwCCAMUAw4DDQMRAxQDMQMxAzEDIgM9A0sDUwNXA1sDPQNRA1ADTgNKAzwDNANWA2kDbQNvA3kDgQOGA44DkgOTA5gDoAOmA24DqAOnA6gDqQOsA7EDpgOlA6MDoAOdA6ADnwOhA6IDrQOvA6cDnQOgA8UDngPzA8ADyQPKA8ADtwOxA7sDtgOuA6oDrAOiA6ADrgOxA6sDqgOwA6IDogOiA6IDnwOXA40DfwN0A3IDiwOeA64DqAOBAzwD6wKrAmsCVgIeAncBswCKAHcAxQAnAVIBOQHBAfQBQgKIAtMCMAOaA9oD8gNNBD4EQgQ1BEIELQRMBEMEMQRbBG0EVwROBEcEOAQqBBoEEQT6A+QD/QPkA/wD8gPoAxAEDgQFBAgEFgQbBCQEIwQeBBUEEAQDBP8DAQQDBAEEAAToA94D0QPlA8YDfgNEA2cDhgO0A+IDGgQjBCkEKAQlBBgEEwQTBAME9QMCBA0EDgQJBAYEIgQ0BA4E6APKA7sDjgNWA/ECygIkA5EDnAOoA7MDlAN+A1sDOQPVAgkDiQPMA+UD9gP3A+sD5QPpA8sDlANeAw4DrAL6AmIDoQOfA7YDsALlAvUCAAP7AgADBQMUAxMDHgMeAygDJQMsAzcDAgNOA1IDVANXA14DXANWA0MDQgNmA3sDhwOIA48DlAOWA5kDlQOdA6IDoAOgA3EDnQOkA6IDqgOqA6IDmQOWA5kDlgOaA50DmAOZA6ADqQOsA6IDlAN0A6MD8QPEA8QDxgPCA7YDrwOnA7MDrgOpA6UDqgOjA6ADogOkA6kDpQOdA6IDpAOnA6cDnQOYA5ADiQN9A4IDowO1A7YDpANvAy0D3wKrAqYCVQKRAfkAtwCTAH8ATAG7AeMBfgEJAksCiwLaAhkDbgOzA+gDEQQuBP4DBAQPBC4EXwR6BHYEcwR2BG0EXwRZBFMEPwQbBAwE/QPxA9sD4QPVA9wD2QPqAwcE/QP7AxAEEgQVBBsEHAQcBBgEEAQIBAMECQQGBP8D9wP2A/YD6APtA9oDqQNjAy8DSAOJA7cD3gMTBCQEIQQXBA4EEAQdBAoE+QPwAwsEKwQqBCkENgRMBDwEEgT2A9IDuwOKAzMD1wKsAjgDggOAA5YDcQNWAywD3AKfAiQDhQPRA94D7gPiA9IDtwOvA5EDZwMfA7ACzQJFA4EDsQOvA8IDmgLUAtUC1ALlAvMC/QIHAw0DFgPTAicDIwMuAzIDGwNMA0YDTgNbA2EDXwNeA1ADRQNuA30DkAOaA5wDpQOfA5wDngObA5wDoQOUA3kDnwOhA58DngOjA58DmgOSA4wDmAOVA5ADjgOXA6ADqQOjA3sDkAORA6YDtwO/A8QDvgOzA6wDpwOhA6cDpwOiA50DngOfA5sDlQOcA5wDmwOXA58DnwOkA6QDpAOdA50DkwOJA40DogO0A7oDrAOMA1cDGgPDAoYCXwKYAdoAnwCFAIAAugEhAjQC6gEdAmQCrgIEA18DkgPFA9YD4QPwA+ED6QP3AxEEOQROBGsEcwRrBFgEQgRPBGAEOAQVBPwD7wPkA84DwgPAA74D2AP5A/AD6gMLBA4ECAQFBA0EFQQcBBUEEAQLBAkECwQLBAgE/AMCBPkD6gPRA8UDrgN8Az0DGgNRA5EDwgMCBBMEDAQABPcDBgQfBAoE9wPwAxAELAQpBDEEOARFBEYEJAQQBO4DzAOaA1AD4gKjAiUDXQNSA1kDTgMcA80CfALBAlQDmwPPA8YDuwO5A6UDiwN1A2QDAwO6AowCCQNgA6UDuwO6A8YDdAKdAssCywLqAvUC/AL8AgMD7QLRAjADNgM2AzYDRANMA0UDUQNcA2MDYgNZA04DSQNeA3YDhAOSA5cDkAOPA5IDiwOGA44DkAOcA4YDnwObA5EDiAOSA5MDkgOQA4EDhgOIA4kDkAOcA6EDoQOmA6MDiQOUA6IDsQO9A78DuQOuA6UDnwOQA60DsgOfA50DnQOgA5sDjQOQA5ADkQOOA4wDmAOdA58DogOlA54DmQOYA50DpQO1A74DtAOkA4kDTAPvAoYCMgJoAcgAkgCCAIcA/AFOAnoCYwJLAlQCuAILA2ADkAOvA6gDpQO8A8QD0APnAwQEHAQ0BFAEZgRrBFIEKgQsBEgENgQQBAUEAAT7A+cD0gOhA6MD0APtA9kD5gP/A/kD+gMBBAcEDAQWBBMEDgQKBAoEEAQVBBAECgQLBP4D9APpA9sDtAOQA1AD/wIrA2UDqwPgAwUE/gP7A+oDAAQUBP4D7APrAwYEJQQWBBUEFgQgBCAEHAQEBPUD0gOWA0MD1AKVAuoC+QLeAgsDBgPoAogCbQL4AmADpgO4A60DlAOHA3MDagMmA7MCbQKQAr4CRQN9A6oDwAPAA8sDOwJuAp8CwwLsAvwC/wLWAgEDGAMpAzYDQgNGA0gDTwNNA0wDVwNlA2YDYwNeA1cDVQNcA3UDdgOGA4UDeAN5A3kDdgN6A4UDkAOWA5QDmQOQA4IDfAN/A4kDjAOIA4gDeANuA4EDkgOYA6kDmQOLA4ADfwOTA6QDtQO+A7oDtgOrA6MDmwObA64DqAOjA5YDoAOdA5wDmQOYA4kDjAOLA4wDlQOYA5oDngOiA6MDpAOrA6cDrQO2A70DtQOcA3UDPQPOAnQCIwJgAdIAjgCDAOgAIAJ9AqUCqwKUAoECsQL4AkwDbgNvA2MDfAOxA9ID4gMABBcEIAQyBEYEYQReBEAENgQQBBQEMAQTBPgD6QPbA8gDuAOeA4IDpQPIA8ID+AP3A+sD/gMBBAMEBgQUBA8EAwQDBAgEEgQYBBEEEQQOBAUE9APdA9gD1AO1A14DDAPmAjkDhwPAA+MD3wP0A+YD6wMABPED6AP4AxMEHAQOBAQEAQT+A/YD7APhA+ADyAOLA0oD1gKIAocCUAI4AkwCywJkAlcCVwIPA1MDhwOcA5QDWAMuAx4D6gJqAkEChALeAjgDdwOZA8ADwQPCA9IDZwKPAscC5gL3AgADDgMcAyYDHwMnA0ADTQNSA1IDZANcA04DWwNmA2gDbANjA2UDVwNQA2ADcANwA2gDZANtA3EDbQN4A4QDjQOJA6MDjAN/A3QDcANvA3cDeAOCA4IDeQN2A4IDhAOUA5QDhgOBA4UDhAOdA6gDtgOwA7cDsQOnA6ADmgOVA5wDswOiA5oDnAOZA5gDmAOXA5ADgwOFA4wDjgONA44DmAOiA6cDrwOsA7IDsQOuA64DoQN7A0MD9AKyAnACDAJiAcsAfQCDAC8BKgJ7AqYCygLQAscClgK6AvMCAwMYA1oDnQPOA/YDDgQmBD8ERwRBBCYEGgT2A+AD6gMMBP0DBAQPBA0E8wPcA8ADpgNoA04DdQOTA6sD6QPuA+ID/gP+A/sDBwQPBAYE9wP7AwEECwQYBA8EDwQJBAQE/gP5A+EDvAOeA2QDDAO3AvwCSAOHA6wDvwPbA90D2wPnA+wD6gP/AyQEHQQLBAUE/gPyA+gD2wPLA8IDrgOHA0kD7wKyAoYCbQJFAggCEALwAQACeALwAjYDWQNgAz0D8AKXAoICZwIvAnQC+QJDA3cDnQOhA8cDygPOA9YDbwK4AuIC+AIEAwwDFwMhAxoDKwM4A0gDTgNPA1oDYgNiA18DXgNmA2oDZQNbA28DZANWA1QDYQNgA2ADaAN/A30DdgOBA6QDpANkA7UDcwNtA2YDYgNoA3ADawNtA20DkwNyA3UDfAN/A4MDeQNzA3IDhwObA6ADqAOrA7IDrgOnA6UDnwOWA5IDkQOXA5QDmgOYA5MDjwOQA4UDfAOGA44DjwOOA5cDngOkA60DrAOrA7IDqwOfA6EDjgNUA+4CtwKFAmsCGwJxAcAAhACTACABAwJnAowCyAIBA/ICywLMAvQCHgNMA4UDsQPHA90D+gMXBDAETgTrA+wD4wO9A64D0APkA90D1gPVA8EDvwOoA4wDagMtAxADQQNwA5UDwgPkA9kD8QPxA/gDDQQJBPoD8AP+A/gDAAQSBA0E/QPzA+gD8QP6A+ADtwOOA1QD+QKTArMCGgNXA3sDoAO2A88D5wMGBAsE/gMXBCoEHQQMBAgEDQQCBO0D4APUA8wDtgOSA24DSQMgA/cC3wKrAnUCDALbAfcBQwKpAuoCEQMTA/ACegIQAhQCKwKFAuwCMANpA4kDtQO5A8EDxQPNA9YDrQK8AtQCDAMEAxcDJQMzAzkDNQMwAywDSgNbA2IDawNsA2oDbwNsA3cDagN4A3cDZANeA10DZQNvA28DbgN6A4UDggN9A3wDgwN6A2IDZQNVA1kDWwNhA1sDXgN5A34DaAN3A3QDcwNvA3EDbANsA3YDggOOA48DnwOkA6gDqwOhA7sDmgOXA5ADhAOAA5ADlAOTA4YDgQN2A3YDfAOHA5ADlQOYA5oDoAOlA6gDqAOqA6gDnAOQA48DfQM9A+AClgKQAlsCEwJjAYwAhACdAAsB0wFWAosC2wIjAxoDEAMdAzADPANPA2sDggObA7QD1QPnAxAELAQpBNsDvwOeA2QDhwOmA48DWAN8A4YDdQNdA0cDHwPjAsECFAN0A5sDtwPLA9MD3APeA/MDAwT7A/QD6APsA+0D/gMSBA0EBgT+A+0DzAPMA84DpgNxA04DAQOJAmgCuwIIAxsDfQOpA9MDBAQcBCEEIAQuBCsEIQQXBBcEGwQGBPAD4QPSA8cDvAOuA6UDeQNaA04DQAMaA+ECkgIEAsgB1wFIAoICnwJsAmICEgIZAmACfgLBAikDVwOFA58DwAPJA8cDzQPRA9kDzwLgAu0C+AIOAxQDJgM0A0QDLwM1A0EDSgNYA2gDbgNpA3EDdwOAA3wDeAN8A3sDcgNrA2gDVAN/A30DeAN/A4kDigOOA5kDqQNvA2EDXANJA1EDWQNZA1UDYwN3A20DbwNYA14DSQNGA10DZANtA3MDfQOMA5EDmAOeA6IDqwOiA50DkwOQA4wDiwN+A4YDkgONA4EDdgN3A34DhQOJA5MDkAOWA5gDoQOjA6QDoAOeA5YDiwOAA3UDXwMXA7ACdwJUAhwCjwHZAIgAkACmAO4AmwFZAp0C+wI1Ax0DAAPSAtIC3wL1Ah4DMgNtA5kDrgPQA/UDAwT3A6YDhwNAA+MC1QK+ArMCsQLXAt8C1wLFAr0CvAJ6AtcCQgOAA8gD0gPFA8oDzgPbA+8DAwT8A/MD5wPeA+sD/gMTBBMEEgQDBO8D0gOnA58DhgNkAzcD/gKTAi4CVAKVAugCbQOgA9UDAwQNBCIEKQQxBDAELgQmBC0EJQQMBPwD7APbA9MD3APVA8sDlQOLA4EDiQNgAzwDAAOuAg4CvQHcAe4B9gHNAeEB6AFoAsgCAAM3A1oDeQOjA78DwgPMA84D1QPZA94D6gL2Ag0DOAMbAxkDGANDA08DRANEA0oDVQNcA2gDbwNwA34DgAN3A3EDfgN3A3UDcgN5A4UDmQOkA6EDmgOQA58DsAOvA8ADrAOXA3kDZQNRA1ADVANPA1gDaQNsA2cDZANXA10DYANvA3ADawN2A3wDhAOIA4sDmgObA5sDpAOkA5sDlQORA4wDhwOCA3sDhwOCA3wDcgN1A3wDgAOFA4kDiQOVA5sDngOdA50DnQOWA5EDfwNsA1wDPAP6AqECQQIZAs8BhwHaAIUAjACgAM8AUwEbAosC5wLTApACZgJaAlcCagJyAn8CsQINA2IDkAOrA8oD3gO0A3sDFwOVAhEC7QHWAd4B7wEgAkoCWQJlAkUCQwKQAhcDZwOhA8MD2wPSA9kD3gPmA/gD/QP0A+8D4QPPA9wD+gMFBAcE+APUA8UDnwN3A2YDVwM3Aw4D4wKLAicC6gFLAt0CWgOJA7kD6AMCBBsEFwQdBCgEMwQ1BDEEJAQaBBME/gPoA+oD8gPiA8kDuAOuA6IDmQOOA4UDWwMSA6IC/QGkAacBrAHHAS0CeALBAhUDVAN8A5kDngO3A8QDyQPKA9YD2APTA9oD0gL3AgsDIwMXAx0DGAMeA0IDTANMA0kDRgNMA0oDawNvA3UDbANkA1wDZANpA2cDcAN8A5gDrgPZA98DwgO+A8wD9QPaA6oDqAOVA4IDgANWA0oDSQNTA1sDWwNgA1cDUgNEA08DYQN1A3sDegN3A3wDgQOBA4oDjgOSA5gDoAOhA6EDlQOGA38DhQN0A24DdwN1A3gDdANyA3MDfQOFA4oDjgOWA5kDlwOXA5wDlgOPA4kDdwNaAycD6gK2ApgCqQKIAlECBAIHAYkAlACiAM4ANgHSAU8CTgIRAvUBvwGoAbEB0AHQAQgCQgKfAvMCVQOEA5wDuQOVAyMDSAJqAeYA0gAHARQBJAF1Ab8BtAG4AcUBDQKaAjADhAPTA9sD6gPqA+4D7wPyA/QD8QPlA+sD3APBA9AD4wPaA9wDvAOTA30DTwM4AycDHQP9At4CvQJ9AiwCvwELAq4CJgN0A6kD0gP4AwcE/gMRBC8ENQQwBCQEDQT0A90D1APUA9sD4wPIA+QD0gO9A7MDsQOnA6ADfwMXA5YC6gGrAZ4BEgJgApYCywIPA08DfAOXA7gDwAO/A70DxgPGA9kD2QPQA9IDsgL1AhYDHQMaAyUDLQM3Az4DPANBA0QDRQNWA0kDYwNmA2ADXANZA00DUgNZA24DdQN3A4sDnQPHA9QD4wPrA/4DMwTpA5YDeANwA20DZgNbA1ADRwNKA04DTwNPA00DQANLA1oDZQNtA3YDeAN5A3gDdgN+A4MDgAOGA4wDmAOeA6EDlQOEA3kDdQNvA2gDbwNtA3ADdAN4A4ADhQOJA4kDlAOVA5UDlQOVA5sDlAOJA3wDaANPAxQD5QLuAgoDDgPoAp8CJwINAYwAnACpAMUACQG7AfcBXQEkARgBAQH/ABoBMwFbAZkB5wFPAq8CBANTA3oDhwNyA6oCnQHDAL4AuQC8AMEA3wADATUBSAFkAccBMQKnAkIDkQPUA+oD4wPeA+cD8gPzA+8D4gPRA8wDxwO0A6gDrQOiA5oDiANGAwoD4wLLArcCvQK1ApYCdgJSAhwCpQHHAYUCDgNgA4wDtwPLA/ED7QMVBDIEGgTfA9gD0QOjA34DdAOEA4kDrQO3A9AD0wPXA8cDuwOlA3wDRgO3AskBkQGTAaMBQwKzAtwCGQNYA3kDmwOyA8gDxwO8A7cDvgO4A8cDzgPSA8UDigLoAhgDIgMmAyQDLgMzAzQDMgM5A0IDTwPsA1kDXANXA1MDSANFA0QDRQNTA2QDaANtA3oDfQO4A80D2wO1AwYEGgTwA60DcANgA1cDVANOA0sDRwNFA0kDRwNHA0IDQgNWA1wDYgNkA20DdAN3A3ADbAN5A3YDcAN3A4gDlwOcA5wDkgOEA34DegNyA2oDZgNpA3ADdgN8A38DhQOIA4kDkgOLA4sDiwOWA5wDiQOAA3MDaQNdA0EDMgNHA1oDUQMtA9YCTwJoAYUAjQCgAKQA0AAVAawAgwCjAJYAmACXAJkAogDGAC4BmwEaAn4C1wI1A1IDZQNGA0oCSgGpANYArAC/AMAAxwDdAAgBJQFLAc4BOAK8AkwDjgPFA7QDnAOkA7UD1APlA+AD4APRA6sDogOPA1UDewNlAyoD9AKcAnQCcQJVAjgCRAJIAjYCGQIDAtQBdgG8AWACxwIXA2ADjAOzA88D9AMUBPwDyAP1AskCXQJxAo0CwQLiAvsCMgNsA6QDtwPWA8UDtAOdA3UDLwOkAuoBigGYAfkBeQLZAhkDWgOSA5sDrgO5A7kDpQOnA6IDqAOvA6cDuAPBA7sDXgLPAg0DDgMfAxEDKgMiAywDNAM+A0MDSwNYA1YDVQNQA0MDPAM7AzoDPgNGA0kDWwNeA2UDbgOsA7kDhQOjA+oDDATNA68DgwNiA1oDVQNOA0UDQQNHA0wDRQM/Az4DSANSA1YDWgNZA2YDbANrA2kDZwNrA2cDawN3A4YDkgOUA4sDgQN9A3MDeAN3A3EDbQNpA3EDcwN7A30DgAOCA4QDgQOGA4oDjAOUA5kDjwOBA38DeANrA10DWANkA3ADawNHA+sCTwKKAZQAjACOAI0AjACQAJEAlACoALoA0AChAJkAnACwANIAVAHXAT0ChAL/AiIDLwMrA2kC/QC4AOgABwG9AL4AwgDXAO0AGAFqAe8BTgLCAkoDgAN/A2oDaQOHA6ADpgO5A78DvAPLA64DfANEA/IC7QLgAqUCYgIhAv4B4QHBAakBpQHRAcoBwAG9AYwBVAHtAVMCmgLTAhEDSgOVA7MDzAPiA9UDLgNVArABOAErAScBsgHnAVgCoAL6AmsDogPHA80DsgOaA3wDIQOSAr4BhAG8AToCrgL+Aj8DdwOUA5IDnwOLA44DfwOPA5EDlQOZA5wDrgOtA6ADUwKGAswCCAMVAyIDBAMeAywDNgNAAz4DSQNQA0wDRgNEAzwDNgM+A0EDRQNIA0YDSgNNA1EDbgOHA4EDiQPoA+oDggOqA7UDgANrA2gDWgOCA0YDPwNLA00DQQM+A0EDSANOA1QDVANbA2ADYgNeA2MDWwNjA2cDcAN6A4IDjAOJA4QDdQN9A2kDaQNwA3ADaANqA3ADcQN5A3oDeQN9A3gDfgOFA4oDkQOVA5YDiQONA38DdgNtA2UDZwNwA4ADbANSA+wCZQKiAd0AjQCNAJAAiACUAKMAuwDgAB0BTgFNAbQAngCeALkAHgGSAfYBSwKYAt0C+AL1AoUC1QCwAOQAHwG6AL0AwADLAOQAPQHAARkCZQLUAjoDPgP+AvACDQM1A3cDcgOEA48DkAOoA6ADZQMfA60CcgJcAicCzQGDAVgBTwEyASoBLQFPAW4BgQF9AUABbgGnAfUBQgKAArkC9QJkA5sDtAO0A2cDbgJkATsBIQEvASUBMgFuAbgBFwKfAjQDhQOyA8oDrgOTA2oDDgNzAtcBeAGjAT4CsQIBAzUDYwNlA2MDWANaA1QDTANpA2gDagN2A28DjwOQA4QDZAJmAqwC0QLwAggDFAMdAycDMQMxAzwDSgNOA0MDPAM8AzoDQwNQA0MDQANFA0YDRwNHA0wDYgNoA2kDiwOiA6MDjgNWA4kDiAOCA3wDXwNKA0EDPwNHA0gDQwM+Az0DQANIA1QDTgNSA1UDUgNSA1YDVwNcA2IDagN3A30DhQN+A3UDdwNvA2QDXgNhA2IDZgNrA3ADcgNxA3IDeAN9A3wDgQOHA4oDkgOUA5MDiQOKA3kDbgNuA2kDagNyA4MDdwNTA/UCdgLUAVMBuACUAJAAnACiAMcA7wAcAUwBigHZAZcBugCGAKcAxgBdAbsB/AE/AmgCfwKOAncCSAGwAMAAJAHXAL4AvwC/AOwAbQH3AUICkgLvAvUCxAKAAmYCgALDAvMCFQM3A2ADdgNmA1sDIQPeAo4CCQLVAVoBDAH4APoA/AD+AAIBDAESAS0BWAFRASgBMAFYAYkB2QEeAlACqAIQA0oDYgNMA3QCawEkASIBOAE4ASwBJwE/AXABzAFOAuwCcAOUA7kDuQOaA2gDCgOBAtsBdwGKAS8CmALqAhUDJwMtAwoD/QIAA/AC/wIcAzADOANHA1IDZgNbA1cDhQKOAnYCjgK2AtoCCAMUAyEDHQMxAz8DQQNGAz8DNwMuAz4DUgNeA2ADWwNHA0cDRQNIA0UDVwNaA3ADgAOPA4gDZQNnA44DkAOTA3cDWgNjA0UDOANBA0ADQAM7A0IDSgNIA1ADSwNGA0UDRANKA1MDTgNWA10DawOJA4UDggN1A28DZgNmA2MDXQNZA2ADZANrA20DbgNwA3IDewOAA4kDkAORA5IDkgOSA5MDjwOMA4ADfgNqA2YDYgNrA3wDegNgAxcDegIMAqIBGgGsALIAtQCtAN0A+AAiAWABvgEgAiECugElAacAmACkAE8BrgHDAfMBIgI4AiECsQGxALAAKQH/AMAAwACqAB0BzQEmAmoCrgLSAn8CSAIQAvsBGAJQAogCtQLeAhUDRgM2AxUDygJ+AhsCjgEBAf0A+gD8AOUA/QD/AAAB/wACAQcBDQEVARIBEgEsAU0BfgGrAfwBVQKVAskCxAK5Aq0BBgEhASQBWAFbATIBKAFKAUcBjAEVAqkCOwOAA58DiwNiAz0DAgOPAs4BbQGAAe8BUAKlAtAC4wLNAq8ClgKVAo4CpgK3AsMC2QL+Av4CBgMEAwYDwwLWArsCrwKiAqAC2gL4Ag0DJgMuAy8DKAMxAzEDJgMrAzQDTANPA3QDeANzA2wDSgNCA0YDSANQA2EDWgNsA2IDYgN0A+0DhgOIA24DUgM8A1QDaQM3Az4DPwM5A0cDTQNNA1ADSwNDA0IDQwNGA0oDTwNZA3ADcAN3A3oDfgN8A3UDagNdA1cDVwNQA1kDZANpA20DcQN0A3kDfgOEA44DkgOSA5IDkgOTA5IDkgONA4IDewNxA2YDXwNdA2kDdANlA0ADdQIPAsIBBwGlAMkA6ADNAOgACwEzAXMB+gFPAncCNQKwAREBrwCgAKIArwBrAZ4BwgHaAcEBiwHPAK8A5gAxAcEAwwDBAFwB+wFHAosCwwKTAkUC5AGcAXABvgEIAioCWQJ9ArsC2gLLApkCWAIDApwBDwH3AP4A+AD+AAUBAwEFAf8A/gABAQQBEgEKAQwBDQEZASQBOgFnAZ4BzgEMAjwCTgIjAiUBHwEdASEBWQFJATMBKgE0AUYBbwHuAW8CEwNnA2gDRwMiAwoD2QJ+AqIBagFpAaYBBwJOAngChwJ0AlUCKAImAiwCQwJYAmsCgwKTAqYCvAK3ApwC7wL3Au0C1QLCArMCqALpAggDFQMdAxsDHgMjAx0DJgM1AzsDQgNMA20DhQOTA54DdgNOA0MDSANDA0YDUANYA1oDXQNcA38DegN/A3UDawNUA0gDTwM0A0IDPQM2Az8DRwNKA04DSQNCA0IDQgNKA0ADTgNUA1gDaQNrA2kDcQN1A2oDaQNfA1cDUgNOA1cDZQNqA3ADcAN7A4IDhQOMA5IDkgOTA5IDkgOKA4sDigOEA3sDeAN7A2wDUwM0AzIDRQNbAzgDiQLdAWkB6wCiABMB8ADLAO0ADQFAAZcBGwJkApECggIfAnoBFAG/AKkAqwCgAPgAVwFvAVYBLQHhAK0AvgBLAcUAxACwAKUBGAJ0AqwCegI4At4BiQEsASoBbQG5AcoBBgI2AlgCXAIbAv8BrgFEAfIA8AD5AAwBDwEZASABPQFEAWIBYAE1ATEBUAFMATsBDAELAQoBHQEyAWUBgAGoAcsB0AG+ASIBIgEcASMBVAEzASoBMQE+AUcBZAHTAVIC6wI6AyUD5QKzApwCeAJYAqQBagFYAWYBrAHyARsCGgL+Ad0BvwGwAbgB0gHoAQUCFgIxAksCXQJNAjIC+QICA/oC8gLuAt0CxQLTAvgCAgMFAxADGwMXAyQDLAM2Az8DRgNfA3kDkQOaA40DawM/A0ADRANXA2sDagNdA1kDZANUA1oDhgN/A24DXQNXA00DQQMzAzwDOgM6AzsDRgNHA0sDSQM6A0ADRgNFA0oDTANPA1UDXwNeA2QDcANzA2kDZQNfA1ADTQNOA1UDZQNqA28DbwN/A3sDhgONA4kDhwOFA4IDfAOAA4MDgwN2A3ADdwN0A2YDYwNFAwkDzQIUAwIDRAKXAR8BugC5AEQBAQHTAOgAFAFLAZwBBwJHAocCoQJmAusBjQEtAd4AygC2AKMArADjAAAB9gDEAK0ArwBnAdgAwQDFALwBMgKCAl4C1AGUAT0BAAHiAPIAIQFRAWgBuQH2AQMCxgF0ARAB7gDgAOwA/AAiATMBRgFFAWoBgwGiAckBAAL/AdIB8QHeAZoBHAEOARABDAExAUABSgFdAWEBYAFLASEBUQE3ASMBVgEsATcBNAE2AU8BeQHZAUECtgLiAr0CaQIyAh4CCgL6AeABdgFvAWUBaAGFAaIBlgGFAYABaQFpAWcBfgFwAYIBlgHMAeoB6wHYAbMB/QIEAwADAQPyAvEC6ALVAuECAQMRAxYDFwMdAyIDKwMwAz0DSgNiA3QDgwODA2sDYANEAz8DUgNqA44DmwOQA24DawNnA2wDpAN2A1wDWgNWA00DPwM0Ay0DLgM7Az4DSANGA0IDPgM3Az8DQgNCA0IDRQNFA00DTwNRA2ADZwNnA2wDZQNgA1cDUANUA1cDYQNnA20DcQN1A30DiAOJA4YDfgN5A3IDcAN0A3wDfgNsA2sDcwNsA2ADXANPAwcDrwJ0ApMC1AEmAd8AsQDhAGMBDQHSAPgAIgFYAbMBCgJVApMCvwK9Am8CHwLJAWkBPAE4AQsBvgCnAKcAqgCqAK8AsACOAfwAxQDWAKsBLgJXAtkBGQHYAPEA8gDdAOUA8wAYASQBdwGOAWsBBgHeAPAA6gDsAPAABAEfAUIBaAGKAb8B4wH3AQ0CNgJTAmACXALeAekBngEaAREBEQENASEBJQE0ATcBIwEgASABHQEnASgBLwEuATABPAE8AVMBfQHmATgCSwIOAusBtAGyAZ0BkwGZAZwBmgF4AWABXQFgAVsBXgFeAXMBbwFtAXMBawFvAW8BcQFxAXMBdgFpAXsBBQMHAwYDAwP/AgMDAAPnAusCAAMMAxYDGAMiAyQDLgM3Az8DRgNMA1wDZwNvA1gDSAM+A0cDVgNmA34DiwOPA34DjAOfA7oD0AOUA28DbgNMA0ADMgM0AykDTQM8Az4DRANBAzsDNgM0AzsDPwM8AzwDQgNDA0kDTgNVA1cDXgNqA2oDaANcA1QDSANRA1wDYwNmA2kDbgN7A4IDhAOFA4EDeANwA3ADbgNqA3IDeANnA10DaQNqA1oDUANDAxwDswL5ASACfAH6ALoA0gD/AG0BFAHVAPAAKQFnAcMBIgJbApoCxgL+AnMCZgJhAmoC3QG3AZ8BWgE7AfUA5ADkAAsBvAGpARgByAATAboBEwLxASAB2wDgABIBOAH0AOEA5QDqAPIABQHvANUA7gDuAPMA7ADsAO8A8gAfAUcBewHDARQCTgJgAmQCgAJ1AoACoQJzAkEC2wGBARUBFAEQAREBFAEVAR8BCQEaAR8BHwFJAWsBNQExATgBQAE8AWoBkgGuAXEBTAE8AUwBSgFIAUoBTAFaAXABfAF4AV8BWwFcAV0BXgFdAW0BagFlAWwBbwGYAZkBlAGVAaQBnQGuAdgBCQMMAwwDCwMNAwsDBgMFA/oC8AIBAw0DEwMZAyYDMQM4Az4DQgNFA0gDVANZA0oDPQM2A0IDRgNUA18DYANfA24DqQOwA7YDvgOeA3oDYgNEA0IDLwMnA0MDcAM6AzYDNAM1AzYDLQM0AzQDNAM1Az4DRQNKA1IDWgNcA2ADYwNhA2UDXQNUA0oDQgNRA10DYQNmA2wDdAN8A34DgAOCA3sDcQNwA24DawNoA2YDbwNjA1kDYANhA1QDSgMtA/ICjgLyAYUBMAHOAMoA6wARAVcB+gDgAPQAKAFuAbkBDgJHAoACrAIQAzoD3wKGAlMCNwIMApoCJwIKAvEB+AELAlYCYAKtAScBwgBCAbcB7wF2AdcA2gAtAWcBkwGBATsBAgHuAOMA4wDkAOUA7QD8ABsBKgH9APAA9wCCAUwBoAECAlUCnQLIAtcC3ALPAtwC1gKuAmICFALLAX4BXwEWAQIBAAEbARYBFgEYARcBLQFsAZsBRAFBATYBOwFGAUoBQQFJAUcBQQFAAUMBSwFNAVEBUQFSAVEBUwFaAVQBXAFdAV4BQwFkAWYBZwF9AakB/AErAiQCDQL7AQ4CCgIDAioCEgMRAxIDFQMUAxsDCgMEA/MC7gL0AgADCQMQAyMDKgM6AzkDOwNAA0MDSQNIA0MDNQM1AzsDPgNQA1ADRQNXA3cDkQN8A4QDkANxA1gDUANFAz8DSQMzA08DJQMvAy4DKAMnAywDLAMwAy8DOAM9A0cDUQNXA1kDWwNhA2ADXQNeA1sDVwNMA0YDQgNTA1wDWgNgA2kDeAN7A3sDfQN+A3oDcgNvA2wDaQNlA2UDXwNeA1MDVgNXA1MDTAMrA9QCZAICApwBDwHdAN4A+AAdASEB7QDnAPcAJgFbAaIB7AFFAnoC6wJPA3kDYAMvA+QCvgLAAr0CsgKlAsYCqgK6Ag0DrQKYAcgAygAvAYwBmwHjANoAHAFyAawB4gHzAdwBlAFSAQQB/wDsAAIBJAFNAXYBeQFLAUsB/wAFAV0BzwEjAokC6gInAzcDPQM6AyQDIwPjAn0CIgLMAW8BXAFrAaABZQEgAS0BOAFWAYYBpwHxAQ8CdQFMAToBOQE5AVABRAFRAUcBQQFIAU8BWAFPAUYBRwFNAVABWQFWAUkBRwFbAV4BWQFkAXcBhAGgAbwBAwJPAm0CiQJ/AosCiQJmAocCGQMWAxUDFQMVAxcDFwMHAwID8gLzAvsCBgMNAyIDKAMpAy8DOwM7Az8DQwNDAz0DMgMxAzEDLQNGA0EDQQNSA20DZwNQA1gDUgNOA0YDRgM/Az8DOwMoAyIDVgMiAyQDKQMoAywDLAMsAywDOANMA0oDUANaA1kDWwNeA1kDWQNZA1QDUANMA0QDPgNHA1cDWQNbA2YDcQN2A3sDewN7A3YDcgNuA2oDZwNjA2YDWANTA04DTQNPA00DTAM+A/cCtQI9AroBJAHPAMgA7gAJAQIB3wDjAPgAHAFXAZYB9wFcAqkC/gJyA54DoQOIA2ADLQM2A0UDLwNHA1MDUQNOA/cCowJyAcsA0AAiAVAB/ADaAOgAUwGkAfEBPgKDAlQCHwL2AZIBRgE9AUYBbQGtAd0B2gGhAUEBBAH6AFYB6wE+AqwCIQNgA4QDlwOSA3oDYQMXA6wCVwIGAr4BvwHmASACGAIAAtMB3wEKAiICRAJwAmkCwAFHAU0BPgE9AUQBOwEsAUkBRQFpAXQBkwGSAXUBXQFJAUwBUAFSAVgBWAFbAWsBeQF/AZoBrgG9AeEBLQJpAqMCxgLSAt4C5gLeAvACCwMZAxYDFQMVAxUDGQMKAwMD/AL4Av8CCAMPAyMDKAMpAysDNQM2AzsDPgM8AzsDMgMrAy0DKQMvAz4DXQN1A28DRwNFA0QDRwNGAz4DOgM3AzMDJQMwAysDFwMjAygDLgMuAy0DKAMqAygDLAM8A1IDTQNNA14DXANbA1cDVANTA1EDTQNCAzwDOwNHA1MDVANYA2IDZwNxA3kDeAN5A3MDcANtA2kDZgNlA2UDUwNMA0kDRQNNA0kDSQNIAxwD0gJxAuoBXwHfAM8A0gDbANcA2ADnAP8ALQFlAcEBbQJcArICBQNyA6YDwgO6A6sDfAOWA58DcAN/A6EDkgOeA2wD3QKSAdgAzAD6AOcAvwDzAC4BdQHOATMClgLKAtECvgJ3AggC5wHDAYQBwgH+ATMCQwIEAokBGAH/ADwB4gFHArcCLwN0A5UD0wPhA8wDnwNPA+oCnwJsAjQCKgJeAoUClgKeApECYAKWAqsCyQLmAucCAAJIAUUBTgFLAUUBPwFAAUsBZAF1AYYBmgGvAcABmQF4AWQBYQFqAWgBhQGSAZIBmgGZAacBwgH5ASUCTgKAAskCAQMbAxgDLAMwA0YDDAMKAxgDFgMVAxUDFwMSAwcDAAP/AgEDCAMSAyEDIwMoAywDLgMwAzADOQM3Ay0DLgMsAysDOAM/A10DfQN0A1kDRgM5Ay8DQANAAzgDLgMyAywDLQMmAx8DIQMcAyMDKQMsAy8DKQMoAyUDNAM5Az0DQgNVA14DWgNYA1EDTQNNA0kDRAM/AzkDOwNAA0wDUANWA1kDYgNqA3IDcQNvA2wDbwNsA2kDZgNnA2MDUQNFAzsDMwM6A0QDRQNDAzAD7AKaAhoCkAH8AN0A1wDSANIA3wDzADcBkAHKATwCZAKXAuACMAOCA64D0APWA84DrAPbA7MDmAPSA9YDzQO9A30D/wIpAigB0wDAAL4AFAFuAbAB7gEjApAC6AIUAxUDHwPWAooCTgIUAu0BFwJOAn8CkAJEAsoBOgH+ACIBqgEhAqQCHwN4A50D1APoA+UDxAN6AzsDBAPOAqoCpgK7AuMC/QIcAykD9wIPAygDSwNaAxwDPgJ3AUMBQAFEAUsBSgFOAV0BagGCAZEBoAG9Ac4B5wEGAvYB5gGvAYoB5AHtAdIBwwG9AcQB7QEtAnMCmwLCAvcCKgNMA1kDcANqA34DBwMEAwUDEwMQAwsDEAMWAwoDBgMDAwQDBwMOAxwDIgMnAysDLAMsAzEDMgMxAywDKwMpAzEDOwNFA1IDWwNTA1ADTQM3AyoDNQM5AzIDLgMsAygDJAMjAxsDGwNHAyQDLAMlAyoDKAMnAygDMwM7A0ADRgNXA1kDWQNXA08DSQNLA0MDQANIAz0DOQNBA0gDTANRA1UDVgNnA2gDagNmA2cDbQNqA2cDZQNkA2EDUgNAAzEDKAMaAykDKAMoAyUDBQO8AkQCxwEoAfMA5QDiAPUAJAFtAa4B+gFCAowC0wL7AiYDdgOcA8IDzwPVA9sD3gPeA9UD3gPeA90D1gO9A5sDPgO+AvABfwE4AWkBzgEWAisCUgJ0AtACDAMsA0kDPQMWA+ICpgJxAkcCcAKfAsYC1AKYAgoCfAEKAQUBggEFAnIC4wJiA50DrwPNA9wD1QO5A3wDYgM9AxYDGAMoA08DZwOBA40DdAN6A5sDugOvA1MDhwKzAVABSgFEAUQBTAFeAWEBcQGDAZQBqwHGAecBHQJNAk4CPgINArcBHgJGAi4CIAILAg4CLwJrArEC4QIEAzEDXQN9A4YDmgOYA5EDBgP+AgkDCAMLAwgDCQMXAxADDAMJAwcDCgMJAx0DIgMlAycDKAMoAyoDLQMsAysDKQMmAywDMQMwAzADNQM/A0IDSwMtAyUDNgMvAysDKQMnAyQDLQMvAyIDFwMcAzkDJQMgAyYDKAMnAyoDMwM7A0YDSgNSA1UDVANRA04DSgNFAz4DPwM/Az0DPwNEAz0DSgNLA04DVQNUA2IDYwNdA1wDagNnA2UDYwNhA14DUgNFAzgDNAMZA98C3gLJAroCvAKkAmwCAwJTAQQBGgFHAXQBlgHIASECagLWAiQDUQNmA3gDmwO5A8EDzAPRA9wD5wPkA+UD2QPYA98D2wPOA6cDVgMHA6sCZgIZAk8CagKwAsoCzALYAvECNQNRA2QDVQM2AxAD5QKpAqcCvALiAgMDBwPcAkcCmAELAQoBZAHlAUwCtwI9A4MDlwPCA+AD7QPJA6YDsQOfA5QDhQOLA5QDrQPGA8QDtwPHA+MD8gPcA7QDAQMqAn8BXQFNAVYBWgFWAWgBcgGIAZ8BsQHcARcCUAJ7Ao8CjAJeAh4CPwKWApUCewJvAm0ChAK/Au8CGQNCA2oDhQOfA6gDtAO0A7gDAQMGAwwDBwMGAwUDCQMWAxQDEAMLAwkDCgMLAx0DIAMjAyQDJQMlAyYDKAMoAygDJgMkAygDJQMjAx8DJgM2AzcDNgMlAyIDLQMjAy8DQQNDA0QDUgNWAzADGAMMAxgDEQMmAygDJwMpAzEDNwM9A0MDSwNNA08DUANLA0UDSwNDAz8DPgM8AzwDPAM+Az0DPAM9A0sDUwNXA1QDWwNcA2MDaANmA2MDYQNgA1oDUQNEAz4DNgMqA/4CzwKEAkICJgIZAhwCCQKIARUBVwHTAf4BOAJvAmcCLgNLA2oDmAOkA6UDsAO4A7gDxQPYA+UD6QPcA9gDygPNA9kDxQOkA4MDZANMAyID+ALiAvICHwM8A0QDOAMvAysDRwNmA3ADZgNLAzQDHAMBAwYDEwMcAyoDMQMPA4oCrgEVAREBWwHSAS4ClAIIA2MDiAPNA+4D9wPQA7sDxgPQA9UD1wPKA9kD6wP8A/ID2APgAwIEFAQMBOkDgQO9Ai4CpQFxAWcBaAFlAW0BfQGWAacBywENAkQCgAKoAswCyQKeAnACXwLGAuwC6QLgAuUC6gIWAzsDXQN6A40DpwPFA8IDxAPaA8sDBgMEAwoDAQMLAwEDCAMSAxYDFgMPAwwDDAMNAxoDHwMgAyEDIgMhAyIDIwMkAyQDJQMiAyMDIgMcAxkDIgMnAykDJgMiAxkDHwMfAzkDPwNCA1sDaQNlAzkDHgMUAw0DDQMlAyUDLgMwAzYDPANBA0kDSQNKA0wDTQNDA0ADQQNAAz4DOwM5AzkDOAM8AzoDQgNFA0wDUgNUA1YDVgNhA2QDZwNkA2EDYANbA1EDTwNJA0IDOQMzAykDCgPZApMCUgIQArsB2gGZASwBVQH4AXoCzQKPAjwDXANwA4MDjQOaA6QDsQO+A70DxwPfA+YD3wPZA8sDvgPIA9wD1AO2A5QDjAOBA2UDSQNbA2UDdgOJA44DeQNoA1MDUQNeA3kDdANgA1ADRgNUA0YDPgNDA1gDYQMqA7gC2gEiARoBdwHUAUgCtAIhA1oDnAOuA9YD5QPMA68DuAPGA9YD4QP9AxYEKgQ2BB0E/wPuA/oDEQQiBAsE4ANEA8QCNwLiAaQBewF8AYEBfQG6AdEBCAI9AnwCsgLgAvkC+ALLAqsClgLKAh4DOwNCA0cDUANWA4ADmAOwA7cDxgPQA+UD6wPtA+IDBwMAAwAD+gIDAwsDBAMJAw8DEQMMAwsDDQMMAw8DFAMYAx8DHwMdAx0DHgMgAyEDIgMlAyMDFwMSAxMDEwMcAxsDFgMRAxMDFQMdAygDNANLA1gDXgNdA1oDOQMkAxkDKAMcAycDLQMwAzcDPgM8A0oDTANIA0oDTwNDAzsDQAM/Az0DOQM3AzUDNQM3Az0DQwNMA0sDTgNTA1UDWANfA2MDZQNjA2ADXgNVA0oDPANCAzsDNgMxAygDCQPWAp8CZAIvAssBdAFTAUIBPAG6AR0CWwLTAjADXwN1A4IDmQOsA7kDvAPIA8MD0QPZA9YDzAPMA84DuwPEA94D0gO+A58DlQOQA38DewOTA6oDowOfA48DdQNkA1sDVwNjA28DdQNrA2oDYwNqA3IDcQOBA4kDegM2A8YC7gErATQBpAH4AWAC7QInA1oDcwODA5QDowOlA6QDugPZA+oD7wP9AxgEPAReBEMEGgT7AwoEFQQfBC8EDAS9A1cD6wJ7AiYC5QHMAd8B8AH9ARYCQAJ7ArMC7gIWAzMDKwMOA/AC7QLNAh4DYAN2A4wDogOnA8YD2APkA98D1wPsAxIEHQQSBAEE/QL6AvcC9AL5Av0C/QIEAwsDDQMNAw4DDAMMAw8DFQMbAxsDHAMdAx0DGwMfAx8DIQMjAyIDFgMLAwkDCgMOAwwDDgMLAw8DHQMnAzEDQgNNA0MDPAM8AzgDKwMfAxYDDQM1AysDKgMsAzYDOwM/AzsDTANJA0kDSQNOA0sDOgM+AzsDNwM0AzIDMAM1A0ADRANIA0kDUQNXA2QDXgNhA2IDZANhA18DXANPA0MDOgM2AzQDKwMnA/0CugJ8AjEC9gHkAcEBqQG7AcQBpwFwATMCawLpAj0DYwOSA5kDowPAA8sDzAPQA88D0QPMA8gDwwO8A7wDsAO+A8oDvAOzA5gDigOIA4kDlgOoA7EDpgOZA4sDcQNmA2QDXgNjA3EDdwN7A3kDfAOHA5UDngOaA5ADcgM0A6wCzAEsATYBegHjAVQCsgIGA1ADYQNqA34DigOWA6YDugPlAwoEBgQLBCQESgRxBFsEKwQgBBYEJgQ1BEcEUgQUBOYDiAMdA80CdAJgAnQCggJsAmsCggLFAvkCLQNMA2EDawNHA0YDNAMPA/oCYwOHA6QDwwPlAw8EFAQIBPQD5wMBBDUEWQQ3BCcE9AL1AvQC+AL/Av4CAQMHAw0DDgMOAw8DDwMPAxEDFwMbAxsDFwMWAxUDEAMdAxwDHgMeAxsDFAMIAwADAAMGAw0DBQMOAxMDGAMhAzoDQgMtAyUDIgMnAx8DIAMYAwwDDwMhAyUDMwM1AzgDPQM+Az4DQANKA0gDSQNJA0oDPwM9AzoDNwMyAy8DLgMyAzkDPgNFA0oDUQNcA2QDYANjA2QDYQNfA10DVANKAz8DOQMzAysDKQMXA+YCyQKUAlgCHAIgAjACMgI/AjwCOgKpAQYCjQIOA0sDbgOhA6wDqAO7A88D1gPhA9oDzgPHA8ADuAOvA64DpwO5A7MDoAOZA4wDggOCA5IDrAOzA6YDnQOWA4gDewNvA2wDZgNtA3QDewOBA4ADgwOcA6EDqQOeA3kDWwMLA4ICwgE2AUcBpgEcAngCvgItA2ADgAOKA4sDkgOwA7IDxAPfAwIEHgQvBFEEaQR5BHEEXwRABEUEVgRgBHYEeQQuBBQE7gO2A3ADHgMaAx4DCQPmAt0C9AITA0YDWQN4A5YDjAOCA38DfANUAx8DQQNxA5kDswPaA+8DIAQfBAME9wMHBEAEbQRfBFgE8AL1AvYCAgMIAwMDBAMGAwoDDAMOAxIDEgMUAxADEgMUAxUDEgMRAxADEAMVAxwDGwMcAxgDEQMNAwAD+QL/AgMDCQMRAxUDEQMbAyQDHQMXAxoDHAMbAxkDFAMNA/8CEQMkAyoDJQMmAzgDPQNNA0ADRwNIA0gDSANIA0gDRAM/AzoDNgMxAy0DJgMsAzMDPANFA0kDTQNVA10DXwNlA20DaQNgA1cDUANZAz0DOQMyAyoDLAMnAx8DCgPjApgCbQJ9ApsCmQKmApkCUwI+AuYBtwIdA2IDjAOsA7MDuAO6A8wD3gPmA9sDywPBA7YDrAOuA6IDmwOTA40DgwODA4ADfwN6A5ADngOnA6UDmwOPA44DiwN8A3gDeAOAA4YDgQN7A3wDhgOUA54DpgOdA3gDXAP2AmwCwAE6AVoBwAE8ArACCwNIA2UDfAOfA6sDmwO9A8gD0QPqA/4DHgQ9BGAEdARoBFoEbQRkBGMEaQR7BIoEhQR+BGkELgQpBO4DtQOyA6gDngNGAy4DVQN7A4oDmwO4A7QDqQO9A7IDqwN3A04DWANuA3sDnQO8A9QD7gMbBBIE/gMSBDoEXQR/BHEE6wLqAvIC/wIAAwEDAQMGAwoDCQMFAw0DEQMSAw0DEAMRAxEDEAMPAw0DDgMQAxYDFwMUAxIDEwMQAw0D/AL5Av0CBgMKAwoDEQMQAxMDFAMYAxgDEgMTAxMDDAP/AhEDHQMkA0YDKQMoAzUDSgNIA0oDSwNIA0sDSQNIA0cDQAM9AzkDNQMxAy4DJQMkAy8DNQM9A0MDRwNNA1QDWgNbA1sDcgNrA1YDRANGAz0DOgM2AzMDLQMsAyoDFgP1AtACzALPAvYC7QLdAqECTAIQAjgCugIjA1kDdgOaA50DqwO6A9UD6APmA+AD0QO/A7MDpwOiA5kDlAOOA4YDfAN0A3gDeQNxA3oDkAOVA5IDkwOJA40DmAOcA58DngOWA4gDfwN6A3kDhgOHA50DoQOiA4wDVAPwAmgCxwFOAXcB0QFPAuMCGwNOA34DkwOnA7MDrQPEA9ID2APyAwwEIwQ4BFgEZwRLBEAEXARUBEoEUARcBH4EjAR/BHkEbARpBFgEOwQkBC0E9APgA8ADxQPaA8AD5wPXA9UDzgPvA+cDuQOQA34DiQOlA7ADqAOyA8IDywPnAwAEFQQQBCcETARbBHME6QLrAvUC/AL9AvwC+gL9AggDBgP/AgcDDAMUAwoDDAMNAw4DDAMLAwoDCwMNAxADEQMPAw0DDwMRAwwD/wL5AvgCAQMEAwkDBwMKAwkDDgMYAxEDEAMOAwkDBAMCAxsDDgMgAyoDKgMpA0ADQgNHA0ADQANFAz8DRANMA0ADPAM9AzkDNgMyAy4DLgMkAyMDMAM3AzsDQQNJA1ADTgNQA1MDagN7A3YDYwNFA0UDPAM7AzUDMQMxAykDFAMNAwMDCAMQAxoDCQPmApoCPwICAgYCngISAzoDXwN/A4cDsAPAA84D4gPlA98D1gPPA7QDpQObA58DnwOgA48DegNxA2wDaQNnA20DfwOMA4QDiAOBA4YDjQOXA6MDpgOSA4UDfgN9A3UDeQOBA5MDmwOiA5UDZQMDA4ECtQFEAZIB9QGBAgEDKgNjA5QDpwO2A7gDtwPBA8oD3APqA/oDBgQVBC0ERAQ0BC4EPQQ8BDcEPQRRBHEEdgRgBFEEVwRqBIEEfwRZBGgEMAQxBCUEMwQOBP8D+QPtA/YDDgQKBN4DvAO0A6gDvAPHA88DvAPGA+QD5QPiA+gD9gMEBBYEHgQpBEQE6wLsAu8C7wL2AvoC9wL4AvwC+wL5AvkCAwMRAwcDCAMJAwsDCQMHAwYDBwMJAwoDDAMLAwoDCwMOAwcDAgP2AvAC/AL6AgADAAMEAwQDDwMWAw8DCAMHAwcD+AL9AgwDDAMbAxgDLAMbAzkDPgM/AzQDNgM6AzYDOwNJAz0DOAM8AzkDMgMsAywDLQMlAyEDMAMwAzQDPwNJA0sDSANIA08DXwN1A3gDaQNaA0kDRQM7AzUDMAMmAycDGwMbAxoDGgMjAyIDDAPlAq4CegJHAvsBaALFAigDagOGA54DtAPHA84D4QPmA+QD5APeA78DsgOpA6cDrAOgA5ADfgNyA24DawNqA2MDdwN/A3oDfAOCA4MDkAOdA6cDngOLA4ADegN2A3QDcQN6A4sDmAOdA5ADaAMHA2ACcQFMAbIBFQKpAgcDRANuA5MDtwO9A74DxgPEA7UDwAPMA+MD9gMYBEAENAQaBA8EIgQwBCoEMQRLBHAEaQRdBEUERARRBGcEdQSNBIYEZgRkBGQEcQRJBBwEBgQBBB4EKQQIBNsD0APMA9gDAgT5A+MDxQPgAxwEGwQFBPMD6APqAwYEJAQWBC0E6wLsAu0C7gL0AvQC8gLyAvMC8gLyAvYC/gILAwIDBAMFAwcDBQMDAwIDBAMFAwUDBQMFAwUDBQMDAwMDAAP8AvUC+wLyAvgC/wIBAwIDCwMNAwcD/wIAAwMD9ALyAgADCAMPAxgDJQM+AzIDOAM0Ay4DLAMxAykDOANAAzcDMgM2AzUDKwMnAy4DKgMnAyYDJAMmAzEDPQNJA0YDQwM/A0EDSwNaA2gDZANaA08DRQM8AzYDMgMvAyIDJAMkAyADJgMzAysDDAMGA+UCqQKWAikCKgK/AikDfgOdA7EDwAPNA88D1QPUA9sD3wPgA94D0gPDA7wDqwOaA4YDgQN9A28DbANqA2EDYANtA20DewOEA40DlwOhA6QDmgOHA3wDcgNwA2kDaQN1A5MDkQOCA3EDUwMDAxICRwFsAdQBRwLNAhcDTQOCA50DrgO0A60DrgOpA68DuwPFA9wD+gMWBDAEIAQGBAMEEwQfBBoEIgRJBG0EZgRYBD0ELAQyBEIEXQR/BHoEdAR2BHoEYgRFBDAEIQQpBEQELATvA+UD7wPyAxsELAQVBOwDzwPrAzQERAQsBBEEBATyAxkETQQzBCsE7ALsAu4C7wLvAvUC8ALwAu8C7wLtAvYC9wIAAwMDAQMDAwQDAgMDA/8CAQMCA/8CAAMDAwIDAgP+AvwC+AL5Au4C6wLyAvYC8wL6AvYCAwMHA/8C9ALwAvYC7AL3AgMDDAMNAxMDGQMnAykDNwMwAx0DIQMkAyEDJgMwAzEDNAM1AzIDLwMvAzIDNAMfAyYDJgMmAy4DOQNAA0MDPQM6AzsDPgNEA0wDTwNSA1QDSAM7AzoDMwMxAywDLgMwAywDLwM1AzADJwMZAwEDxgKVAj0CHgKaAhUDXQORA6EDtQO4A7MDuwPEA9QD2QPYA+QD4wPUA8IDsQOcA4QDbQNsA2wDaQNlA1wDWQNiA3MDgAOGA44DkQOSA5oDlQOEA3sDdANqA2cDYwN5A4wDfwNqA1cDQAP3AvgBRwF3AdoBSQLFAgcDPgNkA4kDjQOIA44DlQOcA7ADywPEA+ID/AMHBBkEFQT6A/kDCgQPBBUEKQRQBFgEVgROBDIEIAQmBDAESARvBGYEXARjBHUEZQRTBEUEYQRfBGAEIgQVBPwDHQQnBEQEMAQWBOMD4wP8A0QEUwQxBBwECAT+AyYEVARUBFQE7ALrAuwC7ALrAu8C8ALvAusC6gLvAvQC8gL5Av0C/gL9AgAD/wL8AvgC/gL/AvsC+AL7AvwC/ALuAvAC7gLuAuYC3wLoAu0C9AL0AvcC/AL8AvkC9QLoAuoC5gL1AgEDBwMKAwkDEAMsAxoDKgM2AyIDGgMWAxgDHQMiAyIDJAM5AzUDMAMwAzADMgMqAyYDJgMlAygDMQM4AzwDOAM0AzYDOQM7Az0DPgNNA1MDTgM9AzoDOQMzAzIDNwM4AzUDNgM7AzgDMwMqA/kCxAKVAm0CSwJwAg4DUAOCA4gDlgOXA5wDqQPAA8YDwAPCA9ED0QO7A68DnAOGA3YDagNeA2YDZQNaA1QDXgNoA3cDfAN8A3wDfwOEA4YDiQN/A3sDeQNuA2EDXgNwA38DdwNbA04DLwPGAhgCfAFMAbIBBAJ6AuECJwNCA18DcgN8A4YDjwOfA70DzwPNA9sD5wPyAw8E/wPnA+MD/gMFBBYEQwRJBDMEMgREBDcEHwQSBCMEPARgBFsERgRPBGMEbARuBG8EewR5BHAEbgRCBD4ENgQvBEAEGQT4A+0D8wMiBFkETgQtBB8ECgQABBUEPwReBHoE6wLoAuYC6QLmAuoC7QLpAugC6QLuAu8C7wL4AvsC+wL9Av4C+wL7AvQC6AL4AvoC+gL3AvcC9gLsAuQC5QLmAt4C2QLgAuoC8gLzAvYCAAP8Av4C+ALwAuYC7ALtAvgC/QL8Av0CBQMPAxIDCQMkAyEDFQMVAwwDEgMTAxgDKAMzAzYDMgMvAzADMwMsAyUDJQMlAyUDJgMyAzUDMwMwAzADNQM4AzoDPQNBA04DSwNNAz0DOgM4AzYDPANAAzwDQQNFAz8DOAMyAxQD7ALNApoCdAJHAskCNwNfA24DfAOCA5oDpQOnA6sDrAOxA74DtgOkA5QDgQN1A2oDZwNaA14DVwNWA1kDawN3A3sDeANvA24DawNwA3YDdQN2A3IDawNlA14DWwNZA2oDbwNWA0EDKwPqAnsCygFVAVYBsAEdAqgC7wIsA1QDcgONA5ADnQO2A8IDxgPLA80D0QPlA/8D7wPYA+YD9gMCBBcEQQQwBBwEHQQlBCIEHgQNBBoEPgRVBEQEPARBBFgEdASGBIoEfARoBFoEZQRtBCsEHgQLBAoE8wPuA+ID+wMpBFoETwRABCQEFAQSBBIEIAQ8BFQE5wLiAuUC5QLgAuEC8QLmAuYC5QLqAu0C7wLwAvcC+gL7AvsC+gL4AvUC3ALiAvsC+ALtAvAC7wLpAuIC3ALaAtcC1QLcAucC7ALxAvQC+AL2AvYC8ALsAuMC4ALiAu4C8gL/AgED/wIJAwUD/AIRAxEDFAMHAwsDCQMMAxADKAM0AzIDMQMvAzADMwM2AxwDJgMlAyYDIwMoAzIDLgMnAy8DMgMzAzgDPAM9AzwDSANJA0kDNgM6AzUDUANUA0wDRQNJA0UDRgM5AyYDHAPuAsECeQJQAtoCNANPA1oDZAOEA58DlwOTA5MDmAOpA60DoQONA3kDaANfA1kDXwNUA1IDTgNUA2MDbwN6A3kDdgNvA2cDXwNkA2gDYgNwA20DZwNgA1wDWwNWA1QDaANgA0oDNQMRA8YCRAKzAVIBWAG+AU0CzAIdA1UDgQORA6EDrAO1A60DrwOvA7kDxgPlA+gD4APWA+AD7gMGBDQEQgQeBA8E+QMBBAEEAQQPBCIEOwRCBC8ELARIBG4EigSSBJQEfARdBEcETARuBF8ENAQWBAQEKQQMBOsD/AMvBGQERwQ1BCsEPQRIBDMEKAQ1BEkE5wLgAt4C3gLcAt8C4ALiAuUC5gLpAu0C7QLtAvQC+AL5AvkC9wL0AugC4gLsAuUC5gLsAvQC8QLsAucC4ALgAtYC0gLYAuAC6wLzAvUC+gLzAu0C5QLmAtwC2gLbAtwC5wL2AvQC8QL8AgsD/AINAwUDBAMCAwQDDAMPAxUDGwMlAzEDLgMuAy4DMgMwAzQDJAMiAyUDJAMpAyQDKwMlAyoDLgMzAzkDOQM5AzwDPwM9Az4DPAM7AzsDNgM4A0EDSAM/A0UDSgM8AzQDLwP+AsUCdwJ8As4CJgM9A0cDYAOEA48DiAN5A30DhgOQA5EDiwN3A2YDXANQA00DTgNIA0UDTANfA3EDbQNsA2sDbANtA2QDXANZA1oDWwNrA24DaQNkA1oDVgNWA1EDYANkA1gDRQMmA+IChwIWAqsBVQGGAQ8CqwIkA1UDgAOOA6cDrAOvA6QDogOeA6oDwwPQA8oD1wPMA9kD9QMhBEQEPgQgBAgE8QPmA/kDGQQ1BEAEOQQoBB0EQARdBHEEfwSUBJoEiARoBEcEPwRHBFIENQQXBAoEKAQfBPoDAgQoBGAETwRABEwEYgRiBFAESQRCBGEE4ALYAtgC3ALiAugC5gLlAucC5gLoAukC6gLrAvAC8gL2AvUC8gLuAusC4gLfAuoC5gLyAvoC/AL5AvIC8ALlAtcC1QLWAtwC7ALsAukC6wLpAuAC2gLXAtYC1ALYAtsC3ALoAusC7wIAAxoD/AIOAwwD/wIGAwgDBwMLAwwDEwMaAyUDKwMrAyYDLgMuAy0DMAMmAyQDJQMkAyUDIwMlAyEDKgM0AzgDNgM0AzcDOgM6AzgDOQNAAz4DOwM7AzcDOwM9AzMDRAM7AzEDKgPAAsgCigJyApACygIpA1ADYgNvA3ADaQNjA2wDegN5A3YDcgNoA1oDVgNPA0gDPwNDA0oDUANdA1kDUQNNA1oDXwNmA14DWANTA00DWQNwA2sDawNoA1wDVgNNA0sDVwNPA0UDMwMgA+8ClgIvAsUBcAF4AQkCmgISA1MDbgOUA6wDoAOgA5kDkAOTA5sDoAOsA74DxAPKA+AD/wMnBDcEJgQXBAgE6QPgAwIELwQsBCoEHAQNBC0EQARJBEwEXgR4BI4EhwRrBEYEOgQwBD0EMwQfBAgEHwQuBAAE+AMcBFIEYgRbBGAEVAQzBBwEGAQsBEME1wLVAtIC1wLcAu8C6ALoAuQC5gLjAuYC6gLrAu8C7wLzAvUC8gLvAuoC4wLeAuUC5QLxAv0C/QL8AvoC9QLqAt8C0gLQAtMC2wLbAuUC6ALmAtcC1ALRAtYC1wLZAtsC3ALdAucC7wL1AgkD9QIPAxgDFAMMAw4DCwMMAwwDFAMYAyMDJQMkAyQDKwMuAy4DLwMmAyMDJAMkAyUDLQMtAy8DMAM0AzYDMgMwAzMDNAMzAzIDNgM4AzoDNgM4AzwDOwM6AzkDNQM1Ay4DJgMBA90CtgKRAoQCzAIkA0YDUANVA1UDUANOA1kDaANiA14DXwNfA1IDUwNMA0MDPANDA04DVwNZA04DRQM6A0YDSwNQA0wDTgNKAz4DTwNlA2EDZgNeA1QDTQNIA0gDSwNJA0ADMAMbA+8CjgIAApIBVAGoAR0CmQIPA1EDfgOPA5UDnQOiA5UDigOKA5ADnAOxA8IDygPYAwkEFgQeBB4ECgTyA/QD2QPZAwgEKAQlBBIEAgT8AxYEHgQmBDMETwRZBHIEdwRjBEgENgQlBCcEPgQ+BCYEIwRGBBUE/wMMBD0EZQRnBFEEQQRHBCwECAQNBB0EzQLQAtMC2ALdAuQC5wLnAuMC4gLjAuYC5wLpAu0C8AL0AvQC9ALuAucC3wLmAucC5QLyAvcC/wIDA/4C9QLlAtkC2QLQAswCzALSAtgC3wLdAtACzALhAuAC3gLaAtsC3ALkAuoC8AL1AgQD/gIYAysDNgMvAxgDFAMTAxMDGAMbAyADIAMeAyEDJAMnAycDKAMiAyIDHgMiAzcDRgM+AzcDNwM0AzUDMAMuAy8DLgMvAy0DMAMwAy4DMQNEAzYDNwM3AzYDMwMuAzYDHAMcAwID2gLEArMCqwIQAzEDOgM7A0UDQgNCA1EDXwNPA00DVQNQA08DUwNMAzwDNANDA1MDUQNMA0gDRwM7AzIDMQNAAz8DRQNBAz8DSQNTA1QDVwNUA0oDQgNEA0MDTANIAz4DNQMjA/0CggLjAVgBagHQAVcCtQIPA1ADdgN2A4ADgwOWA5ADfAOQA5wDswPFA9cD4AP6AxQEAgT1AwIE9wPPA8sDyAPWAwEECQQeBAcE7gPzA/gDDQQUBCIENQREBFMEWQRUBFMEQgQvBB4EKwRRBDMEKwRWBEAEFwQEBBkERwRxBGwERwQlBBcECQQGBAYEzQLOAtQC1wLfAuYC5ALiAuIC4wLjAuUC6ALrAvEC8QLzAvIC7gLoAuMC3ALqAugC4wLsAvIC+QL9AvsC9gLoAtcC0QLOAssCywLKAtIC2ALUAsUC2QLfAuoC4wLgAtsC5QLyAvYC+AL+AgQDAAMIAygDJQMdAxwDHwMgAxkDGgMbAx8DHwMbAxwDHwMbAxUDFAMUAxYDIAMmA04DZQNWA0gDPQM4AzIDLAMlAywDKAMsAy8DLQMtAy4DMgMxAzMDNgM3AzUDLwM9AzQDMAMrAxgD/QLlAssCugL6AhUDIgMsAzADMwM4A0QDSAM/A0EDPAM8Az4DTQNFAzkDLwNEA1QDTQNFAzcDNAM0Ay4DMAM4AzkDOAM7Az4DPgNOA1ADTQNIA0UDPAM9A00DSwNIA0gDPgMlA+ECTQKOAVgBnAHoAVYCqAL4AiIDSANUA2YDYgN5A30DdQOTA7YD2QPwA/4DBgQMBO8D1wPVA+MD5APJA8MDwAPZA/ED+QMNBPoD7QPqA/MDAQQIBBkEKgQ6BCwEKgQ9BCsEMgQsBBwEIgRdBFAEUARiBFYEJgQbBBkEPwR2BFQENgQVBBUEGwQIBAAEzgLQAtUC2wLeAuIC4QLfAt0C4wLgAuYC6ALsAu0C8QLwAvAC6gLnAt4C3ALsAuoC5wLrAvEC9wL2AvcC9wLrAtsC0QLOAsoCxwLJAs4C1gLTAsYC2gLiAukC4wLgAt0C8AL9AgIDAQMEAwwDEAMIAxMDDwMQAxMDFgMdAxsDGQMcAx0DGgMWAxYDFQMTAxQDEgMTAxsDKQMvAzgDRQNJAz4DOgM2Ay8DKwMkAycDIwMnAzADMAMxAzIDLQMvAzIDNAM1AzQDMQM4AzoDLQMgAxAD/QLmAsYCyQLaAvECAwMbAyMDKgM3AzgDOgM4AzUDKwMsA0MDRAM+AzoDLANCA1ADSQM8Ay8DKQMxAy0DLwMxAzgDOgM7A0MDTANSA0oDSQNMA0oDSQNHA0cDRANJA0gDQgMqA+MCQgKHAV4BkgHlAToCdwKiAs4CBQMuAzcDUANwA2oDbwONA7sD5wP5A/QD+gP5A9QDxAO/A8gD0wPQA74DugPKA+UD6gP6A+0D5gPqA/oDBwQNBCUEMQQqBBgEDgQiBBIEFQQUBBgESQRpBGkEagRvBGYEZAQqBDIEPARuBGAEMgQzBEkEQAQNBBkEywLRAtYC2QLbAt4C3ALbAtoC3gLjAuYC6QLqAuwC7QLwAu0C6gLiAuAC8ALnAukC5wLpAvMC9AL0AvMC8gLnAt0C1ALUAtUCzgLNAskCwQK5AsoC4QLmAukC4wLgAucC7AL4AvAC/AIBAxMDGgMLAwwDCgMMAw0DEAMZAxcDFgMXAxkDEAMOAxADEwMRAxMDFAMdAyADJwMrAywDLwM2Ay8DLwMvAzADIwMiAyIDHgMiAy4DLQMiAykDNAMwAzYDNgMyAzADMgMKAzkDKwMkAxAD+ALaAuAC6wLzAvsCBgMRAxsDJgMvAzgDOQM1Ay8DIwMoAzcDOQMyAzoDLQM8A0oDPwMvAyUDIgMpAyYDKgMxAzYDNwM6A0QDSgNMA0cDTwNJA0oDSQNJA0QDQgM/A0ADOwMmA/ACRAKjAWQBYgGXAeQBFAJGAoACtALZAgEDJwNNA1UDeQOrA8YD5APeA9kD5gPmA8oDtQO2A7gDyAPHA7UDugPTA+AD2QPmA94D2wPwAw8EJwQwBCYEFgQdBAEEAAQLBAYECAQNBCIEXQRvBGEEcgR4BIMEZwRSBE8EWQSDBDYESgRqBE8EJgQaBDoEywLTAtsCzALXAtYC1QLWAtgC4QLjAuUC5gLoAukC6gLuAu0C6wLmAt4C2wLfAugC6QLtAvYC9ALxAu4C6gLsAugC3QLVAtgC2wLcAtUC0AKxAtIC3wLnAugC4gLeAuQC2gLnAu0C8gL3AgwDCQMNAxMDDQMMAw0DDgMNAxADEAMVAwwDDAMNAw8DEAMWAxYDEwMZAx4DIAMlAyYDKgMrAzADJQMrAycDKwMoAyADGQMgAysDKwMjAx8DHAMxAzcDOAM0AzEDQgMuAycDIQMbAwgD9gL2AgEDCAMBAw0DEQMRAxgDKAMzAzcDNQMvAykDJgMrAysDKQMkAyEDJgM5Az0DNAMjAx4DIAMiAyIDKAMyAzMDNQM7A0IDQgNGA0UDQgNPA0sDSQNJA0UDPgM4AzEDMAMlA/gCdALcAZ8BZAFqAY0BtAHqAT4CZgLDAvACLANaA3UDpQPTA98D1QPJA8oDzQPOA8QDtgOoA6cDuAO2A7IDqAPJA9ADywPSA84D1gP2AxMEHgQhBAwE+QP2A+4D8wP8A/4D+QMKBCoEVQRPBGMEaARuBIAEgAR0BGkEeQSABH8EZQROBFEEWQRPBEUEywLRAtsC1gLUAtAC1QLaAtsC3gLgAuIC5ALlAugC6gLqAuwC6ALhAtcC1wLdAuYC6gLyAvgC9ALxAvEC8gLvAuYC4ALYAtgC4QLjAt0CwQKyAtMC5QLjAtwC3ALeAuEC4ALqAvQCAwMCAwAD+wL+AgoDEAMLAwgDCQMJAwsDCwMJAw0DDwMSAxQDFQMVAxgDGwMZAx0DHwMkAyYDKAMlAyoDKgMiAyQDJAMlAx8DEgMeAyQDIwMgAyMDIgMnAzUDNgMzAzcDOAMuAycDHQMSAwID/wIIAxgDGQMaAx0DIAMeAyIDMgM0AzQDMQMrAyMDIAMgAx0DHwMaAxgDJAMwAy4DJQMZAxYDHgMdAx0DKQMuAy8DNAM6AzoDPANDA0ADQANCA0QDRwNGA0ADQQNAAzkDMAMhA/kCqgJSAvoBtQFtAWgBggHQATwClgLaAhMDXQOTA7ADxQPCA7YDtQO2A8EDuAOwA64DqQOpA58DpAOuA6UDnQPDA8UDxQPEA8MD3gPxA/kDBAQVBAAE7wPoA94D4gPsA+UD9QMEBBsEKgQ+BFMEWAReBGwEeAR/BIIEdgRVBFMESgQ/BDAELgQwBC0EygLKAs4C0gLQAs8C1QLWAtgC3QLgAt8C5QLmAugC7ALqAucC5ALgAs8CzALYAuIC5QLyAu8C7gLvAvQC8ALtAusC5ALcAtsC4gLhAskCoQLJAtsC5ALfAtQC0gLZAuAC7gL3AgcDCgMEAwgDBQMBAwIDDgMIAwcDBwMIAxIDDQMJAwwDEAMUAxgDGwMZAxoDHgMdAxwDIgMqAycDKAMlAygDJAMfAxsDGgMdAxsDEQMdAx8DHQMbAx8DJgMwAzQDNQMwAygDKgMrAygDHwMMAwYDBQMTAyUDKwMtAy8DPANAAy4DMQMyAzEDLQMjAyADHQMdAx0DHwMdAxUDIgMgAyIDHQMUAxYDGAMYAxYDHwMrAy4DMQMzAzUDPQNAAzwDPAM+A0ADQQNBAz8DPwNBAz4DNAMrAxQD7wKvAmgCGAKwAWkBcQHzAUcCrAL4AiwDaAOYA7UDswOqA5wDngOrA7MDrgOlA6UDogOdA5UDpAOmA58DoQO3A7QDuwO0A7wD1APbA+oDDQQVBAcE5wPcA9YD2gPfA+cD8wMEBAkEEgQpBD0EUQRdBF0EagR4BH4EdgRbBEcELAQdBBIEEAQJBAYE0wLOAswCzgLSAs0CzgLSAtYC2ALbAtQC4gLkAucC6QLmAuEC2QLWAsgCvwLLAtUC3wLoAugC6QLrAvAC7ALpAukC5ALbAtYC4gLdAtQCmALJAtYC3wLfAs0C1QLdAukC+gIEAwoDDAMKAwwDDAMKAwcDBAMDAwQDBQMKAwcDCQMJAxADEQMUAxYDGwMbAxwDIQMdAyADKQMsAyoDJQMjAycDHwMbAxYDFwMXAxUDFQMZAxoDGAMaAygDLAMuAzIDMwMwAzYDLQMpAyMDGQMfAxgDCgMRAx4DMQMuAyoDLAMvAy8DLwMvAy4DLQMfAxwDGgMaAxwDHQMZAw4DEgMWAx4DGAMOAwwDEAMOAxEDGwMlAysDKwMvAzQDOQM7AzcDOAM5AzoDPAM9AzsDPAM8AzsDNgMwAyADIgP5AsACbgLxAXsBkQHzAVQCuQL1Ai0DYwN/A5ADnAORA4wDkgOmA60DpAOjA5wDmAOMA40DkwOSA5kDrAOzA6wDtgOsA7YDyQPUA/UD+QPqA+oD1gPOA9cD5APvA/YDBgQmBCIEIAQtBDYETARYBE4EYARqBIAEggR1BFwEMgQmBB8EKAQiBA0EzwLRAtAC0wLTAtMC1ALUAtgC2QLeAt4C4QLiAuMC5gLiAt4C1gLLAsYCxALBAssC3QLcAuAC5ALkAuMC6ALfAt4C2QLSAswC0QLMAsgCrAK2AssCygLGAswC5QLoAvgC/gIHAw0DEQMRAxIDEAMRAxIDEQMLAwgDBwMEAwYDBAMOAxEDEAMXAxcDGgMbAxsDHgMdAx8DIgMoAywDKAMjAx8DGwMdAxIDCwMPAxUDFQMSAxcDHwMnAysDKgMuAzADMQMzAzcDMAMuAxwDGgMVAyIDGwMZAxwDIAMhAzQDKQMqAywDLgMtAywDKAMcAxkDFwMXAxkDGgMUAw4DCgMHAxMDFQMMAwUDBgMHAxADGQMiAycDKwMsAzEDNQM3AzMDMwMzAzUDNwM4AzgDNwM4AzcDMwMuAycDGwMTA+4CmwIAAoIBhQHzAV4CtgL/Ah4DPgNgA4IDhAOFA4MDkgOiA6MDnAOdA5kDkgOKA4kDhwOQA6QDqQOmA6UDsAOhA60DvQPPA+AD2gPQA9IDxgPWA+ID8gMGBBwEOgRQBEcEPwRLBEoESQRDBD4EUwRkBG8EewSDBGMEQwQxBCoEPQQoBCME0wLSAtQC1ALWAtUC1QLWAtgC2wLcAt4C4ALgAt4C4ALcAtoC1wLMAscCwQLAAsUCzwLbAt4C5ALVAtkC2QLUAs8CyQLDAsICvgK4ArsCngKbAqkCpQK6AtEC3wLmAu4C9gL+AgIDEgMbAyQDEwMSAxMDGAMcAxgDEwMNAwUDBwMUAxIDFgMbAxwDFQMTAxkDHQMaAxsDHwMlAysDKwMmAyQDHQMaAxQDDQMLAw8DDgMLAxEDKwMpAyIDJAMrAy8DLAMtAzYDLgMrAyoDKAMYAxUDLwMiAyADIQMbAyMDMwMqAyoDKwMqAyoDIAMXAxYDFgMUAxUDFgMOAwwDBwMEAwQDCgMDAwADAwMDAw4DGAMeAyQDHQMsAysDMAMyAy4DMgMzAzMDMQM0AzQDMwM1AzQDLwMtAyQDGwMSA/QCnwIJAnEBiwHvAVkClwLSAv0CJANJA3UDfAN5A3MDfgOVA5QDmgOcA5UDkAOKA4QDiQOZA5wDmAOhA6IDrAOaA6UDrQPMA8EDvQPAA8QDwAPiAwEEFAQuBD0ENQQyBDQEPQRABDkEKwQtBDIEUQRKBFYEcgSKBH8EWwQ+BDcERQQ4BDoE1ALUAtcC1wLWAtgC2ALSAtgC2wLdAuAC3wLcAtcC1gLVAtYC1ALLAsUCwAK9AsUC1ALUAtkC1wLOAs8CzwLOAsoCvgK3AroCrQKwAq8ClAKGAqQCqgLLAtUC3gLiAuwC9QL3Av0CEQMiAzUDFQMRAxEDFAMaAyEDIAMYAxQDEQMXAxgDGwMXAxADDwMRAxgDGgMbAxgDIAMkAykDKAMoAyUDMAMeAxsDDQMLAwoDCgMJAxUDKAMkAyUDKQMtAzQDNgMyAzIDLwMuAxoDIQMcAxwDHAMfAyADHgMiAx0DGwMuAyoDKgMsAygDGwMWAxYDFgMRAxEDEgMNAwgDBQMDA/4C/QIDA/8CCQMQAxcDGwMcAx0DHgMhAy0DLAMuAysDKQMnAy4DMgMwAzADMAMxAzADLQMrAyADGQMWA+8CmwLyAXgBiwHSARwCVAJ8ArYC/QIrA0wDYgNvA3gDgwOEA44DlQOaA5oDlgOQA4UDiQOVA5ADjQOaA50DqgOgA5UDsQO5A6UDnwOmA7sD5QMEBB0EKAQdBCEEEQQTBBkEHgQkBCQEHAQgBCoENQQ2BFAEcASLBJcEfgRHBFUEWARQBF8E0ALVAtYC0gLZAtcC1gLXAtoC2QLbAuAC3QLXAtECywLMAsgCzgLHAr4CugLEAs4CzwLSAtMC0QLGAsUCxQLKAsMCuAKwArQCsAKuAooChQJ8AqcCvQLOAtQC2wLhAucC9AL4AvwCEAMhAyUDGgMRAwoDDgMUAxwDIAMcAxcDGgMWAxQDFgMSAw0DCgMOAw4DDQMSAxsDHQMkAyEDIgMlAyUDIQMeAxYDDQMGAwUDAwMDAwkDGQMgAyEDJAMrAy8DMAMxAy8DLgMuAycDHwMdAxsDGwMdAxwDGwMdAyEDIAMqAycDJwMfAxkDEAMNAxADFAMPAwoDDAMIAwMDBAMAA/0C/AL/Av8CDwMUAxgDHQMZAxQDGwMdAyADKgMqAyMDIgMjAyMDJAMxAzADLgMtAywDLgMlAx8DGAMWAwIDxQIiAnwBewGBAaIBsQH9AVkCmQL7Aj0DZQN1A4kDiwOMA5UDjAOOA5IDlQOPA4QDgAOMA4gDhAOKA5oDnwOfA48DqgOlA5UDpAPBA+ED6gP+Aw0EDgT6AwAE9wP5A/4DAQQJBA0ECgQeBCQEKQQzBEsEXQR4BJoEVgQ+BHkEbQRxBGIEzwLSAtMC0gLRAtMC1ALWAtgC2gLeAtwC2wLTAswCwALBArwCvQLCAroCtALPAtUC1wLRAtACzQLFAsQCwgK8ArYCuQKwAp4CngKfApwCXQKOArUCygLUAtYC3QLhAucC8wL3AvsCDAMXAx0DFgMNAwcDBwMNAxQDHgMfAxwDGgMWAxADDgMKAwgDCAMMAwkDDQMPAxYDGAMaAx8DGQMaAxsDGgMZAxEDCwMGAwIDAAMBAwgDDwMYAx0DHgMdAycDJgMrAyoDKwMqAycDIAMbAxcDFwMYAxcDGAMYAx4DIQMiAx0DEwMOAwwDCQMHAwcDCAMMAwkDBQMDAwADAgP+AvwC/QIAAwQDEwMZAxkDFAMQAxUDFwMZAx8DJQMmAxgDGgMcAx8DIwMiAygDLAMuAysDKgMiAx4DFgMUAwYD0QJjAu4BkAGGAYkBhQGWAcYBYALbAisDXgN/A4UDiAOKA44DgwOCA4wDjgOKA34DcAOGA4EDeQOFA44DiAOMA4EDpgORA4EDqAO2A8MD3gPuAwIE+wPqA+oD6QP4A/YD/gMDBBQEFwQ0BD4EOARCBFcEcASGBKkEZgRPBI8EgwRsBE8E0ALPAs4CzwLNAtIC1QLYAtgC2wLdAt4C2gLUAsoCwgK7ArYCvQK1ArwCvgLOAtYC2QLXAtcC0wLPAs0CzALLAr4CtAKzAqYCngKQAo0CWgKaAqsCzgLbAuAC5QLoAu0C8gL4AvcCAQMJAw8DDQMJAwIDAwMRAxcDHAMgAyADHgMVAxIDDwMKAwYDAgMGAwoDFAMUAw8DEwMXAyEDGgMZAxoDHAMXAxYDEAMFAwED/gL/AgMDCAMPAxIDGgMXAxwDHAMnAyMDIQMjAyEDHQMXAxUDEwMTAxMDFAMXAxcDHgMeAxUDCAMIAwgDCQMIAwcDBgMNAwsDCAMAA/wCAAP9AvoC+gL9Av8CDwMUAxYDEAMMAw8DEgMPAxoDHwMfAw0DFAMaAxgDHAMhAyIDIwMiAyIDGgMgAx4DGwMWAxID7AK2AkgC9wHGAa0BuAGkAZoBMALCAicDUgNwA3gDdwOJA5MDewN2A4YDhgOBA3QDXwN5A34DeQNuA3oDfwN9A2YDjgOIA2sDggObA7YDxwPZA+gD6QPiA+wD+wMTBAoEEwQqBDkEQARNBFcEXQRoBHQEigSoBLkEeQSmBIkEcgRiBFgEzALJAskCyALCAtAC1QLXAtcC2wLfAtwC2ALSAsgCwAK2ArgCtwK2AsACwALKAtQC3gLaAt8C2gLXAtMC1ALOAsgCuwK3Aq4CrQKMAlkCSgKoArkCygLaAt8C5gLlAu0C8QLvAvkC/QICAwcDCQMFAwADAAMTAxcDGAMfAx8DGQMTAxEDEQMKAwUDBQMGAxADEwMSAxADDgMQAxIDFAMZAycDGAMUAxQDEgMNAwMD/gL9AgADAQMGAwwDDQMXAw8DEwMXAyYDHwMfAxsDFgMSAxADDgMWAxUDFQMUAxcDCwMaAxIDBwMJAwkDBwMHAwYDBAMNAwoDBAP/AvwC+QL8AvkCAQMEAwUDEQMSAxEDDQMLAwoDEQMEAwIDHQMSAwgDDAMQAxkDGQMbAx4DHgMYAxADDAMWAx4DHgMaAw8D/QLgAqECZAIoAggC7AGnAa4BOQLYAhoDVwNgA3ADcAOIA4MDcANfA20DeANyA18DNgNpA3gDeANyA1QDXgNoA0YDZANtA3UDlAOdA6UDugPOA9YD2wPqAwQEHQQzBDYENgRIBEMETARLBFAEXQRuBIMEhARyBK0ErgSmBI4EcARbBFwExQLIAsoCzgLOAtMC1QLWAtkC2wLdAsoC1ALNAr4CwAKzAroCuQK2Ar8CwALIAtAC1QLZAt0C3ALaAtgC2ALTAs0CyALDAr4CqQJSAkcCrQKxArsC1ALgAuwC5gLnAu0C8QLyAvYC/QL/AgEDAwMBA/oC+gIGAw8DEAMXAxsDFgMMAwoDDAMKAwYD/wIHAw4DDwMPAwsDCQMNAw8DEQMVAxgDFAMRAwsDDgMMAwYDAAP+Av0CAAMCAwYDBAMJAwkDDgMZAx8DGgMZAxYDFQMMAwkDCAMJAwkDCAMWAxQDGgMSAwkDCQMJAwgDBwMGAwQDAgMMAwoDBQMAA/wC+gL2AvcCAwMGAwoDDgMLAwUDCQMOAxADCwMIA/sCEgMJAwMDCgMMAwkDEQMXAxgDGAMOAwwDAwMPAxoDHQMZAxIDCgP4At8CvgKOAk0C1gGXAfEBWgLYAi8DVQNKA1EDagNuA2UDWgNKA0oDWgNSA0oDFANOA2EDXwNeA0MDOAMxAxwDSwNcA5ADsgO1A7YDvQPMA9kD5QP9AxwENwQ7BEAERwQ6BC4ERwQvBC0EMQRABFMEVASWBH8EhQSABJMEhwR0BHQEwQK5AsUCywLSAtYC1ALYAtgC2QLYAtUCzwLHAsICvgK6ArYCtwK4ArsCtwLGAs4C0gLVAtcC2gLZAtgC2QLdAtYCzQLGAsECsQI3AmoCqQK6AswC2QLjAucC8ALtAvIC8gL2AvYC+AL4AvsCAAP5AvoC8gL6AgADCwMTAxYDEgMKAwUDBQMCAwADBQMHAwsDDQMLAwgDBgMNAw8DDAMQAxcDFAMXAwsDDQMKAwoDCAMCA/8C9gL4AgAD/gIHAwMDDgMTAxkDFgMTAw4DCQMIAwcDBwMHAwcDBQMSAx4DHAMOAwgDCAMHAwgDBwMFA/0CAgMGAwcDAwMBA/4C+gL1AvYC+gIEAwkDDgMEAwEDBwMHAwUDBAP6AvwC+wL/Av0CBQMIAwoDCgMYAxUDFgMPAw4DBQMPAxUDGwMYAxIDDwMEA/0C7gLKAioCrQHJASUCiwLoAioDUgM7A0wDUgM9A0QDQAMyAysDJgMmAyYD0wIwA0sDNgM2AyQDCQP3AjMDhwOcA6oDwwPRA9AD0gPlA/cDAwQVBCQEHwQeBDIEPQQlBBoEJAQOBBAEKQQzBGIEjwRvBF8EYARYBHEEhwSLBJQExwLEAswCzwLUAtUC1gLWAtQC1QLTAs4CygLHAsICuQK1AroCxwK+Ar4CvgLFAskCzQLTAtgC1QLWAtYC1wLZAtoCzwLLAs4CvQKQAjACiALAAtYC3gLiAuUC5wLnAusC9gL1AvEC9gL0AvEC8gLzAu0C6gLvAvcCBAMGAw4DEgMIAwQD/gL9AvoCAAMCAwYDCgMJAwYDBQMMAwwDCwMLAxIDEAMSAwoDAwMHAwUDCAMKAwUD+AL0AvQC+QL+AgQDCAMNAxUDFQMPAwgDBgMEAwMDAwMEAwMDBgMjAykDJgMIAwcDBgMDAwYDBgMGA/8C+wL9AgMD/gL/Av4C+QLzAvQC9wIEAwUDAQMBAwADBAMEAwQDAQP/Ag8DDQMQA/EC+gIEAwQDBwMIAw0DDAMPAw4DEAMTAxQDEwMQAxEDDgMNA/4C+gLIAr8BxQHgATACjQLRAhsDMgMwAyQDIQMLAw0D+wLuAucC6gLvAusCvgILAyIDGwMOA/IC0wL9AkQDewOKA4kDrQPRA9ED0QPiA/AD6wP0AwUECAQIBCUEOgQgBAQEAQQCBB0ERQRtBIIEfgRYBD0EQAQ+BFMEZQRzBHcExALHAswC0ALRAtAC0ALSAtEC0wLTAs8CzgLIAr8CuQK1AsACvAK6AsECwwLCAscCzALSAtMC0gLNAs4C0ALSAtMC0QLNAsYCugKoAm8CLAKjAs4C2ALeAt0C3wLpAuwC8wLwAuwC8ALsAukC6ALrAuYC5ALoAu0C8gL2Av4CBAMBAwID+gL0AvoC/gIDAwcDDQMHAwUDAAMFAwgDBwMKAwwDDQMNAw4DAQP8AgADBQMPAwQD9wLuAu0C8QL6AgIDCQMOAwUDCAMFAwADAgMAA/8C/wL/AgADCAMzAy8DKAMJAwcDBgMFAwoDBQMFAwMD/AL4AvYC9gL8AvcC+ALzAvIC+QIAA/wC+wL8AvsCAQMCAwcDBgMBAwUDCwMEA+8C+AL+Av8CAQMEAwcDBAMEAwQDBQMFAwsDFAMMAwcDEgMMAwAD8wLEAtABuQGxAbcBEQKMAtQCDwMEA+ACzwK/ArQCowKIAnUCiAKaApwChgLuAu0C3QLGAr8CwwIWA1EDYwNcA24DmAO7A7IDugPHA68DsAPCA9UD7gP4Ax4EIwQKBAEE7gMFBC4EYARzBGUEUwRHBCgEKAQuBDkERwRPBGAEwwLDAskCywK9AsYCzQLMAtIC0gLSAs0CygLGAsMCvwK4ArwCtwK6Ar4CxALDAsoC0ALPAtACzgLGAsMCxwLGAs0C0QLNAsYCuAK4ApECLgJbArUCzwLQAtYC2wLjAuUC7ALuAugC4QLgAt0C3ALfAt8C3wLhAuYC6gLxAvcCAQP9AvcC8AL3AgADCAMQAxADDwMJAwYDAAMAAwkDCAMGAwQDAwMFAwYDAQP6AvsCBAMKAwQDAAPvAvgC7QL1Av4CAAMFA/8C/wICAwMDAgMEA/sC+wL7AgADBgMAAwsDEwMMAwUDBAMDAwQDAwMCAwAD/AL5AvwC+QL0AvIC+AL1AvIC+AL6AvcC9gL3AvoC/AIBAwIDBAMEA/8CAQP2Au0C/QL7Av0C/AL+AgAD/AL7AvwC/QL/AgEDAwMHAwEDEgMNAwwD/ALfAmUC/wHNAdQBxAEjAoICpwKYAoICbAJnAj4CLAIaAgYCFwI6AkMCfgLHAq4CeQKUAsQC2QL3AhoDJwMnA08DdgONA5UDiwN4A2gDjAOfA7EDzAPxA+8DBQTvA+cD4QMJBEEEPQQ1BCsEKAQkBA4EEwQeBCkENgQ7BEwEvAK8Ar8CyALMAsQCxQLJAs4CzwLQAswCygLCAr4CugK5ArkCzAK6Ar4CvQLAAsgCzQLOAswCyQLBArsCugK9AsgCyQLGAsACswK4ArACNQItAqsCwALHAs0C0gLcAuIC5QLkAuMC4QLfAtgC2QLaAtoC3ALeAuAC5ALyAvgC9wLyAvEC7wL2Av4CDAMTAxQDDQMGAwID/gL6Av0CAwMFA/4CAQP/Av4C/AL3Av0CAgMFAwUD/gLtAuYC5QLsAvIC8gLzAvUC/AL/Av4CAgMEAwAD+gL9Av8C/wICA/4C/gL+AgQDBQP9AgYDAQMBA/4C/AL7AvsC+gL3AvIC9ALxAvAC/AL1AvQC8gLxAvgC+gIAAwIDBQMFAwED+wL0AucC8QL2AvMC9wL2AvkC9ALxAvMC9QL3AvoC/QL6Av8CEwMOAxADBwPzAs4CnAJoAk0CxAHiASoCGgLyAeUB4AHgAegB6AHnAewBAwLwAQgCXAJxAlACdAK/Ar4CqgKmArYCzALfAiYDRwNlA2MDJwPTArYC7QJaA5QDqQPZA9ID5QPbA8sD2gMVBBoECAQBBP4D+gP+A/4DFgQyBEIEQgREBFQEsQK2ArsCvQK8AsICxwLGAsgCygLMAskCxALEAr0CuQKyArYCtgK5ArwCvwLCAsUCxwLNAs0CywLAArkCsAK3ArcCuQKyAqECkgKYApoCUgIoAqgCwwLEAscC0gLeAt4C3gLfAtoC1gLWAtQC2QLaAtsC3ALdAt4C4ALlAusC7gLpAuQC8AL2Av4CCAMPAxEDCQMCA/8CAAP9AvcC/QIJA/oC+wL9AvwC9gL1AvoC/wICA/cC8gLqAuUC4gLjAuoC6QLsAvQC+AL3AvgCAAMAA/cC+gLyAvEC6wLuAvcC/gIEAwYDBgMEAwUDBgMGA/4C/AL8AvgC9AL0AvIC7wLvAvAC8gL1AvEC7QLxAvcC+AL4Av0C/wL/AvUC8ALwAukC8QLxAvAC8ALvAvIC7wLuAu4C7wLvAvEC8gL6AgEDDgMTAxQDDgMBA/gC2wLAApcC/wHMAdAB2AHvASMCSAIyAiUCIgI2Ai0COgIKAvkBDAIoAkoCqwKrApQCagJSAmcCcwKzAuoCFgNDA+ICagJpAnMCdgLmAkoDhAO4A70D3APBA5sDxwPkA94DygPAA8AD6QP5AwsEIQRABGQEWwRbBGIEqgKxArICtQK5AroCuQK/AscCxQLLAskCxAK6ArgCuAKyArgCuAK7Ar0CvgK/AsQCwgLKAssCyAK9ArICqgKpAqUCmAJwAiUCJQI6AjwCLAJhArwCyAK6ArYCxALSAtcC3QLWAtUC0QLSAtUC1gLYAtsC2wLdAt8C4QLlAucC5gLmAugC7wL0AvwCAwMIAwcDBQP+AvsC/QL5AvMC6gLwAvUC9QL8AvkC8wL0AgIDEQMJA/wC6gLpAuQC4QLiAuMC6gLvAvEC7wLrAvIC9QL7AvoC9gLqAukC8ALxAvYC/AIDAwUDCAMHAwcDBwMFAwAD/gIKA/oC9QL5AvUC9QLoAuoC7ALxAvIC7ALwAvIC8gLyAvMC+QL4AvUC7QLoAuYC7gLvAu8C8ALvAvEC9wL0AvAC7QLsAuwC7gL0AgkDAQMKAwwDEgMOAwUD+gLwAtYCiQJUAjsCJgJEAn4CkwKgAqICkQKGAo0CigJsAiUCDAIEAlwCowKNAlMCLAIkAjECOgKEAr8C8QIMA5ICWAJjAm4CdQKsAiADagOZA6cDxgOhA1UDmgOsA5sDhAOVA+IDGwQlBCIEXAR2BIQEhASDBIEEpwKsArECsAK0ArcCtQK/AsICxgLDAsQCwAK9ArcCtAK/ArcCugK7Ar0CvQK+AsACyALGAsMCwwK6AqwCogKlAqIChQI+AhwCRwJGAhsCWwKsAsUCtAKqAqwCvgLOAtoC1ALUAs8C0ALTAtUC2gLZAtoC3gLeAt4C4wLlAuYC5wLiAugC8AL3AvwCBgP/AgIDAQP9AvkC9QL1AukC3wLhAvAC9gL0AvAC8QLsAvYCCQP+AvIC6gLnAuUC3wLfAt4C5gLqAusC6gLpAu8C8gLyAvAC7ALlAuoC8ALwAvQC+gL/AgIDBwMGAwUDBwMIAwMDAwP/AgADAAP8AvwC+gL0AuIC5wLrAuwC7QLnAugC6QLuAvAC+ALxAusC5wLkAuMC5ALpAuwC7gL+AvUC+QL4AvAC7QLsAuwC7AL1AvsCBQMJAwwDEQMQAwQDBAMJA/UC4wLRAqwCmAKZArIC1ALmAuIC0gLHAswCzQK5AoUCUQIWAisCcQJVAiUCFgIaAiACIgI2AmMCrALuAooCVQJdAmcCcwKPAvYCMwNAA4IDigNgAxYDZQNPA0UDlgPgAx0ERwRGBGMEjgSKBIMEigSNBJgEpAKqArACqwKyArYCsAK2ArwCugLiAsQCvwK+ArkCtQK3ArACsAKsAqcCqAKyAswCyALFAsECvgKxAqUCnAKRApUCiQJEAh0CmwKnAp8CsQK7Aq4CoQKiAqoCtQLCAs4C0wLWAtYC1ALTAtMC2QLZAtoC3gLfAuEC4gLgAuIC5QLlAukC7gLyAvwC/QL9AvwC/gL9AvwC9ALoAt0C3ALbAuUC7QLqAugC6gLqAu8C9wLyAu0C7ALqAuUC4wLaAtsC5ALoAucC6wLcAuwC7wLoAucC5ALjAuYC7wLwAvMC9wL7AgEDAwMGAwUDAgMCAwUDAgMLAwcD/wL6AvoC8gLtAuMC4QLmAukC6ALmAuIC5QLvAvAC8ALxAuwC3wLdAugC9gLwAuoC6wL0AvUC+wLzAvEC8ALoAugC6QLuAvUCAwMAAwcDCgMFAwMDCQMmAw4DAgMCA/EC4gL0Au4CFgNFAzcDFQP8AvICAgPqAsUCowJKAgQCLQIYAg8CHgIiAi4CMAI/AlACRQJUAowCVAJcAmwCbgJ9ApYCqQLCAg4DOwMbA/oC9QIlA3gD3wMIBA8EDgQ0BFsEbwRPBEsEYQRxBI8EnQKmAqQCpgK0ArICuwK7ArUCuQLCAsACwAK/AsACvAK6ArMCrgKxAp4CoQKyAr4CvwLBAr4CvAK1Aq8CrAKeAoQCawJLAgwChAK1ArgCsgKhApgCqAK4ArQCxALPAuAC5gLmAuMC4ALpAtcC1ALZAtwC3gLgAtwC2wLdAt4C4ALiAuUC6QLtAvQC9wL7AvwC/QL8AvgC8gLvAt0C2AL4AuQC4ALiAuwC7wLuAuwC+wIOA/8C7gLqAusC5gLfAtgC3ALhAuoC5wLlAuAC6gLiAuUC4QLpAukC7gLvAvQC9wL6Av4CAAMCAwAD/wL+Av8CAAMCAwMD/wL7AvgC9QLuAuEC3QLfAuEC4QLfAtwC4QLoAvAC7QLwAu0C4wLcAt4C7ALrAukC6QLxAvYC9ALtAuwC6wLgAuAC4ALiAuUC8AL3AvcC+AL4AvkCCQNJA08DSgNVA0IDJgNVAz4DSQN7A4wDTwMfAyMDGQMYA/QCzwKQAiICBgIKAi0CZQKAAnQCXwJWAmACYgJNAnsCWwJTAm4CbwJ2AnsCfgKDApgCzQKtArgC2gIlA6wD4APhA+YD+AMNBDIEPwQwBDUEXASRBIgEmwKZAqECowKpAqcCsQK4ArQCtwK7ArsCugK+ArwCvAK4ArQCrgKiApoCsgK4ArsCvAK/AsICvwK1ArACpgKVAosCbgI5AgwCigK5ArkCpgKSApMCtALHAswC2gLWAuMC7ALsAugC5ALhAtoC3gLYAtgC2QLZAuEC5gLlAuMC4wLhAuoC7ALvAvcC/AL+AvoC9gLwAuwC6wLtAuQC2QLYAt4C3ALkAuoC7wL3AvkC+gIDAwQD9QLqAucC5gLeAtcC3wLkAuQC4gLgAt0C5QLfAtsC4gLoAvIC8QLwAvUC+AL3Av4C/AL6AvoC+gL8Av0C/wILAwID+wL6AvYC+ALrAuEC2wLiAtwC2QLfAtsC3ALdAuYC5gLtAukC4QLcAtYC6QLrAucC6wLvAvMC8ALrAugC5QLjAt8C3QLiAuQC6QLtAusC8QLvAvUCFQNYA0oDOAOPA5MDaAObA8cDrQO7A+sDlgOIA48DWQNUAzIDAQPUAo8CagJdAoACowLUAs8CrAKUAokCiAJ6AlQCUwJ+As4CnAKZAosCjAKRAo4CmwKuAsEC4gIzA5YDlgODA5ADrAPrAwQEHQQaBDYEgASJBGcEnAKVApgCnAKhAqUCqwKwAq8CtQK3ArMCsAK5AsACtwK9AqkCpgKaApwCtgK6ArgCvgK+AroCvAK2ArQCqwKmAowCYwIqAiICnwKzAqYCiAKBApkCwQLVAtgC4gLfAuYC7ALvAusC5QLgAt0C3wLfAtwC3gLbAuYC6gLvAuoC6ALpAvgC9gL2Av0C/wIAA/sC9QLuAuUC5ALqAuIC2wLXAtgC5ALqAu4C7wLxAvYC8QLtAuwC6QLoAukC4wLZAtYC3gLiAuAC3QLYAtoC3QLUAt0C6ALpAu8C7wLtAvEC8gL1AvgC9gL1AvgC9gL5AvwC/wIBAwAD/wL9AvMC8wL1AuQC2ALYAtsC1gLWAtUC1ALYAt0C4gLjAuQC3wLZAtMC2ALiAuIC6wLsAu8C8ALuAusC5wLhAt8C4QLhAuUC5QLnAugC6gLpAuoC/wIVAwgDCwM8A2QDSwNpA5ADqwPiA9oDygOxA6IDgwN+A1EDJAMIA+8C0gLIAtEC6QIFAwMD5wLbAtQC0AK4AmQCXgLeAlQDQwMhAwYDwwKuArsCjgKpAt4CAANNAygD/AIHAxwDZwO0A+AD9wMQBE0EewR6BGAElgKUApUClgKeAqYCwgKrArQCsgKyAq4CrgK0ArcCuQKqAqECnQKPApgCuQLCArYCugK+ArwCugK+ArwCqwKfAowCSwINAlgCnQKbAncCbAJ4AqACuwLRAt0C3wLgAuUC6wLuAuoC5QLiAuIC5QLiAt4C5gLhAuYC6gLyAvQC8wLvAvYC/gL+Av4C/gICA/IC6gLlAt4C3QLhAt8C2QLTAt0C5gLuAu4C7gLwAu0C7wLqAucC5QLmAuoC4QLYAtIC2gLbAt0C2QLXAtMC1gLbAuUC5wLnAukC6gLqAuoC7QLxAvEC8gL0AvQC9QL5AvwC/QIAAwED/gL4AvIC6wL3Au0C3gLYAtkC1gLWAtEC1ALTAtUC2QLZAtgC1gLVAtQCzwLUAuEC5ALlAusC6wLqAuoC6QLhAtsC4ALmAuMC6ALpAuYC5ALmAugC7QL0AvUC9wL/Ag0DFwMrAzYDTANbA2MDaANQA1UDVQNHAywDKgMYAxYDEAMMAwkDJQMvAywDNgMpAywDFwMVA/4CIwNUA30DewNsA1MDOAMyAw4DrwKeAs8CHwM2A8wCwgLGAu4CMgOAA60DzQMTBE8EQQROBGQEkwKRApECnAKfAqMCpAKlAqcCrAKtAq4CqwKvArICtAKwAqACmAKAAq0CtgKzAq4CtwK8AsMCuAK5ArMCrgKZAl0CFAIOAmkCVQJZAnoCngKOAp4CqQLJAtcC2QLgAuEC6QLsAukC8ALlAuIC3wLfAt8C4wLoAugC7wLzAvIC8gL2AvkC+gL2AvQC+gL5AusC5ALhAt4C2wLbAtwC1gLOAt4C6ALqAusC7QLsAukC4gLgAt8C4QLgAuYC3gLVAtAC1wLYAtkC1gLSAtQC1ALYAuIC5QLqAucC5gLmAuwC8QLzAvQC9QL1AvQC9wLmAvoC+wL8Av4C/ALxAuwC6ALtAucC4QLfAtoC1gLVAtIC0ALOAtAC0ALYAtMC0ALQAs8CzALSAtwC3gLgAuMC4gLgAuIC3gLXAtsC4QLfAtwC4wLlAtwC4ALkAu4C7gLuAvEC9QL4AgEDBwMIAw4DEwMYAxgDJAMYAxIDFAMSAxMDEQMTAxwDHAMlAywDOANHA1IDUgNXA1oDTwNTA2UDeQOEA5ADjAOJA4EDewNzA0cD0wKSArMC7wLbAq4CvALHAuUC/wI7A5MD1gMPBBcEGARABFMEkwKUApMCmAKgAqICpAKhAqkCqwKqAqgCrAKtAqwCqgKtAqICiAKiAqsCsAKtAqoCuAK5ArkCvgKyApICqQKaAkMCCQIbAi0CVQJ8ArACwgKtAqQCrQLBAtMC0ALaAuIC5wLqAuoC5gLmAvsC4ALiAuAC4QLoAuwC8wLwAvQC9gL3AvUC9ALwAu0C8wL7AucC4QLdAtoC1QLWAtkC0QLRAtsC4QLiAucC6ALhAtsC2QLXAtgC4ALcAt4C3ALRAs4C1ALXAtcC1gLRAtgC3QLjAuIC4QLiAuIC4gLjAusC7QLxAvEC9gL3AvUC9wL3AvcC+wL7Av0C+gLzAugC4wLfAt0C3QLcAu4CDAPiAtQC0QLMAswCzALTAtYC0wLNAssCzALRAtcC1QLaAuAC5gLfAt0C1wLQAtAC2gLeAtcC3wLZAtUC2gLpAvIC7QLvAvAC8QL0AvoC/wICAwMDAAMBAwEDBgMDAwIDBQMEAwYDCwMTAxYDHAMoAy4DQANFA08DWwNfA2YDawNuA3oDigOaA58DnQObA5MDlQOPA20DHQOVApQCmwKhAqoCswLNAu0CDwNkA5gD0gPqA9wDAgQqBCkEkQKcApYCmwKeAqACngKfAqUCpwKlAqcCqQKpAqsCqgKnAqACiQJfAn0CowKjAq0CswKUAooCrwKuAqcCnQKSAmICEQIbAkQCkQK2As0C0ALEArkCvAK/AskC0gLjAuYC7ALqAukC4wLjAuMC4QLmAuMC4wLrAvIC8QLwAusC7QLwAvIC8wIGA+gC6ALiAtkC0wLVAtYC0wLOAtICzQLPAtUC2QLaAuMC2gLWAtMC0wLWAtcC1ALVAtMCzwLNAswC1ALWAtQC0QLPAtQC3gLcAtQC2QLjAuQC4wLnAucC6gLqAu4C8wL2AvgC9wL3AvoC+gL8AvkC9wLvAuYC4gLiAuUC6QLnAusCCAPyAt0C1wLPAswCygLOAtMC1wLQAswCwwLGAsoC0wLaAt0C3ALSAs4CygLFAsgCzgLNAtAC1gLUAs4C3wLwAvEC6wLtAu8C8gLzAvoC/gIAA/sC+wL8AvsC/AL9Av8CBwMGAwoDDQMTAxoDJQMwAzIDMgM1A0gDUQNZA2kDdQOAA4oDkAOYA5oDoQOjA5kDoAOaA4QDMgO1ApkCmQKfAqQCuwLXAvwCLwN5A6EDsgOxA74D4QMJBPwDlQKgApgCnAKfAqICogKiAqUCpgKkAqYCpgKoAqcCogKiApgCmAKKAlYCbwKiAqsCrAKzArsCtQKBAp4CiAJxAkgCEgIUAnsCsgLMAtoC2wLRAs0C1ALgAuQC4ALZAvAC9QLtAuUC5QLqAuYC5ALkAuIC5QLqAukC6ALmAuUC6gLtAu4C7ALrAuUC4gLYAtMC0QLRAtICzgLLAs0CyALLAtEC0ALRAtcC0gLUAtYC0gLQAtIC0ALRAs8CzALPAtAC1ALTAs8C0QLSAtUC1gLWAtoC4gLlAuIC4gLqAusC7QLzAu8C8ALvAvYC9QL1AvcC/AIAA/wC9QLzAuoC6ALuAvYC8wL1AvoC+wLxAuwC5QLVAswCygLbAtIC3ALeAtUCyALGAsUCyALXAtgC1QLKAsACuwK5AsICswKtArECwALBAsgC4ALuAvEC6gLxAvUC8gL3AvoC+gL4AvYC8wL2AvMC+AL9AgYDCwMOAxEDEgMbAyEDKwMvAzADMwM1A0EDSANSA2MDZgN1A4MDhwOPA5MDnAOhA6IDpQOiA5UDVAMmAxED2wLZAqkCugLcAusC9gJAA2UDaANUA5IDtwPPA8sDmQKVApQClgKbApgCmAKfAqYCpAKgApwCngKfAp4CmQKbApgCnAKZAnkCRQKYAqoCrgKsArMCsAKpAokCeAInAg4CBAItApECtQLEAtEC4wLZAtoC2AL1AvUC3ALZAvYC9wIDA+YC5wLsAuUC4gLiAuQC5ALmAuUC4wLiAuMC7gLsAuoC6gLnAuAC3QLgAtgC0wLLAssCygLJAskC3ALHAssCywLOAs4CzwLKAtYCzgLOAs4CzQLOAs4CzALKAtIC0gLPAtEC1ALTAuQC2QLbAuMC5wLlAuUC5QLmAuwC7gLvAu8C8ALuAvQC9AL0AvkC/wIBA/4C/AL1Au4C7wL9Ag4DDAMMAxUDEwMHAwMD8gLhAtICywLLAtIC6gIBA+kCxwLAAsgCxwLFAtQCygLBArQCrQKpAqsCjgKMAoICgAK/AtAC3wLmAukC6gLzAvEC9QL3AvUC9QLzAvIC8gLsAu8C+AL9AgwDEwMYAxQDFgMeAyYDLAMvAzMDNwM3A1IDQgNMA14DYwNhA2wDfAOFA48DlgOZA58DpAOnA6UDkQN1A1cDFwNkA+wCsQLKAr4CvALBAuoCAgMFAzcDfwOfA5UDnAKfAo4CkAKYApcClQKgAqECoAKbApkCpAKdApsC0wKcAqICnAKcAncCPgJ/ApgCpAKnAqgCowKDAmMCFgIBAjkCTwJmAp4CtgK/As4C0ALZAtcC1wLbAt4C2ALdAv0C7gLpAuAC3wLiAuAC4gLiAuIC5gLoAuIC4ALdAuAC5gLoAugC6QLnAuQC4wLfAtsC1gLMAsgCxgLIAscCwwLFAsYCyALMAswC2QLbAtECyQLMAswCzALMAswCzQLJAssCzALNAswC0gLTAtUC3ALfAuIC5ALmAuYC6gLsAu0C8ALuAu0C7wLyAvIC8wL1AgIDBgMEAwYD/gL9AgMDCgMiA0IDXANUA0ADOQMvAxgDDQP1AuEC2ALPAswCyQLEAs8CxgLIAs4CygLJAsUCwgLCAr4CxAK9AsIC2QKxApACbAKzAs0C1wLhAt8C6QLsAusC8AL1AvIC8ALrAukC6QLqAvAC+gL/AgsDEgMUAxYDHAMiAycDLQMyAzUDOAM5A1gDSgNIA1ADXgNjA2QDagN+A4MDiwORA50DoAOnA7IDsQOmA4EDgAObA3cDEgPFAsICxALXAs4CwgLSAs8CAgNlA0ADiwKIApYCjgKXApUCiQKPApMClAKTApoCnAKaApoCmgKfAp0CoAKUAoACPwI7AnUCjAKeAqECnQKGAkwCCwIGAmICmAKiAqUCrAK8ArkCvgLIAscC1ALcAt8C4gLZArkC6wLgAuUC5gLjAuUC5QLnAusC7ALqAuEC3ALaAtsC3QLgAuYC6ALqAuYC4wLeAtYC1wLKAsQCxgLIAskCxgLCAsYCyQLNAs8C1gLPAscCxALGAscCygLJAsgCxwLQAs8C0gLOAtAC0gLPAtUC2QLYAtwC2gLgAugC6wLuAvAC9AL2AvAC8ALwAu8C9AL3AgYDEwMUA/8CBgMRAxMDIQNOA4cD0gMaBMkDmgN1A2oDRQMbAwQD+gLiAtgC1ALRAtUC0gLXAtcC1ALMAskCxgLBAtwC+QIFA/0CBgO1An0CaQKRAsQC0ALYAtUC1ALZAt8C4wLyAvAC6ALkAuIC5QLpAvYC+AICAwwDFgMTAxQDGwMgAycDLgMyAzgDNANHA1sDVANQA00DUQNeA2QDagN1A4EDjAOTA6ADnQOoA7QDuQOvA58DsQO/A8EDgwMwA/AC5ALvAvUC7QLeAtMC1ALzAvMCjgKLAoEChwKSAowChwKKAosCjAKbArMCmQKYAoICoAKnAqECmwKjApoCWgIbAjUCWQKSApoClwJ6AiQC9AEUAoQCrwKxAq0CqgK0ArgC0QK8AsMCzQLTAtsC2ALjAh8D3gLeAuoC7wLsAuwC7wLxAvIC7QLnAuEC3ALYAtcC2gLdAuUC6gLpAuYC3gLZAtgC0wLIAsMCwALIAscCxALDAsMCyALJAs4CzALRAsMCwwLFAsYCxgLJAs4CywLVAtkC2ALRAtIC1gLTAtQC1ALWAtkC2gLcAuQC5gLqAu4C9gL8AvUC8wLyAvIC8ALvAgUDCgMNAxADDwMYAw0DHQNQA7IDZASiBGkE7QOkA30DVwMUA/0C7ALrAt8C4AL1AuEC6gLpAugC4QLfAuQC4ALXAt4C7ALpAuUC4gK5AncCXgJ8Ap4CvgLRAtECugLKAs4C3wLsAusC4gLOAuYC6wLtAu8C+wIBAwYDEwMPAxUDGgMgAyQDLgMxAzcDNwNLA14DXgNhA1QDVgNgA2gDbAN5A4kDjwOTA5sDnwOnA7YDvwO5A7EDuwPJA9sD0wOWA0ADIwM3A0UDNAPwAs8C1QLlAhYD"};var lc=111.2,zw=7,un=i=>i*Math.PI/180;function Gw(){let i=atob(ut.b64),e=i.length/2,t=new Float32Array(e);for(let n=0;n<e;n++)t[n]=ut.min+(i.charCodeAt(2*n)|i.charCodeAt(2*n+1)<<8)*ut.scale;return t}function Hw(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");for(let s=0;s<14;s++){let r=64+(Math.random()-.5)*128*.35,a=128/2+(Math.random()-.5)*128*.25,o=128*(.18+Math.random()*.2),c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(255,255,255,.55)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,a,o,0,7),t.fill()}let n=new bs(e);return n.colorSpace=pt,n}async function KE(i,e){let t=!!e.light,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=e.route,r=(ut.la0+ut.la1)/2,a=Math.cos(un(r))*lc,o=(ut.lo1-ut.lo0)*a,c=(ut.la1-ut.la0)*lc,l=Gw(),h=ut.min,u=K=>(K-ut.lo0)*a-o/2,A=K=>(ut.la1-K)*lc-c/2,d=K=>(K-h)*zw/1e3;function g(K,N){let k=Vt.clamp((K-ut.lo0)/(ut.lo1-ut.lo0)*(ut.nx-1),0,ut.nx-1.001),te=Vt.clamp((ut.la1-N)/(ut.la1-ut.la0)*(ut.ny-1),0,ut.ny-1.001),S=k|0,G=te|0,H=k-S,ce=te-G,ie=ut.nx,se=l[G*ie+S],oe=l[G*ie+S+1],Le=l[(G+1)*ie+S],$=l[(G+1)*ie+S+1];return(se*(1-H)+oe*H)*(1-ce)+(Le*(1-H)+$*H)*ce}let E=(K,N)=>g((K+o/2)/a+ut.lo0,ut.la1-(N+c/2)/lc),p=new ac;p.setMeshoptDecoder(hd);let f=await p.loadAsync(t?e.models.mobile:e.models.desktop),D=[];f.scene.traverse(K=>{if(!K.isMesh)return;let N=K.material,k=N.emissiveMap||N.map;k&&(k.anisotropy=4);let te=new Ot(k?{map:k}:{color:N.emissive&&N.emissive.getHex()?N.emissive:new Ee(2760471)});te.userData.base=te.color.clone(),K.material=te,D.push(te)});let b=new ic({antialias:!t,powerPreference:t?"low-power":"high-performance"});b.setPixelRatio(Math.min(devicePixelRatio||1,t?1.5:2)),b.outputColorSpace=pt,b.toneMapping=Hr,b.toneMappingExposure=1.3,i.appendChild(b.domElement),b.domElement.setAttribute("aria-hidden","true");let w=new ur;w.add(f.scene);let v=new yt(40,1,.1,400),C={top:{value:new Ee},horizon:{value:new Ee},bottom:{value:new Ee}},m=new Dt(new Ni(150,32,16),new pn({side:Ut,depthWrite:!1,fog:!1,uniforms:C,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 top, horizon, bottom; varying vec3 vP;
      void main(){ float h = vP.y; vec3 c = h > 0. ? mix(horizon, top, pow(h, .55)) : mix(horizon, bottom, pow(-h, .4));
      gl_FragColor = vec4(c, 1.); }`}));w.add(m),w.fog=new hr(16777215,34,90);let _=[];for(let K of s){let N=new R(u(K[1]),d(g(K[1],K[0]))+.07,A(K[0]));(!_.length||N.distanceTo(_[_.length-1])>.05)&&_.push(N)}_.length>2&&_[0].distanceTo(_[_.length-1])<.3&&_.pop();let Q=new Cs(_,!0,"centripetal"),B=t?500:1100,I=t?5:8,O=new Ir(Q,B,t?.075:.06,I,!0),W=new Float32Array(O.attributes.position.count*3).fill(1);O.setAttribute("color",new _t(W,3)),w.add(new Dt(O,new Ot({vertexColors:!0,fog:!1})));let T=(K,N)=>{let k=un(K[0]),te=un(N[0]),S=un(N[1]-K[1]);return(Math.atan2(Math.sin(S)*Math.cos(te),Math.cos(k)*Math.sin(te)-Math.sin(k)*Math.cos(te)*Math.cos(S))*180/Math.PI+360)%360},q=s.map((K,N)=>T(s[Math.max(0,N-1)],s[Math.min(s.length-1,N+1)])),X={head:new Ee(e.colors.head),tail:new Ee(e.colors.tail),cross:new Ee(e.colors.cross)};function Y(K){let N=s.length;for(let k=0;k<=B;k++){let te=Math.min(N-1,Math.round(k/B*(N-1))),S=Math.cos(un(K-q[te])),G=S>.4?X.head:S<-.4?X.tail:X.cross;for(let H=0;H<=I;H++)W.set([G.r,G.g,G.b],(k*(I+1)+H)*3)}O.attributes.color.needsUpdate=!0}let ae=new Dt(new Ni(.16,16,12),new Ot({color:16777215,fog:!1})),J=new Dt(new Ni(.34,16,12),new Ot({color:16777215,transparent:!0,opacity:.25,depthWrite:!1,fog:!1}));ae.add(J),w.add(ae);function ee(K,N,k,te){let S=document.createElement("canvas"),G=S.getContext("2d"),H=44;G.font=`600 ${H}px Inter, system-ui, sans-serif`;let ce=Math.ceil(G.measureText(K).width)+36;S.width=ce,S.height=H+28,G.font=`600 ${H}px Inter, system-ui, sans-serif`,G.fillStyle="rgba(11,31,46,.78)",G.beginPath(),G.roundRect(0,0,ce,S.height,14),G.fill(),G.fillStyle="#eef4f9",G.textBaseline="middle",G.fillText(K,18,S.height/2+2);let ie=new bs(S);ie.colorSpace=pt;let se=new Ms(new Ti({map:ie,depthTest:!1,transparent:!0,fog:!1,toneMapped:!1})),oe=(te?1.1:.9)*(t?1.5:1);se.scale.set(oe*ce/S.height,oe,1);let Le=u(N),$=A(k),De=d(g(N,k));se.position.set(Le,De+1.5,$),se.renderOrder=10;let Re=new Dt(new Er(.02,.02,1.2,6),new Ot({color:15660281,transparent:!0,opacity:.7,fog:!1}));Re.position.set(Le,De+.65,$),w.add(se,Re)}ee("Serris",2.788,48.8535,!0),ee("Coulommiers",3.0833,48.8156),ee("Cr\xE9cy-la-Chapelle",2.917,48.858),t||ee("Tigeaux",2.905,48.828);let ne=new ys;ne.moveTo(-.04,-.5),ne.lineTo(.04,-.5),ne.lineTo(.04,.18),ne.lineTo(.14,.18),ne.lineTo(0,.5),ne.lineTo(-.14,.18),ne.lineTo(-.04,.18),ne.closePath();let be=new Rr(ne);be.rotateX(-Math.PI/2);let Ie=t?20:42,j=new Ri(be,new Ot({color:16777215,transparent:!0,opacity:.88,side:$t,depthWrite:!1,fog:!1}),Ie);j.renderOrder=5,w.add(j);let de=[];for(let K=0;K<Ie;K++)de.push([(Math.random()-.5)*o,(Math.random()-.5)*c,Math.random()]);let Me=new ht,Be=Hw(),fe=[],Ne=t?8:18,At=[];for(let K=0;K<Ne;K++){let N=new rn,k=t?7:12;for(let te=0;te<k;te++){let S=new Ti({map:Be,transparent:!0,depthWrite:!1,opacity:.6,fog:!1});fe.push(S);let G=new Ms(S),H=.7+Math.random()*1.1;G.scale.set(H*1.5,H,1),G.position.set((Math.random()-.5)*2.6,(Math.random()-.3)*.45,(Math.random()-.5)*1.4),N.add(G)}N.position.set((Math.random()-.5)*o,5.5+Math.random()*1.5,(Math.random()-.5)*c),N.visible=!1,w.add(N),At.push(N)}let Te=t?350:1400,Ke=new Float32Array(Te*6),Xe=new Mt;Xe.setAttribute("position",new _t(Ke,3));let ke=new Pi(Xe,new fi({color:12900079,transparent:!0,opacity:.5,fog:!1}));ke.visible=!1,w.add(ke);let Et=[];for(let K=0;K<Te;K++)Et.push([(Math.random()-.5)*o,Math.random()*5,(Math.random()-.5)*c]);let qe={from:215,speed:12,gust:20,cloud:40,rain:0,day:1},ct=new R,$e=0;function tn(K){Object.assign(qe,K);let N=un(qe.from+180);ct.set(Math.sin(N),0,-Math.cos(N)),Y(qe.from),$e=Math.round(Vt.clamp(qe.cloud,0,100)/100*Ne),At.forEach((ie,se)=>{ie.visible=se<$e});let k=!qe.day,te=Vt.clamp((qe.cloud-50)/50,0,1)*.6+(qe.rain>0?.4:0),S=k?new Ee(331804):new Ee(4028610).lerp(new Ee(8227480),te),G=k?new Ee(1846336):new Ee(13624050).lerp(new Ee(11844804),te);C.top.value.copy(S),C.horizon.value.copy(G),C.bottom.value.copy(G.clone().multiplyScalar(.55)),w.fog.color.copy(G),w.fog.near=30-te*8,w.fog.far=90-te*30;let H=k?new Ee(.3,.36,.52):new Ee(1,1,1).lerp(new Ee(.78,.8,.84),te);D.forEach(ie=>ie.color.copy(ie.userData.base).multiply(H));let ce=k?.22:1-te*.35;fe.forEach(ie=>{ie.color.setScalar(ce),ie.opacity=qe.rain>0?.75:.6}),ke.visible=qe.rain>0,ke.material.opacity=Vt.clamp(.25+qe.rain*.25,.25,.75),ae.material.color.set(k?16771496:16777215)}tn({});let dt=un(-18),vt=un(34),Ct=30,Qt=30,P=!1,Ft=0,nt=0,it=0,he=new R(0,.3,0),st=b.domElement;st.style.touchAction="pan-y",st.addEventListener("pointerdown",K=>{P=!0,Ft=K.clientX,nt=K.clientY,st.setPointerCapture(K.pointerId)}),st.addEventListener("pointermove",K=>{P&&(dt-=(K.clientX-Ft)*.006,K.pointerType==="mouse"&&(vt=Vt.clamp(vt+(K.clientY-nt)*.004,un(15),un(70))),Ft=K.clientX,nt=K.clientY,it=0)});let Se=()=>{P=!1};st.addEventListener("pointerup",Se),st.addEventListener("pointercancel",Se),st.addEventListener("wheel",K=>{!K.ctrlKey&&!K.metaKey||(K.preventDefault(),Ct=Vt.clamp(Ct+K.deltaY*.02,Qt*.55,Qt*1.6))},{passive:!1});function Pe(){let K=i.clientWidth,N=i.clientHeight;b.setSize(K,N,!1),v.aspect=K/N,v.fov=K/N<1?55:40,v.updateProjectionMatrix();let k=Math.tan(un(v.fov/2))*v.aspect;Qt=Vt.clamp((v.aspect<1?o*.5*1.12:Math.hypot(o,c)*.5*.92)/k,14,50),Ct=Qt,vt=v.aspect<1?un(56):un(34)}new ResizeObserver(Pe).observe(i),Pe();let y=!0,M=performance.now(),U=0,re=0;function Z(K){re=0;let N=Math.min(.05,(K-M)/1e3);M=K;let k=n?0:N;U+=k,it+=N,!P&&it>2.5&&!n&&(dt+=N*.05),v.position.set(he.x+Ct*Math.cos(vt)*Math.sin(dt),he.y+Ct*Math.sin(vt),he.z+Ct*Math.cos(vt)*Math.cos(dt)),v.lookAt(he),m.position.copy(v.position);let te=Vt.clamp(U/40%1,0,.9999),S=Q.getPointAt(te);ae.position.copy(S),ae.position.y+=.1,J.scale.setScalar(1+.25*Math.sin(U*4));let G=(.5+qe.speed/9)*k,H=1.2+Math.min(qe.speed,50)/26,ce=Math.atan2(-ct.x,-ct.z);for(let se=0;se<Ie;se++){let oe=de[se];oe[0]+=ct.x*G,oe[1]+=ct.z*G,oe[2]+=k*.25,oe[0]>o/2&&(oe[0]-=o),oe[0]<-o/2&&(oe[0]+=o),oe[1]>c/2&&(oe[1]-=c),oe[1]<-c/2&&(oe[1]+=c);let Le=Math.sin(oe[2]%1*Math.PI),$=Math.min(1,(o/2-Math.abs(oe[0]))/2,(c/2-Math.abs(oe[1]))/2),De=H*Le*Math.max(0,$)+1e-4;Me.position.set(oe[0],d(E(oe[0],oe[1]))+.8+.08*Math.sin(se+U),oe[1]),Me.rotation.set(0,ce,0),Me.scale.set(De,De,De*(.8+Math.min(qe.gust,80)/60)),Me.updateMatrix(),j.setMatrixAt(se,Me.matrix)}j.instanceMatrix.needsUpdate=!0;let ie=(.15+qe.speed/40)*k;for(let se=0;se<$e;se++){let oe=At[se];oe.position.x+=ct.x*ie,oe.position.z+=ct.z*ie,oe.position.x>o/2+3&&(oe.position.x-=o+6),oe.position.x<-o/2-3&&(oe.position.x+=o+6),oe.position.z>c/2+3&&(oe.position.z-=c+6),oe.position.z<-c/2-3&&(oe.position.z+=c+6)}if(ke.visible){let se=9*k,oe=.08+qe.speed/120;for(let Le=0;Le<Te;Le++){let $=Et[Le];if($[1]-=se,$[0]+=ct.x*oe*se,$[2]+=ct.z*oe*se,$[1]<d(E($[0],$[2]))){let Re=$e?At[Le%$e].position:null;$[0]=Re?Re.x+(Math.random()-.5)*4:(Math.random()-.5)*o,$[2]=Re?Re.z+(Math.random()-.5)*2.5:(Math.random()-.5)*c,$[1]=Re?Re.y-.5:5,$[0]=Vt.clamp($[0],-o/2,o/2),$[2]=Vt.clamp($[2],-c/2,c/2)}let De=Le*6;Ke[De]=$[0],Ke[De+1]=$[1],Ke[De+2]=$[2],Ke[De+3]=$[0]-ct.x*oe*.35,Ke[De+4]=$[1]+.35,Ke[De+5]=$[2]-ct.z*oe*.35}Xe.attributes.position.needsUpdate=!0}b.render(w,v),y&&!document.hidden&&(re=requestAnimationFrame(Z))}let le=()=>{!re&&y&&!document.hidden&&(M=performance.now(),re=requestAnimationFrame(Z))};return new IntersectionObserver(K=>{y=K[0].isIntersecting,le()}).observe(i),document.addEventListener("visibilitychange",le),le(),{setWeather:tn}}export{KE as start};
