var Um=0,Nf=1,Om=2;var yr=1,Bm=2,Ra=3,ri=0,an=1,Kt=2,xs=0,Ws=1,Rn=2,Ff=3,Uf=4,Hm=5;var Mr=100,km=101,zm=102,Gm=103,Vm=104,Wm=200,qm=201,Xm=202,jm=203,Of=204,Bf=205,Km=206,Ym=207,Jm=208,Zm=209,$m=210,Qm=211,eg=212,tg=213,ng=214,Ll=0,Dl=1,Nl=2,oa=3,Fl=4,Ul=5,Ol=6,Bl=7,ch=0,ig=1,sg=2,ki=0,hc=1,uc=2,fc=3,dc=4,pc=5,mc=6,Sr=7,vf="attached",rg="detached",Hf=300,Er=301,Ca=302,lh=303,hh=304,Ai=1e3,di=1001,ca=1002,en=1003,uh=1004;var Tr=1005;var hn=1006,Pa=1007;var gi=1008;var Zn=1009,kf=1010,zf=1011,Ia=1012,fh=1013,Pi=1014,ai=1015,pn=1016,dh=1017,ph=1018,wr=1020,Gf=35902,Vf=35899,Wf=1021,qf=1022,bi=1023,ss=1026,_s=1027,mh=1028,gh=1029,qs=1030,bh=1031;var xh=1033,gc=33776,bc=33777,xc=33778,_c=33779,_h=35840,vh=35841,yh=35842,Mh=35843,Sh=36196,Eh=37492,Th=37496,wh=37488,Ah=37489,vc=37490,Rh=37491,Ch=37808,Ph=37809,Ih=37810,Lh=37811,Dh=37812,Nh=37813,Fh=37814,Uh=37815,Oh=37816,Bh=37817,Hh=37818,kh=37819,zh=37820,Gh=37821,Vh=36492,Wh=36494,qh=36495,Xh=36283,jh=36284,yc=36285,Kh=36286,ag=2200,og=2201,cg=2202,hr=2300,ur=2301,Pl=2302,yf=2303,or=2400,cr=2401,Co=2402,Yh=2500,lg=2501,Xf=0,Mc=1,La=2,hg=3200;var Sc=0,ug=1,vs="",Wt="srgb",Vn="srgb-linear",Po="linear",Pt="srgb";var Il=7680;var fg=519,dg=512,pg=513,mg=514,jf=515,gg=516,bg=517,Kf=518,Yf=519,Jf=35044,Jh=35048;var Zf="300 es",pi=2e3,la=2001;function yb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xg(){let i=ha("canvas");return i.style.display="block",i}var Hp={},ua=null;function Io(...i){let e="THREE."+i.shift();ua?ua("log",e,...i):console.log(e,...i)}function _g(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=_g(i);let e="THREE."+i.shift();if(ua)ua("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=_g(i);let e="THREE."+i.shift();if(ua)ua("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function lr(...i){let e=i.join(" ");e in Hp||(Hp[e]=!0,it(...i))}function vg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yg={[Ll]:Ll,[Nl]:Ol,[Fl]:Fl,[oa]:Ul,[Dl]:Dl,[Ol]:Nl,[Bl]:Bl,[Ul]:oa},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kp=1234567,To=Math.PI/180,fr=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function $f(i,e){return(i%e+e)%e}function Sb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Eb(i,e,t){return i!==e?(t-i)/(e-i):0}function wo(i,e,t){return(1-t)*i+t*e}function Tb(i,e,t,n){return wo(i,e,1-Math.exp(-t*n))}function wb(i,e=1){return e-Math.abs($f(i,e*2)-e)}function Ab(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pb(i,e){return i+Math.random()*(e-i)}function Ib(i){return i*(.5-Math.random())}function Lb(i){i!==void 0&&(kp=i);let e=kp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Db(i){return i*To}function Nb(i){return i*fr}function Fb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ub(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ob(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*f,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*u,o*l);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(i,e){if(e.constructor===Float32Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function td(i,e){if(e.constructor===Float32Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var zi={DEG2RAD:To,RAD2DEG:fr,generateUUID:Ii,clamp:ut,euclideanModulo:$f,mapLinear:Sb,inverseLerp:Eb,lerp:wo,damp:Tb,pingpong:wb,smoothstep:Ab,smootherstep:Rb,randInt:Cb,randFloat:Pb,randFloatSpread:Ib,seededRandom:Lb,degToRad:Db,radToDeg:Nb,isPowerOfTwo:Fb,ceilPowerOfTwo:Ub,floorPowerOfTwo:Qf,setQuaternionFromProperEuler:Ob,normalize:td,denormalize:ed},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==h||l!==d||u!==p){let m=c*h+l*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),y=Math.sin(b);g=Math.sin(g*b)/y,o=Math.sin(o*b)/y,c=c*g+h*o,l=l*g+d*o,u=u*g+p*o,f=f*g+x*o}else{c=c*g+h*o,l=l*g+d*o,u=u*g+p*o,f=f*g+x*o;let b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-o*d,e[t+2]=l*p+u*d+o*h-c*f,e[t+3]=u*p-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new C,zp=new Ft,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],b=s[1],y=s[4],v=s[7],E=s[2],M=s[5],_=s[8];return r[0]=a*x+o*b+c*E,r[3]=a*m+o*y+c*M,r[6]=a*g+o*v+c*_,r[1]=l*x+u*b+f*E,r[4]=l*m+u*y+f*M,r[7]=l*g+u*v+f*_,r[2]=h*x+d*b+p*E,r[5]=h*m+d*y+p*M,r[8]=h*g+d*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,d=l*r-a*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qu=new ft,Gp=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vp=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bb(){let i={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vn]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:Gp,fromXYZ:Vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Gp,fromXYZ:Vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var mt=Bb();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kr,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=ha("canvas")),kr.width=e.width,kr.height=e.height;let s=kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hb=0,fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hb++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xu(s[a].image)):r.push(Xu(s[a]))}else r=Xu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var kb=0,ju=new C,un=class i extends Ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=hn,a=gi,o=bi,c=Zn,l=i.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=Ii(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ju).x}get height(){return this.source.getSize(ju).y}get depth(){return this.source.getSize(ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ai:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ai:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Hf;un.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(d+1)/2,E=(g+1)/2,M=(u+h)/4,_=(f+x)/4,S=(p+m)/4;return y>v&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=_/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-x)/b,this.z=(h-u)/b,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lo=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,h,d,p,x,m)}set(e,t,n,s,r,a,o,c,l,u,f,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/zr.setFromMatrixColumn(e,0).length(),r=1/zr.setFromMatrixColumn(e,1).length(),a=1/zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zb,e,Gb)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ps.crossVectors(n,ti),Ps.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ps.crossVectors(n,ti)),Ps.normalize(),Qc.crossVectors(ti,Ps),s[0]=Ps.x,s[4]=Qc.x,s[8]=ti.x,s[1]=Ps.y,s[5]=Qc.y,s[9]=ti.y,s[2]=Ps.z,s[6]=Qc.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],y=n[7],v=n[11],E=n[15],M=s[0],_=s[4],S=s[8],L=s[12],P=s[1],N=s[5],G=s[9],se=s[13],A=s[2],X=s[6],k=s[10],K=s[14],re=s[3],J=s[7],Z=s[11],$=s[15];return r[0]=a*M+o*P+c*A+l*re,r[4]=a*_+o*N+c*X+l*J,r[8]=a*S+o*G+c*k+l*Z,r[12]=a*L+o*se+c*K+l*$,r[1]=u*M+f*P+h*A+d*re,r[5]=u*_+f*N+h*X+d*J,r[9]=u*S+f*G+h*k+d*Z,r[13]=u*L+f*se+h*K+d*$,r[2]=p*M+x*P+m*A+g*re,r[6]=p*_+x*N+m*X+g*J,r[10]=p*S+x*G+m*k+g*Z,r[14]=p*L+x*se+m*K+g*$,r[3]=b*M+y*P+v*A+E*re,r[7]=b*_+y*N+v*X+E*J,r[11]=b*S+y*G+v*k+E*Z,r[15]=b*L+y*se+v*K+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],b=c*d-l*h,y=o*d-l*f,v=o*h-c*f,E=a*d-l*u,M=a*h-c*u,_=a*f-o*u;return t*(x*b-m*y+g*v)-n*(p*b-m*E+g*M)+s*(p*y-x*E+g*_)-r*(p*v-x*M+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],b=t*o-n*a,y=t*c-s*a,v=t*l-r*a,E=n*c-s*o,M=n*l-r*o,_=s*l-r*c,S=u*x-f*p,L=u*m-h*p,P=u*g-d*p,N=f*m-h*x,G=f*g-d*x,se=h*g-d*m,A=b*se-y*G+v*N+E*P-M*L+_*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/A;return e[0]=(o*se-c*G+l*N)*X,e[1]=(s*G-n*se-r*N)*X,e[2]=(x*_-m*M+g*E)*X,e[3]=(h*M-f*_-d*E)*X,e[4]=(c*P-a*se-l*L)*X,e[5]=(t*se-s*P+r*L)*X,e[6]=(m*v-p*_-g*y)*X,e[7]=(u*_-h*v+d*y)*X,e[8]=(a*G-o*P+l*S)*X,e[9]=(n*P-t*G-r*S)*X,e[10]=(p*M-x*v+g*b)*X,e[11]=(f*v-u*M-d*b)*X,e[12]=(o*L-a*N-c*S)*X,e[13]=(t*N-n*L+s*S)*X,e[14]=(x*y-p*E-m*b)*X,e[15]=(u*E-f*y+h*b)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,d=r*u,p=r*f,x=a*u,m=a*f,g=o*f,b=c*l,y=c*u,v=c*f,E=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+v)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(h+g))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(p+y)*_,s[9]=(m-b)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),c=zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ei.copy(this);let l=1/a,u=1/o,f=1/c;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=f,Ei.elements[9]*=f,Ei.elements[10]*=f,t.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=pi,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===la)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pi,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===pi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===la)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zr=new C,Ei=new rt,zb=new C(0,0,0),Gb=new C(1,1,1),Ps=new C,Qc=new C,ti=new C,Wp=new rt,qp=new Ft,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qp.setFromEuler(this),this.setFromQuaternion(qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vb=0,Xp=new C,Gr=new Ft,Ji=new rt,el=new C,uo=new C,Wb=new C,qb=new Ft,jp=new C(1,0,0),Kp=new C(0,1,0),Yp=new C(0,0,1),Jp={type:"added"},Xb={type:"removed"},Vr={type:"childadded",child:null},Ku={type:"childremoved",child:null},kt=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Nn,n=new Ft,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ft}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(jp,e)}rotateY(e){return this.rotateOnAxis(Kp,e)}rotateZ(e){return this.rotateOnAxis(Yp,e)}translateOnAxis(e,t){return Xp.copy(e).applyQuaternion(this.quaternion),this.position.add(Xp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jp,e)}translateY(e){return this.translateOnAxis(Kp,e)}translateZ(e){return this.translateOnAxis(Yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?el.copy(e):el.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(uo,el,this.up):Ji.lookAt(el,uo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jp),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xb),Ku.child=e,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jp),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,Wb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,qb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new C(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jb={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},tl={h:0,s:0,l:0};function Yu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=$f(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yu(a,r,e+1/3),this.g=Yu(a,r,e),this.b=Yu(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=Mg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return mt.workingToColorSpace(Dn.copy(this),e),Math.round(ut(Dn.r*255,0,255))*65536+Math.round(ut(Dn.g*255,0,255))*256+Math.round(ut(Dn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Wt){mt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(tl);let n=wo(Is.h,tl.h,t),s=wo(Is.s,tl.s,t),r=wo(Is.l,tl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Xe;Xe.NAMES=Mg;var Do=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new C,Zi=new C,Ju=new C,$i=new C,Wr=new C,qr=new C,Zp=new C,Zu=new C,$u=new C,Qu=new C,ef=new Ut,tf=new Ut,nf=new Ut,ns=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ti.subVectors(s,t),Zi.subVectors(n,t),Ju.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Zi),c=Ti.dot(Ju),l=Zi.dot(Zi),u=Zi.dot(Ju),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ef.setScalar(0),tf.setScalar(0),nf.setScalar(0),ef.fromBufferAttribute(e,t),tf.fromBufferAttribute(e,n),nf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ef,r.x),a.addScaledVector(tf,r.y),a.addScaledVector(nf,r.z),a}static isFrontFacing(e,t,n,s){return Ti.subVectors(n,t),Zi.subVectors(e,t),Ti.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ti.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Wr.subVectors(s,n),qr.subVectors(r,n),Zu.subVectors(e,n);let c=Wr.dot(Zu),l=qr.dot(Zu);if(c<=0&&l<=0)return t.copy(n);$u.subVectors(e,s);let u=Wr.dot($u),f=qr.dot($u);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Wr,a);Qu.subVectors(e,r);let d=Wr.dot(Qu),p=qr.dot(Qu);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(qr,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Zp.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Zp,o);let g=1/(m+x+h);return a=x*g,o=h*g,t.copy(n).addScaledVector(Wr,a).addScaledVector(qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nl.copy(n.boundingBox)),nl.applyMatrix4(e.matrixWorld),this.union(nl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),il.subVectors(this.max,fo),Xr.subVectors(e.a,fo),jr.subVectors(e.b,fo),Kr.subVectors(e.c,fo),Ls.subVectors(jr,Xr),Ds.subVectors(Kr,jr),ir.subVectors(Xr,Kr);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-ir.z,ir.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,ir.z,0,-ir.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-ir.y,ir.x,0];return!sf(t,Xr,jr,Kr,il)||(t=[1,0,0,0,1,0,0,0,1],!sf(t,Xr,jr,Kr,il))?!1:(sl.crossVectors(Ls,Ds),t=[sl.x,sl.y,sl.z],sf(t,Xr,jr,Kr,il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new C,new C,new C,new C,new C,new C,new C,new C],wi=new C,nl=new Wn,Xr=new C,jr=new C,Kr=new C,Ls=new C,Ds=new C,ir=new C,fo=new C,il=new C,sl=new C,sr=new C;function sf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=e.dot(sr),l=t.dot(sr),u=n.dot(sr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var rn=new C,rl=new ye,Kb=0,At=class extends Ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jf,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?Zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.array)}};var No=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fo=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yb=new Wn,po=new C,rf=new C,Yn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(po,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(rf)),this.expandByPoint(po.copy(e.center).sub(rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jb=0,fi=new rt,af=new kt,Yr=new C,ni=new Wn,mo=new Wn,Mn=new C,pt=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yb(e)?Fo:No)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mo.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(ni.min,mo.min),ni.expandByPoint(Mn),Mn.addVectors(ni.max,mo.max),ni.expandByPoint(Mn)):(ni.expandByPoint(mo.min),ni.expandByPoint(mo.max))}ni.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Mn.fromBufferAttribute(o,l),c&&(Yr.fromBufferAttribute(e,l),Mn.add(Yr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new C,c[L]=new C;let u=new C,f=new C,h=new C,d=new ye,p=new ye,x=new ye,m=new C,g=new C;function b(L,P,N){l[L]=l[P]=l[N]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,N),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,N),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(G),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(G),o[L].add(m),o[P].add(m),o[N].add(m),c[L].add(g),c[P].add(g),c[N].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,P=y.length;L<P;++L){let N=y[L],G=N.start,se=N.count;for(let A=G,X=G+se;A<X;A+=3)b(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let v=new C,E=new C,M=new C,_=new C;function S(L){M.fromBufferAttribute(s,L),_.copy(M);let P=o[L];v.copy(P),v.sub(M.multiplyScalar(M.dot(P))).normalize(),E.crossVectors(_,P);let G=E.dot(c[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,G)}for(let L=0,P=n.count;L<P;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,u=new C,f=new C;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let g=0;g<u;g++)h[p++]=l[d++]}return new At(h,u,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jf,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$p(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$p(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $p(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new C,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Zh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.data.array)}},of=new C,Zb=new C,$b=new ft,ii=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=of.subVectors(n,t).cross(Zb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(of),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$b.getNormalMatrix(e),s=this.coplanarPoint(of).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qb=0,Fn=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Ws,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Of,this.blendDst=Bf,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,go=new C,Zr=new C,$r=new C,Qr=new ye,bo=new ye,Sg=new rt,al=new C,xo=new C,ol=new C,Qp=new ye,cf=new ye,em=new ye,rs=class extends kt{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pr(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new Us(n,3,0,!1)),Jr.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),Sg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;cl(al.set(-.5,-.5,0),$r,a,Zr,s,r),cl(xo.set(.5,-.5,0),$r,a,Zr,s,r),cl(ol.set(.5,.5,0),$r,a,Zr,s,r),Qp.set(0,0),cf.set(1,0),em.set(1,1);let o=e.ray.intersectTriangle(al,xo,ol,!1,go);if(o===null&&(cl(xo.set(-.5,.5,0),$r,a,Zr,s,r),cf.set(0,1),o=e.ray.intersectTriangle(al,ol,xo,!1,go),o===null))return;let c=e.ray.origin.distanceTo(go);c<e.near||c>e.far||t.push({distance:c,point:go.clone(),uv:ns.getInterpolation(go,al,xo,ol,Qp,cf,em,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function cl(i,e,t,n,s,r){Qr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(bo.x=r*Qr.x-s*Qr.y,bo.y=s*Qr.x+r*Qr.y):bo.copy(Qr),i.copy(e),i.x+=bo.x,i.y+=bo.y,i.applyMatrix4(Sg)}var es=new C,lf=new C,ll=new C,hl=new C,Os=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lf.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(lf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ll),o=hl.dot(this.direction),c=-hl.dot(ll),l=hl.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*c-o,h=a*o-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lf).addScaledVector(ll,h),d}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,b=n.y-a.y,y=n.z-a.z,v=Math.abs(c),E=Math.abs(l),M=Math.abs(u),_,S,L,P,N,G,se,A,X,k,K,re;if(v>=E&&v>=M?(L=c,G=f,X=p,re=g,c>=0?(_=l,S=u,P=h,N=d,se=x,A=m,k=b,K=y):(_=u,S=l,P=d,N=h,se=m,A=x,k=y,K=b)):E>=M?(L=l,G=h,X=x,re=b,l>=0?(_=u,S=c,P=d,N=f,se=m,A=p,k=y,K=g):(_=c,S=u,P=f,N=d,se=p,A=m,k=g,K=y)):(L=u,G=d,X=m,re=y,u>=0?(_=c,S=l,P=f,N=h,se=p,A=x,k=g,K=b):(_=l,S=c,P=h,N=f,se=x,A=p,k=b,K=g)),L===0)return null;let J=_/L,Z=S/L,$=1/L,ve=P-J*G,F=N-Z*G,D=se-J*X,O=A-Z*X,B=k-J*re,z=K-Z*re,q=B*O-z*D,V=ve*z-F*B,ie=D*F-O*ve;if(s){if(q<0||V<0||ie<0)return null}else if((q<0||V<0||ie<0)&&(q>0||V>0||ie>0))return null;let ae=q+V+ie;if(ae===0)return null;let te=$*(q*G+V*X+ie*re);return(ae>0?te<0:te>0)?null:this.at(te/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tm=new rt,rr=new Os,ul=new Yn,nm=new C,fl=new C,dl=new C,pl=new C,hf=new C,ml=new C,im=new C,gl=new C,we=class extends kt{constructor(e=new pt,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ml.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(hf.fromBufferAttribute(f,e),a?ml.addScaledVector(hf,u):ml.addScaledVector(hf.sub(t),u))}t.add(ml)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(ul.containsPoint(rr.origin)===!1&&(rr.intersectSphere(ul,nm)===null||rr.origin.distanceToSquared(nm)>(e.far-e.near)**2))&&(tm.copy(r).invert(),rr.copy(e.ray).applyMatrix4(tm),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,E=y;v<E;v+=3){let M=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);s=bl(this,g,e,n,l,u,f,M,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=bl(this,a,e,n,l,u,f,b,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,E=y;v<E;v+=3){let M=v,_=v+1,S=v+2;s=bl(this,g,e,n,l,u,f,M,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=m,y=m+1,v=m+2;s=bl(this,a,e,n,l,u,f,b,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ex(i,e,t,n,s,r,a,o){let c;if(e.side===an?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ri,o),c===null)return null;gl.copy(o),gl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(gl);return l<t.near||l>t.far?null:{distance:l,point:gl.clone(),object:i}}function bl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,fl),i.getVertexPosition(c,dl),i.getVertexPosition(l,pl);let u=ex(i,e,t,n,fl,dl,pl,im);if(u){let f=new C;ns.getBarycoord(im,fl,dl,pl,f),s&&(u.uv=ns.getInterpolatedAttribute(s,o,c,l,f,new ye)),r&&(u.uv1=ns.getInterpolatedAttribute(r,o,c,l,f,new ye)),a&&(u.normal=ns.getInterpolatedAttribute(a,o,c,l,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new C,materialIndex:0};ns.getNormal(fl,dl,pl,h.normal),u.face=h,u.barycoord=f}return u}var _o=new Ut,sm=new Ut,rm=new Ut,tx=new Ut,am=new rt,xl=new C,uf=new Yn,om=new rt,ff=new Os,Uo=class extends we{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vf,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingBox.expandByPoint(xl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingSphere.expandByPoint(xl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uf.copy(this.boundingSphere),uf.applyMatrix4(s),e.ray.intersectsSphere(uf)!==!1&&(om.copy(s).invert(),ff.copy(e.ray).applyMatrix4(om),!(this.boundingBox!==null&&ff.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ff)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rg?this.bindMatrixInverse.copy(this.bindMatrix).invert():it("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;sm.fromBufferAttribute(s.attributes.skinIndex,e),rm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(_o.copy(t),t.set(0,0,0,0)):(_o.set(t.x,t.y,t.z,1),t.set(0,0,0)),_o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=rm.getComponent(r);if(a!==0){let o=sm.getComponent(r);am.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(tx.copy(_o).applyMatrix4(am),a)}}return t.isVector4&&(t.w=_o.w),t.applyMatrix4(this.bindMatrixInverse)}},ma=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ga=class extends un{constructor(e=null,t=1,n=1,s,r,a,o,c,l=en,u=en,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cm=new rt,nx=new rt,Oo=class i{constructor(e=[],t=[]){this.uuid=Ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){it("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:nx;cm.multiplyMatrices(o,t[r]),cm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ga(t,e,e,bi,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(it("Skeleton: No bone found with UUID:",r),a=new ma),this.bones.push(a),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},as=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new rt,lm=new rt,_l=[],hm=new Wn,ix=new rt,vo=new we,yo=new Yn,fn=class extends we{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),hm.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(hm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),yo.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ea),lm.multiplyMatrices(n,ea),vo.matrixWorld=lm,vo.raycast(e,_l);for(let a=0,o=_l.length;a<o;a++){let c=_l[a];c.instanceId=r,c.object=this,t.push(c)}_l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,mh,ai));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new Yn,sx=new ye(.5,.5),vl=new C,Bs=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-a,d-u,g-p,E-b).normalize(),s[1].setComponents(l+a,d+u,g+p,E+b).normalize(),s[2].setComponents(l+o,d+f,g+x,E+y).normalize(),s[3].setComponents(l-o,d-f,g-x,E-y).normalize(),n)s[4].setComponents(c,h,m,v).normalize(),s[5].setComponents(l-c,d-h,g-m,E-v).normalize();else if(s[4].setComponents(l-c,d-h,g-m,E-v).normalize(),t===pi)s[5].setComponents(l+c,d+h,g+m,E+v).normalize();else if(t===la)s[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){ar.center.set(0,0,0);let t=sx.distanceTo(e.center);return ar.radius=.7071067811865476+t,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vl.x=s.normal.x>0?e.max.x:e.min.x,vl.y=s.normal.y>0?e.max.y:e.min.y,vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},um=new rt,Gl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];um.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(um,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ba=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new C,Wl=new C,fm=new rt,Mo=new Os,yl=new Yn,df=new C,dm=new C,mr=class extends kt{constructor(e=new pt,t=new ba){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vl.fromBufferAttribute(t,s-1),Wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Wl);e.setAttribute("lineDistance",new Ye(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;fm.copy(s).invert(),Mo.copy(e.ray).applyMatrix4(fm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=u.getX(x),b=u.getX(x+1),y=Ml(this,e,Mo,c,g,b,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Ml(this,e,Mo,c,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=Ml(this,e,Mo,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ml(this,e,Mo,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ml(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Vl.fromBufferAttribute(o,s),Wl.fromBufferAttribute(o,r),t.distanceSqToSegment(Vl,Wl,df,dm)>n)return;df.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(df);if(!(l<e.near||l>e.far))return{distance:l,point:dm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pm=new C,mm=new C,Bo=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pm.fromBufferAttribute(t,s),mm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pm.distanceTo(mm);e.setAttribute("lineDistance",new Ye(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xa=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gm=new rt,Mf=new Os,Sl=new Yn,El=new C,Hs=class extends kt{constructor(e=new pt,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;gm.copy(s).invert(),Mf.copy(e.ray).applyMatrix4(gm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let m=l.getX(p);El.fromBufferAttribute(f,m),bm(El,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)El.fromBufferAttribute(f,p),bm(El,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bm(i,e,t,n,s,r,a){let o=Mf.distanceSqToPoint(i);if(o<t){let c=new C;Mf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ko=class extends un{constructor(e=[],t=Er,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gr=class extends un{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends un{constructor(e,t,n=Pi,s,r,a,o=en,c=en,l,u=ss,f=1){if(u!==ss&&u!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zo=class extends os{constructor(e,t=Pi,n=Er,s,r,a=en,o=en,c,l=ss){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Go=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yt=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function p(x,m,g,b,y,v,E,M,_,S,L){let P=v/_,N=E/S,G=v/2,se=E/2,A=M/2,X=_+1,k=S+1,K=0,re=0,J=new C;for(let Z=0;Z<k;Z++){let $=Z*N-se;for(let ve=0;ve<X;ve++){let F=ve*P-G;J[x]=F*b,J[m]=$*y,J[g]=A,l.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[g]=M>0?1:-1,u.push(J.x,J.y,J.z),f.push(ve/_),f.push(1-Z/S),K+=1}}for(let Z=0;Z<S;Z++)for(let $=0;$<_;$++){let ve=h+$+X*Z,F=h+$+X*(Z+1),D=h+($+1)+X*(Z+1),O=h+($+1)+X*Z;c.push(ve,F,O),c.push(F,D,O),re+=6}o.addGroup(d,re,L),d+=re,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class i extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,u=new ye;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nn=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],m=n/2,g=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function b(){let v=new C,E=new C,M=0,_=(t-e)/n;for(let S=0;S<=r;S++){let L=[],P=S/r,N=P*(t-e)+e;for(let G=0;G<=s;G++){let se=G/s,A=se*c+o,X=Math.sin(A),k=Math.cos(A);E.x=N*X,E.y=-P*n+m,E.z=N*k,f.push(E.x,E.y,E.z),v.set(X,_,k).normalize(),h.push(v.x,v.y,v.z),d.push(se,1-P),L.push(p++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let P=x[L][S],N=x[L+1][S],G=x[L+1][S+1],se=x[L][S+1];(e>0||L!==0)&&(u.push(P,N,se),M+=3),(t>0||L!==r-1)&&(u.push(N,G,se),M+=3)}l.addGroup(g,M,0),g+=M}function y(v){let E=p,M=new ye,_=new C,S=0,L=v===!0?e:t,P=v===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,m*P,0),h.push(0,P,0),d.push(.5,.5),p++;let N=p;for(let G=0;G<=s;G++){let A=G/s*c+o,X=Math.cos(A),k=Math.sin(A);_.x=L*k,_.y=m*P,_.z=L*X,f.push(_.x,_.y,_.z),h.push(0,P,0),M.x=X*.5+.5,M.y=k*.5*P+.5,d.push(M.x,M.y),p++}for(let G=0;G<s;G++){let se=E+G,A=N+G;v===!0?u.push(A,A+1,se):u.push(A+1,A,se),S+=3}l.addGroup(g,S,v===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Un=class i extends nn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vo=class i extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new C,v=new C,E=new C;for(let M=0;M<t.length;M+=3)d(t[M+0],y),d(t[M+1],v),d(t[M+2],E),c(y,v,E,b)}function c(b,y,v,E){let M=E+1,_=[];for(let S=0;S<=M;S++){_[S]=[];let L=b.clone().lerp(v,S/M),P=y.clone().lerp(v,S/M),N=M-S;for(let G=0;G<=N;G++)G===0&&S===M?_[S][G]=L:_[S][G]=L.clone().lerp(P,G/N)}for(let S=0;S<M;S++)for(let L=0;L<2*(M-S)-1;L++){let P=Math.floor(L/2);L%2===0?(h(_[S][P+1]),h(_[S+1][P]),h(_[S][P])):(h(_[S][P+1]),h(_[S+1][P+1]),h(_[S+1][P]))}}function l(b){let y=new C;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(b),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let b=new C;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let v=m(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;a.push(v,1-E)}p(),f()}function f(){for(let b=0;b<a.length;b+=6){let y=a[b+0],v=a[b+2],E=a[b+4],M=Math.max(y,v,E),_=Math.min(y,v,E);M>.9&&_<.1&&(y<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function d(b,y){let v=b*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let b=new C,y=new C,v=new C,E=new C,M=new ye,_=new ye,S=new ye;for(let L=0,P=0;L<r.length;L+=9,P+=6){b.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),M.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),E.copy(b).add(y).add(v).divideScalar(3);let N=m(E);x(M,P+0,b,N),x(_,P+2,y,N),x(S,P+4,v,N)}}function x(b,y,v,E){E<0&&b.x===1&&(a[y]=b.x-1),v.x===0&&v.z===0&&(a[y]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},va=class i extends Vo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,c=new rt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends ya{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+f)+(c-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xm=new C,_m=new C,pf=new nd,mf=new nd,gf=new nd,Xl=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(_m.subVectors(s[0],s[1]).add(s[0]),l=_m);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(xm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),pf.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,x,m),mf.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,x,m),gf.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),mf.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),gf.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(pf.calc(c),mf.calc(c),gf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function rx(i,e){let t=1-i;return t*t*e}function ax(i,e){return 2*(1-i)*i*e}function ox(i,e){return i*i*e}function Ao(i,e,t,n){return rx(i,e)+ax(i,t)+ox(i,n)}function cx(i,e){let t=1-i;return t*t*t*e}function lx(i,e){let t=1-i;return 3*t*t*i*e}function hx(i,e){return 3*(1-i)*i*i*e}function ux(i,e){return i*i*i*e}function Ro(i,e,t,n,s){return cx(i,e)+lx(i,t)+hx(i,n)+ux(i,s)}var Wo=class extends si{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ro(e,s.x,r.x,a.x,o.x),Ro(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends si{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ro(e,s.x,r.x,a.x,o.x),Ro(e,s.y,r.y,a.y,o.y),Ro(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends si{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends si{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends si{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ao(e,s.x,r.x,a.x),Ao(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends si{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ao(e,s.x,r.x,a.x),Ao(e,s.y,r.y,a.y),Ao(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(vm(o,c.x,l.x,u.x,f.x),vm(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Sf=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Xl,CubicBezierCurve:Wo,CubicBezierCurve3:jl,EllipseCurve:ya,LineCurve:qo,LineCurve3:Kl,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:Yl,SplineCurve:jo}),Jl=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ks=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qo(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xo(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wo(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new jo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ya(e,t,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ci=class extends ks{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ks().fromJSON(s))}return this}};function fx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Eg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=bx(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,f=c;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<o&&(o=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return Ko(r,a,t,o,c,l,0),a}function Eg(i,e,t,n,s){let r;if(s===Rx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ym(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ym(a/n|0,i[a],i[a+1],r);return r&&Ma(r,r.next)&&(Jo(r),r=r.next),r}function br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ma(t,t.next)||jt(t.prev,t,t.next)===0)){if(Jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ko(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Mx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?px(i,n,s,r):dx(i)){e.push(c.i,i.i,l.i),Jo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=mx(br(i),e),Ko(i,e,t,n,s,r,2)):a===2&&gx(i,e,t,n,s,r):Ko(br(i),e,t,n,s,r,1);break}}}function dx(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),f=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&So(s,o,r,c,a,l,p.x,p.y)&&jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function px(i,e,t,n){let s=i.prev,r=i,a=i.next;if(jt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,c,l),p=Math.min(u,f,h),x=Math.max(o,c,l),m=Math.max(u,f,h),g=Ef(d,p,e,t,n),b=Ef(x,m,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=g&&v&&v.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&So(o,u,c,f,l,h,y.x,y.y)&&jt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&So(o,u,c,f,l,h,v.x,v.y)&&jt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&So(o,u,c,f,l,h,y.x,y.y)&&jt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&So(o,u,c,f,l,h,v.x,v.y)&&jt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function mx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ma(n,s)&&wg(n,t,t.next,s)&&Yo(n,s)&&Yo(s,n)&&(e.push(n.i,t.i,s.i),Jo(t),Jo(t.next),t=i=s),t=t.next}while(t!==i);return br(t)}function gx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tx(a,o)){let c=Ag(a,o);a=br(a,a.next),c=br(c,c.next),Ko(a,e,t,n,s,r,0),Ko(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Eg(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ex(l))}s.sort(xx);for(let r=0;r<s.length;r++)t=_x(s[r],t);return t}function xx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _x(i,e){let t=vx(i,e);if(!t)return e;let n=Ag(t,i);return br(n,n.next),br(t,t.next)}function vx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ma(i,t))return t;do{if(Ma(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Tg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Yo(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&yx(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function yx(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function Mx(i,e,t,n){let s=i;do s.z===0&&(s.z=Ef(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sx(s)}function Sx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ef(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ex(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function So(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Tg(i,e,t,n,s,r,a,o)}function Tx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wx(i,e)&&(Yo(i,e)&&Yo(e,i)&&Ax(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||Ma(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ma(i,e){return i.x===e.x&&i.y===e.y}function wg(i,e,t,n){let s=wl(jt(i,e,t)),r=wl(jt(i,e,n)),a=wl(jt(t,n,i)),o=wl(jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Tl(i,t,e)||r===0&&Tl(i,n,e)||a===0&&Tl(t,i,n)||o===0&&Tl(t,e,n))}function Tl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wl(i){return i>0?1:i<0?-1:0}function wx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yo(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function Ax(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ag(i,e){let t=Tf(i.i,i.x,i.y),n=Tf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ym(i,e,t,n){let s=Tf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var wf=class{static triangulate(e,t,n=2){return fx(e,t,n)}},mi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Mm(e),Sm(n,e);let a=e.length;t.forEach(Mm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Sm(n,t[c]);let o=wf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Mm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zs=class i extends pt{constructor(e=new Ci([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Cx,y,v=!1,E,M,_,S;if(g){y=g.getSpacedPoints(u),v=!0,h=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,ee),M=new C,_=new C,S=new C}h||(m=0,d=0,p=0,x=0);let L=o.extractPoints(l),P=L.shape,N=L.holes;if(!mi.isClockWise(P)){P=P.reverse();for(let ee=0,pe=N.length;ee<pe;ee++){let Ee=N[ee];mi.isClockWise(Ee)&&(N[ee]=Ee.reverse())}}function se(ee){let Ee=10000000000000001e-36,he=ee[0];for(let le=1;le<=ee.length;le++){let be=le%ee.length,W=ee[be],j=W.x-he.x,Q=W.y-he.y,Te=j*j+Q*Q,I=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(he.x),Math.abs(he.y)),Ge=Ee*I*I;if(Te<=Ge){ee.splice(be,1),le--;continue}he=W}}se(P),N.forEach(se);let A=N.length,X=P;for(let ee=0;ee<A;ee++){let pe=N[ee];P=P.concat(pe)}function k(ee,pe,Ee){return pe||at("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(pe,Ee)}let K=P.length;function re(ee,pe,Ee){let he,le,be,W=ee.x-pe.x,j=ee.y-pe.y,Q=Ee.x-ee.x,Te=Ee.y-ee.y,I=W*W+j*j,Ge=W*Te-j*Q;if(Math.abs(Ge)>Number.EPSILON){let qe=Math.sqrt(I),Oe=Math.sqrt(Q*Q+Te*Te),me=pe.x-j/qe,Ie=pe.y+W/qe,De=Ee.x-Te/Oe,Be=Ee.y+Q/Oe,R=((De-me)*Te-(Be-Ie)*Q)/(W*Te-j*Q);he=me+W*R-ee.x,le=Ie+j*R-ee.y;let T=he*he+le*le;if(T<=2)return new ye(he,le);be=Math.sqrt(T/2)}else{let qe=!1;W>Number.EPSILON?Q>Number.EPSILON&&(qe=!0):W<-Number.EPSILON?Q<-Number.EPSILON&&(qe=!0):Math.sign(j)===Math.sign(Te)&&(qe=!0),qe?(he=-j,le=W,be=Math.sqrt(I)):(he=W,le=j,be=Math.sqrt(I/2))}return new ye(he/be,le/be)}let J=[];for(let ee=0,pe=X.length,Ee=pe-1,he=ee+1;ee<pe;ee++,Ee++,he++)Ee===pe&&(Ee=0),he===pe&&(he=0),J[ee]=re(X[ee],X[Ee],X[he]);let Z=[],$,ve=J.concat();for(let ee=0,pe=A;ee<pe;ee++){let Ee=N[ee];$=[];for(let he=0,le=Ee.length,be=le-1,W=he+1;he<le;he++,be++,W++)be===le&&(be=0),W===le&&(W=0),$[he]=re(Ee[he],Ee[be],Ee[W]);Z.push($),ve=ve.concat($)}let F;if(m===0)F=mi.triangulateShape(X,N);else{let ee=[],pe=[];for(let Ee=0;Ee<m;Ee++){let he=Ee/m,le=d*Math.cos(he*Math.PI/2),be=p*Math.sin(he*Math.PI/2)+x;for(let W=0,j=X.length;W<j;W++){let Q=k(X[W],J[W],be);V(Q.x,Q.y,-le),he===0&&ee.push(Q)}for(let W=0,j=A;W<j;W++){let Q=N[W];$=Z[W];let Te=[];for(let I=0,Ge=Q.length;I<Ge;I++){let qe=k(Q[I],$[I],be);V(qe.x,qe.y,-le),he===0&&Te.push(qe)}he===0&&pe.push(Te)}}F=mi.triangulateShape(ee,pe)}let D=F.length,O=p+x;for(let ee=0;ee<K;ee++){let pe=h?k(P[ee],ve[ee],O):P[ee];v?(_.copy(E.normals[0]).multiplyScalar(pe.x),M.copy(E.binormals[0]).multiplyScalar(pe.y),S.copy(y[0]).add(_).add(M),V(S.x,S.y,S.z)):V(pe.x,pe.y,0)}for(let ee=1;ee<=u;ee++)for(let pe=0;pe<K;pe++){let Ee=h?k(P[pe],ve[pe],O):P[pe];v?(_.copy(E.normals[ee]).multiplyScalar(Ee.x),M.copy(E.binormals[ee]).multiplyScalar(Ee.y),S.copy(y[ee]).add(_).add(M),V(S.x,S.y,S.z)):V(Ee.x,Ee.y,f/u*ee)}for(let ee=m-1;ee>=0;ee--){let pe=ee/m,Ee=d*Math.cos(pe*Math.PI/2),he=p*Math.sin(pe*Math.PI/2)+x;for(let le=0,be=X.length;le<be;le++){let W=k(X[le],J[le],he);V(W.x,W.y,f+Ee)}for(let le=0,be=N.length;le<be;le++){let W=N[le];$=Z[le];for(let j=0,Q=W.length;j<Q;j++){let Te=k(W[j],$[j],he);v?V(Te.x,Te.y+y[u-1].y,y[u-1].x+Ee):V(Te.x,Te.y,f+Ee)}}}B(),z();function B(){let ee=s.length/3;if(h){let pe=0,Ee=K*pe;for(let he=0;he<D;he++){let le=F[he];ie(le[2]+Ee,le[1]+Ee,le[0]+Ee)}pe=u+m*2,Ee=K*pe;for(let he=0;he<D;he++){let le=F[he];ie(le[0]+Ee,le[1]+Ee,le[2]+Ee)}}else{for(let pe=0;pe<D;pe++){let Ee=F[pe];ie(Ee[2],Ee[1],Ee[0])}for(let pe=0;pe<D;pe++){let Ee=F[pe];ie(Ee[0]+K*u,Ee[1]+K*u,Ee[2]+K*u)}}n.addGroup(ee,s.length/3-ee,0)}function z(){let ee=s.length/3,pe=0;q(X,pe),pe+=X.length;for(let Ee=0,he=N.length;Ee<he;Ee++){let le=N[Ee];q(le,pe),pe+=le.length}n.addGroup(ee,s.length/3-ee,1)}function q(ee,pe){let Ee=ee.length;for(;--Ee>=0;){let he=Ee,le=Ee-1;le<0&&(le=ee.length-1);for(let be=0,W=u+m*2;be<W;be++){let j=K*be,Q=K*(be+1),Te=pe+he+j,I=pe+le+j,Ge=pe+le+Q,qe=pe+he+Q;ae(Te,I,Ge,qe)}}}function V(ee,pe,Ee){c.push(ee),c.push(pe),c.push(Ee)}function ie(ee,pe,Ee){te(ee),te(pe),te(Ee);let he=s.length/3,le=b.generateTopUV(n,s,he-3,he-2,he-1);ce(le[0]),ce(le[1]),ce(le[2])}function ae(ee,pe,Ee,he){te(ee),te(pe),te(he),te(pe),te(Ee),te(he);let le=s.length/3,be=b.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);ce(be[0]),ce(be[1]),ce(be[3]),ce(be[1]),ce(be[2]),ce(be[3])}function te(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function ce(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Px(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sf[s.type]().fromJSON(s)),new i(n,e.options)}},Cx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ye(r,a),new ye(o,c),new ye(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ye(a,1-c),new ye(l,1-f),new ye(h,1-p),new ye(x,1-g)]:[new ye(o,1-c),new ye(u,1-f),new ye(d,1-p),new ye(m,1-g)]}};function Px(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sa=class i extends Vo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zo=class i extends pt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,f=new C,h=new ye,d=new C,p=new C,x=new C,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let b=0;b<=t;b++){let y=n+b*u*s,v=Math.sin(y),E=Math.cos(y);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*v,f.y=e[M].y,f.z=e[M].x*E,a.push(f.x,f.y,f.z),h.x=b/t,h.y=M/(e.length-1),o.push(h.x,h.y);let _=c[3*M+0]*v,S=c[3*M+1],L=c[3*M+0]*E;l.push(_,S,L)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let v=y+b*e.length,E=v,M=v+e.length,_=v+e.length+1,S=v+1;r.push(E,M,S),r.push(_,S,M)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var dn=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let b=g*h-a;for(let y=0;y<l;y++){let v=y*f-r;p.push(v,-b,0),x.push(0,0,1),m.push(y/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let y=b+l*g,v=b+l*(g+1),E=b+1+l*(g+1),M=b+1+l*g;d.push(y,v,M),d.push(v,E,M)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},cs=class i extends pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new C,p=new ye;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,y=b,v=b+n+1,E=b+n+2,M=b+1;o.push(y,v,M),o.push(v,E,M)}}this.setIndex(o),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$o=class i extends pt{constructor(e=new Ci([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(a,2));function l(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;mi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];mi.isClockWise(b)===!0&&(p[m]=b.reverse())}let x=mi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];d=d.concat(b)}for(let m=0,g=d.length;m<g;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,g=x.length;m<g;m++){let b=x[m],y=b[0]+f,v=b[1]+f,E=b[2]+f;n.push(y,v,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ix(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Ix(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var xr=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new C,h=new C,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],y=g/n,v=a+y*o,E=e*Math.cos(v),M=Math.sqrt(e*e-E*E),_=0;g===0&&a===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let L=S/t,P=s+L*r;f.x=-M*Math.cos(P),f.y=E,f.z=M*Math.sin(P),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(L+_,1-y),b.push(l++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let y=u[g][b+1],v=u[g][b],E=u[g+1][b],M=u[g+1][b+1];(g!==0||a>0)&&d.push(y,v,M),(g!==n-1||c<Math.PI)&&d.push(v,E,M)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ls=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new C,d=new C,p=new C;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let b=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,b=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,v=(s+1)*x+m;c.push(g,b,v),c.push(b,y,v)}this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Em(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Em(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let s in n)e[s]=n[s]}return e}function Em(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function id(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var ys={clone:Ar,merge:On},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Lx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},et=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nt=class extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return lr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){lr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=ch,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zl=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$l=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Fx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Tm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Ux(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:or,endingEnd:or}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cr:r=e,o=2*t-n;break;case Co:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cr:a=e,c=2*n-t;break;case Co:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,y=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+b*a[l+E]+y*a[c+E]+v*a[f+E];return r}},ec=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},eh=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},th=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*h+p*2,b=f[g],y=f[g+1],v=e*h+p*2,E=u[v],M=u[v+1],_=Bx(n,t,b,E,s);r[p]=Rg(_,x,y,M,m)}return r}};function Rg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ox(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Bx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Rg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ox(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Eo(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break;case yf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return yf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Eo(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Eo(this.settings)&&(Am(this.settings.inTangents,e),Am(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){at("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Mb(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Am(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=ur;var hs=class extends Jn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=hr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};tc.prototype.ValueTypeName="color";var us=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};us.prototype.ValueTypeName="number";var nh=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ft.slerpFlat(r,0,a,l-o,a,l,c);return r}},fs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Jn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=hr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Gs.prototype.ValueTypeName="vector";var ps=class{constructor(e="",t=-1,n=[],s=Yh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(kx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Fx(c);c=Tm(c,1,u),l=Tm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new us(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return us;case"vector":case"vector2":case"vector3":case"vector4":return Gs;case"color":return tc;case"quaternion":return fs;case"bool":case"boolean":return hs;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function kx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hx(i.type);if(i.times===void 0){let n=[],s=[];Ux(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Eo(i.settings)&&(t.settings={inTangents:Fs(i.settings.inTangents,Float32Array),outTangents:Fs(i.settings.outTangents,Float32Array)}),t}var Ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Rm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Rm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ih=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cg=new ih,Hi=class{constructor(e){this.manager=e!==void 0?e:Cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},Af=class extends Error{constructor(e,t){super(e),this.response=t}},Ta=class extends Hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:s});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ts[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,m=new ReadableStream({start(g){b();function b(){f.read().then(({done:y,value:v})=>{if(y)g.close();else{x+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let M=0,_=u.length;M<_;M++){let S=u[M];S.onProgress&&S.onProgress(E)}g.enqueue(v),b()}},y=>{g.error(y)})}}});return new Response(m)}else throw new Af(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ui.add(`file:${e}`,l);let u=ts[e];delete ts[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=ts[e];if(u===void 0)throw this.manager.itemError(e),l;delete ts[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ta=new WeakMap,sh=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ta.get(a);f===void 0&&(f=[],ta.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=ha("img");function c(){u(),t&&t(this);let f=ta.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}ta.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Ui.remove(`image:${e}`);let h=ta.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}ta.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var _r=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new un,a=new sh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vr=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nc=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bf=new rt,Cm=new C,Pm=new C,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cm),Pm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===la||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Al=new C,Rl=new Ft,Fi=new C,ic=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,Rl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Al,Rl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new C,Im=new ye,Lm=new ye,ln=class extends ic{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Im,Lm),t.subVectors(Lm,Im)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rf=class extends wa{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sc=class extends vr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cf=class extends wa{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},ms=class extends vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends ic{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pf=class extends wa{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xf=new WeakMap,rc=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&it("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&it("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{xf.has(a)===!0?(s&&s(xf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ui.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),xf.set(c,l),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var na=-90,ia=1,Aa=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(na,ia,e,t);s.layers=this.layers,this.add(s);let r=new ln(na,ia,e,t);r.layers=this.layers,this.add(r);let a=new ln(na,ia,e,t);a.layers=this.layers,this.add(a);let o=new ln(na,ia,e,t);o.layers=this.layers,this.add(o);let c=new ln(na,ia,e,t);c.layers=this.layers,this.add(c);let l=new ln(na,ia,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rh=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ac=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=zx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zx(){this._document.hidden===!1&&this.reset()}var ah=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ft.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ft.multiplyQuaternionsFlat(e,a,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},sd="\\[\\]\\.:\\/",Gx=new RegExp("["+sd+"]","g"),rd="[^"+sd+"]",Vx="[^"+sd.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",rd),qx=/(WCOD+)?/.source.replace("WCOD",Vx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),Kx=new RegExp("^"+Wx+qx+Xx+jx+"$"),Yx=["material","materials","bones","map"],If=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(e){let t=Kx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=If;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:or,endingEnd:or};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=og,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case lg:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Yh:default:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===cg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===ag){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=cr,s.endingEnd=cr):(e?s.endingStart=this.zeroSlopeAtStart?cr:or:s.endingStart=Co,t?s.endingEnd=this.zeroSlopeAtEnd?cr:or:s.endingEnd=Co)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Jx=new Float32Array(1),oc=class extends Ri{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;p=new ah(Ot.create(n,d,x),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete f[h],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ec(new Float32Array(2),new Float32Array(2),1,Jx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ps.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Yh),c!==void 0){let f=c.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new oh(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ps.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Dm=new rt,cc=class{constructor(e,t,n=0,s=1/0){this.ray=new Os(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dm),this}intersectObject(e,t=!0,n=[]){return Lf(e,this,n,t),n.sort(Nm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lf(e[s],this,n,t);return n.sort(Nm),n}};function Nm(i,e){return i.distance-e.distance}function Lf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Lf(r[a],e,t,!0)}}var Df=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Fm=new C,Cl=new C,sa=new C,ra=new C,_f=new C,Zx=new C,$x=new C,lc=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Fm.subVectors(e,this.start),Cl.subVectors(this.end,this.start);let n=Cl.dot(Cl);if(n===0)return 0;let r=Cl.dot(Fm)/n;return t&&(r=ut(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Zx,n=$x){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;sa.subVectors(l,o),ra.subVectors(u,c),_f.subVectors(o,c);let f=sa.dot(sa),h=ra.dot(ra),d=ra.dot(_f);if(f<=s&&h<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(f<=s)r=0,a=d/h,a=ut(a,0,1);else{let p=sa.dot(_f);if(h<=s)a=0,r=ut(-p/f,0,1);else{let x=sa.dot(ra),m=f*h-x*x;m!==0?r=ut((x*d-p*h)/m,0,1):r=0,a=(x*r+d)/h,a<0?(a=0,r=ut(-p/f,0,1)):a>1&&(a=1,r=ut((x-p)/f,0,1))}}return t.copy(o).addScaledVector(sa,r),n.copy(c).addScaledVector(ra,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function ad(i,e,t,n){let s=Qx(n);switch(t){case Wf:return i*e;case mh:return i*e/s.components*s.byteLength;case gh:return i*e/s.components*s.byteLength;case qs:return i*e*2/s.components*s.byteLength;case bh:return i*e*2/s.components*s.byteLength;case qf:return i*e*3/s.components*s.byteLength;case bi:return i*e*4/s.components*s.byteLength;case xh:return i*e*4/s.components*s.byteLength;case gc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:case Mh:return Math.max(i,16)*Math.max(e,8)/4;case _h:case yh:return Math.max(i,8)*Math.max(e,8)/2;case Sh:case Eh:case wh:case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Th:case vc:case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vh:case Wh:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xh:case jh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yc:case Kh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qx(i){switch(i){case Zn:case kf:return{byteLength:1,components:1};case Ia:case zf:case pn:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case Pi:case fh:case ai:return{byteLength:4,components:1};case Gf:case Vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function t_(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var n_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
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
#endif`,s_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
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
#endif`,l_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h_=`#ifdef USE_BATCHING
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
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m_=`#ifdef USE_IRIDESCENCE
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
#endif`,g_=`#ifdef USE_BUMPMAP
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T_=`#define PI 3.141592653589793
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
} // validated`,w_=`vec3 transformedNormal = objectNormal;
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
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,V_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j_=`#ifdef USE_ENVMAP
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
#endif`,K_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$_=`PhysicalMaterial material;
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
#endif`,Q_=`uniform sampler2D dfgLUT;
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
}`,ev=`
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ev=`#ifdef USE_NORMALMAP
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
#endif`,Tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kv=`float getShadowMask() {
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform float backgroundBlurriness;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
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
}`,cy=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,hy=`#define DISTANCE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,xy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,My=`#define NORMAL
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
}`,Sy=`#define PHONG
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
}`,Ey=`#define PHONG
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
}`,Ty=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ay=`#define TOON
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
}`,Ry=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ly=`uniform vec3 color;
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
}`,Dy=`uniform float rotation;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:s_,alphamap_pars_fragment:r_,alphatest_fragment:a_,alphatest_pars_fragment:o_,aomap_fragment:c_,aomap_pars_fragment:l_,batching_pars_vertex:h_,batching_vertex:u_,begin_vertex:f_,beginnormal_vertex:d_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:b_,clipping_planes_pars_fragment:x_,clipping_planes_pars_vertex:__,clipping_planes_vertex:v_,color_fragment:y_,color_pars_fragment:M_,color_pars_vertex:S_,color_vertex:E_,common:T_,defaultnormal_vertex:w_,displacementmap_pars_vertex:A_,displacementmap_vertex:R_,emissivemap_fragment:C_,emissivemap_pars_fragment:P_,colorspace_fragment:I_,colorspace_pars_fragment:L_,envmap_fragment:D_,envmap_common_pars_fragment:N_,envmap_pars_fragment:F_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:j_,envmap_vertex:O_,fog_vertex:B_,fog_pars_vertex:H_,fog_fragment:k_,fog_pars_fragment:z_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:V_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:q_,lights_pars_begin:X_,lights_toon_fragment:K_,lights_toon_pars_fragment:Y_,lights_phong_fragment:J_,lights_phong_pars_fragment:Z_,lights_physical_fragment:$_,lights_physical_pars_fragment:Q_,lights_fragment_begin:ev,lights_fragment_maps:tv,lights_fragment_end:nv,lightprobes_pars_fragment:iv,logdepthbuf_fragment:sv,logdepthbuf_pars_fragment:rv,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:ov,map_fragment:cv,map_pars_fragment:lv,map_particle_fragment:hv,map_particle_pars_fragment:uv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:dv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:bv,morphtarget_vertex:xv,normal_fragment_begin:_v,normal_fragment_maps:vv,normal_pars_fragment:yv,normal_pars_vertex:Mv,normal_vertex:Sv,normalmap_pars_fragment:Ev,clearcoat_normal_fragment_begin:Tv,clearcoat_normal_fragment_maps:wv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Pv,premultiplied_alpha_fragment:Iv,project_vertex:Lv,dithering_fragment:Dv,dithering_pars_fragment:Nv,roughnessmap_fragment:Fv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Ov,shadowmap_pars_vertex:Bv,shadowmap_vertex:Hv,shadowmask_pars_fragment:kv,skinbase_vertex:zv,skinning_pars_vertex:Gv,skinning_vertex:Vv,skinnormal_vertex:Wv,specularmap_fragment:qv,specularmap_pars_fragment:Xv,tonemapping_fragment:jv,tonemapping_pars_fragment:Kv,transmission_fragment:Yv,transmission_pars_fragment:Jv,uv_pars_fragment:Zv,uv_pars_vertex:$v,uv_vertex:Qv,worldpos_vertex:ey,background_vert:ty,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:ay,depth_vert:oy,depth_frag:cy,distance_vert:ly,distance_frag:hy,equirect_vert:uy,equirect_frag:fy,linedashed_vert:dy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:by,meshlambert_frag:xy,meshmatcap_vert:_y,meshmatcap_frag:vy,meshnormal_vert:yy,meshnormal_frag:My,meshphong_vert:Sy,meshphong_frag:Ey,meshphysical_vert:Ty,meshphysical_frag:wy,meshtoon_vert:Ay,meshtoon_frag:Ry,points_vert:Cy,points_frag:Py,shadow_vert:Iy,shadow_frag:Ly,sprite_vert:Dy,sprite_frag:Ny},Ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Vi={basic:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:On([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:On([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:On([Ve.points,Ve.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:On([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:On([Ve.common,Ve.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:On([Ve.sprite,Ve.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:On([Ve.common,Ve.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:On([Ve.lights,Ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Vi.physical={uniforms:On([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var $h={r:0,b:0,g:0},Fy=new rt,$g=new ft;$g.set(-1,0,0,0,1,0,0,0,1);function Uy(i,e,t,n,s,r){let a=new Xe(0),o=s===!0?0:1,c,l,u=null,f=0,h=null;function d(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let v=b.backgroundBlurriness>0;y=e.get(y,v)}return y}function p(b){let y=!1,v=d(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,y){let v=d(y);v&&v.isCubeTexture?(l===void 0&&(l=new we(new yt(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Ar(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($g),l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Pt,(u!==v||f!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new we(new dn(2,2),new Gt({name:"BackgroundMaterial",uniforms:Ar(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,y){b.getRGB($h,id(i)),t.buffers.color.setClear($h.r,$h.g,$h.b,y,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Oy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,G,se,A,X){let k=!1,K=f(N,A,se,G);r!==K&&(r=K,l(r.object)),k=d(N,A,se,X),k&&p(N,A,se,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(N,G,se,A),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function f(N,G,se,A){let X=A.wireframe===!0,k=n[G.id];k===void 0&&(k={},n[G.id]=k);let K=N.isInstancedMesh===!0?N.id:0,re=k[K];re===void 0&&(re={},k[K]=re);let J=re[se.id];J===void 0&&(J={},re[se.id]=J);let Z=J[X];return Z===void 0&&(Z=h(c()),J[X]=Z),Z}function h(N){let G=[],se=[],A=[];for(let X=0;X<t;X++)G[X]=0,se[X]=0,A[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:se,attributeDivisors:A,object:N,attributes:{},index:null}}function d(N,G,se,A){let X=r.attributes,k=G.attributes,K=0,re=se.getAttributes();for(let J in re)if(re[J].location>=0){let $=X[J],ve=k[J];if(ve===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),$===void 0||$.attribute!==ve||ve&&$.data!==ve.data)return!0;K++}return r.attributesNum!==K||r.index!==A}function p(N,G,se,A){let X={},k=G.attributes,K=0,re=se.getAttributes();for(let J in re)if(re[J].location>=0){let $=k[J];$===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&($=N.instanceColor));let ve={};ve.attribute=$,$&&$.data&&(ve.data=$.data),X[J]=ve,K++}r.attributes=X,r.attributesNum=K,r.index=A}function x(){let N=r.newAttributes;for(let G=0,se=N.length;G<se;G++)N[G]=0}function m(N){g(N,0)}function g(N,G){let se=r.newAttributes,A=r.enabledAttributes,X=r.attributeDivisors;se[N]=1,A[N]===0&&(i.enableVertexAttribArray(N),A[N]=1),X[N]!==G&&(i.vertexAttribDivisor(N,G),X[N]=G)}function b(){let N=r.newAttributes,G=r.enabledAttributes;for(let se=0,A=G.length;se<A;se++)G[se]!==N[se]&&(i.disableVertexAttribArray(se),G[se]=0)}function y(N,G,se,A,X,k,K){K===!0?i.vertexAttribIPointer(N,G,se,X,k):i.vertexAttribPointer(N,G,se,A,X,k)}function v(N,G,se,A){x();let X=A.attributes,k=se.getAttributes(),K=G.defaultAttributeValues;for(let re in k){let J=k[re];if(J.location>=0){let Z=X[re];if(Z===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){let $=Z.normalized,ve=Z.itemSize,F=e.get(Z);if(F===void 0)continue;let D=F.buffer,O=F.type,B=F.bytesPerElement,z=O===i.INT||O===i.UNSIGNED_INT||Z.gpuType===fh;if(Z.isInterleavedBufferAttribute){let q=Z.data,V=q.isInterleavedBuffer===!0?q.stride:q.itemSize,ie=Z.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ae=0;ae<J.locationSize;ae++)g(J.location+ae,q.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ae=0;ae<J.locationSize;ae++)m(J.location+ae);i.bindBuffer(i.ARRAY_BUFFER,D);for(let ae=0;ae<J.locationSize;ae++)y(J.location+ae,ve/J.locationSize,O,$,V*B,(ie+ve/J.locationSize*ae)*B,z)}else{if(Z.isInstancedBufferAttribute){for(let q=0;q<J.locationSize;q++)g(J.location+q,Z.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let q=0;q<J.locationSize;q++)m(J.location+q);i.bindBuffer(i.ARRAY_BUFFER,D);for(let q=0;q<J.locationSize;q++)y(J.location+q,ve/J.locationSize,O,$,ve*B,ve/J.locationSize*q*B,z)}}else if(K!==void 0){let $=K[re];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(J.location,$);break;case 3:i.vertexAttrib3fv(J.location,$);break;case 4:i.vertexAttrib4fv(J.location,$);break;default:i.vertexAttrib1fv(J.location,$)}}}}b()}function E(){L();for(let N in n){let G=n[N];for(let se in G){let A=G[se];for(let X in A){let k=A[X];for(let K in k)u(k[K].object),delete k[K];delete A[X]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let se in G){let A=G[se];for(let X in A){let k=A[X];for(let K in k)u(k[K].object),delete k[K];delete A[X]}}delete n[N.id]}function _(N){for(let G in n){let se=n[G];for(let A in se){let X=se[A];if(X[N.id]===void 0)continue;let k=X[N.id];for(let K in k)u(k[K].object),delete k[K];delete X[N.id]}}}function S(N){for(let G in n){let se=n[G],A=N.isInstancedMesh===!0?N.id:0,X=se[A];if(X!==void 0){for(let k in X){let K=X[k];for(let re in K)u(K[re].object),delete K[re];delete X[k]}delete se[A],Object.keys(se).length===0&&delete n[G]}}}function L(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function By(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==bi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==ai&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,maxSamples:E,samples:M}}function ky(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ii,o=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,y=b*4,v=g.clippingState||null;c.value=v,v=u(p,h,y,d);for(let E=0;E!==y;++E)v[E]=t[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=d;y!==x;++y,v+=4)a.copy(f[y]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var wc=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yt(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:xs});r.uniforms.tEquirect.value=t;let a=new we(s,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=hn),new Aa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Pg=256,zy=3,Gy=20,Qg=256,e0=16,Vy=3,Wy=new C,qy=new Xe,Na=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Aa(1,10,null),this._boxMesh=new we(new yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(qy));let m=new Aa(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pg,Qf(e))}_fromTexture(e,t){e.mapping===Er||e.mapping===Ca?this._setSize(e.image.length===0?Pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ig(e,!1,!1),n=Math.log2(e)-zy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ig(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Er||e.mapping===Ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xy(),this._integrationMaterial=jy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/e0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Vy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Qg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ky());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ig(i,e,t){return new wc(i,{minFilter:gi,generateMipmaps:e,type:pn,colorSpace:Vn,depthBuffer:t})}function Ac(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:an,blending:xs,depthTest:!1,depthWrite:!1})}function Xy(){return Ac("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qg}u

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
	`)}function jy(){return Ac("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function Ky(){return Ac("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gy}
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
	`)}function Lg(){return Ac("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dg(){return Ac("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===lh||d===hh)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new wc(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===lh||d===hh,x=d===Er||d===Ca;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Na(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return p&&b&&b.height>0||x&&b&&c(b)?(n===null&&(n=new Na(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===lh?h.mapping=Er:d===hh&&(h.mapping=Ca),h}function c(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Jy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lr("WebGLRenderer: "+n+" extension not supported."),s}}}function Zy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.array.length:m.array.length/3-1,y=m.count>=65535?Fo:No,v=new y(Math.ceil(b/3)*6,1),E=v.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,L=0;S<b;S+=3){let P=_[S+0],N=_[S+1],G=_[S+2];E[L++]=P,E[L++]=N,E[L++]=N,E[L++]=G,E[L++]=G,E[L++]=P}}else{g=m.version;for(let _=0,S=0;_<b;_+=3){let L=_+0,P=_+1,N=_+2;E[S++]=L,E[S++]=P,E[S++]=P,E[S++]=N,E[S++]=N,E[S++]=L}}v.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,v)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function $y(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Qy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function e1(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*E*4*f),_=new Lo(M,v,E,f);_.type=ai,_.needsUpdate=!0;let S=y*4;for(let P=0;P<f;P++){let N=m[P],G=g[P],se=b[P],A=v*E*4*P;for(let X=0;X<N.count;X++){let k=X*S;d===!0&&(s.fromBufferAttribute(N,X),M[A+k+0]=s.x,M[A+k+1]=s.y,M[A+k+2]=s.z,M[A+k+3]=0),p===!0&&(s.fromBufferAttribute(G,X),M[A+k+4]=s.x,M[A+k+5]=s.y,M[A+k+6]=s.z,M[A+k+7]=0),x===!0&&(s.fromBufferAttribute(se,X),M[A+k+8]=s.x,M[A+k+9]=s.y,M[A+k+10]=s.z,M[A+k+11]=se.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new ye(v,E)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function t1(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var n1={[hc]:"LINEAR_TONE_MAPPING",[uc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[dc]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[Sr]:"NEUTRAL_TONE_MAPPING",[pc]:"CUSTOM_TONE_MAPPING"};function i1(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new pt;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let f=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new we(u,f),d=new gs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,y=[],v=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),c!==null&&c.setSize(E,M);for(let _=0;_<y.length;_++){let S=y[_];S.setSize&&S.setSize(E,M)}},this.setEffects=function(E){y=E,v=y.length>0&&y[0].isRenderPass===!0;let M=a.width,_=a.height;y.length>0&&o===null&&(o=new tn(M,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}),c=new tn(M,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&y.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new os(M,_),r===!0&&(l.format=_s,l.type=wr)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<y.length;L++){let P=y[L];P.setSize&&P.setSize(M,_),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,M){if(m||E.toneMapping===ki&&y.length===0)return!1;if(b=M,M!==null){let _=M.width,S=M.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return v===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=ki,!0},this.hasRenderPass=function(){return v},this.end=function(E,M){E.toneMapping=g,m=!0;let _=a,S=o;for(let L=0;L<y.length;L++){let P=y[L];P.enabled!==!1&&(P.render(E,S,_,M),P.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,f.defines={},mt.getTransfer(p)===Pt&&(f.defines.SRGB_TRANSFER="");let L=n1[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(b),E.render(h,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var t0=new un,n0=new os(1,1),i0=new zo(1),s0=new Lo,r0=new zl,a0=new ko,Ng=[],Fg=[],Ug=new Float32Array(16),Og=new Float32Array(9),Bg=new Float32Array(4);function Fa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ng[s];if(r===void 0&&(r=new Float32Array(s),Ng[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tu(i,e){let t=Fg[e];t===void 0&&(t=new Int32Array(e),Fg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function c1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Bg.set(n),i.uniformMatrix2fv(this.addr,!1,Bg),gn(t,n)}}function l1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Og.set(n),i.uniformMatrix3fv(this.addr,!1,Og),gn(t,n)}}function h1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Ug.set(n),i.uniformMatrix4fv(this.addr,!1,Ug),gn(t,n)}}function u1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function m1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function nu(i){return i.version===0&&(i.compareFunction=Yf,i.needsUpdate=!0),i}function _1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nu(n0):r=t0,t.setTexture2D(e||r,s)}function v1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||r0,s)}function y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nu(i0):r=a0,t.setTextureCube(e||r,s)}function M1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||s0,s)}function S1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return a1;case 35666:return o1;case 35674:return c1;case 35675:return l1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return b1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return M1}}function E1(i,e){i.uniform1fv(this.addr,e)}function T1(i,e){let t=Fa(e,this.size,2);i.uniform2fv(this.addr,t)}function w1(i,e){let t=Fa(e,this.size,3);i.uniform3fv(this.addr,t)}function A1(i,e){let t=Fa(e,this.size,4);i.uniform4fv(this.addr,t)}function R1(i,e){let t=Fa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function C1(i,e){let t=Fa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function P1(i,e){let t=Fa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function I1(i,e){i.uniform1iv(this.addr,e)}function L1(i,e){i.uniform2iv(this.addr,e)}function D1(i,e){i.uniform3iv(this.addr,e)}function N1(i,e){i.uniform4iv(this.addr,e)}function F1(i,e){i.uniform1uiv(this.addr,e)}function U1(i,e){i.uniform2uiv(this.addr,e)}function O1(i,e){i.uniform3uiv(this.addr,e)}function B1(i,e){i.uniform4uiv(this.addr,e)}function H1(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nu(n0):a=t0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function k1(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||r0,r[a])}function z1(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nu(i0):a=a0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function G1(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||s0,r[a])}function V1(i){switch(i){case 5126:return E1;case 35664:return T1;case 35665:return w1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return U1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return G1}}var ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S1(t.type)}},hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V1(t.type)}},ud=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},od=/(\w+)(\])?(\[|\.)?/g;function Hg(i,e){i.seq.push(e),i.map[e.id]=e}function W1(i,e,t){let n=i.name,s=n.length;for(od.lastIndex=0;;){let r=od.exec(n),a=od.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hg(t,l===void 0?new ld(o,i,e):new hd(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ud(o),Hg(t,f)),t=f}}}var Da=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);W1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q1=37297,X1=0;function j1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zg=new ft;function K1(i){mt._getMatrix(zg,mt.workingColorSpace,i);let e=`mat3( ${zg.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+j1(i.getShaderSource(e),o)}else return r}function Y1(i,e){let t=K1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J1={[hc]:"Linear",[uc]:"Reinhard",[fc]:"Cineon",[dc]:"ACESFilmic",[mc]:"AgX",[Sr]:"Neutral",[pc]:"Custom"};function Z1(i,e){let t=J1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new C;function $1(){mt.getLuminanceCoefficients(Qh);let i=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tc).join(`
`)}function eM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Tc(i){return i!==""}function Vg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(i){return i.replace(nM,iM)}function iM(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fd(t)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qg(i){return i.replace(sM,rM)}function rM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var aM={[yr]:"SHADOWMAP_TYPE_PCF",[Ra]:"SHADOWMAP_TYPE_VSM"};function oM(i){return aM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cM={[Ca]:"ENVMAP_MODE_REFRACTION"};function lM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hM={[ch]:"ENVMAP_BLENDING_MULTIPLY",[ig]:"ENVMAP_BLENDING_MIX",[sg]:"ENVMAP_BLENDING_ADD"};function uM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hM[i.combine]||"ENVMAP_BLENDING_NONE"}function fM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=oM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=lM(t),f=uM(t),h=Q1(t),d=eM(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tc).join(`
`),m.length>0&&(m+=`
`)):(x=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tc).join(`
`),m=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?bt.tonemapping_pars_fragment:"",t.toneMapping!==ki?Z1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Y1("linearToOutputTexel",t.outputColorSpace),$1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tc).join(`
`)),a=fd(a),a=Vg(a,t),a=Wg(a,t),o=fd(o),o=Vg(o,t),o=Wg(o,t),a=qg(a),o=qg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+a,y=g+m+o,v=kg(s,s.VERTEX_SHADER,b),E=kg(s,s.FRAGMENT_SHADER,y);s.attachShader(p,v),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(v)||"",se=s.getShaderInfoLog(E)||"",A=N.trim(),X=G.trim(),k=se.trim(),K=!0,re=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,E);else{let J=Gg(s,v,"vertex"),Z=Gg(s,E,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+A+`
`+J+`
`+Z)}else A!==""?it("WebGLProgram: Program Info Log:",A):(X===""||k==="")&&(re=!1);re&&(P.diagnostics={runnable:K,programLog:A,vertexShader:{log:X,prefix:x},fragmentShader:{log:k,prefix:m}})}s.deleteShader(v),s.deleteShader(E),_=new Da(s,p),S=tM(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,q1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var dM=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pd(e),t.set(e,n)),n}},pd=class{constructor(e){this.id=dM++,this.code=e,this.usedTimes=0}};function pM(i){return i===qs||i===vc||i===yc}function mM(i,e,t,n,s,r){let a=new da,o=new dd,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,L,P,N,G){let se=P.fog,A=N.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=e.get(_.envMap||X,k),re=h[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let Z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,$=Z!==void 0?Z.length:0,ve=0;A.morphAttributes.position!==void 0&&(ve=1),A.morphAttributes.normal!==void 0&&(ve=2),A.morphAttributes.color!==void 0&&(ve=3);let F,D,O,B;if(re){let Ce=Vi[re];F=Ce.vertexShader,D=Ce.fragmentShader}else{F=_.vertexShader,D=_.fragmentShader;let Ce=o.getVertexShaderStage(_),xt=o.getFragmentShaderStage(_);o.update(_,Ce,xt),O=Ce.id,B=xt.id}let z=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),V=N.isInstancedMesh===!0,ie=N.isBatchedMesh===!0,ae=!!_.map,te=!!_.matcap,ce=!!K,ee=ce&&K.isPMREMTexture===!0,pe=!!_.aoMap,Ee=!!_.lightMap,he=!!_.bumpMap&&_.wireframe===!1,le=!!_.normalMap,be=!!_.displacementMap,W=!!_.emissiveMap,j=!!_.metalnessMap,Q=!!_.roughnessMap,Te=_.anisotropy>0,I=_.clearcoat>0,Ge=_.diffuseRoughness>0,qe=_.dispersion>0,Oe=_.retroreflectivity>0,me=_.iridescence>0,Ie=_.sheen>0,De=_.transmission>0,Be=Te&&!!_.anisotropyMap,R=I&&!!_.clearcoatMap,T=I&&!!_.clearcoatNormalMap,Y=I&&!!_.clearcoatRoughnessMap,Se=Ge&&!!_.diffuseRoughnessMap,fe=me&&!!_.iridescenceMap,Ae=me&&!!_.iridescenceThicknessMap,Pe=Ie&&!!_.sheenColorMap,xe=Ie&&!!_.sheenRoughnessMap,_e=!!_.specularMap,Ue=!!_.specularColorMap,U=!!_.specularIntensityMap,ge=De&&!!_.transmissionMap,de=De&&!!_.thicknessMap,Le=!!_.gradientMap,Re=!!_.alphaMap,Ne=_.alphaTest>0,tt=!!_.alphaHash,je=!!_.extensions,Me=ki;_.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Fe=ee?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Je={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:F,fragmentShader:D,defines:_.defines,customVertexShaderID:O,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:ie,batchingColor:ie&&N._colorsTexture!==null,instancing:V,instancingColor:V&&N.instanceColor!==null,instancingMorph:V&&N.morphTexture!==null,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ae,matcap:te,envMap:ce,envMapMode:ce&&K.mapping,envMapPMREM:ee,envMapMaxLod:ee?Fe.length-1:null,envMapSize:ee?Fe[0].width:null,aoMap:pe,lightMap:Ee,bumpMap:he,normalMap:le,displacementMap:be,emissiveMap:W,normalMapObjectSpace:le&&_.normalMapType===ug,normalMapTangentSpace:le&&_.normalMapType===Sc,packedNormalMap:le&&_.normalMapType===Sc&&pM(_.normalMap.format),metalnessMap:j,roughnessMap:Q,anisotropy:Te,anisotropyMap:Be,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:Ge,diffuseRoughnessMap:Se,dispersion:qe,retroreflection:Oe,iridescence:me,iridescenceMap:fe,iridescenceThicknessMap:Ae,sheen:Ie,sheenColorMap:Pe,sheenRoughnessMap:xe,specularMap:_e,specularColorMap:Ue,specularIntensityMap:U,transmission:De,transmissionMap:ge,thicknessMap:de,gradientMap:Le,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ne,alphaHash:tt,combine:_.combine,mapUv:ae&&d(_.map.channel),aoMapUv:pe&&d(_.aoMap.channel),lightMapUv:Ee&&d(_.lightMap.channel),bumpMapUv:he&&d(_.bumpMap.channel),normalMapUv:le&&d(_.normalMap.channel),displacementMapUv:be&&d(_.displacementMap.channel),emissiveMapUv:W&&d(_.emissiveMap.channel),metalnessMapUv:j&&d(_.metalnessMap.channel),roughnessMapUv:Q&&d(_.roughnessMap.channel),anisotropyMapUv:Be&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&d(_.sheenRoughnessMap.channel),specularMapUv:_e&&d(_.specularMap.channel),specularColorMapUv:Ue&&d(_.specularColorMap.channel),specularIntensityMapUv:U&&d(_.specularIntensityMap.channel),transmissionMapUv:ge&&d(_.transmissionMap.channel),thicknessMapUv:de&&d(_.thicknessMap.channel),alphaMapUv:Re&&d(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(le||Te),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(ae||Re),fog:!!se,useFog:_.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:ae&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===Pt,decodeVideoTextureEmissive:W&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===Pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let S=h[_.type],L;if(S){let P=Vi[S];L=ys.clone(P.uniforms)}else L=_.uniforms;return L}function y(_,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new fM(i,S,_,s),l.push(L),u.set(S,L)),L}function v(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:y,releaseProgram:v,releaseShaderCache:E,programs:l,dispose:M}}function gM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[e]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=p,b.materialVariant=a(h),b.groupOrder=x,b.renderOrder=h.renderOrder,b.z=m,b.group=g),e++,b}function c(h,d,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let y=o(h,d,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function l(h,d,p,x,m,g){let b=o(h,d,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function u(h,d){t.length>1&&t.sort(h||bM),n.length>1&&n.sort(d||jg),s.length>1&&s.sort(d||jg)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function xM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Kg,i.set(n,[a])):s>=r.length?(a=new Kg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _M(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Xe};break;case"SpotLight":t={position:new C,direction:new C,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function vM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yM=0;function MM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function SM(i){let e=new _M,t=vM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new rt,a=new rt;function o(l){let u=0,f=0,h=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,b=0,y=0,v=0,E=0,M=0,_=0,S=0,L=0,P=0;l.sort(MM);for(let G=0,se=l.length;G<se;G++){let A=l[G],X=A.color,k=A.intensity,K=A.distance,re=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===qs?re=A.shadow.map.texture:re=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=X.r*k,f+=X.g*k,h+=X.b*k;else if(A.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(A.sh.coefficients[J],k);P++}else if(A.isSunLight){let J=e.get(A);if(J.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,$=t.get(A);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=re;let ve=Z.getViewportCount();for(let F=0;F<ve;F++)n.sunShadowMatrix[x+F]=Z.getMatrix(F),n.sunShadowCascade[x+F]=Z._cascadeData[F];x+=ve,p++}n.sun[d]=J,d++}else if(A.isDirectionalLight){let J=e.get(A);if(J.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,$=t.get(A);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=A.shadow.matrix,E++}n.directional[m]=J,m++}else if(A.isSpotLight){let J=e.get(A);J.position.setFromMatrixPosition(A.matrixWorld),J.color.copy(X).multiplyScalar(k),J.distance=K,J.coneCos=Math.cos(A.angle),J.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),J.decay=A.decay,n.spot[b]=J;let Z=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,Z.updateMatrices(A),A.castShadow&&L++),n.spotLightMatrix[b]=Z.matrix,A.castShadow){let $=t.get(A);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.spotShadow[b]=$,n.spotShadowMap[b]=re,_++}b++}else if(A.isRectAreaLight){let J=e.get(A);J.color.copy(X).multiplyScalar(k),J.halfWidth.set(A.width*.5,0,0),J.halfHeight.set(0,A.height*.5,0),n.rectArea[y]=J,y++}else if(A.isPointLight){let J=e.get(A);if(J.color.copy(A.color).multiplyScalar(A.intensity),J.distance=A.distance,J.decay=A.decay,A.castShadow){let Z=A.shadow,$=t.get(A);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=re,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=J,g++}else if(A.isHemisphereLight){let J=e.get(A);J.skyColor.copy(A.color).multiplyScalar(k),J.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[v]=J,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==b||N.rectAreaLength!==y||N.hemiLength!==v||N.numSunShadows!==p||N.numDirectionalShadows!==E||N.numPointShadows!==M||N.numSpotShadows!==_||N.numSpotMaps!==S||N.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=y,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=b,N.rectAreaLength=y,N.hemiLength=v,N.numSunShadows=p,N.numDirectionalShadows=E,N.numPointShadows=M,N.numSpotShadows=_,N.numSpotMaps=S,N.numLightProbes=P,n.version=yM++)}function c(l,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let b=0,y=l.length;b<y;b++){let v=l[b];if(v.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Yg(i){let e=new SM(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function EM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yg(i),e.set(s,[o])):r>=a.length?(o=new Yg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wM=`uniform sampler2D shadow_pass;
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
}`,AM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],RM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Jg=new rt,Ec=new C,cd=new C;function CM(i,e,t){let n=new Bs,s=new ye,r=new ye,a=new Ut,o=new Zl,c=new $l,l={},u=t.maxTextureSize,f={[ri]:an,[an]:ri,[Kt]:Kt},h=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:TM,fragmentShader:wM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new pt;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let g=this.type;this.render=function(M,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Bm&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(xs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let se=g!==this.type;se&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(X=>X.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,X=M.length;A<X;A++){let k=M[A],K=k.shadow;if(K===void 0){it("WebGLShadowMap:",k,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let re=K.getFrameExtents();s.multiply(re),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,K.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=J,K.map===null||se===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ra){if(k.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new tn(s.x,s.y,{format:qs,type:pn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),K.map.texture.name=k.name+".shadowMap",K.map.depthTexture=new os(s.x,s.y,ai),K.map.depthTexture.name=k.name+".shadowMapDepth",K.map.depthTexture.format=ss,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=en,K.map.depthTexture.magFilter=en}else k.isPointLight?(K.map=new wc(s.x),K.map.depthTexture=new zo(s.x,Pi)):(K.map=new tn(s.x,s.y),K.map.depthTexture=new os(s.x,s.y,Pi)),K.map.depthTexture.name=k.name+".shadowMap",K.map.depthTexture.format=ss,this.type===yr?(K.map.depthTexture.compareFunction=J?Kf:jf,K.map.depthTexture.minFilter=hn,K.map.depthTexture.magFilter=hn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=en,K.map.depthTexture.magFilter=en);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let Z=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();k.isPointLight!==!0&&K.updateMatrices(k,S);let $=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:S.layers;for(let ve=0;ve<Z;ve++){let F=K.getCamera(ve);if(k.isPointLight){let D=K.camera,O=K.matrix,B=k.distance||D.far;B!==D.far&&(D.far=B,D.updateProjectionMatrix()),Ec.setFromMatrixPosition(k.matrixWorld),D.position.copy(Ec),cd.copy(D.position),cd.add(AM[ve]),D.up.copy(RM[ve]),D.lookAt(cd),D.updateMatrixWorld(),O.makeTranslation(-Ec.x,-Ec.y,-Ec.z),Jg.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Jg,D.coordinateSystem,D.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(K.map),i.clear());let D=K.getViewport(ve);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),G.viewport(a)}n=K.getFrustum(ve),v(_,S,F,k,$,this.type)}K.isPointLightShadow!==!0&&this.type===Ra&&b(K,S),K.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,P,N)};function b(M,_){let S=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new tn(s.x,s.y,{format:qs,type:pn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,S,h,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,S,d,x,null)}function y(M,_,S,L){let P=null,N=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)P=N;else if(P=S.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=P.uuid,se=_.uuid,A=l[G];A===void 0&&(A={},l[G]=A);let X=A[se];X===void 0&&(X=P.clone(),A[se]=X,_.addEventListener("dispose",E)),P=X}if(P.visible=_.visible,P.wireframe=_.wireframe,L===Ra?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let G=i.properties.get(P);G.light=S}return P}function v(M,_,S,L,P,N){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Ra)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let A=e.update(M),X=M.material;if(Array.isArray(X)){let k=A.groups;for(let K=0,re=k.length;K<re;K++){let J=k[K],Z=X[J.materialIndex];if(Z&&Z.visible){let $=y(M,Z,L,N);M.onBeforeShadow(i,M,_,S,A,$,J),i.renderBufferDirect(S,null,A,$,M,J),M.onAfterShadow(i,M,_,S,A,$,J)}}}else if(X.visible){let k=y(M,X,L,N);M.onBeforeShadow(i,M,_,S,A,k,null),i.renderBufferDirect(S,null,A,k,M,null),M.onAfterShadow(i,M,_,S,A,k,null)}}let se=M.children;for(let A=0,X=se.length;A<X;A++)v(se[A],_,S,L,P,N)}function E(M){M.target.removeEventListener("dispose",E);for(let S in l){let L=l[S],P=M.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function PM(i,e){function t(){let U=!1,ge=new Ut,de=null,Le=new Ut(0,0,0,0);return{setMask:function(Re){de!==Re&&!U&&(i.colorMask(Re,Re,Re,Re),de=Re)},setLocked:function(Re){U=Re},setClear:function(Re,Ne,tt,je,Me){Me===!0&&(Re*=je,Ne*=je,tt*=je),ge.set(Re,Ne,tt,je),Le.equals(ge)===!1&&(i.clearColor(Re,Ne,tt,je),Le.copy(ge))},reset:function(){U=!1,de=null,Le.set(-1,0,0,0)}}}function n(){let U=!1,ge=!1,de=null,Le=null,Re=null;return{setReversed:function(Ne){if(ge!==Ne){let tt=e.get("EXT_clip_control");Ne?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ge=Ne;let je=Re;Re=null,this.setClear(je)}},getReversed:function(){return ge},setTest:function(Ne){Ne?q(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(Ne){de!==Ne&&!U&&(i.depthMask(Ne),de=Ne)},setFunc:function(Ne){if(ge&&(Ne=yg[Ne]),Le!==Ne){switch(Ne){case Ll:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case oa:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case Ul:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=Ne}},setLocked:function(Ne){U=Ne},setClear:function(Ne){Re!==Ne&&(Re=Ne,ge&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){U=!1,de=null,Le=null,Re=null,ge=!1}}}function s(){let U=!1,ge=null,de=null,Le=null,Re=null,Ne=null,tt=null,je=null,Me=null;return{setTest:function(Fe){U||(Fe?q(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(Fe){ge!==Fe&&!U&&(i.stencilMask(Fe),ge=Fe)},setFunc:function(Fe,Je,Ce){(de!==Fe||Le!==Je||Re!==Ce)&&(i.stencilFunc(Fe,Je,Ce),de=Fe,Le=Je,Re=Ce)},setOp:function(Fe,Je,Ce){(Ne!==Fe||tt!==Je||je!==Ce)&&(i.stencilOp(Fe,Je,Ce),Ne=Fe,tt=Je,je=Ce)},setLocked:function(Fe){U=Fe},setClear:function(Fe){Me!==Fe&&(i.clearStencil(Fe),Me=Fe)},reset:function(){U=!1,ge=null,de=null,Le=null,Re=null,Ne=null,tt=null,je=null,Me=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,y=null,v=null,E=null,M=null,_=null,S=new Xe(0,0,0),L=0,P=!1,N=null,G=null,se=null,A=null,X=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,re=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=re>=1):J.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=re>=2);let Z=null,$={},ve=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),D=new Ut().fromArray(ve),O=new Ut().fromArray(F);function B(U,ge,de,Le){let Re=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(U,Ne),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<de;tt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(ge+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Ne}let z={};z[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(oa),he(!1),le(Nf),q(i.CULL_FACE),pe(xs);function q(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function V(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ie(U,ge){return h[U]!==ge?(i.bindFramebuffer(U,ge),h[U]=ge,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ge),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ae(U,ge){let de=p,Le=!1;if(U){de=d.get(ge),de===void 0&&(de=[],d.set(ge,de));let Re=U.textures;if(de.length!==Re.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,tt=Re.length;Ne<tt;Ne++)de[Ne]=i.COLOR_ATTACHMENT0+Ne;de.length=Re.length,Le=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Le=!0);Le&&i.drawBuffers(de)}function te(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let ce={[Mr]:i.FUNC_ADD,[km]:i.FUNC_SUBTRACT,[zm]:i.FUNC_REVERSE_SUBTRACT};ce[Gm]=i.MIN,ce[Vm]=i.MAX;let ee={[Wm]:i.ZERO,[qm]:i.ONE,[Xm]:i.SRC_COLOR,[Of]:i.SRC_ALPHA,[$m]:i.SRC_ALPHA_SATURATE,[Jm]:i.DST_COLOR,[Km]:i.DST_ALPHA,[jm]:i.ONE_MINUS_SRC_COLOR,[Bf]:i.ONE_MINUS_SRC_ALPHA,[Zm]:i.ONE_MINUS_DST_COLOR,[Ym]:i.ONE_MINUS_DST_ALPHA,[Qm]:i.CONSTANT_COLOR,[eg]:i.ONE_MINUS_CONSTANT_COLOR,[tg]:i.CONSTANT_ALPHA,[ng]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(U,ge,de,Le,Re,Ne,tt,je,Me,Fe){if(U===xs){m===!0&&(V(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),U!==Hm){if(U!==g||Fe!==P){if((b!==Mr||E!==Mr)&&(i.blendEquation(i.FUNC_ADD),b=Mr,E=Mr),Fe)switch(U){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",U);break}else switch(U){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ff:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uf:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",U);break}y=null,v=null,M=null,_=null,S.set(0,0,0),L=0,g=U,P=Fe}return}Re=Re||ge,Ne=Ne||de,tt=tt||Le,(ge!==b||Re!==E)&&(i.blendEquationSeparate(ce[ge],ce[Re]),b=ge,E=Re),(de!==y||Le!==v||Ne!==M||tt!==_)&&(i.blendFuncSeparate(ee[de],ee[Le],ee[Ne],ee[tt]),y=de,v=Le,M=Ne,_=tt),(je.equals(S)===!1||Me!==L)&&(i.blendColor(je.r,je.g,je.b,Me),S.copy(je),L=Me),g=U,P=!1}function Ee(U,ge){U.side===Kt?V(i.CULL_FACE):q(i.CULL_FACE);let de=U.side===an;ge&&(de=!de),he(de),U.blending===Ws&&U.transparent===!1?pe(xs):pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Le=U.stencilWrite;o.setTest(Le),Le&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),W(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function le(U){U!==Um?(q(i.CULL_FACE),U!==G&&(U===Nf?i.cullFace(i.BACK):U===Om?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),G=U}function be(U){U!==se&&(K&&i.lineWidth(U),se=U)}function W(U,ge,de){U?(q(i.POLYGON_OFFSET_FILL),(A!==ge||X!==de)&&(A=ge,X=de,a.getReversed()&&(ge=-ge,de=-de),i.polygonOffset(ge,de))):V(i.POLYGON_OFFSET_FILL)}function j(U){U?q(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function Q(U){U===void 0&&(U=i.TEXTURE0+k-1),Z!==U&&(i.activeTexture(U),Z=U)}function Te(U,ge,de){de===void 0&&(Z===null?de=i.TEXTURE0+k-1:de=Z);let Le=$[de];Le===void 0&&(Le={type:void 0,texture:void 0},$[de]=Le),(Le.type!==U||Le.texture!==ge)&&(Z!==de&&(i.activeTexture(de),Z=de),i.bindTexture(U,ge||z[U]),Le.type=U,Le.texture=ge)}function I(){let U=$[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function qe(){try{i.compressedTexImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function Oe(){try{i.texSubImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function me(){try{i.texSubImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function Be(){try{i.texStorage2D(...arguments)}catch(U){at("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){at("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function Y(){try{i.texImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function Se(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function fe(U,ge){f[U]!==ge&&(i.pixelStorei(U,ge),f[U]=ge)}function Ae(U){D.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),D.copy(U))}function Pe(U){O.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),O.copy(U))}function xe(U,ge){let de=l.get(ge);de===void 0&&(de=new WeakMap,l.set(ge,de));let Le=de.get(U);Le===void 0&&(Le=i.getUniformBlockIndex(ge,U.name),i.uniformBlockBinding(ge,Le,Le),de.set(U,Le))}function _e(U,ge,de){let Re=l.get(ge).get(U);c[Re]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,de),c[Re]=de)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,$={},h={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,y=null,v=null,E=null,M=null,_=null,S=new Xe(0,0,0),L=0,P=!1,N=null,G=null,se=null,A=null,X=null,D.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:V,bindFramebuffer:ie,drawBuffers:ae,useProgram:te,setBlending:pe,setMaterial:Ee,setFlipSided:he,setCullFace:le,setLineWidth:be,setPolygonOffset:W,setScissorTest:j,activeTexture:Q,bindTexture:Te,unbindTexture:I,compressedTexImage2D:Ge,compressedTexImage3D:qe,texImage2D:T,texImage3D:Y,pixelStorei:fe,getParameter:Se,updateUBOMapping:xe,uniformBlockBinding:_e,texStorage2D:Be,texStorage3D:R,texSubImage2D:Oe,texSubImage3D:me,compressedTexSubImage2D:Ie,compressedTexSubImage3D:De,scissor:Ae,viewport:Pe,reset:Ue}}function IM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):ha("canvas")}function b(R,T,Y){let Se=1,fe=Be(R);if((fe.width>Y||fe.height>Y)&&(Se=Y/Math.max(fe.width,fe.height)),Se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ae=Math.floor(Se*fe.width),Pe=Math.floor(Se*fe.height);h===void 0&&(h=g(Ae,Pe));let xe=T?g(Ae,Pe):h;return xe.width=Ae,xe.height=Pe,xe.getContext("2d").drawImage(R,0,0,Ae,Pe),it("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ae+"x"+Pe+")."),xe}else return"data"in R&&it("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),R;return R}function y(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,T,Y,Se,fe,Ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Pe;Se&&(Pe=e.get("EXT_texture_norm16"),Pe||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=T;if(T===i.RED&&(Y===i.FLOAT&&(xe=i.R32F),Y===i.HALF_FLOAT&&(xe=i.R16F),Y===i.UNSIGNED_BYTE&&(xe=i.R8),Y===i.UNSIGNED_SHORT&&Pe&&(xe=Pe.R16_EXT),Y===i.SHORT&&Pe&&(xe=Pe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(xe=i.R8UI),Y===i.UNSIGNED_SHORT&&(xe=i.R16UI),Y===i.UNSIGNED_INT&&(xe=i.R32UI),Y===i.BYTE&&(xe=i.R8I),Y===i.SHORT&&(xe=i.R16I),Y===i.INT&&(xe=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(xe=i.RG32F),Y===i.HALF_FLOAT&&(xe=i.RG16F),Y===i.UNSIGNED_BYTE&&(xe=i.RG8),Y===i.UNSIGNED_SHORT&&Pe&&(xe=Pe.RG16_EXT),Y===i.SHORT&&Pe&&(xe=Pe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(xe=i.RG8UI),Y===i.UNSIGNED_SHORT&&(xe=i.RG16UI),Y===i.UNSIGNED_INT&&(xe=i.RG32UI),Y===i.BYTE&&(xe=i.RG8I),Y===i.SHORT&&(xe=i.RG16I),Y===i.INT&&(xe=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),Y===i.UNSIGNED_INT&&(xe=i.RGB32UI),Y===i.BYTE&&(xe=i.RGB8I),Y===i.SHORT&&(xe=i.RGB16I),Y===i.INT&&(xe=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),Y===i.UNSIGNED_INT&&(xe=i.RGBA32UI),Y===i.BYTE&&(xe=i.RGBA8I),Y===i.SHORT&&(xe=i.RGBA16I),Y===i.INT&&(xe=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&Pe&&(xe=Pe.RGB16_EXT),Y===i.SHORT&&Pe&&(xe=Pe.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),T===i.RGBA){let _e=Ae?Po:mt.getTransfer(fe);Y===i.FLOAT&&(xe=i.RGBA32F),Y===i.HALF_FLOAT&&(xe=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(xe=_e===Pt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Pe&&(xe=Pe.RGBA16_EXT),Y===i.SHORT&&Pe&&(xe=Pe.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function _(R,T){let Y;return R?T===null||T===Pi||T===wr?Y=i.DEPTH24_STENCIL8:T===ai?Y=i.DEPTH32F_STENCIL8:T===Ia&&(Y=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Pi||T===wr?Y=i.DEPTH_COMPONENT24:T===ai?Y=i.DEPTH_COMPONENT32F:T===Ia&&(Y=i.DEPTH_COMPONENT16),Y}function S(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),x.register(R,T,T)}function P(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(R){se(R.target)}function G(R){A(R.target)}function se(R){R.removeEventListener("dispose",N),P(R),k(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function A(R){R.removeEventListener("dispose",G),P(R),re(R)}function X(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?A(T):se(T))}p.clear(),f.clear()}function k(R){let T=n.get(R);if(T.__webglInit===void 0)return;let Y=R.source,Se=d.get(Y);if(Se){let fe=Se[T.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&K(R),Object.keys(Se).length===0&&d.delete(Y)}n.remove(R)}function K(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let Y=R.source,Se=d.get(Y);delete Se[T.__cacheKey],a.memory.textures--}function re(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=R.depthTexture;if(Y&&Y.renderTarget===R&&se(Y),R.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(T.__webglFramebuffer[fe]))for(let Ae=0;Ae<T.__webglFramebuffer[fe].length;Ae++)i.deleteFramebuffer(T.__webglFramebuffer[fe][Ae]);else i.deleteFramebuffer(T.__webglFramebuffer[fe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[fe])}else{if(Array.isArray(T.__webglFramebuffer))for(let fe=0;fe<T.__webglFramebuffer.length;fe++)i.deleteFramebuffer(T.__webglFramebuffer[fe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let fe=0;fe<T.__webglColorRenderbuffer.length;fe++)T.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[fe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Se=R.textures;for(let fe=0,Ae=Se.length;fe<Ae;fe++){let Pe=n.get(Se[fe]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(Se[fe])}n.remove(R)}let J=0;function Z(){J=0}function $(){return J}function ve(R){J=R}function F(){let R=J;return R>=s.maxTextures&&it("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function D(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function O(R,T){let Y=n.get(R);if(R.isVideoTexture&&Ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let Se=R.image;if(Se===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(Y,R,T);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function B(R,T){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){Ee(Y,R,T);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function z(R,T){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){Ee(Y,R,T);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function q(R,T){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){he(Y,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let V={[Ai]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},ie={[en]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},ae={[dg]:i.NEVER,[Yf]:i.ALWAYS,[pg]:i.LESS,[jf]:i.LEQUAL,[mg]:i.EQUAL,[Kf]:i.GEQUAL,[gg]:i.GREATER,[bg]:i.NOTEQUAL};function te(R,T){if(T.type===ai&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===hn||T.magFilter===Pa||T.magFilter===Tr||T.magFilter===gi||T.minFilter===hn||T.minFilter===Pa||T.minFilter===Tr||T.minFilter===gi)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,V[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,V[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,V[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ie[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==Tr&&T.minFilter!==gi||T.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(R,T){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),L(T));let Se=T.source,fe=d.get(Se);fe===void 0&&(fe={},d.set(Se,fe));let Ae=D(T);if(Ae!==R.__cacheKey){fe[Ae]===void 0&&(fe[Ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),fe[Ae].usedTimes++;let Pe=fe[R.__cacheKey];Pe!==void 0&&(fe[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&K(T)),R.__cacheKey=Ae,R.__webglTexture=fe[Ae].texture}return Y}function ee(R,T,Y){return Math.floor(Math.floor(R/Y)/T)}function pe(R,T,Y,Se){let Ae=R.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,Se,T.data);else{Ae.sort((U,ge)=>U.start-ge.start);let Pe=0;for(let U=1;U<Ae.length;U++){let ge=Ae[Pe],de=Ae[U],Le=ge.start+ge.count,Re=ee(de.start,T.width,4),Ne=ee(ge.start,T.width,4);de.start<=Le+1&&Re===Ne&&ee(de.start+de.count-1,T.width,4)===Re?ge.count=Math.max(ge.count,de.start+de.count-ge.start):(++Pe,Ae[Pe]=de)}Ae.length=Pe+1;let xe=t.getParameter(i.UNPACK_ROW_LENGTH),_e=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,ge=Ae.length;U<ge;U++){let de=Ae[U],Le=Math.floor(de.start/4),Re=Math.ceil(de.count/4),Ne=Le%T.width,tt=Math.floor(Le/T.width),je=Re,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(i.TEXTURE_2D,0,Ne,tt,je,Me,Y,Se,T.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function Ee(R,T,Y){let Se=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Se=i.TEXTURE_3D);let fe=ce(R,T),Ae=T.source;t.bindTexture(Se,R.__webglTexture,i.TEXTURE0+Y);let Pe=n.get(Ae);if(Ae.version!==Pe.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Me=mt.getPrimaries(mt.workingColorSpace),Fe=T.colorSpace===vs?null:mt.getPrimaries(T.colorSpace),Je=T.colorSpace===vs||Me===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let _e=b(T.image,!1,s.maxTextureSize);_e=De(T,_e);let Ue=r.convert(T.format,T.colorSpace),U=r.convert(T.type),ge=M(T.internalFormat,Ue,U,T.normalized,T.colorSpace,T.isVideoTexture);te(Se,T);let de,Le=T.mipmaps,Re=T.isVideoTexture!==!0,Ne=Pe.__version===void 0||fe===!0,tt=Ae.dataReady,je=S(T,_e);if(T.isDepthTexture)ge=_(T.format===_s,T.type),Ne&&(Re?t.texStorage2D(i.TEXTURE_2D,1,ge,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ge,_e.width,_e.height,0,Ue,U,null));else if(T.isDataTexture)if(Le.length>0){Re&&Ne&&t.texStorage2D(i.TEXTURE_2D,je,ge,Le[0].width,Le[0].height);for(let Me=0,Fe=Le.length;Me<Fe;Me++)de=Le[Me],Re?tt&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,de.width,de.height,Ue,U,de.data):t.texImage2D(i.TEXTURE_2D,Me,ge,de.width,de.height,0,Ue,U,de.data);T.generateMipmaps=!1}else Re?(Ne&&t.texStorage2D(i.TEXTURE_2D,je,ge,_e.width,_e.height),tt&&pe(T,_e,Ue,U)):t.texImage2D(i.TEXTURE_2D,0,ge,_e.width,_e.height,0,Ue,U,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ge,Le[0].width,Le[0].height,_e.depth);for(let Me=0,Fe=Le.length;Me<Fe;Me++)if(de=Le[Me],T.format!==bi)if(Ue!==null)if(Re){if(tt)if(T.layerUpdates.size>0){let Je=ad(de.width,de.height,T.format,T.type);for(let Ce of T.layerUpdates){let xt=de.data.subarray(Ce*Je/de.data.BYTES_PER_ELEMENT,(Ce+1)*Je/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ce,de.width,de.height,1,Ue,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,de.width,de.height,_e.depth,Ue,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ge,de.width,de.height,_e.depth,0,de.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?tt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,de.width,de.height,_e.depth,Ue,U,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ge,de.width,de.height,_e.depth,0,Ue,U,de.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Re&&Ne&&t.texStorage2D(i.TEXTURE_2D,je,ge,Le[0].width,Le[0].height);for(let Me=0,Fe=Le.length;Me<Fe;Me++)de=Le[Me],T.format!==bi?Ue!==null?Re?tt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,de.width,de.height,Ue,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ge,de.width,de.height,0,de.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?tt&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,de.width,de.height,Ue,U,de.data):t.texImage2D(i.TEXTURE_2D,Me,ge,de.width,de.height,0,Ue,U,de.data)}else if(T.isDataArrayTexture)if(Re){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ge,_e.width,_e.height,_e.depth),tt)if(T.layerUpdates.size>0){let Me=ad(_e.width,_e.height,T.format,T.type);for(let Fe of T.layerUpdates){let Je=_e.data.subarray(Fe*Me/_e.data.BYTES_PER_ELEMENT,(Fe+1)*Me/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,_e.width,_e.height,1,Ue,U,Je)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ue,U,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,_e.width,_e.height,_e.depth,0,Ue,U,_e.data);else if(T.isData3DTexture)Re?(Ne&&t.texStorage3D(i.TEXTURE_3D,je,ge,_e.width,_e.height,_e.depth),tt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ue,U,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ge,_e.width,_e.height,_e.depth,0,Ue,U,_e.data);else if(T.isFramebufferTexture){if(Ne)if(Re)t.texStorage2D(i.TEXTURE_2D,je,ge,_e.width,_e.height);else{let Me=_e.width,Fe=_e.height;for(let Je=0;Je<je;Je++)t.texImage2D(i.TEXTURE_2D,Je,ge,Me,Fe,0,Ue,U,null),Me>>=1,Fe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),_e.parentNode!==Me){Me.appendChild(_e),f.add(T),Me.onpaint=Fe=>{let Je=Fe.changedElements;for(let Ce of f)Je.includes(Ce.image)&&(Ce.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,_e);else{let Je=i.RGBA,Ce=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Ce,xt,_e)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Re&&Ne){let Me=Be(Le[0]);t.texStorage2D(i.TEXTURE_2D,je,ge,Me.width,Me.height)}for(let Me=0,Fe=Le.length;Me<Fe;Me++)de=Le[Me],Re?tt&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ue,U,de):t.texImage2D(i.TEXTURE_2D,Me,ge,Ue,U,de);T.generateMipmaps=!1}else if(Re){if(Ne){let Me=Be(_e);t.texStorage2D(i.TEXTURE_2D,je,ge,Me.width,Me.height)}tt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,U,_e)}else t.texImage2D(i.TEXTURE_2D,0,ge,Ue,U,_e);y(T)&&T.mipmapsAutoUpdate===!0&&v(Se),Pe.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function he(R,T,Y){if(T.image.length!==6)return;let Se=ce(R,T),fe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let Ae=n.get(fe);if(fe.version!==Ae.__version||Se===!0){t.activeTexture(i.TEXTURE0+Y);let Pe=mt.getPrimaries(mt.workingColorSpace),xe=T.colorSpace===vs?null:mt.getPrimaries(T.colorSpace),_e=T.colorSpace===vs||Pe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let Ce=0;Ce<6;Ce++)!Ue&&!U?ge[Ce]=b(T.image[Ce],!0,s.maxCubemapSize):ge[Ce]=U?T.image[Ce].image:T.image[Ce],ge[Ce]=De(T,ge[Ce]);let de=ge[0],Le=r.convert(T.format,T.colorSpace),Re=r.convert(T.type),Ne=M(T.internalFormat,Le,Re,T.normalized,T.colorSpace),tt=T.isVideoTexture!==!0,je=Ae.__version===void 0||Se===!0,Me=fe.dataReady,Fe=S(T,de);te(i.TEXTURE_CUBE_MAP,T);let Je;if(T.isDepthTexture){if(Ne=_(T.format===_s,T.type),je)if(tt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,de.width,de.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ne,de.width,de.height,0,Le,Re,null)}else if(Ue){tt&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ne,de.width,de.height);for(let Ce=0;Ce<6;Ce++){Je=ge[Ce].mipmaps;for(let xt=0;xt<Je.length;xt++){let Vt=Je[xt];T.format!==bi?Le!==null?tt?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,xt,0,0,Vt.width,Vt.height,Le,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,xt,Ne,Vt.width,Vt.height,0,Vt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,xt,0,0,Vt.width,Vt.height,Le,Re,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,xt,Ne,Vt.width,Vt.height,0,Le,Re,Vt.data)}}}else{if(Je=T.mipmaps,tt&&je){Je.length>0&&Fe++;let Ce=Be(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ne,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(U){tt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ge[Ce].width,ge[Ce].height,Le,Re,ge[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ne,ge[Ce].width,ge[Ce].height,0,Le,Re,ge[Ce].data);for(let xt=0;xt<Je.length;xt++){let ui=Je[xt].image[Ce].image;tt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,xt+1,0,0,ui.width,ui.height,Le,Re,ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,xt+1,Ne,ui.width,ui.height,0,Le,Re,ui.data)}}else{tt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Le,Re,ge[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ne,Le,Re,ge[Ce]);for(let xt=0;xt<Je.length;xt++){let Vt=Je[xt];tt?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,xt+1,0,0,Le,Re,Vt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,xt+1,Ne,Le,Re,Vt.image[Ce])}}}y(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Ae.__version=fe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function le(R,T,Y,Se,fe,Ae){let Pe=r.convert(Y.format,Y.colorSpace),xe=r.convert(Y.type),_e=M(Y.internalFormat,Pe,xe,Y.normalized,Y.colorSpace),Ue=n.get(T),U=n.get(Y);if(U.__renderTarget=T,!Ue.__hasExternalTextures){let ge=Math.max(1,T.width>>Ae),de=Math.max(1,T.height>>Ae);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ae,_e,ge,de,T.depth,0,Pe,xe,null):t.texImage2D(fe,Ae,_e,ge,de,0,Pe,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,fe,U.__webglTexture,0,Oe(T)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,fe,U.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(R,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let Se=T.depthTexture,fe=Se&&Se.isDepthTexture?Se.type:null,Ae=_(T.stencilBuffer,fe),Pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),Ae,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),Ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let Se=T.textures;for(let fe=0;fe<Se.length;fe++){let Ae=Se[fe],Pe=r.convert(Ae.format,Ae.colorSpace),xe=r.convert(Ae.type),_e=M(Ae.internalFormat,Pe,xe,Ae.normalized,Ae.colorSpace);me(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),_e,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),_e,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_e,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(R,T,Y){let Se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(T.depthTexture);fe.__renderTarget=T;let Ae=Se?T.depthTexture.image[0]:T.depthTexture.image;(!fe.__webglTexture||Ae.width!==T.width||Ae.height!==T.height)&&(Ae.width=T.width,Ae.height=T.height,T.depthTexture.needsUpdate=!0),Se?q(T.depthTexture,0):O(T.depthTexture,0);let Pe=fe.__webglTexture,xe=Oe(T),_e=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ue=T.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ss)me(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,_e,Pe,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,_e,Pe,0);else if(T.depthTexture.format===_s)me(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,_e,Pe,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,_e,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(R){let T=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Se=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Se){let fe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Se.removeEventListener("dispose",fe)};Se.addEventListener("dispose",fe),T.__depthDisposeCallback=fe}T.__boundDepthTexture=Se}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let Se=0;Se<6;Se++)W(T.__webglFramebuffer[Se],R,Se);else R.texture.mipmaps.length>0?W(T.__webglFramebuffer[0],R,0):W(T.__webglFramebuffer,R,0);else if(Y){T.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Se]),T.__webglDepthbuffer[Se]===void 0)T.__webglDepthbuffer[Se]=i.createRenderbuffer(),be(T.__webglDepthbuffer[Se],R,!1);else{let fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),be(T.__webglDepthbuffer,R,!1);else{let fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(R,T,Y){let Se=n.get(R);T!==void 0&&le(Se.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&j(R)}function Te(R){let T=R.texture,Y=n.get(R),Se=n.get(T);R.addEventListener("dispose",G),L(R);let fe=R.textures,Ae=R.isWebGLCubeRenderTarget===!0,Pe=fe.length>1;if(Pe||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=T.version,a.memory.textures++),Ae){Y.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(T.mipmaps.length>0){Y.__webglFramebuffer[xe]=[];for(let _e=0;_e<T.mipmaps.length;_e++)Y.__webglFramebuffer[xe][_e]=i.createFramebuffer()}else Y.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xe=0;xe<T.mipmaps.length;xe++)Y.__webglFramebuffer[xe]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let xe=0,_e=fe.length;xe<_e;xe++){let Ue=n.get(fe[xe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xe=0;xe<fe.length;xe++){let _e=fe[xe];Y.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[xe]);let Ue=r.convert(_e.format,_e.colorSpace),U=r.convert(_e.type),ge=M(_e.internalFormat,Ue,U,_e.normalized,_e.colorSpace,R.isXRRenderTarget===!0),de=Oe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ge,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Y.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),be(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),te(i.TEXTURE_CUBE_MAP,T);for(let xe=0;xe<6;xe++)if(T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)le(Y.__webglFramebuffer[xe][_e],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e);else le(Y.__webglFramebuffer[xe],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);y(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let xe=0,_e=fe.length;xe<_e;xe++){let Ue=fe[xe],U=n.get(Ue),ge=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,U.__webglTexture),te(ge,Ue),le(Y.__webglFramebuffer,R,Ue,i.COLOR_ATTACHMENT0+xe,ge,0),y(Ue)&&v(ge)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Se.__webglTexture),te(xe,T),T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)le(Y.__webglFramebuffer[_e],R,T,i.COLOR_ATTACHMENT0,xe,_e);else le(Y.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,xe,0);y(T)?v(xe):T.mipmaps.length>0&&i.texParameteri(xe,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&j(R)}function I(R){let T=R.textures;for(let Y=0,Se=T.length;Y<Se;Y++){let fe=T[Y];if(y(fe)&&fe.mipmapsAutoUpdate===!0){let Ae=E(R),Pe=n.get(fe).__webglTexture;t.bindTexture(Ae,Pe),v(Ae),t.unbindTexture()}}}let Ge=[];function qe(R){if(R.samples>0){if(me(R)===!1){let T=R.textures,Y=R.width,Se=R.height,fe=i.COLOR_BUFFER_BIT,Ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),xe=T.length>1;if(xe)for(let Ue=0;Ue<T.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);let U=n.get(T[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,Y,Se,0,0,Y,Se,fe,i.NEAREST),c===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ge.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ue=0;Ue<T.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);let U=n.get(T[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Oe(R){return Math.min(s.maxSamples,R.samples)}function me(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(R){let T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function De(R,T){let Y=R.colorSpace,Se=R.format,fe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Vn&&Y!==vs&&(mt.getTransfer(Y)===Pt?(Se!==bi||fe!==Zn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Y)),T}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=ve,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=q,this.rebindTextures=Q,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=le,this.useMultisampledRTT=me,this.dispose=X}function LM(i,e){function t(n,s=vs){let r,a=mt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kf)return i.BYTE;if(n===zf)return i.SHORT;if(n===Ia)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Wf)return i.ALPHA;if(n===qf)return i.RGB;if(n===bi)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===bh)return i.RG_INTEGER;if(n===xh)return i.RGBA_INTEGER;if(n===gc||n===bc||n===xc||n===_c)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_c)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===vh||n===yh||n===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===Eh||n===Th||n===wh||n===Ah||n===vc||n===Rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===Eh)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Th)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wh)return r.COMPRESSED_R11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vc)return r.COMPRESSED_RG11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Fh||n===Uh||n===Oh||n===Bh||n===Hh||n===kh||n===zh||n===Gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ch)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vh||n===Wh||n===qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vh)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===jh||n===yc||n===Kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var DM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NM=`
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

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:DM,fragmentShader:NM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends Ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new md,g={},b=t.getContextAttributes(),y=null,v=null,E=[],M=[],_=new ye,S=null,L=null,P=new ln;P.viewport=new Ut;let N=new ln;N.viewport=new Ut;let G=[P,N],se=new rh,A=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let O=E[D];return O===void 0&&(O=new pa,E[D]=O),O.getTargetRaySpace()},this.getControllerGrip=function(D){let O=E[D];return O===void 0&&(O=new pa,E[D]=O),O.getGripSpace()},this.getHand=function(D){let O=E[D];return O===void 0&&(O=new pa,E[D]=O),O.getHandSpace()};function k(D){let O=M.indexOf(D.inputSource);if(O===-1)return;let B=E[O];B!==void 0&&(B.update(D.inputSource,D.frame,l||a),B.dispatchEvent({type:D.type,data:D.inputSource}))}function K(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",re);for(let D=0;D<E.length;D++){let O=M[D];O!==null&&(M[D]=null,E[D].disconnect(O))}A=null,X=null,m.reset();for(let D in g)delete g[D];if(e.setRenderTarget(y),d=null,h=null,f=null,s=null,v=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),L!==null){let D=L.camera;D.fov=L.fov,D.zoom=L.zoom,D.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",K),s.addEventListener("inputsourceschange",re),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,z=null,q=null;b.depth&&(q=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=b.stencil?_s:ss,z=b.stencil?wr:Pi);let V={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(V),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new tn(h.textureWidth,h.textureHeight,{format:bi,type:Zn,depthTexture:new os(h.textureWidth,h.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let B={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new tn(d.framebufferWidth,d.framebufferHeight,{format:bi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(D){for(let O=0;O<D.removed.length;O++){let B=D.removed[O],z=M.indexOf(B);z>=0&&(M[z]=null,E[z].disconnect(B))}for(let O=0;O<D.added.length;O++){let B=D.added[O],z=M.indexOf(B);if(z===-1){for(let V=0;V<E.length;V++)if(V>=M.length){M.push(B),z=V;break}else if(M[V]===null){M[V]=B,z=V;break}if(z===-1)break}let q=E[z];q&&q.connect(B)}}function J(D,O){O===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(O.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let O=D.near,B=D.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(B=m.depthFar)),se.near=N.near=P.near=O,se.far=N.far=P.far=B,(A!==se.near||X!==se.far)&&(s.updateRenderState({depthNear:se.near,depthFar:se.far}),A=se.near,X=se.far),se.layers.mask=D.layers.mask|6,P.layers.mask=se.layers.mask&-5,N.layers.mask=se.layers.mask&-3;let z=D.parent,q=se.cameras;J(se,z);for(let V=0;V<q.length;V++)J(q[V],z);se.projectionMatrix.copy(P.projectionMatrix),se.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&D.isPerspectiveCamera&&(L={camera:D,fov:D.fov,zoom:D.zoom}),Z(D,se,z)};function Z(D,O,B){B===null?D.matrix.copy(O.matrixWorld):(D.matrix.copy(B.matrixWorld),D.matrix.invert(),D.matrix.multiply(O.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(O.projectionMatrix),D.projectionMatrixInverse.copy(O.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=fr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(D){c=D,h!==null&&(h.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(se)},this.getCameraTexture=function(D){return g[D]};let $=null;function ve(D,O){if(u=O.getViewerPose(l||a),p=O,u!==null){let B=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let z=!1;B.length!==se.cameras.length&&(se.cameras.length=0,z=!0);for(let ae=0;ae<B.length;ae++){let te=B[ae],ce=null;if(d!==null)ce=d.getViewport(te);else{let pe=f.getViewSubImage(h,te);ce=pe.viewport,ae===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let ee=G[ae];ee===void 0&&(ee=new ln,ee.layers.enable(ae),ee.viewport=new Ut,G[ae]=ee),ee.matrix.fromArray(te.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(te.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ce.x,ce.y,ce.width,ce.height),ae===0&&(se.matrix.copy(ee.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),z===!0&&se.cameras.push(ee)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ae=f.getDepthInformation(B[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(q&&q.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let ae=0;ae<B.length;ae++){let te=B[ae].camera;if(te){let ce=g[te];ce||(ce=new Go,g[te]=ce);let ee=f.getCameraImage(te);ce.sourceTexture=ee}}}}for(let B=0;B<E.length;B++){let z=M[B],q=E[B];z!==null&&q!==void 0&&q.update(z,O,l||a)}$&&$(D,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),p=null}let F=new Zg;F.setAnimationLoop(ve),this.setAnimationLoop=function(D){$=D},this.dispose=function(){}}},FM=new rt,o0=new ft;o0.set(-1,0,0,0,1,0,0,0,1);function UM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,id(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,b,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===an&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===an&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(o0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,b,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function OM(i,e,t,n){let s={},r={};function a(b,y){let v=y.program;n.uniformBlockBinding(b,v,s[b.id])}function o(b,y){let v=s[b.id];v===void 0&&(p(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(b,E);let M=e.render.frame;r[b.id]!==M&&(l(b),r[b.id]=M)}function c(b){let y=i.createBuffer(),v=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(b){let y=s[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,_=v.length;M<_;M++){let S=v[M];if(Array.isArray(S))for(let L=0,P=S.length;L<P;L++)u(S[L],M,L,E);else u(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,y,v,E){if(h(b,y,v,E)===!0){let M=b.__offset,_=b.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let P=_[L],N=x(P,!0);f(P,b.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function f(b,y,v){typeof b=="number"||typeof b=="boolean"?y[v]=b:b.isMatrix3?(y[v]=b.elements[0],y[v+1]=b.elements[1],y[v+2]=b.elements[2],y[v+3]=0,y[v+4]=b.elements[3],y[v+5]=b.elements[4],y[v+6]=b.elements[5],y[v+7]=0,y[v+8]=b.elements[6],y[v+9]=b.elements[7],y[v+10]=b.elements[8],y[v+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-v),v):b.toArray(y,v)}function h(b,y,v,E){let M=b.value,_=y+"_"+v;if(Array.isArray(M)){E[_]===void 0&&(E[_]=[]);let S=E[_],L=!1;for(let P=0;P<M.length;P++)d(M[P],S,P)===!0&&(L=!0);return L}return d(M,E,_)}function d(b,y,v){if(y[v]===void 0)return typeof b=="number"||typeof b=="boolean"?y[v]=b:ArrayBuffer.isView(b)?y[v]=b.slice():y[v]=b.clone(),!0;{let E=y[v];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return y[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let y=b.uniforms,v=0,E=16;for(let _=0,S=y.length;_<S;_++){let L=Array.isArray(y[_])?y[_]:[y[_]];for(let P=0,N=L.length;P<N;P++){let G=L[P],se=Array.isArray(G.value)?G.value:[G.value],A=Array.isArray(y[_])||Array.isArray(G.value),X=v;for(let K=0,re=se.length;K<re;K++){let J=se[K],Z=x(J,A),$=v%E,ve=$%Z.boundary,F=$+ve;v+=ve,F!==0&&E-F<Z.storage&&(v+=E-F),K===0&&(X=v),v+=Z.storage}let k=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new k((v-X)/Float32Array.BYTES_PER_ELEMENT),G.__offset=X}}let M=v%E;return M>0&&(v+=E-M),b.__size=v,b.__cache={},this}function x(b,y){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):it("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let y=b.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var BM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function HM(){return Gi===null&&(Gi=new ga(BM,16,16,qs,pn),Gi.name="DFG_LUT",Gi.minFilter=hn,Gi.magFilter=hn,Gi.wrapS=di,Gi.wrapT=di,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var eu=class{constructor(e={}){let{canvas:t=xg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([xh,bh,gh]),g=new Set([Zn,Pi,Ia,wr,dh,ph]),b=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,M=null,_=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,G=null,se=null,A=null,X=null;this._outputColorSpace=Wt;let k=0,K=0,re=null,J=-1,Z=null,$=new Ut,ve=new Ut,F=null,D=new Xe(0),O=0,B=t.width,z=t.height,q=1,V=null,ie=null,ae=new Ut(0,0,B,z),te=new Ut(0,0,B,z),ce=!1,ee=new Bs,pe=new Gl,Ee=!1,he=!1,le=new rt,be=new C,W=new Ut,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function Te(){return re===null?q:1}let I=n;function Ge(w,H){return t.getContext(w,H)}let qe,Oe,me,Ie,De,Be,R,T,Y,Se,fe,Ae,Pe,xe,_e,Ue,U,ge,de,Le,Re,Ne,tt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),I===null){let H="webgl2";if(I=Ge(H,w),I===null)throw Ge(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(w){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),at("WebGLRenderer: "+w.message),w}function je(){qe=new Jy(I),qe.init(),Re=new LM(I,qe),Oe=new Hy(I,qe,e,Re),me=new PM(I,qe),Oe.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),se=I.createFramebuffer(),A=I.createFramebuffer(),X=I.createFramebuffer(),Ie=new Qy(I),De=new gM,Be=new IM(I,qe,me,De,Oe,Re,Ie),R=new Yy(P),T=new t_(I),Ne=new Oy(I,T),Y=new Zy(I,T,Ie,Ne),Se=new t1(I,Y,T,Ne,Ie),ge=new e1(I,Oe,Be),_e=new ky(De),fe=new mM(P,R,qe,Oe,Ne,_e),Ae=new UM(P,De),Pe=new xM,xe=new EM(qe),U=new Uy(P,R,me,Se,p,c),Ue=new CM(P,Se,Oe),tt=new OM(I,Ie,Oe,me),de=new By(I,qe,Ie),Le=new $y(I,qe,Ie),Ie.programs=fe.programs,P.capabilities=Oe,P.extensions=qe,P.properties=De,P.renderLists=Pe,P.shadowMap=Ue,P.state=me,P.info=Ie}x!==Zn&&(L=new i1(x,t.width,t.height,o,s,r));let Me=new gd(P,I);this.xr=Me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(B,z,!1))},this.getSize=function(w){return w.set(B,z)},this.setSize=function(w,H,ue=!0){if(Me.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,z=H,t.width=Math.floor(w*q),t.height=Math.floor(H*q),ue===!0&&(t.style.width=w+"px",t.style.height=H+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(B*q,z*q).floor()},this.setDrawingBufferSize=function(w,H,ue){B=w,z=H,q=ue,t.width=Math.floor(w*ue),t.height=Math.floor(H*ue),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(x===Zn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(ae)},this.setViewport=function(w,H,ue,ne){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,H,ue,ne),me.viewport($.copy(ae).multiplyScalar(Te()).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,H,ue,ne){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,H,ue,ne),me.scissor(ve.copy(te).multiplyScalar(Te()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){me.setScissorTest(ce=w)},this.setOpaqueSort=function(w){V=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,ue=!0){let ne=0;if(w){let oe=!1;if(re!==null){let ke=re.texture.format;oe=m.has(ke)}if(oe){let ke=re.texture.type,Ze=g.has(ke),He=U.getClearColor(),We=U.getClearAlpha(),nt=He.r,dt=He.g,Et=He.b;Ze?(b[0]=nt,b[1]=dt,b[2]=Et,b[3]=We,I.clearBufferuiv(I.COLOR,0,b)):(y[0]=nt,y[1]=dt,y[2]=Et,y[3]=We,I.clearBufferiv(I.COLOR,0,y))}else ne|=I.COLOR_BUFFER_BIT}H&&(ne|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),U.dispose(),Pe.dispose(),xe.dispose(),Be.dispose(),De.dispose(),R.dispose(),Se.dispose(),Y.dispose(),Ne.dispose(),tt.dispose(),fe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Cp),Me.removeEventListener("sessionend",Pp),er.stop()};function Fe(w){w.preventDefault(),Io("WebGLRenderer: Context Lost."),N=!0}function Je(){Io("WebGLRenderer: Context Restored."),N=!1;let w=Ie.autoReset,H=Ue.enabled,ue=Ue.autoUpdate,ne=Ue.needsUpdate,oe=Ue.type;je(),Ie.autoReset=w,Ue.enabled=H,Ue.autoUpdate=ue,Ue.needsUpdate=ne,Ue.type=oe}function Ce(w){at("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xt(w){let H=w.target;H.removeEventListener("dispose",xt),Vt(H)}function Vt(w){ui(w),De.remove(w)}function ui(w){let H=De.get(w).programs;H!==void 0&&(H.forEach(function(ue){fe.releaseProgram(ue)}),w.isShaderMaterial&&fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,ue,ne,oe,ke){H===null&&(H=j);let Ze=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,He=xb(w,H,ue,ne,oe);me.setMaterial(ne,Ze);let We=ue.index,nt=1;if(ne.wireframe===!0){if(We=Y.getWireframeAttribute(ue),We===void 0)return;nt=2}let dt=ue.drawRange,Et=ue.attributes.position,$e=dt.start*nt,Tt=(dt.start+dt.count)*nt;ke!==null&&($e=Math.max($e,ke.start*nt),Tt=Math.min(Tt,(ke.start+ke.count)*nt)),We!==null?($e=Math.max($e,0),Tt=Math.min(Tt,We.count)):Et!=null&&($e=Math.max($e,0),Tt=Math.min(Tt,Et.count));let sn=Tt-$e;if(sn<0||sn===1/0)return;Ne.setup(oe,ne,He,ue,We);let zt,Ht=de;if(We!==null&&(zt=T.get(We),Ht=Le,Ht.setIndex(zt)),oe.isMesh)ne.wireframe===!0?(me.setLineWidth(ne.wireframeLinewidth*Te()),Ht.setMode(I.LINES)):Ht.setMode(I.TRIANGLES);else if(oe.isLine){let Pn=ne.linewidth;Pn===void 0&&(Pn=1),me.setLineWidth(Pn*Te()),oe.isLineSegments?Ht.setMode(I.LINES):oe.isLineLoop?Ht.setMode(I.LINE_LOOP):Ht.setMode(I.LINE_STRIP)}else oe.isPoints?Ht.setMode(I.POINTS):oe.isSprite&&Ht.setMode(I.TRIANGLES);if(oe.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))Ht.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Pn=oe._multiDrawStarts,Qe=oe._multiDrawCounts,zn=oe._multiDrawCount,Dt=We?T.get(We).bytesPerElement:1,tr=De.get(ne).currentProgram.getUniforms();for(let In=0;In<zn;In++)tr.setValue(I,"_gl_DrawID",In),Ht.render(Pn[In]/Dt,Qe[In])}else if(oe.isInstancedMesh)Ht.renderInstances($e,sn,oe.count);else if(ue.isInstancedBufferGeometry){let Pn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Qe=Math.min(ue.instanceCount,Pn);Ht.renderInstances($e,sn,Qe)}else Ht.render($e,sn)};function Hr(w,H,ue,ne){G!==null&&w.isNodeMaterial&&G.setObject(ne,w),Ee===!0&&_e.setState(w,ue,!1),w.transparent===!0&&w.side===Kt&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,ho(w,H,ne),w.side=ri,w.needsUpdate=!0,ho(w,H,ne),w.side=Kt):ho(w,H,ne)}this.compile=function(w,H,ue=null){ue===null&&(ue=w),G!==null&&G.renderStart(w,H,ue),M=xe.get(ue),M.init(H),S.push(M),ue.traverseVisible(function(oe){oe.isLight&&oe.layers.test(H.layers)&&(M.pushLight(oe),oe.castShadow&&M.pushShadow(oe))}),w!==ue&&w.traverseVisible(function(oe){oe.isLight&&oe.layers.test(H.layers)&&(M.pushLight(oe),oe.castShadow&&M.pushShadow(oe))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),he=this.localClippingEnabled,Ee=_e.init(this.clippingPlanes,he),Ee===!0&&_e.setGlobalState(this.clippingPlanes,H),G!==null&&Ue.render(M.state.shadowsArray,ue,H);let ne=new Set;return w.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let ke=oe.material;if(ke)if(Array.isArray(ke))for(let Ze=0;Ze<ke.length;Ze++){let He=ke[Ze];Hr(He,ue,H,oe),ne.add(He)}else Hr(ke,ue,H,oe),ne.add(ke)}),M=S.pop(),G!==null&&G.renderEnd(),ne},this.compileAsync=function(w,H,ue=null){let ne=this.compile(w,H,ue);return new Promise(oe=>{function ke(){if(ne.forEach(function(Ze){let We=De.get(Ze).currentProgram;(We===void 0||We.isReady())&&ne.delete(Ze)}),ne.size===0){oe(w);return}setTimeout(ke,10)}qe.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let lo=null;function gb(w){lo&&lo(w)}function Cp(){er.stop()}function Pp(){er.start()}let er=new Zg;er.setAnimationLoop(gb),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(w){lo=w,Me.setAnimationLoop(w),w===null?er.stop():er.start()},Me.addEventListener("sessionstart",Cp),Me.addEventListener("sessionend",Pp),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(w,H);let ue=Me.enabled===!0&&Me.isPresenting===!0,ne=L!==null&&(re===null||ue)&&L.begin(P,re);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(H),H=Me.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,H,re),M=xe.get(w,S.length),M.init(H),M.state.textureUnits=Be.getTextureUnits(),S.push(M),le.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?pe.setFromArrayCamera(H):ee.setFromProjectionMatrix(le,pi,H.reversedDepth),he=this.localClippingEnabled,Ee=_e.init(this.clippingPlanes,he),E=Pe.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ze=P.xr.getDepthSensingMesh();Ze!==null&&Vu(Ze,H,-1/0,P.sortObjects)}Vu(w,H,0,P.sortObjects),E.finish(),G!==null&&G.updateLights(M.state.lightsArray),P.sortObjects===!0&&E.sort(V,ie),Q=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Q&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&_e.beginShadows();let oe=M.state.shadowsArray;if(Ue.render(oe,w,H),Ee===!0&&_e.endShadows(),(ne&&L.hasRenderPass())===!1){let Ze=E.opaque,He=E.transmissive;if(M.setupLights(),H.isArrayCamera){let We=H.cameras;if(He.length>0)for(let nt=0,dt=We.length;nt<dt;nt++){let Et=We[nt];Lp(Ze,He,w,Et)}Q&&U.render(w);for(let nt=0,dt=We.length;nt<dt;nt++){let Et=We[nt];Ip(E,w,Et,Et.viewport)}}else He.length>0&&Lp(Ze,He,w,H),Q&&U.render(w),Ip(E,w,H)}re!==null&&K===0&&(Be.updateMultisampleRenderTarget(re),Be.updateRenderTargetMipmap(re)),ne&&L.end(P),w.isScene===!0&&w.onAfterRender(P,w,H),Ne.resetDefaultState(),J=-1,Z=null,S.pop(),S.length>0?(M=S[S.length-1],Be.setTextureUnits(M.state.textureUnits),Ee===!0&&_e.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,G!==null&&G.renderEnd()};function Vu(w,H,ue,ne){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)ue=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ze=H.isArrayCamera?pe:ee;if(!w.frustumCulled||w.intersectsFrustum(Ze)){ne&&W.setFromMatrixPosition(w.matrixWorld).applyMatrix4(le);let He=Se.update(w),We=w.material;We.visible&&E.push(w,He,We,ue,W.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){let Ze=H.isArrayCamera?pe:ee;if(!w.frustumCulled||w.intersectsFrustum(Ze)){let He=Se.update(w),We=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),W.copy(w.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),W.copy(He.boundingSphere.center)),W.applyMatrix4(w.matrixWorld).applyMatrix4(le)),Array.isArray(We)){let nt=He.groups;for(let dt=0,Et=nt.length;dt<Et;dt++){let $e=nt[dt],Tt=We[$e.materialIndex];Tt&&Tt.visible&&E.push(w,He,Tt,ue,W.z,$e,H)}}else We.visible&&E.push(w,He,We,ue,W.z,null,H)}}}let ke=w.children;for(let Ze=0,He=ke.length;Ze<He;Ze++)Vu(ke[Ze],H,ue,ne)}function Ip(w,H,ue,ne){let{opaque:oe,transmissive:ke,transparent:Ze}=w;M.setupLightsView(ue),Ee===!0&&_e.setGlobalState(P.clippingPlanes,ue),ne&&me.viewport($.copy(ne)),oe.length>0&&Zc(oe,H,ue),ke.length>0&&Zc(ke,H,ue),Ze.length>0&&Zc(Ze,H,ue),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Lp(w,H,ue,ne){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ne.id]===void 0){let $e=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ne.id]=new tn(1,1,{generateMipmaps:!0,type:$e?pn:Zn,minFilter:gi,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let ke=M.state.transmissionRenderTarget[ne.id],Ze=ne.viewport||$;ke.setSize(Ze.z*P.transmissionResolutionScale,Ze.w*P.transmissionResolutionScale);let He=P.getRenderTarget(),We=P.getActiveCubeFace(),nt=P.getActiveMipmapLevel();P.setRenderTarget(ke),P.getClearColor(D),O=P.getClearAlpha(),O<1&&P.setClearColor(16777215,.5),P.clear(),Q&&U.render(ue);let dt=P.toneMapping;P.toneMapping=ki;let Et=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),M.setupLightsView(ne),Ee===!0&&_e.setGlobalState(P.clippingPlanes,ne),Zc(w,ue,ne),Be.updateMultisampleRenderTarget(ke),Be.updateRenderTargetMipmap(ke),qe.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Tt=0,sn=H.length;Tt<sn;Tt++){let zt=H[Tt],{object:Ht,geometry:Pn,material:Qe,group:zn}=zt;if(Qe.side===Kt&&Ht.layers.test(ne.layers)){let Dt=Qe.side;Qe.side=an,Qe.needsUpdate=!0,Dp(Ht,ue,ne,Pn,Qe,zn),Qe.side=Dt,Qe.needsUpdate=!0,$e=!0}}$e===!0&&(Be.updateMultisampleRenderTarget(ke),Be.updateRenderTargetMipmap(ke))}P.setRenderTarget(He,We,nt),P.setClearColor(D,O),Et!==void 0&&(ne.viewport=Et),P.toneMapping=dt}function Zc(w,H,ue){let ne=H.isScene===!0?H.overrideMaterial:null;for(let oe=0,ke=w.length;oe<ke;oe++){let Ze=w[oe],{object:He,geometry:We,group:nt}=Ze,dt=Ze.material;dt.allowOverride===!0&&ne!==null&&(dt=ne),He.layers.test(ue.layers)&&Dp(He,H,ue,We,dt,nt)}}function Dp(w,H,ue,ne,oe,ke){G!==null&&oe.isNodeMaterial&&G.setObject(w,oe),w.onBeforeRender(P,H,ue,ne,oe,ke),w.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),oe.onBeforeRender(P,H,ue,ne,w,ke),oe.transparent===!0&&oe.side===Kt&&oe.forceSinglePass===!1?(oe.side=an,oe.needsUpdate=!0,P.renderBufferDirect(ue,H,ne,oe,w,ke),oe.side=ri,oe.needsUpdate=!0,P.renderBufferDirect(ue,H,ne,oe,w,ke),oe.side=Kt):P.renderBufferDirect(ue,H,ne,oe,w,ke),w.onAfterRender(P,H,ue,ne,oe,ke)}function Np(w){let H=0;for(let ue of w)ue.texture!==null&&H++;return H}function ho(w,H,ue){H.isScene!==!0&&(H=j);let ne=De.get(w),oe=M.state.lights,ke=M.state.shadowsArray,Ze=oe.state.version,He=fe.getParameters(w,oe.state,ke,H,ue,M.state.lightProbeGridArray),We=fe.getProgramCacheKey(He),nt=ne.programs;ne.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,ne.fog=H.fog;let dt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ne.envMap=R.get(w.envMap||ne.environment,dt),ne.envMapRotation=ne.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,nt===void 0&&(w.addEventListener("dispose",xt),nt=new Map,ne.programs=nt,ne.programVariants=new Map);let Et=nt.get(We);if(Et!==void 0){if(ne.currentProgram===Et&&ne.lightsStateVersion===Ze)return Up(w,He),Et}else He.uniforms=fe.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,ue,He),w.onBeforeCompile(He,P),Et=fe.acquireProgram(He,We),nt.set(We,Et),ne.uniforms=He.uniforms;let $e=ne.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($e.clippingPlanes=_e.uniform),Up(w,He),ne.needsLights=vb(w),ne.lightsStateVersion=Ze,ne.needsLights&&($e.ambientLightColor.value=oe.state.ambient,$e.lightProbe.value=oe.state.probe,$e.sunLights.value=oe.state.sun,$e.sunLightShadows.value=oe.state.sunShadow,$e.directionalLights.value=oe.state.directional,$e.directionalLightShadows.value=oe.state.directionalShadow,$e.spotLights.value=oe.state.spot,$e.spotLightShadows.value=oe.state.spotShadow,$e.rectAreaLights.value=oe.state.rectArea,$e.ltc_1.value=oe.state.rectAreaLTC1,$e.ltc_2.value=oe.state.rectAreaLTC2,$e.pointLights.value=oe.state.point,$e.pointLightShadows.value=oe.state.pointShadow,$e.hemisphereLights.value=oe.state.hemi,$e.sunShadowMatrix.value=oe.state.sunShadowMatrix,$e.sunShadowCascade.value=oe.state.sunShadowCascade,$e.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,$e.spotLightMatrix.value=oe.state.spotLightMatrix,$e.spotLightMap.value=oe.state.spotLightMap,$e.pointShadowMatrix.value=oe.state.pointShadowMatrix),ne.numLightProbeGrids=Np(M.state.lightProbeGridArray),ne.currentProgram=Et,ne.uniformsList=null,Et}function bb(w,H,ue,ne,oe){let ke=De.get(w),Ze=ke.currentProgram.id+","+ne+","+oe,He=ke.programVariants.get(Ze);return He===void 0?(He=ho(w,H,ue),ke.programVariants.set(Ze,He)):(ke.currentProgram=He,ke.uniformsList=null,ke.outputColorSpace=ne,ke.toneMapping=oe),He}function Fp(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Da.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Up(w,H){let ue=De.get(w);ue.outputColorSpace=H.outputColorSpace,ue.batching=H.batching,ue.batchingColor=H.batchingColor,ue.instancing=H.instancing,ue.instancingColor=H.instancingColor,ue.instancingMorph=H.instancingMorph,ue.skinning=H.skinning,ue.morphTargets=H.morphTargets,ue.morphNormals=H.morphNormals,ue.morphColors=H.morphColors,ue.morphTargetsCount=H.morphTargetsCount,ue.numClippingPlanes=H.numClippingPlanes,ue.numIntersection=H.numClipIntersection,ue.vertexAlphas=H.vertexAlphas,ue.vertexTangents=H.vertexTangents,ue.toneMapping=H.toneMapping}function xb(w,H,ue,ne,oe){H.isScene!==!0&&(H=j),Be.resetTextureUnits();let ke=H.fog,Ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?H.environment:null,He=re===null?P.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:mt.workingColorSpace,We=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,nt=R.get(ne.envMap||Ze,We),dt=ne.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Et=!!ue.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),$e=!!ue.morphAttributes.position,Tt=!!ue.morphAttributes.normal,sn=!!ue.morphAttributes.color,zt=ki;ne.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(zt=P.toneMapping);let Ht=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Pn=Ht!==void 0?Ht.length:0,Qe=De.get(ne),zn=M.state.lights;if(Ee===!0&&(he===!0||w!==Z)){let Xt=w===Z&&ne.id===J;_e.setState(ne,w,Xt)}let Dt=!1,tr=!1;ne.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==zn.state.version||oe.isBatchedMesh&&Qe.batching===!1||!oe.isBatchedMesh&&Qe.batching===!0||oe.isBatchedMesh&&Qe.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&Qe.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&Qe.instancing===!1||!oe.isInstancedMesh&&Qe.instancing===!0||oe.isSkinnedMesh&&Qe.skinning===!1||!oe.isSkinnedMesh&&Qe.skinning===!0||oe.isInstancedMesh&&Qe.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Qe.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Qe.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Qe.instancingMorph===!1&&oe.morphTexture!==null||Qe.envMap!==nt||ne.fog===!0&&Qe.fog!==ke||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==_e.numPlanes||Qe.numIntersection!==_e.numIntersection)||Qe.vertexAlphas!==dt||Qe.vertexTangents!==Et||Qe.morphTargets!==$e||Qe.morphNormals!==Tt||Qe.morphColors!==sn||Qe.morphTargetsCount!==Pn||Qe.numLightProbeGrids!==Np(M.state.lightProbeGridArray)?Dt=!0:(Qe.outputColorSpace!==He||Qe.toneMapping!==zt)&&(tr=!0):(Dt=!0,Qe.__version=ne.version);let In=Qe.currentProgram;(Dt===!0||tr===!0)&&(In=tr===!0?bb(ne,H,oe,He,zt):ho(ne,H,oe),G&&ne.isNodeMaterial&&G.onUpdateProgram(ne,In,Qe));let $c=!1,Cs=!1,nr=!1,Rt=In.getUniforms(),An=Qe.uniforms;if(me.useProgram(In.program)&&($c=!0,Cs=!0,nr=!0),ne.id!==J&&(J=ne.id,Cs=!0),$c||Z!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Rt.setValue(I,"projectionMatrix",w.projectionMatrix),Rt.setValue(I,"viewMatrix",w.matrixWorldInverse);let yn=Rt.map.cameraPosition;yn!==void 0&&yn.setValue(I,be.setFromMatrixPosition(w.matrixWorld)),Oe.logarithmicDepthBuffer&&Rt.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Rt.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Cs=!0,nr=!0)}if(Qe.needsLights&&(zn.state.sunShadowMap.length>0&&Rt.setValue(I,"sunShadowMap",zn.state.sunShadowMap,Be),zn.state.directionalShadowMap.length>0&&Rt.setValue(I,"directionalShadowMap",zn.state.directionalShadowMap,Be),zn.state.spotShadowMap.length>0&&Rt.setValue(I,"spotShadowMap",zn.state.spotShadowMap,Be),zn.state.pointShadowMap.length>0&&Rt.setValue(I,"pointShadowMap",zn.state.pointShadowMap,Be)),oe.isSkinnedMesh){Rt.setOptional(I,oe,"bindMatrix"),Rt.setOptional(I,oe,"bindMatrixInverse");let Xt=oe.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Rt.setValue(I,"boneTexture",Xt.boneTexture,Be))}oe.isBatchedMesh&&(Rt.setOptional(I,oe,"batchingTexture"),Rt.setValue(I,"batchingTexture",oe._matricesTexture,Be),Rt.setOptional(I,oe,"batchingIdTexture"),Rt.setValue(I,"batchingIdTexture",oe._indirectTexture,Be),Rt.setOptional(I,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Rt.setValue(I,"batchingColorTexture",oe._colorsTexture,Be));let Si=ue.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&ge.update(oe,ue,In),(Cs||Qe.receiveShadow!==oe.receiveShadow)&&(Qe.receiveShadow=oe.receiveShadow,Rt.setValue(I,"receiveShadow",oe.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&H.environment!==null&&(An.envMapIntensity.value=H.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=HM()),Cs){if(Rt.setValue(I,"toneMappingExposure",P.toneMappingExposure),Qe.needsLights&&_b(An,nr),ke&&ne.fog===!0&&Ae.refreshFogUniforms(An,ke),Ae.refreshMaterialUniforms(An,ne,q,z,M.state.transmissionRenderTarget[w.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let Xt=v,yn=0;for(let Yi of M.state.lightProbeGridArray)Yi.texture!==null&&(Xt.textures[yn]=Yi.texture,Xt.min[yn]=Yi.boundingBox.min,Xt.max[yn]=Yi.boundingBox.max,Xt.resolution[yn]=Yi.resolution,yn++);for(let Yi in Xt)Xt[Yi].length=yn;An.probesSH.value=Xt.textures,An.probesMin.value=Xt.min,An.probesMax.value=Xt.max,An.probesResolution.value=Xt.resolution}Da.upload(I,Fp(Qe),An,Be)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Da.upload(I,Fp(Qe),An,Be),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Rt.setValue(I,"center",oe.center),Rt.setValue(I,"modelViewMatrix",oe.modelViewMatrix),Rt.setValue(I,"normalMatrix",oe.normalMatrix),Rt.setValue(I,"modelMatrix",oe.matrixWorld),ne.uniformsGroups!==void 0){let Xt=ne.uniformsGroups;for(let yn=0,Yi=Xt.length;yn<Yi;yn++){let Bp=Xt[yn];tt.update(Bp,In),tt.bind(Bp,In)}}return In}function _b(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function vb(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(w,H,ue){let ne=De.get(w);ne.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),De.get(w.texture).__webglTexture=H,De.get(w.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ue,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let ue=De.get(w);ue.__webglFramebuffer=H,ue.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,ue=0){re=w,k=H,K=ue;let ne=null,oe=!1,ke=!1;if(w){let He=De.get(w);if(He.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(I.FRAMEBUFFER,He.__webglFramebuffer),$.copy(w.viewport),ve.copy(w.scissor),F=w.scissorTest,me.viewport($),me.scissor(ve),me.setScissorTest(F),J=-1;return}else if(He.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(He.__hasExternalTextures)Be.rebindTextures(w,De.get(w.texture).__webglTexture,De.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let dt=w.depthTexture;if(He.__boundDepthTexture!==dt){if(dt!==null&&De.has(dt)&&(w.width!==dt.image.width||w.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ke=!0);let nt=De.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(nt[H])?ne=nt[H][ue]:ne=nt[H],oe=!0):w.samples>0&&Be.useMultisampledRTT(w)===!1?ne=De.get(w).__webglMultisampledFramebuffer:Array.isArray(nt)?ne=nt[ue]:ne=nt,$.copy(w.viewport),ve.copy(w.scissor),F=w.scissorTest}else $.copy(ae).multiplyScalar(q).floor(),ve.copy(te).multiplyScalar(q).floor(),F=ce;if(ue!==0&&(ne=se),me.bindFramebuffer(I.FRAMEBUFFER,ne)&&me.drawBuffers(w,ne),me.viewport($),me.scissor(ve),me.setScissorTest(F),oe){let He=De.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,He.__webglTexture,ue)}else if(ke){let He=H;for(let We=0;We<w.textures.length;We++){let nt=De.get(w.textures[We]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+We,nt.__webglTexture,ue,He)}}else if(w!==null&&ue!==0){let He=De.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,He.__webglTexture,ue)}J=-1};function Op(w){let H=De.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=Oe.textureFormatReadable(w.format),H.__typeReadable=Oe.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,ue,ne,oe,ke,Ze,He=0){if(!(w&&w.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze],Array.isArray(We)&&(We=We[0])),We){me.bindFramebuffer(I.FRAMEBUFFER,We);try{let nt=w.textures[He],dt=nt.format,Et=nt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+He);let $e=Op(nt);if($e.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-ne&&ue>=0&&ue<=w.height-oe&&I.readPixels(H,ue,ne,oe,Re.convert(dt),Re.convert(Et),ke)}finally{let nt=re!==null?De.get(re).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(w,H,ue,ne,oe,ke,Ze,He=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze],Array.isArray(We)&&(We=We[0])),We)if(H>=0&&H<=w.width-ne&&ue>=0&&ue<=w.height-oe){me.bindFramebuffer(I.FRAMEBUFFER,We);let nt=w.textures[He],dt=nt.format,Et=nt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+He);let $e=Op(nt);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.bufferData(I.PIXEL_PACK_BUFFER,ke.byteLength,I.STREAM_READ),I.readPixels(H,ue,ne,oe,Re.convert(dt),Re.convert(Et),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let sn=re!==null?De.get(re).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,sn);let zt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await vg(I,zt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ke),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Tt),I.deleteSync(zt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,ue=0){let ne=Math.pow(2,-ue),oe=Math.floor(w.image.width*ne),ke=Math.floor(w.image.height*ne),Ze=H!==null?H.x:0,He=H!==null?H.y:0;Be.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,ue,0,0,Ze,He,oe,ke),me.unbindTexture()},this.copyTextureToTexture=function(w,H,ue=null,ne=null,oe=0,ke=0){let Ze,He,We,nt,dt,Et,$e,Tt,sn,zt=w.isCompressedTexture?w.mipmaps[ke]:w.image;if(ue!==null)Ze=ue.max.x-ue.min.x,He=ue.max.y-ue.min.y,We=ue.isBox3?ue.max.z-ue.min.z:1,nt=ue.min.x,dt=ue.min.y,Et=ue.isBox3?ue.min.z:0;else{let Rt=Math.pow(2,-oe);Ze=Math.floor(zt.width*Rt),He=Math.floor(zt.height*Rt),w.isDataArrayTexture?We=zt.depth:w.isData3DTexture?We=Math.floor(zt.depth*Rt):We=1,nt=0,dt=0,Et=0}ne!==null?($e=ne.x,Tt=ne.y,sn=ne.z):($e=0,Tt=0,sn=0);let Ht=Re.convert(H.format),Pn=Re.convert(H.type),Qe;H.isData3DTexture?(Be.setTexture3D(H,0),Qe=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Be.setTexture2DArray(H,0),Qe=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(H,0),Qe=I.TEXTURE_2D),me.activeTexture(I.TEXTURE0),me.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),me.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),me.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let zn=me.getParameter(I.UNPACK_ROW_LENGTH),Dt=me.getParameter(I.UNPACK_IMAGE_HEIGHT),tr=me.getParameter(I.UNPACK_SKIP_PIXELS),In=me.getParameter(I.UNPACK_SKIP_ROWS),$c=me.getParameter(I.UNPACK_SKIP_IMAGES);me.pixelStorei(I.UNPACK_ROW_LENGTH,zt.width),me.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zt.height),me.pixelStorei(I.UNPACK_SKIP_PIXELS,nt),me.pixelStorei(I.UNPACK_SKIP_ROWS,dt),me.pixelStorei(I.UNPACK_SKIP_IMAGES,Et);let Cs=w.isDataArrayTexture||w.isData3DTexture,nr=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let Rt=De.get(w),An=De.get(H),Si=De.get(Rt.__renderTarget),Xt=De.get(An.__renderTarget);me.bindFramebuffer(I.READ_FRAMEBUFFER,Si.__webglFramebuffer),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let yn=0;yn<We;yn++)Cs&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.get(w).__webglTexture,oe,Et+yn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.get(H).__webglTexture,ke,sn+yn)),I.blitFramebuffer(nt,dt,nt+Ze,dt+He,$e,Tt,$e+Ze,Tt+He,I.DEPTH_BUFFER_BIT,I.NEAREST);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(oe!==0||w.isRenderTargetTexture||De.has(w)){let Rt=De.get(w),An=De.get(H);me.bindFramebuffer(I.READ_FRAMEBUFFER,A),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,X);for(let Si=0;Si<We;Si++)Cs?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.__webglTexture,oe,Et+Si):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rt.__webglTexture,oe),nr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,An.__webglTexture,ke,sn+Si):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,An.__webglTexture,ke),oe!==0?I.blitFramebuffer(nt,dt,nt+Ze,dt+He,$e,Tt,$e+Ze,Tt+He,I.COLOR_BUFFER_BIT,I.NEAREST):nr?I.copyTexSubImage3D(Qe,ke,$e,Tt,sn+Si,nt,dt,Ze,He):I.copyTexSubImage2D(Qe,ke,$e,Tt,nt,dt,Ze,He);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nr?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Qe,ke,$e,Tt,sn,Ze,He,We,Ht,Pn,zt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(Qe,ke,$e,Tt,sn,Ze,He,We,Ht,zt.data):I.texSubImage3D(Qe,ke,$e,Tt,sn,Ze,He,We,Ht,Pn,zt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ke,$e,Tt,Ze,He,Ht,Pn,zt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ke,$e,Tt,zt.width,zt.height,Ht,zt.data):I.texSubImage2D(I.TEXTURE_2D,ke,$e,Tt,Ze,He,Ht,Pn,zt);me.pixelStorei(I.UNPACK_ROW_LENGTH,zn),me.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt),me.pixelStorei(I.UNPACK_SKIP_PIXELS,tr),me.pixelStorei(I.UNPACK_SKIP_ROWS,In),me.pixelStorei(I.UNPACK_SKIP_IMAGES,$c),ke===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&I.generateMipmap(Qe),me.unbindTexture()},this.initRenderTarget=function(w){De.get(w).__webglFramebuffer===void 0&&Be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Be.setTextureCube(w,0):w.isData3DTexture?Be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Be.setTexture2DArray(w,0):Be.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){k=0,K=0,re=null,me.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var iu=class extends dr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new yt;e.deleteAttribute("uv");let t=new et({side:an}),n=new et,s=new ms(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new we(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new fn(e,n,6),o=new kt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new we(e,Ua(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new we(e,Ua(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new we(e,Ua(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new we(e,Ua(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new we(e,Ua(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new we(e,Ua(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ua(i){return new Qo({color:0,emissive:16777215,emissiveIntensity:i})}var Rc=new C;function xi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Rc.copy(e),Rc[n]=0,Rc.normalize();let l=.5*a/(a+o),u=1-Rc.angleTo(i)/c;return Math.sign(Rc[t])===1?u*l:o/(a+o)+l+l*(1-u)}var oi=class i extends yt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new C,l=new C,u=new C(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new C,m=.5/a;for(let g=0,b=0;g<f.length;g+=3,b+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=u.x*Math.sign(c.x)+l.x*r,f[g+1]=u.y*Math.sign(c.y)+l.y*r,f[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[b+0]=xi(x,l,"z","y",r,n),d[b+1]=1-xi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[b+0]=1-xi(x,l,"z","y",r,n),d[b+1]=1-xi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[b+0]=1-xi(x,l,"x","z",r,e),d[b+1]=xi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-xi(x,l,"x","z",r,e),d[b+1]=1-xi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-xi(x,l,"x","y",r,e),d[b+1]=1-xi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[b+0]=xi(x,l,"x","y",r,e),d[b+1]=1-xi(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zM=new gs(-1,1,1,-1,0,1),bd=class extends pt{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},GM=new bd,Xs=class{constructor(e){this._mesh=new we(GM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var js=class extends ci{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ys.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Cc=class extends ci{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},su=class extends ci{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ru=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new js(Oa),this.copyPass.material.blending=xs,this.timer=new ac}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Cc!==void 0&&(a instanceof Cc?n=!0:a instanceof su&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var au=class extends ci{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var c0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ba=class i extends ci{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new tn(r,a,{type:pn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new tn(r,a,{type:pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=c0;this.highPassUniforms=ys.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ye(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ys.clone(Oa.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader,premultipliedAlpha:!0,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new $t,this._fsQuad=new Xs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Gt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ba.BlurDirectionX=new ye(1,0);Ba.BlurDirectionY=new ye(0,1);var Pc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ou=class extends ci{constructor(){super(),this.isOutputPass=!0,this.uniforms=ys.clone(Pc.uniforms),this.material=new Ea({name:Pc.name,uniforms:this.uniforms,vertexShader:Pc.vertexShader,fragmentShader:Pc.fragmentShader}),this._fsQuad=new Xs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function xd(i,e){if(e===Xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===La||e===Mc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===La)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function l0(i){let e=new Map,t=new Map,n=i.clone();return h0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function h0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)h0(i.children[n],e.children[n],t)}var cu=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Td(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new lu(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=bs.extractUrlBase(e);a=bs.resolveURL(l,this.path)}else a=bs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ta(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===m0){try{a[_t.KHR_BINARY_GLTF]=new kd(e)}catch(f){s&&s(f);return}r=JSON.parse(a[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new jd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case _t.KHR_MATERIALS_UNLIT:a[f]=new Sd;break;case _t.KHR_DRACO_MESH_COMPRESSION:a[f]=new zd(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:a[f]=new Gd;break;case _t.KHR_MESH_QUANTIZATION:a[f]=new Vd;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function VM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Yt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Md=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Xe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Vn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ms(u),l.distance=f;break;case"spot":l=new sc(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Wi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Sd=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,n){let s=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(r,r)}return Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Wt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(r[0],r[1],r[2],Vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Wt)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Od=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Bd=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},Hd=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==_i.TRIANGLES&&l.mode!==_i.TRIANGLE_STRIP&&l.mode!==_i.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let p of f){let x=new rt,m=new C,g=new Ft,b=new C(1,1,1),y=new fn(p.geometry,p.material,h);for(let E=0;E<h;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,E),c.SCALE&&b.fromBufferAttribute(c.SCALE,E),y.setMatrixAt(E,x.compose(m,g,b));let v=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];y.instanceColor=new as(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(v===null){let _=y.geometry;v=new pt,v.name=_.name;for(let S in _.attributes)v.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)v.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)v.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),y.geometry=v}let M=c[E];v.setAttribute(E,new as(M.array,M.itemSize,M.normalized))}kt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},m0="glTF",Ic=12,u0={JSON:1313821514,BIN:5130562},kd=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ic),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==m0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ic,r=new DataView(e,Ic),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===u0.JSON){let l=new Uint8Array(e,Ic+a,o);this.content=n.decode(l)}else if(c===u0.BIN){let l=Ic+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=qd[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=qd[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Ha[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}f(d)},o,l,Vn,h)})})}},Gd=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Vd=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},hu=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*l,x=p-l,m=-2*d+3*h,g=d-h,b=1-m,y=g-h+f;for(let v=0;v!==o;v++){let E=a[x+v+o],M=a[x+v+c]*u,_=a[p+v+o],S=a[p+v]*u;r[v]=b*E+y*M+m*_+g*S}return r}},WM=new Ft,Wd=class extends hu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return WM.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},f0={9728:en,9729:hn,9984:uh,9985:Pa,9986:Tr,9987:gi},d0={33071:di,33648:ca,10497:Ai},_d={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qM={CUBICSPLINE:void 0,LINEAR:ur,STEP:hr},vd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function XM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function Rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function KM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function YM(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yd(t.attributes):e=i.indices+":"+yd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yd(i.targets[n]);return e}function yd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function JM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ZM=new rt,jd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new VM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new _r(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new rc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rr(r,o,s),Wi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(bs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=_d[s.type],o=Ha[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new At(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=_d[s.type],l=Ha[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==f){let g=Math.floor(h/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,y=t.cache.get(b);y||(x=new l(o,g*d,s.count*d/u),y=new pr(x,d/u),t.cache.add(b,y)),m=new Us(y,c,h%d/u,p)}else o===null?x=new l(s.count*c):x=new l(o,h,s.count*c),m=new At(x,c,p);if(s.sparse!==void 0){let g=_d.SCALAR,b=Ha[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,E=new b(a[1],y,s.sparse.count*g),M=new l(a[2],v,s.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=E.length;_<S;_++){let L=E[_];if(m.setX(L,M[_*c]),c>=2&&m.setY(L,M[_*c+1]),c>=3&&m.setZ(L,M[_*c+2]),c>=4&&m.setW(L,M[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=f0[h.magFilter]||hn,u.minFilter=f0[h.minFilter]||gi,u.wrapS=d0[h.wrapS]||Ai,u.wrapT=d0[h.wrapT]||Ai,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==hn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new un(m);g.needsUpdate=!0,d(g)}),t.load(bs.resolveURL(h,r.path),x,void 0,p)})})}let f=u.then(function(h){return l===!0&&o.revokeObjectURL(c),Wi(h,a),h.userData.mimeType=a.mimeType||JM(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new xa,Fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ba,Fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[_t.KHR_MATERIALS_UNLIT]){let f=s[_t.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Xe(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Vn),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Wt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kt);let u=r.alphaMode||vd.OPAQUE;if(u===vd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===vd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==$t&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==$t&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==$t){let f=r.emissiveFactor;o.emissive=new Xe().setRGB(f[0],f[1],f[2],Vn)}return r.emissiveTexture!==void 0&&a!==$t&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Wi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Rr(s,f,r),f})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return p0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=YM(l),f=s[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=p0(new pt,l,t),l.mode===_i.TRIANGLE_STRIP?h=h.then(d=>xd(d,Mc)):l.mode===_i.TRIANGLE_FAN&&(h=h.then(d=>xd(d,La))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?XM(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=a[d],g,b=l[d];if(m.mode===_i.TRIANGLES||m.mode===_i.TRIANGLE_STRIP||m.mode===_i.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&v?new Uo(x,b):new we(x,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===_i.LINES)g=new Bo(x,b);else if(m.mode===_i.LINE_STRIP)g=new mr(x,b);else if(m.mode===_i.LINE_LOOP)g=new Ho(x,b);else if(m.mode===_i.POINTS)g=new Hs(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&KM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Wi(g,r),m.extensions&&Rr(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Rr(s,f[0],r),f[0];let h=new gt;r.extensions&&Rr(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(zi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let h=new rt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Oo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,b=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",b)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],x=f[3],m=f[4],g=[];for(let y=0,v=h.length;y<v;y++){let E=h[y],M=d[y],_=p[y],S=x[y],L=m[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let P=n._createAnimationTracks(E,M,_,S,L);if(P)for(let N=0;N<P.length;N++)g.push(P[N])}let b=new ps(r,void 0,g);return Wi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,ZM)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new C().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new ma:l.length>1?u=new gt:l.length===1?u=l[0]:u=new kt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Wi(u,r),r.extensions&&Rr(n,u,r),r.matrix!==void 0){let f=new rt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new gt;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&Rr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?r.add(l0(h)):r.add(h)}let l=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Fn||h instanceof un)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ks[r.path]===Ks.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Ks[r.path]){case Ks.weights:u=us;break;case Ks.rotation:u=fs;break;case Ks.translation:case Ks.scale:u=Gs;break;default:n.itemSize===1?u=us:u=Gs;break}let f=s.interpolation!==void 0?qM[s.interpolation]:ur,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let x=new u(c[d]+"."+Ks[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fs?Wd:hu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $M(i,e,t){let n=e.attributes,s=new Wn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let u=Xd(Ha[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,c=new C;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let x=Xd(Ha[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Yn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function p0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=qd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==Vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Wi(i,e),$M(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jM(i,e.targets,t):i})}var g0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),y=0;y<g.length;++y){var v=g.charCodeAt(y);b[y]=v>96?v-97:v>64?v-39:v+4}for(var E=0,y=0;y<g.length;++y)b[E++]=b[y]<60?n[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,E)}function c(g,b,y,v,E,M,_){var S=g.exports.sbrk,L=v+3&-4,P=S(L*E),N=S(M.length),G=new Uint8Array(g.exports.memory.buffer);G.set(M,N);var se=b(P,v,E,N,M.length);if(se==0&&_&&_(P,L,E),y.set(G.subarray(P,P+v*E)),S(P-S(0)),se!=0)throw new Error("Malformed buffer data: "+se)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(y){var v=y.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function p(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(y),E=f.length;E<g;++E)f[E]=d(v);for(var E=g;E<f.length;++E)f[E].object.postMessage({});f.length=g,URL.revokeObjectURL(v)}function x(g,b,y,v,E){for(var M=f[0],_=1;_<f.length;++_)f[_].pending<M.pending&&(M=f[_]);return new Promise(function(S,L){var P=new Uint8Array(y),N=++h;M.pending+=g,M.requests[N]={resolve:S,reject:L},M.object.postMessage({id:N,count:g,size:b,source:P,mode:v,filter:E},[P.buffer])})}function m(g){var b=g.data;self.ready.then(function(y){if(!b.id)return self.close();try{var v=new Uint8Array(b.count*b.size);c(y,y.exports[b.mode],v,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(E){self.postMessage({id:b.id,count:b.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,b,y,v,E){c(r,r.exports.meshopt_decodeVertexBuffer,g,b,y,v,r.exports[l[E]])},decodeIndexBuffer:function(g,b,y,v){c(r,r.exports.meshopt_decodeIndexBuffer,g,b,y,v)},decodeIndexSequence:function(g,b,y,v){c(r,r.exports.meshopt_decodeIndexSequence,g,b,y,v)},decodeGltfBuffer:function(g,b,y,v,E,M){c(r,r.exports[u[E]],g,b,y,v,r.exports[l[M]])},decodeGltfBufferAsync:function(g,b,y,v,E){return f.length>0?x(g,b,y,u[v],l[E]):a.then(function(){var M=new Uint8Array(g*b);return c(r,r.exports[u[v]],M,g,b,y,r.exports[l[E]]),M})}}})();var ze=window.B3=window.B3||{};ze.ok=!1;var Mi=1/42.5,kn=10,Ya=.1,Ct=Ya,z0=.042,op=.007,G0=z0+2*op,Bt=kn/1e3,cp=297*Mi,Ir=210*Mi,kc=.055,b0=63*Mi,lp=88*Mi,bu=.012,x0=18.5*Mi,qa=3.3*Mi,Lr=8.5*Mi,$s=["Reda","Lucas V.","Quentin","Nathan"],QM=i=>String(i).normalize("NFD").replace(/[^A-Za-z0-9]/g,"").toLowerCase(),Eu={relance:"O1",excuse:"O2",de8:"O3",coupbas:"O4",truque:"O5",platre:"O6",piston:"O7"},_0=["platre","piston"],Tu={M2:"MI28",Bexor:"MI35",Quad:"MI47"},V0={client:"T1",intello:"T2",coursier:"T3",pilier:"T4",crapule:"T5",trouillard:"T6",radin:"T7",cancre:"T8"},eS=[37,60,61,59],tS=["client","intello","coursier","pilier","crapule","trouillard","radin","cancre"],v0={60:9.5,61:50.5,62:40.6,63:40.3},wt,Ke,ot,Hn,Ys,Jt,Lt,Sp,It,Bu=1,Cn=null,Ja=null,Fr=null,ws=[],vi={f:.5,band:.2,goalF:.5,goalBand:.2},Za,Bn,xu,Li,W0=null,Kd=new Map,nS=new _r,zc=matchMedia("(pointer: coarse)").matches,Bc=navigator.deviceMemory&&navigator.deviceMemory<4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<4,Jc=matchMedia("(prefers-reduced-motion: reduce)").matches,Tn=Bc?0:zc?1:2,Js=location.search,xn={post:Tn>=1&&!/nopost/.test(Js),ambient:Tn>=1&&!Jc,shadow:[1024,1536,2048][Tn],idleFps:Tn===0?30:60,msaa:Tn===2?4:2,dust:Tn===2},Qs={value:0},hi={value:0},q0={value:1},on=(i,e,t)=>Math.max(e,Math.min(t,i)),Sn=(i,e,t)=>i+(e-i)*t,Or=i=>1-Math.pow(1-i,3),so=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Br=i=>1+(1.9+1)*Math.pow(i-1,3)+1.9*Math.pow(i-1,2),wu=(i,e,t)=>{let n=on((t-i)/(e-i),0,1);return n*n*(3-2*n)},wn=null,Ga=0;function ji(i,e){if(!wn)return 0;let t=Ga-1,n=Math.min(t,Math.max(0,i/1e3*t)),s=Math.min(t,Math.max(0,e/1e3*t)),r=Math.min(t-1,Math.floor(n)),a=Math.min(t-1,Math.floor(s)),o=n-r,c=s-a,l=wn[a*Ga+r],u=wn[a*Ga+r+1],f=wn[(a+1)*Ga+r],h=wn[(a+1)*Ga+r+1];return(l*(1-o)+u*o)*(1-c)+(f*(1-o)+h*o)*c}var Ki=(i,e)=>ji(i/Bt+500,e/Bt+500),Es=i=>Ct+Ki(i.x,i.z),Qt=(i,e,t=0)=>new C((i-500)*Bt,t+ji(i,e),(e-500)*Bt),ht=(i,e)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)};function hp(i){if(Kd.has(i))return Kd.get(i);let e=new Promise(t=>nS.load(i,n=>{n.colorSpace=Wt,n.anisotropy=Math.min(8,Bu),t(n)},void 0,()=>t(null)));return Kd.set(i,e),e}function no(i,{Kind:e=et,wait:t="#e9dcbf",hide:n=!1,...s}={}){let r=new e({color:t,...s});return n&&(r.visible=!1),hp(i).then(a=>{a&&(r.map=a,r.color.set("#ffffff"),r.visible=!0,r.needsUpdate=!0,ct())}),r}var X0=i=>`img/cards/${i}.webp`,cn=()=>{try{let i=Jt&&Jt.fac?Jt.fac():1;return isFinite(i)?i:1}catch{return 1}},Mt=i=>new Xe(i);function Kn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new gr(n);return s.colorSpace=Wt,s.anisotropy=4,s}var y0=null,ro=()=>y0||(y0=Kn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})),Zt=new Set,up=!1,Va=0,Lc=[],iS=2,Au=!1,ka=0,fp=0,dp=0,M0=0,Xc=!0,S0=0,Dr=1,Yd=0,Ru=[],Gc=0,uu=0,pp=0,_u=0;function ct(){!up&&wt&&!Au&&(up=!0,requestAnimationFrame(sS))}function sS(i){if(up=!1,Au){Va=0;return}let e=Va?i-Va:1e3/60,t=Math.min(.05,e/1e3);Va=i,e>3&&e<60&&(Ru.push(e),Ru.length>=90&&aS());let n=!1,s=Zt.size>0;for(let a of[...Zt])a(t)?n=!0:Zt.delete(a);if(mp(t)&&(n=!0),hE(t),vt.update(t)&&(n=!0),$a.length&&(n=!0),!n&&Gc){let a=Gc;Gc=0,cS(a)}if(Yd=n?0:(Yd+1)%Dr,!(i<dp&&(M0=(M0+1)%2)===1)&&(n||!xn.ambient||Yd===0)){let a=ka?Math.min(.08,(i-ka)/1e3):t;!n&&ka&&i-ka<200&&(pp+=i-ka,_u++),fp+=xn.ambient?a:t,db(fp),wt.shadowMap.enabled&&(wt.shadowMap.needsUpdate=Xc||s||n&&Zt.size>0||S0%4===0),Xc=!1,S0++,j0(),ka=i,n&&oS(t)}WS(),vu&&rS(i,e),n||xn.ambient?ct():Va=0}var vu=/fps/.test(Js)?Object.assign(document.createElement("div"),{style:"position:fixed;left:6px;bottom:6px;z-index:99;font:700 12px/1.3 monospace;color:#fff;background:#000a;padding:4px 7px;border-radius:6px;pointer-events:none;white-space:pre"}):null,Jd=0,Dc=0,fu=0;function rS(i,e){vu.isConnected||document.body.appendChild(vu),Jd++,fu=Math.max(fu,e),Dc||(Dc=i),i-Dc>=1e3&&(vu.textContent=`${Math.round(Jd*1e3/(i-Dc))} img/s \xB7 pire ${Math.round(fu)} ms
pixels \xD7${wt.getPixelRatio()} \xB7 repos 1/${Dr}`,Jd=0,Dc=i,fu=0)}function aS(){let i=Ru.slice().sort((s,r)=>s-r),e=i[Math.floor(i.length*.2)];Ru=[];let t=Math.max(1,Math.round(1e3/xn.idleFps/e)),n=_u>30&&pp/_u>e*t*1.35;Dr=Math.min(3,n?Math.max(t+1,Dr):Math.max(t,Dr===t+1?Dr:t)),pp=0,_u=0}function j0(){Cn?Cn.render():wt.render(Ke,ot)}function oS(i){if(Lc.push(i),Lc.length<90)return;let e=Lc.reduce((t,n)=>t+n,0)/Lc.length;if(Lc=[],uu=e>1/42?uu+1:0,uu>=2){uu=0;let t=wt.getPixelRatio();t>1.01?Gc=Math.max(1,+(t-.2).toFixed(2)):ws.length&&ws[0].enabled&&ws.forEach(n=>{n.enabled=!1})}}function cS(i){wt.setPixelRatio(i),Cn&&Cn.setPixelRatio(i),Su()}function ei(i,e,t){return new Promise(n=>{if(i<=0){e(1),t&&t(),n(),ct();return}let s=0;Zt.add(r=>(s=Math.min(1,s+r/i),e(s),s>=1?(t&&t(),n(),!1):!0)),ct()})}var jn=(i,e)=>setTimeout(e,i*1e3),lt={tx:0,tz:.4,dist:16,pol:.62,az:0},st={...lt},Ni=null,Qn=0,_n="overview",As=5.5,Vc=0;function ao(i){let e=zi.degToRad(ot.fov),t=2*Math.atan(Math.tan(e/2)*ot.aspect);return i/Math.sin(Math.min(e,t)/2)}function oo(){let i=Math.PI*2;return Math.round(lt.az/i)*i}function Hu(){let i=ot.aspect<.9;Object.assign(st,{tx:0,tz:i?1.35:1.45,pol:i?.52:.6,az:oo(),dist:ao(i?6.6:7.05)})}function co(i){let e=ku(i),t=ot.aspect<.9;Object.assign(st,{tx:e.x,tz:e.z+(t?.55:.35),pol:t?.62:.74,az:oo(),dist:ao(t?2.05:3.1)})}function Zs(i){cn()>0&&!Jc&&(Vc=Math.max(Vc,i),ct())}var K0=0;function mp(i){let e=1-Math.exp(-i*As),t=!1;for(let o of["tx","tz","dist","pol","az"]){let c=st[o]-lt[o];Math.abs(c)>(o==="dist"?.002:4e-4)?(lt[o]+=c*e,t=!0):lt[o]=st[o]}let n=Math.sin(lt.pol)*lt.dist,s=(wn?Ki(lt.tx,lt.tz)*.8:0)+K0;ot.position.set(lt.tx+n*Math.sin(lt.az),s+Math.cos(lt.pol)*lt.dist,lt.tz+n*Math.cos(lt.az));let r=Ct+(wn?Ki(ot.position.x,ot.position.z):0)+.05+.08*on(1.6-lt.dist,0,1);ot.position.y<r&&(ot.position.y=r),ot.lookAt(lt.tx,s,lt.tz);let a=lt.dist<1.6?.03:.1;if(ot.near!==a&&(ot.near=a,ot.updateProjectionMatrix()),Vc>5e-4){let o=Vc*lt.dist*.012;ot.position.x+=(Math.random()-.5)*o,ot.position.y+=(Math.random()-.5)*o,ot.position.z+=(Math.random()-.5)*o,Vc*=Math.exp(-i*9),t=!0}return t}var lS=1,hS=30,Zd=i=>1.12+.16*on((3.4-i)/2.2,0,1);function uS(){let i=new Map,e=null,t=null,n=!1,s=()=>2*lt.dist*Math.tan(zi.degToRad(ot.fov)/2)/Hn.clientHeight,r=()=>{Qn=performance.now()+9e3,_n="free",As=7,Rs(!0)},a=(x,m)=>{let g=s(),b=Math.cos(st.az),y=Math.sin(st.az),v=-x*g,E=-m*g/Math.max(.45,Math.cos(st.pol));st.tx=on(st.tx+v*b+E*y,-9,9),st.tz=on(st.tz-v*y+E*b,-9,10)},o=new cc,c=new ye,l=new ii(new C(0,1,0),0),u=new C,f=(x,m)=>{let g=Hn.getBoundingClientRect();return c.set((x-g.left)/g.width*2-1,-((m-g.top)/g.height)*2+1),ot.updateMatrixWorld(),o.setFromCamera(c,ot),l.constant=-(Ct+(wn?Ki(lt.tx,lt.tz):0)),o.ray.intersectPlane(l,u)?u:null},h=(x,m,g)=>{let b=st.dist,y=on(b*x,lS,hS),v=y/b;st.dist=y;let E=m!=null&&f(m,g);E&&Math.hypot(E.x-st.tx,E.z-st.tz)<12&&(st.tx=on(st.tx+(E.x-st.tx)*(1-v),-9,9),st.tz=on(st.tz+(E.z-st.tz)*(1-v),-9,10)),st.pol=Math.min(st.pol,Zd(st.dist))},d=()=>{if(n)return;n=!0;try{if(localStorage.getItem("maury-cam-hint"))return;localStorage.setItem("maury-cam-hint","1")}catch{return}let x=document.createElement("div");x.className="camhint",x.innerHTML=zc?"<b>Pince</b> pour zoomer \xB7 <b>tourne 2 doigts</b> pour pivoter \xB7 <b>glisse 2 doigts</b> vers le haut pour incliner \xB7 <b>double-tape</b> pour zoomer ici":"<b>Molette</b> pour zoomer \xB7 <b>clic droit</b> (ou Maj) + glisser pour tourner et incliner \xB7 <b>double-clic</b> pour zoomer ici",document.body.appendChild(x),setTimeout(()=>x.classList.add("out"),6500),setTimeout(()=>x.remove(),7300)};Hn.addEventListener("pointerdown",x=>{Hn.setPointerCapture(x.pointerId),i.set(x.pointerId,{x:x.clientX,y:x.clientY,b:x.button}),i.size===1?e={x:x.clientX,y:x.clientY,t:x.timeStamp,multi:!1,moved:0}:e&&(e.multi=!0),r(),d()}),Hn.addEventListener("pointermove",x=>{if(!i.has(x.pointerId))return;let m=i.get(x.pointerId),g=x.clientX-m.x,b=x.clientY-m.y;if(e&&i.size===1&&(e.moved=Math.max(e.moved,Math.hypot(x.clientX-e.x,x.clientY-e.y))),i.size===1)m.b===2||x.shiftKey?(st.az-=g*.006,st.pol=on(st.pol-b*.004,.18,Zd(st.dist))):a(g,b);else if(i.size===2){let[y,v]=[...i.values()],E={d:Math.hypot(y.x-v.x,y.y-v.y),ang:Math.atan2(v.y-y.y,v.x-y.x),my:(y.y+v.y)/2};m.x=x.clientX,m.y=x.clientY;let[M,_]=[...i.values()],S={d:Math.hypot(M.x-_.x,M.y-_.y),ang:Math.atan2(_.y-M.y,_.x-M.x),mx:(M.x+_.x)/2,my:(M.y+_.y)/2};E.d>10&&S.d>10&&h(E.d/S.d,S.mx,S.my);let L=S.ang-E.ang;L>Math.PI&&(L-=2*Math.PI),L<-Math.PI&&(L+=2*Math.PI),st.az-=L,st.pol=on(st.pol-(S.my-E.my)*.003,.18,Zd(st.dist)),r(),ct();return}m.x=x.clientX,m.y=x.clientY,r(),ct()});let p=x=>{if(!i.has(x.pointerId)||(i.delete(x.pointerId),i.size||!e))return;let m=x.timeStamp,g=e;if(e=null,x.type!=="pointerup"||g.multi||g.moved>12||m-g.t>320){t=null;return}t&&m-t.t<340&&Math.hypot(x.clientX-t.x,x.clientY-t.y)<45?(t=null,h(.45,x.clientX,x.clientY),r(),ct()):t={x:x.clientX,y:x.clientY,t:m}};Hn.addEventListener("pointerup",p),Hn.addEventListener("pointercancel",p),Hn.addEventListener("wheel",x=>{x.preventDefault(),h(Math.exp(on(x.deltaY,-120,120)*.0016),x.clientX,x.clientY),r(),ct()},{passive:!1}),Hn.addEventListener("contextmenu",x=>x.preventDefault()),ze._gest={zoomAt:h,groundAt:f}}function Rs(i){let e=document.getElementById("recenter");e&&(e.hidden=!i)}var fS=`
uniform float uTime; uniform float uNight; uniform float uCloud; varying vec3 vWP;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= .5; } return s; }`;function Y0(i,e){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:Qs,uNight:hi,uCloud:q0}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+fS).replace("#include <map_fragment>",`#include <map_fragment>
  float waterGlow = 0.;
  ${e?`#ifdef USE_MAP
  float wm = 1. - smoothstep(.05, .14, distance(sampledDiffuseColor.rgb, vec3(.026, .33, .61)));
  vec2 q = vWP.xz * 5.5;
  float c1 = vn(q + vec2(uTime * .45, uTime * .25)), c2 = vn(q * 1.6 - vec2(uTime * .3, -uTime * .38));
  float caus = pow(clamp(1. - abs(c1 - c2), 0., 1.), 9.);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (.88 + .3 * c1), wm);
  waterGlow = wm * caus;
  #endif`:""}
  float cl = smoothstep(.52, .8, fbm(vWP.xz * .1 + uTime * vec2(.011, .004)));
  diffuseColor.rgb *= 1. - cl * .2 * uCloud;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += waterGlow * vec3(.55, .85, 1.) * (.4 + uNight * .5);`)},i.customProgramCacheKey=()=>e?"boardW":"boardT",i}function dS(){return Kn(1024,1024,i=>{i.fillStyle="#5a321b",i.fillRect(0,0,1024,1024);let e=(t=>()=>(t=t*16807%2147483647)/2147483647)(7);for(let t=0;t<4;t++){let n=t*256,s=.9+e()*.2;i.fillStyle=`rgba(${Math.round(110*s)},${Math.round(64*s)},${Math.round(34*s)},1)`,i.fillRect(0,n,1024,256);for(let r=0;r<140;r++){let a=n+e()*256,o=.05+e()*.12,c=1+e()*3,l=e()*6,u=2+e()*5;i.strokeStyle=e()<.5?`rgba(40,20,8,${o})`:`rgba(170,110,60,${o*.7})`,i.lineWidth=c,i.beginPath();for(let f=0;f<=1024;f+=32){let h=a+Math.sin(f/160+l)*u;f?i.lineTo(f,h):i.moveTo(f,h)}i.stroke()}i.fillStyle="rgba(20,10,4,.55)",i.fillRect(0,n,1024,3)}})}var gp,Cu,Ep={};function J0(i){let e=i.attributes.position,t=new Float32Array(e.count*2);for(let n=0;n<e.count;n++)t[2*n]=e.getX(n)/kn+.5,t[2*n+1]=.5-e.getZ(n)/kn;i.setAttribute("uv",new At(t,2))}function pS(){Ke=new dr,Ke.background=new Xe("#140b07"),Ke.fog=new Do("#140b07",24,56);let i=new Na(wt);Ke.environment=i.fromScene(new iu,.04).texture,i.dispose(),Ke.environmentIntensity=.45,Za=new nc("#fff1dc","#5a3a22",1),Ke.add(Za),Bn=new Vs("#ffe2bd",2.3),Bn.position.set(-5.5,12,7.5),Bn.target.position.set(0,0,0),Bn.castShadow=!0,Bn.shadow.mapSize.set(xn.shadow,xn.shadow),Object.assign(Bn.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:2,far:32}),Bn.shadow.bias=-5e-4,Bn.shadow.normalBias=.02,Bn.shadow.radius=4,Ke.add(Bn,Bn.target),xu=new Vs("#9db4ff",.45),xu.position.set(6,5,-9),Ke.add(xu),Li=new ms("#ff3b30",0,7,2),Li.position.set(0,1,0),Ke.add(Li);let e=dS();e.wrapS=e.wrapT=Ai,e.repeat.set(5,5);let t=new we(new dn(90,90),new et({map:e,color:"#d8bea4",roughness:.62,metalness:0}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,Ke.add(t);let n=new we(new oi(kn+.08,Ya,kn+.08,3,.045),new et({color:"#22170f",roughness:.45,metalness:.1}));n.position.y=Ya/2,n.castShadow=!0,n.receiveShadow=!0,Ke.add(n),gp=Y0(new et({color:"#7f9446",roughness:.82,metalness:0}),!0);let s=wn?Tn===2?220:Tn===1?160:100:1,r=new dn(kn,kn,s,s);if(r.rotateX(-Math.PI/2),wn){let h=r.attributes.position;for(let d=0;d<h.count;d++)h.setY(d,Ki(h.getX(d),h.getZ(d)));r.computeVertexNormals()}let a=new we(r,gp);a.position.y=Ya+8e-4,a.receiveShadow=!0,a.castShadow=!!wn,Ke.add(a),ze.boardMesh=a,wn&&mS();let o=230*Mi,c=36*Mi,l=h=>no(`img/ui/tranche_${h}.webp`,{wait:"#5b8fc4",roughness:.55}),u=new et({color:"#20160f"}),f=new we(new yt(o,c,o),[l("riviere"),l("cafe"),no("img/ui/boite_logo.webp",{wait:"#5b8fc4",roughness:.5}),u,l("village"),l("collines")]);f.position.set(kn/2+4.4,c/2,-kn/2-3.6),f.rotation.y=-.42,f.castShadow=!0,f.receiveShadow=!0,Ke.add(f),_S()}function mS(){let e=[],t=[],n=[],s=Mt("#6d8a3c"),r=Mt("#8b5d38"),a=Mt("#4b2f1c"),o=Mt("#a08262"),c=[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]];for(let[f,h,d,p]of c){let x=e.length/3;for(let m=0;m<=160;m++){let g=m/160,b=(f+(d-f)*g)*kn/2,y=(h+(p-h)*g)*kn/2,v=Ki(b*.999,y*.999),E=Ct+v,M=.5+.5*Math.sin(m*.21+f*3)*Math.sin(m*.07+h);for(let[_,S]of[[E+8e-4,s],[E-.012,s.clone().lerp(r,.7)],[Math.max(Ya*.5,E-v*.45-.02),r.clone().lerp(o,M*.35)],[Ya*.5,a]])e.push(b,_,y),t.push(S.r,S.g,S.b)}for(let m=0;m<160;m++)for(let g=0;g<3;g++){let b=x+m*4+g,y=b+4;n.push(b,y,b+1,y,y+1,b+1)}}let l=new pt;l.setAttribute("position",new Ye(e,3)),l.setAttribute("color",new Ye(t,3)),l.setIndex(n),l.computeVertexNormals();let u=new we(l,new et({vertexColors:!0,roughness:.95,side:Kt}));u.castShadow=!0,u.receiveShadow=!0,Ke.add(u)}function gS(){Cu=Y0(new et({color:"#e9dcbf",roughness:.62,metalness:0}),!1);for(let[i,e]of Object.entries(Sp)){if(i[0]==="_")continue;let t=new Ci(e.p.map(([o,c])=>new ye((o-500)*Bt,-(c-500)*Bt))),n=new zs(t,{depth:z0,bevelEnabled:!0,bevelThickness:op,bevelSize:.005,bevelSegments:2,curveSegments:4});n.rotateX(-Math.PI/2),n.translate(0,op,0),J0(n),n.computeVertexNormals();let s=new we(n,Cu),r=0,a=0;for(let[o,c]of e.p)r+=o,a+=c;r/=e.p.length,a/=e.p.length,s.userData.base=Ct+ji(r,a),s.position.y=s.userData.base,s.castShadow=!0,s.receiveShadow=!0,Ke.add(s),Ep[i]=s}}var Nc=kn/425,Xa=(i,e)=>[(i/10-500)*Bt,(e/10-500)*Bt],yu={};function bS(){if(!It)return;let i=[],e=[],t=[],n=["#c8673f","#b95a37","#d27a4c","#a94f33","#c06a49","#b86343"].map(A=>Mt(A)),s=Mt("#efe2c8"),r=Mt("#b9a587"),a=Mt("#e6d6b8"),o=(A,X,k,K,re,J)=>{let Z=X[0]-A[0],$=X[1]-A[1],ve=X[2]-A[2],F=k[0]-A[0],D=k[1]-A[1],O=k[2]-A[2],B=$*O-ve*D,z=ve*F-Z*O,q=Z*D-$*F,V=Math.hypot(B,z,q)||1;B/=V,z/=V,q/=V;for(let[ie,ae]of[[A,K],[X,re],[k,J||re]])i.push(ie[0],ie[1],ie[2]),e.push(B,z,q),t.push(ae.r,ae.g,ae.b)},c=(A,X,k,K,re,J)=>{o(A,X,k,re,re,J),o(A,k,K,re,J,J)},l=[],u=It.spots||{},f=(A,X,k=0)=>!(vp(A,X,k)||u.tours&&Math.hypot(A-u.tours[0],X-u.tours[1])<34)&&yp(A,X,k);It.h&&It.h.length?iE(f):It.b.forEach((A,X)=>{let k=[];for(let V=1;V<A.length;V+=2)k.push(Xa(A[V],A[V+1]));let K=9,re=0,J=0,Z=0;for(let V=1;V<A.length;V+=2){let ie=ji(A[V]/10,A[V+1]/10);K=Math.min(K,ie),re=Math.max(re,ie),J+=A[V]/10,Z+=A[V+1]/10}if(!f(J/k.length,Z/k.length))return;let $=A[0]/10*Nc,ve=Ct+K-.006,F=Ct+re+$,D=i.length,O=0;for(let V=0;V<k.length;V++){let ie=k[V],ae=k[(V+1)%k.length];O+=ie[0]*ae[1]-ae[0]*ie[1]}O<0&&(k=k.reverse());let B=n[X%n.length].clone().multiplyScalar(.92+ht(X,4)*.16);for(let V=0;V<k.length;V++){let ie=k[V],ae=k[(V+1)%k.length];c([ae[0],ve,ae[1]],[ie[0],ve,ie[1]],[ie[0],F,ie[1]],[ae[0],F,ae[1]],r,s)}let z=Math.abs(O)/2;if(k.length===4&&z<11*Nc*(11*Nc)){let V=Math.hypot(k[1][0]-k[0][0],k[1][1]-k[0][1]),ie=Math.hypot(k[2][0]-k[1][0],k[2][1]-k[1][1]),ae=V>=ie?0:1,te=be=>k[(be+ae)%4],ce=(be,W)=>[(be[0]+W[0])/2,(be[1]+W[1])/2],ee=ce(te(3),te(0)),pe=ce(te(1),te(2)),Ee=Math.min(V,ie)*.42,he=F+Ee,le=(be,W)=>[be[0],W,be[1]];c(le(te(0),F),le(te(1),F),le(pe,he),le(ee,he),B.clone().multiplyScalar(.86),B),c(le(te(2),F),le(te(3),F),le(ee,he),le(pe,he),B.clone().multiplyScalar(1.05),B.clone().multiplyScalar(1.12)),o(le(te(3),F),le(te(0),F),le(ee,he),a,a,a),o(le(te(1),F),le(te(2),F),le(pe,he),a,a,a)}else{let V=k.map(ae=>new ye(ae[0],ae[1])),ie=mi.triangulateShape(V,[]);for(let[ae,te,ce]of ie)o([k[ae][0],F,k[ae][1]],[k[ce][0],F,k[ce][1]],[k[te][0],F,k[te][1]],B,B,B)}for(let V=D;V<i.length;V+=3)l.push(ve+.006)});let h=new pt;h.setAttribute("position",new Ye(i,3)),h.setAttribute("normal",new Ye(e,3)),h.setAttribute("color",new Ye(t,3)),h.setAttribute("bb",new Ye(l,1));let d=h.attributes.position,p=h.attributes.normal;for(let A=0;A<d.count;A+=3)if(p.getY(A)<-.5){for(let k=0;k<3;k++)p.setXYZ(A+k,-p.getX(A+k),-p.getY(A+k),-p.getZ(A+k));let X=[d.getX(A+1),d.getY(A+1),d.getZ(A+1)];d.setXYZ(A+1,d.getX(A+2),d.getY(A+2),d.getZ(A+2)),d.setXYZ(A+2,...X)}let x=new et({vertexColors:!0,roughness:.78,metalness:0});if(x.onBeforeCompile=A=>{Object.assign(A.uniforms,{uNight:hi,uMM:{value:Nc}}),A.vertexShader=`attribute float bb; varying float vBB; varying vec3 vHP; varying vec3 vHN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHP = position; vHN = normal; vBB = bb;`),A.fragmentShader=`uniform float uNight, uMM; varying float vBB; varying vec3 vHP; varying vec3 vHN;
float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float isWall = 1. - step(.35, abs(vHN.y));
        vec2 dirW = normalize(vec2(-vHN.z, vHN.x) + 1e-5);
        float u = dot(vHP.xz, dirW) / (uMM * .95), v = (vHP.y - vBB) / uMM;
        vec2 cell = vec2(floor(u), floor(dot(vHP.xz, vec2(vHN.x, vHN.z)) / uMM * 3.));
        float win = isWall * step(.28, fract(u)) * step(fract(u), .72) * step(.42, v) * step(v, .9);
        float lit = step(.48, hh(cell + floor(vHP.y / uMM * .3)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .29, .36), win * .85);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`)},!(It.h&&It.h.length)){let A=new we(h,x);A.castShadow=!0,A.receiveShadow=!0,Ke.add(A),yu.houses=A}let m=It.spots||{},g=It.t.filter(([A,X])=>!(m.tours&&Math.hypot(A/10-m.tours[0],X/10-m.tours[1])<30)&&yp(A/10,X/10,1)&&!vp(A/10,X/10,1)),b=g.length,y=new Sa(1,Tn===0?0:1);y.scale(1,.82,1);let v=new nn(.2,.26,1,6,1);v.translate(0,.5,0);let E=new et({roughness:.72,metalness:0,flatShading:Tn===0});xn.ambient&&(E.onBeforeCompile=A=>{A.uniforms.uTime=Qs,A.vertexShader=`uniform float uTime;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 ip = instanceMatrix[3].xz; float sw = sin(uTime * 1.4 + ip.x * 2.3 + ip.y * 1.7) * .09 + sin(uTime * 2.3 + ip.x * 5.) * .04;
        transformed.x += sw * (position.y + .8); transformed.z += sw * .6 * (position.y + .8);
      #endif`)});let M=new fn(y,E,b),_=new fn(v,new et({color:"#6b4a2e",roughness:.9}),b),S=new rt,L=new Ft,P=new Nn,N=new Xe;for(let A=0;A<b;A++){let[X,k,K,re]=g[A],[J,Z]=Xa(X,k),$=K/10*Bt*1.18*(.9+ht(A,11)*.25),ve=Ct+ji(X/10,k/10),F=$*(.9+ht(A,12)*.5);P.set(0,ht(A,13)*6.28,0),L.setFromEuler(P),S.compose(new C(J,ve+F+$*.62,Z),L,new C($,$*(.95+ht(A,14)*.3),$)),M.setMatrixAt(A,S),S.compose(new C(J,ve-.01,Z),L,new C($*.55,F+$*.3+.01,$*.55)),_.setMatrixAt(A,S),N.set("#"+re);let D={};N.getHSL(D),N.setHSL(D.h+(ht(A,15)-.5)*.06,Math.min(1,D.s*.92),Math.min(.42,D.l*(.86+ht(A,16)*.3))),M.setColorAt(A,N)}for(let A of[M,_])A.castShadow=!0,A.receiveShadow=!0,A.instanceMatrix.needsUpdate=!0,Ke.add(A);M.instanceColor.needsUpdate=!0,yu.trees=M;let G=.55*Nc,se=[];for(let A of It.r){let X=re=>{let J=[],Z=re.length/2;for(let $=0;$<Z;$++){let[ve,F]=Xa(re[2*$],re[2*$+1]),[D,O]=Xa(re[(2*$+2)%re.length],re[(2*$+3)%re.length]),B=wn?Math.max(1,Math.ceil(Math.hypot(D-ve,O-F)/.06)):1;for(let z=0;z<B;z++)J.push(new ye(ve+(D-ve)*z/B,-(F+(O-F)*z/B)))}return J},k=new Ci(X(A[0]));for(let re=1;re<A.length;re++)k.holes.push(new ks(X(A[re])));let K=new zs(k,{depth:G*.4,bevelEnabled:!0,bevelThickness:G*.3,bevelSize:G*.5,bevelSegments:1,curveSegments:2});K.rotateX(-Math.PI/2),K.translate(0,G*.3,0),se.push(K)}if(se.length){let A=xS(se);if(J0(A),wn){let k=A.attributes.position;for(let K=0;K<k.count;K++)k.setY(K,k.getY(K)+Ki(k.getX(K),k.getZ(K)))}A.computeVertexNormals();let X=new we(A,Cu);X.position.y=Ct-G*.25,X.receiveShadow=!0,X.castShadow=!0,Ke.add(X),yu.road=X}}function xS(i){let e=0;for(let r of i)e+=r.index?r.index.count:r.attributes.position.count;let t=new Float32Array(e*3),n=0;for(let r of i){let a=r.index?r.toNonIndexed():r,o=a.attributes.position.array;t.set(o,n),n+=o.length}let s=new pt;return s.setAttribute("position",new At(t,3)),s}function E0(i){W0=i;for(let e of[gp,Cu])e.map=i,e.color.set("#ffffff"),e.needsUpdate=!0;ct()}var Z0=[];function _S(){let i=["#ffb347","#ff7aa2","#ffd27a","#7fd6ff","#ff9a5a","#ffe8b0","#b892ff"];for(let e=0;e<(Tn===2?34:22);e++){let t=e/34*Math.PI*2+ht(e,1)*.5,n=26+ht(e,2)*12,s=new rs(new Oi({map:ro(),color:i[e%i.length],transparent:!0,opacity:.5,depthWrite:!1,blending:Rn,fog:!1}));s.position.set(Math.cos(t)*n,2+ht(e,3)*9,Math.sin(t)*n);let r=1.6+ht(e,4)*3.2;s.scale.set(r,r,1),s.userData={ph:ht(e,5)*6.28,sp:.4+ht(e,6)*.9,base:.35+ht(e,7)*.4},Ke.add(s),Z0.push(s)}}var Pu=[];function vS(i,e,t=512,n=160,s=86){return Kn(t,n,r=>{r.fillStyle="rgba(14,8,6,.72)";let a=26;r.beginPath(),r.roundRect(8,8,t-16,n-16,a),r.fill(),r.lineWidth=5,r.strokeStyle=e,r.shadowColor=e,r.shadowBlur=18,r.stroke(),r.font=`400 ${s}px "Lilita One", sans-serif`,r.textAlign="center",r.textBaseline="middle";for(let[o,c]of[[28,.9],[12,1],[0,1]])r.shadowBlur=o,r.fillStyle=o?e:"#fff8ee",r.globalAlpha=c,r.fillText(i,t/2,n/2+6)})}function yS(){let i=[[37,"DYONISOS","#ff4fb4"],[60,"SARO'S","#ff9a3c"],[61,"O'SAM","#39e6d0"],[59,"CHEZ MAURY","#ffd34a",1.5],["hosp","H\xD4PITAL","#ff4b4b"],["comico","COMICO","#5aa8ff"]];for(let[e,t,n,s]of i){let r=e==="hosp"?Lt.hosp:e==="comico"?Lt.comico:Lt.pos[e];if(!r)continue;let a=new Oi({map:vS(t,n,s?640:512,160,s?84:80),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),o=new rs(a),c=(s?.95:.66)*1;o.scale.set(c,c*160/(s?640:512),1);let l=e===59&&It&&It.spots&&It.spots.cafe;o.position.copy(l?Qt(l[0],l[1]-4,Ct+.5):Qt(r[0],r[1]-(s?30:22),Ct+(s?.42:.34))),o.renderOrder=4,o.userData={base:o.position.y,ph:ht(Pu.length,8)*6,col:Mt(n),big:!!s},Ke.add(o),Pu.push(o)}}var ja=null;function MS(){let i=(Sp._lights||[]).filter(([o,c])=>yp(o,c)&&!vp(o,c));if(!i.length)return;let e=new pt,t=new Float32Array(i.length*3),n=new Float32Array(i.length),s=new Float32Array(i.length*3),r=[[1,.7,.32],[1,.58,.22],[1,.8,.48],[.95,.5,.2]];i.forEach(([o,c],l)=>{let u=Qt(o,c,Ct+.07);t.set([u.x,u.y,u.z],l*3),n[l]=ht(l,30)*6.28,s.set(r[l%4],l*3)}),e.setAttribute("position",new At(t,3)),e.setAttribute("ph",new At(n,1)),e.setAttribute("pcol",new At(s,3));let a=new Gt({uniforms:{uTime:Qs,uNight:hi,uScale:{value:600},map:{value:ro()}},vertexShader:`attribute float ph; attribute vec3 pcol; uniform float uTime, uNight, uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        float on = smoothstep(.25 + fract(ph * 3.1) * .45, .4 + fract(ph * 3.1) * .45, uNight);
        float fl = .85 + .15 * sin(uTime * (1.5 + fract(ph * 7.) * 2.) + ph * 9.);
        vA = on * fl; vC = pcol * 2.3; gl_PointSize = uScale * .06 / -mv.z; }`,fragmentShader:`uniform sampler2D map; varying vec3 vC; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:Rn});ja=new Hs(e,a),ja.frustumCulled=!1,ja.renderOrder=3,Ke.add(ja)}var du=[{key:Mt("#ffe6c4"),ki:2.35,kp:[-5.5,12,7.5],sky:Mt("#fff1dc"),gnd:Mt("#5a3a22"),hi:1,env:.45,rim:.45,bg:Mt("#170d08"),exp:1},{key:Mt("#ffa860"),ki:2.15,kp:[-9,6.5,4],sky:Mt("#ffcf9e"),gnd:Mt("#4a2416"),hi:.85,env:.38,rim:.7,bg:Mt("#1c0b0a"),exp:1},{key:Mt("#86a0ff"),ki:.62,kp:[6.5,13,5],sky:Mt("#4f5ca8"),gnd:Mt("#120c1c"),hi:.36,env:.1,rim:1.1,bg:Mt("#06060d"),exp:.92}],jc=0,A2=new Xe;function Kc(i){Xc=!0,hi.value=i,q0.value=1-.8*i;let[e,t,n]=i<.5?[du[0],du[1],i*2]:[du[1],du[2],(i-.5)*2];Bn.color.lerpColors(e.key,t.key,n),Bn.intensity=Sn(e.ki,t.ki,n),Bn.position.set(Sn(e.kp[0],t.kp[0],n),Sn(e.kp[1],t.kp[1],n),Sn(e.kp[2],t.kp[2],n)),Za.color.lerpColors(e.sky,t.sky,n),Za.groundColor.lerpColors(e.gnd,t.gnd,n),Za.intensity=Sn(e.hi,t.hi,n),xu.intensity=Sn(e.rim,t.rim,n),Ke.environmentIntensity=Sn(e.env,t.env,n),wt.toneMappingExposure=Sn(e.exp,t.exp,n),Ke.background.lerpColors(e.bg,t.bg,n),Ke.fog.color.copy(Ke.background);for(let s of Pu)s.userData.glow=Sn(1.05,2.8,wu(.35,1,i));for(let[s,r,a]of Mu)s.emissiveIntensity=(a||0)+r*wu(.3,.9,i);Fr&&(Fr.uniforms.uNight.value=i)}function $0(i,e){if(bn&&!e||(i=on(i,0,.92),Math.abs(i-jc)<.01))return;let t=hi.value;if(jc=i,cn()===0||Jc){Kc(i);return}ei(3.5,n=>Kc(Sn(t,i,so(n))))}var Iu=class{constructor(e,t){this.n=e,this.add=t,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.a0=new Float32Array(e),this.geo=new pt;for(let[n,s,r]of[["position",this.pos,3],["pcol",this.col,3],["psize",this.size,1],["palpha",this.alpha,1]]){let a=new At(s,r);a.setUsage(Jh),this.geo.setAttribute(n,a)}this.mat=new Gt({uniforms:{uScale:{value:600},map:{value:ro()}},vertexShader:`attribute vec3 pcol; attribute float psize; attribute float palpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = psize * uScale / -mv.z; vC = pcol; vA = palpha; }`,fragmentShader:`uniform sampler2D map; varying vec3 vC; varying float vA;
        void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,blending:t?Rn:Ws}),this.points=new Hs(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=6,this.alive=0,this.cursor=0}emit(e){let t=e.n||10,n=Mt(e.color||"#ffd34a"),s=e.hdr||1;for(let r=0;r<t;r++){let a=-1;for(let h=0;h<this.n;h++){let d=(this.cursor+h)%this.n;if(this.life[d]<=0){a=d;break}}a<0&&(a=this.cursor),this.cursor=(a+1)%this.n;let o=(e.speed||1)*(.4+Math.random()*.8),c=Math.random()*Math.PI*2,u=(e.up==null?.6:e.up)+(Math.random()-.5)*(e.spreadY||.8);this.pos.set([e.at.x+(Math.random()-.5)*(e.r||.05),e.at.y+(Math.random()-.5)*(e.r||.05)*.4,e.at.z+(Math.random()-.5)*(e.r||.05)],a*3),this.vel.set([Math.cos(c)*o*(e.flat||1),u*o*(e.vy||1),Math.sin(c)*o*(e.flat||1)],a*3);let f=e.palette?Mt(e.palette[r%e.palette.length]):n;this.col.set([f.r*s,f.g*s,f.b*s],a*3),this.max[a]=this.life[a]=(e.life||.9)*(.7+Math.random()*.6),this.s0[a]=(e.size||.08)*(.7+Math.random()*.6),this.s1[a]=e.size1!=null?e.size1*this.s0[a]/(e.size||.08):this.s0[a]*.2,this.grav[a]=e.grav==null?-2:e.grav,this.drag[a]=e.drag||1.6,this.a0[a]=e.alpha||1}this.alive=1,ct()}update(e){if(!this.alive)return!1;let t=0;for(let n=0;n<this.n;n++){if(this.life[n]<=0){this.alpha[n]&&(this.alpha[n]=0);continue}t=1,this.life[n]-=e;let s=1-Math.max(0,this.life[n])/this.max[n],r=Math.exp(-this.drag[n]*e);this.vel[n*3]*=r,this.vel[n*3+2]*=r,this.vel[n*3+1]=this.vel[n*3+1]*r+this.grav[n]*e;for(let o=0;o<3;o++)this.pos[n*3+o]+=this.vel[n*3+o]*e;let a=wn?Ct+Ki(this.pos[n*3],this.pos[n*3+2]):Ct;this.pos[n*3+1]<a&&(this.pos[n*3+1]=a,this.vel[n*3+1]*=-.3),this.size[n]=Sn(this.s0[n],this.s1[n],s),this.alpha[n]=this.a0[n]*(s<.1?s/.1:1-wu(.55,1,s))}for(let n of["position","psize","palpha","pcol"])this.geo.attributes[n].needsUpdate=!0;return this.alive=t,!!t}},bp=class{constructor(e){this.n=e,this.mesh=new fn(new dn(.075,.042),new et({side:Kt,roughness:.45,metalness:.25}),e),this.mesh.instanceMatrix.setUsage(Jh),this.mesh.frustumCulled=!1,this.mesh.count=e,this.p=[];for(let t=0;t<e;t++)this.p.push({life:0,pos:new C,vel:new C,ax:new C(1,0,0),ang:0,spin:0}),this.mesh.setColorAt(t,Mt("#fff"));this.m4=new rt,this.q=new Ft,this.zero=new C(0,0,0),this.one=new C(1,1,1);for(let t=0;t<e;t++)this.m4.compose(this.zero,this.q,new C(0,0,0)),this.mesh.setMatrixAt(t,this.m4);this.alive=0,this.cur=0,this.mesh.visible=!1}burst(e,t,n,s=1){for(let r=0;r<t;r++){let a=this.cur;this.cur=(this.cur+1)%this.n;let o=this.p[a];o.life=2.2+Math.random()*1.2,o.pos.copy(e);let c=Math.random()*Math.PI*2,l=(1+Math.random()*1.8)*s;o.vel.set(Math.cos(c)*l*.55,(2.6+Math.random()*2.2)*s,Math.sin(c)*l*.55),o.ax.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),o.ang=Math.random()*6,o.spin=6+Math.random()*10,this.mesh.setColorAt(a,Mt(n[r%n.length]))}this.mesh.instanceColor.needsUpdate=!0,this.alive=1,this.mesh.visible=!0,ct()}update(e){if(!this.alive)return!1;let t=0;for(let n=0;n<this.n;n++){let s=this.p[n];if(s.life<=0)continue;t=1,s.life-=e,s.vel.y-=4.2*e,s.vel.multiplyScalar(Math.exp(-1.9*e)),s.vel.y=Math.max(s.vel.y,-.55),s.pos.addScaledVector(s.vel,e),s.pos.x+=Math.sin(s.ang*.7)*e*.25;let r=(wn?Es(s.pos):Ct)+.005;s.pos.y<r&&(s.pos.y=r,s.vel.set(0,0,0),s.spin*=.9),s.ang+=s.spin*e,this.q.setFromAxisAngle(s.ax,s.ang);let a=s.life<.5?Math.max(0,s.life/.5):1;this.m4.compose(s.pos,this.q,this.one.clone().multiplyScalar(a)),this.mesh.setMatrixAt(n,this.m4),s.life<=0&&(this.m4.compose(this.zero,this.q,new C(0,0,0)),this.mesh.setMatrixAt(n,this.m4))}return this.mesh.instanceMatrix.needsUpdate=!0,this.alive=t,t||(this.mesh.visible=!1),!!t}},vt={glow:null,puff:null,conf:null,update(i){let e=!1;for(let t of[this.glow,this.puff,this.conf])t&&t.update(i)&&(e=!0);return e}},Q0=["#ffcf3a","#ff5a7a","#4fd1ff","#7cf08a","#ffffff","#c58bff","#ff8a3a"],St={},xp=0,T0=0;function SS(){let i=[[0,0],[.27,0],[.29,.03],[.27,.075],[.2,.1],[.15,.2],[.12,.32],[.105,.4],[.16,.43],[.165,.46],[.11,.48],[.13,.52],[.165,.58],[.17,.64],[.15,.7],[.1,.75],[0,.77]];return new Zo(i.map(([e,t])=>new ye(e*.86,t)),40)}var eb=()=>new et({color:"#f4c34a",metalness:.85,roughness:.28});var tb=/fig3d/.test(Js)?{Reda:"models/fig_reda.glb?v=2"}:{},w0=1.12,pu=null;function ES(i){let e=St[i],t=tb[i];!e||!t||e.fig3d||(e.fig3d="loading",pu||(pu=new cu,pu.setMeshoptDecoder(g0)),pu.load(t,n=>{let s=n.scene,r=new Wn().setFromObject(s),a=r.getSize(new C),o=r.getCenter(new C),c=w0/a.y;s.scale.setScalar(c),s.position.set(-o.x*c,-r.min.y*c+.058,-o.z*c),s.traverse(u=>{if(!u.isMesh)return;u.castShadow=!0;let f=u.material;f&&f.isMeshStandardMaterial&&(f.envMapIntensity=1,f.map&&(f.map.anisotropy=Math.min(8,wt.capabilities.getMaxAnisotropy())))});let l=new gt;l.add(s);for(let u of e.body.children)u.userData.keep||(u.visible=!1);for(let u of e.sp.children)u.visible=!1;if(e.body.add(l),e.fig=l,e.ticks=[],e.fig3d=!0,e.mauY=w0+.22,e.mau.position.y=e.mauY,e.coin=!1,n.animations&&n.animations.length){e.mixer=new oc(s),e.acts={},e.runW=0;for(let u of n.animations){let f=u.tracks.filter(p=>p.name.endsWith(".quaternion")||/^Hips\.position$/.test(p.name)),h=new ps(/run/i.test(u.name)?"run":u.name,u.duration,f),d=e.mixer.clipAction(h);d.setEffectiveWeight(0),d.play(),e.acts[h.name]=d}}ct()},void 0,()=>{e.fig3d="err"}))}var Fc=.28,mu=.075,$d=.38,Uc=null;function TS(i,e){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=new gr(n);r.colorSpace=Wt,r.anisotropy=4;let a=o=>{s.clearRect(0,0,512,512),s.fillStyle=e,s.beginPath(),s.arc(512/2,512/2,512/2,0,Math.PI*2),s.fill();let c=512*.41;s.save(),s.beginPath(),s.arc(512/2,512/2,c,0,Math.PI*2),s.clip(),o?s.drawImage(o,512/2-c,512/2-c,c*2,c*2):(s.fillStyle="#fff",s.font='400 220px "Lilita One",sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i[0],512/2,512/2+14));let l=s.createRadialGradient(512/2,512/2,c*.72,512/2,512/2,c);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.35)"),s.fillStyle=l,s.fillRect(0,0,512,512),s.restore(),s.lineWidth=512*.022,s.strokeStyle="#fff6dc",s.beginPath(),s.arc(512/2,512/2,c+512*.011,0,Math.PI*2),s.stroke(),s.lineWidth=512*.012,s.strokeStyle="rgba(0,0,0,.35)",s.beginPath(),s.arc(512/2,512/2,512/2-512*.02,0,Math.PI*2),s.stroke(),r.needsUpdate=!0,ct()};if(a(null),Jt.photos&&Jt.photos[i]){let o=new Image;o.onload=()=>a(o),o.src=Jt.photos[i]}return r}function wS(i){let e=Jt.pawnColors[i]||Jt.colors[i]||"#888";Uc||(Uc={body:new nn(Fc,Fc*.97,mu,64),face:new _a(Fc*.985,64),bevel:new ls(Fc*.985,.012,10,72)});let t=new gt,n=new gt,s=new gt;n.position.y=Fc*Math.sin($d)+mu/2*Math.cos($d)+.004,s.rotation.x=$d,n.add(s),t.add(n);let r=new Nt({color:e,roughness:.28,clearcoat:1,clearcoatRoughness:.12,sheen:.4,sheenColor:Mt("#ffffff")}),a=new et({color:"#22160f",roughness:.6}),o=new we(Uc.body,[r,r,a]);o.castShadow=!0,s.add(o);let c=new we(Uc.face,new Nt({map:TS(i,e),roughness:.38,clearcoat:.7,clearcoatRoughness:.2}));c.rotation.x=-Math.PI/2,c.position.y=mu/2+.0015,s.add(c);let l=new we(Uc.bevel,eb());l.rotation.x=Math.PI/2,l.position.y=mu/2,s.add(l);let u=new gt;return u.position.y=.3,{body:t,head:u,ticks:[],pivot:n}}var Xn,io,Lu,li,qn,En;function AS(){let i=SS();$s.forEach((u,f)=>{let h=new gt,d=wS(u),p=d.body,x=d.head;h.add(p),h.add(x),h.scale.setScalar(.84);let m=new we(Tp,wp);m.scale.setScalar(.62),m.position.set(.24,.55,0),m.rotation.set(.9,0,.3),m.visible=!1,m.castShadow=!0,h.add(m),h.position.copy(Qt(728,768,Ct+G0)),Ke.add(h);let g=tE();h.add(g);let b=nE();h.add(b),St[u]={g:h,body:p,sp:x,mau:m,quad:g,crates:b,at:h.position.clone(),key:null,i:f,sq:0,sqv:0,lift:0,tsc:.84,ticks:d.ticks,hy:d.head.position.y,fig:d.pivot,coin:!0,mauY:.55}}),io=new Gt({uniforms:{uCol:{value:Mt("#ffffff")},uTime:Qs,uA:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform vec3 uCol; uniform float uTime; uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float edge = pow(clamp(1. - abs(dot(normalize(vN), normalize(vV))), 0., 1.), 1.6); float fall = pow(clamp(1. - vUv.y, 0., 1.), 1.7);
        float stripes = .75 + .25 * sin(vUv.x * 40. + uTime * 2.5 - vUv.y * 8.);
        float a = (.18 + .55 * edge) * fall * stripes * uA; gl_FragColor = vec4(uCol * 1.6, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:Rn,side:Kt}),Xn=new we(new nn(.27,.34,2.4,32,1,!0),io),Xn.position.y=Ct+1.2,Xn.renderOrder=7,Xn.visible=!1,Ke.add(Xn),Lu=new $t({color:"#ffffff",transparent:!0,opacity:.9,depthWrite:!1,blending:Rn,toneMapped:!1}),li=new we(new cs(.3,.38,48),Lu),li.rotation.x=-Math.PI/2,li.visible=!1,li.renderOrder=6,Ke.add(li),qn=new gt,qn.visible=!1,Ke.add(qn);let e=new $t({color:"#ffffff",transparent:!0,opacity:.95,depthWrite:!1,blending:Rn,toneMapped:!1}),t=new we(new Un(.09,.16,4),e);t.rotation.x=Math.PI,t.position.y=.38,qn.add(t);let n=new we(new cs(.2,.24,40),e);n.rotation.x=-Math.PI/2,n.position.y=.003,qn.add(n),qn.userData={mat:e,chev:t,bring:n,name:null,until:0},En=new gt,En.visible=!1,En.scale.setScalar(1.6),Ke.add(En);let s=new et({color:"#ffc83a",metalness:.85,roughness:.22,emissive:"#8a5200",emissiveIntensity:.8}),r=new gt;r.position.y=.42,En.add(r);let a=new we(new nn(.14,.115,.32,28),s);a.castShadow=!0,r.add(a);let o=new we(new xr(.145,22,10,0,Math.PI*2,0,Math.PI/2),new et({color:"#fff6df",roughness:.85,emissive:"#5a4a2a",emissiveIntensity:.35}));o.position.y=.15,o.scale.y=.7,r.add(o);let c=new we(new ls(.085,.026,10,20,Math.PI),s);c.rotation.z=-Math.PI/2,c.position.set(.14,0,0),r.add(c);let l=new we(new cs(.24,.32,48),new $t({color:"#ffd34a",transparent:!0,opacity:.85,depthWrite:!1,blending:Rn,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.y=.004,En.add(l),En.userData={mug:r,gring:l}}var vn=null;function Du(i){return i.hosp?"h":i.jail?"j":i.rank?"end":i.pos}function Di(){return Ct+G0}var RS=i=>i<=1?1.1:i<=2?.96:i<=4?.84:.7;function ku(i){let e=vn,t=Du(i),n=t==="h"?Lt.hosp:t==="j"?Lt.comico:t==="end"?Lt.pos[59]:Lt.pos[t],s=e?e.players.filter(u=>Du(u)===t):[i],r=s.indexOf(i),a=s.length,o=0,c=8;if(a>1){let u=r/a*Math.PI*2-Math.PI/4,f=25*(a>4?1.4:1);o=Math.cos(u)*f,c=Math.sin(u)*f}let l=Qt(n[0]+o,n[1]+c,Di());return l.crowd=a,l}function CS(i){let e=Du(i);return e==="h"?"hosp":e==="j"?"comico":e==="end"?"59":String(e)}function PS(i,e){let t=Ep[i];if(!t||cn()===0)return;let n=0,s={};t.userData.press=s,Zt.add(a=>t.userData.press!==s?!1:(n+=a,t.position.y=t.userData.base-.014*Math.exp(-n*7)*Math.cos(n*26),n>.7?(t.position.y=t.userData.base,!1):!0));let r=Lt.pos[i]?Qt(Lt.pos[i][0],Lt.pos[i][1],Di()+.01):null;r&&(zu(r,e,.55),vt.puff.emit({at:r,n:7,color:"#e9dcbf",size:.07,size1:.16,speed:.7,up:.15,flat:1.4,grav:.2,life:.5,alpha:.5}))}var Nu=null;function zu(i,e,t=.6,n=.55){let s=new we(Nu||(Nu=new cs(.7,1,48)),new $t({color:Mt(e).multiplyScalar(2),transparent:!0,opacity:1,depthWrite:!1,blending:Rn,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.copy(i),s.renderOrder=6,Ke.add(s),ei(n,r=>{let a=Sn(.15,t,Or(r));s.scale.set(a,a,a),s.material.opacity=1-r},()=>{Ke.remove(s),s.material.dispose()})}function IS(i,e){if(ze._freeze)return Promise.resolve();let t=St[i.n],n=ku(i),s=Du(i);if(t.tsc=RS(n.crowd),t.at.distanceTo(n)<.001)return;let r=t.g.position.clone();t.at=n.clone();let a=r.distanceTo(n),o=cn(),c=o===0?0:e?.3*Math.max(.35,o):a>2.2?.9*Math.max(.4,o):.4*Math.max(.4,o),l=!!(t.acts&&t.acts.run)&&a<=2.2,u=l?.06:e?.5:a>2.2?1.8:.15;l&&(t.runYaw=Math.atan2(n.x-r.x,n.z-r.z)-t.g.rotation.y),t.key=s,t.anim&&Zt.delete(t.anim);let f=Jt.colors[i.n],h=CS(i),d=m=>{let g=e?so(m):Or(m);t.g.position.lerpVectors(r,n,g),t.g.position.y=n.y+(r.y-n.y)*(1-g)+Math.sin(Math.PI*m)*u;let b=Math.sin(Math.PI*m),y=l?1:e||a>2.2?1+b*.14-(m<.12?(1-m/.12)*.12:0):1;l&&(t.runUntil=performance.now()+260),t.body.scale.set(1/Math.sqrt(y),y,1/Math.sqrt(y)),a>2.2&&(t.g.rotation.y=m*Math.PI*2)},p=()=>{t.g.rotation.y=0,t.sqv=-4.5,o>0&&(PS(h,f),a>2.2&&Zs(.6));let m=window.SND;if(m&&o>0)if(e){let g=performance.now();g-T0>900&&(xp=0),T0=g,m.hop(xp++)}else a>2.2&&m.land()};if(c<=0){d(1),t.anim=null,t.body.scale.set(1,1,1),ct();return}let x=0;xn.ambient&&(e||a>2.2)&&(t.trail=!0),t.anim=m=>(x=Math.min(1,x+m/c),d(x),t.trail&&Math.random()<.7&&vt.glow.emit({at:t.g.position.clone().setY(t.g.position.y+.25),n:1,color:f,hdr:1.6,size:.09,size1:.01,speed:.05,grav:0,life:.45,alpha:.8}),x>=1?(t.anim=null,t.trail=!1,p(),!1):!0),Zt.add(t.anim),ct()}var Tp,wp;function LS(){Tp=new nn(x0,x0,qa,48);let i=Kn(256,16,e=>{for(let t=0;t<16;t++)e.fillStyle=t%2?"#f5ead2":"#c8372b",e.fillRect(t*16,0,16,16)});wp=[new Nt({map:i,roughness:.35,clearcoat:.8}),no("img/ui/marker_pleine.webp",{Kind:Nt,wait:"#d94a3a",roughness:.4,clearcoat:.8,clearcoatRoughness:.2}),no("img/ui/marker_vide.webp",{Kind:Nt,wait:"#d94a3a",roughness:.4,clearcoat:.8,clearcoatRoughness:.2})]}function Ts(i="pleine"){let e=new we(Tp,wp);return e.castShadow=!0,i==="vide"&&(e.rotation.x=Math.PI),e}var A0=null,R0=null,nb=()=>A0||(A0=new oi(Lr,Lr,Lr,2,Lr*.16)),Fu={y:new Xe("#ffc21a"),o:new Xe("#ff7a12")},ib=()=>R0||(R0=new Nt({color:"#ffffff",roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.08,emissive:"#3a1a00",emissiveIntensity:.35,sheen:.6,sheenColor:Mt("#fff0b0")})),Qd=new Map,C0=i=>(Qd.has(i)||Qd.set(i,no(X0(i),{alphaTest:.4,hide:!0,roughness:.55})),Qd.get(i)),gu,P0,I0;function Ur(i,e){gu||(gu=new dn(b0,lp),P0=new oi(b0*.985,bu,lp*.985,2,.02),I0=new et({color:"#f4ecdc",roughness:.7}));let t=new gt,n=new we(P0,I0);n.position.y=bu/2,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new we(gu,C0(i));if(s.rotation.x=-Math.PI/2,s.position.y=bu+8e-4,s.receiveShadow=!0,t.add(s),e){let r=new we(gu,C0(e));r.rotation.x=Math.PI/2,r.rotation.z=Math.PI,r.position.y=-8e-4,t.add(r)}return t.userData.ref=i,t}function Cr(i,e=0){if(cn()===0)return;let t=i.position.y;i.scale.setScalar(.001),jn(e,()=>ei(.45,n=>{i.scale.setScalar(Math.max(.001,Br(n))),i.position.y=t+(1-Or(n))*.35}))}var $n={};function DS(i,e){let t=e&&e.length?e:$s.slice(0,4),n=Math.max(0,t.indexOf(i));return Array.from({length:Math.min(4,t.length)},(s,r)=>t[(n+r)%t.length])}var NS=[{x:0,z:kn/2+.6+Ir/2,r:0},{x:-(kn/2+2.45+Ir/2),z:0,r:-Math.PI/2},{x:0,z:-(kn/2+.6+Ir/2),r:Math.PI},{x:kn/2+.65+Ir/2,z:0,r:Math.PI/2}],Ss=(i,e,t=0)=>new C((i-.5)*cp,kc+t,(e-.5)*Ir);function sb(i,e){for(let t in $n)Ke.remove($n[t].g),delete $n[t];DS(i,e).forEach((t,n)=>{let s=NS[n],r=new gt;r.position.set(s.x,0,s.z),r.rotation.y=s.r,Ke.add(r);let a=Mt(Jt.colors[t]).multiplyScalar(.55),o=new we(new oi(cp*.985,kc,Ir*.975,3,.06),new Nt({color:a,roughness:.4,clearcoat:.6}));o.position.y=kc/2,o.castShadow=!0,o.receiveShadow=!0,r.add(o);let c=new we(new dn(cp,Ir),no(`img/ui/pb_${QM(t)}.webp`,{alphaTest:.3,wait:"#efe2c6",roughness:.7}));c.rotation.x=-Math.PI/2,c.position.y=kc+.001,c.receiveShadow=!0,r.add(c);let l=new fn(nb(),ib(),70);l.castShadow=!0,l.receiveShadow=!0,l.count=0,r.add(l),$n[t]={g:r,cubes:l,shown:{y:0,o:0},chips:new gt,cards:new gt,sig:"",items:[]},r.add($n[t].chips,$n[t].cards)})}function FS(i,e,t,n){let s=$n[i],r=Math.min(70,e+t),a=Ss(.421,.389),o=7,c=3,l=Lr*1.32,u=new rt,f=new Ft,h=new Nn,d=s.cubes.count;for(let p=0;p<r;p++){let x=Math.floor(p/(o*c)),m=p%(o*c),g=m%o,b=Math.floor(m/o),y=a.x+(g-(o-1)/2)*l+(ht(p,1)-.5)*.05,v=a.z+(b-(c-1)/2)*l+(ht(p,2)-.5)*.05;h.set(0,(ht(p,3)-.5)*.7,0),f.setFromEuler(h),u.compose(new C(y,kc+.004+Lr/2+x*Lr,v),f,new C(1,1,1)),s.cubes.setMatrixAt(p,u),s.cubes.setColorAt(p,p<e?Fu.o:Fu.y)}if(s.cubes.count=r,s.cubes.instanceMatrix.needsUpdate=!0,s.cubes.instanceColor&&(s.cubes.instanceColor.needsUpdate=!0),n&&r>d&&cn()>0){let p=[];for(let x=d;x<r;x++)s.cubes.getMatrixAt(x,u),p.push(u.clone());ei(.75,x=>{for(let m=d;m<r;m++){let g=p[m-d].clone(),b=on(x*1.5-(m-d)*.07,0,1),y=(1-Br(b))*1.4*(b<1?1:0);g.elements[13]+=Math.max(-.02,y),s.cubes.setMatrixAt(m,g)}s.cubes.instanceMatrix.needsUpdate=!0})}}function US(i){let e=$n[i.n];if(!e)return;let t=Math.floor(Math.max(0,i.pintes)/5),n=Math.max(0,i.pintes)%5;(e.shown.o!==t||e.shown.y!==n)&&(FS(i.n,t,n,t+n>e.shown.o+e.shown.y),e.shown={o:t,y:n});let s=i.items.filter(l=>!_0.includes(l)),r=i.items.filter(l=>_0.includes(l)),a=JSON.stringify([i.bars,i.deliv,i.stays,s,r,i.mission,i.maurice]);if(a===e.sig)return;let o=e.sigObj||{bars:[],items:[],sec:[],mission:null,deliv:0,stays:0};e.sig=a,e.sigObj={bars:[...i.bars],items:[...s],sec:[...r],mission:i.mission,deliv:i.deliv||0,stays:i.stays||0},e.chips.clear(),e.cards.clear();let c=(l,u)=>(l.position.copy(u),l);eS.forEach((l,u)=>{if(i.bars.includes(l)){let f=c(Ts("pleine"),Ss([.468,.609,.751,.892][u],.133,.004+qa/2));e.chips.add(f),o.bars.includes(l)||Cr(f,.15)}});for(let l=0;l<(i.deliv||0);l++){let u=c(Ts("pleine"),Ss(.69+(ht(l,4)-.5)*.01,.389,.004+qa*(l+.5)));e.chips.add(u),l>=o.deliv&&Cr(u,.1)}for(let l=0;l<(i.stays||0);l++){let u=c(Ts("vide"),Ss(.89+(ht(l,5)-.5)*.01,.389,.004+qa*(l+.5)));e.chips.add(u),l>=o.stays&&Cr(u,.1)}if(i.maurice){let l=Ts("vide");l.position.copy(Ss(.16,.2,.004+qa/2)),e.chips.add(l)}if(s.slice(0,2).forEach((l,u)=>{let f=Ur(Eu[l]);f.position.copy(Ss(u?.374:.147,.745,.002)),e.cards.add(f),o.items.includes(l)||Cr(f,.2)}),r.forEach((l,u)=>{let f=Ur(Eu[l]);f.position.copy(Ss(.613+u*.012,.745-u*.02,.002+u*(bu+.002))),e.cards.add(f),o.sec.includes(l)||Cr(f,.2)}),i.mission&&Tu[i.mission]){let l=Ur(Tu[i.mission]);l.position.copy(Ss(.852,.745,.002)),e.cards.add(l),o.mission!==i.mission&&Cr(l,.2)}}function rb(i,e=.421,t=.389){let n=$n[i];return n?(n.g.updateMatrixWorld(),n.g.localToWorld(Ss(e,t,.05))):null}var qt={missions:new gt,maurice:null,troph:new gt,trophSig:"",missionSig:""};function OS(i){let e=JSON.stringify(i.mcard||{});if(e!==qt.missionSig){qt.missionSig=e,qt.missions.clear();for(let[s,r]of Object.entries(i.mcard||{})){if(r==null||!Lt.pos[r])continue;let a=Ur(Tu[s]);a.scale.setScalar(.5);let[o,c]=Lt.pos[r];a.position.copy(Qt(o+2,c-3,Di()+.32)),a.rotation.order="YXZ",a.rotation.x=.7,a.userData.float={y:a.position.y,ph:ht(r,3)*6};let l=new rs(new Oi({map:ro(),color:"#ffd34a",transparent:!0,opacity:.55,depthWrite:!1,blending:Rn}));l.scale.set(1.25,1.25,1),l.position.y=.05,a.add(l),qt.missions.add(a)}}if(i.maurice&&Lt.pos[i.maurice]){let[s,r]=Lt.pos[i.maurice];qt.maurice.visible=!bn,qt.maurice.userData.base=Qt(s+16,r-16,Di()+.3)}else qt.maurice.visible=!1;let t=tS.filter(s=>(i.troph||[]).includes(s)),n=JSON.stringify([t,!!i.over]);if(n!==qt.trophSig){let s=qt.trophSig;qt.trophSig=n,qt.troph.clear(),[279,433,590,744].forEach((r,a)=>{let o=t[a];if(!o)return;let c=a>=2&&!i.over,l=Ur(c?"DOS_trophee":V0[o]);l.rotation.y=-Math.PI/2,l.position.copy(Qt(46.5-lp/Bt/2+4,r,Ct+.003+a*5e-4)),qt.troph.add(l),s&&!c&&a>=2&&Cr(l,a*.25)})}}function BS(i){return Kn(128,128,e=>{let t={1:[[64,64]],2:[[36,36],[92,92]],3:[[32,32],[64,64],[96,96]],4:[[36,36],[92,36],[36,92],[92,92]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[36,32],[92,32],[36,64],[92,64],[36,96],[92,96]]}[i];for(let[n,s]of t)e.fillStyle="rgba(255,240,210,.55)",e.beginPath(),e.arc(n+1.5,s+2,12,0,7),e.fill(),e.fillStyle="#24140b",e.beginPath(),e.arc(n,s,11.5,0,7),e.fill()})}var ab,ob,cb,Ka,Ap,_p,lb=[2,5,1,6,3,4],hb=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)];function HS(){let i=16*Mi;ab=new oi(i,i,i,4,i*.17);let e=Kn(256,256,l=>{l.fillStyle="#e2bd86",l.fillRect(0,0,256,256);for(let u=0;u<70;u++){l.strokeStyle=`rgba(120,70,30,${.05+Math.random()*.1})`,l.lineWidth=1+Math.random()*3,l.beginPath();let f=Math.random()*256;l.moveTo(0,f),l.bezierCurveTo(80,f+10,170,f-10,256,f+4),l.stroke()}});ob=new Nt({map:e,roughness:.45,clearcoat:.7,clearcoatRoughness:.25}),cb=lb.map(l=>new et({map:BS(l),transparent:!0,depthWrite:!1,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));let t=Kn(512,256,l=>{l.fillStyle="#1c1a1a",l.fillRect(0,0,512,256),l.fillStyle="#f4f1ea",l.font="bold 54px sans-serif",l.textAlign="center",l.textBaseline="middle";for(let u=0;u<8;u++){let f=u%4*128+64,h=Math.floor(u/4)*128+78;l.fillText(u+1,f,h),u===5&&l.fillRect(f-16,h+26,32,5)}}),n=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(l=>new C(...l)),s=[];for(let l of[1,-1])for(let u of[1,-1])for(let f of[1,-1])s.push([l,u,f]);let r=[[1,1,1],[-1,-1,-1],[1,1,-1],[-1,-1,1],[1,-1,1],[-1,1,-1],[-1,1,1],[1,-1,-1]],a={};r.forEach((l,u)=>{a[l.join()]=u%2===0?u/2+1:8-(u-1)/2});let o=[],c=[];_p={};for(let[l,u,f]of s){let h=n[l>0?0:1],d=n[u>0?2:3],p=n[f>0?4:5],x=new C(l,u,f).normalize();new C().subVectors(d,h).cross(new C().subVectors(p,h)).dot(x)<0&&([d,p]=[p,d]);let m=a[[l,u,f].join()],g=m-1,b=g%4*.25,y=1-Math.floor(g/4)*.5;o.push(...h.toArray(),...d.toArray(),...p.toArray()),c.push(b+.125,y-.06,b+.02,y-.47,b+.23,y-.47),_p[m]=x}Ka=new pt,Ka.setAttribute("position",new Ye(o,3)),Ka.setAttribute("uv",new Ye(c,2)),Ka.computeVertexNormals(),Ap=new Nt({map:t,roughness:.25,metalness:.05,flatShading:!0,clearcoat:1,clearcoatRoughness:.1})}function ub(){let i=16*Mi,e=new gt,t=new we(ab,ob);t.castShadow=!0,e.add(t);let n=new dn(i*.86,i*.86),s=[[0,Math.PI/2,0],[0,-Math.PI/2,0],[-Math.PI/2,0,0],[Math.PI/2,0,0],[0,0,0],[0,Math.PI,0]];return hb.forEach((r,a)=>{let o=new we(n,cb[a]);o.rotation.set(...s[a]),o.position.copy(r).multiplyScalar(i/2+.0012),e.add(o)}),e}var Wc=[];function Uu(i=!0){let e=Wc;if(Wc=[],!!e.length){if(!i||cn()===0){e.forEach(t=>Ke.remove(t)),ct();return}ei(.3,t=>e.forEach(n=>n.scale.setScalar(Math.max(.001,1-so(t)))),()=>e.forEach(t=>Ke.remove(t)))}}function kS(i,e){let t=new Ft().setFromUnitVectors(i.clone().normalize(),new C(0,1,0));return new Ft().setFromAxisAngle(new C(0,1,0),e).multiply(t)}var ep=new Map;function fb(i,e,t=512,n=192){let s=i+e;if(ep.has(s))return ep.get(s);let r=Kn(t,n,a=>{let o=Math.round(n*.62);a.font=`400 ${o}px "Lilita One", sans-serif`;let c=a.measureText(i).width,l=t-n*.3;c>l&&(o=Math.floor(o*l/c),a.font=`400 ${o}px "Lilita One", sans-serif`),a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.shadowColor=e,a.shadowBlur=26,a.lineWidth=n*.11,a.strokeStyle="#2a1a12",a.strokeText(i,t/2,n/2+8),a.shadowBlur=0,a.fillStyle=e,a.fillText(i,t/2,n/2+8),a.globalCompositeOperation="source-atop";let u=a.createLinearGradient(0,0,0,n);u.addColorStop(0,"rgba(255,255,255,.55)"),u.addColorStop(.5,"rgba(255,255,255,0)"),a.fillStyle=u,a.fillRect(0,0,t,n)});return ep.set(s,r),r}function Gu(i,e,t,n=.5,s=1.3){if(cn()===0)return;let r=new rs(new Oi({map:fb(e,t),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));r.material.color.setScalar(1.25),r.renderOrder=20,r.position.copy(i),Ke.add(r);let a=512/192;ei(s,o=>{let c=o<.25?Br(o/.25):1;r.scale.set(n*a*c,n*c,1),r.position.y=i.y+o*.45,r.material.opacity=o>.7?1-(o-.7)/.3:1},()=>{Ke.remove(r),r.material.dispose()})}ze.roll=async(i,e,t)=>{if(!ze.ok)return;Uu(!1);let n=cn(),s=vn&&vn.players.find(p=>p.n===t),r=s?ku(s):new C(lt.tx,Ct,lt.tz),a=new C(Math.sin(lt.az),0,Math.cos(lt.az)),o=new C(Math.cos(lt.az),0,-Math.sin(lt.az)),c=r.clone().addScaledVector(a,.75).addScaledVector(o,.55);c.y=Es(c);let l=i.map((p,x)=>{let m=e>6,g=m?.26:16*Mi,b=m?new we(Ka,Ap):ub();m&&(b.scale.setScalar(g),b.castShadow=!0),Ke.add(b);let y=c.clone().addScaledVector(o,(x-(i.length-1)/2)*.5).addScaledVector(a,x%2*.12);y.y=Es(y)+(m?g*.58:g/2);let v=m?_p[p]:hb[lb.indexOf(p)],E=kS(v,(ht(p+x,9)-.5)*2.4),M=y.clone().addScaledVector(a,1.3+x*.2).addScaledVector(o,-1.7);M.y=1.9;let _=new C(ht(x,11)-.5,.2,ht(x,12)-.5).normalize(),S=new C(1,0,0),L=13+ht(p,13)*5,P=6+ht(p,14)*3;return{m:b,start:M,end:y,qEnd:E,ax1:_,ax2:S,A1:L,A2:P,bounced:0}});Wc=l.map(p=>p.m);let u=n===0?0:1.15*on(n,.45,1.4),f=on(ze.power||1,.6,1.7);ze.power=1,l.forEach(p=>{p.start.y=1.3+.45*f,p.A1*=f,p.A2*=f}),n>0&&s&&(Ni=s.n,performance.now()>Qn&&(_n="follow",Rs(!1),co(s),st.dist*=1.08));let h=[[.42,.7,.55],[.7,.87,.18],[.87,1,.05]];if(await ei(u,p=>{for(let x of l){let m;if(p<.42){let y=p/.42;m=Sn(x.start.y,x.end.y,y*y)}else{m=x.end.y;for(let[y,v,E]of h)if(p>=y&&p<=v){let M=(p-y)/(v-y);m+=E*4*M*(1-M)}}let g=p>=.42?p>=.87?3:p>=.7?2:1:0;g>x.bounced&&(x.bounced=g,n>0&&window.SND&&SND.diceHit([1,.5,.25][g-1]*(x===l[0]?1:.7)),g===1&&(Zs(.35),vt.puff.emit({at:x.end.clone().setY(Ct+.02),n:10,color:"#d8c3a0",size:.09,size1:.22,speed:1.1,up:.25,flat:1.5,grav:.3,life:.6,alpha:.55}))),x.m.position.lerpVectors(x.start,x.end,Or(Math.min(1,p*1.1))),x.m.position.y=m;let b=1-Or(p);x.m.quaternion.copy(x.qEnd).multiply(new Ft().setFromAxisAngle(x.ax1,x.A1*b)).multiply(new Ft().setFromAxisAngle(x.ax2,x.A2*b*b))}}),n>0){let p=l.reduce((x,m)=>x.add(m.end),new C).multiplyScalar(1/l.length);p.y=Es(p)+.55,Gu(p,i.length>1?i.join(" + "):String(i[0]),"#ffd34a",.42,1.25),vt.glow.emit({at:p.clone().setY(Es(p)+.15),n:18,color:"#ffd34a",hdr:2.2,size:.07,speed:1.6,up:.9,life:.7,grav:-1})}let d=Wc;jn(2.2*Math.max(.5,n),()=>{Wc===d&&Uu(!0)})};ze.coin=async(i,e)=>{if(!ze.ok)return;let t=cn(),n=vn&&vn.players.find(p=>p.n===e),s=n?ku(n):new C(lt.tx,Ct,lt.tz),r=new C(Math.sin(lt.az),0,Math.cos(lt.az)),a=new C(Math.cos(lt.az),0,-Math.sin(lt.az)),o=Ts("pleine");Ke.add(o);let c=s.clone().addScaledVector(r,.7).addScaledVector(a,-.5);c.y=Es(c)+qa/2;let l=c.clone().addScaledVector(r,.4);l.y=c.y+.3;let u=new Ft().setFromEuler(new Nn(i?0:Math.PI,ht(+i,21)*3,0)),f=8+Math.round(ht(+i,22)*3)*2,h=t===0?0:1.2*on(t,.45,1.4);t>0&&n&&performance.now()>Qn&&(_n="follow",Rs(!1),co(n));let d=!1;t>0&&window.SND&&SND.coinSpin(),await ei(h,p=>{o.position.lerpVectors(l,c,Or(p));let x=Math.min(1,p/.84);o.position.y=Sn(l.y,c.y,x)+2.5*4*x*(1-x)+(p>.84?.07*Math.sin((p-.84)/.16*Math.PI):0);let m=(1-Or(p))*f*Math.PI;o.quaternion.copy(u).multiply(new Ft().setFromAxisAngle(new C(1,0,.2).normalize(),m)),xn.ambient&&p<.84&&Math.random()<.6&&vt.glow.emit({at:o.position.clone(),n:1,color:"#ffe7a0",hdr:1.5,size:.05,speed:.1,grav:0,life:.35}),!d&&p>=.84&&(d=!0,t>0&&window.SND&&SND.coinLand(i),t>0&&(Zs(.25),zu(c.clone().setY(Es(c)+.01),i?"#5fe08a":"#ff6a55",.7)))}),t>0&&Gu(c.clone().setY(Es(c)+.5),i?"PLEINE !":"VIDE\u2026",i?"#5fe08a":"#ff6a55",.34,1.4),jn(1.8*Math.max(.5,t),()=>{ei(.3,p=>o.scale.setScalar(Math.max(.001,1-p)),()=>Ke.remove(o))})};var yi=null,Wa=[];function zS(i,e){if(!yi||cn()===0)return;let t=St[i],n=rb(i);if(!t||!n)return;let s=t.g.position.clone().setY(t.g.position.y+.45),r=Math.min(8,Math.abs(e));for(let a=0;a<r;a++){let o=e>0,c=o?s:n.clone().add(new C((ht(a,40)-.5)*.3,0,(ht(a,41)-.5)*.2)),l=o?n.clone().add(new C((ht(a,42)-.5)*.3,0,(ht(a,43)-.5)*.2)):s.clone().add(new C(0,.4,0));Wa.push({from:c,to:l,t:-a*.06,dur:.75+ht(a,44)*.2,h:1.1+ht(a,45)*.5,col:Math.abs(e)>=5&&a===0?Fu.o:Fu.y,spin:new C(ht(a,46),ht(a,47),ht(a,48)).normalize(),gain:o})}Zt.has(F0)||Zt.add(F0),ct()}var L0=new rt,D0=new Ft,tp=new C,N0=new C;function F0(i){let e=0;for(let t=Wa.length-1;t>=0;t--){let n=Wa[t];if(n.t+=i,n.t>=n.dur){n.gain&&vt.glow.emit({at:n.to,n:4,color:"#ffd34a",hdr:2,size:.05,speed:.8,life:.4}),Wa.splice(t,1);continue}}for(let t of Wa){let n=on(t.t/t.dur,0,1);if(t.t<0)continue;tp.lerpVectors(t.from,t.to,so(n)),tp.y+=Math.sin(Math.PI*n)*t.h,D0.setFromAxisAngle(t.spin,n*9);let s=t.gain?1:1-n*.6;if(N0.set(s,s,s),L0.compose(tp,D0,N0),yi.setMatrixAt(e,L0),yi.setColorAt(e,t.col),e++,e>=48)break}return yi.count=e,yi.instanceMatrix.needsUpdate=!0,yi.instanceColor&&(yi.instanceColor.needsUpdate=!0),Wa.length>0}var Hc=null;function GS(){let i=new gt;i.visible=!1,Ke.add(i);let e=a=>new Gt({uniforms:{uCol:{value:Mt(a).multiplyScalar(2)},uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uCol; uniform float uA; varying vec2 vUv; void main(){ float a = pow(clamp(vUv.y, 0., 1.), 1.5) * uA * .55; gl_FragColor = vec4(uCol, a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,blending:Rn,side:Kt}),t=new Un(.75,2.6,24,1,!0);t.translate(0,-1.3,0),t.rotateZ(Math.PI/2);let n=new we(t,e("#ff2a2a")),s=new we(t,e("#3a7bff"));s.rotation.y=Math.PI;let r=new we(new xr(.07,16,12),new $t({color:"#ffffff",toneMapped:!1}));i.add(n,s,r),Hc={g:i,a:n,b:s,bulb:r}}function U0(i,e,t,n=3){if(!Hc||cn()===0)return;let{g:s,a:r,b:a,bulb:o}=Hc;s.position.copy(i),s.visible=!0,r.material.uniforms.uCol.value.set(e).multiplyScalar(2),a.material.uniforms.uCol.value.set(t).multiplyScalar(2),Li.position.copy(i).add(new C(0,.4,0));let c=0,l={};Hc.id=l,Zt.add(u=>{if(Hc.id!==l)return!1;c+=u;let f=c<.25?c/.25:c>n-.5?Math.max(0,(n-c)/.5):1;s.rotation.y+=u*7.5,r.material.uniforms.uA.value=f,a.material.uniforms.uA.value=f;let h=Math.floor(c*5)%2;return Li.color.set(h?e:t),Li.intensity=5*f,o.material.color.set(h?e:t).multiplyScalar(3),c>=n?(s.visible=!1,Li.intensity=0,!1):!0})}function Ou(i,e,t=10,n=1){cn()!==0&&(Li.position.copy(i).add(new C(0,.8,0)),Li.color.set(e),ei(n,s=>{Li.intensity=t*(1-s)*(1-s)},()=>{Li.intensity=0}))}var np=i=>St[i]?St[i].g.position.clone():new C;function ip(i,e,t,n,s,r){return Ke.add(i),i.position.copy(e),ei(s,a=>{i.position.lerpVectors(e,t,so(a)),i.position.y+=Math.sin(Math.PI*a)*n,i.rotation.y=a*8,r&&Math.random()<.8&&vt.glow.emit({at:i.position.clone(),n:1,color:r,hdr:2,size:.08,speed:.15,grav:.4,life:.45})},()=>Ke.remove(i))}ze.event=(i,e,t)=>{if(!ze.ok||cn()===0)return;let n=np(e),s=Jt.colors[e]||"#ffd34a",r=n.clone().setY(n.y+.9);switch(i){case"hosp":{let a=Lt.hosp,o=Qt(a[0],a[1],Di()+.55);jn(.35,()=>{U0(o,"#ff2a2a","#ffe0e0",3.2),Zs(.9)});break}case"jail":{let a=Lt.comico,o=Qt(a[0],a[1],Di()+.55);jn(.35,()=>{U0(o,"#ff2a2a","#3a7bff",3.2),Zs(.9)});break}case"arrive":{let a=Lt.pos[59],o=Qt(a[0],a[1],Di()+.1);jn(.5,()=>{vt.conf.burst(o,t===1?150:70,Q0,t===1?1.15:.85),vt.glow.emit({at:o.clone().setY(o.y+.4),n:t===1?45:25,palette:["#ffd34a","#ff7aa2","#7fd6ff"],hdr:2,size:.09,speed:3,up:1.2,spreadY:1,life:1.1,grav:-2.5}),Ou(o,"#ffd34a",5,1.4),Zs(.4),Gu(o.clone().setY(o.y+1.1),t===1?"1ER !":t+"E","#ffd34a",.5,1.8)}),mb(t===1?7:t===2?4:3);break}case"deliver":vt.glow.emit({at:r,n:40,color:"#ffd34a",hdr:2.4,size:.08,speed:2.2,up:.9,life:.9,grav:-2}),vt.conf.burst(n.clone().setY(n.y+.3),45,["#ffd34a","#ffffff",s],.7),Ou(n,"#ffd34a",4,.9);break;case"quizok":vt.glow.emit({at:r,n:30,palette:["#7cf08a","#ffd34a","#ffffff"],hdr:2.3,size:.07,speed:1.8,up:1,life:.8}),zu(n.clone().setY(Di()+.01),"#7cf08a",.8);break;case"quizko":vt.puff.emit({at:r,n:12,color:"#8d8478",size:.12,size1:.3,speed:.5,up:.8,life:.9,grav:.4,alpha:.6});break;case"buy":case"bar":{vt.glow.emit({at:r,n:22,color:i==="bar"?"#ff9a3c":"#c58bff",hdr:2.2,size:.07,speed:1.4,up:1,life:.7});let a=rb(e,i==="bar"?.68:.3,i==="bar"?.13:.745);if(a){let o=i==="bar"?Ts("pleine"):Ur(Eu[t]||"O1");i!=="bar"&&o.scale.setScalar(.6),ip(o,r,a,1.4,.8,i==="bar"?"#ff9a3c":"#c58bff")}break}case"steal":{let a=np(t).setY(n.y+.7),o=Ur("MI28");o.scale.setScalar(.55),ip(o,a,r.clone(),1.2,.7,"#ffd34a").then(()=>vt.glow.emit({at:r,n:25,color:"#ffd34a",hdr:2.2,size:.07,speed:1.6,life:.7}));break}case"maurice":case"mauriceup":{let a=i==="maurice"?np(t).setY(n.y+1.4):(qt.maurice.userData.base||n).clone(),o=Ts("vide");o.scale.setScalar(.8),ip(o,a,n.clone().setY(n.y+1.5),1,.7,"#ff7a1a");break}case"defi":vt.glow.emit({at:r,n:26,palette:["#ff5a3a","#ffd34a"],hdr:2.3,size:.08,speed:1.8,up:1,life:.8}),Zs(.25);break}};var Ms={};ze.houses=i=>{if(!ze.ok)return;let e=new Map((i||[]).map(([t,n])=>[String(t),n]));for(let t of Object.keys(Ms))e.get(t)!==Ms[t].n&&(Ke.remove(Ms[t].m),Ms[t].m.geometry.dispose(),Ms[t].m.material.map.dispose(),Ms[t].m.material.dispose(),delete Ms[t]);for(let[t,n]of e){if(Ms[t]||!Lt.pos[t])continue;let s=document.createElement("canvas");s.width=256,s.height=300;let r=s.getContext("2d"),a=Jt.colors[n]||"#888",o=new gr(s);o.colorSpace=Wt,o.anisotropy=Bu||1;let c=h=>{r.clearRect(0,0,256,300),r.fillStyle="#2a1a12",r.beginPath(),r.arc(128,112,108,0,Math.PI*2),r.fill(),r.fillStyle=a,r.beginPath(),r.arc(128,112,100,0,Math.PI*2),r.fill(),r.save(),r.beginPath(),r.arc(128,112,88,0,Math.PI*2),r.clip(),h?r.drawImage(h,40,24,176,176):(r.fillStyle="#fff",r.font='400 110px "Lilita One"',r.textAlign="center",r.fillText(n[0],128,150)),r.restore(),r.fillStyle="#2a1a12",r.beginPath(),r.roundRect(6,206,244,82,18),r.fill(),r.fillStyle=a,r.beginPath(),r.roundRect(12,212,232,70,14),r.fill(),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle";let d=40,p=("Chez "+n).toUpperCase();for(r.font=`400 ${d}px "Lilita One"`;r.measureText(p).width>216&&d>18;)d-=2,r.font=`400 ${d}px "Lilita One"`;r.lineWidth=6,r.strokeStyle="#2a1a12",r.strokeText(p,128,249),r.fillText(p,128,249),o.needsUpdate=!0,ct()};if(c(null),Jt.photos&&Jt.photos[n]){let h=new Image;h.onload=()=>c(h),h.src=Jt.photos[n]}let l=new we(new dn(48*Bt,56*Bt),new et({map:o,transparent:!0,roughness:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),[u,f]=Lt.pos[t];l.rotation.x=-Math.PI/2,l.position.copy(Qt(u,f,Di()+.003)),l.renderOrder=3,l.receiveShadow=!0,Ke.add(l),Ms[t]={n,m:l}}ct()};ze.gold=i=>{if(!ze.ok||!En)return;if(i==null||!Lt.pos[i]){En.visible=!1,ct();return}let e=Lt.pos[i];En.position.copy(Qt(e[0],e[1],Di()+.004)),En.visible=!0,ct(),cn()>0&&vt.glow.emit({at:En.position.clone().setY(En.position.y+.4),n:30,palette:["#ffd34a","#fff2b0","#ff9a1a"],hdr:2.6,size:.07,speed:1.4,up:1,life:.9})};ze.target=(i,e)=>{if(!ze.ok||cn()===0||!Lt.pos[e])return;let t=Lt.pos[e];qn.position.copy(Qt(t[0],t[1],Di()+.004)),qn.userData.mat.color.set(Jt.colors[i]||"#ffffff").multiplyScalar(1.8),qn.visible=!0,qn.userData.name=i,qn.userData.c=e,qn.userData.until=performance.now()+9e3,xp=0,ct()};var VS=new C,O0=0,sp=0;function db(i){sp=Math.min(.1,Math.max(0,i-(O0||i))),O0=i,Qs.value=i,Mp&&Mp(i),Fr&&(Fr.uniforms.uTime.value=i);for(let t of Z0){let n=t.userData;t.material.opacity=(n.base+.25*Math.sin(i*n.sp+n.ph))*(.55+.6*hi.value)}for(let t of Pu){let n=t.userData;t.position.y=n.base+Math.sin(i*1.3+n.ph)*.025;let s=n.big&&Math.sin(i*13+n.ph)>.97?.55:1;t.material.color.setScalar((n.glow||1.05)*s)}for(let t of $s){let n=St[t];if(!(!n||!n.g.visible)){!n.hold&&Math.abs(n.g.scale.x-n.tsc)>.002&&n.g.scale.setScalar(xn.ambient?n.g.scale.x+(n.tsc-n.g.scale.x)*.12:n.tsc),n.sp.position.y=n.hy+n.lift+Math.sin(i*2.1+n.i*1.7)*.03;for(let s of n.ticks)s(i);if(tb[t]&&!n.fig3d&&ES(t),n.fig){let s=n.acts&&n.acts.run&&performance.now()<(n.runUntil||0);n.mixer&&(n.runW+=((s?1:0)-n.runW)*Math.min(1,sp*9),n.acts.run.setEffectiveWeight(n.runW),n.acts.run.timeScale=1.25,n.mixer.update(sp),n.runW>.01&&(ct(),Xc=!0));let a=(s?n.runYaw:Math.atan2(ot.position.x-n.g.position.x,ot.position.z-n.g.position.z)-n.g.rotation.y)-n.fig.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a)),n.fig.rotation.y+=a*(s?.3:.08),n.coin||(n.fig.scale.set(1,1+Math.sin(i*2.1+n.i*1.7)*.012,1),n.fig.rotation.z=Math.sin(i*1.3+n.i)*.018)}if(n.sp.rotation.y=Math.atan2(ot.position.x-n.g.position.x,ot.position.z-n.g.position.z)-n.g.rotation.y,n.sp.rotation.z=Math.sin(i*1.7+n.i)*.04+n.sq*.8,n.sqv||Math.abs(n.sq)>.001){let s=.016666666666666666;if(n.sqv+=(-n.sq*260-n.sqv*14)*s,n.sq+=n.sqv*s,Math.abs(n.sq)<.001&&Math.abs(n.sqv)<.01&&(n.sq=0,n.sqv=0),!n.anim){let r=1+n.sq;n.body.scale.set(1/Math.sqrt(r),r,1/Math.sqrt(r))}}}}if(Xn.visible){io.uniforms.uA.value=Math.min(1,io.uniforms.uA.value+.05);let t=1+Math.sin(i*3)*.06;li.scale.set(t,t,t),Lu.opacity=.65+.3*Math.sin(i*3),Xn.rotation.y=i*.6}if(qn.visible){let t=qn.userData;t.chev.position.y=.38+Math.sin(i*5)*.06,t.chev.rotation.y=i*2,t.bring.scale.setScalar(1+.15*Math.sin(i*6));let n=vn&&vn.players.find(s=>s.n===t.name);(performance.now()>t.until||n&&!St[t.name].anim&&String(n.pos)===String(t.c))&&(qn.visible=!1)}if(En&&En.visible){let t=En.userData;t.mug.position.y=.42+Math.sin(i*2.6)*.06,t.mug.rotation.y=i*1.6,t.gring.scale.setScalar(1+.12*Math.sin(i*4)),t.gring.material.opacity=.55+.3*Math.sin(i*4),xn.ambient&&Math.random()<.3&&vt.glow.emit({at:En.position.clone().setY(En.position.y+.5),n:1,palette:["#ffd34a","#fff2b0"],hdr:2.4,size:.05,size1:.004,speed:.35,up:1,grav:-.2,life:.8})}qt.missions.children.forEach(t=>{let n=t.userData.float;if(!n)return;t.position.y=n.y+Math.sin(i*1.8+n.ph)*.05;let s=ot.position.x-t.position.x,r=ot.position.z-t.position.z,a=ot.position.y-t.position.y;t.rotation.y=Math.atan2(s,r)+Math.sin(i*.8+n.ph)*.18,t.rotation.x=Math.min(1.25,Math.max(.35,Math.atan2(Math.hypot(s,r),Math.max(.01,a))))});let e=qt.maurice;e&&e.visible&&e.userData.base&&(e.position.copy(e.userData.base),e.position.y+=Math.sin(i*2.4)*.05,e.rotation.set(.35,i*2.2,0),xn.ambient&&Math.random()<.35&&vt.glow.emit({at:e.position.clone().setY(e.position.y-.02),n:1,palette:["#ff7a1a","#ffcf3a"],hdr:2.2,size:.06,size1:.005,speed:.15,up:1,grav:1.2,life:.55}));for(let t of $s){let n=St[t];n&&n.mau.visible&&(n.mau.rotation.y=i*2.5,xn.ambient&&Math.random()<.25&&vt.glow.emit({at:n.mau.getWorldPosition(VS).clone(),n:1,palette:["#ff7a1a","#ffcf3a"],hdr:2.2,size:.05,size1:.005,speed:.12,up:1,grav:1.2,life:.5}))}}var $a=[],qc;ze.fx=(i,e,t)=>{if(!ze.ok||!qc)return;let n=performance.now(),s=/^[+-]\d+$/.test(e)?+e:null;s!==null&&zS(i,s);let r=s!==null&&$a.find(o=>o.name===i&&o.num!==null&&Math.sign(o.num)===Math.sign(s)&&n-o.t0<400);if(r){r.num+=s,r.el.textContent=(r.num>0?"+":"")+r.num,r.t0=n,ct();return}let a=document.createElement("div");a.className="fx3 "+(t||""),t==="emo"&&e[0]==="<"?a.innerHTML=e:a.textContent=e,qc.appendChild(a),$a.push({el:a,name:i,num:s,t0:n}),ct()};var Oc=new C;function WS(){let i=performance.now();for(let e=$a.length-1;e>=0;e--){let t=$a[e],n=(i-t.t0)/1700;if(n>=1){t.el.remove(),$a.splice(e,1);continue}let s=St[t.name];if(!s)continue;Oc.copy(s.g.position),Oc.y+=1.6+n*.55,Oc.project(ot);let r=(Oc.x*.5+.5)*Hn.clientWidth,a=(-Oc.y*.5+.5)*Hn.clientHeight,o=n<.18?Br(n/.18):1,c=n<.18?(1-n/.18)*-8:0;t.el.style.transform=`translate(${r}px,${a}px) translate(-50%,-50%) scale(${o}) rotate(${c}deg)`,t.el.style.opacity=n>.72?(1-n)/.28:1}}function qS(i="#bf9c6a"){return Kn(256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);let s=(r=>()=>(r=r*16807%2147483647)/2147483647)(11);for(let r=0;r<n;r+=16){let a=r/16%2?0:14;for(let o=-a;o<t;o+=28+s()*8){let c=52+s()*22;e.fillStyle=`hsl(${32+s()*8},${28+s()*14}%,${c}%)`,e.fillRect(o+1.5,r+1.5,26,13)}e.fillStyle="rgba(70,55,40,.35)",e.fillRect(0,r,t,1.5)}for(let r=0;r<90;r++)e.fillStyle=`rgba(${s()<.5?"60,70,40":"40,30,20"},${.05+s()*.12})`,e.beginPath(),e.arc(s()*t,s()*n,2+s()*9,0,7),e.fill()})}function Qa(i,e,t,n={}){let s=i.clone();return s.wrapS=s.wrapT=Ai,s.repeat.set(e,t),s.needsUpdate=!0,new et({map:s,roughness:.92,...n})}function B0(i,e,t){let n=new gt,s=new we(new yt(i,e,i),Qa(t,1,e/i*1.1));s.position.y=e/2,n.add(s);let r=i*.26,a=new we(new yt(i*1.12,r,i*1.12),Qa(t,1.1,.3));a.position.y=e+r/2-.004,n.add(a);let o=new yt(i*.2,i*.16,i*.2),c=Qa(t,.3,.25);for(let u=0;u<4;u++)for(let f of[-1,1]){let h=-i*.45+u*i*.3;for(let[d,p]of[[h,f*i*.46],[f*i*.46,h]]){let x=new we(o,c);x.position.set(d,e+r+i*.07,p),n.add(x)}}let l=new et({color:"#2a2018",roughness:1});for(let u=0;u<3;u++)for(let[f,h,d]of[[0,i/2+.001,0],[i/2+.001,0,Math.PI/2]]){let p=new we(new dn(i*.1,i*.32),l);p.position.set(f,e*(.35+u*.2),h),p.rotation.y=d,n.add(p)}return n.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),n}function H0(i,e,t,n){let s=new Un(Math.SQRT1_2,1,4,1);s.rotateY(Math.PI/4),s.scale(i,t,e),s.translate(0,t/2,0);let r=new we(s,new et({color:n,roughness:.8,flatShading:!0}));return r.castShadow=!0,r}function XS(i,e){let t=new gt,n=ji(i,e);t.position.copy(Qt(i,e,Ct-.01)),Ke.add(t);let s=qS(),r=[],a=.27;for(let b=0;b<14;b++){let y=b/14*Math.PI*2,v=a*(1+.18*Math.sin(b*1.7)+.1*Math.cos(b*3.1));r.push(new ye(Math.cos(y)*v*1.25,Math.sin(y)*v*.8))}let o=new Ci(r),c=new ks(r.map(b=>b.clone().multiplyScalar(.9)).reverse());o.holes.push(c);let l=new zs(o,{depth:.055,bevelEnabled:!1});l.rotateX(-Math.PI/2);let u=new we(l,Qa(s,6,.7));u.castShadow=!0,u.receiveShadow=!0,t.add(u);let f=new we(new $o(new Ci(r.map(b=>b.clone().multiplyScalar(.9)))),new et({color:"#7c8c4a",roughness:1}));f.rotation.x=-Math.PI/2,f.position.y=.03,f.receiveShadow=!0,t.add(f);let h=B0(.13,.44,s);h.position.set(.13,.03,-.02),t.add(h);let d=B0(.1,.36,s);d.position.set(-.16,.03,.01),d.rotation.y=.12,t.add(d);let p=new we(new yt(.16,.07,.09),Qa(s,1.4,.6));p.position.set(-.02,.065,.05),p.castShadow=!0,p.receiveShadow=!0,t.add(p);let x=H0(.18,.11,.06,"#9a4a32");x.position.set(-.02,.1,.05),t.add(x);let m=new we(new yt(.08,.05,.07),Qa(s,.8,.5));m.position.set(.02,.055,-.1),m.castShadow=!0,t.add(m);let g=H0(.1,.09,.045,"#a65535");return g.position.set(.02,.08,-.1),t.add(g),t.userData={base:n},t}function jS(){return Kn(1024,512,(i,e,t)=>{i.fillStyle="#d9d0bd",i.fillRect(0,0,e,t);let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,.08)"),n.addColorStop(1,"rgba(60,50,40,.15)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#c9b48f",i.fillRect(0,0,26,t),i.fillRect(e-26,0,26,t);for(let s=0;s<t;s+=26)i.fillStyle="rgba(120,100,70,.25)",i.fillRect(0,s,26,2),i.fillRect(e-26,s,26,2);i.fillStyle="#c6b38e",i.fillRect(0,176,e,10),i.fillRect(0,326,e,8);for(let[s,r]of[[40,120],[196,116]])for(let a=0;a<6;a++){let o=74+a*150;i.fillStyle="#b9a47e",i.fillRect(o-7,s-7,82,r+14),i.fillStyle="#f4f1ea",i.fillRect(o,s,68,r*.52);for(let c=0;c<7;c++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(o,s+c*r*.075,68,2);i.fillStyle="#3c4652",i.fillRect(o+4,s+r*.52,60,r*.46),i.fillStyle="#e8e4da",i.fillRect(o+32,s+r*.52,4,r*.46),i.fillStyle="#2d2a28",i.fillRect(o-4,s+r-12,76,10);for(let c=0;c<9;c++)i.fillStyle=["#e6334a","#ff6f8a","#cf2140","#3f8f3a"][(c+a)%4],i.beginPath(),i.arc(o+2+c*8,s+r-14+c%2*3,6,0,7),i.fill()}i.fillStyle="#e9e1cf",i.fillRect(300,160,424,34),i.strokeStyle="#8a7350",i.lineWidth=3,i.strokeRect(300,160,424,34),i.fillStyle="#5a4630",i.font='700 26px Georgia, "Times New Roman", serif',i.textAlign="center",i.textBaseline="middle",i.fillText("GRAND HOTEL MAURY",512,178),i.fillStyle="#2f3338",i.fillRect(0,336,e,34);for(let[s,r,a]of[[150,220,"Grand Caf\xE9"],[512,260,"GRAND HOTEL MAURY"],[874,220,"Grand Caf\xE9"]])i.fillStyle="#6d5878",i.fillRect(s-r/2,339,r,28),i.fillStyle="#ffffff",i.font=s===512?"700 18px Georgia, serif":"italic 700 22px Georgia, serif",i.fillText(a,s,354);i.fillStyle="#2b2a2a",i.fillRect(0,370,e,t-370);for(let s=0;s<7;s++){let r=30+s*140,a=i.createLinearGradient(0,380,0,t);a.addColorStop(0,"#f6c66b"),a.addColorStop(1,"#a8652a"),i.fillStyle=a,i.fillRect(r,384,110,t-394),i.fillStyle="rgba(40,30,20,.6)",i.fillRect(r+53,384,4,t-394),i.fillRect(r,430,110,3)}})}function KS(){return Kn(256,512,(i,e,t)=>{i.fillStyle="#d3c9b4",i.fillRect(0,0,e,t);for(let n of[50,200])i.fillStyle="#b9a47e",i.fillRect(90,n-6,76,120),i.fillStyle="#f4f1ea",i.fillRect(96,n,64,60),i.fillStyle="#3c4652",i.fillRect(100,n+60,56,50);i.fillStyle="#2f3338",i.fillRect(0,336,e,34),i.fillStyle="#2b2a2a",i.fillRect(0,370,e,t-370)})}function YS(i,e,t,n){let s=i/2,r=e/2,a=s-n,o=r-n,c=[[-s,0,-r],[s,0,-r],[s,0,r],[-s,0,r],[-a,t,-o],[a,t,-o],[a,t,o],[-a,t,o]],l=[[3,2,6,7],[2,1,5,6],[1,0,4,5],[0,3,7,4],[7,6,5,4]],u=[];for(let[h,d,p,x]of l)for(let m of[h,d,p,h,p,x])u.push(...c[m]);let f=new pt;return f.setAttribute("position",new Ye(u,3)),f.computeVertexNormals(),f}function JS(i,e,t){let n=new gt;n.position.copy(Qt(i,e,Ct-.004)),n.rotation.y=zi.degToRad(t),Ke.add(n);let s=.48,r=.2,a=.22,o=new et({map:jS(),roughness:.85}),c=new et({map:KS(),roughness:.85}),l=new et({color:"#cfc4ad",roughness:.9}),u=new we(new yt(s,a,r),[c,c,l,l,o,l]);u.position.y=a/2,n.add(u);let f=new et({color:"#4b5059",roughness:.55,metalness:.15,flatShading:!0}),h=new we(YS(s+.01,r+.01,.085,.045),f);h.position.y=a,n.add(h);let d=new et({color:"#e9e3d6",roughness:.7}),p=new et({color:"#39424d",roughness:.25,metalness:.3,emissive:"#ffb04a",emissiveIntensity:0});for(let M=0;M<5;M++){let _=-s/2+.06+M*(s-.12)/4,S=new we(new yt(.04,.045,.035),d);S.position.set(_,a+.04,r/2-.02),n.add(S);let L=new we(new dn(.026,.03),p);L.position.set(_,a+.038,r/2-.002),n.add(L);let P=new we(new nn(0,.03,.022,4,1),f);P.rotation.y=Math.PI/4,P.scale.set(1,1,.7),P.position.set(_,a+.073,r/2-.02),n.add(P)}for(let M of[-s/2+.03,s/2-.03]){let _=new we(new yt(.028,.07,.05),new et({color:"#a39274",roughness:.9}));_.position.set(M,a+.07,0),n.add(_)}let x=new we(new yt(s+.02,.012,.05),new et({color:"#4a5058",roughness:.4,metalness:.3}));x.position.set(0,a*.3,r/2+.022),n.add(x);let m=new we(new yt(.012,.09,.03),new et({color:"#24302a",emissive:"#ffd34a",emissiveIntensity:0}));m.position.set(s/2-.005,a*.62,r/2+.02),n.add(m);let g=new et({color:"#a2968a",roughness:.8}),b=new et({color:"#3b3833"});for(let M=0;M<4;M++){let _=new gt;_.position.set(-s/2+.07+M*(s-.14)/3,0,r/2+.085);let S=new we(new Un(.058,.022,4),g);S.rotation.y=Math.PI/4,S.position.y=.086,_.add(S);let L=new we(new nn(.003,.003,.085,5),b);L.position.y=.042,_.add(L);let P=new we(new nn(.016,.016,.02,8),new et({color:"#25252a",roughness:.5}));P.position.set(.03,.01,.015),_.add(P),n.add(_)}let y=Kn(256,320,(M,_,S)=>{M.fillStyle="#8a5a32",M.fillRect(0,0,_,S),M.fillStyle="#25302b",M.fillRect(14,14,_-28,S-28),M.textBaseline="middle",M.textAlign="center",M.fillStyle="#ffe27a",M.font='400 42px "Lilita One", sans-serif',M.fillText("ARRIV\xC9E",_/2,58),M.fillStyle="rgba(255,255,255,.5)",M.fillRect(40,88,_-80,3),M.font='400 40px "Lilita One", sans-serif',[["1er","+20"],["2e","+12"],["3e","+6"],["4e","+3"]].forEach(([L,P],N)=>{let G=124+N*50;M.textAlign="left",M.fillStyle="#f2efe6",M.fillText(L,40,G),M.textAlign="right",M.fillStyle="#9be07a",M.fillText(P,_-40,G)})}),v=new et({map:y,roughness:.8}),E=new gt;for(let M of[-1,1]){let _=new we(new dn(.064,.08),v);_.position.set(0,.038,M*.012),_.rotation.x=M*.26,M<0&&(_.rotation.y=Math.PI),E.add(_)}return E.position.set(-s/2+.03,0,r/2+.045),E.rotation.y=.5,n.add(E),n.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),Xi.cafeGlass=[p,m.material],n}var Mu=[],pb={mairie:"MAIRIE",piscine:"PISCINE",vgym:"VIEUX GYMNASE",ngym:"NOUVEAU GYMNASE",lycee:"LYC\xC9E JEAN LUR\xC7AT",college:"COLL\xC8GE JEAN LUR\xC7AT",shopi:"SHOPI",spar:"SPAR",stade:"STADE MUNICIPAL",tennis:"TENNIS CLUB",halle:"MARCH\xC9 DU DIMANCHE",jardin:"JARDIN PUBLIC",mercadial:"PLACE DU MERCADIAL"},ZS={mairie:["#f4ecd8","#3b2a1c"],piscine:["#1f8fd6","#ffffff"],vgym:["#2f6fb3","#ffffff"],ngym:["#f08a3c","#ffffff"],lycee:["#2d3a4a","#ffd166"],college:["#7a2e3a","#ffe8c2"],shopi:["#7d3fb8","#ffffff"],spar:["#2f8f4e","#ffffff"],stade:["#c8343a","#ffffff"],tennis:["#2f7a4a","#ffffff"],halle:["#b8502f","#fff3d6"],jardin:["#2f5a3a","#ffffff"],mercadial:["#2a4c8c","#ffffff"]};function $S(i){let t={},n=Kn(1024,1024,(s,r)=>{s.font='400 40px "Lilita One", sans-serif',s.textBaseline="middle",s.textAlign="center",i.forEach((a,o)=>{let c=pb[a],[l,u]=ZS[a]||["#333","#fff"],f=Math.min(r-8,s.measureText(c).width+44),h=o*64;s.fillStyle=l,s.fillRect(0,h+2,f,60),s.strokeStyle="rgba(0,0,0,.35)",s.lineWidth=4,s.strokeRect(2,h+4,f-4,56),s.fillStyle=u,s.fillText(c,f/2,h+32+2,f-30),t[a]={u0:0,u1:f/r,v0:1-(h+64)/1024,v1:1-h/1024,ar:f/64}})});return n.anisotropy=Bu||4,{tex:n,rows:t}}function QS(){let i=It&&It.places;if(!i||!i.length)return;let e={solid:[],glass:[],water:[],sign:[],fall:[],pool:[]},t=null,n=$S(i.map(F=>F[0]).filter(F=>pb[F])),s=new rt,r=new rt,a=new Ft,o=new C,c=new Nn,l=new C(1,1,1),u=(F,D)=>{let O=Mt(D),B=F.attributes.position.count,z=new Float32Array(B*3);for(let q=0;q<B;q++)z[q*3]=O.r,z[q*3+1]=O.g,z[q*3+2]=O.b;return F.setAttribute("color",new At(z,3)),F},f=(F,D,O,B,z,q,V=0,ie=0,ae=0)=>{let te=D.index?D.toNonIndexed():D;return te!==D&&D.dispose(),F!=="sign"&&F!=="fall"&&F!=="pool"&&te.deleteAttribute("uv"),r.compose(o.set(B,z,q),a.setFromEuler(c.set(ie,V,ae,"YXZ")),l),r.premultiply(s),te.applyMatrix4(r),O&&u(te,O),e[F].push(te),te},h=(F,D,O,B,z,q,V,ie=0,ae="solid")=>f(ae,new yt(F,D,O),B,z,q+D/2,V,ie),d=(F,D,O,B,z,q,V,ie,ae="solid",te=0,ce=Math.PI*2,ee=0)=>f(ae,new nn(F,D,O,B,1,!1,te,ce),z,q,V+O/2,ie,ee),p=(F,D,O,B,z)=>f("solid",new va(F,0),D,O,B,z,O*1.7+z),x=(F,D)=>{let O=new pt;return O.setAttribute("position",new Ye(F,3)),O.computeVertexNormals(),f("solid",O,D,0,0,0)},m=(F,D,O,B,z,q,V,ie="gable",ae=0)=>{let te=F/2,ce=D/2,ee=ie==="hip"?Math.max(0,te-ce*.9):te,pe=[],Ee=(le,be,W,j)=>pe.push(...le,...be,...W,...le,...W,...j);ie==="shed"?(Ee([-te,0,ce],[te,0,ce],[te,O,-ce],[-te,O,-ce]),pe.push(-te,0,ce,-te,O,-ce,-te,0,-ce,te,0,ce,te,0,-ce,te,O,-ce),Ee([-te,0,-ce],[te,0,-ce],[te,O,-ce],[-te,O,-ce].slice())):(Ee([-te,0,ce],[te,0,ce],[ee,O,0],[-ee,O,0]),Ee([te,0,-ce],[-te,0,-ce],[-ee,O,0],[ee,O,0]),pe.push(te,0,ce,te,0,-ce,ee,O,0,-te,0,-ce,-te,0,ce,-ee,O,0));let he=new pt;return he.setAttribute("position",new Ye(pe,3)),he.computeVertexNormals(),f("solid",he,B,z,q,V,ae)},g=(F,D,O,B,z,q=0)=>{let V=n.rows[F];if(!V)return;let ie=new dn(D*V.ar,D),ae=ie.attributes.uv;for(let te=0;te<ae.count;te++)ae.setXY(te,ae.getX(te)?V.u1:V.u0,ae.getY(te)?V.v1:V.v0);f("sign",ie,null,O,B,z,q)},b=(F,D,O=1,B="#4a8a3c")=>{h(.5*O,2*O,.5*O,"#6b4a2f",F,0,D),p(1.9*O,B,F,2.9*O,D),p(1.2*O,B,F+.9*O,2.3*O,D+.4*O)},y=(F,D,O,B,z,q=0)=>h(B,z,.35,null,F,D,O,q,"glass"),v=(F,D,O,B,z,q,V,ie)=>{let ae=new Sa(1,1),te=ae.attributes.position;for(let ce=0;ce<te.count;ce++){let ee=te.getX(ce),pe=te.getY(ce),Ee=te.getZ(ce),he=1+.22*Math.sin(ee*3.1+ie)*Math.cos(pe*2.7+ie*1.3)+.12*Math.sin(Ee*4.3+ie*2.1);te.setXYZ(ce,ee*F*he,pe*D*he,Ee*O*he)}return ae.computeVertexNormals(),f("solid",ae,B,z,q,V,ie*.7)},E=(F,D,O,B,z,q,V,ie,ae)=>{let te=F/2,ce=D/2,ee=te-B,pe=ce-B,Ee=[],he=(be,W,j,Q)=>Ee.push(...be,...W,...j,...be,...j,...Q);he([-te,0,ce],[te,0,ce],[ee,O,pe],[-ee,O,pe]),he([te,0,-ce],[-te,0,-ce],[-ee,O,-pe],[ee,O,-pe]),he([te,0,ce],[te,0,-ce],[ee,O,-pe],[ee,O,pe]),he([-te,0,-ce],[-te,0,ce],[-ee,O,pe],[-ee,O,-pe]);let le=new pt;le.setAttribute("position",new Ye(Ee,3)),le.computeVertexNormals(),f("solid",le,q,V,ie,ae),m(F-2*B,D-2*B,z,q,V,ie+O,ae,"hip")},M=(F,D,O,B,z,q,V=0,ie="solid")=>f(ie,new nn(F,F,D,8,1,!1,Math.PI/2,Math.PI),O,B,z,q,V,Math.PI/2),_={eglise(){let F="#dcbc85",D="#cdaa73",O="#8a4b35",B="#5f6964";h(30,.5,20,"#d9cdb3",0,-.4,0),h(20,8.5,9.5,F,-2,0,-2),m(20.8,10.4,3.4,O,-2,8.5,-2),h(17,4.6,4,D,-3.5,0,4.75),m(17.6,4.6,1.9,"#9a5638",-3.5,4.6,4.85,"shed"),d(4.4,4.4,7,10,D,-12,0,-2,"solid",Math.PI,Math.PI),f("solid",new Un(4.9,2.8,10,1,!1,Math.PI,Math.PI),O,-12,8.4,-2);let z=11.8,q=-2;h(7.6,19,7.6,F,z,0,q),h(8.2,.6,8.2,D,z,12.6,q),h(8.6,.9,8.6,"#e6cfa0",z,19,q);for(let[V,ie,ae]of[[3.85,0,Math.PI/2],[-3.85,0,Math.PI/2],[0,3.85,0],[0,-3.85,0]])h(2.4,3.2,.3,"#2b2420",z+V,14.4,q+ie,ae),M(1.2,.3,"#2b2420",z+V,17.6,q+ie,ae);h(.3,5.2,3.2,"#2b2420",z+3.85,0,q),M(1.6,.32,"#2b2420",z+3.86,5.2,q,Math.PI/2),f("solid",new Un(4.3,10.5,8),B,z,19.9+5.25,q,Math.PI/8);for(let V of[-1,1])for(let ie of[-1,1])f("solid",new Un(.75,2.6,6),B,z+V*3.5,19.9+1.3,q+ie*3.5);h(.35,2.4,.35,"#3a3330",z,30.4,q),h(1.4,.32,.32,"#3a3330",z,31.8,q);for(let V of[-10.5,-6,-1.5,3])y(V,1.3,6.8,1.1,2.3),M(.55,.35,null,V,3.6,6.8,0,"glass");for(let V of[-9.5,-4,1.5,6])y(V,6.8,2.8,1,1.2),y(V,3.4,-6.8,1.2,3.2),M(.6,.35,null,V,6.6,-6.8,0,"glass");b(-10,8.6,.9,"#6b3a4a"),b(-3,8.8,.9),b(4,8.6,.9,"#6b3a4a")},mercadial(){let F="#dccfb2",D="#cbb998",O="#a8917a",B="#cdb48a",z="#4a3324",q="#c98a63",V="#efe6d4",ie="#f3f0ea",ae="#9a5d45",te="#5d646f",ce="#23262b";h(50,.3,38,F,0,-.25,0);for(let be=-11;be<=11;be++)h(.07,.02,28,D,be*2.05,.05,2.5);h(50,.32,3.6,O,0,-.25,17.2),h(3.4,.32,28,O,15.4,-.25,2.6),h(50,.36,.5,"#8f7a63",0,-.25,18.75),h(.5,.36,38,"#8f7a63",-24.75,-.25,0),h(.5,.36,38,"#8f7a63",24.75,-.25,0);let ee=(be,W,j)=>{let Q=Math.cos(j),Te=Math.sin(j);return(I,Ge)=>[be+Q*I+Te*Ge,W-Te*I+Q*Ge]},pe=be=>{let{x:W,z:j,w:Q,d:Te,ry:I=0,H:Ge,wall:qe,gH:Oe=0,gC:me=B,rh:Ie=3.2,rc:De=ae,rk:Be="gable",cols:R=2,rows:T=2,shut:Y=ie,tim:Se=null,jet:fe=0,dorm:Ae=0,chim:Pe=0,awn:xe=0,bal:_e=!1,shop:Ue=!0,arches:U=0}=be,ge=ee(W,j,I),de=Te/2;if(Oe){let[je,Me]=ge(0,0);h(Q,Oe,Te,me,je,0,Me,I)}{let[je,Me]=ge(0,fe/2);h(Q,Ge-Oe,Te+fe,qe,je,Oe,Me,I),m(Q+.7,Te+fe+.8,Ie,De,je,Ge,Me,Be,I)}let Le=Oe,Re=(Ge-Le)/T,Ne=Math.min(1.15,Q/R*.42),tt=[];for(let je=0;je<T;je++)for(let Me=0;Me<R;Me++){let Fe=-Q/2+(Me+.5)*Q/R,Je=Le+je*Re+Re*.24,Ce=Re*.52;tt.push(Fe);let[xt,Vt]=ge(Fe,de+fe);if(y(xt,Je,Vt,Ne,Ce,I),Y)for(let ui of[-1,1]){let[Hr,lo]=ge(Fe+ui*(Ne/2+.27),de+fe+.13);h(.48,Ce,.1,Y,Hr,Je,lo,I)}}if(Se){let je=de+fe+.07,Me=Math.max(2,Math.round(Q/1.15));for(let Fe=0;Fe<=Me;Fe++){let[Je,Ce]=ge(-Q/2+Fe*Q/Me,je);h(.17,Ge-Le,.1,Se,Je,Le,Ce,I)}for(let Fe=0;Fe<=T;Fe++){let[Je,Ce]=ge(0,je);h(Q+.1,.2,.12,Se,Je,Le+Fe*Re-.1,Ce,I)}for(let Fe=0;Fe<T;Fe++)for(let Je=0;Je<Me;Je++){let Ce=-Q/2+(Je+.5)*Q/Me,xt=Q/Me;if(tt.some(Hr=>Math.abs(Hr-Ce)<xt*.55+Ne/2))continue;let[Vt,ui]=ge(Ce,je);f("solid",new yt(Math.hypot(xt,Re)*.97,.15,.09),Se,Vt,Le+(Fe+.5)*Re,ui,I,0,Math.atan2(Re,xt)*((Je+Fe)%2?1:-1))}if(fe)for(let Fe=0;Fe<=Me;Fe++){let[Je,Ce]=ge(-Q/2+Fe*Q/Me,de+fe/2);f("solid",new yt(.18,.5,fe+.1),Se,Je,Le-.2,Ce,I,.6)}}if(Oe&&Ue){let je=Math.max(1,Math.round(Q/3.2));for(let Me=0;Me<je;Me++){let Fe=-Q/2+(Me+.5)*Q/je,[Je,Ce]=ge(Fe,de);if(Me<U){y(Je,.3,Ce,1.4,1.6,I),M(.7,.36,null,Je,1.9,Ce,I,"glass");continue}if(y(Je,.2,Ce,Math.min(2.2,Q/je*.7),Oe*.72,I),Me<xe){let[xt,Vt]=ge(Fe,de+.55);f("solid",new yt(Math.min(2.4,Q/je*.8),.08,1.1),"#f6f3ec",xt,Oe*.82,Vt,I,.45)}}}for(let je=0;je<Ae;je++){let Me=-Q/2+(je+.5)*Q/Ae,[Fe,Je]=ge(Me,de+fe-1.1);h(1.2,1.1,1.3,qe,Fe,Ge+.1,Je,I),m(1.5,1.6,.7,De,Fe,Ge+1.2,Je,"gable",I+Math.PI/2);let[Ce,xt]=ge(Me,de+fe-.45);y(Ce,Ge+.3,xt,.6,.65,I)}for(let je=0;je<Pe;je++){let[Me,Fe]=ge(-Q*.3+je*Q*.6,-Te*.15);h(.75,Ie+1.3,.9,"#b9a07c",Me,Ge,Fe,I)}if(_e){let[je,Me]=ge(0,de+.45),Fe=Le+Re*.02;h(Q*.82,.14,.9,"#cdb795",je,Fe,Me,I);let[Je,Ce]=ge(0,de+.88);h(Q*.82,.55,.05,"#eeeeea",Je,Fe+.14,Ce,I),h(Q*.84,.07,.1,"#eeeeea",Je,Fe+.68,Ce,I)}return ge};pe({x:-11.5,z:-15.5,w:5,d:7,H:9.5,wall:"#dac7a4",cols:2,rows:3,gH:2.8,gC:"#cbb58f",rc:te,rh:3});let Ee=pe({x:-5.2,z:-15.5,w:7.6,d:7,H:11,wall:"#d6bb88",gH:3,gC:"#c9a874",cols:3,rows:3,rc:te,rk:"hip",rh:3.8,dorm:2,chim:2,awn:2,bal:!0});pe({x:1.6,z:-15.5,w:6.4,d:7,H:8.2,wall:q,gH:3,gC:"#b9a283",tim:z,jet:.55,cols:2,rows:2,shut:"#6d4a36",rk:"hip",rh:3.3,dorm:1}),pe({x:8.4,z:-15.5,w:7.2,d:7,H:9.2,wall:V,gH:2.7,tim:z,cols:3,rows:2,rh:3.2}),pe({x:14.4,z:-15.5,w:4.8,d:7,H:8.6,wall:"#e8dcc6",gH:2.7,tim:z,cols:2,rows:2,rh:3});{let[be,W]=Ee(3.9,3.6);g("mercadial",.55,be+.25,4.1,W,0)}pe({x:-21,z:-3.6,w:13,d:8,ry:Math.PI/2,H:7.2,wall:q,gH:3.4,gC:"#cdb488",tim:z,jet:.5,cols:4,rows:1,shut:null,rk:"hip",rh:6.4,dorm:2,arches:2}),h(.95,5.2,1.1,"#b29a78",-21,9.6,-3.6),pe({x:-21,z:6.4,w:7,d:8,ry:Math.PI/2,H:8.4,wall:"#d4c3a3",cols:2,rows:3,gH:2.6,rh:3}),pe({x:21,z:1.5,w:15,d:7,ry:-Math.PI/2,H:7.4,wall:"#d7cab4",gH:2.7,gC:"#c9b896",cols:4,rows:2,shut:"#b9c3b2",rk:"hip",rh:4,dorm:3,awn:3}),pe({x:20.8,z:-14.5,w:8.4,d:9,H:8.8,wall:"#d2c0a0",cols:2,rows:3,gH:2.7,rk:"hip",rh:3.4}),d(1.5,1.6,10,12,"#c9b593",17.4,0,-8.6),f("solid",new Un(2,3.4,12),"#7d5140",17.4,11.7,-8.6);for(let be of[3,6.5])y(17.4,be,-7,.55,1,0);{d(2.8*1.3,2.8*1.3,.22,18,"#cdbb98",4.5,0,.5),d(2.25*1.3,2.35*1.3,.8,18,"#d8c6a2",4.5,.22,.5),d(2*1.3,2*1.3,.08,18,"#5fa3bf",4.5,.9,.5,"water"),d(.5*1.3,.55*1.3,.5*1.3,8,"#bba985",4.5,.9,.5),d(.26*1.3,.34*1.3,2.6*1.3,8,"#a99676",4.5,.9+.5*1.3,.5),d(.55*1.3,.3*1.3,.3*1.3,8,"#a99676",4.5,.9+1.4*1.3,.5);for(let Q=0;Q<4;Q++){let Te=Q*Math.PI/2;f("solid",new yt(.55*1.3,.1*1.3,.1*1.3),"#8f8066",4.5+Math.cos(Te)*.4*1.3,.9+1.15*1.3,.5+Math.sin(Te)*.4*1.3,-Te)}d(.62*1.3,.3*1.3,.45*1.3,8,"#a99676",4.5,.9+3.1*1.3,.5),p(.3*1.3,"#9c8a6e",4.5,.9+3.8*1.3,.5),d(.05*1.3,.05*1.3,.7*1.3,5,"#6d6152",4.5,.9+4*1.3,.5)}for(let[be,W,j]of[[11.5,-5,1.35],[9.2,6,1]])h(.25*j,2.4*j,.25*j,"#6b4a2f",be,0,W),p(1.7*j,"#78a548",be,3.2*j,W),p(1.2*j,"#6c9a40",be+.8*j,2.8*j,W+.3*j),p(1.1*j,"#86b252",be-.6*j,3.7*j,W-.4*j);for(let[be,W]of[[-.45,-.45],[.45,-.45],[.45,.45],[-.45,.45]])h(.05,1.2,.05,ce,9.2+be,0,6+W);for(let[be,W,j]of[[-11,6,0],[-2.5,9.5,0],[.5,-5.5,0],[12.5,10,Math.PI/2],[-14,-3,Math.PI/2]])h(2.3,.45,.75,"#ebe2d1",be,0,W,j),h(2.35,.1,.8,"#a9774b",be,.45,W,j);for(let[be,W]of[[-8.5,-11.85],[4.9,-11.7],[11.9,-11.85],[17.2,5.5]])h(.12,.9,.5,ce,be,4.3,W),h(.38,.5,.38,null,be,4.6,W+.2,0,"glass");let he=(be,W)=>{d(.06,.06,.72,5,ce,be,0,W),d(.5,.5,.05,10,"#2e3236",be,.72,W);for(let j=0;j<3;j++){let Q=j*2.1+be,Te=be+Math.cos(Q)*.95,I=W+Math.sin(Q)*.95;h(.5,.45,.5,"#c9a46a",Te,0,I,-Q),h(.5,.55,.1,"#b8925a",Te+Math.cos(Q)*.25,.45,I+Math.sin(Q)*.25,-Q+Math.PI/2)}},le=(be,W)=>{d(.05,.05,2.4,5,"#d8d4cc",be,0,W),f("solid",new Un(1.9,.55,8),"#f6f3ec",be,2.6,W)};for(let[be,W]of[[14,-4.5],[14.5,-1],[14,2.5],[14.6,6],[13.5,9.5]])he(be,W);le(13.3,-2.6),le(13.6,4.3);for(let[be,W]of[[-12.3,-9.6],[-9.2,-9.8]])he(be,W);le(-10.8,-9.7)},jardin(){let F="#c9ab74",D="#b0925e",O="#7cae4c",B="#d9c79d",z="#8c8983",q="#2f5a3a",ie="#ece8df",ae="#d2c8ae",te=(W,j,Q,Te,I)=>{let Ge=[];for(let Oe=1;Oe<W.length-1;Oe++)Ge.push(W[0][0],Q,W[0][1],W[Oe+1][0],Q,W[Oe+1][1],W[Oe][0],Q,W[Oe][1]);x(Ge,Te);let qe=[];W.forEach((Oe,me)=>{let Ie=W[(me+1)%W.length];qe.push(Oe[0],j,Oe[1],Ie[0],j,Ie[1],Ie[0],Q,Ie[1],Oe[0],j,Oe[1],Ie[0],Q,Ie[1],Oe[0],Q,Oe[1])}),x(qe,I),W.forEach((Oe,me)=>{let Ie=W[(me+1)%W.length],De=Math.hypot(Ie[0]-Oe[0],Ie[1]-Oe[1]);h(De+.2,.14,.32,D,(Oe[0]+Ie[0])/2,Q-.07,(Oe[1]+Ie[1])/2,-Math.atan2(Ie[1]-Oe[1],Ie[0]-Oe[0]))})},ce=(W,j,Q,Te,I,Ge,qe,Oe)=>h(Math.hypot(Q-W,Te-j),Ge,I,qe,(W+Q)/2,Oe,(j+Te)/2,-Math.atan2(Te-j,Q-W)),ee=(W,j,Q,Te,I,Ge=.72)=>{ce(W,j,Q,Te,.06,.06,q,I+Ge),ce(W,j,Q,Te,.05,.05,q,I+.1);let qe=Math.max(1,Math.round(Math.hypot(Q-W,Te-j)/.28));for(let Oe=0;Oe<=qe;Oe++){let me=Oe/qe;h(.045,Ge+.1,.045,q,Sn(W,Q,me),I,Sn(j,Te,me))}},pe=(W,j,Q,Te,I=1.9)=>{h(.42*Q,2.2*Q,.42*Q,"#6b4a2f",W,I,j),p(1.7*Q,Te,W,I+3*Q,j),p(1.25*Q,Te,W+.95*Q,I+2.5*Q,j+.4*Q),p(1.15*Q,Te,W-.85*Q,I+2.6*Q,j-.3*Q),p(1.05*Q,Te,W+.2*Q,I+3.9*Q,j-.5*Q)},Ee=(W,j,Q,Te="#2f5a34",I=1.9)=>{h(.3,Q*.25,.3,"#5a3a24",W,I,j);for(let Ge=0;Ge<3;Ge++)f("solid",new Un(Q*(.26-Ge*.06),Q*(.5-Ge*.08),7),Ge%2?"#2a5230":Te,W,I+Q*(.32+Ge*.2),j,Ge)},he=[[-14.5,25.4],[9.6,25.4],[9.6,-19],[5,-25.5],[-1.5,-28.5],[-8.5,-26],[-14.5,-19]];te(he,0,1.9,O,F),he.forEach((W,j)=>{if(j===0)return;let Q=he[(j+1)%he.length];for(let Te of[.3,.62])ce(W[0],W[1],Q[0],Q[1],.09,.07,"#a98c58",1.9*Te)});for(let W=1;W<he.length-1;W++){let j=he[W],Q=he[W+1];if(j[0]>9||Q[0]>-14){let Te=Math.max(1,Math.round(Math.hypot(Q[0]-j[0],Q[1]-j[1])/1.6));ce(j[0],j[1],Q[0],Q[1],.04,.04,"#9aa39a",1.9+.62);for(let I=0;I<=Te;I++)h(.06,.64,.06,"#8a918a",Sn(j[0],Q[0],I/Te),1.9,Sn(j[1],Q[1],I/Te))}}h(1.9,1.3,1.5,"#cdbfa2",2.2,1.9,-24.2,.35),m(2.1,1.7,.45,"#7d6a58",2.2,1.9+1.3,-24.2,"shed",.35),h(1.2,.6,.03,"#5aa0c8",2.45,1.9+.35,-23.42,.35),h(24.1,1.9,7.4,z,-2.45,0,29.1),h(24.1,.1,.3,"#b7b2a8",-2.45,1.9,25.75);for(let W=0;W<6;W++){let j=-12.5+W*3.6;ce(j,32.6,j+1.2,27.2,.1,.02,"#f2f2f2",1.9)}for(let W=0;W<6;W++){let j=-12+W*2.6;h(.07,.55,.07,"#1e1e1e",j-.3,1.9,26.6),h(.07,.55,.07,"#1e1e1e",j+.3,1.9,26.6),h(.67,.07,.07,"#1e1e1e",j,1.9+.55,26.6)}let le=1.2,be=4.6;for(let[W,j]of[[-14.5,le],[be,9.6]])h(j-W,.42,.55,"#bda47a",(W+j)/2,1.9,25.1),h(j-W+.1,.08,.65,D,(W+j)/2,1.9+.42,25.1),ee(W+.15,25.1,j-.15,25.1,1.9+.5);for(let W of[le,be])h(.5,1.5,.5,"#c9b48a",W,1.9,25.1),h(.62,.14,.62,D,W,1.9+1.5,25.1);for(let[W,j]of[[le+.3,.9],[be-.3,-.9]]){let Q=(be-le)/2-.3;h(Q,.9,.06,q,W+Math.cos(j)*Q/2*(W<3?1:-1),1.9+.1,25.1-Math.sin(Math.abs(j))*Q/2,j)}h(.08,1.3,.08,"#444",be+.9,1.9,26.1),g("jardin",.55,be+.9,1.9+1.5,26.15),h(13,.04,7,B,-1,1.9,20.5);for(let[W,j,Q,Te,I]of[[2.9,24,2,12,2.2],[2,12,-1,0,2],[-1,0,-1.5,-12,2],[-1.5,-12,-1.5,-24,1.8],[2,12,7,2,1.4],[7,2,6,-14,1.4],[6,-14,-1.5,-22,1.4],[-1,0,-10,-6,1.4],[-10,-6,-11,-18,1.3]])ce(W,j,Q,Te,I,.05,B,1.9);{let I=(Oe,me,Ie,De,Be,R,T,Y=0)=>h(Oe*1.55,me*1.55,Ie*1.55,De,-3.4+Be*1.55,1.9+R*1.55,20.6+T*1.55,Y),Ge=(Oe,me,Ie,De,Be,R,T,Y)=>f("solid",Oe,me,-3.4+Ie*1.55,1.9+De*1.55,20.6+Be*1.55,R,T,Y);I(3.4,.22,3.4,ie,0,0,0),I(2.8,.22,2.8,ie,0,.22,0),I(2.2,.26,2.2,"#e3dfd4",0,.44,0),I(1.3,1.7,1.3,ie,0,.7,0),I(.9,.9,.05,"#cfc9bb",0,1,.66),I(.05,.9,.9,"#cfc9bb",.66,1,0),I(.05,.9,.9,"#cfc9bb",-.66,1,0),I(1.6,.22,1.6,"#e3dfd4",0,2.4,0),I(1.15,.42,1.15,ie,0,2.62,0),I(1.3,.12,1.3,"#e3dfd4",0,3.04,0),v(.55*1.55,.28*1.55,.5*1.55,ae,-3.4,1.9+3.3*1.55,20.6,3),Ge(new yt(1.1*1.55,.1*1.55,.35*1.55),"#c9bfa3",.3,3.38,.15,.4,0,.15);let qe=3.45;I(.17,.85,.2,ae,-.13,qe,0),I(.17,.85,.2,ae,.13,qe,0),d(.2*1.55,.36*1.55,.85*1.55,8,ae,-3.4,1.9+(qe+.45)*1.55,20.6),I(.5,.6,.32,ae,0,qe+1.2,0),p(.19*1.55,ae,-3.4+.04*1.55,1.9+(qe+2.02)*1.55,20.6),I(.36,.1,.36,ae,.04,qe+2.16,0),Ge(new yt(.13*1.55,.78*1.55,.13*1.55),ae,.38,qe+2.05,0,0,0,-.55),d(.03*1.55,.03*1.55,1.9*1.55,5,"#bdb39b",-3.4+.6*1.55,1.9+(qe+2.1)*1.55,20.6),Ge(new yt(.5*1.55,.32*1.55,.03*1.55),"#c9bfa3",.86,qe+3.65,0,0,0,-.1),Ge(new yt(.12*1.55,.7*1.55,.12*1.55),ae,-.34,qe+1.25,0,0,0,.25),p(.16*1.55,ae,-3.4-.46*1.55,1.9+(qe+.95)*1.55,20.6+.05*1.55);for(let Oe=0;Oe<7;Oe++)p(.4,["#d989b0","#c06a95","#e3a3c4"][Oe%3],-3.4+Math.cos(Oe*.9)*3.1,1.9+.25,20.6+Math.sin(Oe*.9)*3.1)}pe(-10.5,19.5,1.45,"#7fae4a"),pe(7,20.5,1.05,"#6a9c42"),Ee(-6.5,10,9,"#2b5532"),Ee(-1.5,7,10.5,"#30603a"),Ee(-10.5,3,8,"#2b5532"),Ee(6.5,-2,7.5,"#356640"),pe(3,-6,1.5,"#8aa94a"),pe(-7,-11,1.4,"#7c9e45"),pe(4,-17,1.35,"#94ad4e"),pe(-4,-21,1.2,"#86a648"),pe(-11.5,-15,1.1,"#6f9a42"),pe(8,9,1,"#76a345");for(let[W,j,Q]of[[-.5,15,0],[5,4,1.4],[-4.5,-3,-.4],[2,-11,.3],[-8.5,-20,.8]]){h(1.3,.1,.45,"#7a5230",W,1.9+.38,j,Q),h(1.3,.4,.08,"#7a5230",W,1.9+.48,j-.22,Q);for(let Te of[-.5,.5])h(.08,.38,.4,"#333",W+Te*Math.cos(Q),1.9,j-Te*Math.sin(Q),Q)}for(let[W,j]of[[0,18],[4.2,9],[-3,1],[3.5,-9],[-1,-19]])d(.06,.08,2.1,6,"#1f2328",W,1.9,j),h(.28,.32,.28,null,W,1.9+2.1,j,0,"glass"),h(.36,.06,.36,"#1f2328",W,1.9+2.42,j);for(let W=0;W<10;W++)p(.42,["#d989b0","#e0a44a","#c84a5a","#f0d070"][W%4],-13.6+W*1.3,1.9+.25,24.2)},halle(){h(17,.5,13,"#cdbf9f",0,-.4,0);for(let D of[-7,-3.5,0,3.5,7])for(let O of[-5.2,5.2])h(1.2,4.8,1.2,"#d8c7a2",D,0,O);for(let D of[-7,7])h(1.2,4.8,1.2,"#d8c7a2",D,0,0);h(15.4,.7,.8,"#6b4a2f",0,4.8,-5.2),h(15.4,.7,.8,"#6b4a2f",0,4.8,5.2),h(.8,.7,11.2,"#6b4a2f",-7,4.8,0),h(.8,.7,11.2,"#6b4a2f",7,4.8,0),h(16.4,.3,12.4,"#5d4129",0,5.4,0),m(19,15,5.6,"#a35a3a",0,5.5,0,"hip");let F=[["#d9463b",-4,-1.6],["#3f9a56",.6,1.8],["#e8b931",4.6,-1.4]];for(let[D,O,B]of F){h(3,1.1,1.6,"#8a6a46",O,0,B);for(let z of[-1,1])h(.15,2.6,.15,"#5c4330",O+z*1.4,0,B-.7);h(3.4,.2,2.2,D,O,2.6,B),h(3.4,.2,.5,"#f6f0e6",O,2.4,B+1.1);for(let z=0;z<4;z++)p(.32,["#e0662b","#9cc23c","#d93a3a","#f0c43a"][z+Math.round(O)&3],O-1+z*.66,1.35,B)}g("halle",1.1,0,4.85,5.65)},mairie(){h(27,.5,12,"#6aa84f",0,-.4,0),h(3,.52,4.5,"#d8ccb0",-3,-.4,3.8),h(20,6.8,7.5,"#e9e0cc",-3,0,-2),m(20.8,8.3,4.2,"#8c4a33",-3,6.8,-2,"hip");for(let F of[-10.5,-6,-.5,4])h(1.6,1.7,1.6,"#eee6d4",F,7,.9),m(1.9,1.9,.9,"#7e4330",F,8.7,.9,"gable",Math.PI/2),y(F,7.4,1.65,.8,.9);h(6.5,8.6,8.5,"#e4cfa8",10,0,-1.8),m(7.1,9.1,3.6,"#7f4530",10,8.6,-1.8,"hip");for(let F of[-11.5,-8,-4.8,1.2,4.4])for(let D of[1.2,4.2])y(F,D,1.8,1.1,1.9),h(.45,2,.25,"#a9b0b3",F-.85,D-.05,1.85),h(.45,2,.25,"#a9b0b3",F+.85,D-.05,1.85);y(-1.8,4.2,1.8,1.1,1.9);for(let F of[-11.5,-8,-4.8,-1.6,1.6,4.4])for(let D of[1.2,4.2])y(F,D,-5.8,1.1,1.9);for(let F of[-4,-.2])for(let D of[1.2,4.2])y(-13.05,D,F,1.1,1.9,Math.PI/2);for(let F of[8.5,11.5])for(let D of[1.2,4.2,6.6])y(F,D,-6.1,1,1.6);h(1.8,3.1,.35,"#6b4528",-3,0,1.8);for(let F of[8.5,11.5])for(let D of[1.2,4.2,6.6])y(F,D,2.5,1,1.6);for(let[F,D]of[[-4.6,"fr"],[-1.4,"eu"]])if(d(.13,.13,6.6,6,"#e8e8e8",F,0,2.6),D==="fr")h(.05,1.3,.95,"#1d4fa3",F,5.1,3.1),h(.05,1.3,.95,"#f4f4f4",F,5.1,4.05),h(.05,1.3,.95,"#d8343a",F,5.1,5);else{h(.05,1.3,2.85,"#2a4ea3",F,5.1,4.05);for(let O=0;O<12;O++){let B=O/12*Math.PI*2;h(.08,.14,.14,"#ffd23f",F+.05,5.68+Math.sin(B)*.42,4.05+Math.cos(B)*.42)}}g("mairie",.9,-3,3.45,1.98),h(27,1,.6,"#cbb894",0,0,5.7),d(.25,.32,5.2,6,"#7a5a3a",12,0,4);for(let F=0;F<7;F++)f("solid",new yt(3.2,.12,.7),"#3f8a3a",12+Math.cos(F/7*6.28)*1.4,5.3,4+Math.sin(F/7*6.28)*1.4,-F/7*6.28,0,-.35);b(-12,3.8,1)},piscine(){h(32,.5,20,"#e9dfc8",0,-.4,0),h(34,.44,2.8,"#cfc6b5",0,-.36,11.5),h(6,4,15,"#f6f6f2",-13,0,-1),h(6.6,.45,15.6,"#e4e4de",-13,4,-1),h(6.05,.7,15.05,"#c9c4b8",-13,0,-1),y(-9.95,1.3,-1,12.5,2,Math.PI/2);for(let V=0;V<6;V++)h(.2,2.1,.4,"#f6f6f2",-9.9,1.25,-7+V*2.4,Math.PI/2);g("piscine",.9,-13,2.3,6.55),h(15,3.6,3.6,"#f6f6f2",3.8,0,7.9),h(15.6,.42,4.2,"#e4e4de",3.8,3.6,7.9),h(15.05,.7,3.65,"#c9c4b8",3.8,0,7.9),y(3.8,1.2,6.05,13.4,1.8);for(let V=0;V<6;V++)h(.2,1.9,.4,"#f6f6f2",-2.9+V*2.68,1.15,6.05);let F=-6.2,D=4,O=(F+D)/2,B=D-F,z=(V,ie,ae)=>{let te=ie-V,ce=(V+ie)/2;f("water",new yt(te,.3,B),ae,ce,.05,O);for(let[ee,pe,Ee,he]of[[te+1.2,.6,ce,F-.3],[te+1.2,.6,ce,D+.3],[.6,B,V-.3,O],[.6,B,ie+.3,O]])h(ee,.55,pe,"#f4efe2",Ee,0,he)};z(-8.4,-2.2,"#8fe3f2"),h(2.4,.56,B+1.2,"#eee6d3",-.9,0,O),z(.4,15,"#3cc0ee");for(let V=0;V<5;V++)h(1.1,.9,1.1,"#f1e9d6",-.3,.5,F+1+V*(B-2)/4);for(let V=1;V<5;V++)h(14.2,.1,.16,V%2?"#e04848":"#fafafa",7.7,.38,F+V*B/5);let q=(V,ie,ae)=>{for(let te of[-.45,.45])h(.12,1.6,.12,"#e8e8e8",V+te,.5,ie,ae);h(1,.12,.12,"#e8e8e8",V,2,ie,ae)};q(-6.8,F-.7,0),q(-3.8,F-.7,0),q(13.6,D+.7,0),q(13.6,F-.7,0);for(let V=0;V<=10;V++)h(.18,2.1,.18,"#f4f4f4",-9.6+V*2.52,0,-9.7);h(25.2,.16,.16,"#f4f4f4",3,2,-9.7),h(25.2,.12,.12,"#f4f4f4",3,1.1,-9.7);for(let V=0;V<=6;V++)h(.18,2.1,.18,"#f4f4f4",15.7,0,-9.7+V*3.1);h(.16,.16,18.6,"#f4f4f4",15.7,2,-.4),f("solid",new ls(.55,.16,6,12),"#ff6a2b",-6.5,1.4,-9.85),d(.12,.12,9,6,"#e8e8e8",14.2,0,-8.6),h(.06,1.2,1.2,"#e2342f",14.2,7.7,-7.9),h(.06,1.2,1.2,"#ffd23a",14.2,7.7,-6.7),h(.14,2.6,.14,"#eeeeee",4,0,-8.3),f("solid",new Un(1.7,.75,8),"#ffcf3a",4,2.8,-8.3),f("solid",new Un(1.05,.5,8),"#e2342f",4,3.05,-8.3);for(let V of[-6,1.5,7,11])h(1.7,.3,.7,"#ffffff",V,.2,-8.2,.1);b(-8.5,8,.75),b(13.4,8.2,.7,"#3f7a35")},tennis(F=3,D=!0){let B=7.333333333333333,z=B*F,q=11.6,V=5.4;h(14.6,.4,z,"#3f8a57",0,-.3,0);for(let ie=0;ie<F;ie++){let ae=-z/2+B*(ie+.5);h(q,.42,V,"#c4583f",0,-.3,ae);let te=(ce,ee,pe,Ee)=>h(ce,.06,ee,"#ffffff",pe,.12,ae+Ee);for(let ce of[-V/2,V/2])te(q,.14,0,ce);for(let ce of[-V*.37,V*.37])te(q,.1,0,ce);for(let ce of[-q/2,q/2])te(.14,V,ce,0);for(let ce of[-q*.27,q*.27])te(.12,V*.74,ce,0);te(q*.54,.1,0,0),h(.12,.9,V+.8,"#1f1f1f",0,0,ae);for(let ce of[-1,1])h(.22,1.05,.22,"#e8e8e8",0,0,ae+ce*(V/2+.4))}for(let ie=0;ie<=4;ie++)for(let ae of[-z/2,z/2])h(.2,3,.2,"#2d5a3a",-14.6/2+ie*14.6/4,0,ae);for(let ie=0;ie<=F+1;ie++)for(let ae of[-14.6/2,14.6/2])h(.2,3,.2,"#2d5a3a",ae,0,-z/2+ie*z/(F+1));for(let ie of[-z/2,z/2])h(14.6,.15,.15,"#2d5a3a",0,2.9,ie);for(let ie of[-14.6/2,14.6/2])h(.15,.15,z,"#2d5a3a",ie,2.9,0);D&&(h(.2,1.2,4.6,"#2d5a3a",-14.6/2,1.4,0),g("tennis",.8,-14.6/2-.15,2,0,-Math.PI/2))},tennis2(){_.tennis(2,!1)},parking(){h(10,.42,18,"#a8865e",0,-.3,0);for(let[F,D,O,B,z]of[[-2.5,-5,4,5,"#9a7a53"],[2.2,3.5,4.5,6,"#b39370"],[-1.5,6.5,3,3,"#957450"],[2.8,-6.5,3,3.5,"#ae8d66"]])h(O,.43,B,z,F,-.3,D)},stade(){h(46,.4,30,"#4f9a45",0,-.3,0);let F=3.2;for(let B=0;B<8;B++)h(5.25,.42,22,B%2?"#5fae4f":"#53a045",-18.375+B*5.25,-.3,F);for(let B of[-1,1])h(2.3,.43,22,"#4c9842",B*20.15,-.3,F);let D=(B,z,q,V)=>h(B,.06,z,"#ffffff",q,.14,V);D(42.2,.25,0,F-11),D(42.2,.25,0,F+11),D(.3,22,0,F);for(let B of[-1,1]){D(.3,22,B*19,F),D(.25,22,B*21.1,F),D(.25,22,B*10.6,F);for(let z=0;z<7;z++)D(.25,1.6,B*3.8,F-9.6+z*3.2);for(let z=0;z<8;z++)D(1.6,.2,-16.5+z*4.7,F+B*9.1);for(let z of[-1.1,1.1])h(.22,8.2,.22,"#ffffff",B*19,0,F+z),h(.55,1.2,.55,B<0?"#2f6fb3":"#d84a3a",B*19,0,F+z);h(.2,.2,2.4,"#ffffff",B*19,1.75,F)}let O=28;for(let B=0;B<6;B++){h(O,1,1.05,"#b9b9b9",0,B*.9,-9-B*1.05);for(let z=0;z<14;z++)h(1.8,.35,.55,(z+B)%5===0?"#ffd23a":B%2?"#d84a3a":"#2f6fb3",-13+z*2,B*.9+1,-8.85-B*1.05)}h(O+.6,7.8,.6,"#a9a9a9",0,0,-15.6),h(.6,7.8,7,"#a9a9a9",-O/2-.3,0,-12.3),h(.6,7.8,7,"#a9a9a9",O/2+.3,0,-12.3);for(let B of[-14,-7,0,7,14])h(.4,9,.4,"#8f8f8f",B,0,-15.2);f("solid",new yt(O+2,.35,9),"#e6e6e6",0,9.2,-11.6,0,-.12),h(O+2,.9,.3,"#c8343a",0,8.2,-7.2),g("stade",.85,0,8.65,-7);for(let B of[-1,1])for(let z of[-1,1])d(.22,.3,13,6,"#9a9a9a",B*22.6,0,z*14),h(2.4,1.3,.6,null,B*22.6-B*.5,13,z*14-z*.5,B*z>0?-Math.PI/4:Math.PI/4,"glass")},vgym(){h(24,.4,17,"#cfc8bb",0,-.3,0),h(20,6.4,12.5,"#ece7dc",0,0,-1.5),h(20.1,1.1,12.6,"#2f6fb3",0,4.4,-1.5),m(21,13.4,2.2,"#9aa2aa",0,6.4,-1.5),h(3.2,3,.35,"#3d4a57",-5,0,4.8),y(3,1.2,4.8,9,1.6),y(0,2.6,-7.8,17,1.4);for(let F of[-10.05,10.05])y(F,2.6,-1.5,10,1.4,Math.PI/2);g("vgym",1,0,3.2,4.98),h(.3,3.6,.3,"#cfcfcf",9.5,0,6.6),h(1.6,1.1,.12,"#ffffff",9.5,3,6.4),d(.45,.45,.1,10,"#ff7a1a",9.5,3,5.9)},ngym(){h(26,.4,18,"#d8ccb0",0,-.3,0);let F=-4,D=10,O=F+D/2;h(26,3.2,D,"#d9cfba",0,0,F);for(let B=0;B<9;B++){let z=11.4-B*2.85;y(z,.7,O+.02,1.5,1.9),h(.5,3.2,.3,"#eee8dc",z-1.42,0,O+.05)}h(26,4.2,D-.6,"#8f3b2a",0,3.2,F-.3),y(0,6.1,O-.5,25.4,1.2),f("solid",new yt(27.6,.5,D+3.4),"#c3c6c6",0,7.65,F+1.2,0,-.05),h(27.4,.15,3,"#b07a4a",0,7.25,O+1.2);for(let B=0;B<9;B++)d(.12,.12,7.3,6,"#f2f2f2",-12+B*3,0,O+2.5);h(1.2,3.2,.1,"#f3efe6",6.5,3.6,O+2.6),h(1,1,.12,"#e0392f",6.5,5.6,O+2.62),g("ngym",1,-4,4.8,O+.25),h(7,4.6,8.5,"#cfc6b3",9.5,0,4.75),h(7.4,.4,8.9,"#5d6268",9.5,4.6,4.75);for(let B=0;B<3;B++)y(5.95,1.2,2+B*2.6,1.6,1.8,-Math.PI/2);h(3,2.6,.3,"#2e3a44",9.5,0,9.05),b(-11,7.2,.8),b(-5,8,.7,"#3f7a35")},lycee(){let F="#e6dcc5",D="#ddd1b6",O="#5d6670";h(38,.5,28,"#cdc4b0",0,-.4,0),h(30,.52,12,"#6aa84f",0,-.4,6),h(2.6,.54,12,"#d6cdb9",0,-.4,6),h(30,.54,2.4,"#d6cdb9",0,-.4,1),h(36,10.8,9,F,0,0,-8.5),h(36+.3,.5,9+.3,D,0,3.4,-8.5),h(36+.4,.6,9+.4,D,0,10.8-.3,-8.5),h(10,10.8+1.2,9+1.6,F,0,0,-8.5),h(10.4,.6,11,D,0,10.8+.9,-8.5);for(let ie of[-8.5+9/2+.8,-8.5-9/2-.8]){let ae=[-5.2,0,0,5.2,0,0,0,3.2,0],te=new pt;te.setAttribute("position",new Ye(ae,3)),te.computeVertexNormals(),f("solid",te,D,0,10.8+1.5,ie)}f("solid",new nn(.85,.85,.3,16),"#f7f3ea",0,10.8+2.5,-8.5-9/2-1,0,Math.PI/2),h(.12,.7,.1,"#2a2a2a",0,10.8+2.45,-8.5-9/2-1.2),h(.5,.12,.1,"#2a2a2a",.2,10.8+2.5,-8.5-9/2-1.2),E(36+.6,9+.6,3.4,1.6,1.4,O,0,10.8,-8.5);for(let ie=0;ie<10;ie++)for(let ae of[-1,1]){let te=-16+ie*3.55;if(Math.abs(te)<5.4)continue;let ce=-8.5+ae*(9/2-.3);h(1.5,2,1.3,"#efe8d8",te,10.8+.5,ce),M(.75,1.3,"#efe8d8",te,10.8+2.5,ce),y(te,10.8+.9,ce+ae*.66,.85,1.3)}for(let[ie,ae]of[[-13,-1],[-6.5,1],[6.5,-1],[13,1]])h(1.2,5.4,1.2,D,ie,10.8+1,-8.5+ae*2),h(1.3,.9,1.3,"#a4462f",ie,10.8+6.4,-8.5+ae*2);for(let ie=0;ie<4;ie++)for(let ae=0;ae<12;ae++)for(let te of[-1,1]){let ce=-16.3+ae*2.96;if(ie===0&&Math.abs(ce)<1.5)continue;let ee=-8.5+te*(Math.abs(ce)<5?9/2+.8:9/2),pe=.9+ie*2.6;h(1.45,2.05,.25,"#f2ece0",ce,pe-.1,ee+te*.02),y(ce,pe,ee+te*.1,1.1,1.75)}for(let ie of[-1,1])for(let ae=0;ae<4;ae++)for(let te of[-8.5-2,-8.5+2])y(ie*(36/2+.05),.9+ae*2.6,te,1.1,1.75,Math.PI/2);h(1.8,2.6,.3,"#5b3b26",0,0,-8.5+9/2+.85),M(.9,.3,"#5b3b26",0,2.6,-8.5+9/2+.85),h(1.8,2.6,.3,"#5b3b26",0,0,-8.5-9/2-.85),M(.9,.3,"#5b3b26",0,2.6,-8.5-9/2-.85),h(30,.18,2.6,"#7f939e",0,3,-8.5+9/2+1.3);for(let ie=0;ie<=10;ie++)h(.14,3,.14,"#5c6a72",-15+ie*3,0,-8.5+9/2+2.5);d(.12,.12,6.5,6,"#e8e8e8",-12,0,-8.5+9/2+3.6),h(.05,1.1,.85,"#1d4fa3",-12,5.2,-8.5+9/2+4.05),h(.05,1.1,.85,"#f4f4f4",-12,5.2,-8.5+9/2+4.9),h(.05,1.1,.85,"#d8343a",-12,5.2,-8.5+9/2+5.75);for(let[ie,ae]of[[-11,3.5],[-6,8],[6,8],[11,3.5],[-13,10.5],[13,10.5]])b(ie,ae,1.05);for(let ie of[-7.5,7.5])h(2.4,.15,1.2,"#b58a5a",ie,1,5),h(2.4,.12,.4,"#a07548",ie,.55,4.1),h(2.4,.12,.4,"#a07548",ie,.55,5.9);h(.25,1.6,.25,"#5c6a72",-2.6,0,13.4),h(.25,1.6,.25,"#5c6a72",2.6,0,13.4),g("lycee",1,0,1.9,13.55)},college(){h(36,.4,30,"#d6c9a8",0,-.3,0);let F="#e8e2d6",D="#d5d0c6",O="#9fa4a8",B=(z,q,V,ie,ae=0,te=2.3)=>{for(let ce=z;ce<=q+.01;ce+=te)y(ce,ie,V,1.5,1.3,ae)};h(26,6.5,11,F,-1,0,-9.5),h(26.4,.4,11.4,O,-1,6.5,-9.5),h(4,.2,4,"#7d8a6a",-8,6.75,-10),h(5,.2,4,"#7d8a6a",4,6.75,-9);for(let z of[1,4])B(-12.5,10.5,-3.95,z),B(-12.5,10.5,-15.05,z),B(-13,-6,-6.5+0*z,z,Math.PI/2,9);for(let z of[1,4])for(let q of[-13,-10.5,-8,-5.5])y(-14.05,z,q,1.5,1.3,Math.PI/2),y(12.05,z,q,1.5,1.3,Math.PI/2);h(14,.3,2.6,"#f4f4f0",1,3,-2.7);for(let z of[-5.6,-1,3,7.6])h(.15,3,.15,"#d9d9d9",z,0,-1.6);for(let z=0;z<9;z++){let q=-12+z*2.6;h(.4,1.8,.4,"#6b4a2f",q,0,1.4),p(1.7,z%3?"#3f7d36":"#4a8a3c",q,3,1.4),p(1.2,"#4a8a3c",q+.8,2.4,1.9)}for(let z of[-1.5,2.5]){h(3.6,.25,3,"#f2f2ee",-14.5,2.6,z);for(let q of[-1.6,1.6])h(.12,2.6,.12,"#cfcfcf",-14.5+q,0,z-1.3)}h(34,6,7,D,0,0,11.5),h(34.4,.4,7.4,O,0,6,11.5),h(8,7,12,D,13,0,2),h(8.4,.4,12.4,O,13,7,2);for(let z of[1,3.8])B(-15.5,15.5,15.05,z,0,2.2),B(-15.5,8,7.95,z,0,2.2);for(let z of[1,3.8,5.6])for(let q of[-2.5,0,2.5,5])y(8.95,z,q,1.4,1.2,Math.PI/2),y(17.05,z,q,1.4,1.2,Math.PI/2);for(let z of[-3,9])d(1.1,1.1,7.4,10,"#8a5a44",z,0,15.3);g("college",1,-9,4.4,15.25),d(.13,.13,7,6,"#e8e8e8",-16.5,0,14),h(.05,1.1,.85,"#1d4fa3",-16.5,5.7,14.45),h(.05,1.1,.85,"#f4f4f4",-16.5,5.7,15.3),h(.05,1.1,.85,"#d8343a",-16.5,5.7,16.15)},shopi(F="shopi"){h(16,.4,11,"#9b9b98",0,-.3,0);for(let D=0;D<5;D++)h(.15,.05,2.4,"#ffffff",-6+D*3,.11,3.8);h(12,4.2,6.5,"#f3f1ec",0,0,-2),h(12.4,.4,6.9,"#6f7378",0,4.2,-2),y(0,.1,1.3,7.6,2.7),h(12.2,1.1,.3,"#dcdcdc",0,2.95,1.3),g(F,1,0,3.5,1.5);for(let D of[-6.05,6.05])y(D,1.4,-2,3,1.2,Math.PI/2);h(3,3,.3,"#9aa0a6",2,0,-5.3)},spar(){_.shopi("spar")},cascade(){let F=["#bdb6a8","#aaa397","#c7c0b2","#9f988c","#b3ac9f"],z=7,q=()=>(z=(z*9301+49297)%233280,z/233280),V=(he,le,be,W)=>{let j=new Ci,Q=[];for(let Te=0;Te<he.length;Te++){let[I,Ge]=he[Te],[qe,Oe]=he[(Te+1)%he.length];Q.push([I+(q()-.5)*1.2,Ge+(q()-.5)*1.2],[(I+qe)/2+(q()-.5)*2,(Ge+Oe)/2+(q()-.5)*2])}Q.forEach(([Te,I],Ge)=>Ge?j.lineTo(Te,-I):j.moveTo(Te,-I)),f("solid",new zs(j,{depth:be,bevelEnabled:!1}),W,0,le,0,0,-Math.PI/2)};for(let he=0;he<11;he++){let le=-2+he*4,be=5+he*.3+(q()-.5),W=-7+he*1.15,j=F[he%5],Q=15-Math.max(0,he-7)*.8,Te=23-Math.max(0,he-4)*1.7-q()*1.5,I=[[be,-9.5],[W,-9.5-q()*2],[W+1,-15],[be,-16]],Ge=[[be,16],[W+1,15],[W,9.5+q()*2],[be,9.5]];if(le+4<=38)V([[Q,-Te],[Q,Te],[be,Te],...Te>16.5?Ge:[],[be+.5,4.5],[be+.5,-4.5],...Te>16.5?I:[],[be,-Te]],le,4,j);else{let qe=he===10,Oe=qe?"#6e9a4a":j,me=qe?4*.6:4;V([[Q,4.5+(he-9)*.8],[Q,Te],[be,Te],[be+1,4.5+(he-9)*.8]],le,me,Oe),V([[Q,-Te],[Q,-4.5-(he-9)*.8],[be+1,-4.5-(he-9)*.8],[be,-Te]],le,me,Oe)}}for(let he=0;he<10;he++){let le=(he%2?1:-1)*(6.5+(he>>1)*1.6+q()),be=9+q()*4;f("solid",new va(1.6+q()*.8,0),he%3?"#4a8a3c":"#3f7a35",be,38+4*1.6+1.2+q(),le,q()*6)}for(let he=0;he<14;he++){let le=-22+he*3.4;b(16+q()*4,le,.8+q()*.5,he%3?"#4a8a3c":"#56953f")}for(let[he,le,be,W]of[[-7,.5,8,1.3],[-10,.3,-6.5,.9],[2,.2,-8.5,.8],[1,.2,8.5,.7],[-2,38*.5,9.5,.6]])v(3*W,1.8*W,2.6*W,F[q()*5|0],he,le,be,q()*9);let ie=6,ae=14,te=(he,le,be,W,j,Q,Te,I,Ge)=>{let qe=[],Oe=[],me=[];for(let De=0;De<=ae;De++){let Be=De/ae,R=Ge?he-(he-le)*Math.sqrt(Be):he+(le-he)*Be,T=be+(W-be)*Be,Y=j+(Q-j)*Be;for(let Se=0;Se<=ie;Se++){let fe=Se/ie;qe.push(R,T,(fe-.5)*Y),Oe.push(fe,Te+(I-Te)*Be)}}for(let De=0;De<ae;De++)for(let Be=0;Be<ie;Be++){let R=De*(ie+1)+Be,T=R+ie+1;me.push(R,T,R+1,T,T+1,R+1)}let Ie=new pt;Ie.setAttribute("position",new Ye(qe,3)),Ie.setAttribute("uv",new Ye(Oe,2)),Ie.setIndex(me),Ie.computeVertexNormals(),f("fall",Ie,null,0,0,0)};te(16,6,38+.2,38+.2,6.5,7.5,2.6,1,!1),te(6,-1.5,38+.2,.8,7.5,10,1,0,!0),te(5.6,-1.9,38-.6,.8,5.5,8.5,1.3,.2,!0);let ce=new _a(10,28),ee=ce.attributes.position,pe=Math.cos(t.ar),Ee=Math.sin(t.ar);for(let he=0;he<ee.count;he++){let le=ee.getX(he)-3,be=-ee.getY(he),W=ji(t.x+le*pe-be*Ee,t.y+le*Ee+be*pe);ee.setXYZ(he,le,(W-t.h0)/Bt+.35,be)}ce.computeVertexNormals(),f("pool",ce,null,0,0,0)}};for(let[F,D,O,B,z,q,V=1]of i){if(!_[F])continue;let ie=B*Math.PI/180,ae=Math.cos(ie),te=Math.sin(ie),ce=9,ee=-9;for(let[pe,Ee]of[[-z/2,-q/2],[z/2,-q/2],[z/2,q/2],[-z/2,q/2],[0,0]]){let he=ji(D+pe*ae-Ee*te,O+pe*te+Ee*ae);ce=Math.min(ce,he),ee=Math.max(ee,he)}s.compose(o.set((D-500)*Bt,Ct+ee,(O-500)*Bt),a.setFromEuler(c.set(0,-ie,0)),new C(Bt*V,Bt*V,Bt*V)),t={x:D,y:O,ar:ie,h0:ee},ee-ce>.002&&F!=="cascade"&&h(z/V,((ee-ce)/Bt+.5)/V,q/V,"#cbbf9f",0,-((ee-ce)/Bt+.4)/V,0),_[F]()}let S=(F,D)=>{let O=0;for(let te of F)O+=te.attributes.position.count;let B=new Float32Array(O*3),z=new Float32Array(O*3),q=new Float32Array(O*3),V=D?new Float32Array(O*2):null,ie=0;for(let te of F){let ce=te.attributes.position.count;B.set(te.attributes.position.array,ie*3),z.set(te.attributes.normal.array,ie*3),te.attributes.color?q.set(te.attributes.color.array,ie*3):q.fill(1,ie*3,(ie+ce)*3),V&&V.set(te.attributes.uv.array,ie*2),ie+=ce,te.dispose()}let ae=new pt;return ae.setAttribute("position",new At(B,3)),ae.setAttribute("normal",new At(z,3)),ae.setAttribute("color",new At(q,3)),V&&ae.setAttribute("uv",new At(V,2)),ae.computeBoundingSphere(),ae},L=new gt;L.name="lieux";let P=(F,D,O)=>{if(!F.length)return;let B=new we(S(F,O),D);return B.castShadow=!0,B.receiveShadow=!0,L.add(B),B};P(e.solid,new et({vertexColors:!0,roughness:.86,flatShading:!0,side:Kt}));let N=new et({color:"#2b3846",roughness:.3,metalness:.25,emissive:"#ffc06a",emissiveIntensity:0});P(e.glass,N),Mu.push([N,1.5]);let G=new et({color:"#ffffff",vertexColors:!0,roughness:.12,metalness:.05,emissive:"#22d0ff",emissiveIntensity:.05}),se=P(e.water,G);se&&(se.castShadow=!1),Mu.push([G,.85,.05]);let A=new et({map:n.tex,emissiveMap:n.tex,emissive:"#ffffff",emissiveIntensity:.05,roughness:.7}),X=P(e.sign,A,!0);X&&(X.castShadow=!1),Mu.push([A,.75,.08]);let k=`float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }`,K="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",re=`#include <tonemapping_fragment>
#include <colorspace_fragment>`,J=new Gt({uniforms:{uTime:Qs,uNight:hi},vertexShader:K,transparent:!0,depthWrite:!1,side:Kt,fragmentShader:`uniform float uTime, uNight; varying vec2 vUv; ${k}
      void main(){ vec2 q = vec2(vUv.x * 9., vUv.y * 2.2 + uTime * 1.9); float s = vn(q) * .55 + vn(q * 2.7 + 5.) * .3 + vn(q * 6.1 - 3.) * .15;
        float st = smoothstep(.32, .8, s), edge = smoothstep(0., .14, vUv.x) * smoothstep(1., .86, vUv.x);
        vec3 c = mix(vec3(.30, .62, .82), vec3(.95, .99, 1.), .3 + .7 * st) * mix(1., .5, uNight);
        gl_FragColor = vec4(c, (.62 + .36 * st) * edge);
        ${re} }`}),Z=new Gt({uniforms:{uTime:Qs,uNight:hi},vertexShader:K,transparent:!0,depthWrite:!1,side:Kt,fragmentShader:`uniform float uTime, uNight; varying vec2 vUv; ${k}
      void main(){ vec2 d = vUv - vec2(.5, .5); float r = length(d) * 2., a = atan(d.y, d.x);
        float ripple = .5 + .5 * sin(r * 26. - uTime * 3.2 + vn(vec2(a * 3., r * 4.)) * 3.);
        float foam = smoothstep(.55, .0, r) * (.55 + .45 * vn(vec2(a * 5. + uTime * .7, r * 9. - uTime * 2.2)));
        vec3 c = mix(vec3(.18, .55, .78), vec3(.40, .78, .93), ripple * .35 + .2);
        c = mix(c, vec3(.96, .99, 1.), clamp(foam * 1.25, 0., 1.)) * mix(1., .5, uNight);
        gl_FragColor = vec4(c, smoothstep(1., .72, r) * .97);
        ${re} }`}),$=P(e.fall,J,!0);$&&($.castShadow=!1,$.receiveShadow=!1,$.renderOrder=4);let ve=P(e.pool,Z,!0);ve&&(ve.castShadow=!1,ve.receiveShadow=!1,ve.renderOrder=3),Ke.add(L),Xi.places=L}var vp=(i,e,t=0)=>{let n=It&&It.spots&&It.spots.cafe;if(!n)return!1;let s=(n[2]||0)*Math.PI/180,r=i-n[0],a=e-n[1],o=r*Math.cos(s)-a*Math.sin(s),c=r*Math.sin(s)+a*Math.cos(s);return Math.abs(o)<30+t&&c>-14-t&&c<26+t},yp=(i,e,t=0)=>{let n=It&&It.places;if(!n)return!0;for(let[s,r,a,o,c,l]of n){let u=o*Math.PI/180,f=i-r,h=e-a,d=f*Math.cos(u)+h*Math.sin(u),p=-f*Math.sin(u)+h*Math.cos(u);if(Math.abs(d)<c/2+2+t&&Math.abs(p)<l/2+2+t)return!1}return!0},Xi={};function eE(){let i=It&&It.spots;if(i){i.tours&&(Xi.tours=XS(i.tours[0],i.tours[1])),i.cafe&&(Xi.cafe=JS(i.cafe[0],i.cafe[1],i.cafe[2]||0),Xi.cafePos=Qt(i.cafe[0],i.cafe[1],Ct+.32));try{QS()}catch(e){console.warn("lieux",e)}}}function mb(i){if(cn()<=0)return;let e=Xi.cafePos?Xi.cafePos.clone():Qt(Lt.pos[59][0],Lt.pos[59][1],Ct+.3),t=[["#ffd34a","#ffffff","#ff9a3c"],["#ff5a7a","#ffd1e0","#ffffff"],["#4fd1ff","#ffffff","#b892ff"],["#7cf08a","#ffffff","#ffd34a"],["#ff4b4b","#ffd34a","#ffffff"]];for(let n=0;n<i;n++)jn(.9+n*.45+Math.random()*.2,()=>{let s=e.clone().add(new C((Math.random()-.5)*.8,0,(Math.random()-.5)*.5)),r=s.clone().add(new C((Math.random()-.5)*.6,1.5+Math.random()*.9,(Math.random()-.5)*.3));window.SND&&SND.rocket&&SND.rocket();let a=0;Zt.add(o=>{a+=o/.75;let c=s.clone().lerp(r,1-Math.pow(1-Math.min(1,a),2));if(vt.glow.emit({at:c,n:2,color:"#ffe7a0",hdr:2.4,size:.05,size1:.01,speed:.12,up:-.5,life:.45,grav:-.5}),a<1)return!0;let l=t[(n+Math.floor(Math.random()*5))%t.length];return vt.glow.emit({at:r,n:Tn===2?90:60,palette:l,hdr:3.2,size:.075,size1:.01,speed:2.6,up:0,spreadY:2,flat:1,life:1.5,grav:-.7,drag:1.4}),Ou(r,l[0],3,.6),window.SND&&SND.boomFw&&SND.boomFw(),!1})})}function tE(){let i=new gt;i.visible=!1;let e=new Nt({color:"#c0392b",roughness:.35,clearcoat:.8}),t=new et({color:"#1d1b1a",roughness:.8}),n=new et({color:"#d8dde3",roughness:.25,metalness:.9}),s=new we(new oi(.5,.08,.24,2,.03),e);s.position.y=.15,i.add(s);let r=new we(new oi(.26,.05,.2,2,.02),t);r.position.set(-.06,.23,0),i.add(r);let a=new we(new oi(.18,.05,.36,2,.02),e);a.position.set(.2,.2,0),i.add(a);let o=a.clone();o.position.x=-.24,i.add(o);let c=new we(new nn(.01,.01,.24,6),n);c.rotation.x=Math.PI/2,c.position.set(.18,.33,0),i.add(c);let l=new we(new nn(.014,.014,.13,6),n);l.position.set(.16,.27,0),l.rotation.z=-.35,i.add(l);let u=new we(new xr(.03,10,8),new et({color:"#fff6d0",emissive:"#ffe08a",emissiveIntensity:1.4}));u.position.set(.29,.2,0),i.add(u);let f=new nn(.075,.075,.07,14);f.rotateX(Math.PI/2);for(let[h,d]of[[.18,.16],[.18,-.16],[-.2,.16],[-.2,-.16]]){let p=new we(f,t);p.position.set(h,.075,d),i.add(p)}return i.rotation.y=-.55,i.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),i}var rp=null;function nE(){let i=new gt;i.visible=!1,rp||(rp=Kn(128,128,(s,r,a)=>{s.fillStyle="#b07a43",s.fillRect(0,0,r,a);for(let o=0;o<a;o+=32)s.fillStyle=o%64?"#a06c3a":"#bb8550",s.fillRect(0,o+2,r,28);s.strokeStyle="#6b4424",s.lineWidth=10,s.strokeRect(5,5,r-10,a-10),s.beginPath(),s.moveTo(10,10),s.lineTo(r-10,a-10),s.stroke()}));let e=new et({map:rp,roughness:.85}),t=new we(new yt(.19,.19,.19),e);t.position.set(0,.4,.26),t.rotation.y=.2;let n=new we(new yt(.17,.17,.17),e);n.position.set(.02,.58,.25),n.rotation.y=-.25;for(let s of[t,n])s.castShadow=!0,i.add(s);return i}function iE(i){let e=[],t=[],n=[],s=[],r=[],a=[],o=E=>E.map(M=>Mt(M)),c={1:o(["#f1e6d0","#eee0c6","#f3ead8"]),2:o(["#d8bd8f","#cfae7c","#e0c79c","#c9a678","#d6b88a"]),3:o(["#eadfca","#e8d5b5","#f1e6d0","#dccab0","#e9d0ad","#ecd9bf"]),4:o(["#f4efe6","#efe6d6","#f2e2c6","#f6f0e4"]),5:o(["#b9b3a8","#a89f92","#c9c2b5"]),6:o(["#d2b98c"])},l=[o(["#84452f","#78402e","#8f5034","#7c4a36","#965236","#8a4b35"]),o(["#4b5563","#525c6b","#444c58"]),o(["#c4643c","#b85a36","#cf7046"]),o(["#7e848c","#8b8f94","#6f757d"])],u=Mt("#cdb48a"),f=o(["#b5694a","#c9b08a","#a65f45"]),h=0,d=1,p=0,x=(E,M,_,S,L,P,N=p)=>{let G=M[0]-E[0],se=M[1]-E[1],A=M[2]-E[2],X=_[0]-E[0],k=_[1]-E[1],K=_[2]-E[2],re=se*K-A*k,J=A*X-G*K,Z=G*k-se*X,$=Math.hypot(re,J,Z)||1;re/=$,J/=$,Z/=$;for(let[ve,F]of[[E,S],[M,L],[_,P||L]])e.push(ve[0],ve[1],ve[2]),t.push(re,J,Z),n.push(F.r,F.g,F.b),s.push(h),r.push(N),a.push(d)},m=(E,M,_,S,L,P,N)=>{x(E,M,_,L,L,P,N),x(E,_,S,L,P,P,N)},g=(E,M)=>E[M%E.length];for(let E of It.h){let[M,_,S,L,P,N,G,se,A,X,k,K]=E,re=M/10,J=_/10;if(!i(re,J,Math.max(S,L)/20))continue;let Z=Xa(M,_),$=S/10*Bt,ve=L/10*Bt,F=P/10*Math.PI/180,D=Math.cos(F),O=Math.sin(F),B=-O,z=D,q=(me,Ie)=>[Z[0]+D*me+B*Ie,Z[1]+O*me+z*Ie],V=N/100*Bt,ie=G/100*Bt;d=k/100*Bt;let ae=g(c[A]||c[3],K*7+3).clone().multiplyScalar(.95+ht(K,2)*.1),te=ae.clone().multiplyScalar(.72),ce=g(l[X]||l[0],K*5+1).clone().multiplyScalar(.9+ht(K,6)*.18);if(se===3){let me=$,Ie=10,De=ji(re,J),Be=Ct+De-.006,R=Be+.006+V,T=R+ie;h=Be,p=6;for(let Y=0;Y<Ie;Y++){let Se=Y/Ie*Math.PI*2,fe=(Y+1)/Ie*Math.PI*2,Ae=[Z[0]+Math.cos(Se)*me,Z[1]+Math.sin(Se)*me],Pe=[Z[0]+Math.cos(fe)*me,Z[1]+Math.sin(fe)*me];m([Pe[0],Be,Pe[1]],[Ae[0],Be,Ae[1]],[Ae[0],R,Ae[1]],[Pe[0],R,Pe[1]],u.clone().multiplyScalar(.72),u,6);let xe=[Z[0]+Math.cos(Se)*me*1.18,Z[1]+Math.sin(Se)*me*1.18],_e=[Z[0]+Math.cos(fe)*me*1.18,Z[1]+Math.sin(fe)*me*1.18];x([_e[0],R-ie*.06,_e[1]],[xe[0],R-ie*.06,xe[1]],[Z[0],T,Z[1]],l[1][0],l[1][0],l[1][1],11)}continue}let ee=[q(-$/2,-ve/2),q($/2,-ve/2),q($/2,ve/2),q(-$/2,ve/2)],pe=9,Ee=-9;for(let[me,Ie]of ee){let De=ji(me/Bt+500,Ie/Bt+500);pe=Math.min(pe,De),Ee=Math.max(Ee,De)}let he=Ct+pe-.006,le=Ct+Ee+V;h=Ct+Ee,p=A;for(let me=0;me<4;me++){let Ie=ee[me],De=ee[(me+1)%4];m([De[0],he,De[1]],[Ie[0],he,Ie[1]],[Ie[0],le,Ie[1]],[De[0],le,De[1]],te,ae,A)}let be=10+X,W=Math.min(ve*.09,.012),j=(me,Ie,De)=>{let Be=q(me,Ie);return[Be[0],De,Be[1]]},Q=le-ie*.1*(W>0);if(se===2||ie<.002){let me=ce.clone().multiplyScalar(.95);if(m(j(-$/2,-ve/2,le),j($/2,-ve/2,le),j($/2,ve/2,le),j(-$/2,ve/2,le),me,me,13),$>.04&&K%3===0){let Ie=Math.min($,ve)*.22,De=Ie*.7,Be=$*.18;p=6;for(let R=0;R<4;R++){let T=[[-1,-1],[1,-1],[1,1],[-1,1]][R],Y=[[-1,-1],[1,-1],[1,1],[-1,1]][(R+1)%4];m(j(Be+Y[0]*Ie/2,Y[1]*Ie/2,le),j(Be+T[0]*Ie/2,T[1]*Ie/2,le),j(Be+T[0]*Ie/2,T[1]*Ie/2,le+De),j(Be+Y[0]*Ie/2,Y[1]*Ie/2,le+De),c[5][0],c[5][1],6)}m(j(Be-Ie/2,-Ie/2,le+De),j(Be+Ie/2,-Ie/2,le+De),j(Be+Ie/2,Ie/2,le+De),j(Be-Ie/2,Ie/2,le+De),c[5][2],c[5][2],13)}continue}let Te=le+ie,I=$/2+W,Ge=ve/2+W,qe=ce.clone().multiplyScalar(.82),Oe=ce.clone().multiplyScalar(1.08);if(se===0){let me=$/2+W*.6;m(j(-I,-Ge,Q),j(I,-Ge,Q),j(me,0,Te),j(-me,0,Te),qe,ce,be),m(j(I,Ge,Q),j(-I,Ge,Q),j(-me,0,Te),j(me,0,Te),Oe,ce,be);let Ie=ae.clone().multiplyScalar(.97);x(j(-$/2,-ve/2,le),j(-$/2,ve/2,le),j(-$/2,0,Te-ie*.02),Ie,Ie,Ie,6),x(j($/2,ve/2,le),j($/2,-ve/2,le),j($/2,0,Te-ie*.02),Ie,Ie,Ie,6)}else{let me=Math.max(0,$/2-ve/2);m(j(-I,-Ge,Q),j(I,-Ge,Q),j(me,0,Te),j(-me,0,Te),qe,ce,be),m(j(I,Ge,Q),j(-I,Ge,Q),j(-me,0,Te),j(me,0,Te),Oe,ce,be),x(j(I,-Ge,Q),j(I,Ge,Q),j(me,0,Te),ce,ce,ce,be),x(j(-I,Ge,Q),j(-I,-Ge,Q),j(-me,0,Te),ce.clone().multiplyScalar(.92),ce,ce,be)}if(ht(K,9)<.55&&ve>.012){let me=Math.max(.0035,ve*.09),Ie=(ht(K,10)-.5)*$*.6,De=ve*.14,Be=le+ie*.55,R=Te+ie*.22+me,T=g(f,K),Y=T.clone().multiplyScalar(.8);p=20;let Se=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([fe,Ae])=>[Ie+fe*me/2,De+Ae*me/2]);for(let fe=0;fe<4;fe++){let Ae=Se[fe],Pe=Se[(fe+1)%4];m(j(Pe[0],Pe[1],Be),j(Ae[0],Ae[1],Be),j(Ae[0],Ae[1],R),j(Pe[0],Pe[1],R),Y,T,20)}m(j(Se[0][0],Se[0][1],R),j(Se[1][0],Se[1][1],R),j(Se[2][0],Se[2][1],R),j(Se[3][0],Se[3][1],R),Y,Y,20)}}for(let E=0;E<e.length;E+=9)if(t[E+1]<-.2){for(let S=0;S<9;S++)t[E+S]=-t[E+S];for(let S=0;S<3;S++){let L=E+3+S,P=E+6+S;[e[L],e[P]]=[e[P],e[L]]}let M=E,_=(S,L)=>{for(let P=0;P<L;P++){let N=M/3*L+L+P,G=M/3*L+2*L+P;[S[N],S[G]]=[S[G],S[N]]}};_(n,3),_(s,1),_(r,1),_(a,1)}let b=new pt;b.setAttribute("position",new Ye(e,3)),b.setAttribute("normal",new Ye(t,3)),b.setAttribute("color",new At(new Uint8Array(n.map(E=>Math.round(Math.min(1,E)*255))),3,!0)),b.setAttribute("bb",new Ye(s,1)),b.setAttribute("sh",new Ye(a,1)),b.setAttribute("st",new At(new Uint8Array(r),1));let y=new et({vertexColors:!0,roughness:.8,metalness:0});y.onBeforeCompile=E=>{E.uniforms.uNight=hi,E.vertexShader=`attribute float bb; attribute float sh; attribute float st; varying float vBB; varying float vSH; varying float vST; varying vec3 vHP; varying vec3 vHN;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHP = position; vHN = normal; vBB = bb; vSH = sh; vST = st;`),E.fragmentShader=`uniform float uNight; varying float vBB; varying float vSH; varying float vST; varying vec3 vHP; varying vec3 vHN;
float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`+E.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float st = floor(vST + .5), lit = 0., win = 0.;
        if (st > 9.5 && st < 12.5) {                                              // toits : rangs de tuiles ou d'ardoises
          float k = st > 10.5 && st < 11.5 ? .55 : 1.;
          float row = fract(vHP.y / (vSH * .085 * k));
          diffuseColor.rgb *= .86 + .14 * smoothstep(.0, .25, row);
          diffuseColor.rgb *= .94 + .12 * hh(floor(vec2(dot(vHP.xz, vec2(.7, .7)) / (vSH * .12), vHP.y / (vSH * .085 * k))));
        } else if (st > .5 && st < 5.5 && abs(vHN.y) < .35) {
          vec2 dirW = normalize(vec2(-vHN.z, vHN.x) + 1e-5);
          float sp = vSH * (st > 3.5 ? 1.25 : .95);
          float u = dot(vHP.xz, dirW) / sp, v = (vHP.y - vBB) / vSH, fv = fract(v), fu = fract(u), lv = floor(v);
          vec2 cell = vec2(floor(u), lv + floor(dot(vHP.xz, vHN.xz) / sp * 3.));
          bool shop = lv < .5 && st < 3.5 && hh(cell + 7.) < .5;                    // en ville, des vitrines au rez-de-chauss\xE9e
          float wx = shop ? .12 : .3, wy0 = shop ? .12 : .34, wy1 = shop ? .78 : .82;
          win = step(wx, fu) * step(fu, 1. - wx) * step(wy0, fv) * step(fv, wy1) * step(-.01, v);
          float frame = win * (1. - step(wx + .04, fu) * step(fu, .96 - wx) * step(wy0 + .05, fv) * step(fv, wy1 - .04));
          vec3 glass = shop ? vec3(.2, .26, .3) : vec3(.24, .29, .36);
          diffuseColor.rgb = mix(diffuseColor.rgb, glass, win * .88);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .9, .84), frame * .8);
          if (st < 3.5 && !shop) {                                                 // volets peints, de couleur diff\xE9rente d'une maison \xE0 l'autre
            float sh2 = step(.17, fu) * step(fu, wx) + step(1. - wx, fu) * step(fu, .83);
            sh2 *= step(wy0, fv) * step(fv, wy1);
            float hc = hh(vec2(floor(dot(vHP.xz, vec2(1.3, .7)) / (sp * 4.)), vBB * 97.));
            vec3 vc = hc < .3 ? vec3(.42, .55, .63) : hc < .55 ? vec3(.5, .6, .45) : hc < .75 ? vec3(.55, .25, .2) : vec3(.86, .82, .74);
            diffuseColor.rgb = mix(diffuseColor.rgb, vc, sh2 * .9);
          }
          if (st > .5 && st < 1.5 && lv > .5) {                                    // pans de bois des \xE9tages (poutres, poteaux, croix de Saint-Andr\xE9)
            float beam = 1. - step(.07, fv) * step(fv, .93);
            float fu2 = fract(u * 2.), post = 1. - step(.06, fu2) * step(fu2, .94);
            float diag = (1. - step(.05, abs(fu2 - fv))) + (1. - step(.05, abs(fu2 - 1. + fv)));
            float tim = max(max(beam, post), diag * (1. - win)) * (1. - win * .9);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .21, .14), clamp(tim, 0., 1.) * .85);
          }
          if (st > 1.5 && st < 2.5) diffuseColor.rgb *= .93 + .1 * hh(floor(vec2(u * 6., v * 7.) + floor(v * 7.) * .5));   // moellons
          if (lv < .5 && st < 2.5) diffuseColor.rgb *= .92;                          // rez-de-chauss\xE9e en pierre plus sombre
          lit = step(.55, hh(cell + floor(vBB * 53.)));
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`)};let v=new we(b,y);v.castShadow=!0,v.receiveShadow=!0,Ke.add(v),yu.houses=v}var Mp=null;function za(i,e,t,n,s,r,a,o){let c=new oi(i,e,t,2,n),l=c.index?c.toNonIndexed():c;if(l.translate(s,r,a),o){let u=new Xe(o),f=l.attributes.position.count,h=new Float32Array(f*3);for(let d=0;d<f;d++)u.toArray(h,d*3);l.setAttribute("color",new At(h,3))}return l}function ap(i){let e=i.map(s=>s.index?s.toNonIndexed():s),t=["position","normal","color"].filter(s=>e.every(r=>r.attributes[s])),n=new pt;for(let s of t){let r=e.reduce((c,l)=>c+l.attributes[s].array.length,0),a=new Float32Array(r),o=0;for(let c of e)a.set(c.attributes[s].array,o),o+=c.attributes[s].array.length;n.setAttribute(s,new At(a,3))}return n}function sE(){let i=[],e=[],t=[],n="#fbf8f1",s="#8f9cb0",r="#b9c3d1",a="#1f232b",o="#ffa630",c=(d,p,x,m,g=0,b=0,y=0)=>{i.push(...d,...p,...x);let v=new Xe(m);for(let E=0;E<3;E++)e.push(v.r,v.g,v.b);t.push(g,b,y)},l=[.052,.004,0],u=[-.042,.004,0],f=[[.012,.017,0],[.012,.002,.016],[.012,-.012,0],[.012,.002,-.016]];for(let d=0;d<4;d++){let p=f[d],x=f[(d+1)%4];c(l,p,x,n),c(u,x,p,d===2||d===1?n:"#eef0f2")}c([.052,.006,0],[.07,.002,0],[.052,0,.004],o),c([.052,.006,0],[.052,0,-.004],[.07,.002,0],o);for(let d of[1,-1]){c([-.036,.004,0],[-.07,.002,d*.024],[-.058,.003,0],s);let p=[.024,.006,d*.012],x=[-.02,.006,d*.012],m=[.02,.005,d*.062],g=[-.03,.004,d*.058],b=[.008,.003,d*.098],y=[-.026,.003,d*.094],v=[-.022,.002,d*.132];c(p,x,m,r,0,0,.5),c(x,g,m,s,0,.5,.5),c(m,g,b,s,.5,.5,.78),c(g,y,b,s,.5,.78,.78),c(b,y,v,a,.78,.78,1)}let h=new pt;return h.setAttribute("position",new Ye(i,3)),h.setAttribute("color",new Ye(e,3)),h.setAttribute("wing",new Ye(t,1)),h.computeVertexNormals(),h}function rE(){let i=[],e=Tn===2?21:14,t=sE(),n=new et({vertexColors:!0,roughness:.75,side:Kt,flatShading:!0});n.onBeforeCompile=d=>{d.uniforms.uTime=Qs,d.vertexShader=`uniform float uTime; attribute float wing;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 7. + instanceMatrix[3].z * 3.;
        float glide = smoothstep(-.35, .35, sin(uTime * .8 + ph * 1.7));           // tant\xF4t elles battent des ailes, tant\xF4t elles planent
        float flap = mix(.32, sin(uTime * 9.5 + ph), glide);
        float w = wing * wing;
        transformed.y += w * flap * .07 + wing * .006;
        transformed.z *= 1. - w * abs(flap) * .12;
      #endif`)};let s=new fn(t,n,e);s.castShadow=!1,s.frustumCulled=!1,Ke.add(s);let r=[[-2.2,-1.6,2.2,1.9,.21],[2.6,1.4,1.7,2.3,-.17],[.4,-3.4,2.8,2.7,.13]].slice(0,e/7),a=new rt,o=new Ft,c=new Nn,l=new C,u=new C(1,1,1);i.push(d=>{let p=hi.value<.55;if(s.visible=p,!p)return;let x=0;r.forEach(([m,g,b,y,v],E)=>f(M=>{let _=d*v+M*.16+E*2,S=b+Math.sin(d*.5+M)*.25+M%3*.12;l.set(m+Math.cos(_)*S,y+Math.sin(d*1.3+M*1.7)*.12+M%2*.08,g+Math.sin(_)*S*.7),c.set((v>0?-.3:.3)+Math.sin(d*1.1+M)*.12,-_-(v>0?Math.PI/2:-Math.PI/2),Math.sin(d*1.3+M*1.7)*.1,"YXZ"),o.setFromEuler(c),a.compose(l,o,u.set(1,1,1).multiplyScalar((.85+M%3*.12)*.7)),x<e&&s.setMatrixAt(x++,a)})),s.instanceMatrix.needsUpdate=!0});function f(d){for(let p=0;p<7;p++)d(p)}let h=It&&It.c||[];if(h.length){let d=h.map(re=>{let J=[];for(let ve=0;ve<re.length;ve+=2){let[F,D]=Xa(re[ve],re[ve+1]);J.push(new ye(F,D))}let Z=0,$=[0];for(let ve=1;ve<J.length;ve++)Z+=J[ve].distanceTo(J[ve-1]),$.push(Z);return{p:J,d:$,L:Z}}).filter(re=>re.L>.3),p=Math.min(d.length,Tn===2?16:10),x=ap([za(.1,.024,.05,.01,0,.02,0),za(.06,.008,.047,.004,-.007,.056,0),za(.012,.012,.052,.005,.046,.016,0)]),m=za(.056,.02,.044,.006,-.007,.042,0),g=ap([-1,1].flatMap(re=>[-1,1].map(J=>{let Z=new nn(.0115,.0115,.009,10);return Z.rotateX(Math.PI/2),Z.translate(re*.031,.0115,J*.023),Z}))),b=ap([-1,1].flatMap(re=>[za(.004,.007,.011,.002,.0505,.024,re*.016,"#fff6c8"),za(.004,.006,.01,.002,-.0505,.024,re*.017,"#ff3b30")])),y=new Nt({roughness:.32,clearcoat:.9,clearcoatRoughness:.2}),v=new et({color:"#203a5c",roughness:.08,metalness:.55,envMapIntensity:1.6}),E=new et({color:"#1d1d22",roughness:.8}),M=new $t({vertexColors:!0,toneMapped:!1}),_=new fn(x,y,p),S=new fn(m,v,p),L=new fn(g,E,p),P=new fn(b,M,p),N=["#e74c3c","#ffcf3a","#3d8bfd","#f4f1ea","#2ecc71","#ff8a3a","#9b6bff","#1abc9c","#ff7aa2","#5a6b7d"];for(let re=0;re<p;re++)_.setColorAt(re,Mt(N[re%N.length]));let G=new dn(.14,.085);G.rotateX(-Math.PI/2),G.translate(0,.0015,0);let se=new fn(G,new $t({map:ro(),color:"#000",transparent:!0,opacity:.42,depthWrite:!1}),p);for(let re of[_,S,L,P,se])re.castShadow=!1,re.receiveShadow=re!==P&&re!==se,re.frustumCulled=!1,Ke.add(re);let A=re=>re.map((J,Z)=>Z%4===3),X=Array.from({length:p},(re,J)=>({r:d[J%d.length],s:ht(J,40)*d[J%d.length].L,dir:ht(J,41)<.5?1:-1,sp:.16+ht(J,42)*.1,wait:0})),k=A(X),K=0;i.push(re=>{let J=Math.min(.1,Math.max(0,re-K));K=re,X.forEach((Z,$)=>{Z.wait>0?Z.wait-=J:Z.s+=Z.dir*Z.sp*J,Z.s>Z.r.L&&(Z.s=Z.r.L,Z.dir=-1,Z.wait=.8+ht($,43)*2),Z.s<0&&(Z.s=0,Z.dir=1,Z.wait=.8+ht($,44)*2);let ve=Z.r.d,F=1;for(;F<ve.length-1&&ve[F]<Z.s;)F++;let D=Z.r.p[F-1],O=Z.r.p[F],B=(Z.s-ve[F-1])/Math.max(1e-6,ve[F]-ve[F-1]),z=D.x+(O.x-D.x)*B,q=D.y+(O.y-D.y)*B,V=Math.atan2(-(O.y-D.y)*Z.dir,(O.x-D.x)*Z.dir),ie=Z.wait>0?0:Math.abs(Math.sin(re*22+$))*.0012;l.set(z,Ct+Ki(z,q)+.001+ie,q),c.set(0,V,0),o.setFromEuler(c),a.compose(l,o,(k[$]?u.set(1.18,1.16,1.02):u.set(1,1,1)).multiplyScalar(.55)),_.setMatrixAt($,a),S.setMatrixAt($,a),L.setMatrixAt($,a),P.setMatrixAt($,a),se.setMatrixAt($,a)}),_.instanceMatrix.needsUpdate=!0,S.instanceMatrix.needsUpdate=!0,L.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,se.instanceMatrix.needsUpdate=!0,M.color.setScalar(.55+hi.value*1.6)})}i.push(()=>{if(Xi.cafeGlass){let d=hi.value;Xi.cafeGlass[0].emissiveIntensity=d*1.6,Xi.cafeGlass[1].emissiveIntensity=d*1.2}}),Mp=d=>{for(let p of i)p(d)}}var eo=null;ze.sync=(i,e)=>{if(!ze.ok||!i)return;vn=i;for(let s of i.players){IS(s,e===s.n);let r=St[s.n];r.g.visible=!Yc.has(s.n),r.mau.visible=!!s.maurice;let a=r.forceQ!=null?r.forceQ:s.mission==="Quad"&&!s.hosp&&!s.jail,o=a?.2:0;r.quad.visible=a,r.crates.visible=r.forceC!=null?r.forceC:s.mission==="M2",r.body.position.y=o,r.lift=o,r.sp.position.y=r.hy+o,r.mau.position.y=r.mauY+o,r.crates.position.y=o,US(s)}for(let s of $s)i.players.some(r=>r.n===s)||(St[s].g.visible=!1);OS(i);let t=i.players[i.cur];if(t&&!i.over&&!t.rank){let s=St[t.n],r=Mt(Jt.colors[t.n]);eo!==t.n&&(io.uniforms.uA.value=0,eo=t.n,cn()>0&&zu(s.at.clone().setY(s.at.y+.005),Jt.colors[t.n],.9,.7)),Xn.visible=!0,li.visible=!0,io.uniforms.uCol.value.copy(r),Lu.color.copy(r).multiplyScalar(2),Zt.has(k0)||Zt.add(k0)}else Xn.visible=!1,li.visible=!1,eo=null;let n=Math.max(0,...i.players.map(s=>s.rank?1:(v0[s.pos]!=null?v0[s.pos]:s.pos)/59));if($0(i.over?.92:wu(.12,.95,n)*.92),Ni&&_n!=="free"){let s=i.players.find(r=>r.n===Ni);s&&co(s)}ct()};function k0(){if(!eo||!Xn.visible)return!1;let i=St[eo];return Xn.position.set(i.g.position.x,i.g.position.y+1.2,i.g.position.z),li.position.set(i.g.position.x,i.at.y+.006,i.g.position.z),!!i.anim}ze.follow=i=>{if(!ze.ok||(Ni=i,performance.now()<Qn))return;_n="follow",Rs(!1);let e=vn&&vn.players.find(t=>t.n===i);e&&co(e),ct()};ze.overview=()=>{ze.ok&&(_n="overview",Qn=0,Ni=null,Hu(),Rs(!1),ct())};ze.recenter=()=>{if(Qn=0,_n="follow",Rs(!1),Ni&&vn){let i=vn.players.find(e=>e.n===Ni);if(i){co(i),ct();return}}ze.overview()};ze.setMe=(i,e)=>{ze.ok&&(sb(i,e),vn&&ze.sync(vn))};var Nr=null,Yc=new Set;function aE(i){if(!i)return null;let e=It&&It.places||[],t=It&&It.spots||{};if(i.place){let n=e.find(s=>s[0]===i.place);if(n)return{x:n[1],y:n[2],r:Math.max(n[4],n[5])}}return i.spot&&t[i.spot]?{x:t[i.spot][0],y:t[i.spot][1],r:i.spot==="tours"?34:24}:i.tile!=null&&Lt&&Lt.pos[i.tile]?{x:Lt.pos[i.tile][0],y:Lt.pos[i.tile][1],r:18}:null}ze.flyTo=i=>{if(!ze.ok)return!1;let e=aE(i);if(!e)return!1;let t=Qt(e.x,e.y),n=ot.aspect<.9;Nr&&Zt.delete(Nr),_n="free",Qn=performance.now()+1e9,Rs(!1),As=2.3,Object.assign(st,{tx:t.x,tz:t.z,pol:i.pol||.96,az:oo()+(i.az!=null?i.az:-.32),dist:on(ao(e.r*Bt*(n?1.25:1.05))*(i.zoom||1),1.25,4)}),Nr=c=>(st.az+=c*.06,!0),Zt.add(Nr),Yc.clear();let s=Math.sin(st.pol)*st.dist,r=new C(t.x+s*Math.sin(st.az),t.y+Math.cos(st.pol)*st.dist,t.z+s*Math.cos(st.az)),a=new lc(t,r),o=new C;for(let c in St){let l=St[c];if(!l.g.visible)continue;(l.g.position.distanceTo(t)<Math.max(.55,st.dist*.55)||a.closestPointToPoint(l.g.position,!0,o).distanceTo(l.g.position)<Math.max(.4,st.dist*.3))&&(Yc.add(c),l.g.visible=!1)}return ct(),!0};ze.flyEnd=()=>{if(Nr){Zt.delete(Nr),Nr=null;for(let i of Yc)St[i]&&(!vn||vn.players.some(e=>e.n===i))&&(St[i].g.visible=!0);if(Yc.clear(),!!ze.ok){if(Qn=0,As=2.8,jn(1.6,()=>{As=5.5}),Ni&&vn){let i=vn.players.find(e=>e.n===Ni);if(i){_n="follow",co(i),ct();return}}ze.overview()}}};var bn=null,to=null;function Rp(){bn&&(Ke.remove(bn),bn.traverse(i=>{i.geometry&&i.geometry.dispose()}),bn=null,to&&(Zt.delete(to),to=null),ze._freeze=!1,Xn&&(Xn.visible=!0),li&&(li.visible=!0))}function oE(i,e,t,n){let s=["#f4c34a","#c9d2dc","#d58a4a"][i],r=["#8a5a10","#5d6670","#7a4120"][i],a=Kn(256,256,u=>{let f=u.createLinearGradient(0,0,0,256);f.addColorStop(0,s),f.addColorStop(1,r),u.fillStyle=f,u.fillRect(0,0,256,256),u.font='400 170px "Lilita One",sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineWidth=22,u.strokeStyle="#1b0f08",u.strokeText(String(i+1),128,140),u.fillStyle="#fff",u.fillText(String(i+1),128,140)}),o=new Nt({color:s,metalness:i===0?.7:.55,roughness:.3,clearcoat:.6}),c=new Nt({map:a,metalness:.2,roughness:.35,clearcoat:.8}),l=new we(new oi(e,t,n,3,.03),[o,o,o,o,c,o]);return l.castShadow=l.receiveShadow=!0,l}ze.podium=i=>{if(!ze.ok||!i||!i.length)return;Rp(),Uu(!1);let e=Lt.pos[59],t=Qt(e[0],e[1],0),n=new C(-t.x,0,-t.z).normalize(),s=t.x+n.x*1.05,r=t.z+n.z*1.05,a=Ct+Ki(s,r);bn=new gt,bn.position.set(s,a-1.2,r),Ke.add(bn);let o=new Nt({color:"#7a1420",roughness:.75,sheen:1,sheenColor:Mt("#ff6a7a")}),c=new we(new nn(1.08,1.16,.26,72),[o,new et({color:"#2a1810",roughness:.4}),o]);c.position.y=.13,c.receiveShadow=!0,bn.add(c);let l=new we(new ls(1.1,.028,10,96),eb());l.rotation.x=Math.PI/2,l.position.y=.26,bn.add(l);let u=new we(new ls(1.14,.012,6,96),new et({color:"#fff2c0",emissive:"#ffd77a",emissiveIntensity:2.6}));u.rotation.x=Math.PI/2,u.position.y=.2,bn.add(u);let f=oo(),h=f,d=[{x:0,h:.62},{x:-.6,h:.44},{x:.6,h:.31}],p=[];d.forEach((b,y)=>{if(!i[y])return;let v=oE(y,.54,b.h,.5);v.position.set(b.x,.26+b.h/2,0),bn.add(v),p.push(new C(b.x,.26+b.h,0))});for(let b=3;b<i.length;b++){let y=b-3,v=y%2?-1:1,E=(96+Math.floor(y/2)*30)*Math.PI/180;p.push(new C(Math.sin(E)*v*.88,.26,Math.cos(E)*.88))}bn.rotation.y=h,ei(1.1,b=>{bn.position.y=a-1.2+1.2*Br(b)}),ze._freeze=!0,Xn&&(Xn.visible=!1),li&&(li.visible=!1),qt.maurice&&(qt.maurice.visible=!1);for(let b of $s)St[b]&&!i.includes(b)&&(St[b].g.visible=!1);let x=[2.9,1.6,.9,.35,.35,.35,.35,.35];i.forEach((b,y)=>{let v=St[b];v&&(v.g.visible=!1,jn(x[y]||.35,()=>{if(!bn)return;let E=p[y].clone().applyAxisAngle(new C(0,1,0),h).add(new C(s,a,r));v.g.position.copy(E),v.at=E.clone(),v.g.rotation.y=h,v.tsc=y===0?1.16:y<3?1.04:.82,v.g.visible=!0,v.body.position.y=0,v.lift=0,v.sp.position.y=v.hy,v.quad.visible=!1,v.crates.visible=!1,v.mau.visible=!1,ei(.55,M=>v.g.scale.setScalar(v.tsc*Br(M))),vt.glow.emit({at:E.clone().setY(E.y+.5),n:y===0?60:26,palette:y===0?["#ffd34a","#fff3c0","#ffffff"]:["#ffffff",Jt.colors[b]||"#ffd34a"],hdr:2.4,size:.07,speed:2,up:1,life:1,grav:-1.5}),y===0&&(vt.conf.burst(E.clone().setY(E.y+1.2),180,Q0,1.3),Ou(E.clone().setY(E.y+1),"#ffd34a",7,1.6),Zs(.5),Gu(E.clone().setY(E.y+1.55),"CHAMPION !","#ffd34a",.55,2.6)),ct()}))}),$0(.88,!0);for(let b=0;b<6;b++)jn(3+b*2.4,()=>{bn&&mb(3)});_n="free",Qn=performance.now()+1e9,Rs(!1);let m=ot.aspect<.9,g=m?-.1:-.8;Object.assign(st,{tx:s+Math.sin(f)*g,tz:r+Math.cos(f)*g,pol:m?.98:1,az:f,dist:ao(m?2:2.45)}),jn(3.6,()=>{if(!bn||to)return;let b=0;to=y=>bn?(b+=y,st.az=f+Math.sin(b*.22)*.55,!0):!1,Zt.add(to),ct()}),ct()};ze.endPodium=()=>{Rp(),ct()};ze.reset=()=>{if(ze.ok){Rp(),Uu(!1),vn=null,eo=null;for(let i in $n)$n[i].shown={y:0,o:0},$n[i].cubes.count=0,$n[i].sig="",$n[i].sigObj=null;qt.missionSig="",qt.trophSig="",jc=-1,Kc(0),jc=0,ze.overview(),cn()>0&&!Jc&&(Object.assign(lt,{tx:0,tz:0,dist:st.dist*2.1,pol:.2,az:st.az-1.3}),As=1.7,jn(2.6,()=>{As=5.5}))}};var qi=null,cE=(i,e,t,n,s)=>{let r=s*s,a=r*s;return .5*(2*e+(-i+t)*s+(2*i-5*e+4*t-n)*r+(-i+3*e-3*t+n)*a)};ze.intro=(i,e=6.2)=>new Promise(t=>{if(!ze.ok||cn()===0||Jc){t();return}ze.skipIntro(),ze.idleSpin(!1);let n=It&&It.spots||{},s=oo(),r=ot.aspect<.9,a=(g,b)=>{let y=Qt(g,b,0);return[y.x,y.z]},o=n.tours?a(n.tours[0],n.tours[1]+40):[1.3,-4.1],c=n.cafe?a(n.cafe[0]+20,n.cafe[1]+30):[-2,.3],l=Lt.pos[0],u=a(l[0],l[1]),f=[[o[0]+.6,o[1]-.3,3.4,1.18,s+2.5],[o[0]-.3,o[1]+1.4,5.2,1,s+1.9],[(o[0]+c[0])/2,(o[1]+c[1])/2+.6,7.2,.82,s+1.1],[c[0]+.2,c[1]+.3,3.6,1.08,s+.55],[u[0],u[1]+.2,r?3.6:3.2,1.02,s+.2],[u[0],u[1]+.25,r?4.4:4,.92,s]],h=f.length-1,d=i.filter(g=>St[g]);for(let g of d)St[g].hold=!0,St[g].g.scale.setScalar(.001);let p=0;_n="free",Qn=performance.now()+1e9,Rs(!1);let x=g=>{if(qi!==x)return!1;x.manual||(x.t=(performance.now()-x.t0)/1e3/e);let b=Math.min(1,x.t),y=so(b)*h,v=Math.min(h-1,Math.floor(y)),E=y-v,M=L=>f[Math.max(0,Math.min(h,L))],_=L=>cE(M(v-1)[L],M(v)[L],M(v+1)[L],M(v+2)[L],E);Object.assign(lt,{tx:_(0),tz:_(1),dist:_(2),pol:_(3),az:_(4)}),Object.assign(st,lt);let S=Math.floor(on((b-.66)/.26,0,1)*d.length+(b>.66?1:0));for(;p<Math.min(S,d.length);){let L=St[d[p]],P=p++;if(L.hold=!1,ei(.5,N=>L.g.scale.setScalar(Math.max(.001,L.tsc*Br(N)))),vt.glow.emit({at:L.g.position.clone().setY(L.g.position.y+.5),n:18,palette:["#ffffff",Jt.colors[d[P]]||"#ffd34a"],hdr:2.2,size:.06,speed:1.6,up:1,life:.7,grav:-1.5}),window.SND&&SND.select&&P===d.length-1)try{SND.stamp()}catch{}}return b>=1?(m(),!1):!0},m=()=>{if(qi===x){qi=null;for(let g of d){let b=St[g];b.hold=!1,b.g.scale.x<b.tsc*.9&&b.g.scale.setScalar(b.tsc)}Qn=0,_n="overview",As=3,jn(1.2,()=>{As=5.5}),t(),ct()}};x.t=0,x.t0=performance.now(),qi=x,x.finish=m,Zt.add(x),ct()});ze.skipIntro=()=>{qi&&qi.finish&&qi.finish()};ze.idleSpin=i=>{ze.ok&&(ze._spin&&(Zt.delete(ze._spin),ze._spin=null),i&&(Hu(),st.pol=.78,st.dist=ao(ot.aspect<.9?7.4:9.5),ze._spin=e=>(st.az+=e*.09,lt.az=st.az,!0),Zt.add(ze._spin),ct()))};function lE(i,e){if(!xn.post)return;let t=wt.extensions;if(!wt.capabilities.isWebGL2||!(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"))){xn.post=!1,wt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));return}try{let n=new tn(i,e,{type:pn,samples:/nomsaa/.test(Js)?0:wt.capabilities.isWebGL2?xn.msaa:0});if(Cn=new ru(wt,n),Cn.addPass(new au(Ke,ot)),Cn.addPass(new js({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); bool bad = !(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b) || c.r > 6e4 || c.g > 6e4 || c.b > 6e4;
          gl_FragColor = bad ? vec4(0., 0., 0., 1.) : vec4(clamp(c.rgb, 0., 24.), c.a); }`})),Ja=new Ba(new ye(i/2,e/2),.38,.4,1.65),/nobloom/.test(Js)||Cn.addPass(Ja),Fr=new js({uniforms:{tDiffuse:{value:null},uTime:{value:0},uNight:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uNight; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - .5;
          float v = smoothstep(.9, .28, length(d * vec2(1., .92))); c.rgb *= mix(.62 - uNight * .1, 1., v);
          float l = dot(c.rgb, vec3(.2126, .7152, .0722)); c.rgb = mix(vec3(l), c.rgb, 1.1);
          c.rgb *= mix(vec3(1.03, 1., .96), vec3(.96, .98, 1.06), uNight);
          c.rgb += (fract(sin(dot(vUv * vec2(812., 931.) + fract(uTime) * 61.7, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .018 * max(l, .05);
          gl_FragColor = c; }`}),/nograde/.test(Js)||Cn.addPass(Fr),!/notilt/.test(Js))for(let s of[[1,0],[0,1]]){let r=new js({uniforms:{tDiffuse:{value:null},uDir:{value:new ye(s[0],s[1])},uPx:{value:new ye(1/i,1/e)},uFocus:{value:.5},uBand:{value:.2},uAmt:{value:Tn===2?2.3:1.7}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uDir; uniform vec2 uPx; uniform float uFocus; uniform float uBand; uniform float uAmt; varying vec2 vUv;
          void main(){ float dy = vUv.y - uFocus; float k = smoothstep(uBand, uBand + .34, abs(dy) * (dy > 0. ? 1.15 : .55)); float r = k * k * uAmt;
            if (r < .05) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
            vec2 st = uDir * uPx * r; vec4 c = texture2D(tDiffuse, vUv) * .2270;
            c += (texture2D(tDiffuse, vUv + st * 1.3846) + texture2D(tDiffuse, vUv - st * 1.3846)) * .3162;
            c += (texture2D(tDiffuse, vUv + st * 3.2308) + texture2D(tDiffuse, vUv - st * 3.2308)) * .0703;
            gl_FragColor = c; }`});ws.push(r),Cn.addPass(r)}Cn.addPass(new ou)}catch{Cn=null,Ja=null,Fr=null,ws=[]}}function hE(i){if(!ws.length)return;let e=_n==="follow"&&Ni&&St[Ni];if(e){let n=e.g.position.clone();n.y+=.45,n.project(ot),vi.goalF=zi.clamp((n.y+1)/2,.2,.8),vi.goalBand=ot.aspect<.9?.1:.12}else vi.goalF=ot.aspect<.9?.5:.47,vi.goalBand=(ot.aspect<.9?.2:.24)+(_n==="free"?.14*on((3-lt.dist)/2,0,1):0);let t=1-Math.exp(-i*4);vi.f+=(vi.goalF-vi.f)*t,vi.band+=(vi.goalBand-vi.band)*t;for(let n of ws)n.uniforms.uFocus.value=vi.f,n.uniforms.uBand.value=vi.band}var Pr=null;function uE(i){let e=o=>{for(let c=o;c;c=c.parent)if(!c.visible)return!1;return!0},t={[ri]:an,[an]:ri,[Kt]:Kt},n=new Map,s=0;for(let o of i)o.isLight||(o.updateMatrixWorld(!0),o.traverse(c=>{if(!c.isMesh||c.isInstancedMesh||c.isSkinnedMesh||c.isBatchedMesh||!c.castShadow||!e(c))return;let l=c.material,u=c.geometry;if(!l||Array.isArray(l)||!l.visible||l.alphaTest>0||l.transparent||l.alphaHash||l.displacementMap&&l.displacementScale||c.customDepthMaterial||c.morphTargetInfluences||!u||!u.attributes.position||u.morphAttributes&&Object.keys(u.morphAttributes).length||u.drawRange.start!==0||u.drawRange.count!==1/0)return;let f=l.shadowSide!=null?l.shadowSide:t[l.side];n.has(f)||n.set(f,[]),n.get(f).push(c),s++}));if(s<8)return;let r=new C;Pr=new gt,Pr.name="ombres-fixes";for(let[o,c]of n){let l=0,u=0;for(let b of c){let y=b.geometry;l+=y.attributes.position.count,u+=y.index?y.index.count:y.attributes.position.count}let f=new Float32Array(l*3),h=new Uint32Array(u),d=0,p=0;for(let b of c){let y=b.geometry,v=y.attributes.position,E=v.count;for(let M=0;M<E;M++)r.fromBufferAttribute(v,M).applyMatrix4(b.matrixWorld),f[(d+M)*3]=r.x,f[(d+M)*3+1]=r.y,f[(d+M)*3+2]=r.z;if(y.index){let M=y.index.array;for(let _=0;_<M.length;_++)h[p+_]=M[_]+d;p+=M.length}else{for(let M=0;M<E;M++)h[p+M]=d+M;p+=E}d+=E,b.castShadow=!1}let x=new pt;x.setAttribute("position",new At(f,3)),x.setIndex(new At(h,1)),x.computeBoundingSphere();let m=new $t({colorWrite:!1,depthWrite:!1});m.shadowSide=o;let g=new we(x,m);g.castShadow=!0,g.frustumCulled=!1,g.layers.set(1),g.matrixAutoUpdate=!1,Pr.add(g)}Pr.layers.set(1),Ke.add(Pr);let a=new Set(Object.values(Ep));for(let o of i)!o.isLight&&!a.has(o)&&o.traverse(c=>{a.has(c)||(c.updateMatrix(),c.matrixAutoUpdate=!1)});Bn.shadow.camera.layers.enable(1),Pr.userData.merged=s}async function fE(){if(!wt||!Ke||!ot)return;let i=new gt;i.position.set(0,-30,0);try{i.add(ub(),new we(Ka,Ap),Ts("pleine")),i.add(new rs(new Oi({map:fb("+1","#ffd34a"),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}))),i.add(new we(Nu||(Nu=new cs(.7,1,48)),new $t({color:"#ffffff",transparent:!0,depthWrite:!1,blending:Rn,toneMapped:!1}))),i.add(new we(new dn(.1,.1),new et({map:ro(),alphaTest:.4,roughness:.55}))),vt.conf&&(vt.conf.mesh.visible=!0),Ke.add(i),wt.compileAsync?await wt.compileAsync(Ke,ot):wt.compile(Ke,ot)}catch{}Ke.remove(i),vt.conf&&!vt.conf.alive&&(vt.conf.mesh.visible=!1)}function Su(){let i=Ys.clientWidth,e=Ys.clientHeight;if(!i||!e)return;if(wt.setSize(i,e,!1),ot.aspect=i/e,ot.fov=ot.aspect<.9?46:38,ot.updateProjectionMatrix(),Cn){Cn.setSize(i,e),Ja&&Ja.resolution.set(i/2,e/2);let n=wt.getPixelRatio();for(let s of ws)s.uniforms.uPx.value.set(n/(i*n),n/(e*n))}let t=e*wt.getPixelRatio()/(2*Math.tan(zi.degToRad(ot.fov)/2));for(let n of[vt.glow,vt.puff])n&&(n.mat.uniforms.uScale.value=t);ja&&(ja.material.uniforms.uScale.value=t),_n==="overview"&&Hu(),ct()}ze.init=async i=>{Jt=i,Ys=i.container,i.names&&i.names.length&&($s=i.names.slice());try{Hn=document.createElement("canvas"),Hn.className="stage3d",Ys.appendChild(Hn),wt=new eu({canvas:Hn,antialias:!xn.post&&!Bc,powerPreference:"high-performance",alpha:!1})}catch{return ze.failed=!0,!1}Hn.addEventListener("webglcontextlost",n=>{n.preventDefault(),ze.ok=!1,ze.failed=!0,Jt.onFail&&Jt.onFail()}),iS=Bc?1.5:2,wt.setPixelRatio(Math.min(window.devicePixelRatio||1,Bc?1.25:zc?1.6:1.75)),wt.shadowMap.enabled=!0,wt.shadowMap.type=yr,wt.shadowMap.autoUpdate=!1,wt.debug.checkShaderErrors=/debug/.test(Js),wt.toneMapping=Sr,wt.toneMappingExposure=1,Bu=wt.capabilities.getMaxAnisotropy(),ot=new ln(40,1,.1,140),qc=document.createElement("div"),qc.className="fx3layer",Ys.appendChild(qc);try{await Promise.race([document.fonts.load('80px "Lilita One"'),new Promise(n=>setTimeout(n,1200))])}catch{}[Lt,Sp,It]=await Promise.all([fetch("data/board.json?v=6").then(n=>n.json()),fetch("data/tiles.json?v=6").then(n=>n.json()).catch(()=>({})),fetch("data/relief.json?v=16").then(n=>n.json()).catch(()=>null),fetch("data/terrain.bin?v=3").then(n=>n.ok?n.arrayBuffer():null).then(n=>{if(!n)return;let s=new Uint16Array(n);Ga=Math.round(Math.sqrt(s.length)),wn=new Float32Array(s.length);for(let r=0;r<s.length;r++)wn[r]=s[r]/1e4}).catch(()=>null)]);let t=wt.capabilities.maxTextureSize>=8192&&!Bc&&!zc&&Math.max(screen.width,screen.height)*(window.devicePixelRatio||1)>=1800;pS(),gS();try{bS()}catch(n){console.warn("relief",n)}try{eE()}catch(n){console.warn("monuments",n)}try{uE(Ke.children.slice())}catch(n){console.warn("ombres fixes",n)}try{xn.ambient&&rE()}catch(n){console.warn("vie",n)}return hp("img/board_512.webp?v=6").then(n=>{n&&!W0&&E0(n)}),LS(),HS(),AS(),yS(),MS(),GS(),vt.glow=new Iu(Tn===2?700:400,!0),vt.puff=new Iu(160,!1),vt.conf=new bp(Tn===0?120:220),Ke.add(vt.glow.points,vt.puff.points,vt.conf.mesh),yi=new fn(nb(),ib(),48),yi.count=0,yi.castShadow=!0,yi.frustumCulled=!1,Ke.add(yi),qt.maurice=Ts("vide"),qt.maurice.visible=!1,Ke.add(qt.maurice,qt.missions,qt.troph),sb(i.me||"Reda",i.order),Kc(0),lE(Math.max(1,Ys.clientWidth),Math.max(1,Ys.clientHeight)),Cn&&Cn.setPixelRatio(wt.getPixelRatio()),Su(),window.addEventListener("resize",Su),new ResizeObserver(Su).observe(Ys),uS(),Hu(),Object.assign(lt,st),ze.ok=!0,ct(),jn(.3,fE),jn(.6,()=>hp(`img/board_${t?4096:2048}.webp?v=6`).then(n=>{n&&E0(n)})),!0};ze.pause=i=>{Au=!!i,Au||(Va=0,ct())};ze.cardUrl=X0;ze.TROPH_REF=V0;ze.OBJ=Eu;ze.MISS=Tu;ze.quality=Tn;ze.calm=i=>{dp=Math.max(dp,performance.now()+i)};ze.dbg=()=>({renderer:wt,scene:Ke,camera:ot,composer:Cn,Q:xn,tilt:ws,bloom:Ja,anims:Zt,pawns:St,shadowProxy:Pr,idleDiv:Dr,pendingPR:Gc});ze.snapshot=()=>{if(!ze.ok)return null;let i={...lt};Object.assign(lt,{tx:.3,tz:1.5,dist:ao(ot.aspect<.9?6:4.7),pol:.92,az:oo()+.32}),mp(0),db(fp),j0();let e=wt.domElement,t=document.createElement("canvas");t.width=e.width,t.height=e.height;try{t.getContext("2d").drawImage(e,0,0)}catch{return null}return Object.assign(lt,i),mp(0),ct(),t};ze._acc=(i,e,t)=>{let n=St[i];if(!n)return;n.forceQ=e,n.forceC=t;let s=e?.2:0;n.quad.visible=e,n.crates.visible=t,n.body.position.y=s,n.lift=s,n.sp.position.y=n.hy+s,n.crates.position.y=s,ct()};ze._dbg={state:()=>({key:Bn.intensity,hemi:Za.intensity,env:Ke.environmentIntensity,n:hi.value,exp:wt.toneMappingExposure,goal:jc}),night:i=>{Kc(i),ct()},cam:i=>{Object.assign(st,i),Object.assign(lt,i),_n="free",Qn=performance.now()+1e9,ct()},camGet:()=>({cam:{...lt},goal:{...st},mode:_n,near:ot.near,y:ot.position.y}),frame:(i,e,t,n,s)=>{let r=St[i];if(!r)return;K0=s||0;let a={tx:r.g.position.x,tz:r.g.position.z,dist:e,pol:t,az:n};Object.assign(st,a),Object.assign(lt,a),_n="free",Qn=performance.now()+1e9,ct()},figState:i=>{let e=St[i];return e&&{vis:e.g.visible,pos:e.g.position.toArray().map(t=>+t.toFixed(2)),sc:+e.g.scale.x.toFixed(2),tsc:e.tsc,fig3d:e.fig3d,runW:e.runW,acts:e.acts?Object.keys(e.acts):null,runUntil:(e.runUntil||0)-performance.now()}},introAt:i=>{qi&&(qi.manual=!0,qi.t=i,ct())},pos:i=>St[i]&&St[i].g.position.toArray(),lineup:(i,e,t,n)=>{ze._freeze=!0,$s.filter(s=>St[s]&&St[s].g.visible).forEach((s,r)=>{let a=St[s];a.g.position.set(i+r*t,0,e),a.g.position.y=Es(a.g.position),a.g.rotation.y=0,a.tsc=n||1.1,a.g.scale.setScalar(a.tsc),a.at=a.g.position.clone()}),ct()},look:(i,e,t,n)=>{let s=St[i];if(!s)return;let r={tx:s.g.position.x,tz:s.g.position.z,dist:e||1.6,pol:t||1.15,az:n||0};Object.assign(st,r),Object.assign(lt,r),_n="free",Qn=performance.now()+1e9,ct()}};for(let i of["sync","event","houses","gold","target","roll","coin","podium","endPodium","reset","setMe","intro","follow","overview"]){let e=ze[i];typeof e=="function"&&(ze[i]=function(){return Xc=!0,e.apply(this,arguments)})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
