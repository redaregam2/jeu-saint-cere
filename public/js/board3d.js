var zm=0,zf=1,Gm=2;var Er=1,Vm=2,Pa=3,oi=0,cn=1,Jt=2,ys=0,js=1,Pn=2,Gf=3,Vf=4,Wm=5;var Tr=100,qm=101,Xm=102,jm=103,Ym=104,Km=200,Jm=201,Zm=202,$m=203,Wf=204,qf=205,Qm=206,eg=207,tg=208,ng=209,ig=210,sg=211,rg=212,ag=213,og=214,Ul=0,Ol=1,Bl=2,ha=3,Hl=4,kl=5,zl=6,Gl=7,fh=0,cg=1,lg=2,Wi=0,dc=1,pc=2,mc=3,gc=4,bc=5,xc=6,wr=7,Af="attached",hg="detached",Xf=300,Ar=301,Ia=302,dh=303,ph=304,Ci=1e3,mi=1001,ua=1002,nn=1003,mh=1004;var Rr=1005;var fn=1006,La=1007;var xi=1008;var $n=1009,jf=1010,Yf=1011,Da=1012,gh=1013,Li=1014,ci=1015,gn=1016,bh=1017,xh=1018,Cr=1020,Kf=35902,Jf=35899,Zf=1021,$f=1022,vi=1023,cs=1026,Ms=1027,vh=1028,_h=1029,Ys=1030,yh=1031;var Mh=1033,vc=33776,_c=33777,yc=33778,Mc=33779,Sh=35840,Eh=35841,Th=35842,wh=35843,Ah=36196,Rh=37492,Ch=37496,Ph=37488,Ih=37489,Sc=37490,Lh=37491,Dh=37808,Nh=37809,Fh=37810,Uh=37811,Oh=37812,Bh=37813,Hh=37814,kh=37815,zh=37816,Gh=37817,Vh=37818,Wh=37819,qh=37820,Xh=37821,jh=36492,Yh=36494,Kh=36495,Jh=36283,Zh=36284,Ec=36285,$h=36286,ug=2200,fg=2201,dg=2202,dr=2300,pr=2301,Nl=2302,Rf=2303,hr=2400,ur=2401,Lo=2402,Qh=2500,pg=2501,Qf=0,Tc=1,Na=2,mg=3200;var wc=0,gg=1,Ss="",Xt="srgb",Wn="srgb-linear",Do="linear",Lt="srgb";var Fl=7680;var bg=519,xg=512,vg=513,_g=514,ed=515,yg=516,Mg=517,td=518,nd=519,id=35044,eu=35048;var sd="300 es",gi=2e3,fa=2001;function Tb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sg(){let i=da("canvas");return i.style.display="block",i}var Wp={},pa=null;function No(...i){let e="THREE."+i.shift();pa?pa("log",e,...i):console.log(e,...i)}function Eg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=Eg(i);let e="THREE."+i.shift();if(pa)pa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Eg(i);let e="THREE."+i.shift();if(pa)pa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fr(...i){let e=i.join(" ");e in Wp||(Wp[e]=!0,rt(...i))}function Tg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wg={[Ul]:Ul,[Bl]:zl,[Hl]:Hl,[ha]:kl,[Ol]:Ol,[zl]:Bl,[Gl]:Gl,[kl]:ha},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,Ro=Math.PI/180,mr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function Ab(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rb(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function Cb(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function Pb(i,e=1){return e-Math.abs(rd(i,e*2)-e)}function Ib(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Db(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nb(i,e){return i+Math.random()*(e-i)}function Fb(i){return i*(.5-Math.random())}function Ub(i){i!==void 0&&(qp=i);let e=qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ob(i){return i*Ro}function Bb(i){return i*mr}function Hb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*f,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*u,o*l);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(i,e){if(e.constructor===Float32Array)return i;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cd(i,e){if(e.constructor===Float32Array)return i;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var qi={DEG2RAD:Ro,RAD2DEG:mr,generateUUID:Di,clamp:dt,euclideanModulo:rd,mapLinear:Ab,inverseLerp:Rb,lerp:Co,damp:Cb,pingpong:Pb,smoothstep:Ib,smootherstep:Lb,randInt:Db,randFloat:Nb,randFloatSpread:Fb,seededRandom:Ub,degToRad:Ob,radToDeg:Bb,isPowerOfTwo:Hb,ceilPowerOfTwo:kb,floorPowerOfTwo:ad,setQuaternionFromProperEuler:zb,normalize:cd,denormalize:od},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],b=r[a+3];if(f!==b||c!==h||l!==d||u!==p){let m=c*h+l*d+u*p+f*b;m<0&&(h=-h,d=-d,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,c=c*g+h*o,l=l*g+d*o,u=u*g+p*o,f=f*g+b*o}else{c=c*g+h*o,l=l*g+d*o,u=u*g+p*o,f=f*g+b*o;let x=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=x,l*=x,u*=x,f*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-o*d,e[t+2]=l*p+u*d+o*h-c*f,e[t+3]=u*p-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zu.copy(this).projectOnVector(e),this.sub(Zu)}reflect(e){return this.sub(Zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zu=new C,Xp=new Ot,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],b=s[0],m=s[3],g=s[6],x=s[1],y=s[4],_=s[7],E=s[2],M=s[5],v=s[8];return r[0]=a*b+o*x+c*E,r[3]=a*m+o*y+c*M,r[6]=a*g+o*_+c*v,r[1]=l*b+u*x+f*E,r[4]=l*m+u*y+f*M,r[7]=l*g+u*_+f*v,r[2]=h*b+d*x+p*E,r[5]=h*m+d*y+p*M,r[8]=h*g+d*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,d=l*r-a*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=f*b,e[1]=(s*l-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=h*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($u.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($u.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$u=new pt,jp=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gb(){let i={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wn]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:jp,fromXYZ:Yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:jp,fromXYZ:Yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var xt=Gb();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function la(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vr,Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vr===void 0&&(Vr=da("canvas")),Vr.width=e.width,Vr.height=e.height;let s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vb=0,ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qu(s[a].image)):r.push(Qu(s[a]))}else r=Qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Wb=0,ef=new C,dn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=fn,a=xi,o=vi,c=$n,l=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=Di(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ef).x}get height(){return this.source.getSize(ef).y}get depth(){return this.source.getSize(ef).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Xf;dn.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],b=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,E=(g+1)/2,M=(u+h)/4,v=(f+b)/4,S=(p+m)/4;return y>_&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=v/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-b)/x,this.z=(h-u)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,f,h,d,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,h,d,p,b,m)}set(e,t,n,s,r,a,o,c,l,u,f,h,d,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),a=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,b=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,b=l*f;t[0]=h+b*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,b=l*f;t[0]=h-b*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,b=o*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+b,t[1]=c*f,t[5]=b*l+h,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=b-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-b*f}else if(e.order==="XZY"){let h=a*c,d=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+b,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=b*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qb,e,Xb)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ds.crossVectors(n,ni),Ds.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ds.crossVectors(n,ni)),Ds.normalize(),il.crossVectors(ni,Ds),s[0]=Ds.x,s[4]=il.x,s[8]=ni.x,s[1]=Ds.y,s[5]=il.y,s[9]=ni.y,s[2]=Ds.z,s[6]=il.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],b=n[6],m=n[10],g=n[14],x=n[3],y=n[7],_=n[11],E=n[15],M=s[0],v=s[4],S=s[8],L=s[12],P=s[1],O=s[5],X=s[9],oe=s[13],R=s[2],j=s[6],V=s[10],Z=s[14],xe=s[3],Y=s[7],ae=s[11],q=s[15];return r[0]=a*M+o*P+c*R+l*xe,r[4]=a*v+o*O+c*j+l*Y,r[8]=a*S+o*X+c*V+l*ae,r[12]=a*L+o*oe+c*Z+l*q,r[1]=u*M+f*P+h*R+d*xe,r[5]=u*v+f*O+h*j+d*Y,r[9]=u*S+f*X+h*V+d*ae,r[13]=u*L+f*oe+h*Z+d*q,r[2]=p*M+b*P+m*R+g*xe,r[6]=p*v+b*O+m*j+g*Y,r[10]=p*S+b*X+m*V+g*ae,r[14]=p*L+b*oe+m*Z+g*q,r[3]=x*M+y*P+_*R+E*xe,r[7]=x*v+y*O+_*j+E*Y,r[11]=x*S+y*X+_*V+E*ae,r[15]=x*L+y*oe+_*Z+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],b=e[7],m=e[11],g=e[15],x=c*d-l*h,y=o*d-l*f,_=o*h-c*f,E=a*d-l*u,M=a*h-c*u,v=a*f-o*u;return t*(b*x-m*y+g*_)-n*(p*x-m*E+g*M)+s*(p*y-b*E+g*v)-r*(p*_-b*M+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],b=e[13],m=e[14],g=e[15],x=t*o-n*a,y=t*c-s*a,_=t*l-r*a,E=n*c-s*o,M=n*l-r*o,v=s*l-r*c,S=u*b-f*p,L=u*m-h*p,P=u*g-d*p,O=f*m-h*b,X=f*g-d*b,oe=h*g-d*m,R=x*oe-y*X+_*O+E*P-M*L+v*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/R;return e[0]=(o*oe-c*X+l*O)*j,e[1]=(s*X-n*oe-r*O)*j,e[2]=(b*v-m*M+g*E)*j,e[3]=(h*M-f*v-d*E)*j,e[4]=(c*P-a*oe-l*L)*j,e[5]=(t*oe-s*P+r*L)*j,e[6]=(m*_-p*v-g*y)*j,e[7]=(u*v-h*_+d*y)*j,e[8]=(a*X-o*P+l*S)*j,e[9]=(n*P-t*X-r*S)*j,e[10]=(p*M-b*_+g*x)*j,e[11]=(f*_-u*M-d*x)*j,e[12]=(o*L-a*O-c*S)*j,e[13]=(t*O-n*L+s*S)*j,e[14]=(b*y-p*E-m*x)*j,e[15]=(u*E-f*y+h*x)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,d=r*u,p=r*f,b=a*u,m=a*f,g=o*f,x=c*l,y=c*u,_=c*f,E=n.x,M=n.y,v=n.z;return s[0]=(1-(b+g))*E,s[1]=(d+_)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(h+g))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(p+y)*v,s[9]=(m-x)*v,s[10]=(1-(h+b))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),c=Wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let l=1/a,u=1/o,f=1/c;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=gi,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,b;if(c)p=r/(a-r),b=a*r/(a-r);else if(o===gi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===fa)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gi,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,b;if(c)p=1/(a-r),b=a/(a-r);else if(o===gi)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===fa)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new C,wi=new ot,qb=new C(0,0,0),Xb=new C(1,1,1),Ds=new C,il=new C,ni=new C,Kp=new ot,Jp=new Ot,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jb=0,Zp=new C,qr=new Ot,es=new ot,sl=new C,mo=new C,Yb=new C,Kb=new Ot,$p=new C(1,0,0),Qp=new C(0,1,0),em=new C(0,0,1),tm={type:"added"},Jb={type:"removed"},Xr={type:"childadded",child:null},tf={type:"childremoved",child:null},Vt=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Cn,n=new Ot,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new pt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(Qp,e)}rotateZ(e){return this.rotateOnAxis(em,e)}translateOnAxis(e,t){return Zp.copy(e).applyQuaternion(this.quaternion),this.position.add(Zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(Qp,e)}translateZ(e){return this.translateOnAxis(em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(mo,sl,this.up):es.lookAt(sl,mo,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(es),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tm),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jb),tf.child=e,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tm),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,Yb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Kb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new C(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zb={type:"move"},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(l,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},rl={h:0,s:0,l:0};function nf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=rd(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=nf(a,r,e+1/3),this.g=nf(a,r,e),this.b=nf(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Ag[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return xt.workingToColorSpace(Fn.copy(this),e),Math.round(dt(Fn.r*255,0,255))*65536+Math.round(dt(Fn.g*255,0,255))*256+Math.round(dt(Fn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Xt){xt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(rl);let n=Co(Ns.h,rl.h,t),s=Co(Ns.s,rl.s,t),r=Co(Ns.l,rl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ye;Ye.NAMES=Ag;var Uo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gr=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new C,ts=new C,sf=new C,ns=new C,jr=new C,Yr=new C,nm=new C,rf=new C,af=new C,of=new C,cf=new kt,lf=new kt,hf=new kt,as=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ai.subVectors(s,t),ts.subVectors(n,t),sf.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(ts),c=Ai.dot(sf),l=ts.dot(ts),u=ts.dot(sf),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(a,ns.y),c.addScaledVector(o,ns.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return cf.setScalar(0),lf.setScalar(0),hf.setScalar(0),cf.fromBufferAttribute(e,t),lf.fromBufferAttribute(e,n),hf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cf,r.x),a.addScaledVector(lf,r.y),a.addScaledVector(hf,r.z),a}static isFrontFacing(e,t,n,s){return Ai.subVectors(n,t),ts.subVectors(e,t),Ai.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ai.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;jr.subVectors(s,n),Yr.subVectors(r,n),rf.subVectors(e,n);let c=jr.dot(rf),l=Yr.dot(rf);if(c<=0&&l<=0)return t.copy(n);af.subVectors(e,s);let u=jr.dot(af),f=Yr.dot(af);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(jr,a);of.subVectors(e,r);let d=jr.dot(of),p=Yr.dot(of);if(p>=0&&d<=p)return t.copy(r);let b=d*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Yr,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return nm.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(nm,o);let g=1/(m+b+h);return a=b*g,o=h*g,t.copy(n).addScaledVector(jr,a).addScaledVector(Yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),ol.subVectors(this.max,go),Kr.subVectors(e.a,go),Jr.subVectors(e.b,go),Zr.subVectors(e.c,go),Fs.subVectors(Jr,Kr),Us.subVectors(Zr,Jr),ar.subVectors(Kr,Zr);let t=[0,-Fs.z,Fs.y,0,-Us.z,Us.y,0,-ar.z,ar.y,Fs.z,0,-Fs.x,Us.z,0,-Us.x,ar.z,0,-ar.x,-Fs.y,Fs.x,0,-Us.y,Us.x,0,-ar.y,ar.x,0];return!uf(t,Kr,Jr,Zr,ol)||(t=[1,0,0,0,1,0,0,0,1],!uf(t,Kr,Jr,Zr,ol))?!1:(cl.crossVectors(Fs,Us),t=[cl.x,cl.y,cl.z],uf(t,Kr,Jr,Zr,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new C,new C,new C,new C,new C,new C,new C,new C],Ri=new C,al=new qn,Kr=new C,Jr=new C,Zr=new C,Fs=new C,Us=new C,ar=new C,go=new C,ol=new C,cl=new C,or=new C;function uf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){or.fromArray(i,r);let o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),u=n.dot(or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var on=new C,ll=new Ee,$b=0,Ct=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$b++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?tu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.array)}};var Oo=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qb=new qn,bo=new C,ff=new C,Jn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(ff)),this.expandByPoint(bo.copy(e.center).sub(ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ex=0,pi=new ot,df=new Vt,$r=new C,ii=new qn,xo=new qn,Tn=new C,gt=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tb(e)?Bo:Oo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return df.lookAt(e),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xo.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(ii.min,xo.min),ii.expandByPoint(Tn),Tn.addVectors(ii.max,xo.max),ii.expandByPoint(Tn)):(ii.expandByPoint(xo.min),ii.expandByPoint(xo.max))}ii.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Tn.fromBufferAttribute(o,l),c&&($r.fromBufferAttribute(e,l),Tn.add($r)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new C,c[L]=new C;let u=new C,f=new C,h=new C,d=new Ee,p=new Ee,b=new Ee,m=new C,g=new C;function x(L,P,O){l[L]=l[P]=l[O]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,O),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),b.fromBufferAttribute(r,O),f.sub(u),h.sub(u),p.sub(d),b.sub(d);let X=1/(p.x*b.y-b.x*p.y);isFinite(X)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(h,-p.y).multiplyScalar(X),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-b.x).multiplyScalar(X),o[L].add(m),o[P].add(m),o[O].add(m),c[L].add(g),c[P].add(g),c[O].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,P=y.length;L<P;++L){let O=y[L],X=O.start,oe=O.count;for(let R=X,j=X+oe;R<j;R+=3)x(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new C,E=new C,M=new C,v=new C;function S(L){M.fromBufferAttribute(s,L),v.copy(M);let P=o[L];_.copy(P),_.sub(M.multiplyScalar(M.dot(P))).normalize(),E.crossVectors(v,P);let X=E.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,X)}for(let L=0,P=n.count;L<P;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,u=new C,f=new C;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),b=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*u;for(let g=0;g<u;g++)h[p++]=l[d++]}return new Ct(h,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=id,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=im(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=im(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function im(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new C,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.data.array)}},pf=new C,tx=new C,nx=new pt,si=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pf.subVectors(n,t).cross(tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nx.getNormalMatrix(e),s=this.coplanarPoint(pf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ix=0,Un=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=js,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wf,this.blendDst=qf,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,vo=new C,ea=new C,ta=new C,na=new Ee,_o=new Ee,Rg=new ot,hl=new C,yo=new C,ul=new C,sm=new Ee,mf=new Ee,rm=new Ee,ls=class extends Vt{constructor(e=new ki){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new br(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new Hs(n,3,0,!1)),Qr.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),Rg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fl(hl.set(-.5,-.5,0),ta,a,ea,s,r),fl(yo.set(.5,-.5,0),ta,a,ea,s,r),fl(ul.set(.5,.5,0),ta,a,ea,s,r),sm.set(0,0),mf.set(1,0),rm.set(1,1);let o=e.ray.intersectTriangle(hl,yo,ul,!1,vo);if(o===null&&(fl(yo.set(-.5,.5,0),ta,a,ea,s,r),mf.set(0,1),o=e.ray.intersectTriangle(hl,ul,yo,!1,vo),o===null))return;let c=e.ray.origin.distanceTo(vo);c<e.near||c>e.far||t.push({distance:c,point:vo.clone(),uv:as.getInterpolation(vo,hl,yo,ul,sm,mf,rm,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fl(i,e,t,n,s,r){na.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_o.x=r*na.x-s*na.y,_o.y=s*na.x+r*na.y):_o.copy(na),i.copy(e),i.x+=_o.x,i.y+=_o.y,i.applyMatrix4(Rg)}var ss=new C,gf=new C,dl=new C,pl=new C,ks=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gf.copy(e).add(t).multiplyScalar(.5),dl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(gf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dl),o=pl.dot(this.direction),c=-pl.dot(dl),l=pl.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*c-o,h=a*o-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let b=1/u;f*=b,h*=b,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gf).addScaledVector(dl,h),d}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(c),E=Math.abs(l),M=Math.abs(u),v,S,L,P,O,X,oe,R,j,V,Z,xe;if(_>=E&&_>=M?(L=c,X=f,j=p,xe=g,c>=0?(v=l,S=u,P=h,O=d,oe=b,R=m,V=x,Z=y):(v=u,S=l,P=d,O=h,oe=m,R=b,V=y,Z=x)):E>=M?(L=l,X=h,j=b,xe=x,l>=0?(v=u,S=c,P=d,O=f,oe=m,R=p,V=y,Z=g):(v=c,S=u,P=f,O=d,oe=p,R=m,V=g,Z=y)):(L=u,X=d,j=m,xe=y,u>=0?(v=c,S=l,P=f,O=h,oe=p,R=b,V=g,Z=x):(v=l,S=c,P=h,O=f,oe=b,R=p,V=x,Z=g)),L===0)return null;let Y=v/L,ae=S/L,q=1/L,Ae=P-Y*X,N=O-ae*X,D=oe-Y*j,B=R-ae*j,H=V-Y*xe,z=Z-ae*xe,W=H*B-z*D,U=Ae*z-N*H,k=D*N-B*Ae;if(s){if(W<0||U<0||k<0)return null}else if((W<0||U<0||k<0)&&(W>0||U>0||k>0))return null;let J=W+U+k;if(J===0)return null;let Q=q*(W*X+U*j+k*xe);return(J>0?Q<0:Q>0)?null:this.at(Q/J,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},am=new ot,cr=new ks,ml=new Jn,om=new C,gl=new C,bl=new C,xl=new C,bf=new C,vl=new C,cm=new C,_l=new C,Ue=class extends Vt{constructor(e=new gt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(bf.fromBufferAttribute(f,e),a?vl.addScaledVector(bf,u):vl.addScaledVector(bf.sub(t),u))}t.add(vl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(ml.containsPoint(cr.origin)===!1&&(cr.intersectSphere(ml,om)===null||cr.origin.distanceToSquared(om)>(e.far-e.near)**2))&&(am.copy(r).invert(),cr.copy(e.ray).applyMatrix4(am),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let m=h[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,E=y;_<E;_+=3){let M=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);s=yl(this,g,e,n,l,u,f,M,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=yl(this,a,e,n,l,u,f,x,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let m=h[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,E=y;_<E;_+=3){let M=_,v=_+1,S=_+2;s=yl(this,g,e,n,l,u,f,M,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let x=m,y=m+1,_=m+2;s=yl(this,a,e,n,l,u,f,x,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sx(i,e,t,n,s,r,a,o){let c;if(e.side===cn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===oi,o),c===null)return null;_l.copy(o),_l.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_l);return l<t.near||l>t.far?null:{distance:l,point:_l.clone(),object:i}}function yl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,gl),i.getVertexPosition(c,bl),i.getVertexPosition(l,xl);let u=sx(i,e,t,n,gl,bl,xl,cm);if(u){let f=new C;as.getBarycoord(cm,gl,bl,xl,f),s&&(u.uv=as.getInterpolatedAttribute(s,o,c,l,f,new Ee)),r&&(u.uv1=as.getInterpolatedAttribute(r,o,c,l,f,new Ee)),a&&(u.normal=as.getInterpolatedAttribute(a,o,c,l,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new C,materialIndex:0};as.getNormal(gl,bl,xl,h.normal),u.face=h,u.barycoord=f}return u}var Mo=new kt,lm=new kt,hm=new kt,rx=new kt,um=new ot,Ml=new C,xf=new Jn,fm=new ot,vf=new ks,Ho=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Af,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingSphere.expandByPoint(Ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xf.copy(this.boundingSphere),xf.applyMatrix4(s),e.ray.intersectsSphere(xf)!==!1&&(fm.copy(s).invert(),vf.copy(e.ray).applyMatrix4(fm),!(this.boundingBox!==null&&vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hg?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;lm.fromBufferAttribute(s.attributes.skinIndex,e),hm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mo.copy(t),t.set(0,0,0,0)):(Mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=hm.getComponent(r);if(a!==0){let o=lm.getComponent(r);um.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(rx.copy(Mo).applyMatrix4(um),a)}}return t.isVector4&&(t.w=Mo.w),t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},va=class extends dn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=nn,u=nn,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dm=new ot,ax=new ot,ko=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ax;dm.multiplyMatrices(o,t[r]),dm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new va(t,e,e,vi,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(rt("Skeleton: No bone found with UUID:",r),a=new xa),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},hs=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new ot,pm=new ot,Sl=[],mm=new qn,ox=new ot,So=new Ue,Eo=new Jn,pn=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ox)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),mm.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(mm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),Eo.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),pm.multiplyMatrices(n,ia),So.matrixWorld=pm,So.raycast(e,Sl);for(let a=0,o=Sl.length;a<o;a++){let c=Sl[a];c.instanceId=r,c.object=this,t.push(c)}Sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(s*this.count),s,this.count,vh,ci));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new Jn,cx=new Ee(.5,.5),El=new C,zs=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],b=r[9],m=r[10],g=r[11],x=r[12],y=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,d-u,g-p,E-x).normalize(),s[1].setComponents(l+a,d+u,g+p,E+x).normalize(),s[2].setComponents(l+o,d+f,g+b,E+y).normalize(),s[3].setComponents(l-o,d-f,g-b,E-y).normalize(),n)s[4].setComponents(c,h,m,_).normalize(),s[5].setComponents(l-c,d-h,g-m,E-_).normalize();else if(s[4].setComponents(l-c,d-h,g-m,E-_).normalize(),t===gi)s[5].setComponents(l+c,d+h,g+m,E+_).normalize();else if(t===fa)s[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=cx.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(El.x=s.normal.x>0?e.max.x:e.min.x,El.y=s.normal.y>0?e.max.y:e.min.y,El.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gm=new ot,Xl=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(gm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jl=new C,Yl=new C,bm=new ot,To=new ks,Tl=new Jn,_f=new C,xm=new C,xr=class extends Vt{constructor(e=new gt,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)jl.fromBufferAttribute(t,s-1),Yl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=jl.distanceTo(Yl);e.setAttribute("lineDistance",new Je(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;bm.copy(s).invert(),To.copy(e.ray).applyMatrix4(bm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=d,m=p-1;b<m;b+=l){let g=u.getX(b),x=u.getX(b+1),y=wl(this,e,To,c,g,x,b);y&&t.push(y)}if(this.isLineLoop){let b=u.getX(p-1),m=u.getX(d),g=wl(this,e,To,c,b,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=d,m=p-1;b<m;b+=l){let g=wl(this,e,To,c,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=wl(this,e,To,c,p-1,d,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(jl.fromBufferAttribute(o,s),Yl.fromBufferAttribute(o,r),t.distanceSqToSegment(jl,Yl,_f,xm)>n)return;_f.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_f);if(!(l<e.near||l>e.far))return{distance:l,point:xm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var vm=new C,_m=new C,zo=class extends xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vm.fromBufferAttribute(t,s),_m.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vm.distanceTo(_m);e.setAttribute("lineDistance",new Je(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Go=class extends xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ya=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ym=new ot,Cf=new ks,Al=new Jn,Rl=new C,Gs=class extends Vt{constructor(e=new gt,t=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;ym.copy(s).invert(),Cf.copy(e.ray).applyMatrix4(ym);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,b=d;p<b;p++){let m=l.getX(p);Rl.fromBufferAttribute(f,m),Mm(Rl,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,b=d;p<b;p++)Rl.fromBufferAttribute(f,p),Mm(Rl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mm(i,e,t,n,s,r,a){let o=Cf.distanceSqToPoint(i);if(o<t){let c=new C;Cf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vo=class extends dn{constructor(e=[],t=Ar,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vr=class extends dn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends dn{constructor(e,t,n=Li,s,r,a,o=nn,c=nn,l,u=cs,f=1){if(u!==cs&&u!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wo=class extends us{constructor(e,t=Li,n=Ar,s,r,a=nn,o=nn,c,l=cs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qe=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function p(b,m,g,x,y,_,E,M,v,S,L){let P=_/v,O=E/S,X=_/2,oe=E/2,R=M/2,j=v+1,V=S+1,Z=0,xe=0,Y=new C;for(let ae=0;ae<V;ae++){let q=ae*O-oe;for(let Ae=0;Ae<j;Ae++){let N=Ae*P-X;Y[b]=N*x,Y[m]=q*y,Y[g]=R,l.push(Y.x,Y.y,Y.z),Y[b]=0,Y[m]=0,Y[g]=M>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(Ae/v),f.push(1-ae/S),Z+=1}}for(let ae=0;ae<S;ae++)for(let q=0;q<v;q++){let Ae=h+q+j*ae,N=h+q+j*(ae+1),D=h+(q+1)+j*(ae+1),B=h+(q+1)+j*ae;c.push(Ae,N,B),c.push(N,D,B),xe+=6}o.addGroup(d,xe,L),d+=xe,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ma=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,u=new Ee;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,b=[],m=n/2,g=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2));function x(){let _=new C,E=new C,M=0,v=(t-e)/n;for(let S=0;S<=r;S++){let L=[],P=S/r,O=P*(t-e)+e;for(let X=0;X<=s;X++){let oe=X/s,R=oe*c+o,j=Math.sin(R),V=Math.cos(R);E.x=O*j,E.y=-P*n+m,E.z=O*V,f.push(E.x,E.y,E.z),_.set(j,v,V).normalize(),h.push(_.x,_.y,_.z),d.push(oe,1-P),L.push(p++)}b.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let P=b[L][S],O=b[L+1][S],X=b[L+1][S+1],oe=b[L][S+1];(e>0||L!==0)&&(u.push(P,O,oe),M+=3),(t>0||L!==r-1)&&(u.push(O,X,oe),M+=3)}l.addGroup(g,M,0),g+=M}function y(_){let E=p,M=new Ee,v=new C,S=0,L=_===!0?e:t,P=_===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,m*P,0),h.push(0,P,0),d.push(.5,.5),p++;let O=p;for(let X=0;X<=s;X++){let R=X/s*c+o,j=Math.cos(R),V=Math.sin(R);v.x=L*V,v.y=m*P,v.z=L*j,f.push(v.x,v.y,v.z),h.push(0,P,0),M.x=j*.5+.5,M.y=V*.5*P+.5,d.push(M.x,M.y),p++}for(let X=0;X<s;X++){let oe=E+X,R=O+X;_===!0?u.push(R,R+1,oe):u.push(R+1,R,oe),S+=3}l.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},On=class i extends _t{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xo=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new C,_=new C,E=new C;for(let M=0;M<t.length;M+=3)d(t[M+0],y),d(t[M+1],_),d(t[M+2],E),c(y,_,E,x)}function c(x,y,_,E){let M=E+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let L=x.clone().lerp(_,S/M),P=y.clone().lerp(_,S/M),O=M-S;for(let X=0;X<=O;X++)X===0&&S===M?v[S][X]=L:v[S][X]=L.clone().lerp(P,X/O)}for(let S=0;S<M;S++)for(let L=0;L<2*(M-S)-1;L++){let P=Math.floor(L/2);L%2===0?(h(v[S][P+1]),h(v[S+1][P]),h(v[S][P])):(h(v[S][P+1]),h(v[S+1][P+1]),h(v[S+1][P]))}}function l(x){let y=new C;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let x=new C;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let _=m(x)/2/Math.PI+.5,E=g(x)/Math.PI+.5;a.push(_,1-E)}p(),f()}function f(){for(let x=0;x<a.length;x+=6){let y=a[x+0],_=a[x+2],E=a[x+4],M=Math.max(y,_,E),v=Math.min(y,_,E);M>.9&&v<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,y){let _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let x=new C,y=new C,_=new C,E=new C,M=new Ee,v=new Ee,S=new Ee;for(let L=0,P=0;L<r.length;L+=9,P+=6){x.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),M.set(a[P+0],a[P+1]),v.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),E.copy(x).add(y).add(_).divideScalar(3);let O=m(E);b(M,P+0,x,O),b(v,P+2,y,O),b(S,P+4,_,O)}}function b(x,y,_,E){E<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ri=class i extends Xo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ee:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,c=new ot;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sa=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kl=class extends Sa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+f)+(c-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sm=new C,Em=new C,yf=new ld,Mf=new ld,Sf=new ld,Jl=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Em.subVectors(s[0],s[1]).add(s[0]),l=Em);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Sm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Sm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),yf.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,b,m),Mf.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,b,m),Sf.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Mf.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Sf.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(yf.calc(c),Mf.calc(c),Sf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function lx(i,e){let t=1-i;return t*t*e}function hx(i,e){return 2*(1-i)*i*e}function ux(i,e){return i*i*e}function Po(i,e,t,n){return lx(i,e)+hx(i,t)+ux(i,n)}function fx(i,e){let t=1-i;return t*t*t*e}function dx(i,e){let t=1-i;return 3*t*t*i*e}function px(i,e){return 3*(1-i)*i*i*e}function mx(i,e){return i*i*i*e}function Io(i,e,t,n,s){return fx(i,e)+dx(i,t)+px(i,n)+mx(i,s)}var jo=class extends ai{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Io(e,s.x,r.x,a.x,o.x),Io(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends ai{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Io(e,s.x,r.x,a.x,o.x),Io(e,s.y,r.y,a.y,o.y),Io(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends ai{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends ai{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends ai{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends ai{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y),Po(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Tm(o,c.x,l.x,u.x,f.x),Tm(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Pf=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Jl,CubicBezierCurve:jo,CubicBezierCurve3:Zl,EllipseCurve:Sa,LineCurve:Yo,LineCurve3:$l,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Ql,SplineCurve:Jo}),eh=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vs=class extends eh{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ko(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new jo(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Sa(e,t,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ii=class extends Vs{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vs().fromJSON(s))}return this}};function gx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=yx(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,f=c;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<o&&(o=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return Zo(r,a,t,o,c,l,0),a}function Cg(i,e,t,n,s){let r;if(s===Lx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=wm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=wm(a/n|0,i[a],i[a+1],r);return r&&Ea(r,r.next)&&(Qo(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ea(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Qo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&wx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?xx(i,n,s,r):bx(i)){e.push(c.i,i.i,l.i),Qo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=vx(_r(i),e),Zo(i,e,t,n,s,r,2)):a===2&&_x(i,e,t,n,s,r):Zo(_r(i),e,t,n,s,r,1);break}}}function bx(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),f=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&wo(s,o,r,c,a,l,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,c,l),p=Math.min(u,f,h),b=Math.max(o,c,l),m=Math.max(u,f,h),g=If(d,p,e,t,n),x=If(b,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=x;){if(y.x>=d&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&wo(o,u,c,f,l,h,y.x,y.y)&&Kt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&wo(o,u,c,f,l,h,_.x,_.y)&&Kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&wo(o,u,c,f,l,h,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&wo(o,u,c,f,l,h,_.x,_.y)&&Kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ea(n,s)&&Ig(n,t,t.next,s)&&$o(n,s)&&$o(s,n)&&(e.push(n.i,t.i,s.i),Qo(t),Qo(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function _x(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cx(a,o)){let c=Lg(a,o);a=_r(a,a.next),c=_r(c,c.next),Zo(a,e,t,n,s,r,0),Zo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Cg(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Rx(l))}s.sort(Mx);for(let r=0;r<s.length;r++)t=Sx(s[r],t);return t}function Mx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Sx(i,e){let t=Ex(i,e);if(!t)return e;let n=Lg(t,i);return _r(n,n.next),_r(t,t.next)}function Ex(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ea(i,t))return t;do{if(Ea(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Pg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);$o(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Tx(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Tx(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function wx(i,e,t,n){let s=i;do s.z===0&&(s.z=If(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ax(s)}function Ax(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function If(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function wo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pg(i,e,t,n,s,r,a,o)}function Cx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Px(i,e)&&($o(i,e)&&$o(e,i)&&Ix(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||Ea(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ea(i,e){return i.x===e.x&&i.y===e.y}function Ig(i,e,t,n){let s=Pl(Kt(i,e,t)),r=Pl(Kt(i,e,n)),a=Pl(Kt(t,n,i)),o=Pl(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&Cl(i,t,e)||r===0&&Cl(i,n,e)||a===0&&Cl(t,i,n)||o===0&&Cl(t,e,n))}function Cl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pl(i){return i>0?1:i<0?-1:0}function Px(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ig(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $o(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function Ix(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lg(i,e){let t=Lf(i.i,i.x,i.y),n=Lf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wm(i,e,t,n){let s=Lf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Df=class{static triangulate(e,t,n=2){return gx(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Am(e),Rm(n,e);let a=e.length;t.forEach(Am);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Rm(n,t[c]);let o=Df.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Am(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ws=class i extends gt{constructor(e=new Ii([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Dx,y,_=!1,E,M,v,S;if(g){y=g.getSpacedPoints(u),_=!0,h=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,ee),M=new C,v=new C,S=new C}h||(m=0,d=0,p=0,b=0);let L=o.extractPoints(l),P=L.shape,O=L.holes;if(!bi.isClockWise(P)){P=P.reverse();for(let ee=0,be=O.length;ee<be;ee++){let Te=O[ee];bi.isClockWise(Te)&&(O[ee]=Te.reverse())}}function oe(ee){let Te=10000000000000001e-36,fe=ee[0];for(let he=1;he<=ee.length;he++){let Oe=he%ee.length,te=ee[Oe],ne=te.x-fe.x,se=te.y-fe.y,ve=ne*ne+se*se,I=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(fe.x),Math.abs(fe.y)),we=Te*I*I;if(ve<=we){ee.splice(Oe,1),he--;continue}fe=te}}oe(P),O.forEach(oe);let R=O.length,j=P;for(let ee=0;ee<R;ee++){let be=O[ee];P=P.concat(be)}function V(ee,be,Te){return be||ct("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(be,Te)}let Z=P.length;function xe(ee,be,Te){let fe,he,Oe,te=ee.x-be.x,ne=ee.y-be.y,se=Te.x-ee.x,ve=Te.y-ee.y,I=te*te+ne*ne,we=te*ve-ne*se;if(Math.abs(we)>Number.EPSILON){let Ne=Math.sqrt(I),Ie=Math.sqrt(se*se+ve*ve),ie=be.x-ne/Ne,Be=be.y+te/Ne,Fe=Te.x-ve/Ie,Ce=Te.y+se/Ie,A=((Fe-ie)*ve-(Ce-Be)*se)/(te*ve-ne*se);fe=ie+te*A-ee.x,he=Be+ne*A-ee.y;let T=fe*fe+he*he;if(T<=2)return new Ee(fe,he);Oe=Math.sqrt(T/2)}else{let Ne=!1;te>Number.EPSILON?se>Number.EPSILON&&(Ne=!0):te<-Number.EPSILON?se<-Number.EPSILON&&(Ne=!0):Math.sign(ne)===Math.sign(ve)&&(Ne=!0),Ne?(fe=-ne,he=te,Oe=Math.sqrt(I)):(fe=te,he=ne,Oe=Math.sqrt(I/2))}return new Ee(fe/Oe,he/Oe)}let Y=[];for(let ee=0,be=j.length,Te=be-1,fe=ee+1;ee<be;ee++,Te++,fe++)Te===be&&(Te=0),fe===be&&(fe=0),Y[ee]=xe(j[ee],j[Te],j[fe]);let ae=[],q,Ae=Y.concat();for(let ee=0,be=R;ee<be;ee++){let Te=O[ee];q=[];for(let fe=0,he=Te.length,Oe=he-1,te=fe+1;fe<he;fe++,Oe++,te++)Oe===he&&(Oe=0),te===he&&(te=0),q[fe]=xe(Te[fe],Te[Oe],Te[te]);ae.push(q),Ae=Ae.concat(q)}let N;if(m===0)N=bi.triangulateShape(j,O);else{let ee=[],be=[];for(let Te=0;Te<m;Te++){let fe=Te/m,he=d*Math.cos(fe*Math.PI/2),Oe=p*Math.sin(fe*Math.PI/2)+b;for(let te=0,ne=j.length;te<ne;te++){let se=V(j[te],Y[te],Oe);U(se.x,se.y,-he),fe===0&&ee.push(se)}for(let te=0,ne=R;te<ne;te++){let se=O[te];q=ae[te];let ve=[];for(let I=0,we=se.length;I<we;I++){let Ne=V(se[I],q[I],Oe);U(Ne.x,Ne.y,-he),fe===0&&ve.push(Ne)}fe===0&&be.push(ve)}}N=bi.triangulateShape(ee,be)}let D=N.length,B=p+b;for(let ee=0;ee<Z;ee++){let be=h?V(P[ee],Ae[ee],B):P[ee];_?(v.copy(E.normals[0]).multiplyScalar(be.x),M.copy(E.binormals[0]).multiplyScalar(be.y),S.copy(y[0]).add(v).add(M),U(S.x,S.y,S.z)):U(be.x,be.y,0)}for(let ee=1;ee<=u;ee++)for(let be=0;be<Z;be++){let Te=h?V(P[be],Ae[be],B):P[be];_?(v.copy(E.normals[ee]).multiplyScalar(Te.x),M.copy(E.binormals[ee]).multiplyScalar(Te.y),S.copy(y[ee]).add(v).add(M),U(S.x,S.y,S.z)):U(Te.x,Te.y,f/u*ee)}for(let ee=m-1;ee>=0;ee--){let be=ee/m,Te=d*Math.cos(be*Math.PI/2),fe=p*Math.sin(be*Math.PI/2)+b;for(let he=0,Oe=j.length;he<Oe;he++){let te=V(j[he],Y[he],fe);U(te.x,te.y,f+Te)}for(let he=0,Oe=O.length;he<Oe;he++){let te=O[he];q=ae[he];for(let ne=0,se=te.length;ne<se;ne++){let ve=V(te[ne],q[ne],fe);_?U(ve.x,ve.y+y[u-1].y,y[u-1].x+Te):U(ve.x,ve.y,f+Te)}}}H(),z();function H(){let ee=s.length/3;if(h){let be=0,Te=Z*be;for(let fe=0;fe<D;fe++){let he=N[fe];k(he[2]+Te,he[1]+Te,he[0]+Te)}be=u+m*2,Te=Z*be;for(let fe=0;fe<D;fe++){let he=N[fe];k(he[0]+Te,he[1]+Te,he[2]+Te)}}else{for(let be=0;be<D;be++){let Te=N[be];k(Te[2],Te[1],Te[0])}for(let be=0;be<D;be++){let Te=N[be];k(Te[0]+Z*u,Te[1]+Z*u,Te[2]+Z*u)}}n.addGroup(ee,s.length/3-ee,0)}function z(){let ee=s.length/3,be=0;W(j,be),be+=j.length;for(let Te=0,fe=O.length;Te<fe;Te++){let he=O[Te];W(he,be),be+=he.length}n.addGroup(ee,s.length/3-ee,1)}function W(ee,be){let Te=ee.length;for(;--Te>=0;){let fe=Te,he=Te-1;he<0&&(he=ee.length-1);for(let Oe=0,te=u+m*2;Oe<te;Oe++){let ne=Z*Oe,se=Z*(Oe+1),ve=be+fe+ne,I=be+he+ne,we=be+he+se,Ne=be+fe+se;J(ve,I,we,Ne)}}}function U(ee,be,Te){c.push(ee),c.push(be),c.push(Te)}function k(ee,be,Te){Q(ee),Q(be),Q(Te);let fe=s.length/3,he=x.generateTopUV(n,s,fe-3,fe-2,fe-1);ce(he[0]),ce(he[1]),ce(he[2])}function J(ee,be,Te,fe){Q(ee),Q(be),Q(fe),Q(be),Q(Te),Q(fe);let he=s.length/3,Oe=x.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);ce(Oe[0]),ce(Oe[1]),ce(Oe[3]),ce(Oe[1]),ce(Oe[2]),ce(Oe[3])}function Q(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function ce(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Nx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pf[s.type]().fromJSON(s)),new i(n,e.options)}},Dx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ee(r,a),new Ee(o,c),new Ee(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Ee(a,1-c),new Ee(l,1-f),new Ee(h,1-p),new Ee(b,1-g)]:[new Ee(o,1-c),new Ee(u,1-f),new Ee(d,1-p),new Ee(m,1-g)]}};function Nx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ta=class i extends Xo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ec=class i extends gt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,f=new C,h=new Ee,d=new C,p=new C,b=new C,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(p)}for(let x=0;x<=t;x++){let y=n+x*u*s,_=Math.sin(y),E=Math.cos(y);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*_,f.y=e[M].y,f.z=e[M].x*E,a.push(f.x,f.y,f.z),h.x=x/t,h.y=M/(e.length-1),o.push(h.x,h.y);let v=c[3*M+0]*_,S=c[3*M+1],L=c[3*M+0]*E;l.push(v,S,L)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,E=_,M=_+e.length,v=_+e.length+1,S=_+1;r.push(E,M,S),r.push(v,S,M)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var mn=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,d=[],p=[],b=[],m=[];for(let g=0;g<u;g++){let x=g*h-a;for(let y=0;y<l;y++){let _=y*f-r;p.push(_,-x,0),b.push(0,0,1),m.push(y/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let y=x+l*g,_=x+l*(g+1),E=x+1+l*(g+1),M=x+1+l*g;d.push(y,_,M),d.push(_,E,M)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(b,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fs=class i extends gt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new C,p=new Ee;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let x=g+m,y=x,_=x+n+1,E=x+n+2,M=x+1;o.push(y,_,M),o.push(_,E,M)}}this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},tc=class i extends gt{constructor(e=new Ii([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(a,2));function l(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;bi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];bi.isClockWise(x)===!0&&(p[m]=x.reverse())}let b=bi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=b.length;m<g;m++){let x=b[m],y=x[0]+f,_=x[1]+f,E=x[2]+f;n.push(y,_,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Fx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var yr=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new C,h=new C,d=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let x=[],y=g/n,_=a+y*o,E=e*Math.cos(_),M=Math.sqrt(e*e-E*E),v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let L=S/t,P=s+L*r;f.x=-M*Math.cos(P),f.y=E,f.z=M*Math.sin(P),p.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),m.push(L+v,1-y),x.push(l++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let y=u[g][x+1],_=u[g][x],E=u[g+1][x],M=u[g+1][x+1];(g!==0||a>0)&&d.push(y,_,M),(g!==n-1||c<Math.PI)&&d.push(_,E,M)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(b,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zi=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new C,d=new C,p=new C;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,x=(s+1)*(b-1)+m-1,y=(s+1)*(b-1)+m,_=(s+1)*b+m;c.push(g,x,_),c.push(x,y,_)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cm(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=Pr(i[t]);for(let s in n)e[s]=n[s]}return e}function Cm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ux(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Es={clone:Pr,merge:Bn},Ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ox,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tt=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bt=class extends tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var nc=class extends Un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=fh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},th=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nh=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Hx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Pm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function kx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ih=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hr,endingEnd:hr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ur:r=e,o=2*t-n;break;case Lo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ur:a=e,c=2*n-t;break;case Lo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-h*m+2*h*b-h*p,x=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*p+1,y=(-1-d)*m+(1.5+d)*b+.5*p,_=d*m-d*b;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+x*a[l+E]+y*a[c+E]+_*a[f+E];return r}},ic=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},sh=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rh=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let b=a[l+p],m=a[c+p],g=d*h+p*2,x=f[g],y=f[g+1],_=e*h+p*2,E=u[_],M=u[_+1],v=Gx(n,t,x,E,s);r[p]=Dg(v,b,y,M,m)}return r}};function Dg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function zx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Gx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Dg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=zx(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ao(e.settings)&&(n.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case pr:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break;case Rf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return Rf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ao(this.settings)&&(Im(this.settings.inTangents,e),Im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ao(this.settings)&&(Lm(this.settings.inTangents,e),Lm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ct("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&wb(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let b=t[f+p];if(b!==t[h+p]||b!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Im(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=pr;var ds=class extends Zn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=dr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="color";var ps=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};ps.prototype.ValueTypeName="number";var ah=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ot.slerpFlat(r,0,a,l-o,a,l,c);return r}},ms=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Zn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=dr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="vector";var bs=class{constructor(e="",t=-1,n=[],s=Qh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Wx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Hx(c);c=Pm(c,1,u),l=Pm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ps(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return sc;case"quaternion":return ms;case"bool":case"boolean":return ds;case"string":return gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vx(i.type);if(i.times===void 0){let n=[],s=[];kx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ao(i.settings)&&(t.settings={inTangents:Bs(i.settings.inTangents,Float32Array),outTangents:Bs(i.settings.outTangents,Float32Array)}),t}var Hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Dm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Dm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var oh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ng=new oh,Vi=class{constructor(e){this.manager=e!==void 0?e:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},Nf=class extends Error{constructor(e,t){super(e),this.response=t}},Aa=class extends Vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:s});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=rs[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,b=0,m=new ReadableStream({start(g){x();function x(){f.read().then(({done:y,value:_})=>{if(y)g.close();else{b+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let M=0,v=u.length;M<v;M++){let S=u[M];S.onProgress&&S.onProgress(E)}g.enqueue(_),x()}},y=>{g.error(y)})}}});return new Response(m)}else throw new Nf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Hi.add(`file:${e}`,l);let u=rs[e];delete rs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=rs[e];if(u===void 0)throw this.manager.itemError(e),l;delete rs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sa=new WeakMap,ch=class extends Vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=sa.get(a);f===void 0&&(f=[],sa.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=da("img");function c(){u(),t&&t(this);let f=sa.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}sa.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Hi.remove(`image:${e}`);let h=sa.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}sa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Mr=class extends Vi{constructor(e){super(e)}load(e,t,n,s){let r=new dn,a=new ch(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Sr=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rc=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ef=new ot,Nm=new C,Fm=new C,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nm),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=new C,Ll=new Ot,Bi=new C,ac=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Ll,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Il,Ll,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new C,Um=new Ee,Om=new Ee,un=class extends ac{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Um,Om),t.subVectors(Om,Um)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ff=class extends Ra{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},oc=class extends Sr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ff}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uf=class extends Ra{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vs=class extends ac{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Of=class extends Ra{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Of}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Tf=new WeakMap,cc=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&rt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&rt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Tf.has(a)===!0?(s&&s(Tf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Hi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Tf.set(c,l),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=-90,aa=1,Ca=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(ra,aa,e,t);s.layers=this.layers,this.add(s);let r=new un(ra,aa,e,t);r.layers=this.layers,this.add(r);let a=new un(ra,aa,e,t);a.layers=this.layers,this.add(a);let o=new un(ra,aa,e,t);o.layers=this.layers,this.add(o);let c=new un(ra,aa,e,t);c.layers=this.layers,this.add(c);let l=new un(ra,aa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lh=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=qx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qx(){this._document.hidden===!1&&this.reset()}var hh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ot.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ot.multiplyQuaternionsFlat(e,a,e,t,e,n),Ot.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},ud="\\[\\]\\.:\\/",Xx=new RegExp("["+ud+"]","g"),fd="[^"+ud+"]",jx="[^"+ud.replace("\\.","")+"]",Yx=/((?:WC+[\/:])*)/.source.replace("WC",fd),Kx=/(WCOD+)?/.source.replace("WCOD",jx),Jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),$x=new RegExp("^"+Yx+Kx+Jx+Zx+"$"),Qx=["material","materials","bones","map"],Bf=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(e){let t=$x.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Bf;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:hr,endingEnd:hr};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=fg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case pg:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Qh:default:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===dg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===ug){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=ur,s.endingEnd=ur):(e?s.endingStart=this.zeroSlopeAtStart?ur:hr:s.endingStart=Lo,t?s.endingEnd=this.zeroSlopeAtEnd?ur:hr:s.endingEnd=Lo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},ev=new Float32Array(1),hc=class extends Pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let b=t&&t._propertyBindings[f].binding.parsedPath;p=new hh(zt.create(n,d,b),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete f[h],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ic(new Float32Array(2),new Float32Array(2),1,ev),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?bs.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Qh),c!==void 0){let f=c.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new uh(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?bs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Bm=new ot,uc=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bm),this}intersectObject(e,t=!0,n=[]){return Hf(e,this,n,t),n.sort(Hm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hf(e[s],this,n,t);return n.sort(Hm),n}};function Hm(i,e){return i.distance-e.distance}function Hf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hf(r[a],e,t,!0)}}var kf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var km=new C,Dl=new C,oa=new C,ca=new C,wf=new C,tv=new C,nv=new C,fc=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){km.subVectors(e,this.start),Dl.subVectors(this.end,this.start);let n=Dl.dot(Dl);if(n===0)return 0;let r=Dl.dot(km)/n;return t&&(r=dt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=tv,n=nv){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;oa.subVectors(l,o),ca.subVectors(u,c),wf.subVectors(o,c);let f=oa.dot(oa),h=ca.dot(ca),d=ca.dot(wf);if(f<=s&&h<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(f<=s)r=0,a=d/h,a=dt(a,0,1);else{let p=oa.dot(wf);if(h<=s)a=0,r=dt(-p/f,0,1);else{let b=oa.dot(ca),m=f*h-b*b;m!==0?r=dt((b*d-p*h)/m,0,1):r=0,a=(b*r+d)/h,a<0?(a=0,r=dt(-p/f,0,1)):a>1&&(a=1,r=dt((b-p)/f,0,1))}}return t.copy(o).addScaledVector(oa,r),n.copy(c).addScaledVector(ca,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function dd(i,e,t,n){let s=iv(n);switch(t){case Zf:return i*e;case vh:return i*e/s.components*s.byteLength;case _h:return i*e/s.components*s.byteLength;case Ys:return i*e*2/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case $f:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case Mh:return i*e*4/s.components*s.byteLength;case vc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:case wh:return Math.max(i,16)*Math.max(e,8)/4;case Sh:case Th:return Math.max(i,8)*Math.max(e,8)/2;case Ah:case Rh:case Ph:case Ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ch:case Sc:case Lh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jh:case Yh:case Kh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jh:case Zh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ec:case $h:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iv(i){switch(i){case $n:case jf:return{byteLength:1,components:1};case Da:case Yf:case gn:return{byteLength:2,components:1};case bh:case xh:return{byteLength:2,components:4};case Li:case gh:case ci:return{byteLength:4,components:1};case Kf:case Jf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function n0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rv(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],b=f[d];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++h,f[h]=b)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let b=f[d];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var av=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fv=`#ifdef USE_AOMAP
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
#endif`,dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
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
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vv=`#ifdef USE_IRIDESCENCE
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
#endif`,_v=`#ifdef USE_BUMPMAP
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,Pv=`vec3 transformedNormal = objectNormal;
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
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xv=`#ifdef USE_GRADIENTMAP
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
}`,jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zv=`#ifdef USE_ENVMAP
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
#endif`,$v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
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
#endif`,i_=`uniform sampler2D dfgLUT;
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
}`,s_=`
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,w1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,L1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,B1=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:av,alphahash_pars_fragment:ov,alphamap_fragment:cv,alphamap_pars_fragment:lv,alphatest_fragment:hv,alphatest_pars_fragment:uv,aomap_fragment:fv,aomap_pars_fragment:dv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:bv,bsdfs:xv,iridescence_fragment:vv,bumpmap_pars_fragment:_v,clipping_planes_fragment:yv,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:Ev,color_fragment:Tv,color_pars_fragment:wv,color_pars_vertex:Av,color_vertex:Rv,common:Cv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Iv,displacementmap_vertex:Lv,emissivemap_fragment:Dv,emissivemap_pars_fragment:Nv,colorspace_fragment:Fv,colorspace_pars_fragment:Uv,envmap_fragment:Ov,envmap_common_pars_fragment:Bv,envmap_pars_fragment:Hv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:Zv,envmap_vertex:zv,fog_vertex:Gv,fog_pars_vertex:Vv,fog_fragment:Wv,fog_pars_fragment:qv,gradientmap_pars_fragment:Xv,lightmap_pars_fragment:jv,lights_lambert_fragment:Yv,lights_lambert_pars_fragment:Kv,lights_pars_begin:Jv,lights_toon_fragment:$v,lights_toon_pars_fragment:Qv,lights_phong_fragment:e_,lights_phong_pars_fragment:t_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:a_,lightprobes_pars_fragment:o_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:l_,logdepthbuf_pars_vertex:h_,logdepthbuf_vertex:u_,map_fragment:f_,map_pars_fragment:d_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:b_,morphinstance_vertex:x_,morphcolor_vertex:v_,morphnormal_vertex:__,morphtarget_pars_vertex:y_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:E_,normal_pars_fragment:T_,normal_pars_vertex:w_,normal_vertex:A_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:L_,opaque_fragment:D_,packing:N_,premultiplied_alpha_fragment:F_,project_vertex:U_,dithering_fragment:O_,dithering_pars_fragment:B_,roughnessmap_fragment:H_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:G_,shadowmap_vertex:V_,shadowmask_pars_fragment:W_,skinbase_vertex:q_,skinning_pars_vertex:X_,skinning_vertex:j_,skinnormal_vertex:Y_,specularmap_fragment:K_,specularmap_pars_fragment:J_,tonemapping_fragment:Z_,tonemapping_pars_fragment:$_,transmission_fragment:Q_,transmission_pars_fragment:e1,uv_pars_fragment:t1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:a1,backgroundCube_vert:o1,backgroundCube_frag:c1,cube_vert:l1,cube_frag:h1,depth_vert:u1,depth_frag:f1,distance_vert:d1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:b1,linedashed_frag:x1,meshbasic_vert:v1,meshbasic_frag:_1,meshlambert_vert:y1,meshlambert_frag:M1,meshmatcap_vert:S1,meshmatcap_frag:E1,meshnormal_vert:T1,meshnormal_frag:w1,meshphong_vert:A1,meshphong_frag:R1,meshphysical_vert:C1,meshphysical_frag:P1,meshtoon_vert:I1,meshtoon_frag:L1,points_vert:D1,points_frag:N1,shadow_vert:F1,shadow_frag:U1,sprite_vert:O1,sprite_frag:B1},We={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},ji={basic:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Bn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Bn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Ye(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Bn([We.points,We.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Bn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Bn([We.common,We.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Bn([We.sprite,We.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Bn([We.common,We.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Bn([We.lights,We.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};ji.physical={uniforms:Bn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var nu={r:0,b:0,g:0},H1=new ot,i0=new pt;i0.set(-1,0,0,0,1,0,0,0,1);function k1(i,e,t,n,s,r){let a=new Ye(0),o=s===!0?0:1,c,l,u=null,f=0,h=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let _=x.backgroundBlurriness>0;y=e.get(y,_)}return y}function p(x){let y=!1,_=d(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(x,y){let _=d(y);_&&_.isCubeTexture?(l===void 0&&(l=new Ue(new qe(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Pr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(i0),l.material.toneMapped=xt.getTransfer(_.colorSpace)!==Lt,(u!==_||f!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ue(new mn(2,2),new qt({name:"BackgroundMaterial",uniforms:Pr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=xt.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(nu,hd(i)),t.buffers.color.setClear(nu.r,nu.g,nu.b,y,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:b,dispose:g}}function z1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(O,X,oe,R,j){let V=!1,Z=f(O,R,oe,X);r!==Z&&(r=Z,l(r.object)),V=d(O,R,oe,j),V&&p(O,R,oe,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(O,X,oe,R),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function f(O,X,oe,R){let j=R.wireframe===!0,V=n[X.id];V===void 0&&(V={},n[X.id]=V);let Z=O.isInstancedMesh===!0?O.id:0,xe=V[Z];xe===void 0&&(xe={},V[Z]=xe);let Y=xe[oe.id];Y===void 0&&(Y={},xe[oe.id]=Y);let ae=Y[j];return ae===void 0&&(ae=h(c()),Y[j]=ae),ae}function h(O){let X=[],oe=[],R=[];for(let j=0;j<t;j++)X[j]=0,oe[j]=0,R[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:oe,attributeDivisors:R,object:O,attributes:{},index:null}}function d(O,X,oe,R){let j=r.attributes,V=X.attributes,Z=0,xe=oe.getAttributes();for(let Y in xe)if(xe[Y].location>=0){let q=j[Y],Ae=V[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(Ae=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(Ae=O.instanceColor)),q===void 0||q.attribute!==Ae||Ae&&q.data!==Ae.data)return!0;Z++}return r.attributesNum!==Z||r.index!==R}function p(O,X,oe,R){let j={},V=X.attributes,Z=0,xe=oe.getAttributes();for(let Y in xe)if(xe[Y].location>=0){let q=V[Y];q===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(q=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(q=O.instanceColor));let Ae={};Ae.attribute=q,q&&q.data&&(Ae.data=q.data),j[Y]=Ae,Z++}r.attributes=j,r.attributesNum=Z,r.index=R}function b(){let O=r.newAttributes;for(let X=0,oe=O.length;X<oe;X++)O[X]=0}function m(O){g(O,0)}function g(O,X){let oe=r.newAttributes,R=r.enabledAttributes,j=r.attributeDivisors;oe[O]=1,R[O]===0&&(i.enableVertexAttribArray(O),R[O]=1),j[O]!==X&&(i.vertexAttribDivisor(O,X),j[O]=X)}function x(){let O=r.newAttributes,X=r.enabledAttributes;for(let oe=0,R=X.length;oe<R;oe++)X[oe]!==O[oe]&&(i.disableVertexAttribArray(oe),X[oe]=0)}function y(O,X,oe,R,j,V,Z){Z===!0?i.vertexAttribIPointer(O,X,oe,j,V):i.vertexAttribPointer(O,X,oe,R,j,V)}function _(O,X,oe,R){b();let j=R.attributes,V=oe.getAttributes(),Z=X.defaultAttributeValues;for(let xe in V){let Y=V[xe];if(Y.location>=0){let ae=j[xe];if(ae===void 0&&(xe==="instanceMatrix"&&O.instanceMatrix&&(ae=O.instanceMatrix),xe==="instanceColor"&&O.instanceColor&&(ae=O.instanceColor)),ae!==void 0){let q=ae.normalized,Ae=ae.itemSize,N=e.get(ae);if(N===void 0)continue;let D=N.buffer,B=N.type,H=N.bytesPerElement,z=B===i.INT||B===i.UNSIGNED_INT||ae.gpuType===gh;if(ae.isInterleavedBufferAttribute){let W=ae.data,U=W.isInterleavedBuffer===!0?W.stride:W.itemSize,k=ae.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let J=0;J<Y.locationSize;J++)g(Y.location+J,W.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<Y.locationSize;J++)m(Y.location+J);i.bindBuffer(i.ARRAY_BUFFER,D);for(let J=0;J<Y.locationSize;J++)y(Y.location+J,Ae/Y.locationSize,B,q,U*H,(k+Ae/Y.locationSize*J)*H,z)}else{if(ae.isInstancedBufferAttribute){for(let W=0;W<Y.locationSize;W++)g(Y.location+W,ae.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let W=0;W<Y.locationSize;W++)m(Y.location+W);i.bindBuffer(i.ARRAY_BUFFER,D);for(let W=0;W<Y.locationSize;W++)y(Y.location+W,Ae/Y.locationSize,B,q,Ae*H,Ae/Y.locationSize*W*H,z)}}else if(Z!==void 0){let q=Z[xe];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(Y.location,q);break;case 3:i.vertexAttrib3fv(Y.location,q);break;case 4:i.vertexAttrib4fv(Y.location,q);break;default:i.vertexAttrib1fv(Y.location,q)}}}}x()}function E(){L();for(let O in n){let X=n[O];for(let oe in X){let R=X[oe];for(let j in R){let V=R[j];for(let Z in V)u(V[Z].object),delete V[Z];delete R[j]}}delete n[O]}}function M(O){if(n[O.id]===void 0)return;let X=n[O.id];for(let oe in X){let R=X[oe];for(let j in R){let V=R[j];for(let Z in V)u(V[Z].object),delete V[Z];delete R[j]}}delete n[O.id]}function v(O){for(let X in n){let oe=n[X];for(let R in oe){let j=oe[R];if(j[O.id]===void 0)continue;let V=j[O.id];for(let Z in V)u(V[Z].object),delete V[Z];delete j[O.id]}}}function S(O){for(let X in n){let oe=n[X],R=O.isInstancedMesh===!0?O.id:0,j=oe[R];if(j!==void 0){for(let V in j){let Z=j[V];for(let xe in Z)u(Z[xe].object),delete Z[xe];delete j[V]}delete oe[R],Object.keys(oe).length===0&&delete n[X]}}}function L(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function G1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function V1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==vi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==$n&&v!==ci&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(rt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:E,samples:M}}function W1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,y=x*4,_=g.clippingState||null;c.value=_,_=u(p,h,y,d);for(let E=0;E!==y;++E)_[E]=t[E];g.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let g=d+b*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=d;y!==b;++y,_+=4)a.copy(f[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Cc=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ys});r.uniforms.tEquirect.value=t;let a=new Ue(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=fn),new Ca(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Fg=256,q1=3,X1=20,s0=256,r0=16,j1=3,Y1=new C,K1=new Ye,Ua=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new Ue(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Y1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(K1));let m=new Ca(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fg,ad(e))}_fromTexture(e,t){e.mapping===Ar||e.mapping===Ia?this._setSize(e.image.length===0?Fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ug(e,!1,!1),n=Math.log2(e)-q1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ug(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ar||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Og()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J1(),this._integrationMaterial=Z1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/r0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-j1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(s0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ug(i,e,t){return new Cc(i,{minFilter:xi,generateMipmaps:e,type:gn,colorSpace:Wn,depthBuffer:t})}function Pc(i,e,t){return new qt({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:cn,blending:ys,depthTest:!1,depthWrite:!1})}function J1(){return Pc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s0}u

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
	`)}function Z1(){return Pc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r0}},`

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
	`)}function $1(){return Pc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X1}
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
	`)}function Og(){return Pc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bg(){return Pc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===dh||d===ph)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let b=new Cc(p.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===dh||d===ph,b=d===Ar||d===Ia;if(p||b){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ua(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return p&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Ua(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===dh?h.mapping=Ar:d===ph&&(h.mapping=Ia),h}function c(h){let d=0,p=6;for(let b=0;b<p;b++)h[b]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ey(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fr("WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function f(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=b!==null?b.array.length:m.array.length/3-1,y=m.count>=65535?Bo:Oo,_=new y(Math.ceil(x/3)*6,1),E=_.array;if(b!==null){let v=b.array;g=b.version;for(let S=0,L=0;S<x;S+=3){let P=v[S+0],O=v[S+1],X=v[S+2];E[L++]=P,E[L++]=O,E[L++]=O,E[L++]=X,E[L++]=X,E[L++]=P}}else{g=m.version;for(let v=0,S=0;v<x;v+=3){let L=v+0,P=v+1,O=v+2;E[S++]=L,E[S++]=P,E[S++]=P,E[S++]=O,E[S++]=O,E[S++]=L}}_.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,_)}function h(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function ny(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let b=0;for(let m=0;m<d;m++)b+=h[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function iy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sy(i,e,t){let n=new WeakMap,s=new kt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let L=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*E*4*f),v=new Fo(M,_,E,f);v.type=ci,v.needsUpdate=!0;let S=y*4;for(let P=0;P<f;P++){let O=m[P],X=g[P],oe=x[P],R=_*E*4*P;for(let j=0;j<O.count;j++){let V=j*S;d===!0&&(s.fromBufferAttribute(O,j),M[R+V+0]=s.x,M[R+V+1]=s.y,M[R+V+2]=s.z,M[R+V+3]=0),p===!0&&(s.fromBufferAttribute(X,j),M[R+V+4]=s.x,M[R+V+5]=s.y,M[R+V+6]=s.z,M[R+V+7]=0),b===!0&&(s.fromBufferAttribute(oe,j),M[R+V+8]=s.x,M[R+V+9]=s.y,M[R+V+10]=s.z,M[R+V+11]=oe.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new Ee(_,E)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ry(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var ay={[dc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[wr]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function oy(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new gt;u.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Je([0,2,0,0,2,0],2));let f=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(u,f),d=new vs(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,x=null,y=[],_=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),c!==null&&c.setSize(E,M);for(let v=0;v<y.length;v++){let S=y[v];S.setSize&&S.setSize(E,M)}},this.setEffects=function(E){y=E,_=y.length>0&&y[0].isRenderPass===!0;let M=a.width,v=a.height;y.length>0&&o===null&&(o=new sn(M,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(M,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&y.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new us(M,v),r===!0&&(l.format=Ms,l.type=Cr)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<y.length;L++){let P=y[L];P.setSize&&P.setSize(M,v),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,M){if(m||E.toneMapping===Wi&&y.length===0)return!1;if(x=M,M!==null){let v=M.width,S=M.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return _===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Wi,!0},this.hasRenderPass=function(){return _},this.end=function(E,M){E.toneMapping=g,m=!0;let v=a,S=o;for(let L=0;L<y.length;L++){let P=y[L];P.enabled!==!1&&(P.render(E,S,v,M),P.needsSwap!==!1&&(v=S,S=S===o?c:o))}if(p!==E.outputColorSpace||b!==E.toneMapping){p=E.outputColorSpace,b=E.toneMapping,f.defines={},xt.getTransfer(p)===Lt&&(f.defines.SRGB_TRANSFER="");let L=ay[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(h,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var a0=new dn,o0=new us(1,1),c0=new Wo(1),l0=new Fo,h0=new ql,u0=new Vo,Hg=[],kg=[],zg=new Float32Array(16),Gg=new Float32Array(9),Vg=new Float32Array(4);function Oa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hg[s];if(r===void 0&&(r=new Float32Array(s),Hg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ru(i,e){let t=kg[e];t===void 0&&(t=new Int32Array(e),kg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;Vg.set(n),i.uniformMatrix2fv(this.addr,!1,Vg),xn(t,n)}}function dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;Gg.set(n),i.uniformMatrix3fv(this.addr,!1,Gg),xn(t,n)}}function py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;zg.set(n),i.uniformMatrix4fv(this.addr,!1,zg),xn(t,n)}}function my(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function au(i){return i.version===0&&(i.compareFunction=nd,i.needsUpdate=!0),i}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=au(o0):r=a0,t.setTexture2D(e||r,s)}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||h0,s)}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=au(c0):r=u0,t.setTextureCube(e||r,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||l0,s)}function Ay(i){switch(i){case 5126:return cy;case 35664:return ly;case 35665:return hy;case 35666:return uy;case 35674:return fy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return by;case 35669:case 35673:return xy;case 5125:return vy;case 36294:return _y;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return wy}}function Ry(i,e){i.uniform1fv(this.addr,e)}function Cy(i,e){let t=Oa(e,this.size,2);i.uniform2fv(this.addr,t)}function Py(i,e){let t=Oa(e,this.size,3);i.uniform3fv(this.addr,t)}function Iy(i,e){let t=Oa(e,this.size,4);i.uniform4fv(this.addr,t)}function Ly(i,e){let t=Oa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dy(i,e){let t=Oa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ny(i,e){let t=Oa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fy(i,e){i.uniform1iv(this.addr,e)}function Uy(i,e){i.uniform2iv(this.addr,e)}function Oy(i,e){i.uniform3iv(this.addr,e)}function By(i,e){i.uniform4iv(this.addr,e)}function Hy(i,e){i.uniform1uiv(this.addr,e)}function ky(i,e){i.uniform2uiv(this.addr,e)}function zy(i,e){i.uniform3uiv(this.addr,e)}function Gy(i,e){i.uniform4uiv(this.addr,e)}function Vy(i,e,t){let n=this.cache,s=e.length,r=ru(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=au(o0):a=a0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wy(i,e,t){let n=this.cache,s=e.length,r=ru(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||h0,r[a])}function qy(i,e,t){let n=this.cache,s=e.length,r=ru(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=au(c0):a=u0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Xy(i,e,t){let n=this.cache,s=e.length,r=ru(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||l0,r[a])}function jy(i){switch(i){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Ny;case 5124:case 35670:return Fy;case 35667:case 35671:return Uy;case 35668:case 35672:return Oy;case 35669:case 35673:return By;case 5125:return Hy;case 36294:return ky;case 36295:return zy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Xy}}var gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ay(t.type)}},bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}},xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function Wg(i,e){i.seq.push(e),i.map[e.id]=e}function Yy(i,e,t){let n=i.name,s=n.length;for(pd.lastIndex=0;;){let r=pd.exec(n),a=pd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wg(t,l===void 0?new gd(o,i,e):new bd(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new xd(o),Wg(t,f)),t=f}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Yy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ky=37297,Jy=0;function Zy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Xg=new pt;function $y(i){xt._getMatrix(Xg,xt.workingColorSpace,i);let e=`mat3( ${Xg.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Do:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zy(i.getShaderSource(e),o)}else return r}function Qy(i,e){let t=$y(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eM={[dc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[xc]:"AgX",[wr]:"Neutral",[bc]:"Custom"};function tM(i,e){let t=eM[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var iu=new C;function nM(){xt.getLuminanceCoefficients(iu);let i=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rc).join(`
`)}function sM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rc(i){return i!==""}function Yg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(i){return i.replace(aM,oM)}function oM(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jg(i){return i.replace(cM,lM)}function lM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var hM={[Er]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function uM(i){return hM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fM={[Ia]:"ENVMAP_MODE_REFRACTION"};function dM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pM={[fh]:"ENVMAP_BLENDING_MULTIPLY",[cg]:"ENVMAP_BLENDING_MIX",[lg]:"ENVMAP_BLENDING_ADD"};function mM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pM[i.combine]||"ENVMAP_BLENDING_NONE"}function gM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=uM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dM(t),f=mM(t),h=iM(t),d=sM(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Rc).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Rc).join(`
`),m.length>0&&(m+=`
`)):(b=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rc).join(`
`),m=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?yt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rc).join(`
`)),a=vd(a),a=Yg(a,t),a=Kg(a,t),o=vd(o),o=Yg(o,t),o=Kg(o,t),a=Jg(a),o=Jg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+b+a,y=g+m+o,_=qg(s,s.VERTEX_SHADER,x),E=qg(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",X=s.getShaderInfoLog(_)||"",oe=s.getShaderInfoLog(E)||"",R=O.trim(),j=X.trim(),V=oe.trim(),Z=!0,xe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,E);else{let Y=jg(s,_,"vertex"),ae=jg(s,E,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+Y+`
`+ae)}else R!==""?rt("WebGLProgram: Program Info Log:",R):(j===""||V==="")&&(xe=!1);xe&&(P.diagnostics={runnable:Z,programLog:R,vertexShader:{log:j,prefix:b},fragmentShader:{log:V,prefix:m}})}s.deleteShader(_),s.deleteShader(E),v=new Fa(s,p),S=rM(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Ky)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var bM=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yd(e),t.set(e,n)),n}},yd=class{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}};function xM(i){return i===Ys||i===Sc||i===Ec}function vM(i,e,t,n,s,r){let a=new ga,o=new _d,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,L,P,O,X){let oe=P.fog,R=O.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Z=e.get(v.envMap||j,V),xe=h[v.type],Y=n.precision;v.precision!==null&&(Y=n.getMaxPrecision(v.precision),Y!==v.precision&&rt("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let ae=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,q=ae!==void 0?ae.length:0,Ae=0;R.morphAttributes.position!==void 0&&(Ae=1),R.morphAttributes.normal!==void 0&&(Ae=2),R.morphAttributes.color!==void 0&&(Ae=3);let N,D,B,H;if(xe){let Le=ji[xe];N=Le.vertexShader,D=Le.fragmentShader}else{N=v.vertexShader,D=v.fragmentShader;let Le=o.getVertexShaderStage(v),Ze=o.getFragmentShaderStage(v);o.update(v,Le,Ze),B=Le.id,H=Ze.id}let z=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),U=O.isInstancedMesh===!0,k=O.isBatchedMesh===!0,J=!!v.map,Q=!!v.matcap,ce=!!Z,ee=ce&&Z.isPMREMTexture===!0,be=!!v.aoMap,Te=!!v.lightMap,fe=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,Oe=!!v.displacementMap,te=!!v.emissiveMap,ne=!!v.metalnessMap,se=!!v.roughnessMap,ve=v.anisotropy>0,I=v.clearcoat>0,we=v.diffuseRoughness>0,Ne=v.dispersion>0,Ie=v.retroreflectivity>0,ie=v.iridescence>0,Be=v.sheen>0,Fe=v.transmission>0,Ce=ve&&!!v.anisotropyMap,A=I&&!!v.clearcoatMap,T=I&&!!v.clearcoatNormalMap,K=I&&!!v.clearcoatRoughnessMap,ye=we&&!!v.diffuseRoughnessMap,de=ie&&!!v.iridescenceMap,Me=ie&&!!v.iridescenceThicknessMap,Pe=Be&&!!v.sheenColorMap,ue=Be&&!!v.sheenRoughnessMap,me=!!v.specularMap,He=!!v.specularColorMap,F=!!v.specularIntensityMap,ge=Fe&&!!v.transmissionMap,$=Fe&&!!v.thicknessMap,Se=!!v.gradientMap,_e=!!v.alphaMap,Re=v.alphaTest>0,Ge=!!v.alphaHash,it=!!v.extensions,De=Wi;v.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(De=i.toneMapping);let st=ee?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,je={shaderID:xe,shaderType:v.type,shaderName:v.name,vertexShader:N,fragmentShader:D,defines:v.defines,customVertexShaderID:B,customFragmentShaderID:H,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:k,batchingColor:k&&O._colorsTexture!==null,instancing:U,instancingColor:U&&O.instanceColor!==null,instancingMorph:U&&O.morphTexture!==null,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:J,matcap:Q,envMap:ce,envMapMode:ce&&Z.mapping,envMapPMREM:ee,envMapMaxLod:ee?st.length-1:null,envMapSize:ee?st[0].width:null,aoMap:be,lightMap:Te,bumpMap:fe,normalMap:he,displacementMap:Oe,emissiveMap:te,normalMapObjectSpace:he&&v.normalMapType===gg,normalMapTangentSpace:he&&v.normalMapType===wc,packedNormalMap:he&&v.normalMapType===wc&&xM(v.normalMap.format),metalnessMap:ne,roughnessMap:se,anisotropy:ve,anisotropyMap:Ce,clearcoat:I,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:we,diffuseRoughnessMap:ye,dispersion:Ne,retroreflection:Ie,iridescence:ie,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:Be,sheenColorMap:Pe,sheenRoughnessMap:ue,specularMap:me,specularColorMap:He,specularIntensityMap:F,transmission:Fe,transmissionMap:ge,thicknessMap:$,gradientMap:Se,opaque:v.transparent===!1&&v.blending===js&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:Re,alphaHash:Ge,combine:v.combine,mapUv:J&&d(v.map.channel),aoMapUv:be&&d(v.aoMap.channel),lightMapUv:Te&&d(v.lightMap.channel),bumpMapUv:fe&&d(v.bumpMap.channel),normalMapUv:he&&d(v.normalMap.channel),displacementMapUv:Oe&&d(v.displacementMap.channel),emissiveMapUv:te&&d(v.emissiveMap.channel),metalnessMapUv:ne&&d(v.metalnessMap.channel),roughnessMapUv:se&&d(v.roughnessMap.channel),anisotropyMapUv:Ce&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(v.sheenRoughnessMap.channel),specularMapUv:me&&d(v.specularMap.channel),specularColorMapUv:He&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:ge&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:_e&&d(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(he||ve),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!R.attributes.uv&&(J||_e),fog:!!oe,useFog:v.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:W,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:X.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:J&&v.map.isVideoTexture===!0&&xt.getTransfer(v.map.colorSpace)===Lt,decodeVideoTextureEmissive:te&&v.emissiveMap.isVideoTexture===!0&&xt.getTransfer(v.emissiveMap.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Jt,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:it&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&v.extensions.multiDraw===!0||k)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function b(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let S=h[v.type],L;if(S){let P=ji[S];L=Es.clone(P.uniforms)}else L=v.uniforms;return L}function y(v,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new gM(i,S,v,s),l.push(L),u.set(S,L)),L}function _(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:M}}function _M(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $g(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,b,m,g){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:m,group:g},i[e]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=p,x.materialVariant=a(h),x.groupOrder=b,x.renderOrder=h.renderOrder,x.z=m,x.group=g),e++,x}function c(h,d,p,b,m,g,x){x.reversedDepth===!0&&(m=-m);let y=o(h,d,p,b,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function l(h,d,p,b,m,g){let x=o(h,d,p,b,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,d){t.length>1&&t.sort(h||yM),n.length>1&&n.sort(d||$g),s.length>1&&s.sort(d||$g)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function MM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qg,i.set(n,[a])):s>=r.length?(a=new Qg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function SM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ye};break;case"SpotLight":t={position:new C,direction:new C,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var TM=0;function wM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function AM(i){let e=new SM,t=EM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new ot,a=new ot;function o(l){let u=0,f=0,h=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let d=0,p=0,b=0,m=0,g=0,x=0,y=0,_=0,E=0,M=0,v=0,S=0,L=0,P=0;l.sort(wM);for(let X=0,oe=l.length;X<oe;X++){let R=l[X],j=R.color,V=R.intensity,Z=R.distance,xe=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ys?xe=R.shadow.map.texture:xe=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=j.r*V,f+=j.g*V,h+=j.b*V;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(R.sh.coefficients[Y],V);P++}else if(R.isSunLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ae=R.shadow,q=t.get(R);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=xe;let Ae=ae.getViewportCount();for(let N=0;N<Ae;N++)n.sunShadowMatrix[b+N]=ae.getMatrix(N),n.sunShadowCascade[b+N]=ae._cascadeData[N];b+=Ae,p++}n.sun[d]=Y,d++}else if(R.isDirectionalLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ae=R.shadow,q=t.get(R);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=xe,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=Y,m++}else if(R.isSpotLight){let Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(j).multiplyScalar(V),Y.distance=Z,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[x]=Y;let ae=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,ae.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[x]=ae.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=xe,v++}x++}else if(R.isRectAreaLight){let Y=e.get(R);Y.color.copy(j).multiplyScalar(V),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=Y,y++}else if(R.isPointLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let ae=R.shadow,q=t.get(R);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,q.shadowCameraNear=ae.camera.near,q.shadowCameraFar=ae.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=xe,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=Y,g++}else if(R.isHemisphereLight){let Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(V),Y.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[_]=Y,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let O=n.hash;(O.sunLength!==d||O.directionalLength!==m||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==y||O.hemiLength!==_||O.numSunShadows!==p||O.numDirectionalShadows!==E||O.numPointShadows!==M||O.numSpotShadows!==v||O.numSpotMaps!==S||O.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,O.sunLength=d,O.directionalLength=m,O.pointLength=g,O.spotLength=x,O.rectAreaLength=y,O.hemiLength=_,O.numSunShadows=p,O.numDirectionalShadows=E,O.numPointShadows=M,O.numSpotShadows=v,O.numSpotMaps=S,O.numLightProbes=P,n.version=TM++)}function c(l,u){let f=0,h=0,d=0,p=0,b=0,m=0,g=u.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function e0(i){let e=new AM(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function RM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new e0(i),e.set(s,[o])):r>=a.length?(o=new e0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
}`,IM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],LM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],t0=new ot,Ac=new C,md=new C;function DM(i,e,t){let n=new zs,s=new Ee,r=new Ee,a=new kt,o=new th,c=new nh,l={},u=t.maxTextureSize,f={[oi]:cn,[cn]:oi,[Jt]:Jt},h=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:CM,fragmentShader:PM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ue(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let g=this.type;this.render=function(M,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Vm&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ys),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let oe=g!==this.type;oe&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(j=>j.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,j=M.length;R<j;R++){let V=M[R],Z=V.shadow;if(Z===void 0){rt("WebGLShadowMap:",V,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let xe=Z.getFrameExtents();s.multiply(xe),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xe.x),s.x=r.x*xe.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xe.y),s.y=r.y*xe.y,Z.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Y,Z.map===null||oe===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Pa){if(V.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new sn(s.x,s.y,{format:Ys,type:gn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),Z.map.texture.name=V.name+".shadowMap",Z.map.depthTexture=new us(s.x,s.y,ci),Z.map.depthTexture.name=V.name+".shadowMapDepth",Z.map.depthTexture.format=cs,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=nn,Z.map.depthTexture.magFilter=nn}else V.isPointLight?(Z.map=new Cc(s.x),Z.map.depthTexture=new Wo(s.x,Li)):(Z.map=new sn(s.x,s.y),Z.map.depthTexture=new us(s.x,s.y,Li)),Z.map.depthTexture.name=V.name+".shadowMap",Z.map.depthTexture.format=cs,this.type===Er?(Z.map.depthTexture.compareFunction=Y?td:ed,Z.map.depthTexture.minFilter=fn,Z.map.depthTexture.magFilter=fn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=nn,Z.map.depthTexture.magFilter=nn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ae=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();V.isPointLight!==!0&&Z.updateMatrices(V,S);let q=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:S.layers;for(let Ae=0;Ae<ae;Ae++){let N=Z.getCamera(Ae);if(V.isPointLight){let D=Z.camera,B=Z.matrix,H=V.distance||D.far;H!==D.far&&(D.far=H,D.updateProjectionMatrix()),Ac.setFromMatrixPosition(V.matrixWorld),D.position.copy(Ac),md.copy(D.position),md.add(IM[Ae]),D.up.copy(LM[Ae]),D.lookAt(md),D.updateMatrixWorld(),B.makeTranslation(-Ac.x,-Ac.y,-Ac.z),t0.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(t0,D.coordinateSystem,D.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(Z.map),i.clear());let D=Z.getViewport(Ae);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),X.viewport(a)}n=Z.getFrustum(Ae),_(v,S,N,V,q,this.type)}Z.isPointLightShadow!==!0&&this.type===Pa&&x(Z,S),Z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,P,O)};function x(M,v){let S=e.update(b);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new sn(s.x,s.y,{format:Ys,type:gn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,S,h,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,S,d,b,null)}function y(M,v,S,L){let P=null,O=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)P=O;else if(P=S.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let X=P.uuid,oe=v.uuid,R=l[X];R===void 0&&(R={},l[X]=R);let j=R[oe];j===void 0&&(j=P.clone(),R[oe]=j,v.addEventListener("dispose",E)),P=j}if(P.visible=v.visible,P.wireframe=v.wireframe,L===Pa?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:f[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=i.properties.get(P);X.light=S}return P}function _(M,v,S,L,P,O){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===Pa)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let R=e.update(M),j=M.material;if(Array.isArray(j)){let V=R.groups;for(let Z=0,xe=V.length;Z<xe;Z++){let Y=V[Z],ae=j[Y.materialIndex];if(ae&&ae.visible){let q=y(M,ae,L,O);M.onBeforeShadow(i,M,v,S,R,q,Y),i.renderBufferDirect(S,null,R,q,M,Y),M.onAfterShadow(i,M,v,S,R,q,Y)}}}else if(j.visible){let V=y(M,j,L,O);M.onBeforeShadow(i,M,v,S,R,V,null),i.renderBufferDirect(S,null,R,V,M,null),M.onAfterShadow(i,M,v,S,R,V,null)}}let oe=M.children;for(let R=0,j=oe.length;R<j;R++)_(oe[R],v,S,L,P,O)}function E(M){M.target.removeEventListener("dispose",E);for(let S in l){let L=l[S],P=M.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function NM(i,e){function t(){let F=!1,ge=new kt,$=null,Se=new kt(0,0,0,0);return{setMask:function(_e){$!==_e&&!F&&(i.colorMask(_e,_e,_e,_e),$=_e)},setLocked:function(_e){F=_e},setClear:function(_e,Re,Ge,it,De){De===!0&&(_e*=it,Re*=it,Ge*=it),ge.set(_e,Re,Ge,it),Se.equals(ge)===!1&&(i.clearColor(_e,Re,Ge,it),Se.copy(ge))},reset:function(){F=!1,$=null,Se.set(-1,0,0,0)}}}function n(){let F=!1,ge=!1,$=null,Se=null,_e=null;return{setReversed:function(Re){if(ge!==Re){let Ge=e.get("EXT_clip_control");Re?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ge=Re;let it=_e;_e=null,this.setClear(it)}},getReversed:function(){return ge},setTest:function(Re){Re?W(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Re){$!==Re&&!F&&(i.depthMask(Re),$=Re)},setFunc:function(Re){if(ge&&(Re=wg[Re]),Se!==Re){switch(Re){case Ul:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case ha:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case zl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Re}},setLocked:function(Re){F=Re},setClear:function(Re){_e!==Re&&(_e=Re,ge&&(Re=1-Re),i.clearDepth(Re))},reset:function(){F=!1,$=null,Se=null,_e=null,ge=!1}}}function s(){let F=!1,ge=null,$=null,Se=null,_e=null,Re=null,Ge=null,it=null,De=null;return{setTest:function(st){F||(st?W(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(st){ge!==st&&!F&&(i.stencilMask(st),ge=st)},setFunc:function(st,je,Le){($!==st||Se!==je||_e!==Le)&&(i.stencilFunc(st,je,Le),$=st,Se=je,_e=Le)},setOp:function(st,je,Le){(Re!==st||Ge!==je||it!==Le)&&(i.stencilOp(st,je,Le),Re=st,Ge=je,it=Le)},setLocked:function(st){F=st},setClear:function(st){De!==st&&(i.clearStencil(st),De=st)},reset:function(){F=!1,ge=null,$=null,Se=null,_e=null,Re=null,Ge=null,it=null,De=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],b=null,m=!1,g=null,x=null,y=null,_=null,E=null,M=null,v=null,S=new Ye(0,0,0),L=0,P=!1,O=null,X=null,oe=null,R=null,j=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,xe=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(xe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=xe>=1):Y.indexOf("OpenGL ES")!==-1&&(xe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=xe>=2);let ae=null,q={},Ae=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),D=new kt().fromArray(Ae),B=new kt().fromArray(N);function H(F,ge,$,Se){let _e=new Uint8Array(4),Re=i.createTexture();i.bindTexture(F,Re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<$;Ge++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ge+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Re}let z={};z[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(i.DEPTH_TEST),a.setFunc(ha),fe(!1),he(zf),W(i.CULL_FACE),be(ys);function W(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function U(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function k(F,ge){return h[F]!==ge?(i.bindFramebuffer(F,ge),h[F]=ge,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ge),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function J(F,ge){let $=p,Se=!1;if(F){$=d.get(ge),$===void 0&&($=[],d.set(ge,$));let _e=F.textures;if($.length!==_e.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ge=_e.length;Re<Ge;Re++)$[Re]=i.COLOR_ATTACHMENT0+Re;$.length=_e.length,Se=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Se=!0);Se&&i.drawBuffers($)}function Q(F){return b!==F?(i.useProgram(F),b=F,!0):!1}let ce={[Tr]:i.FUNC_ADD,[qm]:i.FUNC_SUBTRACT,[Xm]:i.FUNC_REVERSE_SUBTRACT};ce[jm]=i.MIN,ce[Ym]=i.MAX;let ee={[Km]:i.ZERO,[Jm]:i.ONE,[Zm]:i.SRC_COLOR,[Wf]:i.SRC_ALPHA,[ig]:i.SRC_ALPHA_SATURATE,[tg]:i.DST_COLOR,[Qm]:i.DST_ALPHA,[$m]:i.ONE_MINUS_SRC_COLOR,[qf]:i.ONE_MINUS_SRC_ALPHA,[ng]:i.ONE_MINUS_DST_COLOR,[eg]:i.ONE_MINUS_DST_ALPHA,[sg]:i.CONSTANT_COLOR,[rg]:i.ONE_MINUS_CONSTANT_COLOR,[ag]:i.CONSTANT_ALPHA,[og]:i.ONE_MINUS_CONSTANT_ALPHA};function be(F,ge,$,Se,_e,Re,Ge,it,De,st){if(F===ys){m===!0&&(U(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),F!==Wm){if(F!==g||st!==P){if((x!==Tr||E!==Tr)&&(i.blendEquation(i.FUNC_ADD),x=Tr,E=Tr),st)switch(F){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",F);break}else switch(F){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gf:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vf:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",F);break}y=null,_=null,M=null,v=null,S.set(0,0,0),L=0,g=F,P=st}return}_e=_e||ge,Re=Re||$,Ge=Ge||Se,(ge!==x||_e!==E)&&(i.blendEquationSeparate(ce[ge],ce[_e]),x=ge,E=_e),($!==y||Se!==_||Re!==M||Ge!==v)&&(i.blendFuncSeparate(ee[$],ee[Se],ee[Re],ee[Ge]),y=$,_=Se,M=Re,v=Ge),(it.equals(S)===!1||De!==L)&&(i.blendColor(it.r,it.g,it.b,De),S.copy(it),L=De),g=F,P=!1}function Te(F,ge){F.side===Jt?U(i.CULL_FACE):W(i.CULL_FACE);let $=F.side===cn;ge&&($=!$),fe($),F.blending===js&&F.transparent===!1?be(ys):be(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Se=F.stencilWrite;o.setTest(Se),Se&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(F){O!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),O=F)}function he(F){F!==zm?(W(i.CULL_FACE),F!==X&&(F===zf?i.cullFace(i.BACK):F===Gm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),X=F}function Oe(F){F!==oe&&(Z&&i.lineWidth(F),oe=F)}function te(F,ge,$){F?(W(i.POLYGON_OFFSET_FILL),(R!==ge||j!==$)&&(R=ge,j=$,a.getReversed()&&(ge=-ge,$=-$),i.polygonOffset(ge,$))):U(i.POLYGON_OFFSET_FILL)}function ne(F){F?W(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function se(F){F===void 0&&(F=i.TEXTURE0+V-1),ae!==F&&(i.activeTexture(F),ae=F)}function ve(F,ge,$){$===void 0&&(ae===null?$=i.TEXTURE0+V-1:$=ae);let Se=q[$];Se===void 0&&(Se={type:void 0,texture:void 0},q[$]=Se),(Se.type!==F||Se.texture!==ge)&&(ae!==$&&(i.activeTexture($),ae=$),i.bindTexture(F,ge||z[F]),Se.type=F,Se.texture=ge)}function I(){let F=q[ae];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function Ne(){try{i.compressedTexImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function ie(){try{i.texSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Ce(){try{i.texStorage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function A(){try{i.texStorage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function K(){try{i.texImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function ye(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function de(F,ge){f[F]!==ge&&(i.pixelStorei(F,ge),f[F]=ge)}function Me(F){D.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),D.copy(F))}function Pe(F){B.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function ue(F,ge){let $=l.get(ge);$===void 0&&($=new WeakMap,l.set(ge,$));let Se=$.get(F);Se===void 0&&(Se=i.getUniformBlockIndex(ge,F.name),i.uniformBlockBinding(ge,Se,Se),$.set(F,Se))}function me(F,ge,$){let _e=l.get(ge).get(F);c[_e]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,$),c[_e]=$)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ae=null,q={},h={},c={},d=new WeakMap,p=[],b=null,m=!1,g=null,x=null,y=null,_=null,E=null,M=null,v=null,S=new Ye(0,0,0),L=0,P=!1,O=null,X=null,oe=null,R=null,j=null,D.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:W,disable:U,bindFramebuffer:k,drawBuffers:J,useProgram:Q,setBlending:be,setMaterial:Te,setFlipSided:fe,setCullFace:he,setLineWidth:Oe,setPolygonOffset:te,setScissorTest:ne,activeTexture:se,bindTexture:ve,unbindTexture:I,compressedTexImage2D:we,compressedTexImage3D:Ne,texImage2D:T,texImage3D:K,pixelStorei:de,getParameter:ye,updateUBOMapping:ue,uniformBlockBinding:me,texStorage2D:Ce,texStorage3D:A,texSubImage2D:Ie,texSubImage3D:ie,compressedTexSubImage2D:Be,compressedTexSubImage3D:Fe,scissor:Me,viewport:Pe,reset:He}}function FM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,b=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return m?new OffscreenCanvas(A,T):da("canvas")}function x(A,T,K){let ye=1,de=Ce(A);if((de.width>K||de.height>K)&&(ye=K/Math.max(de.width,de.height)),ye<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Me=Math.floor(ye*de.width),Pe=Math.floor(ye*de.height);h===void 0&&(h=g(Me,Pe));let ue=T?g(Me,Pe):h;return ue.width=Me,ue.height=Pe,ue.getContext("2d").drawImage(A,0,0,Me,Pe),rt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Me+"x"+Pe+")."),ue}else return"data"in A&&rt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),A;return A}function y(A){return A.generateMipmaps}function _(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,T,K,ye,de,Me=!1){if(A!==null){if(i[A]!==void 0)return i[A];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Pe;ye&&(Pe=e.get("EXT_texture_norm16"),Pe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===i.RED&&(K===i.FLOAT&&(ue=i.R32F),K===i.HALF_FLOAT&&(ue=i.R16F),K===i.UNSIGNED_BYTE&&(ue=i.R8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.R16_EXT),K===i.SHORT&&Pe&&(ue=Pe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.R8UI),K===i.UNSIGNED_SHORT&&(ue=i.R16UI),K===i.UNSIGNED_INT&&(ue=i.R32UI),K===i.BYTE&&(ue=i.R8I),K===i.SHORT&&(ue=i.R16I),K===i.INT&&(ue=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ue=i.RG32F),K===i.HALF_FLOAT&&(ue=i.RG16F),K===i.UNSIGNED_BYTE&&(ue=i.RG8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RG16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RG8UI),K===i.UNSIGNED_SHORT&&(ue=i.RG16UI),K===i.UNSIGNED_INT&&(ue=i.RG32UI),K===i.BYTE&&(ue=i.RG8I),K===i.SHORT&&(ue=i.RG16I),K===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),K===i.UNSIGNED_INT&&(ue=i.RGB32UI),K===i.BYTE&&(ue=i.RGB8I),K===i.SHORT&&(ue=i.RGB16I),K===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),K===i.UNSIGNED_INT&&(ue=i.RGBA32UI),K===i.BYTE&&(ue=i.RGBA8I),K===i.SHORT&&(ue=i.RGBA16I),K===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGB16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),T===i.RGBA){let me=Me?Do:xt.getTransfer(de);K===i.FLOAT&&(ue=i.RGBA32F),K===i.HALF_FLOAT&&(ue=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ue=me===Lt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGBA16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(A,T){let K;return A?T===null||T===Li||T===Cr?K=i.DEPTH24_STENCIL8:T===ci?K=i.DEPTH32F_STENCIL8:T===Da&&(K=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Li||T===Cr?K=i.DEPTH_COMPONENT24:T===ci?K=i.DEPTH_COMPONENT32F:T===Da&&(K=i.DEPTH_COMPONENT16),K}function S(A,T){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==nn&&A.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function L(A){let T=new WeakRef(A);n.get(A).__ref=T,p.add(T),b.register(A,T,T)}function P(A){let T=n.get(A).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function O(A){oe(A.target)}function X(A){R(A.target)}function oe(A){A.removeEventListener("dispose",O),P(A),V(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function R(A){A.removeEventListener("dispose",X),P(A),xe(A)}function j(){for(let A of p){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):oe(T))}p.clear(),f.clear()}function V(A){let T=n.get(A);if(T.__webglInit===void 0)return;let K=A.source,ye=d.get(K);if(ye){let de=ye[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&Z(A),Object.keys(ye).length===0&&d.delete(K)}n.remove(A)}function Z(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let K=A.source,ye=d.get(K);delete ye[T.__cacheKey],a.memory.textures--}function xe(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=A.depthTexture;if(K&&K.renderTarget===A&&oe(K),A.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let Me=0;Me<T.__webglFramebuffer[de].length;Me++)i.deleteFramebuffer(T.__webglFramebuffer[de][Me]);else i.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)i.deleteFramebuffer(T.__webglFramebuffer[de]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ye=A.textures;for(let de=0,Me=ye.length;de<Me;de++){let Pe=n.get(ye[de]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(ye[de])}n.remove(A)}let Y=0;function ae(){Y=0}function q(){return Y}function Ae(A){Y=A}function N(){let A=Y;return A>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function D(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function B(A,T){let K=n.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&K.__version!==A.version){let ye=A.image;if(ye===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(K,A,T);return}}else A.isExternalTexture&&(K.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function H(A,T){let K=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){Te(K,A,T);return}else A.isExternalTexture&&(K.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function z(A,T){let K=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){Te(K,A,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function W(A,T){let K=n.get(A);if(A.version>0&&K.__version!==A.version){fe(K,A,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let U={[Ci]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},k={[nn]:i.NEAREST,[mh]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},J={[xg]:i.NEVER,[nd]:i.ALWAYS,[vg]:i.LESS,[ed]:i.LEQUAL,[_g]:i.EQUAL,[td]:i.GEQUAL,[yg]:i.GREATER,[Mg]:i.NOTEQUAL};function Q(A,T){if(T.type===ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===La||T.magFilter===Rr||T.magFilter===xi||T.minFilter===fn||T.minFilter===La||T.minFilter===Rr||T.minFilter===xi)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,U[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,U[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,U[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,k[T.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,k[T.minFilter]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==Rr&&T.minFilter!==xi||T.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(A,T){let K=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",O),L(T));let ye=T.source,de=d.get(ye);de===void 0&&(de={},d.set(ye,de));let Me=D(T);if(Me!==A.__cacheKey){de[Me]===void 0&&(de[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),de[Me].usedTimes++;let Pe=de[A.__cacheKey];Pe!==void 0&&(de[A.__cacheKey].usedTimes--,Pe.usedTimes===0&&Z(T)),A.__cacheKey=Me,A.__webglTexture=de[Me].texture}return K}function ee(A,T,K){return Math.floor(Math.floor(A/K)/T)}function be(A,T,K,ye){let Me=A.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,ye,T.data);else{Me.sort((F,ge)=>F.start-ge.start);let Pe=0;for(let F=1;F<Me.length;F++){let ge=Me[Pe],$=Me[F],Se=ge.start+ge.count,_e=ee($.start,T.width,4),Re=ee(ge.start,T.width,4);$.start<=Se+1&&_e===Re&&ee($.start+$.count-1,T.width,4)===_e?ge.count=Math.max(ge.count,$.start+$.count-ge.start):(++Pe,Me[Pe]=$)}Me.length=Pe+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,ge=Me.length;F<ge;F++){let $=Me[F],Se=Math.floor($.start/4),_e=Math.ceil($.count/4),Re=Se%T.width,Ge=Math.floor(Se/T.width),it=_e,De=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,Re,Ge,it,De,K,ye,T.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function Te(A,T,K){let ye=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ye=i.TEXTURE_3D);let de=ce(A,T),Me=T.source;t.bindTexture(ye,A.__webglTexture,i.TEXTURE0+K);let Pe=n.get(Me);if(Me.version!==Pe.__version||de===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let De=xt.getPrimaries(xt.workingColorSpace),st=T.colorSpace===Ss?null:xt.getPrimaries(T.colorSpace),je=T.colorSpace===Ss||De===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let me=x(T.image,!1,s.maxTextureSize);me=Fe(T,me);let He=r.convert(T.format,T.colorSpace),F=r.convert(T.type),ge=M(T.internalFormat,He,F,T.normalized,T.colorSpace,T.isVideoTexture);Q(ye,T);let $,Se=T.mipmaps,_e=T.isVideoTexture!==!0,Re=Pe.__version===void 0||de===!0,Ge=Me.dataReady,it=S(T,me);if(T.isDepthTexture)ge=v(T.format===Ms,T.type),Re&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ge,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ge,me.width,me.height,0,He,F,null));else if(T.isDataTexture)if(Se.length>0){_e&&Re&&t.texStorage2D(i.TEXTURE_2D,it,ge,Se[0].width,Se[0].height);for(let De=0,st=Se.length;De<st;De++)$=Se[De],_e?Ge&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,$.width,$.height,He,F,$.data):t.texImage2D(i.TEXTURE_2D,De,ge,$.width,$.height,0,He,F,$.data);T.generateMipmaps=!1}else _e?(Re&&t.texStorage2D(i.TEXTURE_2D,it,ge,me.width,me.height),Ge&&be(T,me,He,F)):t.texImage2D(i.TEXTURE_2D,0,ge,me.width,me.height,0,He,F,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ge,Se[0].width,Se[0].height,me.depth);for(let De=0,st=Se.length;De<st;De++)if($=Se[De],T.format!==vi)if(He!==null)if(_e){if(Ge)if(T.layerUpdates.size>0){let je=dd($.width,$.height,T.format,T.type);for(let Le of T.layerUpdates){let Ze=$.data.subarray(Le*je/$.data.BYTES_PER_ELEMENT,(Le+1)*je/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,Le,$.width,$.height,1,He,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,$.width,$.height,me.depth,He,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,ge,$.width,$.height,me.depth,0,$.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,$.width,$.height,me.depth,He,F,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,ge,$.width,$.height,me.depth,0,He,F,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_e&&Re&&t.texStorage2D(i.TEXTURE_2D,it,ge,Se[0].width,Se[0].height);for(let De=0,st=Se.length;De<st;De++)$=Se[De],T.format!==vi?He!==null?_e?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,$.width,$.height,He,$.data):t.compressedTexImage2D(i.TEXTURE_2D,De,ge,$.width,$.height,0,$.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ge&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,$.width,$.height,He,F,$.data):t.texImage2D(i.TEXTURE_2D,De,ge,$.width,$.height,0,He,F,$.data)}else if(T.isDataArrayTexture)if(_e){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ge,me.width,me.height,me.depth),Ge)if(T.layerUpdates.size>0){let De=dd(me.width,me.height,T.format,T.type);for(let st of T.layerUpdates){let je=me.data.subarray(st*De/me.data.BYTES_PER_ELEMENT,(st+1)*De/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,me.width,me.height,1,He,F,je)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,He,F,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,me.width,me.height,me.depth,0,He,F,me.data);else if(T.isData3DTexture)_e?(Re&&t.texStorage3D(i.TEXTURE_3D,it,ge,me.width,me.height,me.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,He,F,me.data)):t.texImage3D(i.TEXTURE_3D,0,ge,me.width,me.height,me.depth,0,He,F,me.data);else if(T.isFramebufferTexture){if(Re)if(_e)t.texStorage2D(i.TEXTURE_2D,it,ge,me.width,me.height);else{let De=me.width,st=me.height;for(let je=0;je<it;je++)t.texImage2D(i.TEXTURE_2D,je,ge,De,st,0,He,F,null),De>>=1,st>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let De=i.canvas;if(De.hasAttribute("layoutsubtree")||De.setAttribute("layoutsubtree","true"),me.parentNode!==De){De.appendChild(me),f.add(T),De.onpaint=st=>{let je=st.changedElements;for(let Le of f)je.includes(Le.image)&&(Le.needsUpdate=!0)},De.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,me);else{let je=i.RGBA,Le=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,Le,Ze,me)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(_e&&Re){let De=Ce(Se[0]);t.texStorage2D(i.TEXTURE_2D,it,ge,De.width,De.height)}for(let De=0,st=Se.length;De<st;De++)$=Se[De],_e?Ge&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,He,F,$):t.texImage2D(i.TEXTURE_2D,De,ge,He,F,$);T.generateMipmaps=!1}else if(_e){if(Re){let De=Ce(me);t.texStorage2D(i.TEXTURE_2D,it,ge,De.width,De.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,F,me)}else t.texImage2D(i.TEXTURE_2D,0,ge,He,F,me);y(T)&&T.mipmapsAutoUpdate===!0&&_(ye),Pe.__version=Me.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function fe(A,T,K){if(T.image.length!==6)return;let ye=ce(A,T),de=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+K);let Me=n.get(de);if(de.version!==Me.__version||ye===!0){t.activeTexture(i.TEXTURE0+K);let Pe=xt.getPrimaries(xt.workingColorSpace),ue=T.colorSpace===Ss?null:xt.getPrimaries(T.colorSpace),me=T.colorSpace===Ss||Pe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let He=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let Le=0;Le<6;Le++)!He&&!F?ge[Le]=x(T.image[Le],!0,s.maxCubemapSize):ge[Le]=F?T.image[Le].image:T.image[Le],ge[Le]=Fe(T,ge[Le]);let $=ge[0],Se=r.convert(T.format,T.colorSpace),_e=r.convert(T.type),Re=M(T.internalFormat,Se,_e,T.normalized,T.colorSpace),Ge=T.isVideoTexture!==!0,it=Me.__version===void 0||ye===!0,De=de.dataReady,st=S(T,$);Q(i.TEXTURE_CUBE_MAP,T);let je;if(T.isDepthTexture){if(Re=v(T.format===Ms,T.type),it)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,$.width,$.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,$.width,$.height,0,Se,_e,null)}else if(He){Ge&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Re,$.width,$.height);for(let Le=0;Le<6;Le++){je=ge[Le].mipmaps;for(let Ze=0;Ze<je.length;Ze++){let bt=je[Ze];T.format!==vi?Se!==null?Ge?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze,0,0,bt.width,bt.height,Se,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze,Re,bt.width,bt.height,0,bt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze,0,0,bt.width,bt.height,Se,_e,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze,Re,bt.width,bt.height,0,Se,_e,bt.data)}}}else{if(je=T.mipmaps,Ge&&it){je.length>0&&st++;let Le=Ce(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Re,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(F){Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ge[Le].width,ge[Le].height,Se,_e,ge[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,ge[Le].width,ge[Le].height,0,Se,_e,ge[Le].data);for(let Ze=0;Ze<je.length;Ze++){let Ht=je[Ze].image[Le].image;Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze+1,0,0,Ht.width,Ht.height,Se,_e,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze+1,Re,Ht.width,Ht.height,0,Se,_e,Ht.data)}}else{Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Se,_e,ge[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,Se,_e,ge[Le]);for(let Ze=0;Ze<je.length;Ze++){let bt=je[Ze];Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze+1,0,0,Se,_e,bt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze+1,Re,Se,_e,bt.image[Le])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Me.__version=de.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function he(A,T,K,ye,de,Me){let Pe=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),me=M(K.internalFormat,Pe,ue,K.normalized,K.colorSpace),He=n.get(T),F=n.get(K);if(F.__renderTarget=T,!He.__hasExternalTextures){let ge=Math.max(1,T.width>>Me),$=Math.max(1,T.height>>Me);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Me,me,ge,$,T.depth,0,Pe,ue,null):t.texImage2D(de,Me,me,ge,$,0,Pe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ie(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,de,F.__webglTexture,0,Ie(T)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,de,F.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let ye=T.depthTexture,de=ye&&ye.isDepthTexture?ye.type:null,Me=v(T.stencilBuffer,de),Pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(T),Me,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(T),Me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,A)}else{let ye=T.textures;for(let de=0;de<ye.length;de++){let Me=ye[de],Pe=r.convert(Me.format,Me.colorSpace),ue=r.convert(Me.type),me=M(Me.internalFormat,Pe,ue,Me.normalized,Me.colorSpace);ie(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(T),me,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(T),me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,me,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(A,T,K){let ye=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(T.depthTexture);de.__renderTarget=T;let Me=ye?T.depthTexture.image[0]:T.depthTexture.image;(!de.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),ye?W(T.depthTexture,0):B(T.depthTexture,0);let Pe=de.__webglTexture,ue=Ie(T),me=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,He=T.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)ie(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,me,Pe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,He,me,Pe,0);else if(T.depthTexture.format===Ms)ie(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,me,Pe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,He,me,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(A){let T=n.get(A),K=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let ye=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ye){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ye.removeEventListener("dispose",de)};ye.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=ye}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let ye=0;ye<6;ye++)te(T.__webglFramebuffer[ye],A,ye);else A.texture.mipmaps.length>0?te(T.__webglFramebuffer[0],A,0):te(T.__webglFramebuffer,A,0);else if(K){T.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ye]),T.__webglDepthbuffer[ye]===void 0)T.__webglDepthbuffer[ye]=i.createRenderbuffer(),Oe(T.__webglDepthbuffer[ye],A,!1);else{let de=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Oe(T.__webglDepthbuffer,A,!1);else{let de=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,T,K){let ye=n.get(A);T!==void 0&&he(ye.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ne(A)}function ve(A){let T=A.texture,K=n.get(A),ye=n.get(T);A.addEventListener("dispose",X),L(A);let de=A.textures,Me=A.isWebGLCubeRenderTarget===!0,Pe=de.length>1;if(Pe||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=T.version,a.memory.textures++),Me){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let me=0;me<T.mipmaps.length;me++)K.__webglFramebuffer[ue][me]=i.createFramebuffer()}else K.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)K.__webglFramebuffer[ue]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ue=0,me=de.length;ue<me;ue++){let He=n.get(de[ue]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ie(A)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<de.length;ue++){let me=de[ue];K.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);let He=r.convert(me.format,me.colorSpace),F=r.convert(me.type),ge=M(me.internalFormat,He,F,me.normalized,me.colorSpace,A.isXRRenderTarget===!0),$=Ie(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ge,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(K.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Q(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)he(K.__webglFramebuffer[ue][me],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else he(K.__webglFramebuffer[ue],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);y(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ue=0,me=de.length;ue<me;ue++){let He=de[ue],F=n.get(He),ge=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,F.__webglTexture),Q(ge,He),he(K.__webglFramebuffer,A,He,i.COLOR_ATTACHMENT0+ue,ge,0),y(He)&&_(ge)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ye.__webglTexture),Q(ue,T),T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)he(K.__webglFramebuffer[me],A,T,i.COLOR_ATTACHMENT0,ue,me);else he(K.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,ue,0);y(T)?_(ue):T.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ne(A)}function I(A){let T=A.textures;for(let K=0,ye=T.length;K<ye;K++){let de=T[K];if(y(de)&&de.mipmapsAutoUpdate===!0){let Me=E(A),Pe=n.get(de).__webglTexture;t.bindTexture(Me,Pe),_(Me),t.unbindTexture()}}}let we=[];function Ne(A){if(A.samples>0){if(ie(A)===!1){let T=A.textures,K=A.width,ye=A.height,de=i.COLOR_BUFFER_BIT,Me=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(A),ue=T.length>1;if(ue)for(let He=0;He<T.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let He=0;He<T.length;He++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[He]);let F=n.get(T[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,K,ye,0,0,K,ye,de,i.NEAREST),c===!0&&(we.length=0,we.push(i.COLOR_ATTACHMENT0+He),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&we.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let He=0;He<T.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[He]);let F=n.get(T[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ie(A){return Math.min(s.maxSamples,A.samples)}function ie(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(A){let T=a.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function Fe(A,T){let K=A.colorSpace,ye=A.format,de=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||K!==Wn&&K!==Ss&&(xt.getTransfer(K)===Lt?(ye!==vi||de!==$n)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",K)),T}function Ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=ae,this.getTextureUnits=q,this.setTextureUnits=Ae,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=z,this.setTextureCube=W,this.rebindTextures=se,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ie,this.dispose=j}function UM(i,e){function t(n,s=Ss){let r,a=xt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jf)return i.BYTE;if(n===Yf)return i.SHORT;if(n===Da)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Zf)return i.ALPHA;if(n===$f)return i.RGB;if(n===vi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===_h)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===vc||n===_c||n===yc||n===Mc)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sh||n===Eh||n===Th||n===wh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Sc||n===Lh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ah||n===Rh)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ch)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ph)return r.COMPRESSED_R11_EAC;if(n===Ih)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sc)return r.COMPRESSED_RG11_EAC;if(n===Lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dh||n===Nh||n===Fh||n===Uh||n===Oh||n===Bh||n===Hh||n===kh||n===zh||n===Gh||n===Vh||n===Wh||n===qh||n===Xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jh||n===Yh||n===Kh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jh)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jh||n===Zh||n===Ec||n===$h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:OM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,b=typeof XRWebGLBinding<"u",m=new Md,g={},x=t.getContextAttributes(),y=null,_=null,E=[],M=[],v=new Ee,S=null,L=null,P=new un;P.viewport=new kt;let O=new un;O.viewport=new kt;let X=[P,O],oe=new lh,R=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let B=E[D];return B===void 0&&(B=new ba,E[D]=B),B.getTargetRaySpace()},this.getControllerGrip=function(D){let B=E[D];return B===void 0&&(B=new ba,E[D]=B),B.getGripSpace()},this.getHand=function(D){let B=E[D];return B===void 0&&(B=new ba,E[D]=B),B.getHandSpace()};function V(D){let B=M.indexOf(D.inputSource);if(B===-1)return;let H=E[B];H!==void 0&&(H.update(D.inputSource,D.frame,l||a),H.dispatchEvent({type:D.type,data:D.inputSource}))}function Z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",xe);for(let D=0;D<E.length;D++){let B=M[D];B!==null&&(M[D]=null,E[D].disconnect(B))}R=null,j=null,m.reset();for(let D in g)delete g[D];if(e.setRenderTarget(y),d=null,h=null,f=null,s=null,_=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),L!==null){let D=L.camera;D.fov=L.fov,D.zoom=L.zoom,D.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",xe),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,z=null,W=null;x.depth&&(W=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=x.stencil?Ms:cs,z=x.stencil?Cr:Li);let U={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(U),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new sn(h.textureWidth,h.textureHeight,{format:vi,type:$n,depthTexture:new us(h.textureWidth,h.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let H={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new sn(d.framebufferWidth,d.framebufferHeight,{format:vi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),N.setContext(s),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function xe(D){for(let B=0;B<D.removed.length;B++){let H=D.removed[B],z=M.indexOf(H);z>=0&&(M[z]=null,E[z].disconnect(H))}for(let B=0;B<D.added.length;B++){let H=D.added[B],z=M.indexOf(H);if(z===-1){for(let U=0;U<E.length;U++)if(U>=M.length){M.push(H),z=U;break}else if(M[U]===null){M[U]=H,z=U;break}if(z===-1)break}let W=E[z];W&&W.connect(H)}}function Y(D,B){B===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(B.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let B=D.near,H=D.far;m.texture!==null&&(m.depthNear>0&&(B=m.depthNear),m.depthFar>0&&(H=m.depthFar)),oe.near=O.near=P.near=B,oe.far=O.far=P.far=H,(R!==oe.near||j!==oe.far)&&(s.updateRenderState({depthNear:oe.near,depthFar:oe.far}),R=oe.near,j=oe.far),oe.layers.mask=D.layers.mask|6,P.layers.mask=oe.layers.mask&-5,O.layers.mask=oe.layers.mask&-3;let z=D.parent,W=oe.cameras;Y(oe,z);for(let U=0;U<W.length;U++)Y(W[U],z);oe.projectionMatrix.copy(P.projectionMatrix),oe.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&D.isPerspectiveCamera&&(L={camera:D,fov:D.fov,zoom:D.zoom}),ae(D,oe,z)};function ae(D,B,H){H===null?D.matrix.copy(B.matrixWorld):(D.matrix.copy(H.matrixWorld),D.matrix.invert(),D.matrix.multiply(B.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(B.projectionMatrix),D.projectionMatrixInverse.copy(B.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=mr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return oe},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(D){c=D,h!==null&&(h.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(oe)},this.getCameraTexture=function(D){return g[D]};let q=null;function Ae(D,B){if(u=B.getViewerPose(l||a),p=B,u!==null){let H=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let z=!1;H.length!==oe.cameras.length&&(oe.cameras.length=0,z=!0);for(let J=0;J<H.length;J++){let Q=H[J],ce=null;if(d!==null)ce=d.getViewport(Q);else{let be=f.getViewSubImage(h,Q);ce=be.viewport,J===0&&(e.setRenderTargetTextures(_,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(_))}let ee=X[J];ee===void 0&&(ee=new un,ee.layers.enable(J),ee.viewport=new kt,X[J]=ee),ee.matrix.fromArray(Q.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Q.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ce.x,ce.y,ce.width,ce.height),J===0&&(oe.matrix.copy(ee.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale)),z===!0&&oe.cameras.push(ee)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let J=f.getDepthInformation(H[0]);J&&J.isValid&&J.texture&&m.init(J,s.renderState)}if(W&&W.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let J=0;J<H.length;J++){let Q=H[J].camera;if(Q){let ce=g[Q];ce||(ce=new qo,g[Q]=ce);let ee=f.getCameraImage(Q);ce.sourceTexture=ee}}}}for(let H=0;H<E.length;H++){let z=M[H],W=E[H];z!==null&&W!==void 0&&W.update(z,B,l||a)}q&&q(D,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}let N=new n0;N.setAnimationLoop(Ae),this.setAnimationLoop=function(D){q=D},this.dispose=function(){}}},HM=new ot,f0=new pt;f0.set(-1,0,0,0,1,0,0,0,1);function kM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,x,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(HM.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(f0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zM(i,e,t,n){let s={},r={};function a(x,y){let _=y.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,y){let _=s[x.id];_===void 0&&(p(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(x,E);let M=e.render.frame;r[x.id]!==M&&(l(x),r[x.id]=M)}function c(x){let y=i.createBuffer(),_=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],_=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,v=_.length;M<v;M++){let S=_[M];if(Array.isArray(S))for(let L=0,P=S.length;L<P;L++)u(S[L],M,L,E);else u(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,_,E){if(h(x,y,_,E)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let P=v[L],O=b(P,!0);f(P,x.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function f(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function h(x,y,_,E){let M=x.value,v=y+"_"+_;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let S=E[v],L=!1;for(let P=0;P<M.length;P++)d(M[P],S,P)===!0&&(L=!0);return L}return d(M,E,v)}function d(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{let E=y[_];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){let y=x.uniforms,_=0,E=16;for(let v=0,S=y.length;v<S;v++){let L=Array.isArray(y[v])?y[v]:[y[v]];for(let P=0,O=L.length;P<O;P++){let X=L[P],oe=Array.isArray(X.value)?X.value:[X.value],R=Array.isArray(y[v])||Array.isArray(X.value),j=_;for(let Z=0,xe=oe.length;Z<xe;Z++){let Y=oe[Z],ae=b(Y,R),q=_%E,Ae=q%ae.boundary,N=q+Ae;_+=Ae,N!==0&&E-N<ae.storage&&(_+=E-N),Z===0&&(j=_),_+=ae.storage}let V=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new V((_-j)/Float32Array.BYTES_PER_ELEMENT),X.__offset=j}}let M=_%E;return M>0&&(_+=E-M),x.__size=_,x.__cache={},this}function b(x,y){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){let y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function VM(){return Xi===null&&(Xi=new va(GM,16,16,Ys,gn),Xi.name="DFG_LUT",Xi.minFilter=fn,Xi.magFilter=fn,Xi.wrapS=mi,Xi.wrapT=mi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var su=class{constructor(e={}){let{canvas:t=Sg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=$n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=d,m=new Set([Mh,yh,_h]),g=new Set([$n,Li,Da,Cr,bh,xh]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,M=null,v=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,X=null,oe=null,R=null,j=null;this._outputColorSpace=Xt;let V=0,Z=0,xe=null,Y=-1,ae=null,q=new kt,Ae=new kt,N=null,D=new Ye(0),B=0,H=t.width,z=t.height,W=1,U=null,k=null,J=new kt(0,0,H,z),Q=new kt(0,0,H,z),ce=!1,ee=new zs,be=new Xl,Te=!1,fe=!1,he=new ot,Oe=new C,te=new kt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ve(){return xe===null?W:1}let I=n;function we(w,G){return t.getContext(w,G)}let Ne,Ie,ie,Be,Fe,Ce,A,T,K,ye,de,Me,Pe,ue,me,He,F,ge,$,Se,_e,Re,Ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Le,!1),I===null){let G="webgl2";if(I=we(G,w),I===null)throw we(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(w){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ct("WebGLRenderer: "+w.message),w}function it(){Ne=new ey(I),Ne.init(),_e=new UM(I,Ne),Ie=new V1(I,Ne,e,_e),ie=new NM(I,Ne),Ie.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),oe=I.createFramebuffer(),R=I.createFramebuffer(),j=I.createFramebuffer(),Be=new iy(I),Fe=new _M,Ce=new FM(I,Ne,ie,Fe,Ie,_e,Be),A=new Q1(P),T=new rv(I),Re=new z1(I,T),K=new ty(I,T,Be,Re),ye=new ry(I,K,T,Re,Be),ge=new sy(I,Ie,Ce),me=new W1(Fe),de=new vM(P,A,Ne,Ie,Re,me),Me=new kM(P,Fe),Pe=new MM,ue=new RM(Ne),F=new k1(P,A,ie,ye,p,c),He=new DM(P,ye,Ie),Ge=new zM(I,Be,Ie,ie),$=new G1(I,Ne,Be),Se=new ny(I,Ne,Be),Be.programs=de.programs,P.capabilities=Ie,P.extensions=Ne,P.properties=Fe,P.renderLists=Pe,P.shadowMap=He,P.state=ie,P.info=Be}b!==$n&&(L=new oy(b,t.width,t.height,o,s,r));let De=new Sd(P,I);this.xr=De,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(H,z,!1))},this.getSize=function(w){return w.set(H,z)},this.setSize=function(w,G,pe=!0){if(De.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,z=G,t.width=Math.floor(w*W),t.height=Math.floor(G*W),pe===!0&&(t.style.width=w+"px",t.style.height=G+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(H*W,z*W).floor()},this.setDrawingBufferSize=function(w,G,pe){H=w,z=G,W=pe,t.width=Math.floor(w*pe),t.height=Math.floor(G*pe),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(b===$n){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(q)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,G,pe,re){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,G,pe,re),ie.viewport(q.copy(J).multiplyScalar(ve()).round())},this.getScissor=function(w){return w.copy(Q)},this.setScissor=function(w,G,pe,re){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,G,pe,re),ie.scissor(Ae.copy(Q).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){ie.setScissorTest(ce=w)},this.setOpaqueSort=function(w){U=w},this.setTransparentSort=function(w){k=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,pe=!0){let re=0;if(w){let le=!1;if(xe!==null){let ze=xe.texture.format;le=m.has(ze)}if(le){let ze=xe.texture.type,$e=g.has(ze),ke=F.getClearColor(),Xe=F.getClearAlpha(),nt=ke.r,mt=ke.g,wt=ke.b;$e?(x[0]=nt,x[1]=mt,x[2]=wt,x[3]=Xe,I.clearBufferuiv(I.COLOR,0,x)):(y[0]=nt,y[1]=mt,y[2]=wt,y[3]=Xe,I.clearBufferiv(I.COLOR,0,y))}else re|=I.COLOR_BUFFER_BIT}G&&(re|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(re|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&I.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),X=w},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),F.dispose(),Pe.dispose(),ue.dispose(),Ce.dispose(),Fe.dispose(),A.dispose(),ye.dispose(),K.dispose(),Re.dispose(),Ge.dispose(),de.dispose(),De.dispose(),De.removeEventListener("sessionstart",Gr),De.removeEventListener("sessionend",el),ir.stop()};function st(w){w.preventDefault(),No("WebGLRenderer: Context Lost."),O=!0}function je(){No("WebGLRenderer: Context Restored."),O=!1;let w=Be.autoReset,G=He.enabled,pe=He.autoUpdate,re=He.needsUpdate,le=He.type;it(),Be.autoReset=w,He.enabled=G,He.autoUpdate=pe,He.needsUpdate=re,He.type=le}function Le(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){let G=w.target;G.removeEventListener("dispose",Ze),bt(G)}function bt(w){Ht(w),Fe.remove(w)}function Ht(w){let G=Fe.get(w).programs;G!==void 0&&(G.forEach(function(pe){de.releaseProgram(pe)}),w.isShaderMaterial&&de.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,pe,re,le,ze){G===null&&(G=ne);let $e=le.isMesh&&le.matrixWorld.determinantAffine()<0,ke=Mb(w,G,pe,re,le);ie.setMaterial(re,$e);let Xe=pe.index,nt=1;if(re.wireframe===!0){if(Xe=K.getWireframeAttribute(pe),Xe===void 0)return;nt=2}let mt=pe.drawRange,wt=pe.attributes.position,Qe=mt.start*nt,At=(mt.start+mt.count)*nt;ze!==null&&(Qe=Math.max(Qe,ze.start*nt),At=Math.min(At,(ze.start+ze.count)*nt)),Xe!==null?(Qe=Math.max(Qe,0),At=Math.min(At,Xe.count)):wt!=null&&(Qe=Math.max(Qe,0),At=Math.min(At,wt.count));let an=At-Qe;if(an<0||an===1/0)return;Re.setup(le,re,ke,pe,Xe);let Wt,Gt=$;if(Xe!==null&&(Wt=T.get(Xe),Gt=Se,Gt.setIndex(Wt)),le.isMesh)re.wireframe===!0?(ie.setLineWidth(re.wireframeLinewidth*ve()),Gt.setMode(I.LINES)):Gt.setMode(I.TRIANGLES);else if(le.isLine){let Ln=re.linewidth;Ln===void 0&&(Ln=1),ie.setLineWidth(Ln*ve()),le.isLineSegments?Gt.setMode(I.LINES):le.isLineLoop?Gt.setMode(I.LINE_LOOP):Gt.setMode(I.LINE_STRIP)}else le.isPoints?Gt.setMode(I.POINTS):le.isSprite&&Gt.setMode(I.TRIANGLES);if(le.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Gt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Ln=le._multiDrawStarts,et=le._multiDrawCounts,Gn=le._multiDrawCount,Ft=Xe?T.get(Xe).bytesPerElement:1,sr=Fe.get(re).currentProgram.getUniforms();for(let Dn=0;Dn<Gn;Dn++)sr.setValue(I,"_gl_DrawID",Dn),Gt.render(Ln[Dn]/Ft,et[Dn])}else if(le.isInstancedMesh)Gt.renderInstances(Qe,an,le.count);else if(pe.isInstancedBufferGeometry){let Ln=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,et=Math.min(pe.instanceCount,Ln);Gt.renderInstances(Qe,an,et)}else Gt.render(Qe,an)};function di(w,G,pe,re){X!==null&&w.isNodeMaterial&&X.setObject(re,w),Te===!0&&me.setState(w,pe,!1),w.transparent===!0&&w.side===Jt&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,po(w,G,re),w.side=oi,w.needsUpdate=!0,po(w,G,re),w.side=Jt):po(w,G,re)}this.compile=function(w,G,pe=null){pe===null&&(pe=w),X!==null&&X.renderStart(w,G,pe),M=ue.get(pe),M.init(G),S.push(M),pe.traverseVisible(function(le){le.isLight&&le.layers.test(G.layers)&&(M.pushLight(le),le.castShadow&&M.pushShadow(le))}),w!==pe&&w.traverseVisible(function(le){le.isLight&&le.layers.test(G.layers)&&(M.pushLight(le),le.castShadow&&M.pushShadow(le))}),M.setupLights(),X!==null&&X.updateLights(M.state.lightsArray),fe=this.localClippingEnabled,Te=me.init(this.clippingPlanes,fe),Te===!0&&me.setGlobalState(this.clippingPlanes,G),X!==null&&He.render(M.state.shadowsArray,pe,G);let re=new Set;return w.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let ze=le.material;if(ze)if(Array.isArray(ze))for(let $e=0;$e<ze.length;$e++){let ke=ze[$e];di(ke,pe,G,le),re.add(ke)}else di(ze,pe,G,le),re.add(ze)}),M=S.pop(),X!==null&&X.renderEnd(),re},this.compileAsync=function(w,G,pe=null){let re=this.compile(w,G,pe);return new Promise(le=>{function ze(){if(re.forEach(function($e){let Xe=Fe.get($e).currentProgram;(Xe===void 0||Xe.isReady())&&re.delete($e)}),re.size===0){le(w);return}setTimeout(ze,10)}Ne.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let $i=null;function fo(w){$i&&$i(w)}function Gr(){ir.stop()}function el(){ir.start()}let ir=new n0;ir.setAnimationLoop(fo),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(w){$i=w,De.setAnimationLoop(w),w===null?ir.stop():ir.start()},De.addEventListener("sessionstart",Gr),De.addEventListener("sessionend",el),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(w,G);let pe=De.enabled===!0&&De.isPresenting===!0,re=L!==null&&(xe===null||pe)&&L.begin(P,xe);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(G),G=De.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,G,xe),M=ue.get(w,S.length),M.init(G),M.state.textureUnits=Ce.getTextureUnits(),S.push(M),he.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?be.setFromArrayCamera(G):ee.setFromProjectionMatrix(he,gi,G.reversedDepth),fe=this.localClippingEnabled,Te=me.init(this.clippingPlanes,fe),E=Pe.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let $e=P.xr.getDepthSensingMesh();$e!==null&&Ju($e,G,-1/0,P.sortObjects)}Ju(w,G,0,P.sortObjects),E.finish(),X!==null&&X.updateLights(M.state.lightsArray),P.sortObjects===!0&&E.sort(U,k),se=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,se&&F.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Te===!0&&me.beginShadows();let le=M.state.shadowsArray;if(He.render(le,w,G),Te===!0&&me.endShadows(),(re&&L.hasRenderPass())===!1){let $e=E.opaque,ke=E.transmissive;if(M.setupLights(),G.isArrayCamera){let Xe=G.cameras;if(ke.length>0)for(let nt=0,mt=Xe.length;nt<mt;nt++){let wt=Xe[nt];Op($e,ke,w,wt)}se&&F.render(w);for(let nt=0,mt=Xe.length;nt<mt;nt++){let wt=Xe[nt];Up(E,w,wt,wt.viewport)}}else ke.length>0&&Op($e,ke,w,G),se&&F.render(w),Up(E,w,G)}xe!==null&&Z===0&&(Ce.updateMultisampleRenderTarget(xe),Ce.updateRenderTargetMipmap(xe)),re&&L.end(P),w.isScene===!0&&w.onAfterRender(P,w,G),Re.resetDefaultState(),Y=-1,ae=null,S.pop(),S.length>0?(M=S[S.length-1],Ce.setTextureUnits(M.state.textureUnits),Te===!0&&me.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,X!==null&&X.renderEnd()};function Ju(w,G,pe,re){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)pe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let $e=G.isArrayCamera?be:ee;if(!w.frustumCulled||w.intersectsFrustum($e)){re&&te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(he);let ke=ye.update(w),Xe=w.material;Xe.visible&&E.push(w,ke,Xe,pe,te.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let $e=G.isArrayCamera?be:ee;if(!w.frustumCulled||w.intersectsFrustum($e)){let ke=ye.update(w),Xe=w.material;if(re&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),te.copy(w.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),te.copy(ke.boundingSphere.center)),te.applyMatrix4(w.matrixWorld).applyMatrix4(he)),Array.isArray(Xe)){let nt=ke.groups;for(let mt=0,wt=nt.length;mt<wt;mt++){let Qe=nt[mt],At=Xe[Qe.materialIndex];At&&At.visible&&E.push(w,ke,At,pe,te.z,Qe,G)}}else Xe.visible&&E.push(w,ke,Xe,pe,te.z,null,G)}}}let ze=w.children;for(let $e=0,ke=ze.length;$e<ke;$e++)Ju(ze[$e],G,pe,re)}function Up(w,G,pe,re){let{opaque:le,transmissive:ze,transparent:$e}=w;M.setupLightsView(pe),Te===!0&&me.setGlobalState(P.clippingPlanes,pe),re&&ie.viewport(q.copy(re)),le.length>0&&tl(le,G,pe),ze.length>0&&tl(ze,G,pe),$e.length>0&&tl($e,G,pe),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Op(w,G,pe,re){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[re.id]===void 0){let Qe=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[re.id]=new sn(1,1,{generateMipmaps:!0,type:Qe?gn:$n,minFilter:xi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let ze=M.state.transmissionRenderTarget[re.id],$e=re.viewport||q;ze.setSize($e.z*P.transmissionResolutionScale,$e.w*P.transmissionResolutionScale);let ke=P.getRenderTarget(),Xe=P.getActiveCubeFace(),nt=P.getActiveMipmapLevel();P.setRenderTarget(ze),P.getClearColor(D),B=P.getClearAlpha(),B<1&&P.setClearColor(16777215,.5),P.clear(),se&&F.render(pe);let mt=P.toneMapping;P.toneMapping=Wi;let wt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),M.setupLightsView(re),Te===!0&&me.setGlobalState(P.clippingPlanes,re),tl(w,pe,re),Ce.updateMultisampleRenderTarget(ze),Ce.updateRenderTargetMipmap(ze),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let At=0,an=G.length;At<an;At++){let Wt=G[At],{object:Gt,geometry:Ln,material:et,group:Gn}=Wt;if(et.side===Jt&&Gt.layers.test(re.layers)){let Ft=et.side;et.side=cn,et.needsUpdate=!0,Bp(Gt,pe,re,Ln,et,Gn),et.side=Ft,et.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ce.updateMultisampleRenderTarget(ze),Ce.updateRenderTargetMipmap(ze))}P.setRenderTarget(ke,Xe,nt),P.setClearColor(D,B),wt!==void 0&&(re.viewport=wt),P.toneMapping=mt}function tl(w,G,pe){let re=G.isScene===!0?G.overrideMaterial:null;for(let le=0,ze=w.length;le<ze;le++){let $e=w[le],{object:ke,geometry:Xe,group:nt}=$e,mt=$e.material;mt.allowOverride===!0&&re!==null&&(mt=re),ke.layers.test(pe.layers)&&Bp(ke,G,pe,Xe,mt,nt)}}function Bp(w,G,pe,re,le,ze){X!==null&&le.isNodeMaterial&&X.setObject(w,le),w.onBeforeRender(P,G,pe,re,le,ze),w.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),le.onBeforeRender(P,G,pe,re,w,ze),le.transparent===!0&&le.side===Jt&&le.forceSinglePass===!1?(le.side=cn,le.needsUpdate=!0,P.renderBufferDirect(pe,G,re,le,w,ze),le.side=oi,le.needsUpdate=!0,P.renderBufferDirect(pe,G,re,le,w,ze),le.side=Jt):P.renderBufferDirect(pe,G,re,le,w,ze),w.onAfterRender(P,G,pe,re,le,ze)}function Hp(w){let G=0;for(let pe of w)pe.texture!==null&&G++;return G}function po(w,G,pe){G.isScene!==!0&&(G=ne);let re=Fe.get(w),le=M.state.lights,ze=M.state.shadowsArray,$e=le.state.version,ke=de.getParameters(w,le.state,ze,G,pe,M.state.lightProbeGridArray),Xe=de.getProgramCacheKey(ke),nt=re.programs;re.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,re.fog=G.fog;let mt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;re.envMap=A.get(w.envMap||re.environment,mt),re.envMapRotation=re.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,nt===void 0&&(w.addEventListener("dispose",Ze),nt=new Map,re.programs=nt,re.programVariants=new Map);let wt=nt.get(Xe);if(wt!==void 0){if(re.currentProgram===wt&&re.lightsStateVersion===$e)return zp(w,ke),wt}else ke.uniforms=de.getUniforms(w),X!==null&&w.isNodeMaterial&&X.build(w,pe,ke),w.onBeforeCompile(ke,P),wt=de.acquireProgram(ke,Xe),nt.set(Xe,wt),re.uniforms=ke.uniforms;let Qe=re.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Qe.clippingPlanes=me.uniform),zp(w,ke),re.needsLights=Eb(w),re.lightsStateVersion=$e,re.needsLights&&(Qe.ambientLightColor.value=le.state.ambient,Qe.lightProbe.value=le.state.probe,Qe.sunLights.value=le.state.sun,Qe.sunLightShadows.value=le.state.sunShadow,Qe.directionalLights.value=le.state.directional,Qe.directionalLightShadows.value=le.state.directionalShadow,Qe.spotLights.value=le.state.spot,Qe.spotLightShadows.value=le.state.spotShadow,Qe.rectAreaLights.value=le.state.rectArea,Qe.ltc_1.value=le.state.rectAreaLTC1,Qe.ltc_2.value=le.state.rectAreaLTC2,Qe.pointLights.value=le.state.point,Qe.pointLightShadows.value=le.state.pointShadow,Qe.hemisphereLights.value=le.state.hemi,Qe.sunShadowMatrix.value=le.state.sunShadowMatrix,Qe.sunShadowCascade.value=le.state.sunShadowCascade,Qe.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Qe.spotLightMatrix.value=le.state.spotLightMatrix,Qe.spotLightMap.value=le.state.spotLightMap,Qe.pointShadowMatrix.value=le.state.pointShadowMatrix),re.numLightProbeGrids=Hp(M.state.lightProbeGridArray),re.currentProgram=wt,re.uniformsList=null,wt}function yb(w,G,pe,re,le){let ze=Fe.get(w),$e=ze.currentProgram.id+","+re+","+le,ke=ze.programVariants.get($e);return ke===void 0?(ke=po(w,G,pe),ze.programVariants.set($e,ke)):(ze.currentProgram=ke,ze.uniformsList=null,ze.outputColorSpace=re,ze.toneMapping=le),ke}function kp(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=Fa.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function zp(w,G){let pe=Fe.get(w);pe.outputColorSpace=G.outputColorSpace,pe.batching=G.batching,pe.batchingColor=G.batchingColor,pe.instancing=G.instancing,pe.instancingColor=G.instancingColor,pe.instancingMorph=G.instancingMorph,pe.skinning=G.skinning,pe.morphTargets=G.morphTargets,pe.morphNormals=G.morphNormals,pe.morphColors=G.morphColors,pe.morphTargetsCount=G.morphTargetsCount,pe.numClippingPlanes=G.numClippingPlanes,pe.numIntersection=G.numClipIntersection,pe.vertexAlphas=G.vertexAlphas,pe.vertexTangents=G.vertexTangents,pe.toneMapping=G.toneMapping}function Mb(w,G,pe,re,le){G.isScene!==!0&&(G=ne),Ce.resetTextureUnits();let ze=G.fog,$e=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?G.environment:null,ke=xe===null?P.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:xt.workingColorSpace,Xe=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,nt=A.get(re.envMap||$e,Xe),mt=re.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,wt=!!pe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Qe=!!pe.morphAttributes.position,At=!!pe.morphAttributes.normal,an=!!pe.morphAttributes.color,Wt=Wi;re.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Wt=P.toneMapping);let Gt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Ln=Gt!==void 0?Gt.length:0,et=Fe.get(re),Gn=M.state.lights;if(Te===!0&&(fe===!0||w!==ae)){let Yt=w===ae&&re.id===Y;me.setState(re,w,Yt)}let Ft=!1,sr=!1;re.version===et.__version?et.needsLights&&et.lightsStateVersion!==Gn.state.version||le.isBatchedMesh&&et.batching===!1||!le.isBatchedMesh&&et.batching===!0||le.isBatchedMesh&&et.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&et.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&et.instancing===!1||!le.isInstancedMesh&&et.instancing===!0||le.isSkinnedMesh&&et.skinning===!1||!le.isSkinnedMesh&&et.skinning===!0||le.isInstancedMesh&&et.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&et.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&et.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&et.instancingMorph===!1&&le.morphTexture!==null||et.envMap!==nt||re.fog===!0&&et.fog!==ze||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==me.numPlanes||et.numIntersection!==me.numIntersection)||et.vertexAlphas!==mt||et.vertexTangents!==wt||et.morphTargets!==Qe||et.morphNormals!==At||et.morphColors!==an||et.morphTargetsCount!==Ln||et.numLightProbeGrids!==Hp(M.state.lightProbeGridArray)?Ft=!0:(et.outputColorSpace!==ke||et.toneMapping!==Wt)&&(sr=!0):(Ft=!0,et.__version=re.version);let Dn=et.currentProgram;(Ft===!0||sr===!0)&&(Dn=sr===!0?yb(re,G,le,ke,Wt):po(re,G,le),X&&re.isNodeMaterial&&X.onUpdateProgram(re,Dn,et));let nl=!1,Ls=!1,rr=!1,It=Dn.getUniforms(),Rn=et.uniforms;if(ie.useProgram(Dn.program)&&(nl=!0,Ls=!0,rr=!0),re.id!==Y&&(Y=re.id,Ls=!0),nl||ae!==w){ie.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),It.setValue(I,"projectionMatrix",w.projectionMatrix),It.setValue(I,"viewMatrix",w.matrixWorldInverse);let En=It.map.cameraPosition;En!==void 0&&En.setValue(I,Oe.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&It.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&It.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),ae!==w&&(ae=w,Ls=!0,rr=!0)}if(et.needsLights&&(Gn.state.sunShadowMap.length>0&&It.setValue(I,"sunShadowMap",Gn.state.sunShadowMap,Ce),Gn.state.directionalShadowMap.length>0&&It.setValue(I,"directionalShadowMap",Gn.state.directionalShadowMap,Ce),Gn.state.spotShadowMap.length>0&&It.setValue(I,"spotShadowMap",Gn.state.spotShadowMap,Ce),Gn.state.pointShadowMap.length>0&&It.setValue(I,"pointShadowMap",Gn.state.pointShadowMap,Ce)),le.isSkinnedMesh){It.setOptional(I,le,"bindMatrix"),It.setOptional(I,le,"bindMatrixInverse");let Yt=le.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),It.setValue(I,"boneTexture",Yt.boneTexture,Ce))}le.isBatchedMesh&&(It.setOptional(I,le,"batchingTexture"),It.setValue(I,"batchingTexture",le._matricesTexture,Ce),It.setOptional(I,le,"batchingIdTexture"),It.setValue(I,"batchingIdTexture",le._indirectTexture,Ce),It.setOptional(I,le,"batchingColorTexture"),le._colorsTexture!==null&&It.setValue(I,"batchingColorTexture",le._colorsTexture,Ce));let Ti=pe.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&ge.update(le,pe,Dn),(Ls||et.receiveShadow!==le.receiveShadow)&&(et.receiveShadow=le.receiveShadow,It.setValue(I,"receiveShadow",le.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&G.environment!==null&&(Rn.envMapIntensity.value=G.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=VM()),Ls){if(It.setValue(I,"toneMappingExposure",P.toneMappingExposure),et.needsLights&&Sb(Rn,rr),ze&&re.fog===!0&&Me.refreshFogUniforms(Rn,ze),Me.refreshMaterialUniforms(Rn,re,W,z,M.state.transmissionRenderTarget[w.id]),et.needsLights&&et.numLightProbeGrids>0){let Yt=_,En=0;for(let Qi of M.state.lightProbeGridArray)Qi.texture!==null&&(Yt.textures[En]=Qi.texture,Yt.min[En]=Qi.boundingBox.min,Yt.max[En]=Qi.boundingBox.max,Yt.resolution[En]=Qi.resolution,En++);for(let Qi in Yt)Yt[Qi].length=En;Rn.probesSH.value=Yt.textures,Rn.probesMin.value=Yt.min,Rn.probesMax.value=Yt.max,Rn.probesResolution.value=Yt.resolution}Fa.upload(I,kp(et),Rn,Ce)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Fa.upload(I,kp(et),Rn,Ce),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&It.setValue(I,"center",le.center),It.setValue(I,"modelViewMatrix",le.modelViewMatrix),It.setValue(I,"normalMatrix",le.normalMatrix),It.setValue(I,"modelMatrix",le.matrixWorld),re.uniformsGroups!==void 0){let Yt=re.uniformsGroups;for(let En=0,Qi=Yt.length;En<Qi;En++){let Vp=Yt[En];Ge.update(Vp,Dn),Ge.bind(Vp,Dn)}}return Dn}function Sb(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function Eb(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return xe},this.setRenderTargetTextures=function(w,G,pe){let re=Fe.get(w);re.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=G,Fe.get(w.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:pe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let pe=Fe.get(w);pe.__webglFramebuffer=G,pe.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,pe=0){xe=w,V=G,Z=pe;let re=null,le=!1,ze=!1;if(w){let ke=Fe.get(w);if(ke.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(I.FRAMEBUFFER,ke.__webglFramebuffer),q.copy(w.viewport),Ae.copy(w.scissor),N=w.scissorTest,ie.viewport(q),ie.scissor(Ae),ie.setScissorTest(N),Y=-1;return}else if(ke.__webglFramebuffer===void 0)Ce.setupRenderTarget(w);else if(ke.__hasExternalTextures)Ce.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let mt=w.depthTexture;if(ke.__boundDepthTexture!==mt){if(mt!==null&&Fe.has(mt)&&(w.width!==mt.image.width||w.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(w)}}let Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ze=!0);let nt=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(nt[G])?re=nt[G][pe]:re=nt[G],le=!0):w.samples>0&&Ce.useMultisampledRTT(w)===!1?re=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(nt)?re=nt[pe]:re=nt,q.copy(w.viewport),Ae.copy(w.scissor),N=w.scissorTest}else q.copy(J).multiplyScalar(W).floor(),Ae.copy(Q).multiplyScalar(W).floor(),N=ce;if(pe!==0&&(re=oe),ie.bindFramebuffer(I.FRAMEBUFFER,re)&&ie.drawBuffers(w,re),ie.viewport(q),ie.scissor(Ae),ie.setScissorTest(N),le){let ke=Fe.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,ke.__webglTexture,pe)}else if(ze){let ke=G;for(let Xe=0;Xe<w.textures.length;Xe++){let nt=Fe.get(w.textures[Xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xe,nt.__webglTexture,pe,ke)}}else if(w!==null&&pe!==0){let ke=Fe.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,pe)}Y=-1};function Gp(w){let G=Fe.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=Ie.textureFormatReadable(w.format),G.__typeReadable=Ie.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,pe,re,le,ze,$e,ke=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(Xe=Xe[$e],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){ie.bindFramebuffer(I.FRAMEBUFFER,Xe);try{let nt=w.textures[ke],mt=nt.format,wt=nt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ke);let Qe=Gp(nt);if(Qe.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-re&&pe>=0&&pe<=w.height-le&&I.readPixels(G,pe,re,le,_e.convert(mt),_e.convert(wt),ze)}finally{let nt=xe!==null?Fe.get(xe).__webglFramebuffer:null;ie.bindFramebuffer(I.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(w,G,pe,re,le,ze,$e,ke=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(Xe=Xe[$e],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(G>=0&&G<=w.width-re&&pe>=0&&pe<=w.height-le){ie.bindFramebuffer(I.FRAMEBUFFER,Xe);let nt=w.textures[ke],mt=nt.format,wt=nt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ke);let Qe=Gp(nt);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.bufferData(I.PIXEL_PACK_BUFFER,ze.byteLength,I.STREAM_READ),I.readPixels(G,pe,re,le,_e.convert(mt),_e.convert(wt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let an=xe!==null?Fe.get(xe).__webglFramebuffer:null;ie.bindFramebuffer(I.FRAMEBUFFER,an);let Wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tg(I,Wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ze),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(At),I.deleteSync(Wt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,pe=0){let re=Math.pow(2,-pe),le=Math.floor(w.image.width*re),ze=Math.floor(w.image.height*re),$e=G!==null?G.x:0,ke=G!==null?G.y:0;Ce.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,pe,0,0,$e,ke,le,ze),ie.unbindTexture()},this.copyTextureToTexture=function(w,G,pe=null,re=null,le=0,ze=0){let $e,ke,Xe,nt,mt,wt,Qe,At,an,Wt=w.isCompressedTexture?w.mipmaps[ze]:w.image;if(pe!==null)$e=pe.max.x-pe.min.x,ke=pe.max.y-pe.min.y,Xe=pe.isBox3?pe.max.z-pe.min.z:1,nt=pe.min.x,mt=pe.min.y,wt=pe.isBox3?pe.min.z:0;else{let It=Math.pow(2,-le);$e=Math.floor(Wt.width*It),ke=Math.floor(Wt.height*It),w.isDataArrayTexture?Xe=Wt.depth:w.isData3DTexture?Xe=Math.floor(Wt.depth*It):Xe=1,nt=0,mt=0,wt=0}re!==null?(Qe=re.x,At=re.y,an=re.z):(Qe=0,At=0,an=0);let Gt=_e.convert(G.format),Ln=_e.convert(G.type),et;G.isData3DTexture?(Ce.setTexture3D(G,0),et=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ce.setTexture2DArray(G,0),et=I.TEXTURE_2D_ARRAY):(Ce.setTexture2D(G,0),et=I.TEXTURE_2D),ie.activeTexture(I.TEXTURE0),ie.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),ie.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ie.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Gn=ie.getParameter(I.UNPACK_ROW_LENGTH),Ft=ie.getParameter(I.UNPACK_IMAGE_HEIGHT),sr=ie.getParameter(I.UNPACK_SKIP_PIXELS),Dn=ie.getParameter(I.UNPACK_SKIP_ROWS),nl=ie.getParameter(I.UNPACK_SKIP_IMAGES);ie.pixelStorei(I.UNPACK_ROW_LENGTH,Wt.width),ie.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wt.height),ie.pixelStorei(I.UNPACK_SKIP_PIXELS,nt),ie.pixelStorei(I.UNPACK_SKIP_ROWS,mt),ie.pixelStorei(I.UNPACK_SKIP_IMAGES,wt);let Ls=w.isDataArrayTexture||w.isData3DTexture,rr=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let It=Fe.get(w),Rn=Fe.get(G),Ti=Fe.get(It.__renderTarget),Yt=Fe.get(Rn.__renderTarget);ie.bindFramebuffer(I.READ_FRAMEBUFFER,Ti.__webglFramebuffer),ie.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let En=0;En<Xe;En++)Ls&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,le,wt+En),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.get(G).__webglTexture,ze,an+En)),I.blitFramebuffer(nt,mt,nt+$e,mt+ke,Qe,At,Qe+$e,At+ke,I.DEPTH_BUFFER_BIT,I.NEAREST);ie.bindFramebuffer(I.READ_FRAMEBUFFER,null),ie.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(le!==0||w.isRenderTargetTexture||Fe.has(w)){let It=Fe.get(w),Rn=Fe.get(G);ie.bindFramebuffer(I.READ_FRAMEBUFFER,R),ie.bindFramebuffer(I.DRAW_FRAMEBUFFER,j);for(let Ti=0;Ti<Xe;Ti++)Ls?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,It.__webglTexture,le,wt+Ti):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,It.__webglTexture,le),rr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rn.__webglTexture,ze,an+Ti):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rn.__webglTexture,ze),le!==0?I.blitFramebuffer(nt,mt,nt+$e,mt+ke,Qe,At,Qe+$e,At+ke,I.COLOR_BUFFER_BIT,I.NEAREST):rr?I.copyTexSubImage3D(et,ze,Qe,At,an+Ti,nt,mt,$e,ke):I.copyTexSubImage2D(et,ze,Qe,At,nt,mt,$e,ke);ie.bindFramebuffer(I.READ_FRAMEBUFFER,null),ie.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else rr?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(et,ze,Qe,At,an,$e,ke,Xe,Gt,Ln,Wt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(et,ze,Qe,At,an,$e,ke,Xe,Gt,Wt.data):I.texSubImage3D(et,ze,Qe,At,an,$e,ke,Xe,Gt,Ln,Wt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ze,Qe,At,$e,ke,Gt,Ln,Wt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ze,Qe,At,Wt.width,Wt.height,Gt,Wt.data):I.texSubImage2D(I.TEXTURE_2D,ze,Qe,At,$e,ke,Gt,Ln,Wt);ie.pixelStorei(I.UNPACK_ROW_LENGTH,Gn),ie.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ft),ie.pixelStorei(I.UNPACK_SKIP_PIXELS,sr),ie.pixelStorei(I.UNPACK_SKIP_ROWS,Dn),ie.pixelStorei(I.UNPACK_SKIP_IMAGES,nl),ze===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&I.generateMipmap(et),ie.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&Ce.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ce.setTextureCube(w,0):w.isData3DTexture?Ce.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ce.setTexture2DArray(w,0):Ce.setTexture2D(w,0),ie.unbindTexture()},this.resetState=function(){V=0,Z=0,xe=null,ie.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var ou=class extends gr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new qe;e.deleteAttribute("uv");let t=new tt({side:cn}),n=new tt,s=new xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ue(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new pn(e,n,6),o=new Vt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Ue(e,Ba(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ue(e,Ba(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Ue(e,Ba(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ue(e,Ba(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Ue(e,Ba(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Ue(e,Ba(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ba(i){return new nc({color:0,emissive:16777215,emissiveIntensity:i})}var Ic=new C;function _i(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ic.copy(e),Ic[n]=0,Ic.normalize();let l=.5*a/(a+o),u=1-Ic.angleTo(i)/c;return Math.sign(Ic[t])===1?u*l:o/(a+o)+l+l*(1-u)}var li=class i extends qe{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new C,l=new C,u=new C(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,b=new C,m=.5/a;for(let g=0,x=0;g<f.length;g+=3,x+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=u.x*Math.sign(c.x)+l.x*r,f[g+1]=u.y*Math.sign(c.y)+l.y*r,f[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:b.set(1,0,0),d[x+0]=_i(b,l,"z","y",r,n),d[x+1]=1-_i(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),d[x+0]=1-_i(b,l,"z","y",r,n),d[x+1]=1-_i(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),d[x+0]=1-_i(b,l,"x","z",r,e),d[x+1]=_i(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),d[x+0]=1-_i(b,l,"x","z",r,e),d[x+1]=1-_i(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),d[x+0]=1-_i(b,l,"x","y",r,e),d[x+1]=1-_i(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),d[x+0]=_i(b,l,"x","y",r,e),d[x+1]=1-_i(b,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qM=new vs(-1,1,1,-1,0,1),Ed=class extends gt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},XM=new Ed,Ks=class{constructor(e){this._mesh=new Ue(XM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Js=class extends hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Es.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ks(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lc=class extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},cu=class extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Js(Ha),this.copyPass.material.blending=ys,this.timer=new lc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Lc!==void 0&&(a instanceof Lc?n=!0:a instanceof cu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var hu=class extends hi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ye}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var d0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ka=class i extends hi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,a,{type:gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new sn(r,a,{type:gn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new sn(r,a,{type:gn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=d0;this.highPassUniforms=Es.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Es.clone(Ha.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader,premultipliedAlpha:!0,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ye,this._oldClearAlpha=1,this._basic=new en,this._fsQuad=new Ks(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ka.BlurDirectionX=new Ee(1,0);ka.BlurDirectionY=new Ee(0,1);var Dc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var uu=class extends hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Es.clone(Dc.uniforms),this.material=new wa({name:Dc.name,uniforms:this.uniforms,vertexShader:Dc.vertexShader,fragmentShader:Dc.fragmentShader}),this._fsQuad=new Ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Td(i,e){if(e===Qf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Na||e===Tc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Na)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function p0(i){let e=new Map,t=new Map,n=i.clone();return m0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function m0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)m0(i.children[n],e.children[n],t)}var fu=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new du(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new du(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=_s.extractUrlBase(e);a=_s.resolveURL(l,this.path)}else a=_s.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Aa(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_0){try{a[Mt.KHR_BINARY_GLTF]=new jd(e)}catch(f){s&&s(f);return}r=JSON.parse(a[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ep(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Mt.KHR_MATERIALS_UNLIT:a[f]=new Pd;break;case Mt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Yd(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:a[f]=new Kd;break;case Mt.KHR_MESH_QUANTIZATION:a[f]=new Jd;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cd=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ye(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Wn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xs(u),l.distance=f;break;case"spot":l=new oc(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Pd=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Wn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ld=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(r,r)}return Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Fd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(r[0],r[1],r[2],Wn),Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},kd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(r[0],r[1],r[2],Wn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Wd=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},qd=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},du=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},Xd=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==yi.TRIANGLES&&l.mode!==yi.TRIANGLE_STRIP&&l.mode!==yi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let p of f){let b=new ot,m=new C,g=new Ot,x=new C(1,1,1),y=new pn(p.geometry,p.material,h);for(let E=0;E<h;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,E),c.SCALE&&x.fromBufferAttribute(c.SCALE,E),y.setMatrixAt(E,b.compose(m,g,x));let _=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];y.instanceColor=new hs(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(_===null){let v=y.geometry;_=new gt,_.name=v.name;for(let S in v.attributes)_.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)_.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)_.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let M=c[E];_.setAttribute(E,new hs(M.array,M.itemSize,M.normalized))}Vt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},_0="glTF",Nc=12,g0={JSON:1313821514,BIN:5130562},jd=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Nc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Nc,r=new DataView(e,Nc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===g0.JSON){let l=new Uint8Array(e,Nc+a,o);this.content=n.decode(l)}else if(c===g0.BIN){let l=Nc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=$d[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=$d[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=za[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let b=d.attributes[p],m=c[p];m!==void 0&&(b.normalized=m)}f(d)},o,l,Wn,h)})})}},Kd=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Jd=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},pu=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*l,b=p-l,m=-2*d+3*h,g=d-h,x=1-m,y=g-h+f;for(let _=0;_!==o;_++){let E=a[b+_+o],M=a[b+_+c]*u,v=a[p+_+o],S=a[p+_]*u;r[_]=x*E+y*M+m*v+g*S}return r}},YM=new Ot,Zd=class extends pu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return YM.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},za={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},b0={9728:nn,9729:fn,9984:mh,9985:La,9986:Rr,9987:xi},x0={33071:mi,33648:ua,10497:Ci},wd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},KM={CUBICSPLINE:void 0,LINEAR:pr,STEP:dr},Ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function JM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),i.DefaultMaterial}function Ir(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function $M(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function QM(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rd(t.attributes):e=i.indices+":"+Rd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Rd(i.targets[n]);return e}function Rd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Qd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tS=new ot,ep=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Mr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new cc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Aa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ir(r,o,s),Yi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=wd[s.type],o=za[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ct(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=wd[s.type],l=za[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(d&&d!==f){let g=Math.floor(h/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,y=t.cache.get(x);y||(b=new l(o,g*d,s.count*d/u),y=new br(b,d/u),t.cache.add(x,y)),m=new Hs(y,c,h%d/u,p)}else o===null?b=new l(s.count*c):b=new l(o,h,s.count*c),m=new Ct(b,c,p);if(s.sparse!==void 0){let g=wd.SCALAR,x=za[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,E=new x(a[1],y,s.sparse.count*g),M=new l(a[2],_,s.sparse.count*c);o!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,S=E.length;v<S;v++){let L=E[v];if(m.setX(L,M[v*c]),c>=2&&m.setY(L,M[v*c+1]),c>=3&&m.setZ(L,M[v*c+2]),c>=4&&m.setW(L,M[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=b0[h.magFilter]||fn,u.minFilter=b0[h.minFilter]||xi,u.wrapS=x0[h.wrapS]||Ci,u.wrapT=x0[h.wrapT]||Ci,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let g=new dn(m);g.needsUpdate=!0,d(g)}),t.load(_s.resolveURL(h,r.path),b,void 0,p)})})}let f=u.then(function(h){return l===!0&&o.revokeObjectURL(c),Yi(h,a),h.userData.mimeType=a.mimeType||eS(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ya,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new _a,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){let f=s[Mt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ye(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Wn),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Xt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Jt);let u=r.alphaMode||Ad.OPAQUE;if(u===Ad.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ad.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==en&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==en&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==en){let f=r.emissiveFactor;o.emissive=new Ye().setRGB(f[0],f[1],f[2],Wn)}return r.emissiveTexture!==void 0&&a!==en&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Yi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Ir(s,f,r),f})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return v0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=QM(l),f=s[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=v0(new gt,l,t),l.mode===yi.TRIANGLE_STRIP?h=h.then(d=>Td(d,Tc)):l.mode===yi.TRIANGLE_FAN&&(h=h.then(d=>Td(d,Na))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?JM(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let b=u[d],m=a[d],g,x=l[d];if(m.mode===yi.TRIANGLES||m.mode===yi.TRIANGLE_STRIP||m.mode===yi.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&_?new Ho(b,x):new Ue(b,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===yi.LINES)g=new zo(b,x);else if(m.mode===yi.LINE_STRIP)g=new xr(b,x);else if(m.mode===yi.LINE_LOOP)g=new Go(b,x);else if(m.mode===yi.POINTS)g=new Gs(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&$M(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Yi(g,r),m.extensions&&Ir(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Ir(s,f[0],r),f[0];let h=new vt;r.extensions&&Ir(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(qi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let h=new ot;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ko(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],b=d.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",x)),l.push(p),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],b=f[3],m=f[4],g=[];for(let y=0,_=h.length;y<_;y++){let E=h[y],M=d[y],v=p[y],S=b[y],L=m[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let P=n._createAnimationTracks(E,M,v,S,L);if(P)for(let O=0;O<P.length;O++)g.push(P[O])}let x=new bs(r,void 0,g);return Yi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,tS)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new C().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new xa:l.length>1?u=new vt:l.length===1?u=l[0]:u=new Vt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Yi(u,r),r.extensions&&Ir(n,u,r),r.matrix!==void 0){let f=new ot;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&Ir(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?r.add(p0(h)):r.add(h)}let l=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Un||h instanceof dn)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Zs[r.path]===Zs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Zs[r.path]){case Zs.weights:u=ps;break;case Zs.rotation:u=ms;break;case Zs.translation:case Zs.scale:u=qs;break;default:n.itemSize===1?u=ps:u=qs;break}let f=s.interpolation!==void 0?KM[s.interpolation]:pr,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let b=new u(c[d]+"."+Zs[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Qd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ms?Zd:pu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nS(i,e,t){let n=e.attributes,s=new qn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let u=Qd(za[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,c=new C;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let b=Qd(za[h.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function v0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=$d[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return xt.workingColorSpace!==Wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Yi(i,e),nS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ZM(i,e.targets,t):i})}var y0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var x=new Uint8Array(g.length),y=0;y<g.length;++y){var _=g.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}for(var E=0,y=0;y<g.length;++y)x[E++]=x[y]<60?n[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,E)}function c(g,x,y,_,E,M,v){var S=g.exports.sbrk,L=_+3&-4,P=S(L*E),O=S(M.length),X=new Uint8Array(g.exports.memory.buffer);X.set(M,O);var oe=x(P,_,E,O,M.length);if(oe==0&&v&&v(P,L,E),y.set(X.subarray(P,P+_*E)),S(P-S(0)),oe!=0)throw new Error("Malformed buffer data: "+oe)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function p(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y),E=f.length;E<g;++E)f[E]=d(_);for(var E=g;E<f.length;++E)f[E].object.postMessage({});f.length=g,URL.revokeObjectURL(_)}function b(g,x,y,_,E){for(var M=f[0],v=1;v<f.length;++v)f[v].pending<M.pending&&(M=f[v]);return new Promise(function(S,L){var P=new Uint8Array(y),O=++h;M.pending+=g,M.requests[O]={resolve:S,reject:L},M.object.postMessage({id:O,count:g,size:x,source:P,mode:_,filter:E},[P.buffer])})}function m(g){var x=g.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,x,y,_,E){c(r,r.exports.meshopt_decodeVertexBuffer,g,x,y,_,r.exports[l[E]])},decodeIndexBuffer:function(g,x,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,g,x,y,_)},decodeIndexSequence:function(g,x,y,_){c(r,r.exports.meshopt_decodeIndexSequence,g,x,y,_)},decodeGltfBuffer:function(g,x,y,_,E,M){c(r,r.exports[u[E]],g,x,y,_,r.exports[l[M]])},decodeGltfBufferAsync:function(g,x,y,_,E){return f.length>0?b(g,x,y,u[_],l[E]):a.then(function(){var M=new Uint8Array(g*x);return c(r,r.exports[u[_]],M,g,x,y,r.exports[l[E]]),M})}}})();var Ve=window.B3=window.B3||{};Ve.ok=!1;var Ei=1/42.5,zn=10,$a=.1,Pt=$a,j0=.042,pp=.007,Y0=j0+2*pp,Ut=zn/1e3,mp=297*Ei,Nr=210*Ei,Vc=.055,M0=63*Ei,gp=88*Ei,yu=.012,S0=18.5*Ei,ja=3.3*Ei,Fr=8.5*Ei,tr=["Reda","Lucas V.","Quentin","Nathan"],iS=i=>String(i).normalize("NFD").replace(/[^A-Za-z0-9]/g,"").toLowerCase(),Ru={relance:"O1",excuse:"O2",de8:"O3",coupbas:"O4",truque:"O5",platre:"O6",piston:"O7"},E0=["platre","piston"],Cu={M2:"MI28",Bexor:"MI35",Quad:"MI47"},K0={client:"T1",intello:"T2",coursier:"T3",pilier:"T4",crapule:"T5",trouillard:"T6",radin:"T7",cancre:"T8"},sS=[37,60,61,59],rS=["client","intello","coursier","pilier","crapule","trouillard","radin","cancre"],T0={60:9.5,61:50.5,62:40.6,63:40.3},Rt,Ke,lt,kn,$s,$t,Nt,Pp,Dt,Wu=1,In=null,Qa=null,Br=null,Cs=[],Mi={f:.5,band:.2,goalF:.5,goalBand:.2},eo,Hn,Mu,Ni,J0=null,tp=new Map,aS=new Mr,Wc=matchMedia("(pointer: coarse)").matches,zc=navigator.deviceMemory&&navigator.deviceMemory<4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<4,Qc=matchMedia("(prefers-reduced-motion: reduce)").matches,An=zc?0:Wc?1:2,Qs=location.search,yn={post:An>=1&&!/nopost/.test(Qs),ambient:An>=1&&!Qc,shadow:[1024,1536,2048][An],idleFps:An===0?30:60,msaa:An===2?4:2,dust:An===2},nr={value:0},fi={value:0},Z0={value:1},rn=(i,e,t)=>Math.max(e,Math.min(t,i)),ln=(i,e,t)=>i+(e-i)*t,kr=i=>1-Math.pow(1-i,3),oo=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,zr=i=>1+(1.9+1)*Math.pow(i-1,3)+1.9*Math.pow(i-1,2),Pu=(i,e,t)=>{let n=rn((t-i)/(e-i),0,1);return n*n*(3-2*n)},_n=null,Wa=0;function Zi(i,e){if(!_n)return 0;let t=Wa-1,n=Math.min(t,Math.max(0,i/1e3*t)),s=Math.min(t,Math.max(0,e/1e3*t)),r=Math.min(t-1,Math.floor(n)),a=Math.min(t-1,Math.floor(s)),o=n-r,c=s-a,l=_n[a*Wa+r],u=_n[a*Wa+r+1],f=_n[(a+1)*Wa+r],h=_n[(a+1)*Wa+r+1];return(l*(1-o)+u*o)*(1-c)+(f*(1-o)+h*o)*c}var Ui=(i,e)=>Zi(i/Ut+500,e/Ut+500),As=i=>Pt+Ui(i.x,i.z),tn=(i,e,t=0)=>new C((i-500)*Ut,t+Zi(i,e),(e-500)*Ut),ft=(i,e)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)};function bp(i){if(tp.has(i))return tp.get(i);let e=new Promise(t=>aS.load(i,n=>{n.colorSpace=Xt,n.anisotropy=Math.min(8,Wu),t(n)},void 0,()=>t(null)));return tp.set(i,e),e}function ro(i,{Kind:e=tt,wait:t="#e9dcbf",hide:n=!1,...s}={}){let r=new e({color:t,...s});return n&&(r.visible=!1),bp(i).then(a=>{a&&(r.map=a,r.color.set("#ffffff"),r.visible=!0,r.needsUpdate=!0,ht())}),r}var $0=i=>`img/cards/${i}.webp`,hn=()=>{try{let i=$t&&$t.fac?$t.fac():1;return isFinite(i)?i:1}catch{return 1}},Et=i=>new Ye(i);function Kn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new vr(n);return s.colorSpace=Xt,s.anisotropy=4,s}var w0=null,co=()=>w0||(w0=Kn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})),Qt=new Set,xp=!1,qa=0,Fc=[],oS=2,Iu=!1,Ga=0,vp=0,_p=0,A0=0,Kc=!0,R0=0,Ur=1,np=0,Lu=[],qc=0,mu=0,yp=0,Su=0;function ht(){!xp&&Rt&&!Iu&&(xp=!0,requestAnimationFrame(cS))}function cS(i){if(xp=!1,Iu){qa=0;return}let e=qa?i-qa:1e3/60,t=Math.min(.05,e/1e3);qa=i,e>3&&e<60&&(Lu.push(e),Lu.length>=90&&hS());let n=!1,s=Qt.size>0;for(let a of[...Qt])a(t)?n=!0:Qt.delete(a);if(Mp(t)&&(n=!0),mE(t),St.update(t)&&(n=!0),to.length&&(n=!0),!n&&qc){let a=qc;qc=0,fS(a)}if(np=n?0:(np+1)%Ur,!(i<_p&&(A0=(A0+1)%2)===1)&&(n||!yn.ambient||np===0)){let a=Ga?Math.min(.08,(i-Ga)/1e3):t;!n&&Ga&&i-Ga<200&&(yp+=i-Ga,Su++),vp+=yn.ambient?a:t,xb(vp),Rt.shadowMap.enabled&&(Rt.shadowMap.needsUpdate=Kc||s||n&&Qt.size>0||R0%4===0),Kc=!1,R0++,Q0(),Ga=i,n&&uS(t)}YS(),Eu&&lS(i,e),n||yn.ambient?ht():qa=0}var Eu=/fps/.test(Qs)?Object.assign(document.createElement("div"),{style:"position:fixed;left:6px;bottom:6px;z-index:99;font:700 12px/1.3 monospace;color:#fff;background:#000a;padding:4px 7px;border-radius:6px;pointer-events:none;white-space:pre"}):null,ip=0,Uc=0,gu=0;function lS(i,e){Eu.isConnected||document.body.appendChild(Eu),ip++,gu=Math.max(gu,e),Uc||(Uc=i),i-Uc>=1e3&&(Eu.textContent=`${Math.round(ip*1e3/(i-Uc))} img/s \xB7 pire ${Math.round(gu)} ms
pixels \xD7${Rt.getPixelRatio()} \xB7 repos 1/${Ur}`,ip=0,Uc=i,gu=0)}function hS(){let i=Lu.slice().sort((s,r)=>s-r),e=i[Math.floor(i.length*.2)];Lu=[];let t=Math.max(1,Math.round(1e3/yn.idleFps/e)),n=Su>30&&yp/Su>e*t*1.35;Ur=Math.min(3,n?Math.max(t+1,Ur):Math.max(t,Ur===t+1?Ur:t)),yp=0,Su=0}function Q0(){In?In.render():Rt.render(Ke,lt)}function uS(i){if(Fc.push(i),Fc.length<90)return;let e=Fc.reduce((t,n)=>t+n,0)/Fc.length;if(Fc=[],mu=e>1/42?mu+1:0,mu>=2){mu=0;let t=Rt.getPixelRatio();t>1.01?qc=Math.max(1,+(t-.2).toFixed(2)):Cs.length&&Cs[0].enabled&&Cs.forEach(n=>{n.enabled=!1})}}function fS(i){Rt.setPixelRatio(i),In&&In.setPixelRatio(i),Au()}function ti(i,e,t){return new Promise(n=>{if(i<=0){e(1),t&&t(),n(),ht();return}let s=0;Qt.add(r=>(s=Math.min(1,s+r/i),e(s),s>=1?(t&&t(),n(),!1):!0)),ht()})}var Yn=(i,e)=>setTimeout(e,i*1e3),ut={tx:0,tz:.4,dist:16,pol:.62,az:0},at={...ut},Oi=null,ei=0,Mn="overview",Ps=5.5,Xc=0;function lo(i){let e=qi.degToRad(lt.fov),t=2*Math.atan(Math.tan(e/2)*lt.aspect);return i/Math.sin(Math.min(e,t)/2)}function ho(){let i=Math.PI*2;return Math.round(ut.az/i)*i}function qu(){let i=lt.aspect<.9;Object.assign(at,{tx:0,tz:i?1.35:1.45,pol:i?.52:.6,az:ho(),dist:lo(i?6.6:7.05)})}function uo(i){let e=ju(i),t=lt.aspect<.9;Object.assign(at,{tx:e.x,tz:e.z+(t?.55:.35),pol:t?.62:.74,az:ho(),dist:lo(t?2.05:3.1)})}function er(i){hn()>0&&!Qc&&(Xc=Math.max(Xc,i),ht())}var Xu=0,Du=!1;function Mp(i){let e=1-Math.exp(-i*Ps),t=!1;for(let o of["tx","tz","dist","pol","az"]){let c=at[o]-ut[o];Math.abs(c)>(o==="dist"?.002:4e-4)?(ut[o]+=c*e,t=!0):ut[o]=at[o]}let n=Math.sin(ut.pol)*ut.dist,s=(_n?Ui(ut.tx,ut.tz)*.8:0)+Xu;lt.position.set(ut.tx+n*Math.sin(ut.az),s+Math.cos(ut.pol)*ut.dist,ut.tz+n*Math.cos(ut.az));let r=Pt+(_n?Ui(lt.position.x,lt.position.z):0)+.05+.08*rn(1.6-ut.dist,0,1);lt.position.y<r&&(lt.position.y=r),lt.lookAt(ut.tx,s,ut.tz);let a=ut.dist<1.6?.03:.1;if(lt.near!==a&&(lt.near=a,lt.updateProjectionMatrix()),Xc>5e-4){let o=Xc*ut.dist*.012;lt.position.x+=(Math.random()-.5)*o,lt.position.y+=(Math.random()-.5)*o,lt.position.z+=(Math.random()-.5)*o,Xc*=Math.exp(-i*9),t=!0}return t}var dS=1,pS=30,sp=i=>1.12+.16*rn((3.4-i)/2.2,0,1);function mS(){let i=new Map,e=null,t=null,n=!1,s=()=>2*ut.dist*Math.tan(qi.degToRad(lt.fov)/2)/kn.clientHeight,r=()=>{ei=performance.now()+9e3,Mn="free",Ps=7,Is(!0)},a=(b,m)=>{let g=s(),x=Math.cos(at.az),y=Math.sin(at.az),_=-b*g,E=-m*g/Math.max(.45,Math.cos(at.pol));at.tx=rn(at.tx+_*x+E*y,-9,9),at.tz=rn(at.tz-_*y+E*x,-9,10)},o=new uc,c=new Ee,l=new si(new C(0,1,0),0),u=new C,f=(b,m)=>{let g=kn.getBoundingClientRect();return c.set((b-g.left)/g.width*2-1,-((m-g.top)/g.height)*2+1),lt.updateMatrixWorld(),o.setFromCamera(c,lt),l.constant=-(Pt+(_n?Ui(ut.tx,ut.tz):0)),o.ray.intersectPlane(l,u)?u:null},h=(b,m,g)=>{let x=at.dist,y=rn(x*b,dS,pS),_=y/x;at.dist=y;let E=m!=null&&f(m,g);E&&Math.hypot(E.x-at.tx,E.z-at.tz)<12&&(at.tx=rn(at.tx+(E.x-at.tx)*(1-_),-9,9),at.tz=rn(at.tz+(E.z-at.tz)*(1-_),-9,10)),at.pol=Math.min(at.pol,sp(at.dist))},d=()=>{if(n)return;n=!0;try{if(localStorage.getItem("maury-cam-hint"))return;localStorage.setItem("maury-cam-hint","1")}catch{return}let b=document.createElement("div");b.className="camhint",b.innerHTML=Wc?"<b>Pince</b> pour zoomer \xB7 <b>tourne 2 doigts</b> pour pivoter \xB7 <b>glisse 2 doigts</b> vers le haut pour incliner \xB7 <b>double-tape</b> pour zoomer ici":"<b>Molette</b> pour zoomer \xB7 <b>clic droit</b> (ou Maj) + glisser pour tourner et incliner \xB7 <b>double-clic</b> pour zoomer ici",document.body.appendChild(b),setTimeout(()=>b.classList.add("out"),6500),setTimeout(()=>b.remove(),7300)};kn.addEventListener("pointerdown",b=>{kn.setPointerCapture(b.pointerId),i.set(b.pointerId,{x:b.clientX,y:b.clientY,b:b.button}),i.size===1?e={x:b.clientX,y:b.clientY,t:b.timeStamp,multi:!1,moved:0}:e&&(e.multi=!0),r(),d()}),kn.addEventListener("pointermove",b=>{if(!i.has(b.pointerId))return;let m=i.get(b.pointerId),g=b.clientX-m.x,x=b.clientY-m.y;if(e&&i.size===1&&(e.moved=Math.max(e.moved,Math.hypot(b.clientX-e.x,b.clientY-e.y))),i.size===1)m.b===2||b.shiftKey?(at.az-=g*.006,at.pol=rn(at.pol-x*.004,.18,sp(at.dist))):a(g,x);else if(i.size===2){let[y,_]=[...i.values()],E={d:Math.hypot(y.x-_.x,y.y-_.y),ang:Math.atan2(_.y-y.y,_.x-y.x),my:(y.y+_.y)/2};m.x=b.clientX,m.y=b.clientY;let[M,v]=[...i.values()],S={d:Math.hypot(M.x-v.x,M.y-v.y),ang:Math.atan2(v.y-M.y,v.x-M.x),mx:(M.x+v.x)/2,my:(M.y+v.y)/2};E.d>10&&S.d>10&&h(E.d/S.d,S.mx,S.my);let L=S.ang-E.ang;L>Math.PI&&(L-=2*Math.PI),L<-Math.PI&&(L+=2*Math.PI),at.az-=L,at.pol=rn(at.pol-(S.my-E.my)*.003,.18,sp(at.dist)),r(),ht();return}m.x=b.clientX,m.y=b.clientY,r(),ht()});let p=b=>{if(!i.has(b.pointerId)||(i.delete(b.pointerId),i.size||!e))return;let m=b.timeStamp,g=e;if(e=null,b.type!=="pointerup"||g.multi||g.moved>12||m-g.t>320){t=null;return}t&&m-t.t<340&&Math.hypot(b.clientX-t.x,b.clientY-t.y)<45?(t=null,h(.45,b.clientX,b.clientY),r(),ht()):t={x:b.clientX,y:b.clientY,t:m}};kn.addEventListener("pointerup",p),kn.addEventListener("pointercancel",p),kn.addEventListener("wheel",b=>{b.preventDefault(),h(Math.exp(rn(b.deltaY,-120,120)*.0016),b.clientX,b.clientY),r(),ht()},{passive:!1}),kn.addEventListener("contextmenu",b=>b.preventDefault()),Ve._gest={zoomAt:h,groundAt:f}}function Is(i){let e=document.getElementById("recenter");e&&(e.hidden=!i)}var gS=`
uniform float uTime; uniform float uNight; uniform float uCloud; varying vec3 vWP;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= .5; } return s; }`;function eb(i,e){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:nr,uNight:fi,uCloud:Z0}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+gS).replace("#include <map_fragment>",`#include <map_fragment>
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
  totalEmissiveRadiance += waterGlow * vec3(.55, .85, 1.) * (.4 + uNight * .5);`)},i.customProgramCacheKey=()=>e?"boardW":"boardT",i}function bS(){return Kn(1024,1024,i=>{i.fillStyle="#5a321b",i.fillRect(0,0,1024,1024);let e=(t=>()=>(t=t*16807%2147483647)/2147483647)(7);for(let t=0;t<4;t++){let n=t*256,s=.9+e()*.2;i.fillStyle=`rgba(${Math.round(110*s)},${Math.round(64*s)},${Math.round(34*s)},1)`,i.fillRect(0,n,1024,256);for(let r=0;r<140;r++){let a=n+e()*256,o=.05+e()*.12,c=1+e()*3,l=e()*6,u=2+e()*5;i.strokeStyle=e()<.5?`rgba(40,20,8,${o})`:`rgba(170,110,60,${o*.7})`,i.lineWidth=c,i.beginPath();for(let f=0;f<=1024;f+=32){let h=a+Math.sin(f/160+l)*u;f?i.lineTo(f,h):i.moveTo(f,h)}i.stroke()}i.fillStyle="rgba(20,10,4,.55)",i.fillRect(0,n,1024,3)}})}var Sp,Nu,Ip={};function tb(i){let e=i.attributes.position,t=new Float32Array(e.count*2);for(let n=0;n<e.count;n++)t[2*n]=e.getX(n)/zn+.5,t[2*n+1]=.5-e.getZ(n)/zn;i.setAttribute("uv",new Ct(t,2))}function xS(){Ke=new gr,Ke.background=new Ye("#140b07"),Ke.fog=new Uo("#140b07",24,56);let i=new Ua(Rt);Ke.environment=i.fromScene(new ou,.04).texture,i.dispose(),Ke.environmentIntensity=.45,eo=new rc("#fff1dc","#5a3a22",1),Ke.add(eo),Hn=new Xs("#ffe2bd",2.3),Hn.position.set(-5.5,12,7.5),Hn.target.position.set(0,0,0),Hn.castShadow=!0,Hn.shadow.mapSize.set(yn.shadow,yn.shadow),Object.assign(Hn.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:2,far:32}),Hn.shadow.bias=-5e-4,Hn.shadow.normalBias=.02,Hn.shadow.radius=4,Ke.add(Hn,Hn.target),Mu=new Xs("#9db4ff",.45),Mu.position.set(6,5,-9),Ke.add(Mu),Ni=new xs("#ff3b30",0,7,2),Ni.position.set(0,1,0),Ke.add(Ni);let e=bS();e.wrapS=e.wrapT=Ci,e.repeat.set(5,5);let t=new Ue(new mn(90,90),new tt({map:e,color:"#d8bea4",roughness:.62,metalness:0}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,Ke.add(t);let n=new Ue(new li(zn+.08,$a,zn+.08,3,.045),new tt({color:"#22170f",roughness:.45,metalness:.1}));n.position.y=$a/2,n.castShadow=!0,n.receiveShadow=!0,Ke.add(n),Sp=eb(new tt({color:"#7f9446",roughness:.82,metalness:0}),!0);let s=_n?An===2?220:An===1?160:100:1,r=new mn(zn,zn,s,s);if(r.rotateX(-Math.PI/2),_n){let h=r.attributes.position;for(let d=0;d<h.count;d++)h.setY(d,Ui(h.getX(d),h.getZ(d)));r.computeVertexNormals()}let a=new Ue(r,Sp);a.position.y=$a+8e-4,a.receiveShadow=!0,a.castShadow=!!_n,Ke.add(a),Ve.boardMesh=a,_n&&vS();let o=230*Ei,c=36*Ei,l=h=>ro(`img/ui/tranche_${h}.webp`,{wait:"#5b8fc4",roughness:.55}),u=new tt({color:"#20160f"}),f=new Ue(new qe(o,c,o),[l("riviere"),l("cafe"),ro("img/ui/boite_logo.webp",{wait:"#5b8fc4",roughness:.5}),u,l("village"),l("collines")]);f.position.set(zn/2+4.4,c/2,-zn/2-3.6),f.rotation.y=-.42,f.castShadow=!0,f.receiveShadow=!0,Ke.add(f),SS()}function vS(){let e=[],t=[],n=[],s=Et("#6d8a3c"),r=Et("#8b5d38"),a=Et("#4b2f1c"),o=Et("#a08262"),c=[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]];for(let[f,h,d,p]of c){let b=e.length/3;for(let m=0;m<=160;m++){let g=m/160,x=(f+(d-f)*g)*zn/2,y=(h+(p-h)*g)*zn/2,_=Ui(x*.999,y*.999),E=Pt+_,M=.5+.5*Math.sin(m*.21+f*3)*Math.sin(m*.07+h);for(let[v,S]of[[E+8e-4,s],[E-.012,s.clone().lerp(r,.7)],[Math.max($a*.5,E-_*.45-.02),r.clone().lerp(o,M*.35)],[$a*.5,a]])e.push(x,v,y),t.push(S.r,S.g,S.b)}for(let m=0;m<160;m++)for(let g=0;g<3;g++){let x=b+m*4+g,y=x+4;n.push(x,y,x+1,y,y+1,x+1)}}let l=new gt;l.setAttribute("position",new Je(e,3)),l.setAttribute("color",new Je(t,3)),l.setIndex(n),l.computeVertexNormals();let u=new Ue(l,new tt({vertexColors:!0,roughness:.95,side:Jt}));u.castShadow=!0,u.receiveShadow=!0,Ke.add(u)}function _S(){Nu=eb(new tt({color:"#e9dcbf",roughness:.62,metalness:0}),!1);for(let[i,e]of Object.entries(Pp)){if(i[0]==="_")continue;let t=new Ii(e.p.map(([o,c])=>new Ee((o-500)*Ut,-(c-500)*Ut))),n=new Ws(t,{depth:j0,bevelEnabled:!0,bevelThickness:pp,bevelSize:.005,bevelSegments:2,curveSegments:4});n.rotateX(-Math.PI/2),n.translate(0,pp,0),tb(n),n.computeVertexNormals();let s=new Ue(n,Nu),r=0,a=0;for(let[o,c]of e.p)r+=o,a+=c;r/=e.p.length,a/=e.p.length,s.userData.base=Pt+Zi(r,a),s.position.y=s.userData.base,s.castShadow=!0,s.receiveShadow=!0,Ke.add(s),Ip[i]=s}}var Oc=zn/425,Ya=(i,e)=>[(i/10-500)*Ut,(e/10-500)*Ut],Tu={};function yS(){if(!Dt)return;let i=[],e=[],t=[],n=["#c8673f","#b95a37","#d27a4c","#a94f33","#c06a49","#b86343"].map(R=>Et(R)),s=Et("#efe2c8"),r=Et("#b9a587"),a=Et("#e6d6b8"),o=(R,j,V,Z,xe,Y)=>{let ae=j[0]-R[0],q=j[1]-R[1],Ae=j[2]-R[2],N=V[0]-R[0],D=V[1]-R[1],B=V[2]-R[2],H=q*B-Ae*D,z=Ae*N-ae*B,W=ae*D-q*N,U=Math.hypot(H,z,W)||1;H/=U,z/=U,W/=U;for(let[k,J]of[[R,Z],[j,xe],[V,Y||xe]])i.push(k[0],k[1],k[2]),e.push(H,z,W),t.push(J.r,J.g,J.b)},c=(R,j,V,Z,xe,Y)=>{o(R,j,V,xe,xe,Y),o(R,V,Z,xe,Y,Y)},l=[],u=Dt.spots||{},f=(R,j,V=0)=>!(Rp(R,j,V)||u.tours&&Math.hypot(R-u.tours[0],j-u.tours[1])<34)&&Vu(R,j,V);Dt.h&&Dt.h.length?cE(f):Dt.b.forEach((R,j)=>{let V=[];for(let U=1;U<R.length;U+=2)V.push(Ya(R[U],R[U+1]));let Z=9,xe=0,Y=0,ae=0;for(let U=1;U<R.length;U+=2){let k=Zi(R[U]/10,R[U+1]/10);Z=Math.min(Z,k),xe=Math.max(xe,k),Y+=R[U]/10,ae+=R[U+1]/10}if(!f(Y/V.length,ae/V.length))return;let q=R[0]/10*Oc,Ae=Pt+Z-.006,N=Pt+xe+q,D=i.length,B=0;for(let U=0;U<V.length;U++){let k=V[U],J=V[(U+1)%V.length];B+=k[0]*J[1]-J[0]*k[1]}B<0&&(V=V.reverse());let H=n[j%n.length].clone().multiplyScalar(.92+ft(j,4)*.16);for(let U=0;U<V.length;U++){let k=V[U],J=V[(U+1)%V.length];c([J[0],Ae,J[1]],[k[0],Ae,k[1]],[k[0],N,k[1]],[J[0],N,J[1]],r,s)}let z=Math.abs(B)/2;if(V.length===4&&z<11*Oc*(11*Oc)){let U=Math.hypot(V[1][0]-V[0][0],V[1][1]-V[0][1]),k=Math.hypot(V[2][0]-V[1][0],V[2][1]-V[1][1]),J=U>=k?0:1,Q=Oe=>V[(Oe+J)%4],ce=(Oe,te)=>[(Oe[0]+te[0])/2,(Oe[1]+te[1])/2],ee=ce(Q(3),Q(0)),be=ce(Q(1),Q(2)),Te=Math.min(U,k)*.42,fe=N+Te,he=(Oe,te)=>[Oe[0],te,Oe[1]];c(he(Q(0),N),he(Q(1),N),he(be,fe),he(ee,fe),H.clone().multiplyScalar(.86),H),c(he(Q(2),N),he(Q(3),N),he(ee,fe),he(be,fe),H.clone().multiplyScalar(1.05),H.clone().multiplyScalar(1.12)),o(he(Q(3),N),he(Q(0),N),he(ee,fe),a,a,a),o(he(Q(1),N),he(Q(2),N),he(be,fe),a,a,a)}else{let U=V.map(J=>new Ee(J[0],J[1])),k=bi.triangulateShape(U,[]);for(let[J,Q,ce]of k)o([V[J][0],N,V[J][1]],[V[ce][0],N,V[ce][1]],[V[Q][0],N,V[Q][1]],H,H,H)}for(let U=D;U<i.length;U+=3)l.push(Ae+.006)});let h=new gt;h.setAttribute("position",new Je(i,3)),h.setAttribute("normal",new Je(e,3)),h.setAttribute("color",new Je(t,3)),h.setAttribute("bb",new Je(l,1));let d=h.attributes.position,p=h.attributes.normal;for(let R=0;R<d.count;R+=3)if(p.getY(R)<-.5){for(let V=0;V<3;V++)p.setXYZ(R+V,-p.getX(R+V),-p.getY(R+V),-p.getZ(R+V));let j=[d.getX(R+1),d.getY(R+1),d.getZ(R+1)];d.setXYZ(R+1,d.getX(R+2),d.getY(R+2),d.getZ(R+2)),d.setXYZ(R+2,...j)}let b=new tt({vertexColors:!0,roughness:.78,metalness:0});if(b.onBeforeCompile=R=>{Object.assign(R.uniforms,{uNight:fi,uMM:{value:Oc}}),R.vertexShader=`attribute float bb; varying float vBB; varying vec3 vHP; varying vec3 vHN;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHP = position; vHN = normal; vBB = bb;`),R.fragmentShader=`uniform float uNight, uMM; varying float vBB; varying vec3 vHP; varying vec3 vHN;
float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`+R.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float isWall = 1. - step(.35, abs(vHN.y));
        vec2 dirW = normalize(vec2(-vHN.z, vHN.x) + 1e-5);
        float u = dot(vHP.xz, dirW) / (uMM * .95), v = (vHP.y - vBB) / uMM;
        vec2 cell = vec2(floor(u), floor(dot(vHP.xz, vec2(vHN.x, vHN.z)) / uMM * 3.));
        float win = isWall * step(.28, fract(u)) * step(fract(u), .72) * step(.42, v) * step(v, .9);
        float lit = step(.48, hh(cell + floor(vHP.y / uMM * .3)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .29, .36), win * .85);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`)},!(Dt.h&&Dt.h.length)){let R=new Ue(h,b);R.castShadow=!0,R.receiveShadow=!0,Ke.add(R),Tu.houses=R}let m=Dt.spots||{},g=Dt.t.filter(([R,j])=>!(m.tours&&Math.hypot(R/10-m.tours[0],j/10-m.tours[1])<30)&&Vu(R/10,j/10,1)&&!Rp(R/10,j/10,1)),x=g.length,y=new Ta(1,An===0?0:1);y.scale(1,.82,1);let _=new _t(.2,.26,1,6,1);_.translate(0,.5,0);let E=new tt({roughness:.72,metalness:0,flatShading:An===0});yn.ambient&&(E.onBeforeCompile=R=>{R.uniforms.uTime=nr,R.vertexShader=`uniform float uTime;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 ip = instanceMatrix[3].xz; float sw = sin(uTime * 1.4 + ip.x * 2.3 + ip.y * 1.7) * .09 + sin(uTime * 2.3 + ip.x * 5.) * .04;
        transformed.x += sw * (position.y + .8); transformed.z += sw * .6 * (position.y + .8);
      #endif`)});let M=new pn(y,E,x),v=new pn(_,new tt({color:"#6b4a2e",roughness:.9}),x),S=new ot,L=new Ot,P=new Cn,O=new Ye;for(let R=0;R<x;R++){let[j,V,Z,xe]=g[R],[Y,ae]=Ya(j,V),q=Z/10*Ut*1.18*(.9+ft(R,11)*.25),Ae=Pt+Zi(j/10,V/10),N=q*(.9+ft(R,12)*.5);P.set(0,ft(R,13)*6.28,0),L.setFromEuler(P),S.compose(new C(Y,Ae+N+q*.62,ae),L,new C(q,q*(.95+ft(R,14)*.3),q)),M.setMatrixAt(R,S),S.compose(new C(Y,Ae-.01,ae),L,new C(q*.55,N+q*.3+.01,q*.55)),v.setMatrixAt(R,S),O.set("#"+xe);let D={};O.getHSL(D),O.setHSL(D.h+(ft(R,15)-.5)*.06,Math.min(1,D.s*.92),Math.min(.42,D.l*(.86+ft(R,16)*.3))),M.setColorAt(R,O)}for(let R of[M,v])R.castShadow=!0,R.receiveShadow=!0,R.instanceMatrix.needsUpdate=!0,Ke.add(R);M.instanceColor.needsUpdate=!0,Tu.trees=M;let X=.55*Oc,oe=[];for(let R of Dt.r){let j=xe=>{let Y=[],ae=xe.length/2;for(let q=0;q<ae;q++){let[Ae,N]=Ya(xe[2*q],xe[2*q+1]),[D,B]=Ya(xe[(2*q+2)%xe.length],xe[(2*q+3)%xe.length]),H=_n?Math.max(1,Math.ceil(Math.hypot(D-Ae,B-N)/.06)):1;for(let z=0;z<H;z++)Y.push(new Ee(Ae+(D-Ae)*z/H,-(N+(B-N)*z/H)))}return Y},V=new Ii(j(R[0]));for(let xe=1;xe<R.length;xe++)V.holes.push(new Vs(j(R[xe])));let Z=new Ws(V,{depth:X*.4,bevelEnabled:!0,bevelThickness:X*.3,bevelSize:X*.5,bevelSegments:1,curveSegments:2});Z.rotateX(-Math.PI/2),Z.translate(0,X*.3,0),oe.push(Z)}if(oe.length){let R=MS(oe);if(tb(R),_n){let V=R.attributes.position;for(let Z=0;Z<V.count;Z++)V.setY(Z,V.getY(Z)+Ui(V.getX(Z),V.getZ(Z)))}R.computeVertexNormals();let j=new Ue(R,Nu);j.position.y=Pt-X*.25,j.receiveShadow=!0,j.castShadow=!0,Ke.add(j),Tu.road=j}}function MS(i){let e=0;for(let r of i)e+=r.index?r.index.count:r.attributes.position.count;let t=new Float32Array(e*3),n=0;for(let r of i){let a=r.index?r.toNonIndexed():r,o=a.attributes.position.array;t.set(o,n),n+=o.length}let s=new gt;return s.setAttribute("position",new Ct(t,3)),s}function C0(i){J0=i;for(let e of[Sp,Nu])e.map=i,e.color.set("#ffffff"),e.needsUpdate=!0;ht()}var nb=[];function SS(){let i=["#ffb347","#ff7aa2","#ffd27a","#7fd6ff","#ff9a5a","#ffe8b0","#b892ff"];for(let e=0;e<(An===2?34:22);e++){let t=e/34*Math.PI*2+ft(e,1)*.5,n=26+ft(e,2)*12,s=new ls(new ki({map:co(),color:i[e%i.length],transparent:!0,opacity:.5,depthWrite:!1,blending:Pn,fog:!1}));s.position.set(Math.cos(t)*n,2+ft(e,3)*9,Math.sin(t)*n);let r=1.6+ft(e,4)*3.2;s.scale.set(r,r,1),s.userData={ph:ft(e,5)*6.28,sp:.4+ft(e,6)*.9,base:.35+ft(e,7)*.4},Ke.add(s),nb.push(s)}}var Fu=[];function ES(i,e,t=512,n=160,s=86){return Kn(t,n,r=>{r.fillStyle="rgba(14,8,6,.72)";let a=26;r.beginPath(),r.roundRect(8,8,t-16,n-16,a),r.fill(),r.lineWidth=5,r.strokeStyle=e,r.shadowColor=e,r.shadowBlur=18,r.stroke(),r.font=`400 ${s}px "Lilita One", sans-serif`,r.textAlign="center",r.textBaseline="middle";for(let[o,c]of[[28,.9],[12,1],[0,1]])r.shadowBlur=o,r.fillStyle=o?e:"#fff8ee",r.globalAlpha=c,r.fillText(i,t/2,n/2+6)})}function TS(){let i=[[37,"DYONISOS","#ff4fb4"],[60,"SARO'S","#ff9a3c"],[61,"O'SAM","#39e6d0"],[59,"CHEZ MAURY","#ffd34a",1.5],["hosp","H\xD4PITAL","#ff4b4b"],["comico","COMICO","#5aa8ff"]];for(let[e,t,n,s]of i){let r=e==="hosp"?Nt.hosp:e==="comico"?Nt.comico:Nt.pos[e];if(!r)continue;let a=new ki({map:ES(t,n,s?640:512,160,s?84:80),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),o=new ls(a),c=(s?.95:.66)*1;o.scale.set(c,c*160/(s?640:512),1);let l=e===59&&Dt&&Dt.spots&&Dt.spots.cafe;o.position.copy(l?tn(l[0],l[1]-4,Pt+.5):tn(r[0],r[1]-(s?30:22),Pt+(s?.42:.34))),o.renderOrder=4,o.userData={base:o.position.y,ph:ft(Fu.length,8)*6,col:Et(n),big:!!s},Ke.add(o),Fu.push(o)}}var Ka=null;function wS(){let i=(Pp._lights||[]).filter(([o,c])=>Vu(o,c)&&!Rp(o,c));if(!i.length)return;let e=new gt,t=new Float32Array(i.length*3),n=new Float32Array(i.length),s=new Float32Array(i.length*3),r=[[1,.7,.32],[1,.58,.22],[1,.8,.48],[.95,.5,.2]];i.forEach(([o,c],l)=>{let u=tn(o,c,Pt+.07);t.set([u.x,u.y,u.z],l*3),n[l]=ft(l,30)*6.28,s.set(r[l%4],l*3)}),e.setAttribute("position",new Ct(t,3)),e.setAttribute("ph",new Ct(n,1)),e.setAttribute("pcol",new Ct(s,3));let a=new qt({uniforms:{uTime:nr,uNight:fi,uScale:{value:600},map:{value:co()}},vertexShader:`attribute float ph; attribute vec3 pcol; uniform float uTime, uNight, uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        float on = smoothstep(.25 + fract(ph * 3.1) * .45, .4 + fract(ph * 3.1) * .45, uNight);
        float fl = .85 + .15 * sin(uTime * (1.5 + fract(ph * 7.) * 2.) + ph * 9.);
        vA = on * fl; vC = pcol * 2.3; gl_PointSize = uScale * .06 / -mv.z; }`,fragmentShader:`uniform sampler2D map; varying vec3 vC; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:Pn});Ka=new Gs(e,a),Ka.frustumCulled=!1,Ka.renderOrder=3,Ke.add(Ka)}var bu=[{key:Et("#ffe6c4"),ki:2.35,kp:[-5.5,12,7.5],sky:Et("#fff1dc"),gnd:Et("#5a3a22"),hi:1,env:.45,rim:.45,bg:Et("#170d08"),exp:1},{key:Et("#ffa860"),ki:2.15,kp:[-9,6.5,4],sky:Et("#ffcf9e"),gnd:Et("#4a2416"),hi:.85,env:.38,rim:.7,bg:Et("#1c0b0a"),exp:1},{key:Et("#86a0ff"),ki:.62,kp:[6.5,13,5],sky:Et("#4f5ca8"),gnd:Et("#120c1c"),hi:.36,env:.1,rim:1.1,bg:Et("#06060d"),exp:.92}],Jc=0,Lw=new Ye;function Zc(i){Kc=!0,fi.value=i,Z0.value=1-.8*i;let[e,t,n]=i<.5?[bu[0],bu[1],i*2]:[bu[1],bu[2],(i-.5)*2];Hn.color.lerpColors(e.key,t.key,n),Hn.intensity=ln(e.ki,t.ki,n),Hn.position.set(ln(e.kp[0],t.kp[0],n),ln(e.kp[1],t.kp[1],n),ln(e.kp[2],t.kp[2],n)),eo.color.lerpColors(e.sky,t.sky,n),eo.groundColor.lerpColors(e.gnd,t.gnd,n),eo.intensity=ln(e.hi,t.hi,n),Mu.intensity=ln(e.rim,t.rim,n),Ke.environmentIntensity=ln(e.env,t.env,n),Rt.toneMappingExposure=ln(e.exp,t.exp,n),Ke.background.lerpColors(e.bg,t.bg,n),Ke.fog.color.copy(Ke.background);for(let s of Fu)s.userData.glow=ln(1.05,2.8,Pu(.35,1,i));for(let[s,r,a]of wu)s.emissiveIntensity=(a||0)+r*Pu(.3,.9,i);Br&&(Br.uniforms.uNight.value=i)}function ib(i,e){if(vn&&!e||(i=rn(i,0,.92),Math.abs(i-Jc)<.01))return;let t=fi.value;if(Jc=i,hn()===0||Qc){Zc(i);return}ti(3.5,n=>Zc(ln(t,i,oo(n))))}var Uu=class{constructor(e,t){this.n=e,this.add=t,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.a0=new Float32Array(e),this.geo=new gt;for(let[n,s,r]of[["position",this.pos,3],["pcol",this.col,3],["psize",this.size,1],["palpha",this.alpha,1]]){let a=new Ct(s,r);a.setUsage(eu),this.geo.setAttribute(n,a)}this.mat=new qt({uniforms:{uScale:{value:600},map:{value:co()}},vertexShader:`attribute vec3 pcol; attribute float psize; attribute float palpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = psize * uScale / -mv.z; vC = pcol; vA = palpha; }`,fragmentShader:`uniform sampler2D map; varying vec3 vC; varying float vA;
        void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,blending:t?Pn:js}),this.points=new Gs(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=6,this.alive=0,this.cursor=0}emit(e){let t=e.n||10,n=Et(e.color||"#ffd34a"),s=e.hdr||1;for(let r=0;r<t;r++){let a=-1;for(let h=0;h<this.n;h++){let d=(this.cursor+h)%this.n;if(this.life[d]<=0){a=d;break}}a<0&&(a=this.cursor),this.cursor=(a+1)%this.n;let o=(e.speed||1)*(.4+Math.random()*.8),c=Math.random()*Math.PI*2,u=(e.up==null?.6:e.up)+(Math.random()-.5)*(e.spreadY||.8);this.pos.set([e.at.x+(Math.random()-.5)*(e.r||.05),e.at.y+(Math.random()-.5)*(e.r||.05)*.4,e.at.z+(Math.random()-.5)*(e.r||.05)],a*3),this.vel.set([Math.cos(c)*o*(e.flat||1),u*o*(e.vy||1),Math.sin(c)*o*(e.flat||1)],a*3);let f=e.palette?Et(e.palette[r%e.palette.length]):n;this.col.set([f.r*s,f.g*s,f.b*s],a*3),this.max[a]=this.life[a]=(e.life||.9)*(.7+Math.random()*.6),this.s0[a]=(e.size||.08)*(.7+Math.random()*.6),this.s1[a]=e.size1!=null?e.size1*this.s0[a]/(e.size||.08):this.s0[a]*.2,this.grav[a]=e.grav==null?-2:e.grav,this.drag[a]=e.drag||1.6,this.a0[a]=e.alpha||1}this.alive=1,ht()}update(e){if(!this.alive)return!1;let t=0;for(let n=0;n<this.n;n++){if(this.life[n]<=0){this.alpha[n]&&(this.alpha[n]=0);continue}t=1,this.life[n]-=e;let s=1-Math.max(0,this.life[n])/this.max[n],r=Math.exp(-this.drag[n]*e);this.vel[n*3]*=r,this.vel[n*3+2]*=r,this.vel[n*3+1]=this.vel[n*3+1]*r+this.grav[n]*e;for(let o=0;o<3;o++)this.pos[n*3+o]+=this.vel[n*3+o]*e;let a=_n?Pt+Ui(this.pos[n*3],this.pos[n*3+2]):Pt;this.pos[n*3+1]<a&&(this.pos[n*3+1]=a,this.vel[n*3+1]*=-.3),this.size[n]=ln(this.s0[n],this.s1[n],s),this.alpha[n]=this.a0[n]*(s<.1?s/.1:1-Pu(.55,1,s))}for(let n of["position","psize","palpha","pcol"])this.geo.attributes[n].needsUpdate=!0;return this.alive=t,!!t}},Ep=class{constructor(e){this.n=e,this.mesh=new pn(new mn(.075,.042),new tt({side:Jt,roughness:.45,metalness:.25}),e),this.mesh.instanceMatrix.setUsage(eu),this.mesh.frustumCulled=!1,this.mesh.count=e,this.p=[];for(let t=0;t<e;t++)this.p.push({life:0,pos:new C,vel:new C,ax:new C(1,0,0),ang:0,spin:0}),this.mesh.setColorAt(t,Et("#fff"));this.m4=new ot,this.q=new Ot,this.zero=new C(0,0,0),this.one=new C(1,1,1);for(let t=0;t<e;t++)this.m4.compose(this.zero,this.q,new C(0,0,0)),this.mesh.setMatrixAt(t,this.m4);this.alive=0,this.cur=0,this.mesh.visible=!1}burst(e,t,n,s=1){for(let r=0;r<t;r++){let a=this.cur;this.cur=(this.cur+1)%this.n;let o=this.p[a];o.life=2.2+Math.random()*1.2,o.pos.copy(e);let c=Math.random()*Math.PI*2,l=(1+Math.random()*1.8)*s;o.vel.set(Math.cos(c)*l*.55,(2.6+Math.random()*2.2)*s,Math.sin(c)*l*.55),o.ax.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),o.ang=Math.random()*6,o.spin=6+Math.random()*10,this.mesh.setColorAt(a,Et(n[r%n.length]))}this.mesh.instanceColor.needsUpdate=!0,this.alive=1,this.mesh.visible=!0,ht()}update(e){if(!this.alive)return!1;let t=0;for(let n=0;n<this.n;n++){let s=this.p[n];if(s.life<=0)continue;t=1,s.life-=e,s.vel.y-=4.2*e,s.vel.multiplyScalar(Math.exp(-1.9*e)),s.vel.y=Math.max(s.vel.y,-.55),s.pos.addScaledVector(s.vel,e),s.pos.x+=Math.sin(s.ang*.7)*e*.25;let r=(_n?As(s.pos):Pt)+.005;s.pos.y<r&&(s.pos.y=r,s.vel.set(0,0,0),s.spin*=.9),s.ang+=s.spin*e,this.q.setFromAxisAngle(s.ax,s.ang);let a=s.life<.5?Math.max(0,s.life/.5):1;this.m4.compose(s.pos,this.q,this.one.clone().multiplyScalar(a)),this.mesh.setMatrixAt(n,this.m4),s.life<=0&&(this.m4.compose(this.zero,this.q,new C(0,0,0)),this.mesh.setMatrixAt(n,this.m4))}return this.mesh.instanceMatrix.needsUpdate=!0,this.alive=t,t||(this.mesh.visible=!1),!!t}},St={glow:null,puff:null,conf:null,update(i){let e=!1;for(let t of[this.glow,this.puff,this.conf])t&&t.update(i)&&(e=!0);return e}},sb=["#ffcf3a","#ff5a7a","#4fd1ff","#7cf08a","#ffffff","#c58bff","#ff8a3a"],Tt={},Tp=0,P0=0;function AS(){let i=[[0,0],[.27,0],[.29,.03],[.27,.075],[.2,.1],[.15,.2],[.12,.32],[.105,.4],[.16,.43],[.165,.46],[.11,.48],[.13,.52],[.165,.58],[.17,.64],[.15,.7],[.1,.75],[0,.77]];return new ec(i.map(([e,t])=>new Ee(e*.86,t)),40)}var rb=()=>new tt({color:"#f4c34a",metalness:.85,roughness:.28});var ab=/fig3d/.test(Qs)?{Reda:"models/fig_reda.glb?v=2"}:{},I0=1.12,xu=null;function RS(i){let e=Tt[i],t=ab[i];!e||!t||e.fig3d||(e.fig3d="loading",xu||(xu=new fu,xu.setMeshoptDecoder(y0)),xu.load(t,n=>{let s=n.scene,r=new qn().setFromObject(s),a=r.getSize(new C),o=r.getCenter(new C),c=I0/a.y;s.scale.setScalar(c),s.position.set(-o.x*c,-r.min.y*c+.058,-o.z*c),s.traverse(u=>{if(!u.isMesh)return;u.castShadow=!0;let f=u.material;f&&f.isMeshStandardMaterial&&(f.envMapIntensity=1,f.map&&(f.map.anisotropy=Math.min(8,Rt.capabilities.getMaxAnisotropy())))});let l=new vt;l.add(s);for(let u of e.body.children)u.userData.keep||(u.visible=!1);for(let u of e.sp.children)u.visible=!1;if(e.body.add(l),e.fig=l,e.ticks=[],e.fig3d=!0,e.mauY=I0+.22,e.mau.position.y=e.mauY,e.coin=!1,n.animations&&n.animations.length){e.mixer=new hc(s),e.acts={},e.runW=0;for(let u of n.animations){let f=u.tracks.filter(p=>p.name.endsWith(".quaternion")||/^Hips\.position$/.test(p.name)),h=new bs(/run/i.test(u.name)?"run":u.name,u.duration,f),d=e.mixer.clipAction(h);d.setEffectiveWeight(0),d.play(),e.acts[h.name]=d}}ht()},void 0,()=>{e.fig3d="err"}))}var Bc=.28,vu=.075,rp=.38,Hc=null;function CS(i,e){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=new vr(n);r.colorSpace=Xt,r.anisotropy=4;let a=o=>{s.clearRect(0,0,512,512),s.fillStyle=e,s.beginPath(),s.arc(512/2,512/2,512/2,0,Math.PI*2),s.fill();let c=512*.41;s.save(),s.beginPath(),s.arc(512/2,512/2,c,0,Math.PI*2),s.clip(),o?s.drawImage(o,512/2-c,512/2-c,c*2,c*2):(s.fillStyle="#fff",s.font='400 220px "Lilita One",sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i[0],512/2,512/2+14));let l=s.createRadialGradient(512/2,512/2,c*.72,512/2,512/2,c);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.35)"),s.fillStyle=l,s.fillRect(0,0,512,512),s.restore(),s.lineWidth=512*.022,s.strokeStyle="#fff6dc",s.beginPath(),s.arc(512/2,512/2,c+512*.011,0,Math.PI*2),s.stroke(),s.lineWidth=512*.012,s.strokeStyle="rgba(0,0,0,.35)",s.beginPath(),s.arc(512/2,512/2,512/2-512*.02,0,Math.PI*2),s.stroke(),r.needsUpdate=!0,ht()};if(a(null),$t.photos&&$t.photos[i]){let o=new Image;o.onload=()=>a(o),o.src=$t.photos[i]}return r}function PS(i){let e=$t.pawnColors[i]||$t.colors[i]||"#888";Hc||(Hc={body:new _t(Bc,Bc*.97,vu,64),face:new Ma(Bc*.985,64),bevel:new zi(Bc*.985,.012,10,72)});let t=new vt,n=new vt,s=new vt;n.position.y=Bc*Math.sin(rp)+vu/2*Math.cos(rp)+.004,s.rotation.x=rp,n.add(s),t.add(n);let r=new Bt({color:e,roughness:.28,clearcoat:1,clearcoatRoughness:.12,sheen:.4,sheenColor:Et("#ffffff")}),a=new tt({color:"#22160f",roughness:.6}),o=new Ue(Hc.body,[r,r,a]);o.castShadow=!0,s.add(o);let c=new Ue(Hc.face,new Bt({map:CS(i,e),roughness:.38,clearcoat:.7,clearcoatRoughness:.2}));c.rotation.x=-Math.PI/2,c.position.y=vu/2+.0015,s.add(c);let l=new Ue(Hc.bevel,rb());l.rotation.x=Math.PI/2,l.position.y=vu/2,s.add(l);let u=new vt;return u.position.y=.3,{body:t,head:u,ticks:[],pivot:n}}var jn,ao,Ou,ui,Xn,wn;function IS(){let i=AS();tr.forEach((u,f)=>{let h=new vt,d=PS(u),p=d.body,b=d.head;h.add(p),h.add(b),h.scale.setScalar(.84);let m=new Ue(Lp,Dp);m.scale.setScalar(.62),m.position.set(.24,.55,0),m.rotation.set(.9,0,.3),m.visible=!1,m.castShadow=!0,h.add(m),h.position.copy(tn(728,768,Pt+Y0)),Ke.add(h);let g=aE();h.add(g);let x=oE();h.add(x),Tt[u]={g:h,body:p,sp:b,mau:m,quad:g,crates:x,at:h.position.clone(),key:null,i:f,sq:0,sqv:0,lift:0,tsc:.84,ticks:d.ticks,hy:d.head.position.y,fig:d.pivot,coin:!0,mauY:.55}}),ao=new qt({uniforms:{uCol:{value:Et("#ffffff")},uTime:nr,uA:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform vec3 uCol; uniform float uTime; uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float edge = pow(clamp(1. - abs(dot(normalize(vN), normalize(vV))), 0., 1.), 1.6); float fall = pow(clamp(1. - vUv.y, 0., 1.), 1.7);
        float stripes = .75 + .25 * sin(vUv.x * 40. + uTime * 2.5 - vUv.y * 8.);
        float a = (.18 + .55 * edge) * fall * stripes * uA; gl_FragColor = vec4(uCol * 1.6, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:Pn,side:Jt}),jn=new Ue(new _t(.27,.34,2.4,32,1,!0),ao),jn.position.y=Pt+1.2,jn.renderOrder=7,jn.visible=!1,Ke.add(jn),Ou=new en({color:"#ffffff",transparent:!0,opacity:.9,depthWrite:!1,blending:Pn,toneMapped:!1}),ui=new Ue(new fs(.3,.38,48),Ou),ui.rotation.x=-Math.PI/2,ui.visible=!1,ui.renderOrder=6,Ke.add(ui),Xn=new vt,Xn.visible=!1,Ke.add(Xn);let e=new en({color:"#ffffff",transparent:!0,opacity:.95,depthWrite:!1,blending:Pn,toneMapped:!1}),t=new Ue(new On(.09,.16,4),e);t.rotation.x=Math.PI,t.position.y=.38,Xn.add(t);let n=new Ue(new fs(.2,.24,40),e);n.rotation.x=-Math.PI/2,n.position.y=.003,Xn.add(n),Xn.userData={mat:e,chev:t,bring:n,name:null,until:0},wn=new vt,wn.visible=!1,wn.scale.setScalar(1.6),Ke.add(wn);let s=new tt({color:"#ffc83a",metalness:.85,roughness:.22,emissive:"#8a5200",emissiveIntensity:.8}),r=new vt;r.position.y=.42,wn.add(r);let a=new Ue(new _t(.14,.115,.32,28),s);a.castShadow=!0,r.add(a);let o=new Ue(new yr(.145,22,10,0,Math.PI*2,0,Math.PI/2),new tt({color:"#fff6df",roughness:.85,emissive:"#5a4a2a",emissiveIntensity:.35}));o.position.y=.15,o.scale.y=.7,r.add(o);let c=new Ue(new zi(.085,.026,10,20,Math.PI),s);c.rotation.z=-Math.PI/2,c.position.set(.14,0,0),r.add(c);let l=new Ue(new fs(.24,.32,48),new en({color:"#ffd34a",transparent:!0,opacity:.85,depthWrite:!1,blending:Pn,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.y=.004,wn.add(l),wn.userData={mug:r,gring:l}}var Sn=null;function Bu(i){return i.hosp?"h":i.jail?"j":i.rank?"end":i.pos}function Fi(){return Pt+Y0}var LS=i=>i<=1?1.1:i<=2?.96:i<=4?.84:.7;function ju(i){let e=Sn,t=Bu(i),n=t==="h"?Nt.hosp:t==="j"?Nt.comico:t==="end"?Nt.pos[59]:Nt.pos[t],s=e?e.players.filter(u=>Bu(u)===t):[i],r=s.indexOf(i),a=s.length,o=0,c=8;if(a>1){let u=r/a*Math.PI*2-Math.PI/4,f=25*(a>4?1.4:1);o=Math.cos(u)*f,c=Math.sin(u)*f}let l=tn(n[0]+o,n[1]+c,Fi());return l.crowd=a,l}function DS(i){let e=Bu(i);return e==="h"?"hosp":e==="j"?"comico":e==="end"?"59":String(e)}function NS(i,e){let t=Ip[i];if(!t||hn()===0)return;let n=0,s={};t.userData.press=s,Qt.add(a=>t.userData.press!==s?!1:(n+=a,t.position.y=t.userData.base-.014*Math.exp(-n*7)*Math.cos(n*26),n>.7?(t.position.y=t.userData.base,!1):!0));let r=Nt.pos[i]?tn(Nt.pos[i][0],Nt.pos[i][1],Fi()+.01):null;r&&(Yu(r,e,.55),St.puff.emit({at:r,n:7,color:"#e9dcbf",size:.07,size1:.16,speed:.7,up:.15,flat:1.4,grav:.2,life:.5,alpha:.5}))}var Hu=null;function Yu(i,e,t=.6,n=.55){let s=new Ue(Hu||(Hu=new fs(.7,1,48)),new en({color:Et(e).multiplyScalar(2),transparent:!0,opacity:1,depthWrite:!1,blending:Pn,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.copy(i),s.renderOrder=6,Ke.add(s),ti(n,r=>{let a=ln(.15,t,kr(r));s.scale.set(a,a,a),s.material.opacity=1-r},()=>{Ke.remove(s),s.material.dispose()})}function FS(i,e){if(Ve._freeze)return Promise.resolve();let t=Tt[i.n],n=ju(i),s=Bu(i);if(t.tsc=LS(n.crowd),t.at.distanceTo(n)<.001)return;let r=t.g.position.clone();t.at=n.clone();let a=r.distanceTo(n),o=hn(),c=o===0?0:e?.3*Math.max(.35,o):a>2.2?.9*Math.max(.4,o):.4*Math.max(.4,o),l=!!(t.acts&&t.acts.run)&&a<=2.2,u=l?.06:e?.5:a>2.2?1.8:.15;l&&(t.runYaw=Math.atan2(n.x-r.x,n.z-r.z)-t.g.rotation.y),t.key=s,t.anim&&Qt.delete(t.anim);let f=$t.colors[i.n],h=DS(i),d=m=>{let g=e?oo(m):kr(m);t.g.position.lerpVectors(r,n,g),t.g.position.y=n.y+(r.y-n.y)*(1-g)+Math.sin(Math.PI*m)*u;let x=Math.sin(Math.PI*m),y=l?1:e||a>2.2?1+x*.14-(m<.12?(1-m/.12)*.12:0):1;l&&(t.runUntil=performance.now()+260),t.body.scale.set(1/Math.sqrt(y),y,1/Math.sqrt(y)),a>2.2&&(t.g.rotation.y=m*Math.PI*2)},p=()=>{t.g.rotation.y=0,t.sqv=-4.5,o>0&&(NS(h,f),a>2.2&&er(.6));let m=window.SND;if(m&&o>0)if(e){let g=performance.now();g-P0>900&&(Tp=0),P0=g,m.hop(Tp++)}else a>2.2&&m.land()};if(c<=0){d(1),t.anim=null,t.body.scale.set(1,1,1),ht();return}let b=0;yn.ambient&&(e||a>2.2)&&(t.trail=!0),t.anim=m=>(b=Math.min(1,b+m/c),d(b),t.trail&&Math.random()<.7&&St.glow.emit({at:t.g.position.clone().setY(t.g.position.y+.25),n:1,color:f,hdr:1.6,size:.09,size1:.01,speed:.05,grav:0,life:.45,alpha:.8}),b>=1?(t.anim=null,t.trail=!1,p(),!1):!0),Qt.add(t.anim),ht()}var Lp,Dp;function US(){Lp=new _t(S0,S0,ja,48);let i=Kn(256,16,e=>{for(let t=0;t<16;t++)e.fillStyle=t%2?"#f5ead2":"#c8372b",e.fillRect(t*16,0,16,16)});Dp=[new Bt({map:i,roughness:.35,clearcoat:.8}),ro("img/ui/marker_pleine.webp",{Kind:Bt,wait:"#d94a3a",roughness:.4,clearcoat:.8,clearcoatRoughness:.2}),ro("img/ui/marker_vide.webp",{Kind:Bt,wait:"#d94a3a",roughness:.4,clearcoat:.8,clearcoatRoughness:.2})]}function Rs(i="pleine"){let e=new Ue(Lp,Dp);return e.castShadow=!0,i==="vide"&&(e.rotation.x=Math.PI),e}var L0=null,D0=null,ob=()=>L0||(L0=new li(Fr,Fr,Fr,2,Fr*.16)),ku={y:new Ye("#ffc21a"),o:new Ye("#ff7a12")},cb=()=>D0||(D0=new Bt({color:"#ffffff",roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.08,emissive:"#3a1a00",emissiveIntensity:.35,sheen:.6,sheenColor:Et("#fff0b0")})),ap=new Map,N0=i=>(ap.has(i)||ap.set(i,ro($0(i),{alphaTest:.4,hide:!0,roughness:.55})),ap.get(i)),_u,F0,U0;function Hr(i,e){_u||(_u=new mn(M0,gp),F0=new li(M0*.985,yu,gp*.985,2,.02),U0=new tt({color:"#f4ecdc",roughness:.7}));let t=new vt,n=new Ue(F0,U0);n.position.y=yu/2,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new Ue(_u,N0(i));if(s.rotation.x=-Math.PI/2,s.position.y=yu+8e-4,s.receiveShadow=!0,t.add(s),e){let r=new Ue(_u,N0(e));r.rotation.x=Math.PI/2,r.rotation.z=Math.PI,r.position.y=-8e-4,t.add(r)}return t.userData.ref=i,t}function Lr(i,e=0){if(hn()===0)return;let t=i.position.y;i.scale.setScalar(.001),Yn(e,()=>ti(.45,n=>{i.scale.setScalar(Math.max(.001,zr(n))),i.position.y=t+(1-kr(n))*.35}))}var Qn={};function OS(i,e){let t=e&&e.length?e:tr.slice(0,4),n=Math.max(0,t.indexOf(i));return Array.from({length:Math.min(4,t.length)},(s,r)=>t[(n+r)%t.length])}var BS=[{x:0,z:zn/2+.6+Nr/2,r:0},{x:-(zn/2+2.45+Nr/2),z:0,r:-Math.PI/2},{x:0,z:-(zn/2+.6+Nr/2),r:Math.PI},{x:zn/2+.65+Nr/2,z:0,r:Math.PI/2}],ws=(i,e,t=0)=>new C((i-.5)*mp,Vc+t,(e-.5)*Nr);function lb(i,e){for(let t in Qn)Ke.remove(Qn[t].g),delete Qn[t];OS(i,e).forEach((t,n)=>{let s=BS[n],r=new vt;r.position.set(s.x,0,s.z),r.rotation.y=s.r,Ke.add(r);let a=Et($t.colors[t]).multiplyScalar(.55),o=new Ue(new li(mp*.985,Vc,Nr*.975,3,.06),new Bt({color:a,roughness:.4,clearcoat:.6}));o.position.y=Vc/2,o.castShadow=!0,o.receiveShadow=!0,r.add(o);let c=new Ue(new mn(mp,Nr),ro(`img/ui/pb_${iS(t)}.webp`,{alphaTest:.3,wait:"#efe2c6",roughness:.7}));c.rotation.x=-Math.PI/2,c.position.y=Vc+.001,c.receiveShadow=!0,r.add(c);let l=new pn(ob(),cb(),70);l.castShadow=!0,l.receiveShadow=!0,l.count=0,r.add(l),Qn[t]={g:r,cubes:l,shown:{y:0,o:0},chips:new vt,cards:new vt,sig:"",items:[]},r.add(Qn[t].chips,Qn[t].cards)})}function HS(i,e,t,n){let s=Qn[i],r=Math.min(70,e+t),a=ws(.421,.389),o=7,c=3,l=Fr*1.32,u=new ot,f=new Ot,h=new Cn,d=s.cubes.count;for(let p=0;p<r;p++){let b=Math.floor(p/(o*c)),m=p%(o*c),g=m%o,x=Math.floor(m/o),y=a.x+(g-(o-1)/2)*l+(ft(p,1)-.5)*.05,_=a.z+(x-(c-1)/2)*l+(ft(p,2)-.5)*.05;h.set(0,(ft(p,3)-.5)*.7,0),f.setFromEuler(h),u.compose(new C(y,Vc+.004+Fr/2+b*Fr,_),f,new C(1,1,1)),s.cubes.setMatrixAt(p,u),s.cubes.setColorAt(p,p<e?ku.o:ku.y)}if(s.cubes.count=r,s.cubes.instanceMatrix.needsUpdate=!0,s.cubes.instanceColor&&(s.cubes.instanceColor.needsUpdate=!0),n&&r>d&&hn()>0){let p=[];for(let b=d;b<r;b++)s.cubes.getMatrixAt(b,u),p.push(u.clone());ti(.75,b=>{for(let m=d;m<r;m++){let g=p[m-d].clone(),x=rn(b*1.5-(m-d)*.07,0,1),y=(1-zr(x))*1.4*(x<1?1:0);g.elements[13]+=Math.max(-.02,y),s.cubes.setMatrixAt(m,g)}s.cubes.instanceMatrix.needsUpdate=!0})}}function kS(i){let e=Qn[i.n];if(!e)return;let t=Math.floor(Math.max(0,i.pintes)/5),n=Math.max(0,i.pintes)%5;(e.shown.o!==t||e.shown.y!==n)&&(HS(i.n,t,n,t+n>e.shown.o+e.shown.y),e.shown={o:t,y:n});let s=i.items.filter(l=>!E0.includes(l)),r=i.items.filter(l=>E0.includes(l)),a=JSON.stringify([i.bars,i.deliv,i.stays,s,r,i.mission,i.maurice]);if(a===e.sig)return;let o=e.sigObj||{bars:[],items:[],sec:[],mission:null,deliv:0,stays:0};e.sig=a,e.sigObj={bars:[...i.bars],items:[...s],sec:[...r],mission:i.mission,deliv:i.deliv||0,stays:i.stays||0},e.chips.clear(),e.cards.clear();let c=(l,u)=>(l.position.copy(u),l);sS.forEach((l,u)=>{if(i.bars.includes(l)){let f=c(Rs("pleine"),ws([.468,.609,.751,.892][u],.133,.004+ja/2));e.chips.add(f),o.bars.includes(l)||Lr(f,.15)}});for(let l=0;l<(i.deliv||0);l++){let u=c(Rs("pleine"),ws(.69+(ft(l,4)-.5)*.01,.389,.004+ja*(l+.5)));e.chips.add(u),l>=o.deliv&&Lr(u,.1)}for(let l=0;l<(i.stays||0);l++){let u=c(Rs("vide"),ws(.89+(ft(l,5)-.5)*.01,.389,.004+ja*(l+.5)));e.chips.add(u),l>=o.stays&&Lr(u,.1)}if(i.maurice){let l=Rs("vide");l.position.copy(ws(.16,.2,.004+ja/2)),e.chips.add(l)}if(s.slice(0,2).forEach((l,u)=>{let f=Hr(Ru[l]);f.position.copy(ws(u?.374:.147,.745,.002)),e.cards.add(f),o.items.includes(l)||Lr(f,.2)}),r.forEach((l,u)=>{let f=Hr(Ru[l]);f.position.copy(ws(.613+u*.012,.745-u*.02,.002+u*(yu+.002))),e.cards.add(f),o.sec.includes(l)||Lr(f,.2)}),i.mission&&Cu[i.mission]){let l=Hr(Cu[i.mission]);l.position.copy(ws(.852,.745,.002)),e.cards.add(l),o.mission!==i.mission&&Lr(l,.2)}}function hb(i,e=.421,t=.389){let n=Qn[i];return n?(n.g.updateMatrixWorld(),n.g.localToWorld(ws(e,t,.05))):null}var jt={missions:new vt,maurice:null,troph:new vt,trophSig:"",missionSig:""};function zS(i){let e=JSON.stringify(i.mcard||{});if(e!==jt.missionSig){jt.missionSig=e,jt.missions.clear();for(let[s,r]of Object.entries(i.mcard||{})){if(r==null||!Nt.pos[r])continue;let a=Hr(Cu[s]);a.scale.setScalar(.5);let[o,c]=Nt.pos[r];a.position.copy(tn(o+2,c-3,Fi()+.32)),a.rotation.order="YXZ",a.rotation.x=.7,a.userData.float={y:a.position.y,ph:ft(r,3)*6};let l=new ls(new ki({map:co(),color:"#ffd34a",transparent:!0,opacity:.55,depthWrite:!1,blending:Pn}));l.scale.set(1.25,1.25,1),l.position.y=.05,a.add(l),jt.missions.add(a)}}if(i.maurice&&Nt.pos[i.maurice]){let[s,r]=Nt.pos[i.maurice];jt.maurice.visible=!vn,jt.maurice.userData.base=tn(s+16,r-16,Fi()+.3)}else jt.maurice.visible=!1;let t=rS.filter(s=>(i.troph||[]).includes(s)),n=JSON.stringify([t,!!i.over]);if(n!==jt.trophSig){let s=jt.trophSig;jt.trophSig=n,jt.troph.clear(),[279,433,590,744].forEach((r,a)=>{let o=t[a];if(!o)return;let c=a>=2&&!i.over,l=Hr(c?"DOS_trophee":K0[o]);l.rotation.y=-Math.PI/2,l.position.copy(tn(46.5-gp/Ut/2+4,r,Pt+.003+a*5e-4)),jt.troph.add(l),s&&!c&&a>=2&&Lr(l,a*.25)})}}function GS(i){return Kn(128,128,e=>{let t={1:[[64,64]],2:[[36,36],[92,92]],3:[[32,32],[64,64],[96,96]],4:[[36,36],[92,36],[36,92],[92,92]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[36,32],[92,32],[36,64],[92,64],[36,96],[92,96]]}[i];for(let[n,s]of t)e.fillStyle="rgba(255,240,210,.55)",e.beginPath(),e.arc(n+1.5,s+2,12,0,7),e.fill(),e.fillStyle="#24140b",e.beginPath(),e.arc(n,s,11.5,0,7),e.fill()})}var ub,fb,db,Ja,Np,wp,pb=[2,5,1,6,3,4],mb=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)];function VS(){let i=16*Ei;ub=new li(i,i,i,4,i*.17);let e=Kn(256,256,l=>{l.fillStyle="#e2bd86",l.fillRect(0,0,256,256);for(let u=0;u<70;u++){l.strokeStyle=`rgba(120,70,30,${.05+Math.random()*.1})`,l.lineWidth=1+Math.random()*3,l.beginPath();let f=Math.random()*256;l.moveTo(0,f),l.bezierCurveTo(80,f+10,170,f-10,256,f+4),l.stroke()}});fb=new Bt({map:e,roughness:.45,clearcoat:.7,clearcoatRoughness:.25}),db=pb.map(l=>new tt({map:GS(l),transparent:!0,depthWrite:!1,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));let t=Kn(512,256,l=>{l.fillStyle="#1c1a1a",l.fillRect(0,0,512,256),l.fillStyle="#f4f1ea",l.font="bold 54px sans-serif",l.textAlign="center",l.textBaseline="middle";for(let u=0;u<8;u++){let f=u%4*128+64,h=Math.floor(u/4)*128+78;l.fillText(u+1,f,h),u===5&&l.fillRect(f-16,h+26,32,5)}}),n=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(l=>new C(...l)),s=[];for(let l of[1,-1])for(let u of[1,-1])for(let f of[1,-1])s.push([l,u,f]);let r=[[1,1,1],[-1,-1,-1],[1,1,-1],[-1,-1,1],[1,-1,1],[-1,1,-1],[-1,1,1],[1,-1,-1]],a={};r.forEach((l,u)=>{a[l.join()]=u%2===0?u/2+1:8-(u-1)/2});let o=[],c=[];wp={};for(let[l,u,f]of s){let h=n[l>0?0:1],d=n[u>0?2:3],p=n[f>0?4:5],b=new C(l,u,f).normalize();new C().subVectors(d,h).cross(new C().subVectors(p,h)).dot(b)<0&&([d,p]=[p,d]);let m=a[[l,u,f].join()],g=m-1,x=g%4*.25,y=1-Math.floor(g/4)*.5;o.push(...h.toArray(),...d.toArray(),...p.toArray()),c.push(x+.125,y-.06,x+.02,y-.47,x+.23,y-.47),wp[m]=b}Ja=new gt,Ja.setAttribute("position",new Je(o,3)),Ja.setAttribute("uv",new Je(c,2)),Ja.computeVertexNormals(),Np=new Bt({map:t,roughness:.25,metalness:.05,flatShading:!0,clearcoat:1,clearcoatRoughness:.1})}function gb(){let i=16*Ei,e=new vt,t=new Ue(ub,fb);t.castShadow=!0,e.add(t);let n=new mn(i*.86,i*.86),s=[[0,Math.PI/2,0],[0,-Math.PI/2,0],[-Math.PI/2,0,0],[Math.PI/2,0,0],[0,0,0],[0,Math.PI,0]];return mb.forEach((r,a)=>{let o=new Ue(n,db[a]);o.rotation.set(...s[a]),o.position.copy(r).multiplyScalar(i/2+.0012),e.add(o)}),e}var jc=[];function zu(i=!0){let e=jc;if(jc=[],!!e.length){if(!i||hn()===0){e.forEach(t=>Ke.remove(t)),ht();return}ti(.3,t=>e.forEach(n=>n.scale.setScalar(Math.max(.001,1-oo(t)))),()=>e.forEach(t=>Ke.remove(t)))}}function WS(i,e){let t=new Ot().setFromUnitVectors(i.clone().normalize(),new C(0,1,0));return new Ot().setFromAxisAngle(new C(0,1,0),e).multiply(t)}var op=new Map;function bb(i,e,t=512,n=192){let s=i+e;if(op.has(s))return op.get(s);let r=Kn(t,n,a=>{let o=Math.round(n*.62);a.font=`400 ${o}px "Lilita One", sans-serif`;let c=a.measureText(i).width,l=t-n*.3;c>l&&(o=Math.floor(o*l/c),a.font=`400 ${o}px "Lilita One", sans-serif`),a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.shadowColor=e,a.shadowBlur=26,a.lineWidth=n*.11,a.strokeStyle="#2a1a12",a.strokeText(i,t/2,n/2+8),a.shadowBlur=0,a.fillStyle=e,a.fillText(i,t/2,n/2+8),a.globalCompositeOperation="source-atop";let u=a.createLinearGradient(0,0,0,n);u.addColorStop(0,"rgba(255,255,255,.55)"),u.addColorStop(.5,"rgba(255,255,255,0)"),a.fillStyle=u,a.fillRect(0,0,t,n)});return op.set(s,r),r}function Ku(i,e,t,n=.5,s=1.3){if(hn()===0)return;let r=new ls(new ki({map:bb(e,t),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));r.material.color.setScalar(1.25),r.renderOrder=20,r.position.copy(i),Ke.add(r);let a=512/192;ti(s,o=>{let c=o<.25?zr(o/.25):1;r.scale.set(n*a*c,n*c,1),r.position.y=i.y+o*.45,r.material.opacity=o>.7?1-(o-.7)/.3:1},()=>{Ke.remove(r),r.material.dispose()})}Ve.roll=async(i,e,t)=>{if(!Ve.ok)return;zu(!1);let n=hn(),s=Sn&&Sn.players.find(p=>p.n===t),r=s?ju(s):new C(ut.tx,Pt,ut.tz),a=new C(Math.sin(ut.az),0,Math.cos(ut.az)),o=new C(Math.cos(ut.az),0,-Math.sin(ut.az)),c=r.clone().addScaledVector(a,.75).addScaledVector(o,.55);c.y=As(c);let l=i.map((p,b)=>{let m=e>6,g=m?.26:16*Ei,x=m?new Ue(Ja,Np):gb();m&&(x.scale.setScalar(g),x.castShadow=!0),Ke.add(x);let y=c.clone().addScaledVector(o,(b-(i.length-1)/2)*.5).addScaledVector(a,b%2*.12);y.y=As(y)+(m?g*.58:g/2);let _=m?wp[p]:mb[pb.indexOf(p)],E=WS(_,(ft(p+b,9)-.5)*2.4),M=y.clone().addScaledVector(a,1.3+b*.2).addScaledVector(o,-1.7);M.y=1.9;let v=new C(ft(b,11)-.5,.2,ft(b,12)-.5).normalize(),S=new C(1,0,0),L=13+ft(p,13)*5,P=6+ft(p,14)*3;return{m:x,start:M,end:y,qEnd:E,ax1:v,ax2:S,A1:L,A2:P,bounced:0}});jc=l.map(p=>p.m);let u=n===0?0:1.15*rn(n,.45,1.4),f=rn(Ve.power||1,.6,1.7);Ve.power=1,l.forEach(p=>{p.start.y=1.3+.45*f,p.A1*=f,p.A2*=f}),n>0&&s&&(Oi=s.n,performance.now()>ei&&(Mn="follow",Is(!1),uo(s),at.dist*=1.08));let h=[[.42,.7,.55],[.7,.87,.18],[.87,1,.05]];if(await ti(u,p=>{for(let b of l){let m;if(p<.42){let y=p/.42;m=ln(b.start.y,b.end.y,y*y)}else{m=b.end.y;for(let[y,_,E]of h)if(p>=y&&p<=_){let M=(p-y)/(_-y);m+=E*4*M*(1-M)}}let g=p>=.42?p>=.87?3:p>=.7?2:1:0;g>b.bounced&&(b.bounced=g,n>0&&window.SND&&SND.diceHit([1,.5,.25][g-1]*(b===l[0]?1:.7)),g===1&&(er(.35),St.puff.emit({at:b.end.clone().setY(Pt+.02),n:10,color:"#d8c3a0",size:.09,size1:.22,speed:1.1,up:.25,flat:1.5,grav:.3,life:.6,alpha:.55}))),b.m.position.lerpVectors(b.start,b.end,kr(Math.min(1,p*1.1))),b.m.position.y=m;let x=1-kr(p);b.m.quaternion.copy(b.qEnd).multiply(new Ot().setFromAxisAngle(b.ax1,b.A1*x)).multiply(new Ot().setFromAxisAngle(b.ax2,b.A2*x*x))}}),n>0){let p=l.reduce((b,m)=>b.add(m.end),new C).multiplyScalar(1/l.length);p.y=As(p)+.55,Ku(p,i.length>1?i.join(" + "):String(i[0]),"#ffd34a",.42,1.25),St.glow.emit({at:p.clone().setY(As(p)+.15),n:18,color:"#ffd34a",hdr:2.2,size:.07,speed:1.6,up:.9,life:.7,grav:-1})}let d=jc;Yn(2.2*Math.max(.5,n),()=>{jc===d&&zu(!0)})};Ve.coin=async(i,e)=>{if(!Ve.ok)return;let t=hn(),n=Sn&&Sn.players.find(p=>p.n===e),s=n?ju(n):new C(ut.tx,Pt,ut.tz),r=new C(Math.sin(ut.az),0,Math.cos(ut.az)),a=new C(Math.cos(ut.az),0,-Math.sin(ut.az)),o=Rs("pleine");Ke.add(o);let c=s.clone().addScaledVector(r,.7).addScaledVector(a,-.5);c.y=As(c)+ja/2;let l=c.clone().addScaledVector(r,.4);l.y=c.y+.3;let u=new Ot().setFromEuler(new Cn(i?0:Math.PI,ft(+i,21)*3,0)),f=8+Math.round(ft(+i,22)*3)*2,h=t===0?0:1.2*rn(t,.45,1.4);t>0&&n&&performance.now()>ei&&(Mn="follow",Is(!1),uo(n));let d=!1;t>0&&window.SND&&SND.coinSpin(),await ti(h,p=>{o.position.lerpVectors(l,c,kr(p));let b=Math.min(1,p/.84);o.position.y=ln(l.y,c.y,b)+2.5*4*b*(1-b)+(p>.84?.07*Math.sin((p-.84)/.16*Math.PI):0);let m=(1-kr(p))*f*Math.PI;o.quaternion.copy(u).multiply(new Ot().setFromAxisAngle(new C(1,0,.2).normalize(),m)),yn.ambient&&p<.84&&Math.random()<.6&&St.glow.emit({at:o.position.clone(),n:1,color:"#ffe7a0",hdr:1.5,size:.05,speed:.1,grav:0,life:.35}),!d&&p>=.84&&(d=!0,t>0&&window.SND&&SND.coinLand(i),t>0&&(er(.25),Yu(c.clone().setY(As(c)+.01),i?"#5fe08a":"#ff6a55",.7)))}),t>0&&Ku(c.clone().setY(As(c)+.5),i?"PLEINE !":"VIDE\u2026",i?"#5fe08a":"#ff6a55",.34,1.4),Yn(1.8*Math.max(.5,t),()=>{ti(.3,p=>o.scale.setScalar(Math.max(.001,1-p)),()=>Ke.remove(o))})};var Si=null,Xa=[];function qS(i,e){if(!Si||hn()===0)return;let t=Tt[i],n=hb(i);if(!t||!n)return;let s=t.g.position.clone().setY(t.g.position.y+.45),r=Math.min(8,Math.abs(e));for(let a=0;a<r;a++){let o=e>0,c=o?s:n.clone().add(new C((ft(a,40)-.5)*.3,0,(ft(a,41)-.5)*.2)),l=o?n.clone().add(new C((ft(a,42)-.5)*.3,0,(ft(a,43)-.5)*.2)):s.clone().add(new C(0,.4,0));Xa.push({from:c,to:l,t:-a*.06,dur:.75+ft(a,44)*.2,h:1.1+ft(a,45)*.5,col:Math.abs(e)>=5&&a===0?ku.o:ku.y,spin:new C(ft(a,46),ft(a,47),ft(a,48)).normalize(),gain:o})}Qt.has(k0)||Qt.add(k0),ht()}var O0=new ot,B0=new Ot,cp=new C,H0=new C;function k0(i){let e=0;for(let t=Xa.length-1;t>=0;t--){let n=Xa[t];if(n.t+=i,n.t>=n.dur){n.gain&&St.glow.emit({at:n.to,n:4,color:"#ffd34a",hdr:2,size:.05,speed:.8,life:.4}),Xa.splice(t,1);continue}}for(let t of Xa){let n=rn(t.t/t.dur,0,1);if(t.t<0)continue;cp.lerpVectors(t.from,t.to,oo(n)),cp.y+=Math.sin(Math.PI*n)*t.h,B0.setFromAxisAngle(t.spin,n*9);let s=t.gain?1:1-n*.6;if(H0.set(s,s,s),O0.compose(cp,B0,H0),Si.setMatrixAt(e,O0),Si.setColorAt(e,t.col),e++,e>=48)break}return Si.count=e,Si.instanceMatrix.needsUpdate=!0,Si.instanceColor&&(Si.instanceColor.needsUpdate=!0),Xa.length>0}var Gc=null;function XS(){let i=new vt;i.visible=!1,Ke.add(i);let e=a=>new qt({uniforms:{uCol:{value:Et(a).multiplyScalar(2)},uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uCol; uniform float uA; varying vec2 vUv; void main(){ float a = pow(clamp(vUv.y, 0., 1.), 1.5) * uA * .55; gl_FragColor = vec4(uCol, a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,blending:Pn,side:Jt}),t=new On(.75,2.6,24,1,!0);t.translate(0,-1.3,0),t.rotateZ(Math.PI/2);let n=new Ue(t,e("#ff2a2a")),s=new Ue(t,e("#3a7bff"));s.rotation.y=Math.PI;let r=new Ue(new yr(.07,16,12),new en({color:"#ffffff",toneMapped:!1}));i.add(n,s,r),Gc={g:i,a:n,b:s,bulb:r}}function z0(i,e,t,n=3){if(!Gc||hn()===0)return;let{g:s,a:r,b:a,bulb:o}=Gc;s.position.copy(i),s.visible=!0,r.material.uniforms.uCol.value.set(e).multiplyScalar(2),a.material.uniforms.uCol.value.set(t).multiplyScalar(2),Ni.position.copy(i).add(new C(0,.4,0));let c=0,l={};Gc.id=l,Qt.add(u=>{if(Gc.id!==l)return!1;c+=u;let f=c<.25?c/.25:c>n-.5?Math.max(0,(n-c)/.5):1;s.rotation.y+=u*7.5,r.material.uniforms.uA.value=f,a.material.uniforms.uA.value=f;let h=Math.floor(c*5)%2;return Ni.color.set(h?e:t),Ni.intensity=5*f,o.material.color.set(h?e:t).multiplyScalar(3),c>=n?(s.visible=!1,Ni.intensity=0,!1):!0})}function Gu(i,e,t=10,n=1){hn()!==0&&(Ni.position.copy(i).add(new C(0,.8,0)),Ni.color.set(e),ti(n,s=>{Ni.intensity=t*(1-s)*(1-s)},()=>{Ni.intensity=0}))}var lp=i=>Tt[i]?Tt[i].g.position.clone():new C;function hp(i,e,t,n,s,r){return Ke.add(i),i.position.copy(e),ti(s,a=>{i.position.lerpVectors(e,t,oo(a)),i.position.y+=Math.sin(Math.PI*a)*n,i.rotation.y=a*8,r&&Math.random()<.8&&St.glow.emit({at:i.position.clone(),n:1,color:r,hdr:2,size:.08,speed:.15,grav:.4,life:.45})},()=>Ke.remove(i))}Ve.event=(i,e,t)=>{if(!Ve.ok||hn()===0)return;let n=lp(e),s=$t.colors[e]||"#ffd34a",r=n.clone().setY(n.y+.9);switch(i){case"hosp":{let a=Nt.hosp,o=tn(a[0],a[1],Fi()+.55);Yn(.35,()=>{z0(o,"#ff2a2a","#ffe0e0",3.2),er(.9)});break}case"jail":{let a=Nt.comico,o=tn(a[0],a[1],Fi()+.55);Yn(.35,()=>{z0(o,"#ff2a2a","#3a7bff",3.2),er(.9)});break}case"arrive":{let a=Nt.pos[59],o=tn(a[0],a[1],Fi()+.1);Yn(.5,()=>{St.conf.burst(o,t===1?150:70,sb,t===1?1.15:.85),St.glow.emit({at:o.clone().setY(o.y+.4),n:t===1?45:25,palette:["#ffd34a","#ff7aa2","#7fd6ff"],hdr:2,size:.09,speed:3,up:1.2,spreadY:1,life:1.1,grav:-2.5}),Gu(o,"#ffd34a",5,1.4),er(.4),Ku(o.clone().setY(o.y+1.1),t===1?"1ER !":t+"E","#ffd34a",.5,1.8)}),_b(t===1?7:t===2?4:3);break}case"deliver":St.glow.emit({at:r,n:40,color:"#ffd34a",hdr:2.4,size:.08,speed:2.2,up:.9,life:.9,grav:-2}),St.conf.burst(n.clone().setY(n.y+.3),45,["#ffd34a","#ffffff",s],.7),Gu(n,"#ffd34a",4,.9);break;case"quizok":St.glow.emit({at:r,n:30,palette:["#7cf08a","#ffd34a","#ffffff"],hdr:2.3,size:.07,speed:1.8,up:1,life:.8}),Yu(n.clone().setY(Fi()+.01),"#7cf08a",.8);break;case"quizko":St.puff.emit({at:r,n:12,color:"#8d8478",size:.12,size1:.3,speed:.5,up:.8,life:.9,grav:.4,alpha:.6});break;case"buy":case"bar":{St.glow.emit({at:r,n:22,color:i==="bar"?"#ff9a3c":"#c58bff",hdr:2.2,size:.07,speed:1.4,up:1,life:.7});let a=hb(e,i==="bar"?.68:.3,i==="bar"?.13:.745);if(a){let o=i==="bar"?Rs("pleine"):Hr(Ru[t]||"O1");i!=="bar"&&o.scale.setScalar(.6),hp(o,r,a,1.4,.8,i==="bar"?"#ff9a3c":"#c58bff")}break}case"steal":{let a=lp(t).setY(n.y+.7),o=Hr("MI28");o.scale.setScalar(.55),hp(o,a,r.clone(),1.2,.7,"#ffd34a").then(()=>St.glow.emit({at:r,n:25,color:"#ffd34a",hdr:2.2,size:.07,speed:1.6,life:.7}));break}case"maurice":case"mauriceup":{let a=i==="maurice"?lp(t).setY(n.y+1.4):(jt.maurice.userData.base||n).clone(),o=Rs("vide");o.scale.setScalar(.8),hp(o,a,n.clone().setY(n.y+1.5),1,.7,"#ff7a1a");break}case"defi":St.glow.emit({at:r,n:26,palette:["#ff5a3a","#ffd34a"],hdr:2.3,size:.08,speed:1.8,up:1,life:.8}),er(.25);break}};var Ts={};Ve.houses=i=>{if(!Ve.ok)return;let e=new Map((i||[]).map(([t,n])=>[String(t),n]));for(let t of Object.keys(Ts))e.get(t)!==Ts[t].n&&(Ke.remove(Ts[t].m),Ts[t].m.geometry.dispose(),Ts[t].m.material.map.dispose(),Ts[t].m.material.dispose(),delete Ts[t]);for(let[t,n]of e){if(Ts[t]||!Nt.pos[t])continue;let s=document.createElement("canvas");s.width=256,s.height=300;let r=s.getContext("2d"),a=$t.colors[n]||"#888",o=new vr(s);o.colorSpace=Xt,o.anisotropy=Wu||1;let c=h=>{r.clearRect(0,0,256,300),r.fillStyle="#2a1a12",r.beginPath(),r.arc(128,112,108,0,Math.PI*2),r.fill(),r.fillStyle=a,r.beginPath(),r.arc(128,112,100,0,Math.PI*2),r.fill(),r.save(),r.beginPath(),r.arc(128,112,88,0,Math.PI*2),r.clip(),h?r.drawImage(h,40,24,176,176):(r.fillStyle="#fff",r.font='400 110px "Lilita One"',r.textAlign="center",r.fillText(n[0],128,150)),r.restore(),r.fillStyle="#2a1a12",r.beginPath(),r.roundRect(6,206,244,82,18),r.fill(),r.fillStyle=a,r.beginPath(),r.roundRect(12,212,232,70,14),r.fill(),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle";let d=40,p=("Chez "+n).toUpperCase();for(r.font=`400 ${d}px "Lilita One"`;r.measureText(p).width>216&&d>18;)d-=2,r.font=`400 ${d}px "Lilita One"`;r.lineWidth=6,r.strokeStyle="#2a1a12",r.strokeText(p,128,249),r.fillText(p,128,249),o.needsUpdate=!0,ht()};if(c(null),$t.photos&&$t.photos[n]){let h=new Image;h.onload=()=>c(h),h.src=$t.photos[n]}let l=new Ue(new mn(48*Ut,56*Ut),new tt({map:o,transparent:!0,roughness:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),[u,f]=Nt.pos[t];l.rotation.x=-Math.PI/2,l.position.copy(tn(u,f,Fi()+.003)),l.renderOrder=3,l.receiveShadow=!0,Ke.add(l),Ts[t]={n,m:l}}ht()};Ve.gold=i=>{if(!Ve.ok||!wn)return;if(i==null||!Nt.pos[i]){wn.visible=!1,ht();return}let e=Nt.pos[i];wn.position.copy(tn(e[0],e[1],Fi()+.004)),wn.visible=!0,ht(),hn()>0&&St.glow.emit({at:wn.position.clone().setY(wn.position.y+.4),n:30,palette:["#ffd34a","#fff2b0","#ff9a1a"],hdr:2.6,size:.07,speed:1.4,up:1,life:.9})};Ve.target=(i,e)=>{if(!Ve.ok||hn()===0||!Nt.pos[e])return;let t=Nt.pos[e];Xn.position.copy(tn(t[0],t[1],Fi()+.004)),Xn.userData.mat.color.set($t.colors[i]||"#ffffff").multiplyScalar(1.8),Xn.visible=!0,Xn.userData.name=i,Xn.userData.c=e,Xn.userData.until=performance.now()+9e3,Tp=0,ht()};var jS=new C,G0=0,up=0;function xb(i){up=Math.min(.1,Math.max(0,i-(G0||i))),G0=i,nr.value=i,Cp&&Cp(i),Br&&(Br.uniforms.uTime.value=i);for(let t of nb){let n=t.userData;t.material.opacity=(n.base+.25*Math.sin(i*n.sp+n.ph))*(.55+.6*fi.value)}for(let t of Fu){let n=t.userData;t.position.y=n.base+Math.sin(i*1.3+n.ph)*.025;let s=n.big&&Math.sin(i*13+n.ph)>.97?.55:1;t.material.color.setScalar((n.glow||1.05)*s)}for(let t of tr){let n=Tt[t];if(!(!n||!n.g.visible)){!n.hold&&Math.abs(n.g.scale.x-n.tsc)>.002&&n.g.scale.setScalar(yn.ambient?n.g.scale.x+(n.tsc-n.g.scale.x)*.12:n.tsc),n.sp.position.y=n.hy+n.lift+Math.sin(i*2.1+n.i*1.7)*.03;for(let s of n.ticks)s(i);if(ab[t]&&!n.fig3d&&RS(t),n.fig){let s=n.acts&&n.acts.run&&performance.now()<(n.runUntil||0);n.mixer&&(n.runW+=((s?1:0)-n.runW)*Math.min(1,up*9),n.acts.run.setEffectiveWeight(n.runW),n.acts.run.timeScale=1.25,n.mixer.update(up),n.runW>.01&&(ht(),Kc=!0));let a=(s?n.runYaw:Math.atan2(lt.position.x-n.g.position.x,lt.position.z-n.g.position.z)-n.g.rotation.y)-n.fig.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a)),n.fig.rotation.y+=a*(s?.3:.08),n.coin||(n.fig.scale.set(1,1+Math.sin(i*2.1+n.i*1.7)*.012,1),n.fig.rotation.z=Math.sin(i*1.3+n.i)*.018)}if(n.sp.rotation.y=Math.atan2(lt.position.x-n.g.position.x,lt.position.z-n.g.position.z)-n.g.rotation.y,n.sp.rotation.z=Math.sin(i*1.7+n.i)*.04+n.sq*.8,n.sqv||Math.abs(n.sq)>.001){let s=.016666666666666666;if(n.sqv+=(-n.sq*260-n.sqv*14)*s,n.sq+=n.sqv*s,Math.abs(n.sq)<.001&&Math.abs(n.sqv)<.01&&(n.sq=0,n.sqv=0),!n.anim){let r=1+n.sq;n.body.scale.set(1/Math.sqrt(r),r,1/Math.sqrt(r))}}}}if(jn.visible){ao.uniforms.uA.value=Math.min(1,ao.uniforms.uA.value+.05);let t=1+Math.sin(i*3)*.06;ui.scale.set(t,t,t),Ou.opacity=.65+.3*Math.sin(i*3),jn.rotation.y=i*.6}if(Xn.visible){let t=Xn.userData;t.chev.position.y=.38+Math.sin(i*5)*.06,t.chev.rotation.y=i*2,t.bring.scale.setScalar(1+.15*Math.sin(i*6));let n=Sn&&Sn.players.find(s=>s.n===t.name);(performance.now()>t.until||n&&!Tt[t.name].anim&&String(n.pos)===String(t.c))&&(Xn.visible=!1)}if(wn&&wn.visible){let t=wn.userData;t.mug.position.y=.42+Math.sin(i*2.6)*.06,t.mug.rotation.y=i*1.6,t.gring.scale.setScalar(1+.12*Math.sin(i*4)),t.gring.material.opacity=.55+.3*Math.sin(i*4),yn.ambient&&Math.random()<.3&&St.glow.emit({at:wn.position.clone().setY(wn.position.y+.5),n:1,palette:["#ffd34a","#fff2b0"],hdr:2.4,size:.05,size1:.004,speed:.35,up:1,grav:-.2,life:.8})}jt.missions.children.forEach(t=>{let n=t.userData.float;if(!n)return;t.position.y=n.y+Math.sin(i*1.8+n.ph)*.05;let s=lt.position.x-t.position.x,r=lt.position.z-t.position.z,a=lt.position.y-t.position.y;t.rotation.y=Math.atan2(s,r)+Math.sin(i*.8+n.ph)*.18,t.rotation.x=Math.min(1.25,Math.max(.35,Math.atan2(Math.hypot(s,r),Math.max(.01,a))))});let e=jt.maurice;e&&e.visible&&e.userData.base&&(e.position.copy(e.userData.base),e.position.y+=Math.sin(i*2.4)*.05,e.rotation.set(.35,i*2.2,0),yn.ambient&&Math.random()<.35&&St.glow.emit({at:e.position.clone().setY(e.position.y-.02),n:1,palette:["#ff7a1a","#ffcf3a"],hdr:2.2,size:.06,size1:.005,speed:.15,up:1,grav:1.2,life:.55}));for(let t of tr){let n=Tt[t];n&&n.mau.visible&&(n.mau.rotation.y=i*2.5,yn.ambient&&Math.random()<.25&&St.glow.emit({at:n.mau.getWorldPosition(jS).clone(),n:1,palette:["#ff7a1a","#ffcf3a"],hdr:2.2,size:.05,size1:.005,speed:.12,up:1,grav:1.2,life:.5}))}}var to=[],Yc;Ve.fx=(i,e,t)=>{if(!Ve.ok||!Yc)return;let n=performance.now(),s=/^[+-]\d+$/.test(e)?+e:null;s!==null&&qS(i,s);let r=s!==null&&to.find(o=>o.name===i&&o.num!==null&&Math.sign(o.num)===Math.sign(s)&&n-o.t0<400);if(r){r.num+=s,r.el.textContent=(r.num>0?"+":"")+r.num,r.t0=n,ht();return}let a=document.createElement("div");a.className="fx3 "+(t||""),t==="emo"&&e[0]==="<"?a.innerHTML=e:a.textContent=e,Yc.appendChild(a),to.push({el:a,name:i,num:s,t0:n}),ht()};var kc=new C;function YS(){let i=performance.now();for(let e=to.length-1;e>=0;e--){let t=to[e],n=(i-t.t0)/1700;if(n>=1){t.el.remove(),to.splice(e,1);continue}let s=Tt[t.name];if(!s)continue;kc.copy(s.g.position),kc.y+=1.6+n*.55,kc.project(lt);let r=(kc.x*.5+.5)*kn.clientWidth,a=(-kc.y*.5+.5)*kn.clientHeight,o=n<.18?zr(n/.18):1,c=n<.18?(1-n/.18)*-8:0;t.el.style.transform=`translate(${r}px,${a}px) translate(-50%,-50%) scale(${o}) rotate(${c}deg)`,t.el.style.opacity=n>.72?(1-n)/.28:1}}function KS(i="#bf9c6a"){return Kn(256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);let s=(r=>()=>(r=r*16807%2147483647)/2147483647)(11);for(let r=0;r<n;r+=16){let a=r/16%2?0:14;for(let o=-a;o<t;o+=28+s()*8){let c=52+s()*22;e.fillStyle=`hsl(${32+s()*8},${28+s()*14}%,${c}%)`,e.fillRect(o+1.5,r+1.5,26,13)}e.fillStyle="rgba(70,55,40,.35)",e.fillRect(0,r,t,1.5)}for(let r=0;r<90;r++)e.fillStyle=`rgba(${s()<.5?"60,70,40":"40,30,20"},${.05+s()*.12})`,e.beginPath(),e.arc(s()*t,s()*n,2+s()*9,0,7),e.fill()})}function no(i,e,t,n={}){let s=i.clone();return s.wrapS=s.wrapT=Ci,s.repeat.set(e,t),s.needsUpdate=!0,new tt({map:s,roughness:.92,...n})}function V0(i,e,t){let n=new vt,s=new Ue(new qe(i,e,i),no(t,1,e/i*1.1));s.position.y=e/2,n.add(s);let r=i*.26,a=new Ue(new qe(i*1.12,r,i*1.12),no(t,1.1,.3));a.position.y=e+r/2-.004,n.add(a);let o=new qe(i*.2,i*.16,i*.2),c=no(t,.3,.25);for(let u=0;u<4;u++)for(let f of[-1,1]){let h=-i*.45+u*i*.3;for(let[d,p]of[[h,f*i*.46],[f*i*.46,h]]){let b=new Ue(o,c);b.position.set(d,e+r+i*.07,p),n.add(b)}}let l=new tt({color:"#2a2018",roughness:1});for(let u=0;u<3;u++)for(let[f,h,d]of[[0,i/2+.001,0],[i/2+.001,0,Math.PI/2]]){let p=new Ue(new mn(i*.1,i*.32),l);p.position.set(f,e*(.35+u*.2),h),p.rotation.y=d,n.add(p)}return n.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),n}function W0(i,e,t,n){let s=new On(Math.SQRT1_2,1,4,1);s.rotateY(Math.PI/4),s.scale(i,t,e),s.translate(0,t/2,0);let r=new Ue(s,new tt({color:n,roughness:.8,flatShading:!0}));return r.castShadow=!0,r}function JS(i,e){let t=new vt,n=Zi(i,e);t.position.copy(tn(i,e,Pt-.01)),Ke.add(t);let s=KS(),r=[],a=.27;for(let x=0;x<14;x++){let y=x/14*Math.PI*2,_=a*(1+.18*Math.sin(x*1.7)+.1*Math.cos(x*3.1));r.push(new Ee(Math.cos(y)*_*1.25,Math.sin(y)*_*.8))}let o=new Ii(r),c=new Vs(r.map(x=>x.clone().multiplyScalar(.9)).reverse());o.holes.push(c);let l=new Ws(o,{depth:.055,bevelEnabled:!1});l.rotateX(-Math.PI/2);let u=new Ue(l,no(s,6,.7));u.castShadow=!0,u.receiveShadow=!0,t.add(u);let f=new Ue(new tc(new Ii(r.map(x=>x.clone().multiplyScalar(.9)))),new tt({color:"#7c8c4a",roughness:1}));f.rotation.x=-Math.PI/2,f.position.y=.03,f.receiveShadow=!0,t.add(f);let h=V0(.13,.44,s);h.position.set(.13,.03,-.02),t.add(h);let d=V0(.1,.36,s);d.position.set(-.16,.03,.01),d.rotation.y=.12,t.add(d);let p=new Ue(new qe(.16,.07,.09),no(s,1.4,.6));p.position.set(-.02,.065,.05),p.castShadow=!0,p.receiveShadow=!0,t.add(p);let b=W0(.18,.11,.06,"#9a4a32");b.position.set(-.02,.1,.05),t.add(b);let m=new Ue(new qe(.08,.05,.07),no(s,.8,.5));m.position.set(.02,.055,-.1),m.castShadow=!0,t.add(m);let g=W0(.1,.09,.045,"#a65535");return g.position.set(.02,.08,-.1),t.add(g),t.userData={base:n},t}function ZS(){return Kn(1024,512,(i,e,t)=>{i.fillStyle="#d9d0bd",i.fillRect(0,0,e,t);let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,.08)"),n.addColorStop(1,"rgba(60,50,40,.15)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#c9b48f",i.fillRect(0,0,26,t),i.fillRect(e-26,0,26,t);for(let s=0;s<t;s+=26)i.fillStyle="rgba(120,100,70,.25)",i.fillRect(0,s,26,2),i.fillRect(e-26,s,26,2);i.fillStyle="#c6b38e",i.fillRect(0,176,e,10),i.fillRect(0,326,e,8);for(let[s,r]of[[40,120],[196,116]])for(let a=0;a<6;a++){let o=74+a*150;i.fillStyle="#b9a47e",i.fillRect(o-7,s-7,82,r+14),i.fillStyle="#f4f1ea",i.fillRect(o,s,68,r*.52);for(let c=0;c<7;c++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(o,s+c*r*.075,68,2);i.fillStyle="#3c4652",i.fillRect(o+4,s+r*.52,60,r*.46),i.fillStyle="#e8e4da",i.fillRect(o+32,s+r*.52,4,r*.46),i.fillStyle="#2d2a28",i.fillRect(o-4,s+r-12,76,10);for(let c=0;c<9;c++)i.fillStyle=["#e6334a","#ff6f8a","#cf2140","#3f8f3a"][(c+a)%4],i.beginPath(),i.arc(o+2+c*8,s+r-14+c%2*3,6,0,7),i.fill()}i.fillStyle="#e9e1cf",i.fillRect(300,160,424,34),i.strokeStyle="#8a7350",i.lineWidth=3,i.strokeRect(300,160,424,34),i.fillStyle="#5a4630",i.font='700 26px Georgia, "Times New Roman", serif',i.textAlign="center",i.textBaseline="middle",i.fillText("GRAND HOTEL MAURY",512,178),i.fillStyle="#2f3338",i.fillRect(0,336,e,34);for(let[s,r,a]of[[150,220,"Grand Caf\xE9"],[512,260,"GRAND HOTEL MAURY"],[874,220,"Grand Caf\xE9"]])i.fillStyle="#6d5878",i.fillRect(s-r/2,339,r,28),i.fillStyle="#ffffff",i.font=s===512?"700 18px Georgia, serif":"italic 700 22px Georgia, serif",i.fillText(a,s,354);i.fillStyle="#2b2a2a",i.fillRect(0,370,e,t-370);for(let s=0;s<7;s++){let r=30+s*140,a=i.createLinearGradient(0,380,0,t);a.addColorStop(0,"#f6c66b"),a.addColorStop(1,"#a8652a"),i.fillStyle=a,i.fillRect(r,384,110,t-394),i.fillStyle="rgba(40,30,20,.6)",i.fillRect(r+53,384,4,t-394),i.fillRect(r,430,110,3)}})}function $S(){return Kn(256,512,(i,e,t)=>{i.fillStyle="#d3c9b4",i.fillRect(0,0,e,t);for(let n of[50,200])i.fillStyle="#b9a47e",i.fillRect(90,n-6,76,120),i.fillStyle="#f4f1ea",i.fillRect(96,n,64,60),i.fillStyle="#3c4652",i.fillRect(100,n+60,56,50);i.fillStyle="#2f3338",i.fillRect(0,336,e,34),i.fillStyle="#2b2a2a",i.fillRect(0,370,e,t-370)})}function QS(i,e,t,n){let s=i/2,r=e/2,a=s-n,o=r-n,c=[[-s,0,-r],[s,0,-r],[s,0,r],[-s,0,r],[-a,t,-o],[a,t,-o],[a,t,o],[-a,t,o]],l=[[3,2,6,7],[2,1,5,6],[1,0,4,5],[0,3,7,4],[7,6,5,4]],u=[];for(let[h,d,p,b]of l)for(let m of[h,d,p,h,p,b])u.push(...c[m]);let f=new gt;return f.setAttribute("position",new Je(u,3)),f.computeVertexNormals(),f}function eE(i,e,t){let n=new vt;n.position.copy(tn(i,e,Pt-.004)),n.rotation.y=qi.degToRad(t),Ke.add(n);let s=.48,r=.2,a=.22,o=new tt({map:ZS(),roughness:.85}),c=new tt({map:$S(),roughness:.85}),l=new tt({color:"#cfc4ad",roughness:.9}),u=new Ue(new qe(s,a,r),[c,c,l,l,o,l]);u.position.y=a/2,n.add(u);let f=new tt({color:"#4b5059",roughness:.55,metalness:.15,flatShading:!0}),h=new Ue(QS(s+.01,r+.01,.085,.045),f);h.position.y=a,n.add(h);let d=new tt({color:"#e9e3d6",roughness:.7}),p=new tt({color:"#39424d",roughness:.25,metalness:.3,emissive:"#ffb04a",emissiveIntensity:0});for(let M=0;M<5;M++){let v=-s/2+.06+M*(s-.12)/4,S=new Ue(new qe(.04,.045,.035),d);S.position.set(v,a+.04,r/2-.02),n.add(S);let L=new Ue(new mn(.026,.03),p);L.position.set(v,a+.038,r/2-.002),n.add(L);let P=new Ue(new _t(0,.03,.022,4,1),f);P.rotation.y=Math.PI/4,P.scale.set(1,1,.7),P.position.set(v,a+.073,r/2-.02),n.add(P)}for(let M of[-s/2+.03,s/2-.03]){let v=new Ue(new qe(.028,.07,.05),new tt({color:"#a39274",roughness:.9}));v.position.set(M,a+.07,0),n.add(v)}let b=new Ue(new qe(s+.02,.012,.05),new tt({color:"#4a5058",roughness:.4,metalness:.3}));b.position.set(0,a*.3,r/2+.022),n.add(b);let m=new Ue(new qe(.012,.09,.03),new tt({color:"#24302a",emissive:"#ffd34a",emissiveIntensity:0}));m.position.set(s/2-.005,a*.62,r/2+.02),n.add(m);let g=new tt({color:"#a2968a",roughness:.8}),x=new tt({color:"#3b3833"});for(let M=0;M<4;M++){let v=new vt;v.position.set(-s/2+.07+M*(s-.14)/3,0,r/2+.085);let S=new Ue(new On(.058,.022,4),g);S.rotation.y=Math.PI/4,S.position.y=.086,v.add(S);let L=new Ue(new _t(.003,.003,.085,5),x);L.position.y=.042,v.add(L);let P=new Ue(new _t(.016,.016,.02,8),new tt({color:"#25252a",roughness:.5}));P.position.set(.03,.01,.015),v.add(P),n.add(v)}let y=Kn(256,320,(M,v,S)=>{M.fillStyle="#8a5a32",M.fillRect(0,0,v,S),M.fillStyle="#25302b",M.fillRect(14,14,v-28,S-28),M.textBaseline="middle",M.textAlign="center",M.fillStyle="#ffe27a",M.font='400 42px "Lilita One", sans-serif',M.fillText("ARRIV\xC9E",v/2,58),M.fillStyle="rgba(255,255,255,.5)",M.fillRect(40,88,v-80,3),M.font='400 40px "Lilita One", sans-serif',[["1er","+20"],["2e","+12"],["3e","+6"],["4e","+3"]].forEach(([L,P],O)=>{let X=124+O*50;M.textAlign="left",M.fillStyle="#f2efe6",M.fillText(L,40,X),M.textAlign="right",M.fillStyle="#9be07a",M.fillText(P,v-40,X)})}),_=new tt({map:y,roughness:.8}),E=new vt;for(let M of[-1,1]){let v=new Ue(new mn(.064,.08),_);v.position.set(0,.038,M*.012),v.rotation.x=M*.26,M<0&&(v.rotation.y=Math.PI),E.add(v)}return E.position.set(-s/2+.03,0,r/2+.045),E.rotation.y=.5,n.add(E),n.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),Ji.cafeGlass=[p,m.material],n}var wu=[],q0={mercadial:.6},tE={quad:"#8d6d49"},Ap={},vb={mairie:"MAIRIE",piscine:"PISCINE",vgym:"VIEUX GYMNASE",ngym:"NOUVEAU GYMNASE",lycee:"LYC\xC9E JEAN LUR\xC7AT",college:"COLL\xC8GE JEAN LUR\xC7AT",shopi:"SHOPI",spar:"SPAR",stade:"STADE MUNICIPAL",tennis:"TENNIS CLUB",halle:"MARCH\xC9 DU DIMANCHE",jardin:"JARDIN PUBLIC",mercadial:"PLACE DU MERCADIAL",quad:"LE QUAD DE GARO"},nE={mairie:["#f4ecd8","#3b2a1c"],piscine:["#1f8fd6","#ffffff"],vgym:["#2f6fb3","#ffffff"],ngym:["#f08a3c","#ffffff"],lycee:["#2d3a4a","#ffd166"],college:["#7a2e3a","#ffe8c2"],shopi:["#7d3fb8","#ffffff"],spar:["#2f8f4e","#ffffff"],stade:["#c8343a","#ffffff"],tennis:["#2f7a4a","#ffffff"],halle:["#b8502f","#fff3d6"],jardin:["#2f5a3a","#ffffff"],mercadial:["#2a4c8c","#ffffff"],quad:["#c8322a","#ffffff"]},Za={spar:["img/spar_logo.webp?v=1",1280/204]};function iE(i){let t={},n=Kn(1024,1024,(s,r)=>{s.font='400 40px "Lilita One", sans-serif',s.textBaseline="middle",s.textAlign="center",i.filter(o=>!Za[o]).forEach((o,c)=>{let l=vb[o],[u,f]=nE[o]||["#333","#fff"],h=Math.min(r-8,s.measureText(l).width+44),d=c*64;s.fillStyle=u,s.fillRect(0,d+2,h,60),s.strokeStyle="rgba(0,0,0,.35)",s.lineWidth=4,s.strokeRect(2,d+4,h-4,56),s.fillStyle=f,s.fillText(l,h/2,d+32+2,h-30),t[o]={u0:0,u1:h/r,v0:1-(d+64)/1024,v1:1-d/1024,ar:h/64}});let a=i.filter(o=>!Za[o]).length*64;i.filter(o=>Za[o]).forEach(o=>{let[c,l]=Za[o],u=128,f=Math.min(r,Math.round(u*l)),h=a;a+=u,s.fillStyle="#ffffff",s.fillRect(0,h,f,u),t[o]={u0:0,u1:f/r,v0:1-(h+u)/1024,v1:1-h/1024,ar:f/u};let d=new Image;d.onload=()=>{s.drawImage(d,0,h,f,u),n&&(n.needsUpdate=!0)},d.src=c})});return n.anisotropy=Wu||4,{tex:n,rows:t}}function sE(){let i=Dt&&Dt.places;if(!i||!i.length)return;let e={solid:[],glass:[],water:[],sign:[],fall:[],pool:[],metal:[]},t=null,n=iE(i.map(N=>N[0]).filter(N=>vb[N])),s=new ot,r=new ot,a=new Ot,o=new C,c=new Cn,l=new C(1,1,1),u=(N,D)=>{let B=Et(D),H=N.attributes.position.count,z=new Float32Array(H*3);for(let W=0;W<H;W++)z[W*3]=B.r,z[W*3+1]=B.g,z[W*3+2]=B.b;return N.setAttribute("color",new Ct(z,3)),N},f=(N,D,B,H,z,W,U=0,k=0,J=0)=>{let Q=D.index?D.toNonIndexed():D;return Q!==D&&D.dispose(),N!=="sign"&&N!=="fall"&&N!=="pool"&&Q.deleteAttribute("uv"),r.compose(o.set(H,z,W),a.setFromEuler(c.set(k,U,J,"YXZ")),l),r.premultiply(s),Q.applyMatrix4(r),B&&u(Q,B),e[N].push(Q),Q},h=(N,D,B,H,z,W,U,k=0,J="solid")=>f(J,new qe(N,D,B),H,z,W+D/2,U,k),d=(N,D,B,H,z,W,U,k,J="solid",Q=0,ce=Math.PI*2,ee=0)=>f(J,new _t(N,D,B,H,1,!1,Q,ce),z,W,U+B/2,k,ee),p=(N,D,B,H,z)=>f("solid",new ri(N,0),D,B,H,z,B*1.7+z),b=(N,D)=>{let B=new gt;return B.setAttribute("position",new Je(N,3)),B.computeVertexNormals(),f("solid",B,D,0,0,0)},m=(N,D,B,H,z,W,U,k="gable",J=0)=>{let Q=N/2,ce=D/2,ee=k==="hip"?Math.max(0,Q-ce*.9):Q,be=[],Te=(he,Oe,te,ne)=>be.push(...he,...Oe,...te,...he,...te,...ne);k==="shed"?(Te([-Q,0,ce],[Q,0,ce],[Q,B,-ce],[-Q,B,-ce]),be.push(-Q,0,ce,-Q,B,-ce,-Q,0,-ce,Q,0,ce,Q,0,-ce,Q,B,-ce),Te([-Q,0,-ce],[Q,0,-ce],[Q,B,-ce],[-Q,B,-ce].slice())):(Te([-Q,0,ce],[Q,0,ce],[ee,B,0],[-ee,B,0]),Te([Q,0,-ce],[-Q,0,-ce],[-ee,B,0],[ee,B,0]),be.push(Q,0,ce,Q,0,-ce,ee,B,0,-Q,0,-ce,-Q,0,ce,-ee,B,0));let fe=new gt;return fe.setAttribute("position",new Je(be,3)),fe.computeVertexNormals(),f("solid",fe,H,z,W,U,J)},g=(N,D,B,H,z,W=0)=>{let U=n.rows[N];if(!U)return;let k=new mn(D*U.ar,D),J=k.attributes.uv;for(let Q=0;Q<J.count;Q++)J.setXY(Q,J.getX(Q)?U.u1:U.u0,J.getY(Q)?U.v1:U.v0);f("sign",k,null,B,H,z,W)},x=(N,D,B=1,H="#4a8a3c")=>{h(.5*B,2*B,.5*B,"#6b4a2f",N,0,D),p(1.9*B,H,N,2.9*B,D),p(1.2*B,H,N+.9*B,2.3*B,D+.4*B)},y=(N,D,B,H,z,W=0)=>h(H,z,.35,null,N,D,B,W,"glass"),_=(N,D,B,H,z,W,U,k)=>{let J=new Ta(1,1),Q=J.attributes.position;for(let ce=0;ce<Q.count;ce++){let ee=Q.getX(ce),be=Q.getY(ce),Te=Q.getZ(ce),fe=1+.22*Math.sin(ee*3.1+k)*Math.cos(be*2.7+k*1.3)+.12*Math.sin(Te*4.3+k*2.1);Q.setXYZ(ce,ee*N*fe,be*D*fe,Te*B*fe)}return J.computeVertexNormals(),f("solid",J,H,z,W,U,k*.7)},E=(N,D,B,H,z,W,U,k,J)=>{let Q=N/2,ce=D/2,ee=Q-H,be=ce-H,Te=[],fe=(Oe,te,ne,se)=>Te.push(...Oe,...te,...ne,...Oe,...ne,...se);fe([-Q,0,ce],[Q,0,ce],[ee,B,be],[-ee,B,be]),fe([Q,0,-ce],[-Q,0,-ce],[-ee,B,-be],[ee,B,-be]),fe([Q,0,ce],[Q,0,-ce],[ee,B,-be],[ee,B,be]),fe([-Q,0,-ce],[-Q,0,ce],[-ee,B,be],[-ee,B,-be]);let he=new gt;he.setAttribute("position",new Je(Te,3)),he.computeVertexNormals(),f("solid",he,W,U,k,J),m(N-2*H,D-2*H,z,W,U,k+B,J,"hip")},M=(N,D,B,H,z,W,U=0,k="solid")=>f(k,new _t(N,N,D,8,1,!1,Math.PI/2,Math.PI),B,H,z,W,U,Math.PI/2),v={eglise(){let N="#dcbc85",D="#cdaa73",B="#8a4b35",H="#5f6964";h(30,.5,20,"#d9cdb3",0,-.4,0),h(20,8.5,9.5,N,-2,0,-2),m(20.8,10.4,3.4,B,-2,8.5,-2),h(17,4.6,4,D,-3.5,0,4.75),m(17.6,4.6,1.9,"#9a5638",-3.5,4.6,4.85,"shed"),d(4.4,4.4,7,10,D,-12,0,-2,"solid",Math.PI,Math.PI),f("solid",new On(4.9,2.8,10,1,!1,Math.PI,Math.PI),B,-12,8.4,-2);let z=11.8,W=-2;h(7.6,19,7.6,N,z,0,W),h(8.2,.6,8.2,D,z,12.6,W),h(8.6,.9,8.6,"#e6cfa0",z,19,W);for(let[U,k,J]of[[3.85,0,Math.PI/2],[-3.85,0,Math.PI/2],[0,3.85,0],[0,-3.85,0]])h(2.4,3.2,.3,"#2b2420",z+U,14.4,W+k,J),M(1.2,.3,"#2b2420",z+U,17.6,W+k,J);h(.3,5.2,3.2,"#2b2420",z+3.85,0,W),M(1.6,.32,"#2b2420",z+3.86,5.2,W,Math.PI/2),f("solid",new On(4.3,10.5,8),H,z,19.9+5.25,W,Math.PI/8);for(let U of[-1,1])for(let k of[-1,1])f("solid",new On(.75,2.6,6),H,z+U*3.5,19.9+1.3,W+k*3.5);h(.35,2.4,.35,"#3a3330",z,30.4,W),h(1.4,.32,.32,"#3a3330",z,31.8,W);for(let U of[-10.5,-6,-1.5,3])y(U,1.3,6.8,1.1,2.3),M(.55,.35,null,U,3.6,6.8,0,"glass");for(let U of[-9.5,-4,1.5,6])y(U,6.8,2.8,1,1.2),y(U,3.4,-6.8,1.2,3.2),M(.6,.35,null,U,6.6,-6.8,0,"glass");x(-10,8.6,.9,"#6b3a4a"),x(-3,8.8,.9),x(4,8.6,.9,"#6b3a4a")},quad(){let N="#d0322a",D="#a82720",B="#1d1e21",H="#3a3e44",z="#a7adb4",W="#6d4c2e";h(21,.6,12.4,"#a07e57",0,-.45,0),h(21.6,.3,13,"#8a6b48",0,-.5,0);for(let k of[-2.5,2.5])for(let J=0;J<7;J++)h(2.2,.03,.9,"#86664a",-9+J*3,.15,k+Math.sin(J)*.3,.1*Math.sin(J*2));for(let k=0;k<9;k++)_(.35+k%3*.12,.2,.3,["#b9ad98","#9d927f","#c7bca6"][k%3],-9.5+k*2.3,.15,(k%2?5.4:-5.5)+k%3*.2,k);let U=(k,J,Q,ce,ee,be=0,Te=0,fe=0)=>f("solid",k,J,Q,ce+.15,ee,be,Te,fe);for(let[k,J]of[[3.3,2.45],[3.3,-2.45],[-3.1,2.45],[-3.1,-2.45]]){U(new _t(1.3,1.3,1.15,16),B,k,1.3,J,0,Math.PI/2),U(new _t(.68,.68,1.2,10),z,k,1.3,J,0,Math.PI/2),U(new _t(.25,.25,1.24,6),H,k,1.3,J,0,Math.PI/2);for(let Q=0;Q<14;Q++){let ce=Q/14*Math.PI*2;U(new qe(.34,.24,1.2),"#151517",k+Math.cos(ce)*1.32,1.3+Math.sin(ce)*1.32,J,0,0,ce+Math.PI/2)}U(new ri(.28,0),W,k+.6,.55,J+(J>0?.5:-.5))}U(new qe(7.4,.45,2.2),H,0,1.45,0),U(new qe(2,1.15,1.7),"#555a61",.1,1.55,0),U(new _t(.35,.35,1.9,8),z,.1,2.1,0,0,Math.PI/2);for(let[k,J]of[[2.2,3.3],[-2,-3.1]])for(let Q of[-1,1])U(new qe(.18,.18,2.2),B,(k+J)/2,1.3,Q*1.3,0,0,0),U(new _t(.13,.13,1.4,6),"#e0b72e",J+(k>0?-.45:.45),2.1,Q*1.55,0,0,k>0?.35:-.35);for(let k of[-1,1])U(new qe(2,.14,.95),"#2a2c30",-.1,1.75,k*1.65);U(new _t(.22,.26,2.4,8),z,-3.4,2.15,-1.3,0,0,Math.PI/2-.1),U(new _t(.15,.15,.3,8),B,-4.65,2.25,-1.3,0,0,Math.PI/2),U(new qe(3,.42,5.9),N,3.25,2.75,0,0,0,.08);for(let k of[-1,1])U(new qe(2.6,.9,.35),D,3.3,2.45,k*2.85,0,0,.1);U(new qe(1.5,1.05,2.7),N,4.6,2.2,0,0,0,-.35);for(let k of[-1,1])U(new qe(.2,.42,.62),"#fff4c8",5.28,2.35,k*.75,0,0,-.35),h(.15,.38,.55,null,5.33,2.18,k*.75,0,"glass");U(new qe(3.1,.42,5.9),N,-3.15,2.75,0,0,0,-.06);for(let k of[-1,1])U(new qe(2.7,.9,.35),D,-3.15,2.45,k*2.85,0,0,-.08);U(new qe(2.5,1.15,2.1),N,1,2.75,0,0,0,-.1),U(new qe(.9,.2,1.4),B,1.1,3.4,0,0,0,-.1),U(new qe(3.2,.55,1.7),B,-1.25,3.05,0),U(new qe(3.1,.2,1.8),"#2b2b2e",-1.25,2.85,0);for(let[k,J]of[[-3.6,1.2],[3.6,-1.3],[-2.6,-2.6],[2.8,2.7]])U(new qe(.5,.12,.4),W,k,2.98,J);for(let k of[3.4,-3.3]){for(let J of[-1,1])U(new qe(2.2,.12,.12),B,k,3.15,J*1.9);for(let J of[-1.05,0,1.05])U(new qe(.12,.12,3.9),B,k+J,3.15,0);for(let[J,Q]of[[-.9,-1],[-.9,1],[.9,-1],[.9,1]])U(new qe(.12,.45,.12),B,k+J,2.85,Q*1.9)}for(let k of[-1,1])U(new qe(.14,1.2,.14),B,5.55,1.75,k*.95,0,0,-.25);U(new qe(.14,.14,2.1),B,5.7,2.35,0),U(new qe(.14,.14,2.1),B,5.45,1.3,0);for(let k of[-1,1])U(new qe(.12,.25,.45),"#ff3b30",-4.72,2.62,k*2.2);for(let[k,J]of[[3.25,.08],[-3.15,-.06]])for(let Q of[-1,1])U(new qe(2.4,.1,.05),"#f4f1ea",k,2.55,Q*3.04,0,0,J);U(new _t(.13,.13,1.6,6),H,2.05,3.55,0,0,0,.32),U(new qe(.16,.16,3.4),z,1.8,4.3,0),U(new qe(.5,.2,.2),z,1.95,4.22,0);for(let k of[-1,1])U(new _t(.14,.14,.7,6),B,1.8,4.3,k*1.75,0,Math.PI/2),U(new _t(.03,.03,.7,4),B,1.75,4.65,k*1.35,0,0,.2),U(new qe(.06,.22,.38),H,1.68,5,k*1.4);U(new qe(.7,.55,1.1),N,2.2,4,0,0,0,-.2),h(.1,.3,.7,null,2.58,4,0,0,"glass"),h(2.2,1.9,2.2,"#b07a45",-7.2,0,3.4,.3);for(let k of[.1,.9,1.7])h(2.28,.18,2.28,"#8d5c31",-7.2,k,3.4,.3);f("solid",new qe(2.9,.18,.3),"#8d5c31",-7.2,1.05,3.4+.05,.3,0,.72),p(.62,"#f2c230",-7.2,2.4,3.4),h(.62,.2,.5,"#2a2c30",-6.95,2.3,3.75,.3),h(1.1,1.4,.7,"#c62a22",-7.4,0,-3.6,-.2),h(.25,.3,.25,"#d9b23a",-7.6,1.4,-3.6,-.2),h(.6,.15,.14,"#c62a22",-7.25,1.55,-3.6,-.2),d(.08,.08,2.4,5,"#6b4a2f",8.4,0,4.6),g("quad",.55,8.4,2.55,4.68,0)},mercadial(){let N="#dccfb2",D="#cbb998",B="#a8917a",H="#cdb48a",z="#4a3324",W="#c98a63",U="#efe6d4",k="#f3f0ea",J="#9a5d45",Q="#5d646f",ce="#23262b";h(50.4,.7,38.4,"#b5a283",0,-.7,0);let ee=(se,ve,I,we,Ne,Ie,ie,Be,Fe=!0)=>{let Ce=ie.map(()=>[]),A=.07,T=Be,K=()=>(T=T*16807%2147483647)/2147483647;for(let ye=0,de=ve;de<we-.01;ye++,de+=Ie){let Me=Fe&&ye%2?Ne/2:0;for(let Pe=se-Me;Pe<I-.01;Pe+=Ne){let ue=Math.max(se,Pe)+A/2,me=Math.min(I,Pe+Ne)-A/2,He=de+A/2,F=Math.min(we,de+Ie)-A/2;if(me-ue<.08||F-He<.08)continue;let ge=.02+K()*.03;Ce[Math.floor(K()*ie.length)].push(ue,ge,He,ue,ge,F,me,ge,F,ue,ge,He,me,ge,F,me,ge,He)}}Ce.forEach((ye,de)=>{ye.length&&b(ye,ie[de])})},be=["#e4d9c2","#dbcfb4","#e9e0cc","#d3c6a9","#ded2b9"],Te=["#a8917a","#9a846e","#b49e85","#8e7965","#a38a70"];ee(-24.2,-12.5,13.7,15.6,1.3,.65,be,7),ee(17.1,-12.5,24.2,15.6,1.3,.65,be,11),ee(13.7,-12.5,17.1,15.6,.6,.6,Te,13),ee(-24.2,15.6,24.2,19.2,.6,.6,Te,17),ee(-24.2,-19.2,24.2,-12.5,.6,.6,Te,19);let fe=(se,ve,I)=>{let we=Math.cos(I),Ne=Math.sin(I);return(Ie,ie)=>[se+we*Ie+Ne*ie,ve-Ne*Ie+we*ie]},he=se=>{let{x:ve,z:I,w:we,d:Ne,ry:Ie=0,H:ie,wall:Be,gH:Fe=0,gC:Ce=H,rh:A=3.2,rc:T=J,rk:K="gable",cols:ye=2,rows:de=2,shut:Me=k,tim:Pe=null,jet:ue=0,dorm:me=0,chim:He=0,awn:F=0,bal:ge=!1,shop:$=!0,arches:Se=0}=se,_e=fe(ve,I,Ie),Re=Ne/2;if(Fe){let[je,Le]=_e(0,0);h(we,Fe,Ne,Ce,je,0,Le,Ie)}{let[je,Le]=_e(0,ue/2);h(we,ie-Fe,Ne+ue,Be,je,Fe,Le,Ie),m(we+.7,Ne+ue+.8,A,T,je,ie,Le,K,Ie)}let Ge=Fe,it=(ie-Ge)/de,De=Math.min(1.15,we/ye*.42),st=[];for(let je=0;je<de;je++)for(let Le=0;Le<ye;Le++){let Ze=-we/2+(Le+.5)*we/ye,bt=Ge+je*it+it*.24,Ht=it*.52;st.push(Ze);let[di,$i]=_e(Ze,Re+ue);if(y(di,bt,$i,De,Ht,Ie),Me)for(let fo of[-1,1]){let[Gr,el]=_e(Ze+fo*(De/2+.27),Re+ue+.13);h(.48,Ht,.1,Me,Gr,bt,el,Ie)}}if(Pe){let je=Re+ue+.07,Le=Math.max(2,Math.round(we/1.15));for(let Ze=0;Ze<=Le;Ze++){let[bt,Ht]=_e(-we/2+Ze*we/Le,je);h(.17,ie-Ge,.1,Pe,bt,Ge,Ht,Ie)}for(let Ze=0;Ze<=de;Ze++){let[bt,Ht]=_e(0,je);h(we+.1,.2,.12,Pe,bt,Ge+Ze*it-.1,Ht,Ie)}for(let Ze=0;Ze<de;Ze++)for(let bt=0;bt<Le;bt++){let Ht=-we/2+(bt+.5)*we/Le,di=we/Le;if(st.some(Gr=>Math.abs(Gr-Ht)<di*.55+De/2))continue;let[$i,fo]=_e(Ht,je);f("solid",new qe(Math.hypot(di,it)*.97,.15,.09),Pe,$i,Ge+(Ze+.5)*it,fo,Ie,0,Math.atan2(it,di)*((bt+Ze)%2?1:-1))}if(ue)for(let Ze=0;Ze<=Le;Ze++){let[bt,Ht]=_e(-we/2+Ze*we/Le,Re+ue/2);f("solid",new qe(.18,.5,ue+.1),Pe,bt,Ge-.2,Ht,Ie,.6)}}if(Fe&&$){let je=Math.max(1,Math.round(we/3.2));for(let Le=0;Le<je;Le++){let Ze=-we/2+(Le+.5)*we/je,[bt,Ht]=_e(Ze,Re);if(Le<Se){y(bt,.3,Ht,1.4,1.6,Ie),M(.7,.36,null,bt,1.9,Ht,Ie,"glass");continue}if(y(bt,.2,Ht,Math.min(2.2,we/je*.7),Fe*.72,Ie),Le<F){let[di,$i]=_e(Ze,Re+.55);f("solid",new qe(Math.min(2.4,we/je*.8),.08,1.1),"#f6f3ec",di,Fe*.82,$i,Ie,.45)}}}for(let je=0;je<me;je++){let Le=-we/2+(je+.5)*we/me,[Ze,bt]=_e(Le,Re+ue-1.1);h(1.2,1.1,1.3,Be,Ze,ie+.1,bt,Ie),m(1.5,1.6,.7,T,Ze,ie+1.2,bt,"gable",Ie+Math.PI/2);let[Ht,di]=_e(Le,Re+ue-.45);y(Ht,ie+.3,di,.6,.65,Ie)}for(let je=0;je<He;je++){let[Le,Ze]=_e(-we*.3+je*we*.6,-Ne*.15);h(.75,A+1.3,.9,"#b9a07c",Le,ie,Ze,Ie)}if(ge){let[je,Le]=_e(0,Re+.45),Ze=Ge+it*.02;h(we*.82,.14,.9,"#cdb795",je,Ze,Le,Ie);let[bt,Ht]=_e(0,Re+.88);h(we*.82,.55,.05,"#eeeeea",bt,Ze+.14,Ht,Ie),h(we*.84,.07,.1,"#eeeeea",bt,Ze+.68,Ht,Ie)}return _e};he({x:-11.5,z:-15.5,w:5,d:7,H:9.5,wall:"#dac7a4",cols:2,rows:3,gH:2.8,gC:"#cbb58f",rc:Q,rh:3});let Oe=he({x:-5.2,z:-15.5,w:7.6,d:7,H:11,wall:"#d6bb88",gH:3,gC:"#c9a874",cols:3,rows:3,rc:Q,rk:"hip",rh:3.8,dorm:2,chim:2,awn:2,bal:!0});he({x:1.6,z:-15.5,w:6.4,d:7,H:8.2,wall:W,gH:3,gC:"#b9a283",tim:z,jet:.55,cols:2,rows:2,shut:"#6d4a36",rk:"hip",rh:3.3,dorm:1}),he({x:8.4,z:-15.5,w:7.2,d:7,H:9.2,wall:U,gH:2.7,tim:z,cols:3,rows:2,rh:3.2}),he({x:14.4,z:-15.5,w:4.8,d:7,H:8.6,wall:"#e8dcc6",gH:2.7,tim:z,cols:2,rows:2,rh:3});{let[se,ve]=Oe(3.9,3.6);g("mercadial",.55,se+.25,4.1,ve,0)}he({x:-21,z:-3.6,w:13,d:8,ry:Math.PI/2,H:7.2,wall:W,gH:3.4,gC:"#cdb488",tim:z,jet:.5,cols:4,rows:1,shut:null,rk:"hip",rh:6.4,dorm:2,arches:2}),h(.95,5.2,1.1,"#b29a78",-21,9.6,-3.6),he({x:-21,z:6.4,w:7,d:8,ry:Math.PI/2,H:8.4,wall:"#d4c3a3",cols:2,rows:3,gH:2.6,rh:3}),he({x:21,z:1.5,w:15,d:7,ry:-Math.PI/2,H:7.4,wall:"#d7cab4",gH:2.7,gC:"#c9b896",cols:4,rows:2,shut:"#b9c3b2",rk:"hip",rh:4,dorm:3,awn:3}),he({x:20.8,z:-14.5,w:8.4,d:9,H:8.8,wall:"#d2c0a0",cols:2,rows:3,gH:2.7,rk:"hip",rh:3.4}),d(1.5,1.6,10,12,"#c9b593",17.4,0,-8.6),f("solid",new On(2,3.4,12),"#7d5140",17.4,11.7,-8.6);for(let se of[3,6.5])y(17.4,se,-7,.55,1,0);{d(2.8*1.3,2.8*1.3,.22,18,"#cdbb98",4.5,0,.5),d(2.25*1.3,2.35*1.3,.8,18,"#d8c6a2",4.5,.22,.5),d(2*1.3,2*1.3,.08,18,"#5fa3bf",4.5,.9,.5,"water"),d(.5*1.3,.55*1.3,.5*1.3,8,"#bba985",4.5,.9,.5),d(.26*1.3,.34*1.3,2.6*1.3,8,"#a99676",4.5,.9+.5*1.3,.5),d(.55*1.3,.3*1.3,.3*1.3,8,"#a99676",4.5,.9+1.4*1.3,.5);for(let we=0;we<4;we++){let Ne=we*Math.PI/2;f("solid",new qe(.55*1.3,.1*1.3,.1*1.3),"#8f8066",4.5+Math.cos(Ne)*.4*1.3,.9+1.15*1.3,.5+Math.sin(Ne)*.4*1.3,-Ne)}d(.62*1.3,.3*1.3,.45*1.3,8,"#a99676",4.5,.9+3.1*1.3,.5),p(.3*1.3,"#9c8a6e",4.5,.9+3.8*1.3,.5),d(.05*1.3,.05*1.3,.7*1.3,5,"#6d6152",4.5,.9+4*1.3,.5)}{let we="#664c32",Ne="#9a7a49",Ie="#5c7a68",ie=($,Se,_e,Re,Ge,it,De)=>h($*.62,Se*.62,_e*.62,Re,-7.5+Ge*.62,it*.62,.5+De*.62);ie(4.6,.28,4.6,"#b6aea1",0,0,0),ie(3.9,.28,3.9,"#c3bbad",0,.28,0),ie(3,.42,3,"#dad0bc",0,.56,0),ie(2.45,2.2,2.45,"#e7decb",0,.98,0);for(let[$,Se,_e,Re]of[[0,1.23,1.85,.05],[0,-1.23,1.85,.05],[1.23,0,.05,1.85],[-1.23,0,.05,1.85]])ie(_e,1.6,Re,"#d6ccb6",$,1.28,Se);ie(1.35,.74,.07,"#6b4f2e",0,1.68,1.27);for(let[$,Se]of[[2.16,1],[1.98,.8],[1.82,.8]])ie(Se,.07,.08,"#c19e5f",0,$,1.3);ie(3,.3,3,"#dad0bc",0,3.18,0),ie(2.55,.22,2.55,"#cec3ad",0,3.48,0);let Be=3.7,Fe=($,Se,_e)=>[-7.5+$*.62,Se*.62,.5+_e*.62],Ce=($,Se,_e,Re,Ge,it=0,De=0,st=0)=>{let[je,Le,Ze]=Fe(_e,Re,Ge);return f("metal",$,Se,je,Le,Ze,it,De,st)},A=new C(0,1,0),T=new Ot,K=new Cn,ye=new C,de=($,Se,_e,Re,Ge=we,it=!0)=>{ye.set(Se[0]-$[0],Se[1]-$[1],Se[2]-$[2]);let De=ye.length();ye.normalize(),T.setFromUnitVectors(A,ye),K.setFromQuaternion(T,"YXZ"),Ce(new _t(Re*.62,_e*.62,De*.62,8),Ge,($[0]+Se[0])/2,($[1]+Se[1])/2,($[2]+Se[2])/2,K.y,K.x,K.z),it&&Ce(new ri(Re*.62*1.08,0),Ge,Se[0],Se[1],Se[2])};Ce(new _t(1.02*.62,1.12*.62,.3*.62,10),Ie,0,Be+.15,0);let Me=Be+.3;for(let $ of[-1,1])Ce(new qe(.46*.62,.28*.62,.78*.62),we,$*.33,Me+.14,.1),de([$*.33,Me+.25,0],[$*.34,Me+1.15,.02],.25,.24,we,!0),de([$*.34,Me+1.15,.02],[$*.3,Me+2.15,0],.24,.3,we,!1);Ce(new _t(.6*.62,.52*.62,1.9*.62,9),we,0,Me+3,0),Ce(new ri(.62*.62,1),we,0,Me+2.75,.18),Ce(new _t(.64*.62,.64*.62,.16*.62,9),Ne,0,Me+2.35,0),Ce(new qe(1.15*.62,1.95*.62,.1*.62),Ne,0,Me+1.75,.62,0,-.08),Ce(new qe(.7*.62,.55*.62,.1*.62),Ne,0,Me+3.05,.55,0,.12);for(let $ of[-1,1])Ce(new ri(.3*.62,0),we,$*.62,Me+3.85,0);Ce(new _t(.2*.62,.24*.62,.3*.62,8),we,0,Me+4.08,0),Ce(new ri(.44*.62,1),we,0,Me+4.55,.02),Ce(new qe(.5*.62,.11*.62,.14*.62),Ne,0,Me+4.4,.42,0,0,0),Ce(new qe(.13*.62,.2*.62,.16*.62),we,0,Me+4.55,.45),Ce(new _t(.47*.62,.45*.62,.2*.62,10),Ne,0,Me+4.9,0),Ce(new qe(.6*.62,.06*.62,.38*.62),Ne,0,Me+4.83,.42),de([-.62,Me+3.85,0],[-1.05,Me+3.05,.05],.2,.18),de([-1.05,Me+3.05,.05],[-.62,Me+2.5,.2],.18,.17);let Pe=[.98,Me+5.55,.28];de([.62,Me+3.85,0],[1.08,Me+4.65,.12],.2,.18),de([1.08,Me+4.65,.12],Pe,.18,.17),Ce(new qe(.46*.62,.42*.62,.44*.62),we,Pe[0],Pe[1]+.15,Pe[2],0,0,-.3);let ue=-.38,me=($,Se,_e)=>[Se*Math.cos($)-_e*Math.sin($),Se*Math.sin($)+_e*Math.cos($)],He=[Pe[0]+me(ue,1.3,.3)[0],Pe[1]+me(ue,1.3,.3)[1]],F=Pe[2],ge=($,Se)=>{let[_e,Re]=me(ue,$,Se);return[He[0]+_e,He[1]+Re]};Ce(new _t(.8*.62,.74*.62,2*.62,14),we,He[0],He[1],F,0,0,ue);for(let $ of[-.9,.9]){let[Se,_e]=ge(0,$);Ce(new _t(.85*.62,.85*.62,.16*.62,14),Ne,Se,_e,F,0,0,ue)}for(let $=0;$<12;$++){let Se=$/12*Math.PI*2,[_e,Re]=ge(Math.sin(Se)*.8,0);Ce(new qe(.1*.62,1.6*.62,.1*.62),Ne,_e,Re,F+Math.cos(Se)*.8,0,0,ue)}{let[$,Se]=ge(-.8,0);Ce(new zi(.5*.62,.15*.62,7,12,Math.PI),we,$,Se,F,0,0,Math.PI/2+ue)}for(let[$,Se,_e,Re]of[[-.42,.12,.2,.42],[.05,.3,-.15,.48],[.48,.16,.2,.4],[.16,.56,.15,.36],[-.24,.5,-.24,.34],[.62,-.02,-.3,.3],[-.66,0,-.24,.3],[0,.2,.52,.36],[-.1,.72,0,.28]]){let[Ge,it]=ge($,1.02+Se);Ce(new ri(Re*.62,1),Ne,Ge,it,F+_e)}for(let[$,Se,_e]of[[.8,.1,.9],[.55,.6,.55],[-.28,.76,.7],[.78,-.38,.42]]){let[Re,Ge]=ge($,.95-_e/2);Ce(new _t(.12*.62,.16*.62,_e*.62,6),Ne,Re,Ge,F+Se,0,0,ue);let[it,De]=ge($,.95-_e);Ce(new ri(.17*.62,0),Ne,it,De,F+Se)}for(let[$,Se]of[[-2.6,-2.6],[2.6,-2.6],[2.6,2.6],[-2.6,2.6]])ie(.26,1.05,.26,"#34373a",$,0,Se);for(let[$,Se,_e,Re]of[[0,-2.6,5.2,.07],[0,2.6,5.2,.07],[-2.6,0,.07,5.2],[2.6,0,.07,5.2]])ie(_e,.07,Re,"#2b2e31",$,.78,Se)}for(let[se,ve,I]of[[11.5,-5,1.35],[9.2,6,1]])h(.25*I,2.4*I,.25*I,"#6b4a2f",se,0,ve),p(1.7*I,"#78a548",se,3.2*I,ve),p(1.2*I,"#6c9a40",se+.8*I,2.8*I,ve+.3*I),p(1.1*I,"#86b252",se-.6*I,3.7*I,ve-.4*I);for(let[se,ve]of[[-.45,-.45],[.45,-.45],[.45,.45],[-.45,.45]])h(.05,1.2,.05,ce,9.2+se,0,6+ve);for(let[se,ve,I]of[[-11,6,0],[-2.5,9.5,0],[.5,-5.5,0],[12.5,10,Math.PI/2],[-14,-3,Math.PI/2]])h(2.3,.45,.75,"#ebe2d1",se,0,ve,I),h(2.35,.1,.8,"#a9774b",se,.45,ve,I);for(let[se,ve]of[[-8.5,-11.85],[4.9,-11.7],[11.9,-11.85],[17.2,5.5]])h(.12,.9,.5,ce,se,4.3,ve),h(.38,.5,.38,null,se,4.6,ve+.2,0,"glass");let te=(se,ve)=>{d(.06,.06,.72,5,ce,se,0,ve),d(.5,.5,.05,10,"#2e3236",se,.72,ve);for(let I=0;I<3;I++){let we=I*2.1+se,Ne=se+Math.cos(we)*.95,Ie=ve+Math.sin(we)*.95;h(.5,.45,.5,"#c9a46a",Ne,0,Ie,-we),h(.5,.55,.1,"#b8925a",Ne+Math.cos(we)*.25,.45,Ie+Math.sin(we)*.25,-we+Math.PI/2)}},ne=(se,ve)=>{d(.05,.05,2.4,5,"#d8d4cc",se,0,ve),f("solid",new On(1.9,.55,8),"#f6f3ec",se,2.6,ve)};for(let[se,ve]of[[14,-4.5],[14.5,-1],[14,2.5],[14.6,6],[13.5,9.5]])te(se,ve);ne(13.3,-2.6),ne(13.6,4.3);for(let[se,ve]of[[-12.3,-9.6],[-9.2,-9.8]])te(se,ve);ne(-10.8,-9.7)},jardin(){let N="#c9ab74",D="#b0925e",B="#7cae4c",H="#d9c79d",z="#8c8983",W="#2f5a3a",k="#ece8df",J="#d2c8ae",Q=(te,ne,se,ve,I)=>{let we=[];for(let Ie=1;Ie<te.length-1;Ie++)we.push(te[0][0],se,te[0][1],te[Ie+1][0],se,te[Ie+1][1],te[Ie][0],se,te[Ie][1]);b(we,ve);let Ne=[];te.forEach((Ie,ie)=>{let Be=te[(ie+1)%te.length];Ne.push(Ie[0],ne,Ie[1],Be[0],ne,Be[1],Be[0],se,Be[1],Ie[0],ne,Ie[1],Be[0],se,Be[1],Ie[0],se,Ie[1])}),b(Ne,I),te.forEach((Ie,ie)=>{let Be=te[(ie+1)%te.length],Fe=Math.hypot(Be[0]-Ie[0],Be[1]-Ie[1]);h(Fe+.2,.14,.32,D,(Ie[0]+Be[0])/2,se-.07,(Ie[1]+Be[1])/2,-Math.atan2(Be[1]-Ie[1],Be[0]-Ie[0]))})},ce=(te,ne,se,ve,I,we,Ne,Ie)=>h(Math.hypot(se-te,ve-ne),we,I,Ne,(te+se)/2,Ie,(ne+ve)/2,-Math.atan2(ve-ne,se-te)),ee=(te,ne,se,ve,I,we=.72)=>{ce(te,ne,se,ve,.06,.06,W,I+we),ce(te,ne,se,ve,.05,.05,W,I+.1);let Ne=Math.max(1,Math.round(Math.hypot(se-te,ve-ne)/.28));for(let Ie=0;Ie<=Ne;Ie++){let ie=Ie/Ne;h(.045,we+.1,.045,W,ln(te,se,ie),I,ln(ne,ve,ie))}},be=(te,ne,se,ve,I=1.9)=>{h(.42*se,2.2*se,.42*se,"#6b4a2f",te,I,ne),p(1.7*se,ve,te,I+3*se,ne),p(1.25*se,ve,te+.95*se,I+2.5*se,ne+.4*se),p(1.15*se,ve,te-.85*se,I+2.6*se,ne-.3*se),p(1.05*se,ve,te+.2*se,I+3.9*se,ne-.5*se)},Te=(te,ne,se,ve="#2f5a34",I=1.9)=>{h(.3,se*.25,.3,"#5a3a24",te,I,ne);for(let we=0;we<3;we++)f("solid",new On(se*(.26-we*.06),se*(.5-we*.08),7),we%2?"#2a5230":ve,te,I+se*(.32+we*.2),ne,we)},fe=[[-14.5,25.4],[9.6,25.4],[9.6,-19],[5,-25.5],[-1.5,-28.5],[-8.5,-26],[-14.5,-19]];Q(fe,0,1.9,B,N),fe.forEach((te,ne)=>{if(ne===0)return;let se=fe[(ne+1)%fe.length];for(let ve of[.3,.62])ce(te[0],te[1],se[0],se[1],.09,.07,"#a98c58",1.9*ve)});for(let te=1;te<fe.length-1;te++){let ne=fe[te],se=fe[te+1];if(ne[0]>9||se[0]>-14){let ve=Math.max(1,Math.round(Math.hypot(se[0]-ne[0],se[1]-ne[1])/1.6));ce(ne[0],ne[1],se[0],se[1],.04,.04,"#9aa39a",1.9+.62);for(let I=0;I<=ve;I++)h(.06,.64,.06,"#8a918a",ln(ne[0],se[0],I/ve),1.9,ln(ne[1],se[1],I/ve))}}h(1.9,1.3,1.5,"#cdbfa2",2.2,1.9,-24.2,.35),m(2.1,1.7,.45,"#7d6a58",2.2,1.9+1.3,-24.2,"shed",.35),h(1.2,.6,.03,"#5aa0c8",2.45,1.9+.35,-23.42,.35),h(24.1,1.9,7.4,z,-2.45,0,29.1),h(24.1,.1,.3,"#b7b2a8",-2.45,1.9,25.75);for(let te=0;te<6;te++){let ne=-12.5+te*3.6;ce(ne,32.6,ne+1.2,27.2,.1,.02,"#f2f2f2",1.9)}for(let te=0;te<6;te++){let ne=-12+te*2.6;h(.07,.55,.07,"#1e1e1e",ne-.3,1.9,26.6),h(.07,.55,.07,"#1e1e1e",ne+.3,1.9,26.6),h(.67,.07,.07,"#1e1e1e",ne,1.9+.55,26.6)}let he=1.2,Oe=4.6;for(let[te,ne]of[[-14.5,he],[Oe,9.6]])h(ne-te,.42,.55,"#bda47a",(te+ne)/2,1.9,25.1),h(ne-te+.1,.08,.65,D,(te+ne)/2,1.9+.42,25.1),ee(te+.15,25.1,ne-.15,25.1,1.9+.5);for(let te of[he,Oe])h(.5,1.5,.5,"#c9b48a",te,1.9,25.1),h(.62,.14,.62,D,te,1.9+1.5,25.1);for(let[te,ne]of[[he+.3,.9],[Oe-.3,-.9]]){let se=(Oe-he)/2-.3;h(se,.9,.06,W,te+Math.cos(ne)*se/2*(te<3?1:-1),1.9+.1,25.1-Math.sin(Math.abs(ne))*se/2,ne)}h(.08,1.3,.08,"#444",Oe+.9,1.9,26.1),g("jardin",.55,Oe+.9,1.9+1.5,26.15),h(13,.04,7,H,-1,1.9,20.5);for(let[te,ne,se,ve,I]of[[2.9,24,2,12,2.2],[2,12,-1,0,2],[-1,0,-1.5,-12,2],[-1.5,-12,-1.5,-24,1.8],[2,12,7,2,1.4],[7,2,6,-14,1.4],[6,-14,-1.5,-22,1.4],[-1,0,-10,-6,1.4],[-10,-6,-11,-18,1.3]])ce(te,ne,se,ve,I,.05,H,1.9);{let I=(Ie,ie,Be,Fe,Ce,A,T,K=0)=>h(Ie*1.55,ie*1.55,Be*1.55,Fe,-3.4+Ce*1.55,1.9+A*1.55,20.6+T*1.55,K),we=(Ie,ie,Be,Fe,Ce,A,T,K)=>f("solid",Ie,ie,-3.4+Be*1.55,1.9+Fe*1.55,20.6+Ce*1.55,A,T,K);I(3.4,.22,3.4,k,0,0,0),I(2.8,.22,2.8,k,0,.22,0),I(2.2,.26,2.2,"#e3dfd4",0,.44,0),I(1.3,1.7,1.3,k,0,.7,0),I(.9,.9,.05,"#cfc9bb",0,1,.66),I(.05,.9,.9,"#cfc9bb",.66,1,0),I(.05,.9,.9,"#cfc9bb",-.66,1,0),I(1.6,.22,1.6,"#e3dfd4",0,2.4,0),I(1.15,.42,1.15,k,0,2.62,0),I(1.3,.12,1.3,"#e3dfd4",0,3.04,0),_(.55*1.55,.28*1.55,.5*1.55,J,-3.4,1.9+3.3*1.55,20.6,3),we(new qe(1.1*1.55,.1*1.55,.35*1.55),"#c9bfa3",.3,3.38,.15,.4,0,.15);let Ne=3.45;I(.17,.85,.2,J,-.13,Ne,0),I(.17,.85,.2,J,.13,Ne,0),d(.2*1.55,.36*1.55,.85*1.55,8,J,-3.4,1.9+(Ne+.45)*1.55,20.6),I(.5,.6,.32,J,0,Ne+1.2,0),p(.19*1.55,J,-3.4+.04*1.55,1.9+(Ne+2.02)*1.55,20.6),I(.36,.1,.36,J,.04,Ne+2.16,0),we(new qe(.13*1.55,.78*1.55,.13*1.55),J,.38,Ne+2.05,0,0,0,-.55),d(.03*1.55,.03*1.55,1.9*1.55,5,"#bdb39b",-3.4+.6*1.55,1.9+(Ne+2.1)*1.55,20.6),we(new qe(.5*1.55,.32*1.55,.03*1.55),"#c9bfa3",.86,Ne+3.65,0,0,0,-.1),we(new qe(.12*1.55,.7*1.55,.12*1.55),J,-.34,Ne+1.25,0,0,0,.25),p(.16*1.55,J,-3.4-.46*1.55,1.9+(Ne+.95)*1.55,20.6+.05*1.55);for(let Ie=0;Ie<7;Ie++)p(.4,["#d989b0","#c06a95","#e3a3c4"][Ie%3],-3.4+Math.cos(Ie*.9)*3.1,1.9+.25,20.6+Math.sin(Ie*.9)*3.1)}be(-10.5,19.5,1.45,"#7fae4a"),be(7,20.5,1.05,"#6a9c42"),Te(-6.5,10,9,"#2b5532"),Te(-1.5,7,10.5,"#30603a"),Te(-10.5,3,8,"#2b5532"),Te(6.5,-2,7.5,"#356640"),be(3,-6,1.5,"#8aa94a"),be(-7,-11,1.4,"#7c9e45"),be(4,-17,1.35,"#94ad4e"),be(-4,-21,1.2,"#86a648"),be(-11.5,-15,1.1,"#6f9a42"),be(8,9,1,"#76a345");for(let[te,ne,se]of[[-.5,15,0],[5,4,1.4],[-4.5,-3,-.4],[2,-11,.3],[-8.5,-20,.8]]){h(1.3,.1,.45,"#7a5230",te,1.9+.38,ne,se),h(1.3,.4,.08,"#7a5230",te,1.9+.48,ne-.22,se);for(let ve of[-.5,.5])h(.08,.38,.4,"#333",te+ve*Math.cos(se),1.9,ne-ve*Math.sin(se),se)}for(let[te,ne]of[[0,18],[4.2,9],[-3,1],[3.5,-9],[-1,-19]])d(.06,.08,2.1,6,"#1f2328",te,1.9,ne),h(.28,.32,.28,null,te,1.9+2.1,ne,0,"glass"),h(.36,.06,.36,"#1f2328",te,1.9+2.42,ne);for(let te=0;te<10;te++)p(.42,["#d989b0","#e0a44a","#c84a5a","#f0d070"][te%4],-13.6+te*1.3,1.9+.25,24.2)},halle(){h(17,.5,13,"#cdbf9f",0,-.4,0);for(let D of[-7,-3.5,0,3.5,7])for(let B of[-5.2,5.2])h(1.2,4.8,1.2,"#d8c7a2",D,0,B);for(let D of[-7,7])h(1.2,4.8,1.2,"#d8c7a2",D,0,0);h(15.4,.7,.8,"#6b4a2f",0,4.8,-5.2),h(15.4,.7,.8,"#6b4a2f",0,4.8,5.2),h(.8,.7,11.2,"#6b4a2f",-7,4.8,0),h(.8,.7,11.2,"#6b4a2f",7,4.8,0),h(16.4,.3,12.4,"#5d4129",0,5.4,0),m(19,15,5.6,"#a35a3a",0,5.5,0,"hip");let N=[["#d9463b",-4,-1.6],["#3f9a56",.6,1.8],["#e8b931",4.6,-1.4]];for(let[D,B,H]of N){h(3,1.1,1.6,"#8a6a46",B,0,H);for(let z of[-1,1])h(.15,2.6,.15,"#5c4330",B+z*1.4,0,H-.7);h(3.4,.2,2.2,D,B,2.6,H),h(3.4,.2,.5,"#f6f0e6",B,2.4,H+1.1);for(let z=0;z<4;z++)p(.32,["#e0662b","#9cc23c","#d93a3a","#f0c43a"][z+Math.round(B)&3],B-1+z*.66,1.35,H)}g("halle",1.1,0,4.85,5.65)},mairie(){h(27,.5,12,"#6aa84f",0,-.4,0),h(3,.52,4.5,"#d8ccb0",-3,-.4,3.8),h(20,6.8,7.5,"#e9e0cc",-3,0,-2),m(20.8,8.3,4.2,"#8c4a33",-3,6.8,-2,"hip");for(let N of[-10.5,-6,-.5,4])h(1.6,1.7,1.6,"#eee6d4",N,7,.9),m(1.9,1.9,.9,"#7e4330",N,8.7,.9,"gable",Math.PI/2),y(N,7.4,1.65,.8,.9);h(6.5,8.6,8.5,"#e4cfa8",10,0,-1.8),m(7.1,9.1,3.6,"#7f4530",10,8.6,-1.8,"hip");for(let N of[-11.5,-8,-4.8,1.2,4.4])for(let D of[1.2,4.2])y(N,D,1.8,1.1,1.9),h(.45,2,.25,"#a9b0b3",N-.85,D-.05,1.85),h(.45,2,.25,"#a9b0b3",N+.85,D-.05,1.85);y(-1.8,4.2,1.8,1.1,1.9);for(let N of[-11.5,-8,-4.8,-1.6,1.6,4.4])for(let D of[1.2,4.2])y(N,D,-5.8,1.1,1.9);for(let N of[-4,-.2])for(let D of[1.2,4.2])y(-13.05,D,N,1.1,1.9,Math.PI/2);for(let N of[8.5,11.5])for(let D of[1.2,4.2,6.6])y(N,D,-6.1,1,1.6);h(1.8,3.1,.35,"#6b4528",-3,0,1.8);for(let N of[8.5,11.5])for(let D of[1.2,4.2,6.6])y(N,D,2.5,1,1.6);for(let[N,D]of[[-4.6,"fr"],[-1.4,"eu"]])if(d(.13,.13,6.6,6,"#e8e8e8",N,0,2.6),D==="fr")h(.05,1.3,.95,"#1d4fa3",N,5.1,3.1),h(.05,1.3,.95,"#f4f4f4",N,5.1,4.05),h(.05,1.3,.95,"#d8343a",N,5.1,5);else{h(.05,1.3,2.85,"#2a4ea3",N,5.1,4.05);for(let B=0;B<12;B++){let H=B/12*Math.PI*2;h(.08,.14,.14,"#ffd23f",N+.05,5.68+Math.sin(H)*.42,4.05+Math.cos(H)*.42)}}g("mairie",.9,-3,3.45,1.98),h(27,1,.6,"#cbb894",0,0,5.7),d(.25,.32,5.2,6,"#7a5a3a",12,0,4);for(let N=0;N<7;N++)f("solid",new qe(3.2,.12,.7),"#3f8a3a",12+Math.cos(N/7*6.28)*1.4,5.3,4+Math.sin(N/7*6.28)*1.4,-N/7*6.28,0,-.35);x(-12,3.8,1)},piscine(){h(32,.5,20,"#e9dfc8",0,-.4,0),h(34,.44,2.8,"#cfc6b5",0,-.36,11.5),h(6,4,15,"#f6f6f2",-13,0,-1),h(6.6,.45,15.6,"#e4e4de",-13,4,-1),h(6.05,.7,15.05,"#c9c4b8",-13,0,-1),y(-9.95,1.3,-1,12.5,2,Math.PI/2);for(let U=0;U<6;U++)h(.2,2.1,.4,"#f6f6f2",-9.9,1.25,-7+U*2.4,Math.PI/2);g("piscine",.9,-13,2.3,6.55),h(15,3.6,3.6,"#f6f6f2",3.8,0,7.9),h(15.6,.42,4.2,"#e4e4de",3.8,3.6,7.9),h(15.05,.7,3.65,"#c9c4b8",3.8,0,7.9),y(3.8,1.2,6.05,13.4,1.8);for(let U=0;U<6;U++)h(.2,1.9,.4,"#f6f6f2",-2.9+U*2.68,1.15,6.05);let N=-6.2,D=4,B=(N+D)/2,H=D-N,z=(U,k,J)=>{let Q=k-U,ce=(U+k)/2;f("water",new qe(Q,.3,H),J,ce,.05,B);for(let[ee,be,Te,fe]of[[Q+1.2,.6,ce,N-.3],[Q+1.2,.6,ce,D+.3],[.6,H,U-.3,B],[.6,H,k+.3,B]])h(ee,.55,be,"#f4efe2",Te,0,fe)};z(-8.4,-2.2,"#8fe3f2"),h(2.4,.56,H+1.2,"#eee6d3",-.9,0,B),z(.4,15,"#3cc0ee");for(let U=0;U<5;U++)h(1.1,.9,1.1,"#f1e9d6",-.3,.5,N+1+U*(H-2)/4);for(let U=1;U<5;U++)h(14.2,.1,.16,U%2?"#e04848":"#fafafa",7.7,.38,N+U*H/5);let W=(U,k,J)=>{for(let Q of[-.45,.45])h(.12,1.6,.12,"#e8e8e8",U+Q,.5,k,J);h(1,.12,.12,"#e8e8e8",U,2,k,J)};W(-6.8,N-.7,0),W(-3.8,N-.7,0),W(13.6,D+.7,0),W(13.6,N-.7,0);for(let U=0;U<=10;U++)h(.18,2.1,.18,"#f4f4f4",-9.6+U*2.52,0,-9.7);h(25.2,.16,.16,"#f4f4f4",3,2,-9.7),h(25.2,.12,.12,"#f4f4f4",3,1.1,-9.7);for(let U=0;U<=6;U++)h(.18,2.1,.18,"#f4f4f4",15.7,0,-9.7+U*3.1);h(.16,.16,18.6,"#f4f4f4",15.7,2,-.4),f("solid",new zi(.55,.16,6,12),"#ff6a2b",-6.5,1.4,-9.85),d(.12,.12,9,6,"#e8e8e8",14.2,0,-8.6),h(.06,1.2,1.2,"#e2342f",14.2,7.7,-7.9),h(.06,1.2,1.2,"#ffd23a",14.2,7.7,-6.7),h(.14,2.6,.14,"#eeeeee",4,0,-8.3),f("solid",new On(1.7,.75,8),"#ffcf3a",4,2.8,-8.3),f("solid",new On(1.05,.5,8),"#e2342f",4,3.05,-8.3);for(let U of[-6,1.5,7,11])h(1.7,.3,.7,"#ffffff",U,.2,-8.2,.1);x(-8.5,8,.75),x(13.4,8.2,.7,"#3f7a35")},tennis(N=3,D=!0){let H=7.333333333333333,z=H*N,W=11.6,U=5.4;h(14.6,.4,z,"#3f8a57",0,-.3,0);for(let k=0;k<N;k++){let J=-z/2+H*(k+.5);h(W,.42,U,"#c4583f",0,-.3,J);let Q=(ce,ee,be,Te)=>h(ce,.06,ee,"#ffffff",be,.12,J+Te);for(let ce of[-U/2,U/2])Q(W,.14,0,ce);for(let ce of[-U*.37,U*.37])Q(W,.1,0,ce);for(let ce of[-W/2,W/2])Q(.14,U,ce,0);for(let ce of[-W*.27,W*.27])Q(.12,U*.74,ce,0);Q(W*.54,.1,0,0),h(.12,.9,U+.8,"#1f1f1f",0,0,J);for(let ce of[-1,1])h(.22,1.05,.22,"#e8e8e8",0,0,J+ce*(U/2+.4))}for(let k=0;k<=4;k++)for(let J of[-z/2,z/2])h(.2,3,.2,"#2d5a3a",-14.6/2+k*14.6/4,0,J);for(let k=0;k<=N+1;k++)for(let J of[-14.6/2,14.6/2])h(.2,3,.2,"#2d5a3a",J,0,-z/2+k*z/(N+1));for(let k of[-z/2,z/2])h(14.6,.15,.15,"#2d5a3a",0,2.9,k);for(let k of[-14.6/2,14.6/2])h(.15,.15,z,"#2d5a3a",k,2.9,0);D&&(h(.2,1.2,4.6,"#2d5a3a",-14.6/2,1.4,0),g("tennis",.8,-14.6/2-.15,2,0,-Math.PI/2))},tennis2(){v.tennis(2,!1)},parking(){h(10,.42,18,"#a8865e",0,-.3,0);for(let[N,D,B,H,z]of[[-2.5,-5,4,5,"#9a7a53"],[2.2,3.5,4.5,6,"#b39370"],[-1.5,6.5,3,3,"#957450"],[2.8,-6.5,3,3.5,"#ae8d66"]])h(B,.43,H,z,N,-.3,D)},stade(){h(46,.4,30,"#4f9a45",0,-.3,0);let N=3.2;for(let H=0;H<8;H++)h(5.25,.42,22,H%2?"#5fae4f":"#53a045",-18.375+H*5.25,-.3,N);for(let H of[-1,1])h(2.3,.43,22,"#4c9842",H*20.15,-.3,N);let D=(H,z,W,U)=>h(H,.06,z,"#ffffff",W,.14,U);D(42.2,.25,0,N-11),D(42.2,.25,0,N+11),D(.3,22,0,N);for(let H of[-1,1]){D(.3,22,H*19,N),D(.25,22,H*21.1,N),D(.25,22,H*10.6,N);for(let z=0;z<7;z++)D(.25,1.6,H*3.8,N-9.6+z*3.2);for(let z=0;z<8;z++)D(1.6,.2,-16.5+z*4.7,N+H*9.1);for(let z of[-1.1,1.1])h(.22,8.2,.22,"#ffffff",H*19,0,N+z),h(.55,1.2,.55,H<0?"#2f6fb3":"#d84a3a",H*19,0,N+z);h(.2,.2,2.4,"#ffffff",H*19,1.75,N)}let B=28;for(let H=0;H<6;H++){h(B,1,1.05,"#b9b9b9",0,H*.9,-9-H*1.05);for(let z=0;z<14;z++)h(1.8,.35,.55,(z+H)%5===0?"#ffd23a":H%2?"#d84a3a":"#2f6fb3",-13+z*2,H*.9+1,-8.85-H*1.05)}h(B+.6,7.8,.6,"#a9a9a9",0,0,-15.6),h(.6,7.8,7,"#a9a9a9",-B/2-.3,0,-12.3),h(.6,7.8,7,"#a9a9a9",B/2+.3,0,-12.3);for(let H of[-14,-7,0,7,14])h(.4,9,.4,"#8f8f8f",H,0,-15.2);f("solid",new qe(B+2,.35,9),"#e6e6e6",0,9.2,-11.6,0,-.12),h(B+2,.9,.3,"#c8343a",0,8.2,-7.2),g("stade",.85,0,8.65,-7);for(let H of[-1,1])for(let z of[-1,1])d(.22,.3,13,6,"#9a9a9a",H*22.6,0,z*14),h(2.4,1.3,.6,null,H*22.6-H*.5,13,z*14-z*.5,H*z>0?-Math.PI/4:Math.PI/4,"glass")},vgym(){h(24,.4,17,"#cfc8bb",0,-.3,0),h(20,6.4,12.5,"#ece7dc",0,0,-1.5),h(20.1,1.1,12.6,"#2f6fb3",0,4.4,-1.5),m(21,13.4,2.2,"#9aa2aa",0,6.4,-1.5),h(3.2,3,.35,"#3d4a57",-5,0,4.8),y(3,1.2,4.8,9,1.6),y(0,2.6,-7.8,17,1.4);for(let N of[-10.05,10.05])y(N,2.6,-1.5,10,1.4,Math.PI/2);g("vgym",1,0,3.2,4.98),h(.3,3.6,.3,"#cfcfcf",9.5,0,6.6),h(1.6,1.1,.12,"#ffffff",9.5,3,6.4),d(.45,.45,.1,10,"#ff7a1a",9.5,3,5.9)},ngym(){h(26,.4,18,"#d8ccb0",0,-.3,0);let N=-4,D=10,B=N+D/2;h(26,3.2,D,"#d9cfba",0,0,N);for(let H=0;H<9;H++){let z=11.4-H*2.85;y(z,.7,B+.02,1.5,1.9),h(.5,3.2,.3,"#eee8dc",z-1.42,0,B+.05)}h(26,4.2,D-.6,"#8f3b2a",0,3.2,N-.3),y(0,6.1,B-.5,25.4,1.2),f("solid",new qe(27.6,.5,D+3.4),"#c3c6c6",0,7.65,N+1.2,0,-.05),h(27.4,.15,3,"#b07a4a",0,7.25,B+1.2);for(let H=0;H<9;H++)d(.12,.12,7.3,6,"#f2f2f2",-12+H*3,0,B+2.5);h(1.2,3.2,.1,"#f3efe6",6.5,3.6,B+2.6),h(1,1,.12,"#e0392f",6.5,5.6,B+2.62),g("ngym",1,-4,4.8,B+.25),h(7,4.6,8.5,"#cfc6b3",9.5,0,4.75),h(7.4,.4,8.9,"#5d6268",9.5,4.6,4.75);for(let H=0;H<3;H++)y(5.95,1.2,2+H*2.6,1.6,1.8,-Math.PI/2);h(3,2.6,.3,"#2e3a44",9.5,0,9.05),x(-11,7.2,.8),x(-5,8,.7,"#3f7a35")},lycee(){let N="#e6dcc5",D="#ddd1b6",B="#5d6670";h(38,.5,28,"#cdc4b0",0,-.4,0),h(30,.52,12,"#6aa84f",0,-.4,6),h(2.6,.54,12,"#d6cdb9",0,-.4,6),h(30,.54,2.4,"#d6cdb9",0,-.4,1),h(36,10.8,9,N,0,0,-8.5),h(36+.3,.5,9+.3,D,0,3.4,-8.5),h(36+.4,.6,9+.4,D,0,10.8-.3,-8.5),h(10,10.8+1.2,9+1.6,N,0,0,-8.5),h(10.4,.6,11,D,0,10.8+.9,-8.5);for(let k of[-8.5+9/2+.8,-8.5-9/2-.8]){let J=[-5.2,0,0,5.2,0,0,0,3.2,0],Q=new gt;Q.setAttribute("position",new Je(J,3)),Q.computeVertexNormals(),f("solid",Q,D,0,10.8+1.5,k)}f("solid",new _t(.85,.85,.3,16),"#f7f3ea",0,10.8+2.5,-8.5-9/2-1,0,Math.PI/2),h(.12,.7,.1,"#2a2a2a",0,10.8+2.45,-8.5-9/2-1.2),h(.5,.12,.1,"#2a2a2a",.2,10.8+2.5,-8.5-9/2-1.2),E(36+.6,9+.6,3.4,1.6,1.4,B,0,10.8,-8.5);for(let k=0;k<10;k++)for(let J of[-1,1]){let Q=-16+k*3.55;if(Math.abs(Q)<5.4)continue;let ce=-8.5+J*(9/2-.3);h(1.5,2,1.3,"#efe8d8",Q,10.8+.5,ce),M(.75,1.3,"#efe8d8",Q,10.8+2.5,ce),y(Q,10.8+.9,ce+J*.66,.85,1.3)}for(let[k,J]of[[-13,-1],[-6.5,1],[6.5,-1],[13,1]])h(1.2,5.4,1.2,D,k,10.8+1,-8.5+J*2),h(1.3,.9,1.3,"#a4462f",k,10.8+6.4,-8.5+J*2);for(let k=0;k<4;k++)for(let J=0;J<12;J++)for(let Q of[-1,1]){let ce=-16.3+J*2.96;if(k===0&&Math.abs(ce)<1.5)continue;let ee=-8.5+Q*(Math.abs(ce)<5?9/2+.8:9/2),be=.9+k*2.6;h(1.45,2.05,.25,"#f2ece0",ce,be-.1,ee+Q*.02),y(ce,be,ee+Q*.1,1.1,1.75)}for(let k of[-1,1])for(let J=0;J<4;J++)for(let Q of[-8.5-2,-8.5+2])y(k*(36/2+.05),.9+J*2.6,Q,1.1,1.75,Math.PI/2);h(1.8,2.6,.3,"#5b3b26",0,0,-8.5+9/2+.85),M(.9,.3,"#5b3b26",0,2.6,-8.5+9/2+.85),h(1.8,2.6,.3,"#5b3b26",0,0,-8.5-9/2-.85),M(.9,.3,"#5b3b26",0,2.6,-8.5-9/2-.85),h(30,.18,2.6,"#7f939e",0,3,-8.5+9/2+1.3);for(let k=0;k<=10;k++)h(.14,3,.14,"#5c6a72",-15+k*3,0,-8.5+9/2+2.5);d(.12,.12,6.5,6,"#e8e8e8",-12,0,-8.5+9/2+3.6),h(.05,1.1,.85,"#1d4fa3",-12,5.2,-8.5+9/2+4.05),h(.05,1.1,.85,"#f4f4f4",-12,5.2,-8.5+9/2+4.9),h(.05,1.1,.85,"#d8343a",-12,5.2,-8.5+9/2+5.75);for(let[k,J]of[[-11,3.5],[-6,8],[6,8],[11,3.5],[-13,10.5],[13,10.5]])x(k,J,1.05);for(let k of[-7.5,7.5])h(2.4,.15,1.2,"#b58a5a",k,1,5),h(2.4,.12,.4,"#a07548",k,.55,4.1),h(2.4,.12,.4,"#a07548",k,.55,5.9);h(.25,1.6,.25,"#5c6a72",-2.6,0,13.4),h(.25,1.6,.25,"#5c6a72",2.6,0,13.4),g("lycee",1,0,1.9,13.55)},college(){h(36,.4,30,"#d6c9a8",0,-.3,0);let N="#e8e2d6",D="#d5d0c6",B="#9fa4a8",H=(z,W,U,k,J=0,Q=2.3)=>{for(let ce=z;ce<=W+.01;ce+=Q)y(ce,k,U,1.5,1.3,J)};h(26,6.5,11,N,-1,0,-9.5),h(26.4,.4,11.4,B,-1,6.5,-9.5),h(4,.2,4,"#7d8a6a",-8,6.75,-10),h(5,.2,4,"#7d8a6a",4,6.75,-9);for(let z of[1,4])H(-12.5,10.5,-3.95,z),H(-12.5,10.5,-15.05,z),H(-13,-6,-6.5+0*z,z,Math.PI/2,9);for(let z of[1,4])for(let W of[-13,-10.5,-8,-5.5])y(-14.05,z,W,1.5,1.3,Math.PI/2),y(12.05,z,W,1.5,1.3,Math.PI/2);h(14,.3,2.6,"#f4f4f0",1,3,-2.7);for(let z of[-5.6,-1,3,7.6])h(.15,3,.15,"#d9d9d9",z,0,-1.6);for(let z=0;z<9;z++){let W=-12+z*2.6;h(.4,1.8,.4,"#6b4a2f",W,0,1.4),p(1.7,z%3?"#3f7d36":"#4a8a3c",W,3,1.4),p(1.2,"#4a8a3c",W+.8,2.4,1.9)}for(let z of[-1.5,2.5]){h(3.6,.25,3,"#f2f2ee",-14.5,2.6,z);for(let W of[-1.6,1.6])h(.12,2.6,.12,"#cfcfcf",-14.5+W,0,z-1.3)}h(34,6,7,D,0,0,11.5),h(34.4,.4,7.4,B,0,6,11.5),h(8,7,12,D,13,0,2),h(8.4,.4,12.4,B,13,7,2);for(let z of[1,3.8])H(-15.5,15.5,15.05,z,0,2.2),H(-15.5,8,7.95,z,0,2.2);for(let z of[1,3.8,5.6])for(let W of[-2.5,0,2.5,5])y(8.95,z,W,1.4,1.2,Math.PI/2),y(17.05,z,W,1.4,1.2,Math.PI/2);for(let z of[-3,9])d(1.1,1.1,7.4,10,"#8a5a44",z,0,15.3);g("college",1,-9,4.4,15.25),d(.13,.13,7,6,"#e8e8e8",-16.5,0,14),h(.05,1.1,.85,"#1d4fa3",-16.5,5.7,14.45),h(.05,1.1,.85,"#f4f4f4",-16.5,5.7,15.3),h(.05,1.1,.85,"#d8343a",-16.5,5.7,16.15)},shopi(N="shopi"){h(16,.4,11,"#9b9b98",0,-.3,0);for(let D=0;D<5;D++)h(.15,.05,2.4,"#ffffff",-6+D*3,.11,3.8);h(12,4.2,6.5,"#f3f1ec",0,0,-2),h(12.4,.4,6.9,"#6f7378",0,4.2,-2),y(0,.1,1.3,7.6,2.7),Za[N]?h(12.2,1.35,.3,"#ffffff",0,2.85,1.3):h(12.2,1.1,.3,"#dcdcdc",0,2.95,1.3),Za[N]?g(N,1.2,0,3.52,1.47):g(N,1,0,3.5,1.5);for(let D of[-6.05,6.05])y(D,1.4,-2,3,1.2,Math.PI/2);h(3,3,.3,"#9aa0a6",2,0,-5.3)},spar(){v.shopi("spar")},cascade(){let N=["#bdb6a8","#aaa397","#c7c0b2","#9f988c","#b3ac9f"],z=7,W=()=>(z=(z*9301+49297)%233280,z/233280),U=(fe,he,Oe,te)=>{let ne=new Ii,se=[];for(let ve=0;ve<fe.length;ve++){let[I,we]=fe[ve],[Ne,Ie]=fe[(ve+1)%fe.length];se.push([I+(W()-.5)*1.2,we+(W()-.5)*1.2],[(I+Ne)/2+(W()-.5)*2,(we+Ie)/2+(W()-.5)*2])}se.forEach(([ve,I],we)=>we?ne.lineTo(ve,-I):ne.moveTo(ve,-I)),f("solid",new Ws(ne,{depth:Oe,bevelEnabled:!1}),te,0,he,0,0,-Math.PI/2)};for(let fe=0;fe<11;fe++){let he=-2+fe*4,Oe=5+fe*.3+(W()-.5),te=-7+fe*1.15,ne=N[fe%5],se=15-Math.max(0,fe-7)*.8,ve=23-Math.max(0,fe-4)*1.7-W()*1.5,I=[[Oe,-9.5],[te,-9.5-W()*2],[te+1,-15],[Oe,-16]],we=[[Oe,16],[te+1,15],[te,9.5+W()*2],[Oe,9.5]];if(he+4<=38)U([[se,-ve],[se,ve],[Oe,ve],...ve>16.5?we:[],[Oe+.5,4.5],[Oe+.5,-4.5],...ve>16.5?I:[],[Oe,-ve]],he,4,ne);else{let Ne=fe===10,Ie=Ne?"#6e9a4a":ne,ie=Ne?4*.6:4;U([[se,4.5+(fe-9)*.8],[se,ve],[Oe,ve],[Oe+1,4.5+(fe-9)*.8]],he,ie,Ie),U([[se,-ve],[se,-4.5-(fe-9)*.8],[Oe+1,-4.5-(fe-9)*.8],[Oe,-ve]],he,ie,Ie)}}for(let fe=0;fe<10;fe++){let he=(fe%2?1:-1)*(6.5+(fe>>1)*1.6+W()),Oe=9+W()*4;f("solid",new ri(1.6+W()*.8,0),fe%3?"#4a8a3c":"#3f7a35",Oe,38+4*1.6+1.2+W(),he,W()*6)}for(let fe=0;fe<14;fe++){let he=-22+fe*3.4;x(16+W()*4,he,.8+W()*.5,fe%3?"#4a8a3c":"#56953f")}for(let[fe,he,Oe,te]of[[-7,.5,8,1.3],[-10,.3,-6.5,.9],[2,.2,-8.5,.8],[1,.2,8.5,.7],[-2,38*.5,9.5,.6]])_(3*te,1.8*te,2.6*te,N[W()*5|0],fe,he,Oe,W()*9);let k=6,J=14,Q=(fe,he,Oe,te,ne,se,ve,I,we)=>{let Ne=[],Ie=[],ie=[];for(let Fe=0;Fe<=J;Fe++){let Ce=Fe/J,A=we?fe-(fe-he)*Math.sqrt(Ce):fe+(he-fe)*Ce,T=Oe+(te-Oe)*Ce,K=ne+(se-ne)*Ce;for(let ye=0;ye<=k;ye++){let de=ye/k;Ne.push(A,T,(de-.5)*K),Ie.push(de,ve+(I-ve)*Ce)}}for(let Fe=0;Fe<J;Fe++)for(let Ce=0;Ce<k;Ce++){let A=Fe*(k+1)+Ce,T=A+k+1;ie.push(A,T,A+1,T,T+1,A+1)}let Be=new gt;Be.setAttribute("position",new Je(Ne,3)),Be.setAttribute("uv",new Je(Ie,2)),Be.setIndex(ie),Be.computeVertexNormals(),f("fall",Be,null,0,0,0)};Q(16,6,38+.2,38+.2,6.5,7.5,2.6,1,!1),Q(6,-1.5,38+.2,.8,7.5,10,1,0,!0),Q(5.6,-1.9,38-.6,.8,5.5,8.5,1.3,.2,!0);let ce=new Ma(10,28),ee=ce.attributes.position,be=Math.cos(t.ar),Te=Math.sin(t.ar);for(let fe=0;fe<ee.count;fe++){let he=ee.getX(fe)-3,Oe=-ee.getY(fe),te=Zi(t.x+he*be-Oe*Te,t.y+he*Te+Oe*be);ee.setXYZ(fe,he,(te-t.h0)/Ut+.35,Oe)}ce.computeVertexNormals(),f("pool",ce,null,0,0,0)}};for(let[N,D,B,H,z,W,U=1]of i){if(!v[N])continue;let k=H*Math.PI/180,J=Math.cos(k),Q=Math.sin(k),ce=9,ee=-9;for(let[be,Te]of[[-z/2,-W/2],[z/2,-W/2],[z/2,W/2],[-z/2,W/2],[0,0]]){let fe=Zi(D+be*J-Te*Q,B+be*Q+Te*J);ce=Math.min(ce,fe),ee=Math.max(ee,fe)}s.compose(o.set((D-500)*Ut,Pt+ee+(q0[N]||0)*Ut*U,(B-500)*Ut),a.setFromEuler(c.set(0,-k,0)),new C(Ut*U,Ut*U,Ut*U)),t={x:D,y:B,ar:k,h0:ee},Ap[N]=Pt+ee+(q0[N]||0)*Ut*U,ee-ce>.002&&N!=="cascade"&&h(z/U,((ee-ce)/Ut+.5)/U,W/U,tE[N]||"#cbbf9f",0,-((ee-ce)/Ut+.4)/U,0),v[N]()}let S=(N,D)=>{let B=0;for(let Q of N)B+=Q.attributes.position.count;let H=new Float32Array(B*3),z=new Float32Array(B*3),W=new Float32Array(B*3),U=D?new Float32Array(B*2):null,k=0;for(let Q of N){let ce=Q.attributes.position.count;H.set(Q.attributes.position.array,k*3),z.set(Q.attributes.normal.array,k*3),Q.attributes.color?W.set(Q.attributes.color.array,k*3):W.fill(1,k*3,(k+ce)*3),U&&U.set(Q.attributes.uv.array,k*2),k+=ce,Q.dispose()}let J=new gt;return J.setAttribute("position",new Ct(H,3)),J.setAttribute("normal",new Ct(z,3)),J.setAttribute("color",new Ct(W,3)),U&&J.setAttribute("uv",new Ct(U,2)),J.computeBoundingSphere(),J},L=new vt;L.name="lieux";let P=(N,D,B)=>{if(!N.length)return;let H=new Ue(S(N,B),D);return H.castShadow=!0,H.receiveShadow=!0,L.add(H),H};P(e.solid,new tt({vertexColors:!0,roughness:.86,flatShading:!0,side:Jt})),P(e.metal,new tt({vertexColors:!0,roughness:.42,metalness:.6,flatShading:!0}));let O=new tt({color:"#2b3846",roughness:.3,metalness:.25,emissive:"#ffc06a",emissiveIntensity:0});P(e.glass,O),wu.push([O,1.5]);let X=new tt({color:"#ffffff",vertexColors:!0,roughness:.12,metalness:.05,emissive:"#22d0ff",emissiveIntensity:.05}),oe=P(e.water,X);oe&&(oe.castShadow=!1),wu.push([X,.85,.05]);let R=new tt({map:n.tex,emissiveMap:n.tex,emissive:"#ffffff",emissiveIntensity:.05,roughness:.7}),j=P(e.sign,R,!0);j&&(j.castShadow=!1),wu.push([R,.75,.08]);let V=`float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }`,Z="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",xe=`#include <tonemapping_fragment>
#include <colorspace_fragment>`,Y=new qt({uniforms:{uTime:nr,uNight:fi},vertexShader:Z,transparent:!0,depthWrite:!1,side:Jt,fragmentShader:`uniform float uTime, uNight; varying vec2 vUv; ${V}
      void main(){ vec2 q = vec2(vUv.x * 9., vUv.y * 2.2 + uTime * 1.9); float s = vn(q) * .55 + vn(q * 2.7 + 5.) * .3 + vn(q * 6.1 - 3.) * .15;
        float st = smoothstep(.32, .8, s), edge = smoothstep(0., .14, vUv.x) * smoothstep(1., .86, vUv.x);
        vec3 c = mix(vec3(.30, .62, .82), vec3(.95, .99, 1.), .3 + .7 * st) * mix(1., .5, uNight);
        gl_FragColor = vec4(c, (.62 + .36 * st) * edge);
        ${xe} }`}),ae=new qt({uniforms:{uTime:nr,uNight:fi},vertexShader:Z,transparent:!0,depthWrite:!1,side:Jt,fragmentShader:`uniform float uTime, uNight; varying vec2 vUv; ${V}
      void main(){ vec2 d = vUv - vec2(.5, .5); float r = length(d) * 2., a = atan(d.y, d.x);
        float ripple = .5 + .5 * sin(r * 26. - uTime * 3.2 + vn(vec2(a * 3., r * 4.)) * 3.);
        float foam = smoothstep(.55, .0, r) * (.55 + .45 * vn(vec2(a * 5. + uTime * .7, r * 9. - uTime * 2.2)));
        vec3 c = mix(vec3(.18, .55, .78), vec3(.40, .78, .93), ripple * .35 + .2);
        c = mix(c, vec3(.96, .99, 1.), clamp(foam * 1.25, 0., 1.)) * mix(1., .5, uNight);
        gl_FragColor = vec4(c, smoothstep(1., .72, r) * .97);
        ${xe} }`}),q=P(e.fall,Y,!0);q&&(q.castShadow=!1,q.receiveShadow=!1,q.renderOrder=4);let Ae=P(e.pool,ae,!0);Ae&&(Ae.castShadow=!1,Ae.receiveShadow=!1,Ae.renderOrder=3),Ke.add(L),Ji.places=L}var Rp=(i,e,t=0)=>{let n=Dt&&Dt.spots&&Dt.spots.cafe;if(!n)return!1;let s=(n[2]||0)*Math.PI/180,r=i-n[0],a=e-n[1],o=r*Math.cos(s)-a*Math.sin(s),c=r*Math.sin(s)+a*Math.cos(s);return Math.abs(o)<30+t&&c>-14-t&&c<26+t},Vu=(i,e,t=0)=>{let n=Dt&&Dt.places;if(!n)return!0;for(let[s,r,a,o,c,l]of n){let u=o*Math.PI/180,f=i-r,h=e-a,d=f*Math.cos(u)+h*Math.sin(u),p=-f*Math.sin(u)+h*Math.cos(u);if(Math.abs(d)<c/2+2+t&&Math.abs(p)<l/2+2+t)return!1}return!0},Ji={};function rE(){let i=Dt&&Dt.spots;if(i){i.tours&&(Ji.tours=JS(i.tours[0],i.tours[1])),i.cafe&&(Ji.cafe=eE(i.cafe[0],i.cafe[1],i.cafe[2]||0),Ji.cafePos=tn(i.cafe[0],i.cafe[1],Pt+.32));try{sE()}catch(e){console.warn("lieux",e)}}}function _b(i){if(hn()<=0)return;let e=Ji.cafePos?Ji.cafePos.clone():tn(Nt.pos[59][0],Nt.pos[59][1],Pt+.3),t=[["#ffd34a","#ffffff","#ff9a3c"],["#ff5a7a","#ffd1e0","#ffffff"],["#4fd1ff","#ffffff","#b892ff"],["#7cf08a","#ffffff","#ffd34a"],["#ff4b4b","#ffd34a","#ffffff"]];for(let n=0;n<i;n++)Yn(.9+n*.45+Math.random()*.2,()=>{let s=e.clone().add(new C((Math.random()-.5)*.8,0,(Math.random()-.5)*.5)),r=s.clone().add(new C((Math.random()-.5)*.6,1.5+Math.random()*.9,(Math.random()-.5)*.3));window.SND&&SND.rocket&&SND.rocket();let a=0;Qt.add(o=>{a+=o/.75;let c=s.clone().lerp(r,1-Math.pow(1-Math.min(1,a),2));if(St.glow.emit({at:c,n:2,color:"#ffe7a0",hdr:2.4,size:.05,size1:.01,speed:.12,up:-.5,life:.45,grav:-.5}),a<1)return!0;let l=t[(n+Math.floor(Math.random()*5))%t.length];return St.glow.emit({at:r,n:An===2?90:60,palette:l,hdr:3.2,size:.075,size1:.01,speed:2.6,up:0,spreadY:2,flat:1,life:1.5,grav:-.7,drag:1.4}),Gu(r,l[0],3,.6),window.SND&&SND.boomFw&&SND.boomFw(),!1})})}function aE(){let i=new vt;i.visible=!1;let e=new Bt({color:"#c0392b",roughness:.35,clearcoat:.8}),t=new tt({color:"#1d1b1a",roughness:.8}),n=new tt({color:"#d8dde3",roughness:.25,metalness:.9}),s=new Ue(new li(.5,.08,.24,2,.03),e);s.position.y=.15,i.add(s);let r=new Ue(new li(.26,.05,.2,2,.02),t);r.position.set(-.06,.23,0),i.add(r);let a=new Ue(new li(.18,.05,.36,2,.02),e);a.position.set(.2,.2,0),i.add(a);let o=a.clone();o.position.x=-.24,i.add(o);let c=new Ue(new _t(.01,.01,.24,6),n);c.rotation.x=Math.PI/2,c.position.set(.18,.33,0),i.add(c);let l=new Ue(new _t(.014,.014,.13,6),n);l.position.set(.16,.27,0),l.rotation.z=-.35,i.add(l);let u=new Ue(new yr(.03,10,8),new tt({color:"#fff6d0",emissive:"#ffe08a",emissiveIntensity:1.4}));u.position.set(.29,.2,0),i.add(u);let f=new _t(.075,.075,.07,14);f.rotateX(Math.PI/2);for(let[h,d]of[[.18,.16],[.18,-.16],[-.2,.16],[-.2,-.16]]){let p=new Ue(f,t);p.position.set(h,.075,d),i.add(p)}return i.rotation.y=-.55,i.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),i}var fp=null;function oE(){let i=new vt;i.visible=!1,fp||(fp=Kn(128,128,(s,r,a)=>{s.fillStyle="#b07a43",s.fillRect(0,0,r,a);for(let o=0;o<a;o+=32)s.fillStyle=o%64?"#a06c3a":"#bb8550",s.fillRect(0,o+2,r,28);s.strokeStyle="#6b4424",s.lineWidth=10,s.strokeRect(5,5,r-10,a-10),s.beginPath(),s.moveTo(10,10),s.lineTo(r-10,a-10),s.stroke()}));let e=new tt({map:fp,roughness:.85}),t=new Ue(new qe(.19,.19,.19),e);t.position.set(0,.4,.26),t.rotation.y=.2;let n=new Ue(new qe(.17,.17,.17),e);n.position.set(.02,.58,.25),n.rotation.y=-.25;for(let s of[t,n])s.castShadow=!0,i.add(s);return i}function cE(i){let e=[],t=[],n=[],s=[],r=[],a=[],o=E=>E.map(M=>Et(M)),c={1:o(["#f1e6d0","#eee0c6","#f3ead8"]),2:o(["#d8bd8f","#cfae7c","#e0c79c","#c9a678","#d6b88a"]),3:o(["#eadfca","#e8d5b5","#f1e6d0","#dccab0","#e9d0ad","#ecd9bf"]),4:o(["#f4efe6","#efe6d6","#f2e2c6","#f6f0e4"]),5:o(["#b9b3a8","#a89f92","#c9c2b5"]),6:o(["#d2b98c"])},l=[o(["#84452f","#78402e","#8f5034","#7c4a36","#965236","#8a4b35"]),o(["#4b5563","#525c6b","#444c58"]),o(["#c4643c","#b85a36","#cf7046"]),o(["#7e848c","#8b8f94","#6f757d"])],u=Et("#cdb48a"),f=o(["#b5694a","#c9b08a","#a65f45"]),h=0,d=1,p=0,b=(E,M,v,S,L,P,O=p)=>{let X=M[0]-E[0],oe=M[1]-E[1],R=M[2]-E[2],j=v[0]-E[0],V=v[1]-E[1],Z=v[2]-E[2],xe=oe*Z-R*V,Y=R*j-X*Z,ae=X*V-oe*j,q=Math.hypot(xe,Y,ae)||1;xe/=q,Y/=q,ae/=q;for(let[Ae,N]of[[E,S],[M,L],[v,P||L]])e.push(Ae[0],Ae[1],Ae[2]),t.push(xe,Y,ae),n.push(N.r,N.g,N.b),s.push(h),r.push(O),a.push(d)},m=(E,M,v,S,L,P,O)=>{b(E,M,v,L,L,P,O),b(E,v,S,L,P,P,O)},g=(E,M)=>E[M%E.length];for(let E of Dt.h){let[M,v,S,L,P,O,X,oe,R,j,V,Z]=E,xe=M/10,Y=v/10;if(!i(xe,Y,Math.max(S,L)/20))continue;let ae=Ya(M,v),q=S/10*Ut,Ae=L/10*Ut,N=P/10*Math.PI/180,D=Math.cos(N),B=Math.sin(N),H=-B,z=D,W=(ie,Be)=>[ae[0]+D*ie+H*Be,ae[1]+B*ie+z*Be],U=O/100*Ut,k=X/100*Ut;d=V/100*Ut;let J=g(c[R]||c[3],Z*7+3).clone().multiplyScalar(.95+ft(Z,2)*.1),Q=J.clone().multiplyScalar(.72),ce=g(l[j]||l[0],Z*5+1).clone().multiplyScalar(.9+ft(Z,6)*.18);if(oe===3){let ie=q,Be=10,Fe=Zi(xe,Y),Ce=Pt+Fe-.006,A=Ce+.006+U,T=A+k;h=Ce,p=6;for(let K=0;K<Be;K++){let ye=K/Be*Math.PI*2,de=(K+1)/Be*Math.PI*2,Me=[ae[0]+Math.cos(ye)*ie,ae[1]+Math.sin(ye)*ie],Pe=[ae[0]+Math.cos(de)*ie,ae[1]+Math.sin(de)*ie];m([Pe[0],Ce,Pe[1]],[Me[0],Ce,Me[1]],[Me[0],A,Me[1]],[Pe[0],A,Pe[1]],u.clone().multiplyScalar(.72),u,6);let ue=[ae[0]+Math.cos(ye)*ie*1.18,ae[1]+Math.sin(ye)*ie*1.18],me=[ae[0]+Math.cos(de)*ie*1.18,ae[1]+Math.sin(de)*ie*1.18];b([me[0],A-k*.06,me[1]],[ue[0],A-k*.06,ue[1]],[ae[0],T,ae[1]],l[1][0],l[1][0],l[1][1],11)}continue}let ee=[W(-q/2,-Ae/2),W(q/2,-Ae/2),W(q/2,Ae/2),W(-q/2,Ae/2)],be=9,Te=-9;for(let[ie,Be]of ee){let Fe=Zi(ie/Ut+500,Be/Ut+500);be=Math.min(be,Fe),Te=Math.max(Te,Fe)}let fe=Pt+be-.006,he=Pt+Te+U;h=Pt+Te,p=R;for(let ie=0;ie<4;ie++){let Be=ee[ie],Fe=ee[(ie+1)%4];m([Fe[0],fe,Fe[1]],[Be[0],fe,Be[1]],[Be[0],he,Be[1]],[Fe[0],he,Fe[1]],Q,J,R)}let Oe=10+j,te=Math.min(Ae*.09,.012),ne=(ie,Be,Fe)=>{let Ce=W(ie,Be);return[Ce[0],Fe,Ce[1]]},se=he-k*.1*(te>0);if(oe===2||k<.002){let ie=ce.clone().multiplyScalar(.95);if(m(ne(-q/2,-Ae/2,he),ne(q/2,-Ae/2,he),ne(q/2,Ae/2,he),ne(-q/2,Ae/2,he),ie,ie,13),q>.04&&Z%3===0){let Be=Math.min(q,Ae)*.22,Fe=Be*.7,Ce=q*.18;p=6;for(let A=0;A<4;A++){let T=[[-1,-1],[1,-1],[1,1],[-1,1]][A],K=[[-1,-1],[1,-1],[1,1],[-1,1]][(A+1)%4];m(ne(Ce+K[0]*Be/2,K[1]*Be/2,he),ne(Ce+T[0]*Be/2,T[1]*Be/2,he),ne(Ce+T[0]*Be/2,T[1]*Be/2,he+Fe),ne(Ce+K[0]*Be/2,K[1]*Be/2,he+Fe),c[5][0],c[5][1],6)}m(ne(Ce-Be/2,-Be/2,he+Fe),ne(Ce+Be/2,-Be/2,he+Fe),ne(Ce+Be/2,Be/2,he+Fe),ne(Ce-Be/2,Be/2,he+Fe),c[5][2],c[5][2],13)}continue}let ve=he+k,I=q/2+te,we=Ae/2+te,Ne=ce.clone().multiplyScalar(.82),Ie=ce.clone().multiplyScalar(1.08);if(oe===0){let ie=q/2+te*.6;m(ne(-I,-we,se),ne(I,-we,se),ne(ie,0,ve),ne(-ie,0,ve),Ne,ce,Oe),m(ne(I,we,se),ne(-I,we,se),ne(-ie,0,ve),ne(ie,0,ve),Ie,ce,Oe);let Be=J.clone().multiplyScalar(.97);b(ne(-q/2,-Ae/2,he),ne(-q/2,Ae/2,he),ne(-q/2,0,ve-k*.02),Be,Be,Be,6),b(ne(q/2,Ae/2,he),ne(q/2,-Ae/2,he),ne(q/2,0,ve-k*.02),Be,Be,Be,6)}else{let ie=Math.max(0,q/2-Ae/2);m(ne(-I,-we,se),ne(I,-we,se),ne(ie,0,ve),ne(-ie,0,ve),Ne,ce,Oe),m(ne(I,we,se),ne(-I,we,se),ne(-ie,0,ve),ne(ie,0,ve),Ie,ce,Oe),b(ne(I,-we,se),ne(I,we,se),ne(ie,0,ve),ce,ce,ce,Oe),b(ne(-I,we,se),ne(-I,-we,se),ne(-ie,0,ve),ce.clone().multiplyScalar(.92),ce,ce,Oe)}if(ft(Z,9)<.55&&Ae>.012){let ie=Math.max(.0035,Ae*.09),Be=(ft(Z,10)-.5)*q*.6,Fe=Ae*.14,Ce=he+k*.55,A=ve+k*.22+ie,T=g(f,Z),K=T.clone().multiplyScalar(.8);p=20;let ye=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([de,Me])=>[Be+de*ie/2,Fe+Me*ie/2]);for(let de=0;de<4;de++){let Me=ye[de],Pe=ye[(de+1)%4];m(ne(Pe[0],Pe[1],Ce),ne(Me[0],Me[1],Ce),ne(Me[0],Me[1],A),ne(Pe[0],Pe[1],A),K,T,20)}m(ne(ye[0][0],ye[0][1],A),ne(ye[1][0],ye[1][1],A),ne(ye[2][0],ye[2][1],A),ne(ye[3][0],ye[3][1],A),K,K,20)}}for(let E=0;E<e.length;E+=9)if(t[E+1]<-.2){for(let S=0;S<9;S++)t[E+S]=-t[E+S];for(let S=0;S<3;S++){let L=E+3+S,P=E+6+S;[e[L],e[P]]=[e[P],e[L]]}let M=E,v=(S,L)=>{for(let P=0;P<L;P++){let O=M/3*L+L+P,X=M/3*L+2*L+P;[S[O],S[X]]=[S[X],S[O]]}};v(n,3),v(s,1),v(r,1),v(a,1)}let x=new gt;x.setAttribute("position",new Je(e,3)),x.setAttribute("normal",new Je(t,3)),x.setAttribute("color",new Ct(new Uint8Array(n.map(E=>Math.round(Math.min(1,E)*255))),3,!0)),x.setAttribute("bb",new Je(s,1)),x.setAttribute("sh",new Je(a,1)),x.setAttribute("st",new Ct(new Uint8Array(r),1));let y=new tt({vertexColors:!0,roughness:.8,metalness:0});y.onBeforeCompile=E=>{E.uniforms.uNight=fi,E.vertexShader=`attribute float bb; attribute float sh; attribute float st; varying float vBB; varying float vSH; varying float vST; varying vec3 vHP; varying vec3 vHN;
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
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`)};let _=new Ue(x,y);_.castShadow=!0,_.receiveShadow=!0,Ke.add(_),Tu.houses=_}var Cp=null;function Va(i,e,t,n,s,r,a,o){let c=new li(i,e,t,2,n),l=c.index?c.toNonIndexed():c;if(l.translate(s,r,a),o){let u=new Ye(o),f=l.attributes.position.count,h=new Float32Array(f*3);for(let d=0;d<f;d++)u.toArray(h,d*3);l.setAttribute("color",new Ct(h,3))}return l}function dp(i){let e=i.map(s=>s.index?s.toNonIndexed():s),t=["position","normal","color"].filter(s=>e.every(r=>r.attributes[s])),n=new gt;for(let s of t){let r=e.reduce((c,l)=>c+l.attributes[s].array.length,0),a=new Float32Array(r),o=0;for(let c of e)a.set(c.attributes[s].array,o),o+=c.attributes[s].array.length;n.setAttribute(s,new Ct(a,3))}return n}function lE(){let i=[],e=[],t=[],n="#fbf8f1",s="#8f9cb0",r="#b9c3d1",a="#1f232b",o="#ffa630",c=(d,p,b,m,g=0,x=0,y=0)=>{i.push(...d,...p,...b);let _=new Ye(m);for(let E=0;E<3;E++)e.push(_.r,_.g,_.b);t.push(g,x,y)},l=[.052,.004,0],u=[-.042,.004,0],f=[[.012,.017,0],[.012,.002,.016],[.012,-.012,0],[.012,.002,-.016]];for(let d=0;d<4;d++){let p=f[d],b=f[(d+1)%4];c(l,p,b,n),c(u,b,p,d===2||d===1?n:"#eef0f2")}c([.052,.006,0],[.07,.002,0],[.052,0,.004],o),c([.052,.006,0],[.052,0,-.004],[.07,.002,0],o);for(let d of[1,-1]){c([-.036,.004,0],[-.07,.002,d*.024],[-.058,.003,0],s);let p=[.024,.006,d*.012],b=[-.02,.006,d*.012],m=[.02,.005,d*.062],g=[-.03,.004,d*.058],x=[.008,.003,d*.098],y=[-.026,.003,d*.094],_=[-.022,.002,d*.132];c(p,b,m,r,0,0,.5),c(b,g,m,s,0,.5,.5),c(m,g,x,s,.5,.5,.78),c(g,y,x,s,.5,.78,.78),c(x,y,_,a,.78,.78,1)}let h=new gt;return h.setAttribute("position",new Je(i,3)),h.setAttribute("color",new Je(e,3)),h.setAttribute("wing",new Je(t,1)),h.computeVertexNormals(),h}function hE(){let i=[],e=An===2?21:14,t=lE(),n=new tt({vertexColors:!0,roughness:.75,side:Jt,flatShading:!0});n.onBeforeCompile=p=>{p.uniforms.uTime=nr,p.vertexShader=`uniform float uTime; attribute float wing;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 7. + instanceMatrix[3].z * 3.;
        float glide = smoothstep(-.35, .35, sin(uTime * .8 + ph * 1.7));           // tant\xF4t elles battent des ailes, tant\xF4t elles planent
        float flap = mix(.32, sin(uTime * 9.5 + ph), glide);
        float w = wing * wing;
        transformed.y += w * flap * .07 + wing * .006;
        transformed.z *= 1. - w * abs(flap) * .12;
      #endif`)};let s=new pn(t,n,e);s.castShadow=!1,s.frustumCulled=!1,Ke.add(s);let r=[[-2.2,-1.6,2.2,1.9,.21],[2.6,1.4,1.7,2.3,-.17],[.4,-3.4,2.8,2.7,.13]].slice(0,e/7),a=new ot,o=new Ot,c=new Cn,l=new C,u=new C(1,1,1);i.push(p=>{let b=fi.value<.55;if(s.visible=b,!b)return;let m=0;r.forEach(([g,x,y,_,E],M)=>f(v=>{let S=p*E+v*.16+M*2,L=y+Math.sin(p*.5+v)*.25+v%3*.12;l.set(g+Math.cos(S)*L,_+Math.sin(p*1.3+v*1.7)*.12+v%2*.08,x+Math.sin(S)*L*.7),c.set((E>0?-.3:.3)+Math.sin(p*1.1+v)*.12,-S-(E>0?Math.PI/2:-Math.PI/2),Math.sin(p*1.3+v*1.7)*.1,"YXZ"),o.setFromEuler(c),a.compose(l,o,u.set(1,1,1).multiplyScalar((.85+v%3*.12)*.7)),m<e&&s.setMatrixAt(m++,a)})),s.instanceMatrix.needsUpdate=!0});function f(p){for(let b=0;b<7;b++)p(b)}let h=[],d=(p,b)=>!Vu(p/10,b/10,1.5);for(let p of Dt&&Dt.c||[]){let b=[];for(let m=0;m<p.length;m+=2){let g=d(p[m],p[m+1]);if(!g&&b.length)for(let x=1;x<8&&!g;x++)g=d(ln(b[b.length-2],p[m],x/8),ln(b[b.length-1],p[m+1],x/8));g?(b.length>=4&&h.push(b),b=[],d(p[m],p[m+1])||b.push(p[m],p[m+1])):b.push(p[m],p[m+1])}b.length>=4&&h.push(b)}if(h.length){let p=h.map(Y=>{let ae=[];for(let N=0;N<Y.length;N+=2){let[D,B]=Ya(Y[N],Y[N+1]);ae.push(new Ee(D,B))}let q=0,Ae=[0];for(let N=1;N<ae.length;N++)q+=ae[N].distanceTo(ae[N-1]),Ae.push(q);return{p:ae,d:Ae,L:q}}).filter(Y=>Y.L>.3),b=Math.min(p.length,An===2?16:10),m=dp([Va(.1,.024,.05,.01,0,.02,0),Va(.06,.008,.047,.004,-.007,.056,0),Va(.012,.012,.052,.005,.046,.016,0)]),g=Va(.056,.02,.044,.006,-.007,.042,0),x=dp([-1,1].flatMap(Y=>[-1,1].map(ae=>{let q=new _t(.0115,.0115,.009,10);return q.rotateX(Math.PI/2),q.translate(Y*.031,.0115,ae*.023),q}))),y=dp([-1,1].flatMap(Y=>[Va(.004,.007,.011,.002,.0505,.024,Y*.016,"#fff6c8"),Va(.004,.006,.01,.002,-.0505,.024,Y*.017,"#ff3b30")])),_=new Bt({roughness:.32,clearcoat:.9,clearcoatRoughness:.2}),E=new tt({color:"#203a5c",roughness:.08,metalness:.55,envMapIntensity:1.6}),M=new tt({color:"#1d1d22",roughness:.8}),v=new en({vertexColors:!0,toneMapped:!1}),S=new pn(m,_,b),L=new pn(g,E,b),P=new pn(x,M,b),O=new pn(y,v,b),X=["#e74c3c","#ffcf3a","#3d8bfd","#f4f1ea","#2ecc71","#ff8a3a","#9b6bff","#1abc9c","#ff7aa2","#5a6b7d"];for(let Y=0;Y<b;Y++)S.setColorAt(Y,Et(X[Y%X.length]));let oe=new mn(.14,.085);oe.rotateX(-Math.PI/2),oe.translate(0,.0015,0);let R=new pn(oe,new en({map:co(),color:"#000",transparent:!0,opacity:.42,depthWrite:!1}),b);for(let Y of[S,L,P,O,R])Y.castShadow=!1,Y.receiveShadow=Y!==O&&Y!==R,Y.frustumCulled=!1,Ke.add(Y);let j=Y=>Y.map((ae,q)=>q%4===3),V=Array.from({length:b},(Y,ae)=>({r:p[ae%p.length],s:ft(ae,40)*p[ae%p.length].L,dir:ft(ae,41)<.5?1:-1,sp:.16+ft(ae,42)*.1,wait:0})),Z=j(V),xe=0;i.push(Y=>{let ae=Math.min(.1,Math.max(0,Y-xe));xe=Y,V.forEach((q,Ae)=>{q.wait>0?q.wait-=ae:q.s+=q.dir*q.sp*ae,q.s>q.r.L&&(q.s=q.r.L,q.dir=-1,q.wait=.8+ft(Ae,43)*2),q.s<0&&(q.s=0,q.dir=1,q.wait=.8+ft(Ae,44)*2);let N=q.r.d,D=1;for(;D<N.length-1&&N[D]<q.s;)D++;let B=q.r.p[D-1],H=q.r.p[D],z=(q.s-N[D-1])/Math.max(1e-6,N[D]-N[D-1]),W=B.x+(H.x-B.x)*z,U=B.y+(H.y-B.y)*z,k=Math.atan2(-(H.y-B.y)*q.dir,(H.x-B.x)*q.dir),J=q.wait>0?0:Math.abs(Math.sin(Y*22+Ae))*.0012;l.set(W,Pt+Ui(W,U)+.001+J,U),c.set(0,k,0),o.setFromEuler(c),a.compose(l,o,(Z[Ae]?u.set(1.18,1.16,1.02):u.set(1,1,1)).multiplyScalar(.55)),S.setMatrixAt(Ae,a),L.setMatrixAt(Ae,a),P.setMatrixAt(Ae,a),O.setMatrixAt(Ae,a),R.setMatrixAt(Ae,a)}),S.instanceMatrix.needsUpdate=!0,L.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,O.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,v.color.setScalar(.55+fi.value*1.6)})}i.push(()=>{if(Ji.cafeGlass){let p=fi.value;Ji.cafeGlass[0].emissiveIntensity=p*1.6,Ji.cafeGlass[1].emissiveIntensity=p*1.2}}),Cp=p=>{for(let b of i)b(p)}}var io=null;Ve.sync=(i,e)=>{if(!Ve.ok||!i)return;Sn=i;for(let s of i.players){FS(s,e===s.n);let r=Tt[s.n];r.g.visible=!$c.has(s.n),r.mau.visible=!!s.maurice;let a=r.forceQ!=null?r.forceQ:s.mission==="Quad"&&!s.hosp&&!s.jail,o=a?.2:0;r.quad.visible=a,r.crates.visible=r.forceC!=null?r.forceC:s.mission==="M2",r.body.position.y=o,r.lift=o,r.sp.position.y=r.hy+o,r.mau.position.y=r.mauY+o,r.crates.position.y=o,kS(s)}for(let s of tr)i.players.some(r=>r.n===s)||(Tt[s].g.visible=!1);zS(i);let t=i.players[i.cur];if(t&&!i.over&&!t.rank){let s=Tt[t.n],r=Et($t.colors[t.n]);io!==t.n&&(ao.uniforms.uA.value=0,io=t.n,hn()>0&&Yu(s.at.clone().setY(s.at.y+.005),$t.colors[t.n],.9,.7)),jn.visible=!0,ui.visible=!0,ao.uniforms.uCol.value.copy(r),Ou.color.copy(r).multiplyScalar(2),Qt.has(X0)||Qt.add(X0)}else jn.visible=!1,ui.visible=!1,io=null;let n=Math.max(0,...i.players.map(s=>s.rank?1:(T0[s.pos]!=null?T0[s.pos]:s.pos)/59));if(ib(i.over?.92:Pu(.12,.95,n)*.92),Oi&&Mn!=="free"){let s=i.players.find(r=>r.n===Oi);s&&uo(s)}ht()};function X0(){if(!io||!jn.visible)return!1;let i=Tt[io];return jn.position.set(i.g.position.x,i.g.position.y+1.2,i.g.position.z),ui.position.set(i.g.position.x,i.at.y+.006,i.g.position.z),!!i.anim}Ve.follow=i=>{if(!Ve.ok||(Oi=i,performance.now()<ei))return;Mn="follow",Is(!1);let e=Sn&&Sn.players.find(t=>t.n===i);e&&uo(e),ht()};Ve.overview=()=>{Ve.ok&&(Mn="overview",ei=0,Oi=null,qu(),Is(!1),ht())};Ve.recenter=()=>{if(ei=0,Mn="follow",Is(!1),Oi&&Sn){let i=Sn.players.find(e=>e.n===Oi);if(i){uo(i),ht();return}}Ve.overview()};Ve.setMe=(i,e)=>{Ve.ok&&(lb(i,e),Sn&&Ve.sync(Sn))};var Or=null,$c=new Set;function uE(i){if(!i)return null;let e=Dt&&Dt.places||[],t=Dt&&Dt.spots||{};if(i.place){let n=e.find(s=>s[0]===i.place);if(n)return{x:n[1],y:n[2],r:Math.max(n[4],n[5])}}return i.spot&&t[i.spot]?{x:t[i.spot][0],y:t[i.spot][1],r:i.spot==="tours"?34:24}:i.tile!=null&&Nt&&Nt.pos[i.tile]?{x:Nt.pos[i.tile][0],y:Nt.pos[i.tile][1],r:18}:null}Ve.flyTo=i=>{if(!Ve.ok)return!1;let e=uE(i);if(!e)return!1;let t=tn(e.x,e.y),n=lt.aspect<.9;Or&&Qt.delete(Or),Mn="free",ei=performance.now()+1e9,Is(!1),Ps=2.3,Du=i.up!=null&&i.place&&Ap[i.place]!=null,Du&&(Xu=Ap[i.place]-(_n?Ui(t.x,t.z)*.8:0)+i.up*Ut),Object.assign(at,{tx:t.x,tz:t.z,pol:i.pol||.96,az:ho()+(i.az!=null?i.az:-.32),dist:rn(lo(e.r*Ut*(n?1.25:1.05))*(i.zoom||1),i.near||1.25,4)});let s=0;Or=c=>(s+=c,at.az+=c*(.05+.13*rn((s-.4)/1.4,0,1)),!0),Qt.add(Or),$c.clear();let r=Math.sin(at.pol)*at.dist,a=new C,o=[0,.3,.6,.9].map(c=>new fc(t,new C(t.x+r*Math.sin(at.az+c),t.y+Math.cos(at.pol)*at.dist,t.z+r*Math.cos(at.az+c))));for(let c in Tt){let l=Tt[c];if(!l.g.visible)continue;(l.g.position.distanceTo(t)<Math.max(.55,at.dist*.55)||o.some(f=>f.closestPointToPoint(l.g.position,!0,a).distanceTo(l.g.position)<Math.max(.4,at.dist*.3)))&&($c.add(c),l.g.visible=!1)}return ht(),!0};Ve.flyEnd=()=>{if(Du&&(Xu=0,Du=!1),!!Or){Qt.delete(Or),Or=null;for(let i of $c)Tt[i]&&(!Sn||Sn.players.some(e=>e.n===i))&&(Tt[i].g.visible=!0);if($c.clear(),!!Ve.ok){if(ei=0,Ps=2.8,Yn(1.6,()=>{Ps=5.5}),Oi&&Sn){let i=Sn.players.find(e=>e.n===Oi);if(i){Mn="follow",uo(i),ht();return}}Ve.overview()}}};var vn=null,so=null;function Fp(){vn&&(Ke.remove(vn),vn.traverse(i=>{i.geometry&&i.geometry.dispose()}),vn=null,so&&(Qt.delete(so),so=null),Ve._freeze=!1,jn&&(jn.visible=!0),ui&&(ui.visible=!0))}function fE(i,e,t,n){let s=["#f4c34a","#c9d2dc","#d58a4a"][i],r=["#8a5a10","#5d6670","#7a4120"][i],a=Kn(256,256,u=>{let f=u.createLinearGradient(0,0,0,256);f.addColorStop(0,s),f.addColorStop(1,r),u.fillStyle=f,u.fillRect(0,0,256,256),u.font='400 170px "Lilita One",sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineWidth=22,u.strokeStyle="#1b0f08",u.strokeText(String(i+1),128,140),u.fillStyle="#fff",u.fillText(String(i+1),128,140)}),o=new Bt({color:s,metalness:i===0?.7:.55,roughness:.3,clearcoat:.6}),c=new Bt({map:a,metalness:.2,roughness:.35,clearcoat:.8}),l=new Ue(new li(e,t,n,3,.03),[o,o,o,o,c,o]);return l.castShadow=l.receiveShadow=!0,l}Ve.podium=i=>{if(!Ve.ok||!i||!i.length)return;Fp(),zu(!1);let e=Nt.pos[59],t=tn(e[0],e[1],0),n=new C(-t.x,0,-t.z).normalize(),s=t.x+n.x*1.05,r=t.z+n.z*1.05,a=Pt+Ui(s,r);vn=new vt,vn.position.set(s,a-1.2,r),Ke.add(vn);let o=new Bt({color:"#7a1420",roughness:.75,sheen:1,sheenColor:Et("#ff6a7a")}),c=new Ue(new _t(1.08,1.16,.26,72),[o,new tt({color:"#2a1810",roughness:.4}),o]);c.position.y=.13,c.receiveShadow=!0,vn.add(c);let l=new Ue(new zi(1.1,.028,10,96),rb());l.rotation.x=Math.PI/2,l.position.y=.26,vn.add(l);let u=new Ue(new zi(1.14,.012,6,96),new tt({color:"#fff2c0",emissive:"#ffd77a",emissiveIntensity:2.6}));u.rotation.x=Math.PI/2,u.position.y=.2,vn.add(u);let f=ho(),h=f,d=[{x:0,h:.62},{x:-.6,h:.44},{x:.6,h:.31}],p=[];d.forEach((x,y)=>{if(!i[y])return;let _=fE(y,.54,x.h,.5);_.position.set(x.x,.26+x.h/2,0),vn.add(_),p.push(new C(x.x,.26+x.h,0))});for(let x=3;x<i.length;x++){let y=x-3,_=y%2?-1:1,E=(96+Math.floor(y/2)*30)*Math.PI/180;p.push(new C(Math.sin(E)*_*.88,.26,Math.cos(E)*.88))}vn.rotation.y=h,ti(1.1,x=>{vn.position.y=a-1.2+1.2*zr(x)}),Ve._freeze=!0,jn&&(jn.visible=!1),ui&&(ui.visible=!1),jt.maurice&&(jt.maurice.visible=!1);for(let x of tr)Tt[x]&&!i.includes(x)&&(Tt[x].g.visible=!1);let b=[2.9,1.6,.9,.35,.35,.35,.35,.35];i.forEach((x,y)=>{let _=Tt[x];_&&(_.g.visible=!1,Yn(b[y]||.35,()=>{if(!vn)return;let E=p[y].clone().applyAxisAngle(new C(0,1,0),h).add(new C(s,a,r));_.g.position.copy(E),_.at=E.clone(),_.g.rotation.y=h,_.tsc=y===0?1.16:y<3?1.04:.82,_.g.visible=!0,_.body.position.y=0,_.lift=0,_.sp.position.y=_.hy,_.quad.visible=!1,_.crates.visible=!1,_.mau.visible=!1,ti(.55,M=>_.g.scale.setScalar(_.tsc*zr(M))),St.glow.emit({at:E.clone().setY(E.y+.5),n:y===0?60:26,palette:y===0?["#ffd34a","#fff3c0","#ffffff"]:["#ffffff",$t.colors[x]||"#ffd34a"],hdr:2.4,size:.07,speed:2,up:1,life:1,grav:-1.5}),y===0&&(St.conf.burst(E.clone().setY(E.y+1.2),180,sb,1.3),Gu(E.clone().setY(E.y+1),"#ffd34a",7,1.6),er(.5),Ku(E.clone().setY(E.y+1.55),"CHAMPION !","#ffd34a",.55,2.6)),ht()}))}),ib(.88,!0);for(let x=0;x<6;x++)Yn(3+x*2.4,()=>{vn&&_b(3)});Mn="free",ei=performance.now()+1e9,Is(!1);let m=lt.aspect<.9,g=m?-.1:-.8;Object.assign(at,{tx:s+Math.sin(f)*g,tz:r+Math.cos(f)*g,pol:m?.98:1,az:f,dist:lo(m?2:2.45)}),Yn(3.6,()=>{if(!vn||so)return;let x=0;so=y=>vn?(x+=y,at.az=f+Math.sin(x*.22)*.55,!0):!1,Qt.add(so),ht()}),ht()};Ve.endPodium=()=>{Fp(),ht()};Ve.reset=()=>{if(Ve.ok){Fp(),zu(!1),Sn=null,io=null;for(let i in Qn)Qn[i].shown={y:0,o:0},Qn[i].cubes.count=0,Qn[i].sig="",Qn[i].sigObj=null;jt.missionSig="",jt.trophSig="",Jc=-1,Zc(0),Jc=0,Ve.overview(),hn()>0&&!Qc&&(Object.assign(ut,{tx:0,tz:0,dist:at.dist*2.1,pol:.2,az:at.az-1.3}),Ps=1.7,Yn(2.6,()=>{Ps=5.5}))}};var Ki=null,dE=(i,e,t,n,s)=>{let r=s*s,a=r*s;return .5*(2*e+(-i+t)*s+(2*i-5*e+4*t-n)*r+(-i+3*e-3*t+n)*a)};Ve.intro=(i,e=7)=>new Promise(t=>{if(!Ve.ok||hn()===0||Qc){t();return}Ve.skipIntro(),Ve.idleSpin(!1);let n=Dt&&Dt.spots||{},s=ho(),r=lt.aspect<.9,a=(g,x)=>{let y=tn(g,x,0);return[y.x,y.z]},o=n.cafe?a(n.cafe[0],n.cafe[1]):[-1.5,.8],c=Nt.pos[0],l=a(c[0],c[1]),u=[(o[0]+l[0])/2,(o[1]+l[1])/2],f=[[o[0],o[1],r?2.8:2.4,1.1,s+.85],[o[0]+.3,o[1]+.2,r?3.8:3.4,1,s+.7],[u[0],u[1]+.5,r?7.6:6.8,.78,s+.4],[l[0],l[1]+.2,r?3.6:3.2,1,s+.15],[l[0],l[1]+.25,r?4.4:4,.92,s]],h=f.length-1,d=i.filter(g=>Tt[g]);for(let g of d)Tt[g].hold=!0,Tt[g].g.scale.setScalar(.001);let p=0;Mn="free",ei=performance.now()+1e9,Is(!1);let b=g=>{if(Ki!==b)return!1;b.manual||(b.t=(performance.now()-b.t0)/1e3/e);let x=Math.min(1,b.t),y=oo(x)*h,_=Math.min(h-1,Math.floor(y)),E=y-_,M=L=>f[Math.max(0,Math.min(h,L))],v=L=>dE(M(_-1)[L],M(_)[L],M(_+1)[L],M(_+2)[L],E);Object.assign(ut,{tx:v(0),tz:v(1),dist:v(2),pol:v(3),az:v(4)}),Object.assign(at,ut);let S=Math.floor(rn((x-.68)/.22,0,1)*d.length+(x>.68?1:0));for(;p<Math.min(S,d.length);){let L=Tt[d[p]],P=p++;if(L.hold=!1,ti(.5,O=>L.g.scale.setScalar(Math.max(.001,L.tsc*zr(O)))),St.glow.emit({at:L.g.position.clone().setY(L.g.position.y+.5),n:18,palette:["#ffffff",$t.colors[d[P]]||"#ffd34a"],hdr:2.2,size:.06,speed:1.6,up:1,life:.7,grav:-1.5}),window.SND&&SND.select&&P===d.length-1)try{SND.stamp()}catch{}}return x>=1?(m(),!1):!0},m=()=>{if(Ki===b){Ki=null;for(let g of d){let x=Tt[g];x.hold=!1,x.g.scale.x<x.tsc*.9&&x.g.scale.setScalar(x.tsc)}ei=0,Mn="overview",Ps=3,Yn(1.2,()=>{Ps=5.5}),t(),ht()}};b.t=0,b.t0=performance.now(),Ki=b,b.finish=m,Qt.add(b),ht()});Ve.skipIntro=()=>{Ki&&Ki.finish&&Ki.finish()};Ve.idleSpin=i=>{Ve.ok&&(Ve._spin&&(Qt.delete(Ve._spin),Ve._spin=null),i&&(qu(),at.pol=.78,at.dist=lo(lt.aspect<.9?7.4:9.5),Ve._spin=e=>(at.az+=e*.09,ut.az=at.az,!0),Qt.add(Ve._spin),ht()))};function pE(i,e){if(!yn.post)return;let t=Rt.extensions;if(!Rt.capabilities.isWebGL2||!(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"))){yn.post=!1,Rt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));return}try{let n=new sn(i,e,{type:gn,samples:/nomsaa/.test(Qs)?0:Rt.capabilities.isWebGL2?yn.msaa:0});if(In=new lu(Rt,n),In.addPass(new hu(Ke,lt)),In.addPass(new Js({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); bool bad = !(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b) || c.r > 6e4 || c.g > 6e4 || c.b > 6e4;
          gl_FragColor = bad ? vec4(0., 0., 0., 1.) : vec4(clamp(c.rgb, 0., 24.), c.a); }`})),Qa=new ka(new Ee(i/2,e/2),.38,.4,1.65),/nobloom/.test(Qs)||In.addPass(Qa),Br=new Js({uniforms:{tDiffuse:{value:null},uTime:{value:0},uNight:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uNight; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - .5;
          float v = smoothstep(.9, .28, length(d * vec2(1., .92))); c.rgb *= mix(.62 - uNight * .1, 1., v);
          float l = dot(c.rgb, vec3(.2126, .7152, .0722)); c.rgb = mix(vec3(l), c.rgb, 1.1);
          c.rgb *= mix(vec3(1.03, 1., .96), vec3(.96, .98, 1.06), uNight);
          c.rgb += (fract(sin(dot(vUv * vec2(812., 931.) + fract(uTime) * 61.7, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .018 * max(l, .05);
          gl_FragColor = c; }`}),/nograde/.test(Qs)||In.addPass(Br),!/notilt/.test(Qs))for(let s of[[1,0],[0,1]]){let r=new Js({uniforms:{tDiffuse:{value:null},uDir:{value:new Ee(s[0],s[1])},uPx:{value:new Ee(1/i,1/e)},uFocus:{value:.5},uBand:{value:.2},uAmt:{value:An===2?2.3:1.7}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uDir; uniform vec2 uPx; uniform float uFocus; uniform float uBand; uniform float uAmt; varying vec2 vUv;
          void main(){ float dy = vUv.y - uFocus; float k = smoothstep(uBand, uBand + .34, abs(dy) * (dy > 0. ? 1.15 : .55)); float r = k * k * uAmt;
            if (r < .05) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
            vec2 st = uDir * uPx * r; vec4 c = texture2D(tDiffuse, vUv) * .2270;
            c += (texture2D(tDiffuse, vUv + st * 1.3846) + texture2D(tDiffuse, vUv - st * 1.3846)) * .3162;
            c += (texture2D(tDiffuse, vUv + st * 3.2308) + texture2D(tDiffuse, vUv - st * 3.2308)) * .0703;
            gl_FragColor = c; }`});Cs.push(r),In.addPass(r)}In.addPass(new uu)}catch{In=null,Qa=null,Br=null,Cs=[]}}function mE(i){if(!Cs.length)return;let e=Mn==="follow"&&Oi&&Tt[Oi];if(e){let n=e.g.position.clone();n.y+=.45,n.project(lt),Mi.goalF=qi.clamp((n.y+1)/2,.2,.8),Mi.goalBand=lt.aspect<.9?.1:.12}else Mi.goalF=lt.aspect<.9?.5:.47,Mi.goalBand=(lt.aspect<.9?.2:.24)+(Mn==="free"?.14*rn((3-ut.dist)/2,0,1):0);let t=1-Math.exp(-i*4);Mi.f+=(Mi.goalF-Mi.f)*t,Mi.band+=(Mi.goalBand-Mi.band)*t;for(let n of Cs)n.uniforms.uFocus.value=Mi.f,n.uniforms.uBand.value=Mi.band}var Dr=null;function gE(i){let e=o=>{for(let c=o;c;c=c.parent)if(!c.visible)return!1;return!0},t={[oi]:cn,[cn]:oi,[Jt]:Jt},n=new Map,s=0;for(let o of i)o.isLight||(o.updateMatrixWorld(!0),o.traverse(c=>{if(!c.isMesh||c.isInstancedMesh||c.isSkinnedMesh||c.isBatchedMesh||!c.castShadow||!e(c))return;let l=c.material,u=c.geometry;if(!l||Array.isArray(l)||!l.visible||l.alphaTest>0||l.transparent||l.alphaHash||l.displacementMap&&l.displacementScale||c.customDepthMaterial||c.morphTargetInfluences||!u||!u.attributes.position||u.morphAttributes&&Object.keys(u.morphAttributes).length||u.drawRange.start!==0||u.drawRange.count!==1/0)return;let f=l.shadowSide!=null?l.shadowSide:t[l.side];n.has(f)||n.set(f,[]),n.get(f).push(c),s++}));if(s<8)return;let r=new C;Dr=new vt,Dr.name="ombres-fixes";for(let[o,c]of n){let l=0,u=0;for(let x of c){let y=x.geometry;l+=y.attributes.position.count,u+=y.index?y.index.count:y.attributes.position.count}let f=new Float32Array(l*3),h=new Uint32Array(u),d=0,p=0;for(let x of c){let y=x.geometry,_=y.attributes.position,E=_.count;for(let M=0;M<E;M++)r.fromBufferAttribute(_,M).applyMatrix4(x.matrixWorld),f[(d+M)*3]=r.x,f[(d+M)*3+1]=r.y,f[(d+M)*3+2]=r.z;if(y.index){let M=y.index.array;for(let v=0;v<M.length;v++)h[p+v]=M[v]+d;p+=M.length}else{for(let M=0;M<E;M++)h[p+M]=d+M;p+=E}d+=E,x.castShadow=!1}let b=new gt;b.setAttribute("position",new Ct(f,3)),b.setIndex(new Ct(h,1)),b.computeBoundingSphere();let m=new en({colorWrite:!1,depthWrite:!1});m.shadowSide=o;let g=new Ue(b,m);g.castShadow=!0,g.frustumCulled=!1,g.layers.set(1),g.matrixAutoUpdate=!1,Dr.add(g)}Dr.layers.set(1),Ke.add(Dr);let a=new Set(Object.values(Ip));for(let o of i)!o.isLight&&!a.has(o)&&o.traverse(c=>{a.has(c)||(c.updateMatrix(),c.matrixAutoUpdate=!1)});Hn.shadow.camera.layers.enable(1),Dr.userData.merged=s}async function bE(){if(!Rt||!Ke||!lt)return;let i=new vt;i.position.set(0,-30,0);try{i.add(gb(),new Ue(Ja,Np),Rs("pleine")),i.add(new ls(new ki({map:bb("+1","#ffd34a"),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}))),i.add(new Ue(Hu||(Hu=new fs(.7,1,48)),new en({color:"#ffffff",transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}))),i.add(new Ue(new mn(.1,.1),new tt({map:co(),alphaTest:.4,roughness:.55}))),St.conf&&(St.conf.mesh.visible=!0),Ke.add(i),Rt.compileAsync?await Rt.compileAsync(Ke,lt):Rt.compile(Ke,lt)}catch{}Ke.remove(i),St.conf&&!St.conf.alive&&(St.conf.mesh.visible=!1)}function Au(){let i=$s.clientWidth,e=$s.clientHeight;if(!i||!e)return;if(Rt.setSize(i,e,!1),lt.aspect=i/e,lt.fov=lt.aspect<.9?46:38,lt.updateProjectionMatrix(),In){In.setSize(i,e),Qa&&Qa.resolution.set(i/2,e/2);let n=Rt.getPixelRatio();for(let s of Cs)s.uniforms.uPx.value.set(n/(i*n),n/(e*n))}let t=e*Rt.getPixelRatio()/(2*Math.tan(qi.degToRad(lt.fov)/2));for(let n of[St.glow,St.puff])n&&(n.mat.uniforms.uScale.value=t);Ka&&(Ka.material.uniforms.uScale.value=t),Mn==="overview"&&qu(),ht()}Ve.init=async i=>{$t=i,$s=i.container,i.names&&i.names.length&&(tr=i.names.slice());try{kn=document.createElement("canvas"),kn.className="stage3d",$s.appendChild(kn),Rt=new su({canvas:kn,antialias:!yn.post&&!zc,powerPreference:"high-performance",alpha:!1})}catch{return Ve.failed=!0,!1}kn.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ve.ok=!1,Ve.failed=!0,$t.onFail&&$t.onFail()}),oS=zc?1.5:2,Rt.setPixelRatio(Math.min(window.devicePixelRatio||1,zc?1.25:Wc?1.6:1.75)),Rt.shadowMap.enabled=!0,Rt.shadowMap.type=Er,Rt.shadowMap.autoUpdate=!1,Rt.debug.checkShaderErrors=/debug/.test(Qs),Rt.toneMapping=wr,Rt.toneMappingExposure=1,Wu=Rt.capabilities.getMaxAnisotropy(),lt=new un(40,1,.1,140),Yc=document.createElement("div"),Yc.className="fx3layer",$s.appendChild(Yc);try{await Promise.race([document.fonts.load('80px "Lilita One"'),new Promise(n=>setTimeout(n,1200))])}catch{}[Nt,Pp,Dt]=await Promise.all([fetch("data/board.json?v=6").then(n=>n.json()),fetch("data/tiles.json?v=6").then(n=>n.json()).catch(()=>({})),fetch("data/relief.json?v=18").then(n=>n.json()).catch(()=>null),fetch("data/terrain.bin?v=3").then(n=>n.ok?n.arrayBuffer():null).then(n=>{if(!n)return;let s=new Uint16Array(n);Wa=Math.round(Math.sqrt(s.length)),_n=new Float32Array(s.length);for(let r=0;r<s.length;r++)_n[r]=s[r]/1e4}).catch(()=>null)]);let t=Rt.capabilities.maxTextureSize>=8192&&!zc&&!Wc&&Math.max(screen.width,screen.height)*(window.devicePixelRatio||1)>=1800;xS(),_S();try{yS()}catch(n){console.warn("relief",n)}try{rE()}catch(n){console.warn("monuments",n)}try{gE(Ke.children.slice())}catch(n){console.warn("ombres fixes",n)}try{yn.ambient&&hE()}catch(n){console.warn("vie",n)}return bp("img/board_512.webp?v=6").then(n=>{n&&!J0&&C0(n)}),US(),VS(),IS(),TS(),wS(),XS(),St.glow=new Uu(An===2?700:400,!0),St.puff=new Uu(160,!1),St.conf=new Ep(An===0?120:220),Ke.add(St.glow.points,St.puff.points,St.conf.mesh),Si=new pn(ob(),cb(),48),Si.count=0,Si.castShadow=!0,Si.frustumCulled=!1,Ke.add(Si),jt.maurice=Rs("vide"),jt.maurice.visible=!1,Ke.add(jt.maurice,jt.missions,jt.troph),lb(i.me||"Reda",i.order),Zc(0),pE(Math.max(1,$s.clientWidth),Math.max(1,$s.clientHeight)),In&&In.setPixelRatio(Rt.getPixelRatio()),Au(),window.addEventListener("resize",Au),new ResizeObserver(Au).observe($s),mS(),qu(),Object.assign(ut,at),Ve.ok=!0,ht(),Yn(.3,bE),Yn(.6,()=>bp(`img/board_${t?4096:2048}.webp?v=6`).then(n=>{n&&C0(n)})),!0};Ve.pause=i=>{Iu=!!i,Iu||(qa=0,ht())};Ve.cardUrl=$0;Ve.TROPH_REF=K0;Ve.OBJ=Ru;Ve.MISS=Cu;Ve.quality=An;Ve.calm=i=>{_p=Math.max(_p,performance.now()+i)};Ve.dbg=()=>({renderer:Rt,scene:Ke,camera:lt,composer:In,Q:yn,tilt:Cs,bloom:Qa,anims:Qt,pawns:Tt,shadowProxy:Dr,idleDiv:Ur,pendingPR:qc});Ve.snapshot=()=>{if(!Ve.ok)return null;let i={...ut};Object.assign(ut,{tx:.3,tz:1.5,dist:lo(lt.aspect<.9?6:4.7),pol:.92,az:ho()+.32}),Mp(0),xb(vp),Q0();let e=Rt.domElement,t=document.createElement("canvas");t.width=e.width,t.height=e.height;try{t.getContext("2d").drawImage(e,0,0)}catch{return null}return Object.assign(ut,i),Mp(0),ht(),t};Ve._acc=(i,e,t)=>{let n=Tt[i];if(!n)return;n.forceQ=e,n.forceC=t;let s=e?.2:0;n.quad.visible=e,n.crates.visible=t,n.body.position.y=s,n.lift=s,n.sp.position.y=n.hy+s,n.crates.position.y=s,ht()};Ve._dbg={state:()=>({key:Hn.intensity,hemi:eo.intensity,env:Ke.environmentIntensity,n:fi.value,exp:Rt.toneMappingExposure,goal:Jc}),night:i=>{Zc(i),ht()},cam:i=>{Object.assign(at,i),Object.assign(ut,i),Mn="free",ei=performance.now()+1e9,ht()},camGet:()=>({cam:{...ut},goal:{...at},mode:Mn,near:lt.near,y:lt.position.y}),frame:(i,e,t,n,s)=>{let r=Tt[i];if(!r)return;Xu=s||0;let a={tx:r.g.position.x,tz:r.g.position.z,dist:e,pol:t,az:n};Object.assign(at,a),Object.assign(ut,a),Mn="free",ei=performance.now()+1e9,ht()},figState:i=>{let e=Tt[i];return e&&{vis:e.g.visible,pos:e.g.position.toArray().map(t=>+t.toFixed(2)),sc:+e.g.scale.x.toFixed(2),tsc:e.tsc,fig3d:e.fig3d,runW:e.runW,acts:e.acts?Object.keys(e.acts):null,runUntil:(e.runUntil||0)-performance.now()}},introAt:i=>{Ki&&(Ki.manual=!0,Ki.t=i,ht())},pos:i=>Tt[i]&&Tt[i].g.position.toArray(),lineup:(i,e,t,n)=>{Ve._freeze=!0,tr.filter(s=>Tt[s]&&Tt[s].g.visible).forEach((s,r)=>{let a=Tt[s];a.g.position.set(i+r*t,0,e),a.g.position.y=As(a.g.position),a.g.rotation.y=0,a.tsc=n||1.1,a.g.scale.setScalar(a.tsc),a.at=a.g.position.clone()}),ht()},look:(i,e,t,n)=>{let s=Tt[i];if(!s)return;let r={tx:s.g.position.x,tz:s.g.position.z,dist:e||1.6,pol:t||1.15,az:n||0};Object.assign(at,r),Object.assign(ut,r),Mn="free",ei=performance.now()+1e9,ht()}};for(let i of["sync","event","houses","gold","target","roll","coin","podium","endPodium","reset","setMe","intro","follow","overview"]){let e=Ve[i];typeof e=="function"&&(Ve[i]=function(){return Kc=!0,e.apply(this,arguments)})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
